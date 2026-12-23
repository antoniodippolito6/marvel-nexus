// Marvel Nexus — doppioni: una scheda sola per ogni personaggio e per ogni identità.
// Regola di Antonio: versioni separate (linguette) solo se vengono da universi diversi;
// stesso personaggio e stesso universo = un'unica scheda, anche se cambia l'attore.
import { SPLITS } from "./english.js";

const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
/** Nome della persona senza identità, precisazioni tra parentesi e soprannomi tra virgolette. */
export const personKey = (name) => norm(String(name || "").split(" / ")[0].replace(/\([^)]*\)/g, "").replace(/["“”][^"“”]*["“”]/g, "")).replace(/\s+/g, " ").trim();
export const universeKey = (u) => norm(u).replace(/^(earth|terra)[\s-]*/, "").replace(/^199999$/, "616").replace(/\s+/g, " ").trim();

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

const canJoin = (a, b, isCatalog) => !(isCatalog(a.id) && isCatalog(b.id)) && (!a.actor || !b.actor || norm(a.actor) === norm(b.actor));

/** Serve una fusione delle schede note? (controllo veloce a ogni apertura) */
export const hasKnownDuplicates = (state) => { const ids = new Set(state.characters.map((c) => c.id)); return Object.entries(MERGED).some(([from, to]) => ids.has(from) && ids.has(to)); };

/**
 * Fonde i doppioni. Con all = true anche le schede con stesso nome e stesso universo create a mano.
 * Due schede del catalogo (isCatalog) non si fondono mai per somiglianza, e nemmeno due schede con attori diversi:
 * nei dati di Antonio più versioni avevano lo stesso universo scritto per sbaglio. legacy = regola della 2.14.0, serve solo a riparare.
 * slugAlias: vecchia identità -> nuova (es. "spider-man-noir" -> "spider-man").
 */
export function mergeDuplicates(state, { all = false, slugAlias = {}, isCatalog = () => false, legacy = false } = {}) {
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
      else if (!keptApart(other, c.id) && (legacy || canJoin(byId.get(other), c, isCatalog))) target.set(c.id, other);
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

/* ---------------- Riparazione delle schede fuse per errore dalla 2.14.0 ---------------- */
const stable = (v) => JSON.stringify(v, (_k, x) => x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => a < b ? -1 : 1)) : x) ?? "";
const sameValue = (a, b) => (!filled(a) && !filled(b)) || stable(a) === stable(b);

/** Valore giusto (ok) più le sole modifiche fatte a mano dopo l'unione (differenze tra bad e now). */
function keepEdits(ok, bad, now) {
  if (Array.isArray(now) && (Array.isArray(bad) || !filled(bad))) {
    const wasBad = new Set((bad || []).map(stable)), isNow = new Set(now.map(stable));
    return union((ok || []).filter((x) => !wasBad.has(stable(x)) || isNow.has(stable(x))), now.filter((x) => !wasBad.has(stable(x))), stable);
  }
  if (now && typeof now === "object") {
    const out = { ...(ok || {}) };
    for (const k of new Set([...Object.keys(now), ...Object.keys(bad || {})])) if (!sameValue(now[k], bad?.[k])) { if (k in now) out[k] = now[k]; else delete out[k]; }
    return out;
  }
  return now;
}

/**
 * before: dati com'erano prima dell'unione (dalla copia online, con le aggiunte già applicate).
 * Rimette le schede fuse per errore. Ciò che è stato cambiato a mano dopo l'unione resta.
 */
export function splitWrongMerges(current, before, options) {
  const wrong = mergeDuplicates(before, { ...options, all: true, legacy: true });
  const right = mergeDuplicates(before, { ...options, all: true });
  const good = new Set(right.merged.map(([from]) => from));
  const have = new Set(current.characters.map((c) => c.id));
  const gone = new Set(current.deletedCharacters || []);
  const lost = wrong.merged.filter(([from, to]) => !good.has(from) && !have.has(from) && !gone.has(from) && have.has(to));
  if (!lost.length) return { next: current, restored: [] };
  const back = new Set(lost.map(([from]) => from)), bases = new Set(lost.map(([, to]) => to));
  const R = new Map(right.next.characters.map((c) => [c.id, c])), W = new Map(wrong.next.characters.map((c) => [c.id, c]));
  const characters = current.characters.map((c) => {
    if (bases.has(c.id)) {
      const ok = R.get(c.id), bad = W.get(c.id), out = { ...ok };
      for (const k of new Set([...Object.keys(c), ...Object.keys(bad)])) if (!sameValue(c[k], bad[k])) out[k] = keepEdits(ok[k], bad[k], c[k]);
      return out;
    }
    // Le relazioni che puntavano a una scheda assorbita tornano a puntare a quella giusta.
    const ok = R.get(c.id), bad = W.get(c.id);
    return ok && bad && !sameValue(ok.relations, bad.relations) && sameValue(c.relations, bad.relations) ? { ...c, relations: ok.relations } : c;
  });
  for (const id of back) characters.push(R.get(id));
  const events = current.events.map((e) => {
    const ok = right.next.events.find((x) => x.id === e.id), bad = wrong.next.events.find((x) => x.id === e.id);
    return ok && bad && sameValue(e.characters, bad.characters) ? { ...e, characters: ok.characters } : e;
  });
  const touches = (m) => { const who = m.id.split("@")[1]; return back.has(who) || bases.has(who); };
  const badExtras = new Map(wrong.next.mantles.map((m) => [m.id, m]));
  const edited = new Map(current.mantles.filter((m) => touches(m) && !sameValue(m, badExtras.get(m.id))).map((m) => [m.id, m]));
  const mantles = [...current.mantles.filter((m) => !touches(m)), ...right.next.mantles.filter((m) => touches(m) && !edited.has(m.id)), ...edited.values()];
  return { next: { ...current, characters, events, mantles }, restored: [...back] };
}
