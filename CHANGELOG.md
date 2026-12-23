# Marvel Nexus — storico delle versioni

Numerazione MAJOR.MINOR.PATCH:
- **MAJOR**: cambi radicali (nuovo design, nuova struttura dei dati)
- **MINOR**: nuove funzioni o nuovi contenuti
- **PATCH**: correzioni e ritocchi

La versione si cambia solo in `public/version.js`: il service worker la usa come nome della cache,
quindi a ogni pubblicazione con un numero nuovo i telefoni scaricano automaticamente l'app aggiornata.
(Lo schema dei dati su Firestore ha una numerazione separata: `schemaVersion` in `js/data.js`.)

## 3.1.0 — 23/12/2026
- Foto tonda dell'elenco centrabile a piacere: in ✎ → Foto si trascina nel cerchio e si regola lo zoom. Vale per ogni persona e ogni identità, ovunque compaia la foto tonda.

## 3.0.1 — 23/12/2026
- Elenco Personaggi di nuovo unico, in ordine alfabetico; menu per universo accanto alla ricerca.
- Corretti una volta sola i personaggi finiti per errore su Terra-616 (es. Miles Morales → Terra-1610, Gwen Stacy → Terra-65): l'editor scriveva "Terra-616" da solo quando l'universo mancava. Ora il campo resta vuoto.
- Star-Lord (T'Challa) su Terra-21818 e Infinity Ultron su Terra-29929.

## 3.0.0 — 23/12/2026
- Una scheda per ogni personaggio: una persona in un universo. I tre Peter Parker sono tre schede, con la Terra sempre visibile.
- Persona e identità nella stessa scheda, una alla volta: un selettore cambia foto, descrizione e poteri (Sam Wilson: Captain America, Falcon, Sam Wilson).
- Elenco Personaggi diviso per universo, con filtro. Gli attori non compaiono più negli elenchi: restano nel riquadro dei dati.
- Raccolte (Spider-Man, Captain America, Loki…): 61 già pronte, poi si creano, rinominano e modificano dall'app. Niente più unioni in base al nome.
- Descrizione propria per 198 identità e poteri scritti per esteso per 300 personaggi (js/heroes.js).

## 2.15.0 — 23/12/2026
- Etichette delle versioni con il nome che le distingue (Spider-Man Noir, Star-Lord, Sylvie…) oltre a universo e interprete.
- L'interprete compare su ogni personaggio e identità: elenchi, ricerca, relazioni e testata della scheda. Aggiunti i quattro che mancavano.
- La separazione delle versioni unite per errore parte anche quando ci sono novità del catalogo da applicare.

## 2.14.1 — 23/12/2026
- Corretto: la 2.14.0 fondeva versioni di mondi diversi quando nei dati avevano lo stesso universo scritto per sbaglio (Tom Holland, Tobey Maguire e Andrew Garfield, tutti su Earth-616). All'apertura vengono separate di nuovo, recuperando foto e testi dalla copia online; le modifiche fatte nel frattempo restano.
- Universi scritti sempre come "Terra-"; quelli sbagliati tornano al numero del catalogo.
- Due schede del catalogo, o due schede con attori diversi, non si fondono più da sole.

## 2.14.0 — 23/12/2026
- Doppioni uniti: stesso personaggio e stesso universo = una sola scheda, con foto, opere, storia e interpreti riuniti (18 schede, quasi tutte X-Men della Fox). Vale anche per le schede create a mano.
- Le versioni di universi diversi si raggruppano da sole in base al nome, come linguette della stessa scheda.
- Identità: gli Uomini Ragno degli altri mondi (Noir, India, 2099, Punk, Ham, Scarlet Spider) sono versioni di Spider-Man.
- Ricerca: ogni personaggio compare una volta sola. Le linguette vanno a capo.

## 2.13.0 — 23/12/2026
- Trame e biografie ricontrollate: 10 trame riscritte sulle fonti (Doomsday, Brand New Day, VisionQuest, Wonder Man…), una trentina corrette, stagioni 2 di X-Men '97 e Daredevil: Born Again aggiunte.
- Tutti i 632 personaggi hanno storia, poteri e relazioni; ampliate anche le biografie di una riga. Jeri Blood e Rachel Rozman hanno ora il nome giusto.
- Your Friendly Neighborhood Spider-Man: universo Terra-86445 (numero non ufficiale, da Marvel Database).
- I personaggi sono salvati in 8 documenti separati: il limite di 1 MB non è più un problema.
- Copie di sicurezza online: una al giorno, ultime 10, ripristinabili da ogni dispositivo (⚙ Dati).
- Sostituisce la 2.12.0, mai pubblicata.

## 2.12.0 — 23/12/2026
- Trame complete e approfondite per tutte le 97 opere, senza date d'uscita (Avengers: Doomsday compreso).
- Biografie per i 306 personaggi che non l'avevano; Doctor Doom aggiornato dopo Doomsday (universo Terra-828).
- Le descrizioni modificate a mano non vengono toccate.
- aggiunte.js: nuovo campo nodeTexts (come characterUpdates, ma per le opere).

## 2.11.0 — 16/12/2026
- 69 personaggi secondari aggiunti nelle opere che ne avevano meno (Morbius, Venom, Kraven, The Wolverine, Logan, X-Men Origins, X-Men: First Class, X-Men, Doctor Strange, Black Widow, Agent Carter, Spider-Man di Raimi e Amazing Spider-Man, Deadpool, Ant-Man, Ms. Marvel, Captain America, Quantumania, Fantastic Four, She-Hulk, Jessica Jones, The Punisher, Luke Cage, Iron Fist, Inhumans, WandaVision, Iron Man 3, Guardians Vol. 2, Far From Home e altre).
- Flash Thompson e Curt Connors dei film di Raimi collegati come versioni a quelli già presenti.

## 2.10.0 — 16/12/2026
- Corretto: modificando un'identità indossata da una persona che non la porta nel nome (es. Captain America di John Walker), la foto finiva in un'altra identità (U.S. Agent) e la pagina saltava. Ora resta sull'identità aperta; cambia solo se la rinomini davvero.
- VisionQuest: Ultron in forma umana (seconda versione di Ultron), Paladin, Tommy Maximoff (Ruaridh Mollica, versione di Tommy), Lisa Molinari / Coat of Arms, Jocasta, E.D.I.T.H., F.R.I.D.A.Y., D.U.M.-E, U, Raza; J.A.R.V.I.S. aggiunto alla serie (James D'Arcy).
- Altri personaggi: P. Cleary, Eric Williams, Sharon Davis, Skully, Biscuits, Slug, Ronnie Williams, Roxy, Anton Mogart, Ammit, Wendy Spector, Jovan, Leonard Samson.
- aggiunte.js: nuovo campo characterUpdates (cambia un campo solo se è ancora il valore vecchio).

## 2.9.4 — 14/12/2026
- Le identità (eroi e villain) si modificano con lo stesso editor a sezioni dei personaggi. Foto e descrizione sono quelle dell'identità in quella versione; il resto è della persona che la indossa.
- Biografia completa anche nella pagina dell'identità.

## 2.9.3 — 14/12/2026
- Editor del personaggio: le sezioni vanno a capo su due righe invece di uscire dal bordo, così si vedono tutte (anche Apparizioni e Versioni).

## 2.9.2 — 14/12/2026
- Editor del personaggio: la barra delle sezioni (Identità, Foto, Descrizione…) veniva schiacciata e non si vedeva. Ora è sempre visibile.

## 2.9.1 — 14/12/2026
- Rimessi nel catalogo i personaggi che mancavano nei dati salvati (es. la Beast della Fox), così le loro versioni compaiono. Non vengono rimessi quelli eliminati a mano.
- I personaggi eliminati vengono ricordati, così nessun aggiornamento futuro li rimette.

## 2.9.0 — 14/12/2026
- **Titoli in inglese** per tutti i film e le serie (Guardians of the Galaxy, The Incredible Hulk, Spider-Man: Into the Spider-Verse…), anche dentro stati e descrizioni. I titoli già cambiati a mano restano come sono.
- **Nomi dei personaggi in inglese**, con l'italiano tra parentesi quando è diverso: Black Panther (Pantera Nera), Black Widow (Vedova Nera), Winter Soldier (Soldato d'Inverno), Vision (Visione)…
- **Versioni separate per gli X-Men della Fox**: una scheda per ogni interprete (Beast: Kelsey Grammer, Nicholas Hoult e X-Men '97; Xavier: Patrick Stewart, James McAvoy, X-Men '97 e Terra-838; poi Magneto, Mystique, Jean Grey, Cyclops, Storm, Nightcrawler, Moira, Angel, Stryker, Sabretooth, Juggernaut, Colossus, Caliban, Trask). Collegati anche Spider-Man Noir (un Peter Parker) e il George Stacy di Raimi.
- **Editor del personaggio rifatto**: sezioni a schede (Identità, Foto, Descrizione, Poteri, Storia, Relazioni, Apparizioni, Versioni), nome della persona e identità in due campi separati, anteprima delle foto, elenco degli universi già usati, "solo opere selezionate".
- **Versioni**: dalla scheda (pulsante "+ Versione") o dall'editor si crea una nuova versione da zero già collegata, oppure si collega o scollega una scheda esistente.

## 2.8.0 — 14/12/2026
- **Identità divise per versione**: come le persone, ogni identità ha una scheda per ogni versione, con le linguette per universo e interprete (Rhino: Terra-120703 · Paul Giamatti e Terra-688 · Alessandro Nivola; Spider-Man: una per ogni Peter e per Miles…). Foto e descrizione si scelgono per ogni versione.
- L'universo dei film Sony (Venom, Morbius, Kraven, Madame Web) ora è **Terra-688**, il numero indicato in Across the Spider-Verse.
- Correzioni: Jessica Drew viene da Terra-404; Mac Gargan è anche Scorpione.
- Nuovi personaggi da Spider-Man: Brand New Day: Jean Grey (Sadie Sink, unita alle altre versioni di Jean), Bill Metzger, Tombstone; Scorpione nel film.

## 2.7.0 — 14/12/2026
- **Ricerca migliorata**:
  - nella barra in alto i suggerimenti compaiono mentre scrivi (opere, identità, personaggi, eventi) e si scelgono con mouse o frecce + Invio;
  - tutte le barre hanno la ✕ per cancellare e si svuotano quando apri un risultato;
  - si possono scrivere più parole in qualsiasi ordine ("parker tobey"), senza badare agli accenti; prima i nomi che iniziano così;
  - la pagina Cerca trova anche identità ed eventi.
- Tornando a Opere, Personaggi, Eventi o Cerca dopo aver aperto una scheda si riparte dal punto in cui eri (anche nelle file scorrevoli).
- Scheda dell'identità più pulita: niente scritte, solo i personaggi collegati.

## 2.6.0 — 14/12/2026
- **Persone e identità separate**: nell'elenco dei personaggi "Peter Parker" e "Spider-Man", "Tony Stark" e "Iron Man" sono due voci diverse.
  - Nella scheda della persona c'è l'identità in cui si trasforma (link).
  - Nella scheda dell'identità c'è chi l'ha indossata, con universo e interprete (Spider-Man: i Peter Parker di ogni universo, Miles Morales, Peter B. Parker; Captain America: Steve Rogers, Sam Wilson, John Walker…), e tutte le apparizioni con chi c'era sotto la maschera.
  - Ogni identità può avere le sue foto (es. il costume) e una descrizione, dalla matita.
- Tolto dall'editor del personaggio il pulsante per cercare le foto su TMDB: le foto si inseriscono con i link.

## 2.5.0 — 14/12/2026
- **Varianti unite**: ogni personaggio compare una volta sola nell'elenco; nella sua scheda c'è una linguetta per ogni versione, chiamata con il suo universo (Terra-616, Terra-96283, Terra-10005…) e l'interprete. Basta nomi come "(Raimi)" o "(Tom Holland)".
- Universi scritti in modo uniforme (Terra-616 al posto di Earth-199999, Terra-10005 per gli X-Men della Fox, Terra-92131 per X-Men '97…). I nomi e gli universi modificati a mano non vengono toccati.
- **Più foto per personaggio**: galleria nella scheda; nell'editor un elenco di link e la ricerca TMDB che propone più ritratti. Nell'editor si può anche indicare "Variante di".
- **193 nuovi personaggi** con scheda: comprimari dei film, serie Netflix, Agents of S.H.I.E.L.D., Agent Carter, Inhumans, Ms. Marvel, Echo, Agatha, Sony e Spider-Verse, X-Men; nuove varianti (zio Ben, J. Jonah Jameson, Betty Brant, Flash Thompson, Peter di Terra-1610, Loki del Vuoto…).
- **Anti-spoiler corretto**: un evento si sblocca quando hai visto l'opera in cui accade; per i personaggi contano le opere da protagonista o comprimario (non cameo e varianti).
- **Mappa più pulita**: niente legenda, copertine più piccole, linee senza scritte. Toccando un'opera si evidenziano i suoi collegamenti con le scritte, la vista si avvicina e compare una scheda con le opere collegate e il pulsante per aprirla.

## 2.4.2 — 12/12/2026
- Corretto: sul telefono la scheda del personaggio usciva dal bordo destro dello schermo.
- README in inglese con screenshot per la pagina GitHub del progetto.

## 2.4.1 — 12/12/2026
- Il proprietario è riconosciuto dal codice utente Firebase invece che dall'email: nessuna email personale nei file del progetto (pronto per un repository pubblico).

## 2.4.0 — 12/12/2026
- Nuovo file `public/js/aggiunte.js`: le novità al catalogo (film, serie, personaggi, collegamenti, eventi) si scrivono lì e l'app le applica da sola, una volta sola e senza toccare le modifiche fatte a mano.
- `AGENTS.md` (+ `CLAUDE.md`): istruzioni complete per far lavorare al progetto un'altra IA o un'altra chat.
- `tools/verifica-dati.mjs`: controllo automatico dei dati ed elenchi di opere, personaggi ed eventi.

## 2.3.0 — 12/12/2026
- **Condivisione con gli amici**: chi è nella lista "Amici con accesso" (⚙ Dati) entra con il proprio account Google, vede il catalogo in sola lettura e segna i propri visti, che restano solo suoi.
- I visti e la chiave TMDB passano dal catalogo a un documento personale per ogni account (spostamento automatico al primo avvio, senza perdere nulla).
- Corretto: eliminando un'opera si perdevano tutti gli eventi.

## 2.2.0 — 12/12/2026
- Nuova sezione **Eventi**: 29 eventi chiave (Schiocco, Blip, Battaglia di New York, Incursioni…) con opere, personaggi e conseguenze; eventi anche nelle pagine di opere e personaggi; editor per crearne di nuovi.
- **Ordine della storia**: interruttore in Opere tra ordine di uscita e ordine in cui le vicende accadono, con l'anno indicativo; "Prossimo da vedere" segue l'ordine scelto. Anno e posizione modificabili dall'editor dell'opera.
- **Modalità anti-spoiler** (⚙ Dati): trame, stati, storie ed eventi delle opere non viste restano nascosti finché non li tocchi.
- **Locandine e foto automatiche** da TMDB (serve una chiave gratuita): riempie solo le immagini mancanti; quelle scelte o cancellate a mano non vengono mai sostituite. Ricerca anche dal singolo editor.
- **Mappa del personaggio**: dalla carta d'identità, la mappa con solo le opere di quel personaggio.

## 2.1.2 — 12/12/2026
- Numero di versione unico in `version.js`, visibile in ⚙ Dati.
- Aggiornamento automatico: l'app controlla se c'è una nuova versione all'apertura e quando torna in primo piano, e si ricarica da sola (senza perdere una modifica in corso).
- Pulsante "Forza aggiornamento" in ⚙ Dati.
- I file dell'app vengono sempre ricontrollati sul server (niente copie vecchie dalla memoria del telefono).

## 2.1.1 — 12/12/2026
- Nuovo logo (ragnatela con nodi rossi e centro bianco), uguale per favicon, icona dell'app e barra del sito.
- Icone dedicate per iPhone e Android.

## 2.1.0 — 12/12/2026
- Fase 6: Avengers: Doomsday, VisionQuest, The Punisher: One Last Kill; Daredevil: Born Again stagione 2.
- Nuovi personaggi: Doctor Doom, Joaquín Torres.
- Schede complete per tutti i 326 personaggi.
- Nomi dei gruppi semplificati (X-Men, Spider-Verse, Defenders, S.H.I.E.L.D. & Inumani).

## 2.0.0 — 12/12/2026
- Nuovo design minimal: sezioni Opere, Personaggi, Mappa e Cerca.
- Spunte "visto" e progressi; carta d'identità del personaggio con poteri, storia, relazioni, varianti e apparizioni.
- Schede estese per 80 personaggi principali.

## 1.3.0 — 12/12/2026
- Revisione di personaggi e collegamenti: doppioni uniti, apparizioni corrette, personaggi mancanti aggiunti.

## 1.2.0 — 12/12/2026
- Divisione dei titoli MCU nelle 6 fasi e nelle due saghe.

## 1.1.0 — 12/12/2026
- Login con Google e regole di sicurezza su Firestore.
- Backup su file, backup automatici locali, integrazione non distruttiva del catalogo.
- Codice diviso in più file.

## 1.0.0
- Versione originale (mappa a grafo in un solo file; nel codice era indicata come cache "v14").
