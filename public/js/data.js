// Marvel Nexus — dati: costanti, utilità, ordinamenti, migrazioni e integrazione del catalogo.
import { INITIAL_DATA as BASE_DATA, CATALOG_PATCHES, PHASE_BY_ID } from "./catalog.js";
import { REVISION_V3 } from "./revision_v3.js";
import { REVISION_V5 } from "./revision_v5.js";
import { PROFILES, VARIANT_GROUPS } from "./profiles.js";
import { CHRONO, EVENTS } from "./timeline.js";
import { ADDITIONS } from "./aggiunte.js";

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
// 6 = eventi chiave e ordine cronologico della storia.
export const SCHEMA_VERSION = 6;

/* ---------------- Catalogo con schede estese ---------------- */
export const CATALOG_CHARACTERS = BASE_DATA.characters.map((c) => ({ ...c, ...(PROFILES[c.id] || {}) }));
const CHRONO_BY_ID = new Map(CHRONO.map(([id, year], i) => [id, { chrono: (i + 1) * 10, storyYear: year }]));
const CATALOG_NODES = BASE_DATA.nodes.map((n) => ({ ...n, ...(CHRONO_BY_ID.get(n.id) || {}) }));
export const CATALOG_EVENTS = EVENTS;
export const INITIAL_DATA = { nodes: CATALOG_NODES, edges: BASE_DATA.edges, characters: CATALOG_CHARACTERS, events: EVENTS };
export { CATALOG_PATCHES, PHASE_BY_ID, VARIANT_GROUPS };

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
    appliedAdditions: Array.isArray(s.appliedAdditions) ? s.appliedAdditions : []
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
  const ids = new Set(char.variants || []);
  for (const g of VARIANT_GROUPS) if (g.includes(char.id)) g.forEach((i) => ids.add(i));
  for (const c of characters) if ((c.variants || []).includes(char.id)) ids.add(c.id);
  ids.delete(char.id);
  const byId = new Map(characters.map((c) => [c.id, c]));
  return [...ids].map((i) => byId.get(i)).filter(Boolean);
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
    appliedAdditions: Array.isArray(obj.appliedAdditions) ? obj.appliedAdditions : []
  };
}

/* ---------------- Aggiunte al catalogo (js/aggiunte.js) ---------------- */
export { ADDITIONS };
const squashTitle = (label) => normalize(titleOf({ label })).replace(/[^a-z0-9]/g, "");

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
