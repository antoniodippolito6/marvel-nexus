# Marvel Nexus — istruzioni per chi lavora al progetto (IA o persona)

Leggi tutto questo file prima di modificare qualcosa. Dettagli storici in `NOTE_PROGETTO.md`, versioni in `CHANGELOG.md`.

## 1. Cos'è
Sito e app per telefono (PWA) personale di **Antonio D'Ippolito** per ricordare film, serie, personaggi ed eventi Marvel:
opere in ordine di uscita o della storia, carte d'identità dei personaggi, eventi chiave, mappa dei collegamenti,
spunte "visto", anti-spoiler. Antonio lo condivide con alcuni amici in sola lettura.

- Online: https://marvel-map-1e137.web.app (Firebase Hosting, progetto `marvel-map-1e137`)
- Proprietario: Antonio, riconosciuto dal suo UID Firebase (unico che modifica il catalogo)
- Lingua: **tutti i testi dell'interfaccia e della documentazione sono in italiano**, MA:
  - **titoli di film e serie sempre in inglese** (titolo originale, es. "Guardians of the Galaxy (2014)");
  - **nomi dei personaggi e delle identità in inglese**, con l'italiano tra parentesi solo se diverso:
    "T'Challa / Black Panther (Pantera Nera)", "Natasha Romanoff / Black Widow (Vedova Nera)", "Tony Stark / Iron Man".
- Pubblicazione: la fa Antonio con `npx firebase-tools deploy` (sito + regole Firestore). Non hai accesso al suo account Firebase.

## 2. Regole d'oro
1. **Non cancellare né sovrascrivere dati di Antonio.** I dati veri stanno su Firestore e contengono modifiche fatte a mano
   nell'app. Ogni modifica ai dati deve essere *non distruttiva*: aggiungere ciò che manca, riempire solo i campi vuoti.
2. **Nuovi contenuti (film, serie, personaggi, collegamenti, eventi) si aggiungono SOLO in `public/js/aggiunte.js`**
   (vedi §5). Modificare `catalog.js`, `profiles.js` o `timeline.js` NON aggiorna i dati già esistenti sul cloud.
3. Dopo ogni modifica ai dati: `node tools/verifica-dati.mjs` deve finire con "Tutto a posto" o "Nessun errore".
4. Dopo ogni modifica pubblicabile: aumenta la versione in `public/version.js` e scrivi la voce in `CHANGELOG.md` (§7).
5. Non allentare `firestore.rules` e non cambiare il proprietario senza che Antonio lo chieda.
   Il suo UID compare in due posti che devono coincidere: `firestore.rules` e `OWNER_UID` in `public/js/firebase.js`.
6. Il repository è pubblico: non scrivere email, password, chiavi o dati personali in nessun file.
7. Niente framework né passaggi di build: JavaScript "vanilla" con moduli ES, caricati direttamente dal browser.
8. Per cambi grafici grandi Antonio preferisce vedere prima un'anteprima. Stile: scuro, minimale, rosso `#E62429`.

## 3. Struttura
```
firebase.json            hosting (cartella public/) + regole; header no-cache per html/js/css/json e sw.js
firestore.rules          sicurezza: proprietario, amici (config/access), dati personali
package.json             solo "type": "module" e scorciatoie (npm run verifica / npm run deploy)
tools/verifica-dati.mjs  controllo dei dati e degli elenchi (--opere, --personaggi, --eventi)
public/
  index.html             struttura della pagina (barra, navigazione, mappa, pannello, login)
  version.js             self.APP_VERSION = "x.y.z"  (usato da pagina e service worker)
  sw.js                  service worker: rete prima, cache come riserva; elenco ASSETS da aggiornare se aggiungi file
  css/style.css          tutto lo stile (variabili in :root)
  js/firebase.js         SDK Firebase 11.0.2 (Auth Google + Firestore con cache offline), riferimenti ai documenti
  js/app.js              stato, salvataggio, pagine (Opere, Opera, Personaggi, Personaggio, Eventi, Evento, Mappa, Cerca),
                         editor, pannello ⚙ Dati, login, aggiornamento automatico dell'app
  js/data.js             costanti (fasi/BRANCHES, tipi, ruoli, relazioni), migrazioni per schemaVersion, applyAdditions
  js/graph.js            mappa dei collegamenti (vis-network 10.1.7 da unpkg)
  js/tmdb.js             ricerca locandine e foto su TMDB (chiave personale di Antonio)
  js/catalog.js          catalogo di partenza: opere (nodes), collegamenti (edges), personaggi base, PHASE_BY_ID
  js/profiles.js         schede estese dei personaggi (PROFILES) e gruppi di varianti
  js/timeline.js         CHRONO (ordine della storia) ed EVENTS (eventi chiave) di partenza
  js/revision_v3.js, revision_v5.js   dati di migrazioni passate: NON modificare
  js/aggiunte.js         ← QUI le novità al catalogo
  js/heroes.js           descrizioni delle identità (HEROES) e poteri completi (POWERS)
```

## 4. Dati
Salvataggio (dalla 2.13.0, tutto in `public/js/storage.js`): il documento principale NON contiene `characters`.
I personaggi stanno in `marvel_maps/antonio_main/parts/p0…p7` (`{ rev, characters }`), l'ordine in `order` del principale.
Principale e parti si scrivono sempre insieme con `writeCatalog()` e hanno lo stesso `rev`: non scriverli mai separatamente.
Copie online: `marvel_backups/index` + `s0…s9` (JSON compresso gzip in base64), solo per il proprietario.

Firestore (un database, tre tipi di documento):
- `marvel_maps/antonio_main` — **catalogo comune**: `{ nodes, edges, characters, events, settings, appliedAdditions,
  schemaVersion, updatedAt, updatedBy }`. Lo scrive solo il proprietario; gli amici lo leggono.
- `marvel_users/{uid}` — dati personali di ogni account: `{ watched: { idOpera: timestamp }, tmdbKey, email, updatedAt }`.
- `config/access` — `{ emails: [...] }` amici autorizzati (minuscolo), gestita da ⚙ Dati → Amici con accesso.

Forme degli oggetti (vedi esempi reali in `catalog.js`, `profiles.js`, `timeline.js`):
- **Opera** (node): `{ id, label: "Titolo (Anno)", type, branch, poster, notes, chrono?, storyYear?, posterManual?, posterAuto?, tmdbId? }`
  - `type`: `Film` | `Serie TV` | `Animazione` | `Speciale`
  - `branch`: `p1`…`p6` (fasi MCU: 1–3 Saga dell'Infinito, 4–6 Saga del Multiverso), oppure fuori dalle fasi:
    `defenders`, `shield`, `animation`, `sony` (mostrato come "Spider-Verse"), `xmen`
  - serie con più stagioni: una sola opera, es. `"Daredevil: Born Again S1–S2 (2025–2026)"`
  - `chrono`: posizione nell'ordine della storia (multipli di 10; per inserire tra due opere usa un valore intermedio)
- **Collegamento** (edge): `{ id: "e_...", from, to, label, dashes? }` — `label` breve: "Sequel", "Cameo Tony Stark", "Iniziativa Avengers"…
  `dashes: true` = legame indiretto/minore.
- **Personaggio**: `{ id: "c_...", name: "Nome / Alias", universe: "Earth-616", alias, branch, photo, bio, works: [idOpera],
  roles: { idOpera: "Protagonista"|"Comprimario"|"Cameo"|"Variante"|"Voce" }, realName, status, actor, affiliations: [],
  summary, powers: [], equipment: [{ name, note }], story: [{ phase, title, text }], relations: [{ id, role, kind }], variants? }`
  - `kind`: `family` | `love` | `ally` | `rival` | `enemy`. Le varianti dello stesso personaggio in altri universi sono
    personaggi separati (es. Peter Parker MCU / Raimi / Webb) collegati in `VARIANT_GROUPS`.
  - `universe`: sempre all'italiana, `Terra-616`, `Terra-10005` (X-Men Fox/Deadpool), `Terra-92131` (X-Men '97), `Terra-96283`
    (Raimi), `Terra-120703` (The Amazing Spider-Man), `Terra-1610`, `Terra-828` (Fantastici Quattro), `Terra-688` (film Sony: Venom, Morbius, Kraven, Madame Web), `Universo animato`…
  - Le foto sono quelle dell'attore (TMDB): `photo` è la principale, `photos: [url…]` le altre della galleria;
    `photoManual: true` = scelta a mano, non va mai sostituita.
  - **Un personaggio = una persona in un universo** (dalla 3.0.0). I tre Peter Parker sono tre schede. L'universo è sempre visibile e
    l'elenco è unico e alfabetico, con un menu che filtra per universo; il nome NON contiene precisazioni tra parentesi ("(Raimi)"). Non unire mai schede in base al nome.
    Attori diversi dello stesso personaggio nella stessa Terra (X-Men Fox) = una scheda sola. Gli attori non si mostrano negli elenchi.
  - **Identità** (Spider-Man, Iron Man…): la parte del nome dopo « / » ("Peter Parker / Spider-Man"), più `MANTLE_EXTRA` in data.js
    (Sam Wilson anche Falcon…). `heroFaces(c)` dà l'elenco. Nella scheda si alternano con la persona: `#/personaggio/<id>/<slug>`.
    Foto e testi scritti da Antonio stanno in `mantles: [{ id: "slug@idPersonaggio", photo, photos, summary, bio }]`;
    `focus: { x, y, zoom }` (anche nel personaggio) è il ritaglio della foto tonda scelto da Antonio;
    se il testo manca vale quello di `HEROES` in `js/heroes.js`. Un personaggio nuovo con identità va aggiunto anche lì.
  - **Raccolte**: `collections: [{ id, name, members: [idPersonaggio] }]` nel documento principale. Le crea `buildCollections` una sola volta,
    poi le decide Antonio. Per inserire personaggi nuovi in una raccolta esistente: `collections: { "spider-man": ["c_id"] }` nel blocco di aggiunte.
  - `VARIANT_GROUPS` ed `EXTRA_VARIANT_GROUPS` servono solo alle vecchie migrazioni e alle raccolte di partenza.
- **Evento**: `{ id: "ev_...", name, when, order, summary, consequences, works: [...], characters: [...] }`
  - `order` < 300 = MCU in ordine cronologico; ≥ 300 = altri universi.

## 5. Ricetta: aggiungere un nuovo film o una nuova serie
1. Guarda cosa c'è già:
   `node tools/verifica-dati.mjs --opere` (id, chrono, anno, titolo, fase) ·
   `node tools/verifica-dati.mjs --personaggi doom` · `node tools/verifica-dati.mjs --eventi`
2. Accoda un blocco in `ADDITIONS` dentro `public/js/aggiunte.js` (formato completo descritto in testa al file), con:
   - `id` del blocco unico e descrittivo (es. `"2027-05-avengers-secret-wars"`); mai rinominare blocchi già pubblicati;
   - `nodes`: la nuova opera, con trama breve in `notes` (2–4 frasi, italiano, senza spoiler gratuiti), `chrono` e `storyYear`;
   - `characterWorks` + `roles` per i personaggi già esistenti che compaiono;
   - `characters` per i nuovi personaggi, con scheda completa come quelle in `profiles.js`;
   - `edges` verso le opere collegate (sequel, crossover, personaggi in comune);
   - `events` o `eventLinks` se l'opera crea o tocca un evento chiave.
   Usa solo informazioni verificate (cast e trama ufficiali). Se una data o un dettaglio non sono certi, scrivilo nelle note.
3. `node tools/verifica-dati.mjs` → nessun errore.
4. Aumenta `public/version.js` (MINOR per nuovi contenuti) e aggiungi la voce in `CHANGELOG.md`.
5. Antonio pubblica; alla sua prima apertura dell'app il blocco viene applicato ai dati sul cloud (una sola volta,
   segnato in `appliedAdditions`). Gli amici vedono le novità subito dopo.

Correzioni a contenuti esistenti: un blocco nuovo con `nodeUpdates`/campi del personaggio riempie solo i campi *vuoti*.
Per cambiare un valore già scritto chiedi ad Antonio di farlo dall'editor dell'app (matita), oppure — solo se lo chiede
esplicitamente — scrivi una migrazione apposta in `data.js` (vedi §6).

## 6. Modificare il codice
- Interfaccia e logica: `app.js` (le pagine sono funzioni `viewXxx` che restituiscono HTML; le azioni sono nell'oggetto
  `ACTIONS` attivate da `data-action="..."`). Escapa sempre il testo con `esc()`.
- Le azioni che modificano il catalogo vanno aggiunte a `OWNER_ACTIONS` e nascoste agli amici con il CSS `body.readonly`.
- Il salvataggio passa da `saveState()` (catalogo + dati personali) o `saveWatched()` (solo visti). Non scrivere su
  Firestore in altri modi.
- Migrazione strutturale dei dati (raro): aumenta `SCHEMA_VERSION` in `data.js`, scrivi una funzione `computeXxx` non
  distruttiva e chiamala in `migrate()`. Viene eseguita una volta dal proprietario all'apertura.
- Nuovo file JS/CSS → aggiungilo ad `ASSETS` in `sw.js`.
- Controllo sintassi: `node --check public/js/<file>.js`.
- Prova in locale: `npx firebase-tools serve` (oppure qualsiasi server statico su `public/`) e apri `http://localhost:5000`.
  Attenzione: con il login si lavora sui **dati veri**.

## 7. Versioni
MAJOR.MINOR.PATCH in `public/version.js` (MAJOR = cambi radicali, MINOR = funzioni o contenuti nuovi, PATCH = correzioni).
Il numero dà il nome alla cache del service worker: cambiandolo, telefoni e browser si aggiornano da soli alla riapertura.
`schemaVersion` dei dati è una numerazione separata (in `data.js`). Ogni versione ha una voce in `CHANGELOG.md`, in alto.

## 8. Git
Il progetto è in un repository Git pubblico di Antonio (vetrina sul suo profilo GitHub). Lavora su file e lascia che sia lui a fare commit e push, salvo
richiesta esplicita; in quel caso un commit per modifica, messaggio breve in italiano (es. "Aggiunto Avengers: Secret Wars").
Non mettere nel repository chiavi, password o backup dei dati (vedi .gitignore).

## 9. Stato e idee
- Fatto: fasi e saghe, revisione personaggi, design minimale, eventi, ordine della storia, anti-spoiler, immagini TMDB
  (sempre sostituibili a mano), mappa per personaggio, condivisione con amici in sola lettura, file delle aggiunte,
  varianti unite per universo, galleria di foto, mappa con selezione, 519 personaggi (2.5.0).
- Anti-spoiler: un evento si sblocca con la sua prima opera (`works[0]`); un personaggio con le opere in cui è
  Protagonista o Comprimario. Tienine conto quando scrivi `works` di un evento e i `roles`.
- Proposte rimandate da Antonio (non farle senza che lo chieda): importazione automatica di una nuova opera da TMDB
  (cast → personaggi, collegamenti suggeriti) e lista "In arrivo" delle prossime uscite Marvel.

- In aggiunte.js, `characterUpdates: { id: { campo: [vecchio, nuovo] } }` corregge un campo di un personaggio esistente solo se vale ancora il valore vecchio (o è vuoto).

- `nodeTexts` fa lo stesso per le opere. Il valore vecchio può essere un'impronta (`textHash()` in data.js) o una lista di impronte.
- Regola di Antonio sulle versioni: due versioni separate solo se appartengono a universi canonici diversi (niente schede doppie per un semplice cambio di attore).
- Doppioni: `js/duplicates.js`. `MERGED` = schede fuse (id assorbito -> id rimasto); `sameNameGroups` raggruppa le versioni per nome; `KEEP_APART` = eccezioni. Nelle nuove aggiunte non usare gli id assorbiti.
