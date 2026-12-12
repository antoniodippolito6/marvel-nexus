// Marvel Nexus — AGGIUNTE AL CATALOGO (nuovi film, serie, personaggi, collegamenti, eventi).
//
// È il modo giusto per aggiungere contenuti dopo la versione 2.4.0, sia per una persona sia per un'IA.
// Le istruzioni complete sono in AGENTS.md (cartella principale del progetto).
//
// Come funziona:
// - Ogni blocco qui sotto ha un "id" unico. Quando Antonio apre l'app, i blocchi non ancora applicati
//   vengono aggiunti ai dati sul cloud UNA SOLA VOLTA (l'id viene segnato in appliedAdditions).
// - L'applicazione è "non distruttiva": aggiunge ciò che manca e riempie solo i campi vuoti,
//   non sovrascrive e non cancella mai le modifiche fatte a mano nell'app.
// - Non modificare né rinominare un blocco già pubblicato: per correggere, aggiungi un blocco nuovo.
// - Dopo aver modificato questo file: `node tools/verifica-dati.mjs`, poi aumenta public/version.js,
//   aggiorna CHANGELOG.md e pubblica con `npx firebase-tools deploy`.
//
// Campi di un blocco (tutti facoltativi tranne id):
//   id:             stringa unica, es. "2027-05-avengers-secret-wars"
//   description:    nota libera per chi legge
//   nodes:          nuove opere  { id, label: "Titolo (Anno)", type, branch, notes, poster?, chrono?, storyYear? }
//                   type: "Film" | "Serie TV" | "Animazione" | "Speciale"
//                   branch: "p1".."p6" (fasi MCU), oppure: animation, defenders, shield, sony (= Spider-Verse), xmen (vedi BRANCHES in data.js)
//                   chrono: posizione nell'ordine della storia (numero; vedi `node tools/verifica-dati.mjs --opere`)
//   nodeUpdates:    { idOpera: { campo: valore } }  — riempie solo campi vuoti di opere esistenti
//   characters:     nuovi personaggi, stessa forma di quelli in catalog.js + profiles.js
//                   { id: "c_...", name, universe, alias, branch, photo: "", works: [...], roles: { idOpera: "Protagonista" },
//                     realName, status, actor, affiliations: [], summary, powers: [], equipment: [], story: [], relations: [] }
//   characterWorks: { idPersonaggio: ["idOpera", ...] } — aggiunge apparizioni a personaggi esistenti
//   roles:          { idPersonaggio: { idOpera: "Protagonista" | "Comprimario" | "Cameo" | "Variante" | "Voce" } }
//   edges:          collegamenti { id: "e_...", from, to, label, dashes? }  (dashes: true = legame indiretto)
//   events:         eventi chiave, stessa forma di EVENTS in timeline.js
//   eventLinks:     { idEvento: { works: [...], characters: [...] } } — aggiunge opere/personaggi a eventi esistenti

export const ADDITIONS = [
  // Esempio (lasciato commentato):
  // {
  //   id: "2027-05-avengers-secret-wars",
  //   description: "Avengers: Secret Wars, conclusione della Saga del Multiverso",
  //   nodes: [{ id: "av6", label: "Avengers: Secret Wars (2027)", type: "Film", branch: "p6", notes: "…", chrono: 710, storyYear: "2027" }],
  //   characterWorks: { c_doom: ["av6"], c_thor: ["av6"] },
  //   roles: { c_doom: { av6: "Protagonista" } },
  //   edges: [{ id: "e_av5_av6", from: "av5", to: "av6", label: "Sequel" }]
  // },
];
