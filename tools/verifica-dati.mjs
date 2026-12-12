// Marvel Nexus — controllo dei dati del catalogo e delle aggiunte (js/aggiunte.js).
//
// Uso (dalla cartella principale del progetto):
//   node tools/verifica-dati.mjs                 controlla tutto; esce con errore se qualcosa non va
//   node tools/verifica-dati.mjs --opere         elenca le opere in ordine della storia (id, chrono, anno, titolo, fase)
//   node tools/verifica-dati.mjs --personaggi X  cerca personaggi per nome, id o interprete (X facoltativo)
//   node tools/verifica-dati.mjs --eventi        elenca gli eventi (id, ordine, nome)
//
// Controlla il catalogo di partenza CON le aggiunte applicate, cioè quello che vedrà l'app.
// Nota: i dati veri stanno su Firestore e possono contenere modifiche fatte a mano nell'app;
// questo script non li legge (servirebbe il login). Il catalogo nei file ne è la base.

import {
  INITIAL_DATA, BRANCHES, WORK_TYPES, ROLE_OPTIONS, REL_KINDS, ADDITIONS, applyAdditions, plainState, normalize
} from "../public/js/data.js";

const args = process.argv.slice(2);
const base = plainState(JSON.parse(JSON.stringify(INITIAL_DATA)));
const { next: data, stats, missing } = applyAdditions(base, ADDITIONS);

if (args[0] === "--opere") {
  const rows = [...data.nodes].sort((a, b) => (a.chrono ?? 1e9) - (b.chrono ?? 1e9));
  for (const n of rows) console.log([n.id, n.chrono ?? "-", n.storyYear ?? "-", n.label, n.branch].join(" | "));
  process.exit(0);
}
if (args[0] === "--personaggi") {
  const q = normalize(args.slice(1).join(" "));
  for (const c of data.characters) {
    const hay = normalize(`${c.id} ${c.name} ${c.actor || ""} ${c.realName || ""}`);
    if (!q || hay.includes(q)) console.log([c.id, c.name, c.actor || "-", c.universe || "-", `${(c.works || []).length} opere`].join(" | "));
  }
  process.exit(0);
}
if (args[0] === "--eventi") {
  for (const e of [...data.events].sort((a, b) => a.order - b.order)) console.log([e.id, e.order, e.when, e.name].join(" | "));
  process.exit(0);
}

const errors = [...missing];
const warnings = [];
const dupes = (list, what) => {
  const seen = new Set();
  for (const x of list) { if (seen.has(x.id)) errors.push(`${what} con id duplicato: ${x.id}`); seen.add(x.id); }
};

// Aggiunte: id unici e opere nuove che non riusano id esistenti con un altro titolo.
const addIds = new Set();
for (const a of ADDITIONS) {
  if (!a || !a.id) { errors.push("Un blocco in aggiunte.js non ha id"); continue; }
  if (addIds.has(a.id)) errors.push(`Blocco ripetuto in aggiunte.js: ${a.id}`);
  addIds.add(a.id);
  for (const n of a.nodes || []) {
    const old = base.nodes.find((x) => x.id === n.id);
    if (old && normalize(old.label) !== normalize(n.label)) errors.push(`${a.id}: l'id opera "${n.id}" esiste già ("${old.label}"): scegli un id nuovo`);
    if (!n.label || !n.type || !n.branch) errors.push(`${a.id}: l'opera "${n.id}" deve avere label, type e branch`);
  }
  for (const c of a.characters || []) {
    if (!c.id?.startsWith("c_")) errors.push(`${a.id}: l'id personaggio "${c.id}" deve iniziare con c_`);
    if (base.characters.some((x) => x.id === c.id)) warnings.push(`${a.id}: il personaggio "${c.id}" esiste già: verranno riempiti solo i campi vuoti`);
  }
}

dupes(data.nodes, "Opera"); dupes(data.characters, "Personaggio"); dupes(data.edges, "Collegamento"); dupes(data.events, "Evento");
const nodeIds = new Set(data.nodes.map((n) => n.id));
const charIds = new Set(data.characters.map((c) => c.id));

for (const n of data.nodes) {
  if (!BRANCHES[n.branch]) errors.push(`Opera ${n.id}: branch "${n.branch}" non valido (validi: ${Object.keys(BRANCHES).join(", ")})`);
  if (!WORK_TYPES.includes(n.type)) errors.push(`Opera ${n.id}: type "${n.type}" non valido (validi: ${WORK_TYPES.join(", ")})`);
  if (!/\(\d{4}/.test(n.label || "")) warnings.push(`Opera ${n.id}: il titolo dovrebbe finire con l'anno, es. "Titolo (2027)"`);
  if (n.chrono !== undefined && typeof n.chrono !== "number") errors.push(`Opera ${n.id}: chrono deve essere un numero`);
}
const chronoSeen = new Map();
for (const n of data.nodes) if (typeof n.chrono === "number") {
  if (chronoSeen.has(n.chrono)) warnings.push(`Opere ${chronoSeen.get(n.chrono)} e ${n.id} hanno lo stesso chrono ${n.chrono}`);
  chronoSeen.set(n.chrono, n.id);
}
for (const e of data.edges) {
  if (!nodeIds.has(e.from) || !nodeIds.has(e.to)) errors.push(`Collegamento ${e.id}: opera inesistente (${e.from} → ${e.to})`);
  if (!e.label) warnings.push(`Collegamento ${e.id}: senza etichetta`);
}
for (const c of data.characters) {
  for (const w of c.works || []) if (!nodeIds.has(w)) errors.push(`Personaggio ${c.id}: opera inesistente "${w}"`);
  for (const [w, r] of Object.entries(c.roles || {})) {
    if (!(c.works || []).includes(w)) warnings.push(`Personaggio ${c.id}: ruolo in "${w}" ma l'opera non è tra le sue apparizioni`);
    if (!ROLE_OPTIONS.includes(r)) errors.push(`Personaggio ${c.id}: ruolo "${r}" non valido (validi: ${ROLE_OPTIONS.filter(Boolean).join(", ")})`);
  }
  for (const rel of c.relations || []) {
    if (!charIds.has(rel.id)) errors.push(`Personaggio ${c.id}: relazione con personaggio inesistente "${rel.id}"`);
    if (rel.kind && !REL_KINDS[rel.kind]) warnings.push(`Personaggio ${c.id}: tipo di relazione "${rel.kind}" sconosciuto (validi: ${Object.keys(REL_KINDS).join(", ")})`);
  }
  if (!(c.works || []).length) warnings.push(`Personaggio ${c.id}: nessuna apparizione`);
}
for (const e of data.events) {
  for (const w of e.works || []) if (!nodeIds.has(w)) errors.push(`Evento ${e.id}: opera inesistente "${w}"`);
  for (const c of e.characters || []) if (!charIds.has(c)) errors.push(`Evento ${e.id}: personaggio inesistente "${c}"`);
  if (typeof e.order !== "number") errors.push(`Evento ${e.id}: order deve essere un numero`);
}

console.log(`Catalogo: ${data.nodes.length} opere · ${data.characters.length} personaggi · ${data.edges.length} collegamenti · ${data.events.length} eventi`);
console.log(`Aggiunte: ${ADDITIONS.length} blocchi (nuovi: ${stats.nodes} opere, ${stats.characters} personaggi, ${stats.edges} collegamenti, ${stats.events} eventi, ${stats.links} apparizioni)`);
for (const w of warnings) console.log(`  avviso: ${w}`);
for (const e of errors) console.log(`  ERRORE: ${e}`);
if (errors.length) { console.log(`\n${errors.length} errori: correggili prima di pubblicare.`); process.exit(1); }
console.log(warnings.length ? `\nNessun errore (${warnings.length} avvisi).` : "\nTutto a posto.");
