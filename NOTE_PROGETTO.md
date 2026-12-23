# NOTE PROGETTO — Marvel Nexus

## 1. Configurazione Firebase & Hosting
- **Project ID**: `marvel-map-1e137`
- **Auth Domain**: `marvel-map-1e137.firebaseapp.com`
- **URL App**: `https://marvel-map-1e137.web.app`
- **Database**: Cloud Firestore → documento `marvel_maps/antonio_main` (contiene `nodes`, `edges`, `characters`, `updatedAt`, `updatedBy`)
- **Deploy** (dalla cartella del progetto, pubblica sito + regole Firestore):
  ```bash
  npx firebase-tools deploy
  ```
  Solo il sito: `npx firebase-tools deploy --only hosting` · Solo le regole: `npx firebase-tools deploy --only firestore:rules`

## 2. Struttura dei file
```
firebase.json          configurazione hosting + regole
firestore.rules        chi può leggere/scrivere i dati (solo le email in OWNER_EMAILS)
public/
  index.html           solo markup (nessun JS inline)
  css/style.css        stili
  js/firebase.js       inizializzazione Firebase, login Google, cache offline
  js/app.js            logica: grafo, schede, salvataggi, backup, login
  js/catalog.js        catalogo predefinito (titoli, personaggi, legami, integrazioni)
  version.js           NUMERO DI VERSIONE dell'app (vedi CHANGELOG.md): aggiornarlo a ogni deploy
  sw.js                service worker (offline); usa version.js come nome della cache
  manifest.json, icon.svg
_backup_originale/     versione precedente al refactoring (dicembre 2026)
```

## 3. Sicurezza (attivazione una tantum)
1. Console Firebase → **Authentication** → Sign-in method → abilitare **Google**.
2. In `firestore.rules` il proprietario è riconosciuto dal suo UID Firebase (da app 2.4.1; prima dall'email).
3. `npx firebase-tools deploy` → da quel momento solo quell'account può leggere e modificare la mappa.
- La `apiKey` nel codice non è un segreto: la protezione è data dalle regole.
- Le regole rifiutano anche scritture che svuoterebbero la mappa (lista titoli vuota) e la cancellazione del documento.

## 4. Backup e catalogo
- **⚙ Dati → Esporta backup**: scarica tutto in JSON. Farlo ogni tanto.
- **Backup automatici locali**: ultimi 5 stati nel browser del dispositivo (uno ogni 10 min, sempre prima di eliminazioni/import/integrazioni).
- **Importa backup**: sostituisce i dati cloud (prima scarica in automatico una copia dei dati attuali).
- **Integra catalogo**: aggiunge solo ciò che manca da `js/catalog.js` (sostituisce i vecchi tasti "Ripristina catalogo" — distruttivo — e "Collega mancanti").
- Limite Firestore: 1 MB per documento. Dalla 2.13.0 i personaggi sono divisi in 8 parti (`js/storage.js`): ogni documento pesa meno di 0,2 MB.

## 5. Dettagli tecnici
- vis-network fissato alla versione 10.1.7, Firebase SDK 11.0.2 (import in `js/firebase.js`).
- Cache Firestore persistente: l'app si apre offline e sincronizza le modifiche al ritorno della rete. Il pallino nell'header è verde quando i dati sono confermati dal server.
- Tutto il testo inserito viene mostrato con escape HTML (nessuna esecuzione di codice da nomi/note).

## 6. Divisione in fasi (schemaVersion 2)
- Titoli MCU: `branch` = `p1`…`p6` (Fasi 1–3 = Saga dell'Infinito, Fasi 4–6 = Saga del Multiverso).
- Fuori dalle fasi: `defenders`, `shield`, `animation` (Spider-Verse, X-Men '97), `sony`, `xmen`.
- `infinity` / `multiverse_mcu` restano come "saga senza fase" (personaggi trasversali, titoli nuovi non ancora classificati).
- La fase di ogni titolo del catalogo è in `PHASE_BY_ID` (`js/catalog.js`). Serie su più stagioni: fase della prima stagione.
- Al primo avvio della nuova versione l'app converte i dati cloud (con backup locale automatico) e salva `schemaVersion: 2`.

## 7. Revisione personaggi e collegamenti (schemaVersion 3)
- Catalogo rivisto: doppioni uniti, apparizioni corrette, personaggi mancanti aggiunti, collegamenti errati rimossi.
- `js/revision_v3.js` contiene cosa è cambiato rispetto al catalogo precedente; al primo avvio l'app aggiorna i dati cloud:
  corregge solo ciò che veniva dal catalogo, mantiene apparizioni aggiunte a mano, testi modificati, personaggi e legami creati dall'utente.
- Prima dell'aggiornamento viene salvato un backup locale (⚙ Dati → Backup automatici).

## 8. Nuovo design (schemaVersion 4)
- Sezioni con indirizzi propri: `#/opere`, `#/opera/<id>`, `#/personaggi`, `#/personaggio/<id>`, `#/mappa`, `#/cerca`.
- File JS: `app.js` (pagine, editor, sincronizzazione), `data.js` (costanti, ordinamenti, migrazioni, catalogo),
  `graph.js` (mappa vis-network), `profiles.js` (schede estese di 80 personaggi + gruppi di varianti).
- Spunte "visto": campo `watched` nel documento Firestore (`{ idOpera: timestamp }`), incluse nei backup.
- Schede personaggio: `realName`, `status`, `actor`, `affiliations[]`, `summary`, `powers[]`, `equipment[{name,note}]`,
  `story[{phase,title,text}]`, `relations[{id,role,kind}]` (kind: family/love/ally/rival/enemy), `roles{idOpera: ruolo}`.
  Prima e ultima apparizione e varianti sono calcolate automaticamente.
- La migrazione v4 aggiunge i campi delle schede solo dove sono vuoti: i testi scritti a mano restano.

## 9. Uscite 2026 e schede complete (schemaVersion 5)
- Nuove opere in Fase 6: Avengers: Doomsday (18/12/2026), VisionQuest, The Punisher: One Last Kill; Daredevil: Born Again ora S1–S2.
- Nuovi personaggi: Doctor Doom, Joaquín Torres; cast confermato di Doomsday collegato al film.
- Tutti i personaggi del catalogo hanno la scheda estesa (profiles.js).
- Etichette: "Defenders", "S.H.I.E.L.D. & Inumani", "Animazione", "Spider-Verse", "X-Men".
- La migrazione v5 non duplica opere già aggiunte a mano (riconosce i titoli per nome) e riempie solo i campi vuoti.

## 10. Versioni e aggiornamenti
- Versione attuale: vedi `public/version.js` e `CHANGELOG.md` (schema MAJOR.MINOR.PATCH).
- A ogni pubblicazione: aumentare il numero in `version.js`, aggiungere una riga a `CHANGELOG.md`, poi `npx firebase-tools deploy`.
- L'app si aggiorna da sola all'apertura e quando torna in primo piano; in ⚙ Dati c'è "Forza aggiornamento".

## 11. Eventi, ordine della storia, anti-spoiler, immagini (schemaVersion 6, app 2.2.0)
- `js/timeline.js`: CHRONO (ordine e anno nella storia di ogni opera MCU) ed EVENTS (eventi chiave).
- Campi nel documento Firestore: `events[]` ({id, name, when, order, summary, consequences, works[], characters[]}),
  `settings.tmdbKey`; sulle opere `chrono` (numero) e `storyYear`; `posterManual`/`photoManual` = immagine scelta a mano.
- Eventi con `order` ≥ 300 = altri universi.
- `js/tmdb.js`: ricerca copertine (search/movie, search/tv) e foto degli interpreti (search/person) su TMDB.
- Preferenze del dispositivo (localStorage): `mn.order` (release/story), `mn.spoiler` (on/off).

## 12. Condivisione con gli amici (app 2.3.0)
- `marvel_maps/antonio_main`: catalogo comune, lo scrive solo il proprietario (OWNER_UID in js/firebase.js e in firestore.rules).
- `marvel_users/{uid}`: dati personali di ogni account: `watched`, `tmdbKey`, `email`, `updatedAt`.
- `config/access`: `{ emails: [...] }` in minuscolo, gestita da ⚙ Dati → Amici con accesso. Chi non è in lista vede "non ancora autorizzato".
- Per gli amici i pulsanti di modifica sono nascosti (classe `body.readonly`) e le azioni bloccate; le regole lo impongono comunque lato server.
- Al primo avvio della 2.3.0 il proprietario sposta visti e chiave TMDB dal catalogo al proprio documento personale (prima scrive il personale, poi toglie i campi dal catalogo).

## 13. Aggiunte e istruzioni per altre IA (app 2.4.0)
- Le istruzioni operative sono in `AGENTS.md` (letto da Claude Code tramite `CLAUDE.md`, e da altri assistenti).
- Nuovi contenuti: blocchi in `public/js/aggiunte.js`, applicati dal proprietario all'apertura (`applyAdditions` in data.js,
  id dei blocchi salvati in `appliedAdditions` nel catalogo).
- Controllo: `node tools/verifica-dati.mjs` (anche `--opere`, `--personaggi testo`, `--eventi`).

## 14. Varianti per universo, galleria, mappa (schemaVersion 7, app 2.5.0)
- Migrazione 7 (`computeVariantsV7` in data.js): universi uniformati (Terra-…) e nomi delle varianti senza parentesi,
  solo se ancora uguali al catalogo originale.
- Gruppi di varianti: `VARIANT_GROUPS` (profiles.js) + `EXTRA_VARIANT_GROUPS` (data.js) + campo `variants` dei personaggi;
  `variantGroups()` li unisce. Dalla 3.0.0 servono solo per creare le raccolte di partenza (vedi AGENTS.md §4).
- Personaggi: campo `photos` (altre foto) oltre a `photo`.
- Mappa (graph.js): linee senza etichette; `select(id)` evidenzia opera e collegamenti, `#mapCard` mostra la scheda.
- Blocco `2026-12-personaggi-mancanti` in aggiunte.js: 193 personaggi.

## 15. Persone e identità (app 2.6.0)
- `buildMantles()` in data.js ricava le identità dai nomi "Persona / Identità"; regole speciali in MANTLE_SKIP/RENAME/EXTRA.
- Pagina `#/identita/<slug>`: chi l'ha indossata e apparizioni. Dati modificabili nel campo `mantles` del catalogo.
