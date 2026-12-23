// Marvel Nexus — doppioni: una scheda sola per ogni personaggio e per ogni identità.
// Regola di Antonio: versioni separate (linguette) solo se vengono da universi diversi;
// stesso personaggio e stesso universo = un'unica scheda, anche se cambia l'attore.
import { SPLITS } from "./english.js";

const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
/** Nome della persona senza identità, precisazioni tra parentesi e soprannomi tra virgolette. */
export const personKey = (name) => norm(String(name || "").split(" / ")[0].replace(/\([^)]*\)/g, "").replace(/["“”][^"“”]*["“”]/g, "")).replace(/\s+/g, " ").trim();
const universeKey = (u) => norm(u).replace(/^(earth|terra)[\s-]*/, "").replace(/^199999$/, "616").replace(/\s+/g, " ").trim();

/** Schede da fondere: id assorbito -> id che resta. */
export const MERGED = {
  ...Object.fromEntries(SPLITS.filter((s) => !s.to.universe).map((s) => [s.to.id, s.from])),
  c_tommy_vq: "c_tommy"
};
// Stesso nome e stesso universo, ma da tenere come versioni distinte dentro la stessa scheda.
const KEEP_APART = [["c_ultron", "c_ultron_human"], ["c_yukio", "c_yukio_wolv2"]];
const keptApart = (a, b) => KEEP_APART.some((p) => p.includes(a) && p.includes(b));

/** Gruppi di versioni riconosciuti dal nome (o dal vero nome): valgono anche per le schede create a mano. */
export function sameNameGroups(characters) {
  const byName = new Map();
  const add = (key, id) => { if (key) byName.set(key, [...(byName.get(key) || []), id]); };
  for (const c of characters) {
    const main = personKey(c.name), real = personKey(c.realName);
    add(main, c.id);
    if (real !== main && real.includes(" ")) add(real, c.id);
  }
  return [...byName.values()].filter((g) => g.length > 1);
}

const filled = (v) => Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && v !== "";
const union = (a, b, key = (x) => x) => { const seen = new Set((a || []).map(key)); return [...(a || []), ...(b || []).filter((x) => !seen.has(key(x)) && seen.add(key(x)))]; };

// Titoli scritti in modi diversi per la stessa opera ("L'inizio", "First Class", "X-Men: First Class").
const titleKey = (t) => norm(t).replace(/\s*\([^)]*\)\s*$/, "").replace(/^x-men: /, "").replace(/^l'inizio$/, "first class").trim();

/** Una biografia sola da due: presentazioni, poteri e percorso vengono riuniti sezione per sezione. */
function joinBios(a, b) {
  const split = (text) => {
    const out = { intro: [], powers: [], path: [] };
    for (const part of String(text).split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)) {
      const m = /^(Poteri e abilità|Percorso):\s*/i.exec(part);
      if (!m) out.intro.push(part);
      else out[m[1].toLowerCase() === "percorso" ? "path" : "powers"].push(part.slice(m[0].length).replace(/^./, (x) => x.toUpperCase()));
    }
    return out;
  };
  const x = split(a), y = split(b);
  const section = (label, list) => list.length ? `${label}: ${[...new Set(list)].join(" ")}` : "";
  return [[...new Set([...x.intro, ...y.intro])].join("\n\n"), section("Poteri e abilità", [...x.powers, ...y.powers].slice(0, 1)), section("Percorso", [...x.path, ...y.path])].filter(Boolean).join("\n\n");
}

/** Unisce "extra" dentro "base" senza perdere foto, opere, storia o testi. */
function mergeInto(base, extra) {
  const out = { ...base };
  for (const [k, v] of Object.entries(extra)) if (k !== "id" && !filled(out[k]) && filled(v)) out[k] = v;
  out.works = union(base.works, extra.works);
  out.roles = { ...(extra.roles || {}), ...(base.roles || {}) };
  const photos = union([base.photo, ...(base.photos || [])].filter(Boolean), [extra.photo, ...(extra.photos || [])].filter(Boolean));
  out.photo = photos[0] || ""; out.photos = photos.slice(1);
  const actors = union(String(base.actor || "").split(" · ").filter(Boolean), String(extra.actor || "").split(" · ").filter(Boolean));
  out.actor = actors.join(" · ");
  out.powers = union(base.powers, extra.powers, norm);
  out.affiliations = union(base.affiliations, extra.affiliations, norm);
  out.equipment = union(base.equipment, extra.equipment, (e) => norm(e.name));
  out.story = union(base.story, extra.story, (s) => titleKey(s.title));
  out.relations = union(base.relations, extra.relations, (r) => r.id);
  out.variants = union(base.variants, extra.variants);
  if (filled(base.bio) && filled(extra.bio) && base.bio.trim() !== extra.bio.trim()) out.bio = joinBios(base.bio, extra.bio);
  return out;
}

const mergeExtras = (a, b) => ({ ...b, ...Object.fromEntries(Object.entries(a).filter(([, v]) => filled(v))),
  photos: union([a.photo, ...(a.photos || [])].filter(Boolean), [b.photo, ...(b.photos || [])].filter(Boolean)).slice(1),
  photo: a.photo || b.photo || "" });

/** Serve una fusione delle schede note? (controllo veloce a ogni apertura) */
export const hasKnownDuplicates = (state) => { const ids = new Set(state.characters.map((c) => c.id)); return Object.entries(MERGED).some(([from, to]) => ids.has(from) && ids.has(to)); };

/**
 * Fonde i doppioni. Con all = true anche le schede con stesso nome e stesso universo create a mano.
 * slugAlias: vecchia identità -> nuova (es. "spider-man-noir" -> "spider-man").
 */
export function mergeDuplicates(state, { all = false, slugAlias = {} } = {}) {
  const byId = new Map(state.characters.map((c) => [c.id, c]));
  const target = new Map();
  for (const [from, to] of Object.entries(MERGED)) if (byId.has(from) && byId.has(to)) target.set(from, to);
  if (all) {
    const first = new Map();
    // Resta la scheda del catalogo (id "c_nome", senza codice generato); a parità la prima.
    const generated = (id) => /_(?=[a-z]*\d)[a-z0-9]{12,}$/.test(id);
    for (const c of [...state.characters].sort((a, b) => generated(a.id) - generated(b.id))) {
      if (target.has(c.id) || !universeKey(c.universe)) continue;
      const key = `${personKey(c.name)}|${universeKey(c.universe)}`;
      const other = first.get(key);
      if (!other) first.set(key, c.id);
      else if (!keptApart(other, c.id)) target.set(c.id, other);
    }
  }
  const finalId = (id) => { let x = id; for (let i = 0; i < 5 && target.has(x); i++) x = target.get(x); return x; };
  for (const id of target.keys()) { const to = finalId(id); byId.set(to, mergeInto(byId.get(to), byId.get(id))); }
  const order = new Map(state.nodes.map((n) => [titleKey(n.label), Number(/\((\d{4})/.exec(n.label)?.[1]) || 9999]));
  const touched = new Set([...target.keys()].map(finalId));
  const uniq = (list) => [...new Set((list || []).map(finalId))];
  const characters = state.characters.filter((c) => !target.has(c.id)).map(({ id }) => {
    const c = byId.get(id);
    const out = { ...c };
    if (c.relations) out.relations = union([], c.relations.map((r) => ({ ...r, id: finalId(r.id) })).filter((r) => r.id !== id), (r) => r.id);
    if (c.variants) out.variants = uniq(c.variants).filter((x) => x !== id);
    if (touched.has(id) && (c.story || []).every((s) => order.has(titleKey(s.title)))) out.story = [...c.story].sort((a, b) => order.get(titleKey(a.title)) - order.get(titleKey(b.title)));
    return out;
  });
  const events = (state.events || []).map((e) => ({ ...e, characters: uniq(e.characters) }));
  const extras = new Map();
  for (const m of state.mantles || []) {
    const [slug, wearer] = m.id.split("@");
    const newSlug = slugAlias[slug] || slug;
    let who = wearer ? finalId(wearer) : "";
    if (!who && newSlug !== slug) who = characters.find((c) => norm(c.name).replace(/[^a-z0-9]+/g, "-").includes(slug))?.id || "";
    const id = who ? `${newSlug}@${who}` : newSlug;
    extras.set(id, { ...(extras.has(id) ? mergeExtras(extras.get(id), m) : m), id });
  }
  return { next: { ...state, characters, events, mantles: [...extras.values()] }, merged: [...target].map(([from]) => [from, finalId(from)]) };
}
