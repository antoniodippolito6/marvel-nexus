// Marvel Nexus — dati: costanti, utilità, ordinamenti, migrazioni e integrazione del catalogo.
import { INITIAL_DATA as BASE_DATA, CATALOG_PATCHES, PHASE_BY_ID } from "./catalog.js";
import { REVISION_V3 } from "./revision_v3.js";
import { REVISION_V5 } from "./revision_v5.js";
import { PROFILES, VARIANT_GROUPS } from "./profiles.js";
import { CHRONO, EVENTS } from "./timeline.js";
import { ADDITIONS } from "./aggiunte.js";
import { sameNameGroups, personKey, MERGED, mergeDuplicates, hasKnownDuplicates, splitWrongMerges, universeKey } from "./duplicates.js";
import { TITLES_EN, NAMES_EN, SPLITS, SPLIT_GROUPS, englishText } from "./english.js";

/* ---------------- Gruppi, fasi e colori ---------------- */
export const SAGAS = {
  infinity: "Saga dell'Infinito",
  multiverse_mcu: "Saga del Multiverso"
};

export const BRANCHES = {
  infinity:       { color: "#8B5CF6", label: "Saga dell'Infinito",          short: "Infinito (senza fase)", saga: "infinity" },
  p1:             { color: "#C4B5FD", label: "Fase 1",                       short: "Fase 1", saga: "infinity" },
  p2:             { color: "#A78BFA", label: "Fase 2",                       short: "Fase 2", saga: "infinity" },
  p3:             { color: "#8B5CF6", label: "Fase 3",                       short: "Fase 3", saga: "infinity" },
  multiverse_mcu: { color: "#D946EF", label: "Saga del Multiverso",          short: "Multiverso (senza fase)", saga: "multiverse_mcu" },
  p4:             { color: "#F0ABFC", label: "Fase 4",                       short: "Fase 4", saga: "multiverse_mcu" },
  p5:             { color: "#E879F9", label: "Fase 5",                       short: "Fase 5", saga: "multiverse_mcu" },
  p6:             { color: "#D946EF", label: "Fase 6",                       short: "Fase 6", saga: "multiverse_mcu" },
  defenders:      { color: "#EF4444", label: "Defenders",                    short: "Defenders" },
  shield:         { color: "#3B82F6", label: "S.H.I.E.L.D. & Inumani",       short: "S.H.I.E.L.D." },
  animation:      { color: "#10B981", label: "Animazione",                   short: "Animazione" },
  sony:           { color: "#F97316", label: "Spider-Verse",                 short: "Spider-Verse" },
  xmen:           { color: "#EAB308", label: "X-Men",                        short: "X-Men" }
};

export const BRANCH_GROUPS = [
  { id: "infinity", label: "Saga dell'Infinito", saga: "infinity", keys: ["p1", "p2", "p3"] },
  { id: "multiverse_mcu", label: "Saga del Multiverso", saga: "multiverse_mcu", keys: ["p4", "p5", "p6"] },
  { id: "other", label: "Fuori dalle fasi", keys: ["defenders", "shield", "animation", "sony", "xmen"] }
];

export const MCU_ORDER = ["p1", "p2", "p3", "p4", "p5", "p6"];
export const WORK_TYPES = ["Film", "Serie TV", "Animazione", "Speciale"];
export const ROLE_OPTIONS = ["", "Protagonista", "Comprimario", "Cameo", "Variante", "Voce"];
export const REL_KINDS = {
  family: { label: "Famiglia", color: "#F9A8D4" },
  love:   { label: "Amore", color: "#F9A8D4" },
  ally:   { label: "Alleato", color: "#86EFAC" },
  rival:  { label: "Rivale", color: "#FCD34D" },
  enemy:  { label: "Nemico", color: "#FCA5A5" }
};
export const DEFAULT_BRANCH = "infinity";
const LEGACY_PHASEABLE = new Set(["infinity", "multiverse_mcu", "animation"]);

// Versione dello schema dati su Firestore:
// 2 = fasi MCU · 3 = revisione personaggi/legami · 4 = schede estese · 5 = uscite 2026 e schede per tutti
// 6 = eventi chiave e ordine cronologico della storia · 7 = varianti con il nome dell'universo (Terra-616…)
// 8 = universo Sony = Terra-688, correzioni (Jessica Drew Terra-404, Mac Gargan / Scorpione)
// 9 = titoli e nomi in inglese, versioni separate dei personaggi Fox (english.js)
// 10 = ripristino dei personaggi del catalogo mancanti nei dati (es. Beast della Fox), tranne quelli eliminati a mano.
// 11 = doppioni uniti (duplicates.js): si applica dopo le aggiunte, in app.js.
export const SCHEMA_VERSION = 11;
export { MERGED, personKey };

/* ---------------- Varianti e universi ---------------- */
// Gruppi di varianti aggiunti dopo la 2.4 (si uniscono a VARIANT_GROUPS di profiles.js quando hanno un membro in comune).
// Il primo id di ogni gruppo è la versione "principale", quella mostrata nell'elenco dei personaggi.
const EXTRA_VARIANT_GROUPS = [
  ["c_peter_mcu", "c_peter_1610"],
  ["c_miles", "c_miles_42"],
  ["c_may_mcu", "c_may_tasm", "c_may_1610"],
  ["c_ben_raimi", "c_ben_tasm", "c_ben_sony"],
  ["c_jjj_mcu", "c_jjj_raimi"],
  ["c_betty_brant_mcu", "c_betty_brant_raimi"],
  ["c_flash_mcu", "c_flash_tasm"],
  ["c_gwen_tasm", "c_gwen_raimi"],
  ["c_green_goblin_raimi", "c_norman_tasm"],
  ["c_harry_raimi", "c_harry_yfnsp"],
  ["c_doc_ock_raimi", "c_olivia_octavius", "c_otto_yfnsp"],
  ["c_rhino_tasm", "c_rhino_kraven"],
  ["c_george_stacy", "c_george_stacy_65"],
  ["c_gambit_dp3", "c_gambit_wolv"],
  ["c_bishop_xm97", "c_bishop_fox"],
  ["c_jubilee_xm97", "c_jubilee_fox"],
  ["c_xavier", "c_xavier_xm97"],
  ["c_cable_fox", "c_cable_xm97"],
  ["c_loki", "c_classic_loki", "c_kid_loki", "c_boastful_loki", "c_alligator_loki"],
  ["c_jean_grey", "c_jean_mcu"],
  ["c_tombstone_mcu", "c_lonnie"]
];
function mergeGroups(groups) {
  let out = [];
  for (const g of groups) {
    const hits = out.filter((o) => g.some((id) => o.includes(id)));
    if (!hits.length) { out.push([...new Set(g)]); continue; }
    const [first, ...others] = hits;
    for (const id of [...others.flat(), ...g]) if (!first.includes(id)) first.push(id);
    out = out.filter((o) => !others.includes(o));
  }
  return out;
}
export const ALL_VARIANT_GROUPS = mergeGroups([...VARIANT_GROUPS, ...EXTRA_VARIANT_GROUPS, ...SPLIT_GROUPS]);

// Universi scritti in modo uniforme, all'italiana: "Terra-616", "Terra-10005"…
const UNIVERSE_NAMES = {
  "Earth-199999": "Terra-616",
    "Fox X-Men Universe": "Terra-10005",
  "Fox X-Men Universe / Il Vuoto": "Terra-10005 / Il Vuoto",
  "Fox X-Men / Earth-10005": "Terra-10005",
  "Universo Fox / Il Vuoto": "Terra-10005 / Il Vuoto",
  "Il Vuoto (Deadpool & Wolverine)": "Il Vuoto",
  "Il Vuoto (Void)": "Il Vuoto",
  "Universo Blade / Il Vuoto": "Il Vuoto",
  "Futuro alternativo / Earth-10005": "Terra-10005 (futuro)",
  "X-Men '97": "Terra-92131",
  "Futuro distopico / X-Men '97": "Terra-92131 (futuro)",
  "Universo alternativo animato": "Universo animato",
  "Universo alternativo (What If...?)": "What If…?",
  "Universo alternativo senza Avengers": "What If…?",
  "Linea temporale Mohawk / What If...?": "What If…?",
  "Earth-82111 (What If...?)": "Terra-82111",
  "Earth-616B (Spider-Verse)": "Terra-616B",
  "Earth-50101 (Mumbattan)": "Terra-50101",
  "Fantastici Quattro (MCU)": "Terra-828",
  "Sony Spider-Verse": "Terra-688",
  "Universo Sony": "Terra-688",
  "Earth-199999 → universo Sony": "Terra-616 → Terra-688",
  "Earth-616 (Hex di Westview)": "Terra-616 (Westview)",
  "Universo corrotto dal Darkhold": "Universo distrutto (Darkhold)",
  "Linea temporale alternativa / Loki": "Linea temporale alternativa",
  "Multiverso / Vuoto": "Il Vuoto",
  "Multiverso / Regno Quantico": "Regno Quantico",
  "TVA (Time Variance Authority)": "TVA",
  "TVA / Linea temporale": "TVA"
};
export function normalizeUniverse(u) {
  const raw = String(u || "").trim();
  if (UNIVERSE_NAMES[raw]) return UNIVERSE_NAMES[raw];
  return raw.replace(/\bEarth-/g, "Terra-");
}
/** Nome senza le precisazioni tra parentesi usate per distinguere le varianti ("(Raimi)", "(Earth-838)"…). */
export function cleanVariantName(name) {
  return String(name || "")
    .replace(/\s*\([^)]*\)\s*$/, "")
    .replace("Peter Parker / The Amazing Spider-Man", "Peter Parker / Spider-Man")
    .trim();
}

/* ---------------- Catalogo con schede estese ---------------- */
const RAW_CHARACTERS = BASE_DATA.characters.map((c) => ({ ...c, ...(PROFILES[c.id] || {}) }));
const GROUPED_IDS = new Set(ALL_VARIANT_GROUPS.flat());
const tidyCharacter = (c) => ({
  ...c,
  universe: normalizeUniverse(c.universe),
  name: GROUPED_IDS.has(c.id) ? cleanVariantName(c.name) : c.name
});
export const CATALOG_CHARACTERS = RAW_CHARACTERS.map(tidyCharacter);
const RAW_BY_ID = new Map(RAW_CHARACTERS.map((c) => [c.id, c]));
const CHRONO_BY_ID = new Map(CHRONO.map(([id, year], i) => [id, { chrono: (i + 1) * 10, storyYear: year }]));
const CATALOG_NODES = BASE_DATA.nodes.map((n) => ({ ...n, ...(CHRONO_BY_ID.get(n.id) || {}) }));
export const CATALOG_EVENTS = EVENTS;
export { CATALOG_PATCHES, PHASE_BY_ID, VARIANT_GROUPS };

/**
 * Gruppi di varianti presenti nei dati: id -> elenco ordinato degli id del gruppo (il primo è il principale).
 * Unisce i gruppi del catalogo e le scelte fatte nell'editor (campo "variants").
 */
export function variantGroups(characters) {
  const exists = new Set(characters.map((c) => c.id));
  const groups = mergeGroups([
    ...ALL_VARIANT_GROUPS,
    ...characters.filter((c) => Array.isArray(c.variants) && c.variants.length).map((c) => [...c.variants, c.id]),
    ...sameNameGroups(characters)
  ]).map((g) => g.filter((id) => exists.has(id))).filter((g) => g.length > 1);
  const map = new Map();
  for (const g of groups) for (const id of g) map.set(id, g);
  return map;
}

/* ---------------- Utilità ---------------- */
const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ESC_MAP[c]);
export const isHttpUrl = (u) => Boolean(u && /^https?:\/\//i.test(String(u).trim()));
export const compareIt = (a, b) => String(a).localeCompare(String(b), "it", { sensitivity: "base" });
export const newId = (prefix) => `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export const branchStyle = (b) => BRANCHES[b] || BRANCHES[DEFAULT_BRANCH];
export const isPhase = (b) => /^p\d$/.test(b || "");
export const normalize = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function branchLabel(b) {
  const s = branchStyle(b);
  return isPhase(b) && s.saga ? `${s.label} · ${SAGAS[s.saga]}` : s.label;
}

export function matchesBranchFilter(branch, filter) {
  if (!filter || filter === "all") return true;
  if (filter.startsWith("saga:")) return branchStyle(branch).saga === filter.slice(5);
  return branch === filter;
}

/** Gruppo "macro" di un ramo per i filtri dei personaggi: infinity | multiverse_mcu | defenders | ... */
export function macroGroup(branch) {
  const s = branchStyle(branch);
  return s.saga || (BRANCHES[branch] ? branch : DEFAULT_BRANCH);
}

export function yearOf(work) {
  if (work.year) return Number(work.year);
  const m = /\((\d{4})/.exec(work.label || "");
  return m ? Number(m[1]) : 9999;
}

/** Titolo senza l'anno tra parentesi. */
export const titleOf = (work) => String(work.label || "").replace(/\s*\(\d{4}[^)]*\)\s*$/, "").trim() || work.label;

/** Ordine di uscita: anno, poi posizione nel catalogo. */
export function sortWorks(works, allNodes) {
  const pos = new Map(allNodes.map((n, i) => [n.id, i]));
  return [...works].sort((a, b) => (yearOf(a) - yearOf(b)) || ((pos.get(a.id) ?? 0) - (pos.get(b.id) ?? 0)));
}

export function plainState(s) {
  return {
    nodes: Array.isArray(s.nodes) ? s.nodes : [],
    edges: Array.isArray(s.edges) ? s.edges : [],
    characters: Array.isArray(s.characters) ? s.characters : [],
    events: Array.isArray(s.events) ? s.events : [],
    watched: s.watched && typeof s.watched === "object" ? s.watched : {},
    settings: s.settings && typeof s.settings === "object" ? s.settings : {},
    appliedAdditions: Array.isArray(s.appliedAdditions) ? s.appliedAdditions : [],
    mantles: Array.isArray(s.mantles) ? s.mantles : [],
    deletedCharacters: Array.isArray(s.deletedCharacters) ? s.deletedCharacters : [],
    collections: Array.isArray(s.collections) ? s.collections : null // null = non ancora create
  };
}

/** Ordine della storia: le opere con una posizione cronologica, nell'ordine in cui le vicende accadono. */
export function sortByStory(works, allNodes) {
  const pos = new Map(allNodes.map((n, i) => [n.id, i]));
  return works.filter((w) => typeof w.chrono === "number")
    .sort((a, b) => (a.chrono - b.chrono) || ((pos.get(a.id) ?? 0) - (pos.get(b.id) ?? 0)));
}
export const cloneState = (s) => JSON.parse(JSON.stringify(plainState(s)));

/** Varianti di un personaggio: gruppi del catalogo + eventuali scelte dell'utente. */
export function variantsOf(char, characters) {
  const g = variantGroups(characters).get(char.id) || [];
  const byId = new Map(characters.map((c) => [c.id, c]));
  return g.filter((i) => i !== char.id).map((i) => byId.get(i)).filter(Boolean);
}

/* ---------------- Migrazioni dei dati cloud ---------------- */
export function computePhaseMigration(state) {
  let changed = 0;
  const nodes = state.nodes.map((n) => {
    const phase = PHASE_BY_ID[n.id];
    if (phase && LEGACY_PHASEABLE.has(n.branch) && n.branch !== phase) { changed++; return { ...n, branch: phase }; }
    return n;
  });
  return { next: { ...state, nodes }, changed };
}

const union = (a, b) => [...new Set([...(a || []), ...(b || [])])];

export function computeRevisionV3(state) {
  const R = REVISION_V3;
  const stats = { merged: 0, removed: 0, worksFixed: 0, added: 0, edgesRemoved: 0, edgesAdded: 0, edgesRelabeled: 0 };
  const nodeIds = new Set(state.nodes.map((n) => n.id));
  const catalogById = new Map(CATALOG_CHARACTERS.map((c) => [c.id, c]));
  const removeSet = new Set(R.remove);
  const map = new Map();
  const source = state.characters.filter((c) => c && c.id && !removeSet.has(c.id));
  stats.removed = state.characters.length - source.length;
  const ordered = [...source.filter((c) => !R.merge[c.id]), ...source.filter((c) => R.merge[c.id])];
  for (const c of ordered) {
    const id = R.merge[c.id] || c.id;
    const prev = map.get(id);
    if (!prev) { map.set(id, { ...c, id, works: [...(c.works || [])] }); continue; }
    stats.merged++;
    prev.works = union(prev.works, c.works);
    for (const k of ["bio", "photo", "alias", "universe"]) if (!prev[k] && c[k]) prev[k] = c[k];
  }
  for (const [cid, fields] of Object.entries(R.fields)) {
    const ch = map.get(cid);
    if (!ch) continue;
    for (const [k, v] of Object.entries(fields)) if ((ch[k] ?? "") === (R.oldFields[cid]?.[k] ?? "")) ch[k] = v;
  }
  for (const ch of map.values()) {
    const cat = catalogById.get(ch.id);
    const oldCat = R.oldWorks[ch.id];
    if (!cat || !oldCat) continue;
    const oldSet = new Set(oldCat);
    const userAdded = (ch.works || []).filter((w) => !oldSet.has(w));
    const next = union(cat.works, userAdded).filter((w) => nodeIds.has(w));
    const before = (ch.works || []).filter((w) => nodeIds.has(w));
    if (next.length !== before.length || next.some((w) => !before.includes(w))) stats.worksFixed++;
    ch.works = next;
  }
  for (const cat of CATALOG_CHARACTERS) {
    if (R.oldWorks[cat.id] || map.has(cat.id)) continue;
    map.set(cat.id, { ...cat, works: cat.works.filter((w) => nodeIds.has(w)) });
    stats.added++;
  }
  const removeEdges = new Set(R.edgeRemove);
  let edges = state.edges.filter((e) => !removeEdges.has(e.id));
  stats.edgesRemoved = state.edges.length - edges.length;
  edges = edges.map((e) => {
    const fix = R.edgeLabels[e.id];
    if (!fix || (e.label || "") !== fix.oldLabel) return e;
    stats.edgesRelabeled++;
    const { dashes, ...rest } = e;
    return { ...rest, label: fix.label, ...(fix.dashes ? { dashes: true } : {}) };
  });
  const pairs = new Set(edges.flatMap((e) => [`${e.from}::${e.to}`, `${e.to}::${e.from}`]));
  const addIds = new Set(R.edgeAdd);
  for (const e of BASE_DATA.edges) {
    if (!addIds.has(e.id) || !nodeIds.has(e.from) || !nodeIds.has(e.to) || pairs.has(`${e.from}::${e.to}`)) continue;
    edges.push({ ...e });
    pairs.add(`${e.from}::${e.to}`);
    stats.edgesAdded++;
  }
  return { next: { ...state, edges, characters: [...map.values()] }, stats };
}

/** v4: aggiunge le schede estese ai personaggi del catalogo, senza toccare i campi già compilati. */
export function computeProfilesV4(state, idMap = {}) {
  let enriched = 0;
  const characters = state.characters.map((c) => {
    const p = PROFILES[c.id];
    if (!p) return c;
    const next = { ...c };
    let touched = false;
    for (const [k, v] of Object.entries(p)) {
      const cur = next[k];
      const empty = cur === undefined || cur === null || cur === "" || (Array.isArray(cur) && !cur.length) ||
        (typeof cur === "object" && !Array.isArray(cur) && !Object.keys(cur).length);
      if (!empty) continue;
      next[k] = k === "roles"
        ? Object.fromEntries(Object.entries(v).map(([w, r]) => [idMap[w] || w, r]).filter(([w]) => (c.works || []).includes(w)))
        : v;
      touched = true;
    }
    if (touched) enriched++;
    return next;
  });
  return { next: { ...state, characters }, enriched };
}

/** v5: uscite 2026 (Doomsday, VisionQuest, Punisher), Born Again S2, nuovi personaggi. Non duplica titoli già aggiunti a mano. */
export function computeRevisionV5(state) {
  const R = REVISION_V5;
  const stats = { nodes: 0, characters: 0, works: 0, edges: 0 };
  const squash = (s) => normalize(s).replace(/[^a-z0-9]/g, "");
  let nodes = [...state.nodes];
  const idMap = {};
  for (const nn of R.newNodes) {
    if (nodes.some((n) => n.id === nn.id)) { idMap[nn.id] = nn.id; continue; }
    const mine = nodes.find((n) => squash(n.label).includes(squash(R.match[nn.id])));
    if (mine) {
      idMap[nn.id] = mine.id;
      nodes = nodes.map((n) => n.id !== mine.id ? n : {
        ...n,
        branch: LEGACY_PHASEABLE.has(n.branch) || !BRANCHES[n.branch] ? nn.branch : n.branch,
        notes: n.notes || nn.notes, type: n.type || nn.type
      });
    } else {
      nodes.push({ ...nn });
      idMap[nn.id] = nn.id;
      stats.nodes++;
    }
  }
  nodes = nodes.map((n) => {
    if (n.id !== "ddba" || n.label !== R.oldDdbaLabel) return n;
    const notesUnchanged = !n.notes || R.ddba.notes.startsWith(n.notes);
    return { ...n, label: R.ddba.label, notes: notesUnchanged ? R.ddba.notes : n.notes };
  });
  const nodeIds = new Set(nodes.map((n) => n.id));
  const mapId = (id) => idMap[id] || id;

  const catalogById = new Map(CATALOG_CHARACTERS.map((c) => [c.id, c]));
  let characters = [...state.characters];
  for (const cid of R.newChars) {
    if (characters.some((c) => c.id === cid)) continue;
    const cat = catalogById.get(cid);
    characters.push({ ...cat, works: cat.works.map(mapId).filter((w) => nodeIds.has(w)) });
    stats.characters++;
  }
  characters = characters.map((c) => {
    let works = c.works || [];
    for (const [w, ids] of Object.entries(R.addWorks)) {
      const target = mapId(w);
      if (ids.includes(c.id) && nodeIds.has(target) && !works.includes(target)) { works = [...works, target]; stats.works++; }
    }
    let roles = c.roles;
    if (roles) for (const [from, to] of Object.entries(idMap)) {
      if (from !== to && roles[from] !== undefined) { roles = { ...roles, [to]: roles[from] }; delete roles[from]; }
    }
    return works === c.works && roles === c.roles ? c : { ...c, works, roles };
  });

  const edges = [...state.edges];
  const pairs = new Set(edges.flatMap((e) => [`${e.from}::${e.to}`, `${e.to}::${e.from}`]));
  for (const eid of R.newEdges) {
    const e = BASE_DATA.edges.find((x) => x.id === eid);
    if (!e) continue;
    const from = mapId(e.from), to = mapId(e.to);
    if (!nodeIds.has(from) || !nodeIds.has(to) || pairs.has(`${from}::${to}`) || edges.some((x) => x.id === eid)) continue;
    edges.push({ ...e, from, to });
    pairs.add(`${from}::${to}`); pairs.add(`${to}::${from}`);
    stats.edges++;
  }
  return { next: { ...state, nodes, edges, characters }, stats, idMap };
}

/** v6: eventi chiave e anno/ordine nella storia per le opere (solo dove mancano). */
export function computeTimelineV6(state) {
  const squash = (s) => normalize(s).replace(/[^a-z0-9]/g, "");
  let placed = 0;
  const nodes = state.nodes.map((n) => {
    if (typeof n.chrono === "number") return n;
    let info = CHRONO_BY_ID.get(n.id);
    if (!info) {
      // opere aggiunte a mano che corrispondono a un titolo del catalogo (es. Avengers: Doomsday)
      const match = Object.entries(REVISION_V5.match).find(([, key]) => squash(n.label).includes(squash(key)));
      if (match) info = CHRONO_BY_ID.get(match[0]);
    }
    if (!info) return n;
    placed++;
    return { ...n, chrono: info.chrono, storyYear: n.storyYear || info.storyYear };
  });
  const nodeIds = new Set(nodes.map((n) => n.id));
  const charIds = new Set(state.characters.map((c) => c.id));
  // id del catalogo -> id dell'opera dell'utente con lo stesso titolo
  const workAlias = {};
  for (const [catId, key] of Object.entries(REVISION_V5.match)) {
    if (nodeIds.has(catId)) continue;
    const mine = nodes.find((n) => squash(n.label).includes(squash(key)));
    if (mine) workAlias[catId] = mine.id;
  }
  const existing = new Set((state.events || []).map((e) => e.id));
  const added = EVENTS.filter((e) => !existing.has(e.id)).map((e) => ({
    ...e,
    works: e.works.map((w) => workAlias[w] || w).filter((w) => nodeIds.has(w)),
    characters: e.characters.filter((c) => charIds.has(c))
  }));
  return { next: { ...state, nodes, events: [...(state.events || []), ...added] }, placed, events: added.length };
}

/** Applica tutte le migrazioni necessarie partendo dalla versione salvata. */
export function migrate(state, version) {
  let next = state;
  let idMap = {};
  const notes = [];
  if (version < 2) {
    const r = computePhaseMigration(next); next = r.next;
    if (r.changed) notes.push(`${r.changed} titoli divisi nelle fasi`);
  }
  if (version < 3) {
    const { next: n, stats } = computeRevisionV3(next); next = n;
    notes.push(`${stats.merged} doppioni uniti, ${stats.worksFixed} personaggi corretti, ${stats.added} nuovi`);
  }
  if (version < 5) {
    const { next: n, stats, idMap: m } = computeRevisionV5(next); next = n; idMap = m;
    if (stats.nodes) notes.push(`${stats.nodes} nuove opere 2026`);
  }
  if (version < 5) {
    // Le schede estese vengono aggiunte (solo nei campi vuoti) a tutti i personaggi del catalogo.
    const r = computeProfilesV4(next, idMap); next = r.next;
    if (r.enriched) notes.push(`${r.enriched} schede personaggio completate`);
  }
  if (version < 6) {
    const r = computeTimelineV6(next); next = r.next;
    if (r.events) notes.push(`${r.events} eventi chiave`);
  }
  if (version < 7) {
    const r = computeVariantsV7(next); next = r.next;
    if (r.changed) notes.push(`${r.changed} schede con l'universo aggiornato`);
  }
  if (version < 8) {
    const r = computeFixesV8(next); next = r.next;
    if (r.changed) notes.push(`${r.changed} schede corrette`);
  }
  if (version < 9) {
    const r = computeEnglishV9(next); next = r.next;
    notes.push(`titoli in inglese (${r.titles}), ${r.names} nomi, ${r.split} nuove versioni`);
  }
  if (version < 10) {
    const r = computeRestoreV10(next); next = r.next;
    if (r.restored.length) notes.push(`${r.restored.length} personaggi del catalogo ripristinati`);
  }
  return { next, notes };
}

/* ---------------- Integrazione del catalogo (non distruttiva) ---------------- */
export function computeCatalogMerge(state) {
  const next = cloneState(state);
  const added = { nodes: 0, edges: 0, characters: 0 };
  const nodeIds = new Set(next.nodes.map((n) => n.id));
  for (const node of INITIAL_DATA.nodes) {
    if (!nodeIds.has(node.id)) { next.nodes.push({ ...node }); nodeIds.add(node.id); added.nodes++; }
  }
  const charIds = new Set(next.characters.map((c) => c.id));
  for (const ch of CATALOG_CHARACTERS) {
    if (!charIds.has(ch.id)) {
      next.characters.push({ ...ch, works: ch.works.filter((w) => nodeIds.has(w)) });
      charIds.add(ch.id); added.characters++;
    }
  }
  const pairs = new Set(next.edges.flatMap((e) => [`${e.from}::${e.to}`, `${e.to}::${e.from}`]));
  const edgeIds = new Set(next.edges.map((e) => e.id));
  for (const ed of [...INITIAL_DATA.edges, ...(CATALOG_PATCHES.extraEdges || [])]) {
    if (!nodeIds.has(ed.from) || !nodeIds.has(ed.to) || pairs.has(`${ed.from}::${ed.to}`)) continue;
    next.edges.push({ ...ed, id: edgeIds.has(ed.id) ? newId("e") : ed.id });
    pairs.add(`${ed.from}::${ed.to}`); pairs.add(`${ed.to}::${ed.from}`);
    edgeIds.add(ed.id); added.edges++;
  }
  const eventIds = new Set(next.events.map((e) => e.id));
  for (const ev of EVENTS) {
    if (eventIds.has(ev.id)) continue;
    next.events.push({ ...ev, works: ev.works.filter((w) => nodeIds.has(w)), characters: ev.characters.filter((c) => charIds.has(c)) });
    added.events = (added.events || 0) + 1;
  }
  for (const n of next.nodes) {
    const info = CHRONO_BY_ID.get(n.id);
    if (info && typeof n.chrono !== "number") { n.chrono = info.chrono; n.storyYear = n.storyYear || info.storyYear; }
  }
  return { next, added };
}

export function validateImported(obj) {
  if (!obj || typeof obj !== "object") throw new Error("Il file non contiene un oggetto JSON.");
  const { nodes, edges } = obj;
  const characters = obj.characters ?? [];
  if (!Array.isArray(nodes) || !Array.isArray(edges) || !Array.isArray(characters)) throw new Error("Mancano le liste nodes / edges / characters.");
  if (!nodes.length) throw new Error("Il backup non contiene titoli.");
  if (nodes.some((n) => !n || !n.id || !n.label)) throw new Error("Alcuni titoli non hanno id o titolo.");
  const ids = new Set(nodes.map((n) => n.id));
  return {
    nodes,
    edges: edges.filter((e) => e && e.id && ids.has(e.from) && ids.has(e.to)),
    characters: characters.filter((c) => c && c.id && c.name),
    events: Array.isArray(obj.events) ? obj.events.filter((e) => e && e.id && e.name) : [],
    watched: obj.watched && typeof obj.watched === "object" ? obj.watched : {},
    settings: obj.settings && typeof obj.settings === "object" ? obj.settings : {},
    appliedAdditions: Array.isArray(obj.appliedAdditions) ? obj.appliedAdditions : [],
    mantles: Array.isArray(obj.mantles) ? obj.mantles.filter((m) => m && m.id) : [],
    deletedCharacters: Array.isArray(obj.deletedCharacters) ? obj.deletedCharacters : [],
    collections: Array.isArray(obj.collections) ? obj.collections.filter((k) => k && k.id && k.name && Array.isArray(k.members)) : null
  };
}

/* ---------------- Aggiunte al catalogo (js/aggiunte.js) ---------------- */
export { ADDITIONS };
const squashTitle = (label) => normalize(titleOf({ label })).replace(/[^a-z0-9]/g, "");

/** Impronta breve di un testo: in nodeTexts/characterUpdates il valore vecchio può essere scritto come "#impronta". */
export function textHash(text) {
  let h = 0x811c9dc5;
  for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return `#${h.toString(16)}`;
}
// "from" è un valore, un'impronta oppure una lista di valori/impronte accettati.
const sameAsOld = (current, from) => (Array.isArray(from) ? from : [from]).some((f) => current === f || (typeof current === "string" && textHash(current) === f));

/** Blocchi di aggiunte non ancora applicati a questi dati. */
export function pendingAdditions(state, list = ADDITIONS) {
  const done = new Set(state.appliedAdditions || []);
  return list.filter((a) => a && a.id && !done.has(a.id));
}

/**
 * Applica i blocchi in modo non distruttivo: aggiunge ciò che manca, riempie solo i campi vuoti,
 * non cancella nulla. Restituisce i dati aggiornati, un riepilogo e gli eventuali riferimenti a id inesistenti.
 */
export function applyAdditions(state, list = ADDITIONS) {
  const pending = pendingAdditions(state, list);
  const next = cloneState(state);
  const stats = { blocks: 0, nodes: 0, characters: 0, edges: 0, events: 0, links: 0 };
  const missing = [];
  const empty = (v) => v === undefined || v === null || v === "" || (Array.isArray(v) && !v.length);
  for (const add of pending) {
    const alias = {}; // id del blocco -> id di un'opera già presente con lo stesso titolo
    const nodeIds = () => new Set(next.nodes.map((n) => n.id));
    const W = (id) => alias[id] || id;
    for (const n of add.nodes || []) {
      const same = next.nodes.find((x) => x.id === n.id || squashTitle(x.label) === squashTitle(n.label));
      if (same) {
        alias[n.id] = same.id;
        for (const [k, v] of Object.entries(n)) if (k !== "id" && empty(same[k]) && !empty(v)) same[k] = v;
        continue;
      }
      next.nodes.push({ poster: "", notes: "", ...n }); stats.nodes++;
    }
    const nIds = nodeIds();
    const known = (id, where) => { if (nIds.has(W(id))) return true; missing.push(`${add.id}: opera "${id}" (${where})`); return false; };
    for (const [id, fields] of Object.entries(add.nodeUpdates || {})) {
      const n = next.nodes.find((x) => x.id === W(id));
      if (!n) { missing.push(`${add.id}: opera "${id}" (nodeUpdates)`); continue; }
      for (const [k, v] of Object.entries(fields)) if (empty(n[k]) && !empty(v)) n[k] = v;
    }
    const charById = new Map(next.characters.map((c) => [c.id, c]));
    for (const c of add.characters || []) {
      const works = (c.works || []).filter((w) => known(w, `apparizioni di ${c.id}`)).map(W);
      const roles = Object.fromEntries(Object.entries(c.roles || {}).map(([w, r]) => [W(w), r]));
      const have = charById.get(c.id);
      if (have) {
        for (const [k, v] of Object.entries(c)) if (!["id", "works", "roles"].includes(k) && empty(have[k]) && !empty(v)) have[k] = v;
        have.works = [...new Set([...(have.works || []), ...works])];
        have.roles = { ...roles, ...(have.roles || {}) };
        continue;
      }
      const fresh = { photo: "", bio: "", ...c, works, roles };
      next.characters.push(fresh); charById.set(c.id, fresh); stats.characters++;
    }
    // nodeTexts: { id: { campo: [valore vecchio, valore nuovo] } } — come characterUpdates, ma per le opere.
    for (const [id, fields] of Object.entries(add.nodeTexts || {})) {
      const n = next.nodes.find((x) => x.id === W(id));
      if (!n) { missing.push(`${add.id}: opera "${id}" (nodeTexts)`); continue; }
      for (const [k, [from, to]] of Object.entries(fields)) if (sameAsOld(n[k], from) || empty(n[k])) n[k] = to;
    }
    // characterUpdates: { id: { campo: [valore vecchio, valore nuovo] } } — cambia solo se il campo è ancora quello vecchio (o vuoto).
    for (const [cid, fields] of Object.entries(add.characterUpdates || {})) {
      const c = charById.get(cid);
      if (!c) { missing.push(`${add.id}: personaggio "${cid}" (characterUpdates)`); continue; }
      for (const [k, [from, to]] of Object.entries(fields)) if (sameAsOld(c[k], from) || empty(c[k])) c[k] = to;
    }
    // powerUpdates: { id: [poteri di prima, poteri nuovi] } — solo se l'elenco non è stato cambiato a mano.
    for (const [cid, [from, to]] of Object.entries(add.powerUpdates || {})) {
      const c = charById.get(cid);
      if (c && (empty(c.powers) || JSON.stringify(c.powers) === JSON.stringify(from))) c.powers = [...to];
    }
    // collections: { idRaccolta: [idPersonaggio] } — aggiunge personaggi nuovi a raccolte esistenti.
    if (Array.isArray(next.collections)) for (const [kid, ids] of Object.entries(add.collections || {})) {
      next.collections = next.collections.map((k) => (k.id === kid ? { ...k, members: [...new Set([...k.members, ...ids.filter((x) => charById.has(x))])] } : k));
    }
    for (const [cid, works] of Object.entries(add.characterWorks || {})) {
      const c = charById.get(cid);
      if (!c) { missing.push(`${add.id}: personaggio "${cid}" (characterWorks)`); continue; }
      for (const w of works) if (known(w, `characterWorks ${cid}`) && !(c.works || []).includes(W(w))) { c.works = [...(c.works || []), W(w)]; stats.links++; }
    }
    for (const [cid, map] of Object.entries(add.roles || {})) {
      const c = charById.get(cid);
      if (!c) { missing.push(`${add.id}: personaggio "${cid}" (roles)`); continue; }
      for (const [w, r] of Object.entries(map)) if (known(w, `ruolo di ${cid}`) && !c.roles?.[W(w)]) c.roles = { ...(c.roles || {}), [W(w)]: r };
    }
    const pairs = new Set(next.edges.flatMap((e) => [`${e.from}::${e.to}`, `${e.to}::${e.from}`]));
    const edgeIds = new Set(next.edges.map((e) => e.id));
    for (const e of add.edges || []) {
      if (!known(e.from, `collegamento ${e.id}`) || !known(e.to, `collegamento ${e.id}`)) continue;
      const from = W(e.from), to = W(e.to);
      if (pairs.has(`${from}::${to}`)) continue;
      next.edges.push({ ...e, from, to, id: edgeIds.has(e.id) ? newId("e") : e.id });
      pairs.add(`${from}::${to}`); pairs.add(`${to}::${from}`); edgeIds.add(e.id); stats.edges++;
    }
    const evIds = new Set(next.events.map((e) => e.id));
    const keepChar = (cid, where) => { if (charById.has(cid)) return true; missing.push(`${add.id}: personaggio "${cid}" (${where})`); return false; };
    for (const ev of add.events || []) {
      if (evIds.has(ev.id)) continue;
      next.events.push({ ...ev,
        works: (ev.works || []).filter((w) => known(w, `evento ${ev.id}`)).map(W),
        characters: (ev.characters || []).filter((c) => keepChar(c, `evento ${ev.id}`)) });
      evIds.add(ev.id); stats.events++;
    }
    for (const [eid, link] of Object.entries(add.eventLinks || {})) {
      const ev = next.events.find((e) => e.id === eid);
      if (!ev) { missing.push(`${add.id}: evento "${eid}" (eventLinks)`); continue; }
      const works = (link.works || []).filter((w) => known(w, `eventLinks ${eid}`)).map(W);
      const chars = (link.characters || []).filter((c) => keepChar(c, `eventLinks ${eid}`));
      ev.works = [...new Set([...(ev.works || []), ...works])];
      ev.characters = [...new Set([...(ev.characters || []), ...chars])];
    }
    next.appliedAdditions = [...next.appliedAdditions, add.id];
    stats.blocks++;
  }
  return { next, stats, missing };
}

/* ---------------- Migrazione 7: varianti chiamate con il loro universo ---------------- */
// Cambia nome e universo solo se sono ancora quelli originali del catalogo: le modifiche fatte a mano restano.
export function computeVariantsV7(state) {
  let changed = 0;
  const characters = state.characters.map((c) => {
    const raw = RAW_BY_ID.get(c.id);
    if (!raw) return c;
    const out = { ...c };
    if (c.universe === raw.universe && normalizeUniverse(raw.universe) !== raw.universe) out.universe = normalizeUniverse(raw.universe);
    if (GROUPED_IDS.has(c.id) && c.name === raw.name && cleanVariantName(raw.name) !== raw.name) out.name = cleanVariantName(raw.name);
    if (out.universe !== c.universe || out.name !== c.name) changed++;
    return out;
  });
  return { next: { ...state, characters }, changed };
}

/* ---------------- Identità da eroe o villain (Spider-Man, Iron Man…) ---------------- */
// Nascono dalla seconda parte del nome: "Peter Parker / Spider-Man" -> la persona Peter Parker e l'identità Spider-Man.
// Personaggi in cui la seconda parte non è un'identità da eroe o villain:
const MANTLE_SKIP = new Set(["c_kang", "c_mar_vell", "c_varra", "c_toussaint", "c_milo_morbius"]);
// Stesse identità scritte in modi diversi, e parti del nome che non sono identità (null):
const MANTLE_RENAME = {
  "Vedova Nera": "Black Widow (Vedova Nera)", "Black Widow": "Black Widow (Vedova Nera)",
  "Occhio di Falco": "Hawkeye (Occhio di Falco)", "Hawkeye": "Hawkeye (Occhio di Falco)",
  "Steven Grant": null, "Morph (X-Men '97)": "Morph",
  // Gli Uomini Ragno degli altri mondi sono versioni di Spider-Man.
  "Spider-Man Noir": "Spider-Man", "Spider-Man India": "Spider-Man", "Spider-Man 2099": "Spider-Man",
  "Spider-Punk": "Spider-Man", "Spider-Ham": "Spider-Man", "Scarlet Spider": "Spider-Man"
};
// Chi ha indossato un'identità anche se il suo nome non la riporta:
const MANTLE_EXTRA = {
  "Falcon": ["c_sam"], "Wasp": ["c_janet"], "Ant-Man": ["c_hank_pym"], "Black Panther": ["c_tchaka"],
  "Captain America": ["c_john_walker"], "Doctor Strange": ["c_supreme_strange", "c_illuminati_strange", "c_sinister_strange"]
};
// Lo slug usa solo la parte inglese: "Black Panther (Pantera Nera)" -> "black-panther".
export const mantleSlug = (name) => normalize(String(name || "").replace(/\s*\([^)]*\)\s*$/, "")).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Vecchi indirizzi di identità confluite in un'altra: "spider-man-noir" -> "spider-man". */
export const MANTLE_ALIAS = Object.fromEntries(Object.entries(MANTLE_RENAME).filter(([, to]) => to)
  .map(([from, to]) => [mantleSlug(from), mantleSlug(to)]).filter(([from, to]) => from !== to));
/** Personaggi del catalogo con le aggiunte: id -> scheda originale. */
let fullCatalog = null;
const catalogById = () => fullCatalog || (fullCatalog = new Map(applyAdditions({ ...plainState(cloneState(INITIAL_DATA)), appliedAdditions: [] }).next.characters.map((c) => [c.id, c])));
const mergeOptions = () => ({ slugAlias: MANTLE_ALIAS, isCatalog: (id) => catalogById().has(id) });

/**
 * Universi: "Earth-" diventa "Terra-"; se due versioni dello stesso personaggio hanno lo stesso universo
 * ma nel catalogo sono di mondi diversi, torna quello del catalogo (es. i tre Peter Parker tutti su Earth-616).
 */
export function fixUniverses(state) {
  const catalog = catalogById();
  const groups = variantGroups(state.characters);
  const byId = new Map(state.characters.map((c) => [c.id, c]));
  const characters = state.characters.map((c) => {
    let universe = normalizeUniverse(c.universe);
    const own = catalog.get(c.id);
    if (own && universeKey(universe) !== universeKey(own.universe)) {
      const clash = (groups.get(c.id) || []).some((id) => id !== c.id && catalog.has(id)
        && universeKey(byId.get(id).universe) === universeKey(universe) && universeKey(catalog.get(id).universe) !== universeKey(own.universe));
      if (clash) universe = own.universe;
    }
    return universe === (c.universe || "") ? c : { ...c, universe };
  });
  return { ...state, characters };
}

// Fino alla 3.0.0 l'editor scriveva da solo "Terra-616" nelle schede senza universo: bastava salvarle.
const UNIVERSE_FIX = "fix-2026-12-universi";
// Film che stanno tutti in un solo universo: servono per le schede create a mano.
const WORK_UNIVERSE = {
  raimi1: "Terra-96283", raimi2: "Terra-96283", raimi3: "Terra-96283", tasm1: "Terra-120703", tasm2: "Terra-120703",
  venom1: "Terra-688", venom2: "Terra-688", venom3: "Terra-688", morbius: "Terra-688", mweb: "Terra-688", kraven: "Terra-688",
  x1: "Terra-10005", x2: "Terra-10005", x3: "Terra-10005", xfc: "Terra-10005", xdofp: "Terra-10005", xapoc: "Terra-10005", xdp: "Terra-10005",
  wolv1: "Terra-10005", wolv2: "Terra-10005", logan: "Terra-10005", dp1: "Terra-10005", dp2: "Terra-10005", newmut: "Terra-10005",
  xm97: "Terra-92131", yfnsp: "Terra-86445", f4_25: "Terra-828"
};
/** Una volta sola: chi è su Terra-616 (o senza universo) ma nel catalogo sta altrove torna al suo universo. */
export function fixDefaultUniverse(state) {
  if ((state.appliedAdditions || []).includes(UNIVERSE_FIX)) return { next: state, fixed: [] };
  const catalog = catalogById();
  const twins = [...catalog.values()];
  const fixed = [];
  const characters = state.characters.map((c) => {
    if (!["", "616"].includes(universeKey(c.universe))) return c;
    const own = catalog.get(c.id);
    let right = own?.universe || "";
    if (!own) {
      // Creata a mano: stesso personaggio negli stessi film, oppure film di un solo universo.
      const same = [...new Set(twins.filter((t) => personKey(t.name) === personKey(c.name) && (t.works || []).some((w) => (c.works || []).includes(w))).map((t) => t.universe))];
      const films = [...new Set((c.works || []).map((w) => WORK_UNIVERSE[w] || "?"))];
      right = same.length === 1 ? same[0] : films.length === 1 && films[0] !== "?" ? films[0] : "";
    }
    if (!right || right === c.universe || (c.universe && /^Terra-616(?!\w)/.test(right))) return c;
    const out = { ...c, universe: right };
    fixed.push(out);
    return out;
  });
  return { next: { ...state, characters, appliedAdditions: [...(state.appliedAdditions || []), UNIVERSE_FIX] }, fixed };
}

// Segno lasciato nei dati quando le unioni sbagliate della 2.14.0 sono state controllate.
const SPLIT_FIX = "fix-2026-12-unioni";
const markFixed = (state) => ({ ...state, appliedAdditions: [...new Set([...(state.appliedAdditions || []), SPLIT_FIX])] });
export const needsSplitFix = (state) => !(state.appliedAdditions || []).includes(SPLIT_FIX);

/** Unisce i doppioni: quelli noti sempre, quelli creati a mano solo passando allo schema 11. */
export function unifyDuplicates(state, version) {
  const all = version < 11;
  if (!all && !hasKnownDuplicates(state)) return { next: state, merged: [] };
  const r = mergeDuplicates(all ? fixUniverses(state) : state, { ...mergeOptions(), all });
  return all ? { ...r, next: markFixed(r.next) } : r;
}

/** Ripara i dati passati dalla 2.14.0 usando una copia fatta prima. checked = la copia era utilizzabile. */
export function repairSplit(state, copy) {
  const before = applyAdditions(plainState(copy)).next;
  const r = splitWrongMerges(state, before, mergeOptions());
  return { restored: r.restored, next: r.next };
}
export const finishSplitFix = (state) => markFixed(fixUniverses(state));

/** Nomi delle identità di un personaggio (vuoto se è solo una persona o solo un'identità). */
export function mantleNamesOf(c) {
  if (!c || MANTLE_SKIP.has(c.id)) return [];
  return String(c.name || "").split(" / ").slice(1).map((x) => x.trim())
    .map((x) => (x in MANTLE_RENAME ? MANTLE_RENAME[x] : x)).filter(Boolean);
}

/** Tutte le identità: slug -> { id, name, wearers: [id personaggio] } e personaggio -> [slug]. */
export function buildMantles(characters) {
  const bySlug = new Map();
  const byChar = new Map();
  const add = (name, cid) => {
    const id = mantleSlug(name);
    if (!id) return;
    if (!bySlug.has(id)) bySlug.set(id, { id, name, wearers: [] });
    const m = bySlug.get(id);
    if (!m.wearers.includes(cid)) m.wearers.push(cid);
    if (!byChar.has(cid)) byChar.set(cid, []);
    if (!byChar.get(cid).includes(id)) byChar.get(cid).push(id);
  };
  for (const c of characters) for (const name of mantleNamesOf(c)) add(name, c.id);
  const exists = new Set(characters.map((c) => c.id));
  for (const [name, ids] of Object.entries(MANTLE_EXTRA)) {
    if (!bySlug.has(mantleSlug(name))) continue;
    for (const cid of ids) if (exists.has(cid)) add(name, cid);
  }
  // Se la stessa identità è scritta in più modi, vale quello più usato.
  const used = new Map();
  for (const c of characters) for (const n of mantleNamesOf(c)) used.set(n, (used.get(n) || 0) + 1);
  for (const [n, count] of used) { const m = bySlug.get(mantleSlug(n)); if (m && count > (used.get(m.name) || 0)) m.name = n; }
  return { bySlug, byChar };
}

/* ---------------- Eroe e persona ---------------- */
// Il cui nome principale è già quello da eroe: la persona è il vero nome.
const HERO_MAIN = { c_supreme_strange: "Stephen Strange", c_sinister_strange: "Stephen Strange" };
/** Identità di un personaggio, nell'ordine in cui si mostrano: [{ slug, name }]. Vuoto se ha un solo volto. */
export function heroFaces(c) {
  if (!c || MANTLE_SKIP.has(c.id)) return [];
  if (HERO_MAIN[c.id]) return [{ slug: "doctor-strange", name: c.name }];
  const faces = [];
  const add = (slug, name) => { if (slug && !faces.some((f) => f.slug === slug)) faces.push({ slug, name }); };
  for (const own of String(c.name || "").split(" / ").slice(1).map((x) => x.trim()).filter(Boolean)) {
    const shared = own in MANTLE_RENAME ? MANTLE_RENAME[own] : own;
    if (shared) add(mantleSlug(shared), own);
  }
  for (const [name, ids] of Object.entries(MANTLE_EXTRA)) if (ids.includes(c.id)) add(mantleSlug(name), name);
  return faces;
}
export const personName = (c) => HERO_MAIN[c.id] || String(c.name || "").split(" / ")[0].trim();

/* ---------------- Raccolte ---------------- */
const COLLECTION_NAMES = { "wade-wilson": "Deadpool", "loki-laufeyson": "Loki", "kang-the-conqueror": "Kang", "vision": "Vision (Visione)",
  "marie-d-ancanto": "Rogue", "michelle-mj-jones-watson": "MJ" };
/** Raccolte di partenza: chi porta la stessa identità e lo stesso personaggio in altri mondi. Poi le cambia Antonio. */
export function buildCollections(characters) {
  const byId = new Map(characters.map((c) => [c.id, c]));
  const list = [];
  const push = (id, name, members) => {
    if (members.length < 2 || list.some((k) => members.every((m) => k.members.includes(m)))) return;
    let unique = id; while (list.some((k) => k.id === unique)) unique += "-2";
    list.push({ id: unique, name, members });
  };
  for (const m of buildMantles(characters).bySlug.values()) push(m.id, m.name, m.wearers);
  const seen = new Set();
  for (const g of variantGroups(characters).values()) {
    if (seen.has(g[0])) continue;
    seen.add(g[0]);
    const name = personName(byId.get(g[0])), slug = mantleSlug(name);
    push(slug, COLLECTION_NAMES[slug] || name, [...g]);
  }
  return list.sort((a, b) => compareIt(a.name, b.name));
}
/** Fissa le raccolte nei dati la prima volta; dopo non le tocca più. */
export const withCollections = (state) => (state.collections || needsSplitFix(state) ? state : { ...state, collections: buildCollections(state.characters) });

/* ---------------- Migrazione 8: universo Sony = Terra-688 e piccole correzioni ---------------- */
// Cambia solo i valori ancora uguali a quelli scritti dall'app (le modifiche a mano restano).
const FIXES_V8 = [
  { id: "c_jessica_drew", field: "universe", from: "Terra-332", to: "Terra-404" },
  { id: "c_mac_gargan", field: "name", from: "Mac Gargan", to: "Mac Gargan / Scorpione" }
];
export function computeFixesV8(state) {
  let changed = 0;
  const characters = state.characters.map((c) => {
    const out = { ...c };
    if (c.universe === "Universo Sony") out.universe = "Terra-688";
    if (c.universe === "Terra-616 → Universo Sony") out.universe = "Terra-616 → Terra-688";
    for (const f of FIXES_V8) if (f.id === c.id && c[f.field] === f.from) out[f.field] = f.to;
    if (out.universe !== c.universe || out.name !== c.name) changed++;
    return out;
  });
  return { next: { ...state, characters }, changed };
}

/* ---------------- Migrazione 9: titoli e nomi in inglese, versioni separate ---------------- */
function englishChar(c) {
  return {
    ...c,
    status: englishText(c.status), summary: englishText(c.summary), bio: englishText(c.bio), alias: englishText(c.alias),
    affiliations: Array.isArray(c.affiliations) ? c.affiliations.map(englishText) : c.affiliations,
    story: Array.isArray(c.story) ? c.story.map((st) => ({ ...st, title: englishText(st.title), text: englishText(st.text) })) : c.story,
    equipment: Array.isArray(c.equipment) ? c.equipment.map((e) => ({ ...e, note: englishText(e.note) })) : c.equipment
  };
}
function applySplits(characters) {
  const list = characters.map((c) => ({ ...c, works: [...(c.works || [])], roles: { ...(c.roles || {}) } }));
  const byId = new Map(list.map((c) => [c.id, c]));
  let created = 0;
  for (const sp of SPLITS) {
    const from = byId.get(sp.from);
    if (!from || byId.has(sp.to.id)) continue;
    const move = sp.move.filter((w) => from.works.includes(w));
    const copy = (sp.copy || []).filter((w) => from.works.includes(w));
    if (!move.length && !copy.length) continue;
    const works = [...move, ...copy];
    const fresh = {
      name: from.name, alias: from.alias, realName: from.realName, universe: from.universe, branch: from.branch,
      affiliations: from.affiliations || [], powers: from.powers || [], equipment: from.equipment || [],
      relations: from.relations || [], photo: "", photos: [], bio: "", story: [],
      ...sp.to,
      works,
      roles: Object.fromEntries(works.map((w) => [w, sp.roles?.[w] || from.roles[w] || ""]).filter(([, r]) => r))
    };
    from.works = from.works.filter((w) => !move.includes(w));
    for (const w of move) delete from.roles[w];
    for (const [w, r] of Object.entries(sp.fromRoles || {})) if (from.works.includes(w)) from.roles[w] = r;
    if (sp.actorFrom && from.actor === sp.actorFrom) from.actor = sp.actorTo;
    if (sp.statusFrom && from.status === sp.statusFrom) from.status = sp.statusTo;
    list.push(fresh); byId.set(fresh.id, fresh); created++;
  }
  return { list, created };
}
export function computeEnglishV9(state) {
  let titles = 0, names = 0;
  const nodes = state.nodes.map((n) => {
    const t = TITLES_EN[n.id];
    const label = t && n.label === t[0] ? (titles++, t[1]) : n.label;
    return { ...n, label, notes: englishText(n.notes) };
  });
  const slugMap = new Map();
  const renamed = state.characters.map((c) => {
    const r = NAMES_EN[c.id];
    if (!r || c.name !== r[0]) return englishChar(c);
    names++;
    const oldSubs = r[0].split(" / ").slice(1), newSubs = r[1].split(" / ").slice(1);
    oldSubs.forEach((o, i) => { if (newSubs[i] && mantleSlug(o) !== mantleSlug(newSubs[i])) slugMap.set(mantleSlug(o), mantleSlug(newSubs[i])); });
    return englishChar({ ...c, name: r[1] });
  });
  const { list: characters, created } = applySplits(renamed);
  const events = (state.events || []).map((e) => ({ ...e, summary: englishText(e.summary), consequences: englishText(e.consequences), when: englishText(e.when) }));
  const edges = (state.edges || []).map((e) => ({ ...e, label: englishText(e.label) }));
  // Foto e descrizioni delle identità salvate con il vecchio nome italiano.
  const mantles = (state.mantles || []).map((m) => {
    const [slug, who] = String(m.id).split("@");
    const to = slugMap.get(slug);
    return to ? { ...m, id: who ? `${to}@${who}` : to } : m;
  });
  return { next: { ...state, nodes, edges, characters, events, mantles }, titles, names, split: created };
}

// Il catalogo di partenza è già in inglese e con le versioni separate (stessa trasformazione della migrazione 9).
export const INITIAL_DATA = computeEnglishV9({ nodes: CATALOG_NODES, edges: BASE_DATA.edges, characters: CATALOG_CHARACTERS, events: EVENTS, mantles: [] }).next;

/* ---------------- Migrazione 10: personaggi del catalogo mancanti ---------------- */
// Rimette i personaggi del catalogo che non sono nei dati (per id), saltando quelli eliminati a mano
// (deletedCharacters) e quelli che esistono già con lo stesso nome e universo sotto un altro id.
export function computeRestoreV10(state) {
  const have = new Set(state.characters.map((c) => c.id));
  const deleted = new Set(state.deletedCharacters || []);
  const nodeIds = new Set(state.nodes.map((n) => n.id));
  const key = (c) => `${normalize(cleanVariantName(c.name))}|${normalize(c.universe)}`;
  const keys = new Set(state.characters.map(key));
  const restored = [];
  for (const cat of INITIAL_DATA.characters) {
    if (have.has(cat.id) || deleted.has(cat.id) || keys.has(key(cat))) continue;
    const works = (cat.works || []).filter((w) => nodeIds.has(w));
    restored.push(JSON.parse(JSON.stringify({ ...cat, works, roles: Object.fromEntries(Object.entries(cat.roles || {}).filter(([w]) => works.includes(w))) })));
  }
  return { next: { ...state, characters: [...state.characters, ...restored] }, restored: restored.map((c) => c.id) };
}
