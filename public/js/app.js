// Marvel Nexus — app: stato, sincronizzazione, pagine, editor e navigazione.
import { HEROES, POWERS } from "./heroes.js";
import {
  auth, accessDocRef, userDocRef, OWNER_UID, setDoc, getDoc, onSnapshot, serverTimestamp,
  onAuthStateChanged, login, logout, redirectResult
} from "./firebase.js";
import { watchCatalog, writeCatalog, isSplit, listBackups, saveBackup, readBackup } from "./storage.js";
import {
  BRANCHES, BRANCH_GROUPS, SAGAS, MCU_ORDER, WORK_TYPES, ROLE_OPTIONS, REL_KINDS, DEFAULT_BRANCH, SCHEMA_VERSION,
  INITIAL_DATA, esc, isHttpUrl, compareIt, newId, branchStyle, branchLabel, yearOf, titleOf,
  sortWorks, sortByStory, plainState, cloneState, migrate, computeCatalogMerge, validateImported, normalize,
  pendingAdditions, applyAdditions, mantleSlug, mantleNamesOf, heroFaces, personName, buildCollections, withCollections, fixDefaultUniverse, unifyDuplicates, needsSplitFix, repairSplit, finishSplitFix, MERGED, MANTLE_ALIAS
} from "./data.js";
import { initGraph, updateGraph, relayout, focusNode, select as selectNode, linksOf } from "./graph.js";
import { findPoster, findPhoto, actorName } from "./tmdb.js";

/* =========================================================
   Stato
   ========================================================= */
let state = plainState({});
let currentUser = null;
let unsubscribe = null;
let unsubUser = null;
let migrationDone = false;
let hasData = false;
// Catalogo comune (documento di Antonio) e dati personali di chi è collegato (visti, chiave TMDB).
let catalogData = null;
let catalogFromServer = false;
let personal = { watched: {}, tmdbKey: "" };
let personalLoaded = false;
const isOwner = () => Boolean(currentUser) && currentUser.uid === OWNER_UID;
// Azioni che modificano il catalogo: riservate al proprietario.
const OWNER_ACTIONS = new Set([
  "new-work", "edit-work", "save-work", "delete-work", "new-edge", "save-edge", "delete-edge",
  "new-char", "new-char-for-work", "edit-char", "save-char", "delete-char", "new-variant",
  "col-new", "col-rename", "col-delete", "col-remove", "col-add", "col-put", "col-save", "char-collections",
  "new-event", "edit-event", "save-event", "delete-event",
  "tmdb-save-key", "tmdb-run", "tmdb-work", "tmdb-char",
  "import", "integrate", "restore-local", "access-add", "access-remove", "edit-mantle",
  "cloud-save", "cloud-restore", "cloud-download"
]);

const ui = {
  workFilter: "all",       // all | todo | seen
  charQuery: "",
  charUniverse: "all",
  face: {},                // idPersonaggio -> identità mostrata ("persona" o slug)
  searchQuery: "",
  mapFilter: "all",
  mapSearch: "",
  mapChar: null,
  photoPick: {},
  topIdx: -1,
  eventQuery: "",
  revealed: new Set()      // spoiler mostrati in questa sessione
};
const pref = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
const setPref = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
ui.order = pref("mn.order", "release");        // release | story
ui.spoiler = pref("mn.spoiler", "off") === "on";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const $ = (id) => document.getElementById(id);
const byId = (list, id) => list.find((x) => x.id === id);
const work = (id) => byId(state.nodes, id);
const char = (id) => byId(state.characters, id);
const isSeen = (id) => Boolean(state.watched[id]);

/* =========================================================
   Notifiche
   ========================================================= */
let toastTimer;
function toast(message, kind = "info") {
  const el = $("toast");
  el.textContent = message;
  el.className = `toast show ${kind}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), Math.max(kind === "error" ? 6000 : 2600, message.length * 55));
}

function describeError(err) {
  switch (err?.code) {
    case "permission-denied": return "Permesso negato: questo account non può modificare i dati.";
    case "unavailable": return "Server non raggiungibile: riprova quando sei online.";
    case "resource-exhausted": return "Limite giornaliero di Firestore raggiunto: riprova domani.";
    case "invalid-argument": return "Salvataggio rifiutato: dati non validi o troppo grandi.";
    default: return `Errore: ${err?.message || err}`;
  }
}

/* =========================================================
   Salvataggio e backup
   ========================================================= */
const BACKUP_KEY = "marvelNexus.localBackups.v1";
const MAX_LOCAL_BACKUPS = 5;
const AUTO_BACKUP_INTERVAL_MS = 10 * 60 * 1000;

function readLocalBackups() {
  try { const l = JSON.parse(localStorage.getItem(BACKUP_KEY) || "[]"); return Array.isArray(l) ? l : []; } catch { return []; }
}
function writeLocalBackups(list) {
  const copy = [...list];
  while (copy.length) {
    try { localStorage.setItem(BACKUP_KEY, JSON.stringify(copy)); return true; } catch { copy.pop(); }
  }
  return false;
}
function pushLocalBackup(reason, force = false) {
  if (!state.nodes.length) return;
  const list = readLocalBackups();
  if (!force && list[0] && Date.now() - list[0].ts < AUTO_BACKUP_INTERVAL_MS) return;
  list.unshift({ ts: Date.now(), reason, data: cloneState(state) });
  writeLocalBackups(list.slice(0, MAX_LOCAL_BACKUPS));
}

// Il catalogo comune non contiene dati personali: visti e chiave TMDB stanno nel documento di ognuno.
function catalogPayload(s) {
  const settings = { ...s.settings }; delete settings.tmdbKey;
  return {
    nodes: s.nodes, edges: s.edges, characters: s.characters, events: s.events, settings,
    appliedAdditions: s.appliedAdditions || [],
    mantles: s.mantles || [],
    deletedCharacters: s.deletedCharacters || [],
    collections: s.collections || null,
    schemaVersion: SCHEMA_VERSION,
    updatedAt: serverTimestamp(),
    updatedBy: currentUser?.email || null
  };
}
// Vero finché il documento del catalogo contiene ancora i visti o la chiave (versioni fino alla 2.2.0).
const catalogHasPersonal = () => Boolean(catalogData && ("watched" in catalogData || catalogData.settings?.tmdbKey));

function writePersonal() {
  personal = { watched: state.watched, tmdbKey: state.settings.tmdbKey || "" };
  return setDoc(userDocRef(currentUser.uid), {
    ...personal,
    email: currentUser.email || null,
    updatedAt: serverTimestamp()
  });
}

/** Salva solo i dati personali (spunte "visto"): lo può fare chiunque abbia accesso. */
function saveWatched(watched) {
  state = { ...state, watched };
  render({ keepScroll: true });
  return writePersonal().then(() => true).catch((err) => {
    console.error("Salvataggio non riuscito:", err);
    toast(describeError(err), "error");
    return false;
  });
}

/** Salva catalogo (solo il proprietario) ed eventualmente i dati personali. */
function saveState(next, { reason = "modifica", forceBackup = false, forceCloud = false } = {}) {
  if (!isOwner()) { toast("Il catalogo lo può modificare solo Antonio.", "error"); return Promise.resolve(false); }
  pushLocalBackup(reason, forceBackup);
  const prev = state;
  state = plainState(next);
  render({ keepScroll: true });
  const personalChanged = catalogHasPersonal()
    || JSON.stringify(prev.watched) !== JSON.stringify(state.watched)
    || (prev.settings.tmdbKey || "") !== (state.settings.tmdbKey || "");
  const payload = catalogPayload(state);
  return (async () => {
    // Prima i dati personali, poi il catalogo: così i visti non si perdono mai durante lo spostamento.
    if (personalChanged) await writePersonal();
    // Passando al salvataggio in più parti, prima metto al sicuro i dati com'erano: senza copia non procedo.
    const before = prev.nodes.length ? cloudCopy(prev) : null;
    if (!isSplit() && before) { await saveBackup(before, "passaggio al nuovo salvataggio"); lastCloudBackup = Date.now(); }
    else if (before && forceCloud) { await saveBackup(before, reason); lastCloudBackup = Date.now(); }
    else if (before) autoCloudBackup(before, reason);
    await writeCatalog(payload);
    return true;
  })().catch((err) => {
    console.error("Salvataggio non riuscito:", err);
    toast(describeError(err), "error");
    return false;
  });
}

/* ---- Copie online: una al giorno, prima della prima modifica ---- */
let lastCloudBackup = null; // null = non ancora letto
const dayOf = (ts) => new Date(ts).toDateString();
/** Contenuto di una copia: solo il catalogo, senza visti e chiave TMDB (che sono dati personali). */
function cloudCopy(s) {
  const { watched: _w, ...rest } = cloneState(s);
  rest.settings = { ...rest.settings }; delete rest.settings.tmdbKey;
  return { ...rest, schemaVersion: catalogData?.schemaVersion || SCHEMA_VERSION };
}
async function autoCloudBackup(copy, reason) {
  try {
    if (lastCloudBackup === null) lastCloudBackup = (await listBackups())[0]?.ts || 0;
    if (lastCloudBackup && dayOf(lastCloudBackup) === dayOf(Date.now())) return;
    lastCloudBackup = Date.now();
    await saveBackup(copy, reason);
  } catch (err) {
    lastCloudBackup = null;
    console.warn("Copia online non riuscita:", err);
  }
}

function downloadJson(data, filename) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: filename });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function fileStamp(d = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`;
}
const backupPayload = (s, at = new Date()) => ({ app: "marvel-nexus", version: 2, exportedAt: at.toISOString(), ...cloneState(s) });
const fmtDate = (ts) => new Date(ts).toLocaleString("it-IT", { dateStyle: "short", timeStyle: "short" });

/* =========================================================
   Icone (SVG a tratto)
   ========================================================= */
const svg = (d, size = 20, extra = "") =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
const I = {
  back: svg('<path d="M15 5l-7 7 7 7"/>'),
  edit: svg('<path d="M4 20h4L19 9l-4-4L4 16v4z"/>', 18),
  check: svg('<path d="M5 12l5 5 9-10"/>', 14, 'stroke-width="3"'),
  checkBig: svg('<path d="M5 12l5 5 9-10"/>', 18, 'stroke-width="2.5"'),
  plus: svg('<path d="M12 5v14M5 12h14"/>', 18),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>', 18),
  map: svg('<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M7 6h10M6 8l5 8M18 8l-5 8"/>', 18),
  arrow: svg('<path d="M9 5l7 7-7 7"/>', 16),
  eye: svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', 16),
  spark: svg('<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>', 18),
  image: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>', 16)
};

/* =========================================================
   Componenti di interfaccia
   ========================================================= */
/** Tutte le foto di un personaggio: la principale e poi le altre, senza doppioni. */
const photosOf = (c) => [...new Set([c.photo, ...(Array.isArray(c.photos) ? c.photos : [])].map((u) => String(u || "").trim()).filter(isHttpUrl))];

/* ---- Un personaggio = una persona in un universo. Il volto mostrato è un'identità (Spider-Man) o la persona (Peter Parker) ---- */
const plainName = (t) => String(t || "").replace(/\s*\([^)]*\)\s*$/, "").trim() || String(t || "");
const mantleExtra = (id) => state.mantles.find((m) => m.id === id) || { id };
/** Le foto e i testi salvati una volta per tutta l'identità ("spider-man") valgono solo per il suo primo personaggio, di preferenza di Terra-616. */
let firstMemo = { chars: null, map: new Map() };
function firstWearer(slug) {
  if (firstMemo.chars !== state.characters) {
    const map = new Map();
    for (const c of state.characters) for (const f of heroFaces(c)) {
      const now = map.get(f.slug);
      if (!now || (now.universe !== "Terra-616" && c.universe === "Terra-616")) map.set(f.slug, c);
    }
    firstMemo = { chars: state.characters, map };
  }
  return firstMemo.map.get(slug);
}
/** Foto e testi di un'identità di un personaggio: quelli scritti da Antonio, poi quelli del catalogo (heroes.js). */
function heroData(c, slug) {
  const own = mantleExtra(`${slug}@${c.id}`);
  const shared = firstWearer(slug)?.id === c.id ? mantleExtra(slug) : {};
  return {
    photo: own.photo || shared.photo || "", photos: own.photos?.length ? own.photos : shared.photos || [],
    focus: own.photo || own.photos?.length ? own.focus : shared.focus,
    summary: own.summary || shared.summary || HEROES[c.id]?.[slug]?.text || "", bio: own.bio || shared.bio || ""
  };
}
/** Foto tonda dell'elenco: quella dell'identità, altrimenti quella della persona, con il suo ritaglio. */
function listPhoto(c) {
  for (const f of heroFaces(c)) { const h = heroData(c, f.slug), url = photosOf(h)[0]; if (url) return { url, focus: h.focus }; }
  const url = photosOf(c)[0];
  return url ? { url, focus: c.focus } : null;
}
/* Ritaglio della foto tonda: x e y sono il punto della foto portato al centro (in %), zoom l'ingrandimento. */
const FOCUS = { x: 50, y: 50, zoom: 1 };
const cleanFocus = (f) => {
  const n = (v, d, min, max) => Math.round(Math.min(max, Math.max(min, Number.isFinite(Number(v ?? d)) ? Number(v ?? d) : d)) * 100) / 100;
  return { x: n(f?.x, 50, 0, 100), y: n(f?.y, 50, 0, 100), zoom: n(f?.zoom, 1, 1, 4) };
};
const focusStyle = (f) => { const { x, y, zoom } = cleanFocus(f); return `object-position:${x}% ${y}%;transform-origin:${x}% ${y}%;transform:scale(${zoom})`; };
const roundPhoto = (p) => `<span class="avatar"><img src="${esc(p.url)}" alt="" loading="lazy" style="${focusStyle(p.focus)}"></span>`;
const heroNames = (c) => heroFaces(c).map((f) => f.name).join(" · ");

/** Universo per l'elenco: "Terra-616 / Vormir" e "Terra-10005 (futuro)" stanno con il loro numero; il resto è fuori dalle Terre. */
const OTHER_PLACES = "Altri luoghi del Multiverso";
const universeGroup = (c) => /Terra-\w+/.exec(c.universe || "")?.[0] || (c.universe ? OTHER_PLACES : "Universo da indicare");
const terraBadge = (c, cls = "") => `<span class="terra ${cls}">${esc(c.universe || "Universo ?")}</span>`;

/* ---- Raccolte ---- */
let colMemo = { chars: null, list: [] };
function collections() {
  if (state.collections) return state.collections;
  if (colMemo.chars !== state.characters) colMemo = { chars: state.characters, list: buildCollections(state.characters) };
  return colMemo.list;
}
const collectionById = (id) => collections().find((k) => k.id === id) || null;
const membersOf = (k) => [...new Set(k.members.map((id) => char(id) || char(MERGED[id])).filter(Boolean))];
const collectionsOf = (c) => collections().filter((k) => k.members.includes(c.id));

/* ---- Ricerca: tutte le parole, in qualsiasi ordine, senza accenti; prima i nomi che iniziano così ---- */
const tokensOf = (raw) => normalize(String(raw || "").trim()).split(/\s+/).filter(Boolean);
const matchesAll = (hay, tokens) => tokens.every((t) => hay.includes(t));
function rankOf(primary, secondary, q, tokens) {
  const p = normalize(primary);
  if (matchesAll(p, tokens)) return p.startsWith(q) ? 30 : (new RegExp(`(^|[\\s/(.'-])${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(p) ? 20 : 10);
  return matchesAll(`${p} ${normalize(secondary)}`, tokens) ? 1 : -1;
}
function searchAll(raw) {
  const tokens = tokensOf(raw);
  if (!tokens.length) return null;
  const q = tokens.join(" ");
  const pick = (list, fn, nameOf) => list.map((x) => ({ x, r: fn(x) })).filter((o) => o.r >= 0)
    .sort((a, b) => (b.r - a.r) || compareIt(nameOf(a.x), nameOf(b.x))).map((o) => o.x);
  return {
    collections: pick(collections(), (k) => rankOf(k.name, "", q, tokens), (k) => k.name),
    characters: pick(state.characters, (c) => rankOf(`${c.name} / ${heroNames(c)}`, [c.alias, c.realName, c.actor, c.universe].join(" "), q, tokens), charOrder),
    works: pick(state.nodes, (w) => {
      const r = rankOf(w.label, [w.type, w.storyYear, branchLabel(w.branch)].join(" "), q, tokens);
      return r >= 0 ? r : (q.length >= 4 && matchesAll(normalize(w.notes), tokens) ? 0 : -1);
    }, (w) => w.label),
    events: pick(state.events, (e) => rankOf(e.name, [e.when, e.summary].join(" "), q, tokens), (e) => e.name)
  };
}

const universeNumber = (c) => { const m = /Terra-(\d+)(\w?)/.exec(c.universe || ""); return m ? Number(m[1]) + (m[2] ? 0.5 : 0) : 1e9; };
/** Ordine tra omonimi: per nome, poi Terra-616, poi per numero di universo. */
const charOrder = (c) => `${personName(c)} ${universeNumber(c) === 616 ? "0" : String(universeNumber(c)).padStart(10, "0")}`;
const byName = (a, b) => compareIt(charOrder(a), charOrder(b));
function collectionCard(k) {
  const list = membersOf(k);
  const photo = list.map(listPhoto).find(Boolean);
  return `
    <a class="char-card mantle-card" href="#/raccolta/${esc(k.id)}">
      ${photo ? roundPhoto(photo) : `<span class="avatar avatar-mono avatar-mantle">${esc(initials(k.name))}</span>`}
      <span class="char-card-text">
        <span class="char-card-name">${esc(k.name)}</span>
        <span class="char-card-sub">${list.length} personaggi</span>
      </span>
    </a>`;
}
/** Foto grande con galleria (personaggi e identità). */
function heroGallery(key, gallery, tint, label) {
  const shown = gallery.includes(ui.photoPick[key]) ? ui.photoPick[key] : gallery[0];
  if (!shown) return `<div class="char-hero-photo char-hero-mono" style="--tint:${tint}"><span>${esc(initials(label))}</span></div>`;
  return `<div class="char-gallery">
      <img class="char-hero-photo" src="${esc(shown)}" alt="${esc(label)}">
      ${gallery.length > 1 ? `<div class="gallery-strip scroll-x" role="group" aria-label="Foto">${gallery.map((u, i) => `
        <button class="gallery-thumb ${u === shown ? "is-active" : ""}" data-action="photo-pick" data-id="${esc(key)}" data-url="${esc(u)}" aria-label="Foto ${i + 1}">
          <img src="${esc(u)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
    </div>`;
}

function splitName(c) {
  const [main, ...rest] = String(c.name || "").split(" / ");
  return { main: main.trim(), sub: rest.join(" / ").trim() };
}
function initials(name) {
  const words = String(name || "").split(/[\s/]+/).map((w) => w.replace(/[^\p{L}\p{N}]/gu, "")).filter(Boolean);
  return (words.slice(0, 2).map((w) => w[0]).join("") || "?").toUpperCase();
}
function avatar(c) {
  const p = listPhoto(c);
  if (p) return roundPhoto(p);
  return `<span class="avatar avatar-mono" style="--tint:${branchStyle(c.branch).color}">${esc(initials(splitName(c).main))}</span>`;
}
function seenToggle(id, small = true) {
  const seen = isSeen(id);
  return `<button class="seen-toggle ${seen ? "is-seen" : ""} ${small ? "" : "big"}" data-action="toggle-seen" data-id="${esc(id)}"
    aria-pressed="${seen}" aria-label="${seen ? "Segna come da vedere" : "Segna come visto"}">${seen ? I.check : ""}</button>`;
}
function workCard(w) {
  const s = branchStyle(w.branch);
  const poster = isHttpUrl(w.poster) ? `<img class="work-poster" src="${esc(w.poster.trim())}" alt="" loading="lazy">` : "";
  return `
    <article class="work-card ${poster ? "has-poster" : ""}" style="--tint:${s.color}">
      ${poster}
      <a class="work-card-link" href="#/opera/${esc(w.id)}">
        <span class="work-type">${esc(w.type)}</span>
        <span class="work-title">${esc(titleOf(w))}</span>
        <span class="work-year">${yearOf(w) === 9999 ? "" : yearOf(w)}</span>
      </a>
      ${seenToggle(w.id)}
    </article>`;
}
/** Schedina: persona, identità e universo. note = riga in più (es. il ruolo in un film). */
function charCard(c, note = "") {
  const names = heroNames(c);
  return `
    <a class="char-card" href="#/personaggio/${esc(c.id)}">
      ${avatar(c)}
      <span class="char-card-text">
        <span class="char-card-name">${esc(personName(c))}</span>
        ${names ? `<span class="char-card-hero">${esc(names)}</span>` : ""}
        ${note ? `<span class="char-card-sub">${esc(note)}</span>` : ""}
        ${terraBadge(c)}
      </span>
    </a>`;
}
const chip = (label, active, action, value) =>
  `<button class="chip ${active ? "is-active" : ""}" data-action="${action}" data-value="${esc(value)}" aria-pressed="${active}">${label}</button>`;
const clearBtn = (id, value) => `<button type="button" class="search-clear" data-clear="${id}" aria-label="Cancella" ${value ? "" : "hidden"}>✕</button>`;
const empty = (t) => `<p class="empty">${esc(t)}</p>`;
const pill = (t, color) => `<span class="pill" ${color ? `style="--tint:${color}"` : ""}>${esc(t)}</span>`;

/* ---- Anti-spoiler ---- */
const unseenIn = (ids) => (ids || []).some((id) => work(id) && !isSeen(id));
// Un evento si sblocca quando hai visto l'opera in cui accade (la prima dell'elenco), non tutte quelle che lo citano.
const eventHidden = (e) => {
  const main = (e.works || []).find((id) => work(id));
  return Boolean(main) && !isSeen(main);
};
// Per un personaggio contano le opere in cui è protagonista o comprimario: cameo, voci e varianti non bloccano.
const KEY_ROLES = new Set(["Protagonista", "Comprimario"]);
function keyWorksOf(c, works) {
  const key = works.filter((w) => KEY_ROLES.has(c.roles?.[w.id]));
  return key.length ? key : works;
}
function spoiler(html, hidden, key, inline = false) {
  if (!ui.spoiler || !hidden || ui.revealed.has(key)) return html;
  const tag = inline ? "span" : "div";
  return `<${tag} class="spoiler ${inline ? "spoiler-inline" : ""}" data-action="reveal" data-key="${esc(key)}" role="button" tabindex="0"
    aria-label="Contenuto nascosto per evitare spoiler: tocca per mostrarlo"><${tag} class="spoiler-content" aria-hidden="true">${html}</${tag}>
    <span class="spoiler-label">${I.eye}<span>Spoiler · tocca per vedere</span></span></${tag}>`;
}

/* ---- Eventi ---- */
function eventsOf({ workId = null, charId = null } = {}) {
  return state.events
    .filter((e) => (!workId || (e.works || []).includes(workId)) && (!charId || (e.characters || []).includes(charId)))
    .sort((a, b) => ((a.order ?? 999) - (b.order ?? 999)) || compareIt(a.name, b.name));
}
function eventCard(e) {
  const hidden = eventHidden(e);
  return `
    <a class="event-card" href="#/evento/${esc(e.id)}">
      <span class="event-when">${esc(e.when || "")}</span>
      <span class="event-name">${esc(e.name)}</span>
      ${ui.spoiler && hidden ? `<span class="muted small">${I.eye} Nascosto finché non vedi ${esc(titleOf(work((e.works || []).find((id) => work(id))) || { label: "l'opera" }))}</span>`
                             : `<span class="event-summary">${esc(e.summary || "")}</span>`}
      <span class="muted small">${(e.works || []).length} opere · ${(e.characters || []).length} personaggi</span>
    </a>`;
}

function progressOf(list) {
  const seen = list.filter((w) => isSeen(w.id)).length;
  return { seen, total: list.length, pct: list.length ? Math.round((seen / list.length) * 100) : 0 };
}
function mcuWorksInOrder() {
  return MCU_ORDER.flatMap((p) => sortWorks(state.nodes.filter((n) => n.branch === p), state.nodes));
}
function charactersIn(workId) {
  const order = { Protagonista: 0, Comprimario: 1, Variante: 2, Voce: 3, Cameo: 4 };
  return state.characters
    .filter((c) => (c.works || []).includes(workId))
    .map((c) => ({ c, role: c.roles?.[workId] || "" }))
    .sort((a, b) => ((order[a.role] ?? 5) - (order[b.role] ?? 5)) || compareIt(a.c.name, b.c.name));
}

/* =========================================================
   Pagine
   ========================================================= */
function viewOpere() {
  const all = state.nodes;
  const mcu = mcuWorksInOrder();
  const prog = progressOf(all);
  const storyMode = ui.order === "story";
  const next = (storyMode ? sortByStory(all, all) : mcu).find((w) => !isSeen(w.id));
  const filterFn = (w) => ui.workFilter === "all" || (ui.workFilter === "seen" ? isSeen(w.id) : !isSeen(w.id));

  const row = (key, label, works) => {
    const list = sortWorks(works, all);
    const shown = list.filter(filterFn);
    if (!shown.length) return "";
    const p = progressOf(list);
    return `
      <div class="phase">
        <div class="phase-head">
          <h3>${esc(label)}</h3>
          <span class="muted">${list.length} titoli · ${p.seen} visti</span>
        </div>
        <div class="scroller" data-scroll-key="row-${esc(key)}">${shown.map(workCard).join("")}</div>
      </div>`;
  };

  const groupSection = (g) => {
    const rows = g.keys.map((k) => row(k, BRANCHES[k].label, all.filter((n) => n.branch === k)));
    if (g.saga) rows.push(row(g.saga, "Senza fase", all.filter((n) => n.branch === g.saga)));
    const html = rows.join("");
    if (!html) return "";
    const groupWorks = all.filter((n) => g.saga ? branchStyle(n.branch).saga === g.saga : g.keys.includes(n.branch));
    const p = progressOf(groupWorks);
    const dot = g.saga ? BRANCHES[g.saga].color : "#71717A";
    return `
      <section class="saga">
        <div class="saga-head">
          <h2><span class="dot" style="background:${dot}"></span>${esc(g.label)}</h2>
          <span class="muted">${p.seen}/${p.total}</span>
        </div>
        ${html}
      </section>`;
  };

  let sections;
  if (storyMode) {
    const timeline = sortByStory(all, all);
    const shown = timeline.filter(filterFn);
    const p = progressOf(timeline);
    const placed = new Set(timeline.map((w) => w.id));
    const unplaced = all.filter((n) => !placed.has(n.id) && branchStyle(n.branch).saga);
    sections = `
      <section class="saga">
        <div class="saga-head">
          <h2><span class="dot" style="background:var(--accent)"></span>Ordine della storia</h2>
          <span class="muted">${p.seen}/${p.total}</span>
        </div>
        <p class="muted small mt">Le opere nell'ordine in cui le vicende accadono, con l'anno indicativo nella storia.</p>
        ${shown.length ? `<ol class="story-list">${shown.map((w) => `
          <li class="story-row" style="--tint:${branchStyle(w.branch).color}">
            <span class="story-year">${esc(w.storyYear || "")}</span>
            <a class="story-main" href="#/opera/${esc(w.id)}">
              <b>${esc(titleOf(w))}</b>
              <span class="muted small">${esc(w.type)} · ${esc(branchStyle(w.branch).short)}${yearOf(w) !== 9999 ? ` · uscita ${yearOf(w)}` : ""}</span>
            </a>
            ${seenToggle(w.id)}
          </li>`).join("")}</ol>` : empty("Nessun titolo con questo filtro.")}
        ${unplaced.filter(filterFn).length ? `<h3 class="label">Senza posizione nella storia</h3>
          <div class="scroller" data-scroll-key="row-unplaced">${unplaced.filter(filterFn).map(workCard).join("")}</div>` : ""}
      </section>
      ${groupSection(BRANCH_GROUPS.find((g) => !g.saga))}`;
  } else {
    sections = BRANCH_GROUPS.map(groupSection).join("");
  }

  return `
    <div class="page">
      <div class="page-head">
        <h1>Opere</h1>
        <button class="btn btn-ghost" data-action="new-work">${I.plus}<span>Nuova opera</span></button>
      </div>
      <div class="progress-card">
        <div class="progress-top">
          <span class="muted">I tuoi progressi</span>
          <span class="muted"><b>${prog.seen}</b> / ${prog.total} visti</span>
        </div>
        <div class="bar"><span style="width:${prog.pct}%"></span></div>
        ${next ? `<div class="progress-next muted">Prossimo da vedere (${storyMode ? "ordine della storia" : "ordine di uscita MCU"}): <a href="#/opera/${esc(next.id)}">${esc(next.label)}</a></div>`
               : `<div class="progress-next muted">Hai visto tutto l'MCU in catalogo.</div>`}
      </div>
      <div class="toolbar-row">
        <div class="segmented" role="group" aria-label="Ordine">
          ${chip("Ordine di uscita", !storyMode, "work-order", "release")}
          ${chip("Ordine della storia", storyMode, "work-order", "story")}
        </div>
        <div class="chips" role="group" aria-label="Filtra">
          ${chip("Tutti", ui.workFilter === "all", "work-filter", "all")}
          ${chip("Da vedere", ui.workFilter === "todo", "work-filter", "todo")}
          ${chip("Visti", ui.workFilter === "seen", "work-filter", "seen")}
        </div>
      </div>
      ${sections || empty("Nessun titolo con questo filtro.")}
    </div>`;
}

function viewOpera(id) {
  const w = work(id);
  if (!w) return notFound("Opera non trovata");
  const s = branchStyle(w.branch);
  const seen = isSeen(w.id);
  const chars = charactersIn(w.id);
  const incoming = state.edges.filter((e) => e.to === w.id);
  const outgoing = state.edges.filter((e) => e.from === w.id);
  const edgeItem = (e, otherId) => {
    const o = work(otherId);
    return `
      <div class="link-row">
        <a href="#/opera/${esc(otherId)}" class="link-row-main">
          <span class="dot" style="background:${o ? branchStyle(o.branch).color : "#71717A"}"></span>
          <span><b>${esc(o ? o.label : otherId)}</b>${e.label ? `<span class="muted"> · ${esc(e.label)}</span>` : ""}</span>
        </a>
        <button class="icon-btn small" data-action="delete-edge" data-id="${esc(e.id)}" aria-label="Elimina legame">${I.close}</button>
      </div>`;
  };
  const poster = isHttpUrl(w.poster)
    ? `<img class="hero-poster" src="${esc(w.poster.trim())}" alt="Copertina di ${esc(w.label)}">`
    : `<div class="hero-poster hero-poster-empty" style="--tint:${s.color}"><span>${esc(titleOf(w))}</span></div>`;

  return `
    <div class="page page-detail">
      <div class="detail-top">
        <button class="btn btn-ghost" data-action="back" data-fallback="#/opere">${I.back}<span>Opere</span></button>
        <button class="icon-btn" data-action="edit-work" data-id="${esc(w.id)}" aria-label="Modifica opera">${I.edit}</button>
      </div>
      <div class="work-hero">
        ${poster}
        <div class="work-hero-text">
          <div class="pills">${pill(branchLabel(w.branch), s.color)}${pill(w.type)}${yearOf(w) !== 9999 ? pill(String(yearOf(w))) : ""}${w.storyYear ? pill(`Nella storia: ${w.storyYear}`) : ""}</div>
          <h1>${esc(titleOf(w))}</h1>
          <div class="hero-actions">
            <button class="btn ${seen ? "btn-outline" : "btn-primary"}" data-action="toggle-seen" data-id="${esc(w.id)}" aria-pressed="${seen}">
              ${seen ? `${I.checkBig}<span>Visto</span>` : "<span>Segna come visto</span>"}
            </button>
            <a class="btn btn-ghost" href="#/mappa/${esc(w.id)}">${I.map}<span>Sulla mappa</span></a>
          </div>
        </div>
      </div>

      ${w.notes ? `<section class="block"><h2>Trama</h2>${spoiler(`<p class="prose">${esc(w.notes)}</p>`, !seen, `trama-${w.id}`)}</section>` : ""}

      ${(() => { const evs = eventsOf({ workId: w.id }); return evs.length ? `
      <section class="block">
        <div class="block-head"><h2>Eventi</h2><span class="muted">${evs.length}</span></div>
        <div class="event-grid">${evs.map(eventCard).join("")}</div>
      </section>` : ""; })()}

      <section class="block">
        <div class="block-head"><h2>Personaggi</h2><span class="muted">${chars.length}</span></div>
        <div class="char-grid compact">
          ${chars.map(({ c, role }) => charCard(c, role || "")).join("") || empty("Nessun personaggio collegato.")}
        </div>
        <button class="btn btn-ghost mt" data-action="new-char-for-work" data-id="${esc(w.id)}">${I.plus}<span>Aggiungi personaggio</span></button>
      </section>

      <section class="block">
        <div class="block-head"><h2>Collegamenti</h2><span class="muted">${incoming.length + outgoing.length}</span></div>
        ${incoming.length ? `<h3 class="label">Arriva da</h3><div class="links">${incoming.map((e) => edgeItem(e, e.from)).join("")}</div>` : ""}
        ${outgoing.length ? `<h3 class="label">Porta a</h3><div class="links">${outgoing.map((e) => edgeItem(e, e.to)).join("")}</div>` : ""}
        ${!incoming.length && !outgoing.length ? empty("Nessun collegamento: è una storia a sé.") : ""}
        <button class="btn btn-ghost mt" data-action="new-edge" data-id="${esc(w.id)}">${I.plus}<span>Nuovo collegamento</span></button>
      </section>
    </div>`;
}

// Un personaggio per riga, in ordine alfabetico; il menu accanto alla ricerca filtra per universo.
function filteredCharacters() {
  const tokens = tokensOf(ui.charQuery);
  return state.characters.filter((c) => !tokens.length
    || matchesAll(normalize([c.name, heroNames(c), c.alias, c.realName, c.universe, c.actor].join(" ")), tokens));
}
/** Universi per il menu: prima Terra-616, poi le altre Terre dalla più popolata, in fondo i luoghi senza numero. */
function byUniverse(list) {
  const groups = new Map();
  for (const c of list) { const u = universeGroup(c); if (!groups.has(u)) groups.set(u, []); groups.get(u).push(c); }
  const rank = (u, l) => (u === "Terra-616" ? -1e6 : u.startsWith("Terra-") ? -l.length : 1e6 - l.length);
  return [...groups].sort((a, b) => rank(...a) - rank(...b) || compareIt(a[0], b[0])).map(([u, l]) => [u, l.length]);
}
function charGridHtml() {
  const list = filteredCharacters().filter((c) => ui.charUniverse === "all" || universeGroup(c) === ui.charUniverse).sort(byName);
  return `<p class="muted small list-count">${list.length} personaggi</p>
    <div class="char-grid">${list.map((c) => charCard(c)).join("") || empty(ui.charUniverse === "all" ? "Nessun personaggio trovato." : `Nessun personaggio trovato in ${ui.charUniverse}.`)}</div>`;
}
const charTabs = (tab) => `<nav class="seg" aria-label="Personaggi e raccolte">
    <a href="#/personaggi" class="${tab === "all" ? "is-active" : ""}" ${tab === "all" ? 'aria-current="page"' : ""}>Tutti</a>
    <a href="#/raccolte" class="${tab === "col" ? "is-active" : ""}" ${tab === "col" ? 'aria-current="page"' : ""}>Raccolte</a>
  </nav>`;

function viewPersonaggi() {
  const universes = byUniverse(state.characters);
  if (ui.charUniverse !== "all" && !universes.some(([u]) => u === ui.charUniverse)) ui.charUniverse = "all";
  return `
    <div class="page">
      <div class="page-head">
        <h1>Personaggi</h1>
        <button class="btn btn-ghost" data-action="new-char">${I.plus}<span>Nuovo</span></button>
      </div>
      ${charTabs("all")}
      <div class="search-row">
        <label class="search-field">
          ${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', 18)}
          <input type="search" id="charSearch" placeholder="Nome o identità…" value="${esc(ui.charQuery)}" autocomplete="off" aria-label="Cerca personaggi">
          ${clearBtn("charSearch", ui.charQuery)}
        </label>
        <select id="charUniverse" class="${ui.charUniverse === "all" ? "" : "is-on"}" aria-label="Filtra per universo">
          <option value="all">Ogni universo</option>
          ${universes.map(([u, n]) => `<option value="${esc(u)}" ${u === ui.charUniverse ? "selected" : ""}>${esc(u)} (${n})</option>`).join("")}
        </select>
      </div>
      <div id="charGrid">${charGridHtml()}</div>
    </div>`;
}

/* ---- Raccolte: gruppi di personaggi decisi da Antonio (Spider-Man, Captain America…) ---- */
function viewRaccolte() {
  const list = [...collections()].sort((a, b) => compareIt(a.name, b.name));
  return `
    <div class="page">
      <div class="page-head">
        <h1>Personaggi</h1>
        <button class="btn btn-ghost" data-action="col-new">${I.plus}<span>Nuova raccolta</span></button>
      </div>
      ${charTabs("col")}
      <p class="muted">Chi porta lo stesso nome, in ogni universo.</p>
      <div class="char-grid mt">${list.map(collectionCard).join("") || empty("Nessuna raccolta.")}</div>
    </div>`;
}
function viewRaccolta(id) {
  const k = collectionById(id);
  if (!k) return notFound("Raccolta non trovata");
  const list = membersOf(k).sort((a, b) => (universeNumber(a) === 616 ? -1 : universeNumber(a)) - (universeNumber(b) === 616 ? -1 : universeNumber(b)) || byName(a, b));
  return `
    <div class="page page-detail">
      <div class="detail-top">
        <button class="btn btn-ghost" data-action="back" data-fallback="#/raccolte">${I.back}<span>Raccolte</span></button>
        <span class="detail-actions">
          <button class="btn btn-ghost" data-action="col-add" data-id="${esc(k.id)}">${I.plus}<span>Aggiungi</span></button>
          <button class="icon-btn" data-action="col-rename" data-id="${esc(k.id)}" aria-label="Modifica raccolta">${I.edit}</button>
        </span>
      </div>
      <h1>${esc(k.name)}</h1>
      <p class="muted mt">${list.length} personaggi</p>
      <div class="char-grid mt">${list.map((c) => `<div class="col-item">${charCard(c)}
        <button class="icon-btn small" data-action="col-remove" data-id="${esc(k.id)}" data-char="${esc(c.id)}" aria-label="Togli ${esc(personName(c))} (${esc(c.universe)}) dalla raccolta">${I.close}</button></div>`).join("") || empty("Raccolta vuota.")}</div>
    </div>`;
}
const saveCollections = (list, reason) => saveState({ ...state, collections: list }, { reason });
function setMember(kid, cid, on) {
  const k = collectionById(kid);
  return saveCollections(collections().map((x) => (x.id === kid
    ? { ...x, members: on ? [...new Set([...x.members, cid])] : x.members.filter((m) => m !== cid && MERGED[m] !== cid) } : x)), `raccolta "${k?.name}"`);
}
function editCollection(id) {
  const k = id ? collectionById(id) : null;
  openSheet(k ? "Modifica raccolta" : "Nuova raccolta", field("Nome", `<input id="colName" value="${esc(k?.name || "")}" placeholder="Es. Spider-Man">`),
    `${k ? `<button class="btn btn-danger" data-action="col-delete" data-id="${esc(k.id)}">Elimina raccolta</button>` : ""}
     <button class="btn btn-primary" data-action="col-save" data-id="${esc(k?.id || "")}">Salva</button>`);
}
function saveCollection(id) {
  const name = val("colName");
  if (!name) return toast("Scrivi il nome della raccolta", "error");
  if (id) { saveCollections(collections().map((k) => (k.id === id ? { ...k, name } : k)), `raccolta "${name}"`); closeSheet(); return; }
  const fresh = { id: newId("r"), name, members: [] };
  saveCollections([...collections(), fresh], `nuova raccolta "${name}"`);
  closeSheet();
  location.hash = `#/raccolta/${fresh.id}`;
}
function deleteCollection(id) {
  const k = collectionById(id);
  if (!k || !confirm(`Eliminare la raccolta "${k.name}"? I personaggi restano.`)) return;
  saveCollections(collections().filter((x) => x.id !== id), `eliminata raccolta "${k.name}"`);
  closeSheet();
  location.hash = "#/raccolte";
}
/** Scelta dei personaggi da aggiungere: prima quelli che somigliano al nome della raccolta. */
function collectionPicks(id, query = "") {
  const k = collectionById(id);
  if (!k) return "";
  const tokens = tokensOf(query);
  const hay = (c) => normalize([c.name, heroNames(c), c.universe].join(" "));
  const own = tokensOf(plainName(k.name));
  let list = state.characters.filter((c) => !k.members.includes(c.id));
  list = tokens.length ? list.filter((c) => matchesAll(hay(c), tokens)) : list.filter((c) => matchesAll(hay(c), own));
  list.sort(byName);
  return `<p class="muted small">${tokens.length ? `${list.length} trovati` : list.length ? "Suggeriti" : "Cerca un personaggio per nome."}</p>
    <div class="rows">${list.slice(0, 60).map((c) => `<div class="row"><span><b>${esc(c.name)}</b><br>${terraBadge(c)}</span>
      <button class="btn btn-outline small" data-action="col-put" data-id="${esc(id)}" data-char="${esc(c.id)}">Aggiungi</button></div>`).join("")}</div>`;
}
function openCollectionAdd(id) {
  const k = collectionById(id);
  if (!k) return;
  openSheet(`Aggiungi a ${k.name}`, `<input type="search" id="colSearch" data-id="${esc(id)}" placeholder="Cerca un personaggio…" aria-label="Cerca un personaggio" autocomplete="off">
    <div id="colPicks" class="mt">${collectionPicks(id)}</div>`);
}
function openCharCollections(cid) {
  const c = char(cid);
  if (!c) return;
  openSheet(`Raccolte di ${personName(c)}`, `<div class="rows">${[...collections()].sort((a, b) => compareIt(a.name, b.name)).map((k) => `
    <label class="switch-row"><input type="checkbox" data-col="${esc(k.id)}" data-char="${esc(cid)}" ${k.members.includes(cid) ? "checked" : ""}> <span>${esc(k.name)}</span></label>`).join("")}</div>`);
}

function viewPersonaggio(id, wanted) {
  const c = char(id) || char(MERGED[id]); // i vecchi link alle schede unite portano a quella rimasta
  if (!c) return notFound("Personaggio non trovato");
  const s = branchStyle(c.branch);
  const works = sortWorks((c.works || []).map(work).filter(Boolean), state.nodes);
  const first = works[0], last = works[works.length - 1];
  const keyWorks = keyWorksOf(c, works);
  const anyUnseen = keyWorks.some((w) => !isSeen(w.id));
  const lastKey = keyWorks[keyWorks.length - 1];
  const lastUnseen = Boolean(lastKey && !isSeen(lastKey.id));
  const summary = c.summary || String(c.bio || "").split(/\n\s*\n/)[0];
  const hasFullBio = c.bio && c.bio.trim() !== summary.trim();
  const affiliations = Array.isArray(c.affiliations) ? c.affiliations : [];
  const facts = [
    ["Vero nome", c.realName],
    ["Stato", c.status ? spoiler(`<span class="status-dot ${statusClass(c.status)}"></span>${esc(c.status)}`, lastUnseen, `stato-${c.id}`, true) : "", true],
    ["Universo", c.universe],
    ["Prima apparizione", first ? `<a href="#/opera/${esc(first.id)}">${esc(first.label)}</a>` : "", true],
    ["Ultima apparizione", last && last !== first ? `<a href="#/opera/${esc(last.id)}">${esc(last.label)}</a>` : "", true],
    ["Affiliazioni", affiliations.join(", ")],
    ["Interprete", c.actor]
  ].filter(([, v]) => v);
  // Volto mostrato: si apre sull'identità; "persona" mostra chi c'è sotto.
  const faces = heroFaces(c);
  const pick = ui.face[c.id] ?? wanted;
  const face = pick === "persona" ? null : faces.find((f) => f.slug === pick) || faces[0] || null;
  const hero = face ? heroData(c, face.slug) : null;
  const heroPhotos = hero ? photosOf(hero) : [];
  const title = face ? face.name : personName(c);
  const text = hero ? hero.summary : summary;
  // Con più identità ognuna ha i suoi poteri, finché l'elenco non viene cambiato a mano.
  const own = face && faces.length > 1 ? HEROES[c.id]?.[face.slug]?.powers : null;
  const catalogPowers = JSON.stringify(c.powers || []) === JSON.stringify(POWERS[c.id]?.[1]);
  const showPowers = Boolean(face) || !faces.length;
  const powers = !showPowers ? [] : own && catalogPowers ? own : c.powers || [];
  const equipment = showPowers ? c.equipment || [] : [];
  const story = c.story || [];
  const relations = (c.relations || []).map((r) => ({ ...r, c: char(r.id) })).filter((r) => r.c);
  const seenCount = works.filter((w) => isSeen(w.id)).length;
  const phaseUnseen = (phase) => {
    const m = /fase\s*(\d)/i.exec(phase || "");
    return m ? keyWorks.some((w) => w.branch === "p" + m[1] && !isSeen(w.id)) : anyUnseen;
  };
  const charEvents = eventsOf({ charId: c.id });

  const sections = [
    ["sec-poteri", "Poteri", powers.length || equipment.length],
    ["sec-storia", "Storia", story.length || hasFullBio],
    ["sec-eventi", "Eventi", charEvents.length],
    ["sec-relazioni", "Relazioni", relations.length],
    ["sec-apparizioni", "Apparizioni", works.length]
  ].filter(([, , show]) => show);

  const gallery = heroPhotos.length ? heroPhotos : photosOf(c);
  const photoHtml = heroGallery(face ? `${face.slug}@${c.id}` : c.id, gallery, s.color, title);
  const borrowed = face && !heroPhotos.length && gallery.length;
  const inCollections = collectionsOf(c);

  return `
    <div class="page page-detail">
      <div class="detail-top">
        <button class="btn btn-ghost" data-action="back" data-fallback="#/personaggi">${I.back}<span>Personaggi</span></button>
        <span class="detail-actions">
          ${works.length ? `<a class="btn btn-ghost" href="#/mappa/c/${esc(c.id)}">${I.map}<span>Mappa</span></a>` : ""}
          <button class="btn btn-ghost" data-action="new-variant" data-id="${esc(c.id)}">${I.plus}<span>Altro universo</span></button>
          <button class="icon-btn" data-action="${face ? "edit-mantle" : "edit-char"}" data-id="${esc(c.id)}" data-face="${esc(face?.slug || "")}" aria-label="Modifica ${esc(title)}">${I.edit}</button>
        </span>
      </div>
      <div class="char-layout">
        <aside class="char-aside">
          ${photoHtml}
          ${borrowed ? `<p class="muted small photo-note">Foto di ${esc(personName(c))}</p>` : ""}
          ${facts.length ? `<dl class="facts">${facts.map(([k, v, raw]) => `<div><dt>${k}</dt><dd>${raw ? v : esc(v)}</dd></div>`).join("")}</dl>` : ""}
        </aside>
        <div class="char-main">
          <div class="char-head">
          <div class="terra-line">${terraBadge(c, "big")}</div>
          <h1 class="char-name">${esc(title)}</h1>
          ${face ? `<div class="char-alias muted">${esc(personName(c))}</div>` : c.alias ? `<div class="char-alias muted">${esc(c.alias)}</div>` : ""}
          ${faces.length ? `<div class="faces" role="group" aria-label="Identità o persona">${[...faces.map((f) => [f.slug, "Identità", f.name]), ["persona", "Persona", personName(c)]].map(([k, l, name]) => {
            const on = k === (face?.slug || "persona");
            return `<button data-action="face" data-id="${esc(c.id)}" data-value="${esc(k)}" class="${on ? "is-active" : ""}" aria-pressed="${on}"><small>${l}</small>${esc(plainName(name))}</button>`;
          }).join("")}</div>` : ""}
          ${text ? spoiler(`<p class="lead">${esc(text)}</p>`, anyUnseen, `sum-${c.id}-${face?.slug || ""}`) : ""}
          ${hero?.bio ? `<details class="bio"><summary>Biografia completa</summary>${spoiler(`<p class="prose">${esc(hero.bio)}</p>`, anyUnseen, `hbio-${c.id}`)}</details>` : ""}

          ${sections.length > 1 ? `<nav class="chips scroll-x section-nav" aria-label="Sezioni">${sections.map(([t, l]) =>
            `<button class="chip" data-action="scroll-to" data-target="${t}">${l}</button>`).join("")}</nav>` : ""}
          </div>
          <div class="char-body">

          ${powers.length || equipment.length ? `
          <section class="block" id="sec-poteri">
            <h2>Poteri e abilità</h2>
            ${powers.length ? `<div class="tags">${powers.map((p) => `<span class="tag">${esc(p)}</span>`).join("")}</div>` : ""}
            ${equipment.length ? `<h3 class="label">Equipaggiamento</h3>
              <div class="rows">${equipment.map((e) => `<div class="row"><b>${esc(e.name)}</b><span class="muted">${esc(e.note || "")}</span></div>`).join("")}</div>` : ""}
          </section>` : ""}

          ${story.length || hasFullBio ? `
          <section class="block" id="sec-storia">
            <h2>Storia</h2>
            ${story.length ? `<ol class="timeline">${story.map((st) => `
              <li style="--tint:${storyColor(st.phase)}">
                <span class="timeline-phase">${esc(st.phase)}</span>
                ${spoiler(`<b>${esc(st.title)}</b><p>${esc(st.text)}</p>`, phaseUnseen(st.phase), `st-${c.id}-${esc(st.phase)}-${esc(st.title)}`)}
              </li>`).join("")}</ol>` : ""}
            ${hasFullBio ? spoiler(`<details class="bio"><summary>Biografia completa</summary><p class="prose">${esc(c.bio)}</p></details>`, anyUnseen, `bio-${c.id}`) : ""}
          </section>` : ""}

          ${charEvents.length ? `
          <section class="block" id="sec-eventi">
            <div class="block-head"><h2>Eventi</h2><span class="muted">${charEvents.length}</span></div>
            <div class="event-grid">${charEvents.map(eventCard).join("")}</div>
          </section>` : ""}

          ${relations.length ? `
          <section class="block" id="sec-relazioni">
            ${relations.length ? `<h2>Relazioni</h2>
              <div class="char-grid compact">${relations.map((r) => `
                <a class="char-card" href="#/personaggio/${esc(r.c.id)}">
                  ${avatar(r.c)}
                  <span class="char-card-text">
                    <span class="char-card-name">${esc(personName(r.c))}</span>
                    <span class="char-card-sub" style="color:${REL_KINDS[r.kind]?.color || "#A1A1AA"}">${esc(r.role || REL_KINDS[r.kind]?.label || "")}</span>
                    ${terraBadge(r.c)}
                  </span>
                </a>`).join("")}</div>` : ""}
          </section>` : ""}

          <section class="block" id="sec-raccolte">
            <h2>Raccolte</h2>
            <div class="chips">${inCollections.map((k) => `<a class="chip" href="#/raccolta/${esc(k.id)}">${esc(k.name)}</a>`).join("")}
              <button class="chip" data-action="char-collections" data-id="${esc(c.id)}">${inCollections.length ? "Modifica" : "+ Aggiungi a una raccolta"}</button></div>
          </section>

          <section class="block" id="sec-apparizioni">
            <div class="block-head"><h2>Apparizioni</h2><span class="muted">${works.length} titoli · ${seenCount} visti</span></div>
            <div class="list">
              ${works.map((w) => `
                <div class="list-row" style="--tint:${branchStyle(w.branch).color}">
                  <a href="#/opera/${esc(w.id)}" class="list-row-main">
                    <span class="list-title">${esc(titleOf(w))}</span>
                    <span class="muted small">${yearOf(w) !== 9999 ? yearOf(w) + " · " : ""}${esc(branchStyle(w.branch).short)}</span>
                  </a>
                  ${c.roles?.[w.id] ? `<span class="role ${c.roles[w.id] === "Protagonista" ? "is-lead" : ""}">${esc(c.roles[w.id])}</span>` : ""}
                  ${seenToggle(w.id)}
                </div>`).join("") || empty("Nessuna apparizione registrata.")}
            </div>
          </section>
          </div>
        </div>
      </div>
    </div>`;
}

/** Vecchi indirizzi: #/identita/spider-man/c_peter → la scheda del personaggio; senza persona → la raccolta. */
function oldIdentityRoute(id, wearerId) {
  const slug = MANTLE_ALIAS[id] || id;
  const c = char(wearerId) || char(MERGED[wearerId]);
  if (c) return `#/personaggio/${c.id}/${slug}`;
  const all = state.characters.filter((x) => heroFaces(x).some((f) => f.slug === slug));
  if (all.length === 1) return `#/personaggio/${all[0].id}/${slug}`;
  return collectionById(slug) ? `#/raccolta/${slug}` : "#/raccolte";
}

/** L'identità si modifica con lo stesso editor del personaggio: foto e descrizione sono quelle dell'identità, il resto è della persona. */
function editMantle(cid, slug) {
  const c = char(cid), f = heroFaces(c).find((x) => x.slug === slug);
  if (f) editChar(c.id, [], null, { key: `${slug}@${c.id}`, name: f.name, ex: heroData(c, slug) });
}

function statusClass(s) {
  const t = normalize(s);
  if (/^viv|^viva/.test(t)) return "alive";
  if (/decedut|distrutt|morto|morta/.test(t)) return "dead";
  return "other";
}
function storyColor(phase) {
  const m = /fase\s*(\d)/i.exec(phase || "");
  return m && BRANCHES["p" + m[1]] ? BRANCHES["p" + m[1]].color : "#71717A";
}

function viewCerca() {
  const r = searchAll(ui.searchQuery);
  let results = "";
  if (r) {
    const count = r.collections.length + r.characters.length + r.works.length + r.events.length;
    const section = (title, n, html) => n ? `<section class="block"><div class="block-head"><h2>${title}</h2><span class="muted">${n}</span></div>${html}</section>` : "";
    results = count ? `
      ${section("Opere", r.works.length, `<div class="scroller">${r.works.slice(0, 30).map(workCard).join("")}</div>`)}
      ${section("Personaggi", r.characters.length, `<div class="char-grid">${r.characters.slice(0, 60).map((c) => charCard(c)).join("")}</div>`)}
      ${section("Raccolte", r.collections.length, `<div class="char-grid">${r.collections.slice(0, 30).map(collectionCard).join("")}</div>`)}
      ${section("Eventi", r.events.length, `<div class="event-grid">${r.events.slice(0, 20).map(eventCard).join("")}</div>`)}`
      : `<p class="muted">Nessun risultato per «${esc(ui.searchQuery.trim())}».</p>`;
  }
  return `
    <div class="page">
      <h1>Cerca</h1>
      <label class="search-field big">
        ${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', 20)}
        <input type="search" id="globalSearch" placeholder="Opere, personaggi, universi, eventi…" value="${esc(ui.searchQuery)}" autocomplete="off" aria-label="Cerca">
        ${clearBtn("globalSearch", ui.searchQuery)}
      </label>
      <div id="searchResults">${results || `<p class="muted">Scrivi un titolo, un personaggio, un universo (es. 616) o un evento. Puoi scrivere più parole in qualsiasi ordine.</p>`}</div>
    </div>`;
}

function viewEventi() {
  const tokens = tokensOf(ui.eventQuery);
  const list = eventsOf().filter((e) => !tokens.length || matchesAll(normalize([e.name, e.summary, e.when].join(" ")), tokens));
  const block = (title, items) => items.length ? `
    <section class="block">
      <h2>${title}</h2>
      <ol class="event-timeline">${items.map((e) => `<li>${eventCard(e)}</li>`).join("")}</ol>
    </section>` : "";
  return `
    <div class="page">
      <div class="page-head">
        <h1>Eventi</h1>
        <button class="btn btn-ghost" data-action="new-event">${I.plus}<span>Nuovo evento</span></button>
      </div>
      <p class="muted">I momenti che hanno cambiato l'universo Marvel, nell'ordine in cui accadono nella storia.</p>
      <label class="search-field mt">
        ${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', 18)}
        <input type="search" id="eventSearch" placeholder="Cerca un evento…" value="${esc(ui.eventQuery)}" autocomplete="off" aria-label="Cerca eventi">
        ${clearBtn("eventSearch", ui.eventQuery)}
      </label>
      <div id="eventList">
      ${block("Universo MCU", list.filter((e) => (e.order ?? 0) < 300))}
      ${block("Altri universi", list.filter((e) => (e.order ?? 0) >= 300))}
      ${list.length ? "" : empty("Nessun evento trovato.")}
      </div>
    </div>`;
}

function viewEvento(id) {
  const e = byId(state.events, id);
  if (!e) return notFound("Evento non trovato");
  const works = sortByStory((e.works || []).map(work).filter(Boolean), state.nodes);
  const loose = (e.works || []).map(work).filter((w) => w && !works.includes(w));
  const allWorks = [...works, ...loose];
  const chars = (e.characters || []).map(char).filter(Boolean).sort((a, b) => compareIt(a.name, b.name));
  const hidden = eventHidden(e);
  return `
    <div class="page page-detail">
      <div class="detail-top">
        <button class="btn btn-ghost" data-action="back" data-fallback="#/eventi">${I.back}<span>Eventi</span></button>
        <button class="icon-btn" data-action="edit-event" data-id="${esc(e.id)}" aria-label="Modifica evento">${I.edit}</button>
      </div>
      <div class="pills">${e.when ? pill(e.when, "#E62429") : ""}${pill(`${allWorks.length} opere`)}${pill(`${chars.length} personaggi`)}</div>
      <h1 class="mt">${esc(e.name)}</h1>
      ${e.summary ? `<section class="block"><h2>Cosa succede</h2>${spoiler(`<p class="lead">${esc(e.summary)}</p>`, hidden, `ev-sum-${e.id}`)}</section>` : ""}
      ${e.consequences ? `<section class="block"><h2>Conseguenze</h2>${spoiler(`<p class="prose">${esc(e.consequences)}</p>`, hidden, `ev-con-${e.id}`)}</section>` : ""}
      <section class="block">
        <div class="block-head"><h2>Dove succede</h2><span class="muted">${allWorks.filter((w) => isSeen(w.id)).length}/${allWorks.length} visti</span></div>
        <div class="list">${allWorks.map((w) => `
          <div class="list-row" style="--tint:${branchStyle(w.branch).color}">
            <a href="#/opera/${esc(w.id)}" class="list-row-main">
              <span class="list-title">${esc(titleOf(w))}</span>
              <span class="muted small">${w.storyYear ? `Nella storia: ${esc(w.storyYear)} · ` : ""}${esc(branchStyle(w.branch).short)}</span>
            </a>
            ${seenToggle(w.id)}
          </div>`).join("") || empty("Nessuna opera collegata.")}</div>
      </section>
      <section class="block">
        <div class="block-head"><h2>Chi è coinvolto</h2><span class="muted">${chars.length}</span></div>
        <div class="char-grid compact">${chars.map((c) => charCard(c)).join("") || empty("Nessun personaggio collegato.")}</div>
      </section>
    </div>`;
}

/* ---- Scheda dell'opera selezionata sulla mappa ---- */
function showMapCard(id) {
  const box = $("mapCard");
  const w = id ? work(id) : null;
  $("mapHint").hidden = Boolean(w);
  if (!w) { box.hidden = true; box.innerHTML = ""; return; }
  const s = branchStyle(w.branch);
  const links = linksOf(id).map((l) => ({ ...l, w: work(l.other) })).filter((l) => l.w);
  box.innerHTML = `
    <div class="map-card-main">
      ${isHttpUrl(w.poster) ? `<img class="map-card-poster" src="${esc(w.poster.trim())}" alt="">` : `<span class="map-card-poster map-card-mono" style="--tint:${s.color}"></span>`}
      <div class="map-card-text">
        <span class="muted small">${esc(branchLabel(w.branch))}${yearOf(w) !== 9999 ? ` · ${yearOf(w)}` : ""}</span>
        <b class="map-card-title">${esc(titleOf(w))}</b>
        <span class="muted small">${links.length} collegament${links.length === 1 ? "o" : "i"}${isSeen(w.id) ? " · visto" : ""}</span>
      </div>
      <button class="icon-btn" data-action="map-card-close" aria-label="Chiudi">✕</button>
    </div>
    ${links.length ? `<div class="map-card-links scroll-x">${links.map((l) => `
      <button class="map-link" data-action="map-select" data-id="${esc(l.w.id)}"><b>${esc(titleOf(l.w))}</b><span>${esc(l.label || "Collegato")}</span></button>`).join("")}</div>` : ""}
    <a class="btn btn-primary map-card-open" href="#/opera/${esc(w.id)}">Apri la scheda</a>`;
  box.hidden = false;
}

function notFound(msg) {
  return `<div class="page"><h1>${esc(msg)}</h1><p><a href="#/opere">Torna alle opere</a></p></div>`;
}

/* =========================================================
   Router
   ========================================================= */
function parseRoute() {
  const [name = "opere", id = "", extra = ""] = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
  return { name: name || "opere", id, extra };
}

let lastRouteKey = "";
// Posizione di scorrimento delle pagine elenco, per ritrovarla quando si torna indietro.
const scrollMemory = new Map();
const LIST_ROUTES = new Set(["opere", "personaggi", "raccolte", "eventi", "cerca"]);
function rememberScroll(key) {
  if (!key || $("view").hidden) return;
  const scrolls = {};
  document.querySelectorAll("[data-scroll-key]").forEach((el) => { scrolls[el.dataset.scrollKey] = el.scrollLeft; });
  scrollMemory.set(key, { y: window.scrollY, scrolls });
}
function render({ keepScroll = false } = {}) {
  const route = parseRoute();
  const key = `${route.name}/${route.id}/${route.extra}`;
  const sameRoute = key === lastRouteKey;
  const tab = { opera: "opere", personaggio: "personaggi", identita: "personaggi", raccolte: "personaggi", raccolta: "personaggi", evento: "eventi" }[route.name] || route.name;
  document.querySelectorAll("[data-tab]").forEach((a) => {
    const on = a.dataset.tab === tab;
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  document.body.dataset.route = route.name;
  if (route.name === "identita" && hasData) { location.replace(oldIdentityRoute(route.id, route.extra)); return; }

  if (route.name === "mappa") {
    if (!sameRoute) rememberScroll(lastRouteKey);
    $("view").hidden = true;
    $("mapView").hidden = false;
    if (!hasData) return;
    initGraph($("network"), (nodeId, { open } = {}) => {
      if (nodeId && open) { location.hash = `#/opera/${nodeId}`; return; }
      showMapCard(nodeId);
    }, { insetBottom: () => { const box = $("mapCard"); return box && !box.hidden ? box.offsetHeight + 16 : 0; } });
    ui.mapChar = route.id === "c" && char(route.extra) ? route.extra : null;
    const focusChar = ui.mapChar ? char(ui.mapChar) : null;
    $("mapChar").hidden = !focusChar;
    if (focusChar) $("mapCharName").textContent = splitName(focusChar).main;
    const count = updateGraph(state, { filter: ui.mapFilter, search: ui.mapSearch, charId: ui.mapChar });
    $("mapCount").textContent = `${count} titoli`;
    if (route.id && route.id !== "c" && !sameRoute) setTimeout(() => focusNode(route.id), 500);
    lastRouteKey = key;
    return;
  }
  if (!sameRoute) rememberScroll(lastRouteKey);
  $("mapView").hidden = true;
  $("view").hidden = false;

  // Conserva scroll, focus e posizione dei caroselli quando si aggiorna la stessa pagina.
  const y = window.scrollY;
  const scrolls = {};
  document.querySelectorAll("[data-scroll-key]").forEach((el) => { scrolls[el.dataset.scrollKey] = el.scrollLeft; });
  const active = document.activeElement;
  const focusId = active && active.id && $("view").contains(active) ? active.id : null;
  const sel = focusId && typeof active.selectionStart === "number" ? active.selectionStart : null;

  const views = { opere: viewOpere, opera: () => viewOpera(route.id), personaggi: viewPersonaggi,
                  personaggio: () => viewPersonaggio(route.id, route.extra), raccolte: viewRaccolte, raccolta: () => viewRaccolta(route.id), cerca: viewCerca,
                  eventi: viewEventi, evento: () => viewEvento(route.id) };
  $("view").innerHTML = hasData || route.name === "cerca" ? (views[route.name] || viewOpere)() : `<div class="page"><p class="muted">Caricamento…</p></div>`;

  if (sameRoute || keepScroll) {
    document.querySelectorAll("[data-scroll-key]").forEach((el) => { if (scrolls[el.dataset.scrollKey]) el.scrollLeft = scrolls[el.dataset.scrollKey]; });
    if (sameRoute) window.scrollTo(0, y);
    if (focusId && $(focusId)) {
      $(focusId).focus();
      if (sel !== null) try { $(focusId).setSelectionRange(sel, sel); } catch {}
    }
  } else {
    const memo = LIST_ROUTES.has(route.name) ? scrollMemory.get(key) : null;
    if (memo) {
      document.querySelectorAll("[data-scroll-key]").forEach((el) => { if (memo.scrolls[el.dataset.scrollKey]) el.scrollLeft = memo.scrolls[el.dataset.scrollKey]; });
      window.scrollTo(0, memo.y);
      requestAnimationFrame(() => window.scrollTo(0, memo.y));
    } else {
      window.scrollTo(0, 0);
      if (route.name === "cerca" && !ui.searchQuery) $("globalSearch")?.focus();
    }
  }
  lastRouteKey = key;
}

window.addEventListener("hashchange", () => { closeSheet(); render(); });

/* =========================================================
   Pannello laterale (editor)
   ========================================================= */
function openSheet(title, body, footer = "") {
  $("sheet").innerHTML = `
    <div class="sheet-head">
      <h2 id="sheetTitle">${esc(title)}</h2>
      <button class="icon-btn" data-action="close-sheet" aria-label="Chiudi">${I.close}</button>
    </div>
    <div class="sheet-body">${body}</div>
    ${footer ? `<div class="sheet-foot">${footer}</div>` : ""}`;
  $("sheet").classList.add("open");
  $("sheetBackdrop").hidden = false;
  document.body.classList.add("sheet-open");
  setTimeout(() => $("sheet").querySelector("input, select, textarea, button")?.focus(), 50);
}
function closeSheet() {
  $("sheet").classList.remove("open");
  $("sheetBackdrop").hidden = true;
  document.body.classList.remove("sheet-open");
}
const field = (label, input, hint = "") => `<label class="field"><span>${label}</span>${input}${hint ? `<small class="muted">${hint}</small>` : ""}</label>`;
const val = (id) => ($(id)?.value ?? "").trim();

function branchOptions(selected, includeSaga = true) {
  return BRANCH_GROUPS.map((g) => {
    const opts = g.keys.map((k) => `<option value="${k}" ${k === selected ? "selected" : ""}>${esc(BRANCHES[k].label)}</option>`);
    if (includeSaga && g.saga) opts.push(`<option value="${g.saga}" ${g.saga === selected ? "selected" : ""}>${esc(SAGAS[g.saga])} — senza fase / più fasi</option>`);
    return `<optgroup label="${esc(g.label)}">${opts.join("")}</optgroup>`;
  }).join("");
}
const workOptions = (selected = "") => sortWorks(state.nodes, state.nodes)
  .map((n) => `<option value="${esc(n.id)}" ${n.id === selected ? "selected" : ""}>${esc(n.label)}</option>`).join("");

/* ---- Opera ---- */
function editWork(id) {
  const w = id ? work(id) : null;
  const body = `
    ${field("Titolo (con anno)", `<input id="fTitle" value="${esc(w?.label || "")}" placeholder="Es. Avengers: Doomsday (2026)">`)}
    <div class="field-row">
      ${field("Tipologia", `<select id="fType">${WORK_TYPES.map((t) => `<option ${t === (w?.type || "Film") ? "selected" : ""}>${t}</option>`).join("")}</select>`)}
      ${field("Fase / universo", `<select id="fBranch">${branchOptions(w?.branch || "p6")}</select>`)}
    </div>
    ${field("URL copertina", `<input id="fPoster" type="url" value="${esc(w?.poster || "")}" placeholder="https://…">`,
      "Lascia vuoto per cercarla in automatico (⚙ Dati). Se la scrivi o la cancelli tu, la ricerca automatica non la tocca più.")}
    ${state.settings.tmdbKey ? `<button class="btn btn-ghost" data-action="tmdb-work">${I.image}<span>Cerca copertina su TMDB</span></button>` : ""}
    <div class="field-row">
      ${field("Anno nella storia", `<input id="fStoryYear" value="${esc(w?.storyYear || "")}" placeholder="Es. 2012, 1943–1945">`)}
      ${field("Posizione nella storia", `<input id="fChrono" type="number" step="1" value="${typeof w?.chrono === "number" ? w.chrono : ""}" placeholder="Es. 95">`,
        "Numero per l'ordine della storia: più basso = prima. Vuoto = fuori dalla linea temporale.")}
    </div>
    ${field("Trama e note", `<textarea id="fNotes" rows="8">${esc(w?.notes || "")}</textarea>`)}
    ${!w ? `<div class="field-row">
      ${field("Collega subito a", `<select id="fConnect"><option value="">— nessun collegamento —</option>${workOptions()}</select>`)}
      ${field("Descrizione legame", `<input id="fConnectLabel" placeholder="Es. Sequel">`)}
    </div>` : ""}`;
  const foot = `
    ${w ? `<button class="btn btn-danger" data-action="delete-work" data-id="${esc(w.id)}">Elimina</button>` : ""}
    <button class="btn btn-primary" data-action="save-work" data-id="${esc(w?.id || "")}">Salva</button>`;
  openSheet(w ? "Modifica opera" : "Nuova opera", body, foot);
}
function saveWork(id) {
  const label = val("fTitle");
  if (!label) return toast("Inserisci un titolo", "error");
  const prev = id ? work(id) : null;
  const chronoRaw = val("fChrono");
  const data = { label, type: $("fType").value, branch: $("fBranch").value, poster: val("fPoster"), notes: val("fNotes"),
                 storyYear: val("fStoryYear"), chrono: chronoRaw === "" ? null : Number(chronoRaw) };
  if (data.chrono === null || Number.isNaN(data.chrono)) delete data.chrono;
  // Se la copertina è stata scritta o cancellata a mano, la ricerca automatica la lascia stare.
  if (data.poster !== (prev?.poster || "")) { data.posterManual = true; data.posterAuto = false; }
  let nodes, edges = [...state.edges], targetId = id;
  if (id) nodes = state.nodes.map((n) => {
    if (n.id !== id) return n;
    const merged = { ...n, ...data };
    if (!("chrono" in data)) delete merged.chrono;
    return merged;
  });
  else {
    targetId = newId("n");
    nodes = [...state.nodes, { id: targetId, ...data }];
    if (val("fConnect")) edges.push({ id: newId("e"), from: targetId, to: val("fConnect"), label: val("fConnectLabel") });
  }
  saveState({ ...state, nodes, edges }, { reason: id ? `modifica "${label}"` : `aggiunto "${label}"` });
  closeSheet();
  toast(id ? "Opera salvata" : `"${label}" aggiunta`);
  if (!id) location.hash = `#/opera/${targetId}`;
}
function deleteWork(id) {
  const w = work(id);
  if (!w || !confirm(`Eliminare "${w.label}" e i suoi collegamenti?`)) return;
  const watched = { ...state.watched }; delete watched[id];
  saveState({
    ...state,
    events: state.events.map((e) => (e.works || []).includes(id) ? { ...e, works: e.works.filter((x) => x !== id) } : e),
    nodes: state.nodes.filter((n) => n.id !== id),
    edges: state.edges.filter((e) => e.from !== id && e.to !== id),
    characters: state.characters.map((c) => ({ ...c, works: (c.works || []).filter((x) => x !== id) })),
    watched
  }, { reason: `eliminato "${w.label}"`, forceBackup: true });
  closeSheet();
  location.hash = "#/opere";
  toast("Opera eliminata");
}

/* ---- Collegamento ---- */
function newEdge(fromId = "") {
  openSheet("Nuovo collegamento", `
    ${field("Da", `<select id="fFrom">${workOptions(fromId)}</select>`)}
    ${field("A", `<select id="fTo">${workOptions()}</select>`)}
    ${field("Descrizione del legame", `<input id="fEdgeLabel" placeholder="Es. Sequel, Team-up, Multiverso…">`)}
    <label class="check"><input type="checkbox" id="fDashed"><span>Legame indiretto (linea tratteggiata)</span></label>`,
    `<button class="btn btn-primary" data-action="save-edge">Crea collegamento</button>`);
}
function saveEdge() {
  const from = $("fFrom").value, to = $("fTo").value;
  if (!from || !to || from === to) return toast("Scegli due opere diverse", "error");
  const e = { id: newId("e"), from, to, label: val("fEdgeLabel"), ...($("fDashed").checked ? { dashes: true } : {}) };
  saveState({ ...state, edges: [...state.edges, e] }, { reason: "nuovo legame" });
  closeSheet();
  toast("Collegamento creato");
}
function deleteEdge(id) {
  const e = byId(state.edges, id);
  if (!e || !confirm("Eliminare questo collegamento?")) return;
  saveState({ ...state, edges: state.edges.filter((x) => x.id !== id) }, { reason: "eliminato legame" });
}

/* ---- Personaggio ---- */
function relRow(r = {}) {
  const opts = [...state.characters].sort((a, b) => compareIt(a.name, b.name))
    .map((c) => `<option value="${esc(c.id)}" ${c.id === r.id ? "selected" : ""}>${esc(c.name)} · ${esc(c.universe || "?")}</option>`).join("");
  return `
    <div class="rel-row">
      <select class="rel-id" aria-label="Personaggio"><option value="">— scegli —</option>${opts}</select>
      <input class="rel-role" value="${esc(r.role || "")}" placeholder="Ruolo (es. Fratello)" aria-label="Ruolo">
      <select class="rel-kind" aria-label="Tipo">${Object.entries(REL_KINDS).map(([k, v]) => `<option value="${k}" ${k === (r.kind || "ally") ? "selected" : ""}>${v.label}</option>`).join("")}</select>
      <button class="icon-btn small" data-action="rel-remove" aria-label="Rimuovi relazione">${I.close}</button>
    </div>`;
}
const EDITOR_TABS = [["e-id", "Identità"], ["e-foto", "Foto"], ["e-desc", "Descrizione"], ["e-poteri", "Poteri"],
  ["e-storia", "Storia"], ["e-rel", "Relazioni"], ["e-app", "Apparizioni"], ["e-ver", "Raccolte"]];
function photoPreview(urls) {
  const list = urls.filter(isHttpUrl);
  return list.length ? list.map((u) => `<img src="${esc(u)}" alt="" loading="lazy">`).join("") : `<span class="muted small">Nessuna foto</span>`;
}

/** Editor del personaggio a sezioni. preset: valori iniziali per una scheda nuova (es. una nuova versione). */
function editChar(id, preWorks = [], preset = null, mantle = null) {
  const c = id ? char(id) : null;
  const d = c || preset || {};
  const pic = mantle ? mantle.ex : d; // foto e descrizione: dell'identità o della persona
  const works = new Set(c ? c.works || [] : preWorks);
  const roles = d.roles || {};
  const lines = (arr, fn) => (arr || []).map(fn).join("\n");
  const nm = splitName(d);
  const universes = [...new Set(state.characters.map((x) => x.universe).filter(Boolean))].sort(compareIt);
  const inCols = new Set(c ? collectionsOf(c).map((k) => k.id) : d.collections || []);
  const pane = (key, html) => `<section class="editor-pane" data-pane="${key}" ${key === "e-id" ? "" : "hidden"}>${html}</section>`;
  const body = `
    <nav class="editor-tabs" aria-label="Sezioni della scheda">${EDITOR_TABS.map(([k, l], i) =>
      `<button type="button" class="chip ${i === 0 ? "is-active" : ""}" data-action="editor-tab" data-pane="${k}">${l}</button>`).join("")}</nav>
    ${pane("e-id", `
      <div class="field-row">
        ${field("Nome della persona", `<input id="cName" value="${esc(nm.main)}" placeholder="Es. Tony Stark">`)}
        ${field("Identità da eroe o villain", `<input id="cMantle" value="${esc(nm.sub)}" placeholder="Es. Iron Man">`, "Se diverso, l'italiano tra parentesi: Black Panther (Pantera Nera)")}
      </div>
      ${field("Alias, titolo o ruolo", `<input id="cAlias" value="${esc(d.alias || "")}">`)}
      <div class="field-row">
        ${field("Vero nome", `<input id="cReal" value="${esc(d.realName || "")}">`)}
        ${field("Interprete", `<input id="cActor" value="${esc(d.actor || "")}">`)}
      </div>
      <div class="field-row">
        ${field("Universo", `<input id="cUniverse" list="universeList" value="${esc(d.universe || "")}" placeholder="Es. Terra-616"><datalist id="universeList">${universes.map((u) => `<option value="${esc(u)}">`).join("")}</datalist>`)}
        ${field("Stato", `<input id="cStatus" value="${esc(d.status || "")}" placeholder="Vivo, Deceduto (…)">`)}
      </div>
      ${field("Saga, fase o universo", `<select id="cBranch">${branchOptions(d.branch || DEFAULT_BRANCH)}</select>`)}
      ${field("Affiliazioni", `<input id="cAff" value="${esc((d.affiliations || []).join(", "))}">`, "Separate da virgola")}`)}
    ${pane("e-foto", `
      ${mantle ? `<p class="muted small">Foto di ${esc(mantle.name)} (${esc(d.universe)}). Quelle di ${esc(personName(d))} si cambiano scegliendo Persona nella scheda.</p>` : ""}
      ${field("Foto principale (URL)", `<input id="cPhoto" type="url" value="${esc(pic.photo || "")}" placeholder="https://…">`)}
      <div class="photo-preview" id="cPhotoPreview">${photoPreview([pic.photo || ""])}</div>
      <div class="crop" id="cCrop">
        <div class="crop-round" id="cropRound" tabindex="0" role="group" aria-label="Foto tonda: trascina per centrarla, oppure usa le frecce della tastiera"><img id="cropImg" alt="" draggable="false"></div>
        <div class="crop-tools">
          <b>Foto tonda nell'elenco</b>
          <span class="muted small">Trascina la foto nel cerchio per centrarla.</span>
          <label class="crop-zoom"><span class="small">Zoom</span><input type="range" id="cropZoom" min="1" max="4" step="0.05"></label>
          <button type="button" class="btn btn-ghost small" data-action="crop-reset">Rimetti al centro</button>
        </div>
      </div>
      <p class="muted small" id="cCropEmpty">${mantle ? `Senza una foto di ${esc(mantle.name)}, nell'elenco si vede quella di ${esc(personName(d))}: per centrarla scegli Persona nella scheda e poi ✎.` : "Aggiungi una foto per scegliere come centrarla nell'elenco."}</p>
      ${field("Altre foto", `<textarea id="cPhotos" rows="4" placeholder="https://… (un link per riga)">${esc((pic.photos || []).join("\n"))}</textarea>`, "Un link per riga: nella scheda compaiono come galleria.")}
      <div class="photo-preview" id="cPhotosPreview">${photoPreview(pic.photos || [])}</div>`)}
    ${pane("e-desc", `
      ${mantle ? `<p class="muted small">Descrizione di ${esc(mantle.name)} (${esc(d.universe)}). Quella di ${esc(personName(d))} si cambia scegliendo Persona nella scheda.</p>` : ""}
      ${field("In breve", `<textarea id="cSummary" rows="4">${esc(pic.summary || "")}</textarea>`)}
      ${field("Biografia completa", `<textarea id="cBio" rows="8">${esc(pic.bio || "")}</textarea>`)}`)}
    ${pane("e-poteri", `
      ${field("Poteri e abilità", `<textarea id="cPowers" rows="7" placeholder="Forza sovrumana">${esc((d.powers || []).join("\n"))}</textarea>`, "Uno per riga")}
      ${field("Equipaggiamento", `<textarea id="cEquip" rows="5" placeholder="Scudo in vibranio — Dono di Howard Stark">${esc(lines(d.equipment, (e) => e.note ? `${e.name} — ${e.note}` : e.name))}</textarea>`, "Uno per riga: Nome — nota")}`)}
    ${pane("e-storia", `
      ${field("Tappe", `<textarea id="cStory" rows="10" placeholder="Fase 1 | Titolo | Cosa succede">${esc(lines(d.story, (st) => `${st.phase} | ${st.title} | ${st.text}`))}</textarea>`, "Una per riga: Fase | Titolo | Testo")}`)}
    ${pane("e-rel", `
      <div id="relRows">${(d.relations || []).map(relRow).join("")}</div>
      <button class="btn btn-ghost" data-action="rel-add">${I.plus}<span>Aggiungi relazione</span></button>`)}
    ${pane("e-app", `
      <div class="field-row">
        <input type="search" id="cWorkFilter" placeholder="Filtra titoli…" aria-label="Filtra titoli">
        <label class="switch-row small"><input type="checkbox" id="cOnlyChecked"> <span>Solo selezionate</span></label>
      </div>
      <p class="muted small" id="cWorkCount">${works.size} opere selezionate</p>
      <div class="work-checks">
        ${sortWorks(state.nodes, state.nodes).map((w) => `
          <div class="work-check" data-label="${esc(normalize(w.label))}">
            <label><input type="checkbox" class="c-work" value="${esc(w.id)}" ${works.has(w.id) ? "checked" : ""}><span>${esc(w.label)}</span></label>
            <select class="c-role" data-work="${esc(w.id)}" aria-label="Ruolo in ${esc(w.label)}">
              ${ROLE_OPTIONS.map((r) => `<option value="${r}" ${r === (roles[w.id] || "") ? "selected" : ""}>${r || "Ruolo…"}</option>`).join("")}
            </select>
          </div>`).join("")}
      </div>`)}
    ${pane("e-ver", `
      <p class="muted small">In quali raccolte compare.</p>
      <div class="rows">${[...collections()].sort((a, b) => compareIt(a.name, b.name)).map((k) => `
        <label class="switch-row"><input type="checkbox" class="c-col" value="${esc(k.id)}" ${inCols.has(k.id) ? "checked" : ""}> <span>${esc(k.name)}</span></label>`).join("")}</div>`)}`;
  const foot = `
    ${c && !mantle ? `<button class="btn btn-danger" data-action="delete-char" data-id="${esc(c.id)}">Elimina</button>` : ""}
    <button class="btn btn-primary" data-action="save-char" data-id="${esc(c?.id || "")}" ${mantle ? `data-mantle="${esc(mantle.key)}"` : ""}>Salva</button>`;
  const title = mantle ? `Modifica ${mantle.name} · ${d.universe || nm.main}` : c ? `Modifica ${nm.main}` : preset?.name ? `${splitName(preset).main} di un altro universo` : "Nuovo personaggio";
  openSheet(title, body, foot);
  crop = cleanFocus(pic.focus);
  drawCrop();
}
/* ---- Ritaglio della foto tonda ---- */
let crop = { ...FOCUS };
const cropUrl = () => photosOf({ photo: val("cPhoto"), photos: val("cPhotos").split(/\s+/) })[0] || "";
function drawCrop() {
  const img = $("cropImg"), url = cropUrl();
  if (!img) return;
  $("cCrop").hidden = !url;
  $("cCropEmpty").hidden = Boolean(url);
  if (!url) return;
  if (img.getAttribute("src") !== url) img.src = url;
  img.style.cssText = focusStyle(crop);
  $("cropZoom").value = crop.zoom;
}
/** Sposta la foto di dx, dy pixel dentro il cerchio. */
function moveCrop(dx, dy) {
  const img = $("cropImg"), size = $("cropRound").clientWidth;
  if (!img?.naturalWidth) return;
  const cover = Math.max(size / img.naturalWidth, size / img.naturalHeight) * crop.zoom;
  const spare = (side) => side * cover - size; // quanto la foto sporge dal cerchio
  const step = (pos, d, extra) => (extra > 0.5 ? pos - (d / extra) * 100 : pos);
  crop = cleanFocus({ x: step(crop.x, dx, spare(img.naturalWidth)), y: step(crop.y, dy, spare(img.naturalHeight)), zoom: crop.zoom });
  drawCrop();
}
let cropDrag = null;
document.addEventListener("pointerdown", (e) => {
  const box = e.target.closest?.("#cropRound");
  if (!box) return;
  cropDrag = { id: e.pointerId, x: e.clientX, y: e.clientY };
  box.setPointerCapture(e.pointerId);
});
document.addEventListener("pointermove", (e) => {
  if (!cropDrag || e.pointerId !== cropDrag.id) return;
  moveCrop(e.clientX - cropDrag.x, e.clientY - cropDrag.y);
  cropDrag.x = e.clientX; cropDrag.y = e.clientY;
});
for (const end of ["pointerup", "pointercancel"]) document.addEventListener(end, () => { cropDrag = null; });
document.addEventListener("keydown", (e) => {
  if (e.target.id !== "cropRound") return;
  const by = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key];
  if (by) { e.preventDefault(); moveCrop(...by); }
});

function setEditorTab(key) {
  document.querySelectorAll(".editor-tabs .chip").forEach((b) => b.classList.toggle("is-active", b.dataset.pane === key));
  document.querySelectorAll(".editor-pane").forEach((p) => { p.hidden = p.dataset.pane !== key; });
  $("sheet").querySelector(".sheet-body").scrollTop = 0;
}
function newVariant(id) {
  const c = char(id);
  if (!c) return;
  closeSheet();
  editChar(null, [], {
    name: c.name, alias: c.alias, realName: c.realName, branch: c.branch, universe: "", actor: "", status: "",
    affiliations: c.affiliations || [], powers: c.powers || [], collections: collectionsOf(c).map((k) => k.id)
  });
}
function saveChar(id, mantleKey = null) {
  const main = val("cName"), mantle = val("cMantle");
  if (!main) { setEditorTab("e-id"); return toast("Inserisci il nome", "error"); }
  const name = mantle ? `${main} / ${mantle}` : main;
  const prev = id ? char(id) : {};
  const works = [...document.querySelectorAll(".c-work:checked")].map((el) => el.value);
  const roles = {};
  document.querySelectorAll(".c-role").forEach((el) => { if (el.value && works.includes(el.dataset.work)) roles[el.dataset.work] = el.value; });
  const split = (t) => t.split(",").map((x) => x.trim()).filter(Boolean);
  const equipment = val("cEquip").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const [n, ...rest] = l.split(/\s+—\s+|\s+-\s+/); return { name: n.trim(), note: rest.join(" — ").trim() };
  });
  const story = val("cStory").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const [phase = "", title = "", ...text] = l.split("|").map((x) => x.trim());
    return text.length ? { phase, title, text: text.join(" | ") } : { phase: "", title: phase, text: title };
  });
  const relations = [...document.querySelectorAll("#relRows .rel-row")].map((row) => ({
    id: row.querySelector(".rel-id").value, role: row.querySelector(".rel-role").value.trim(), kind: row.querySelector(".rel-kind").value
  })).filter((r) => r.id && r.id !== id);
  const newId_ = id || newId("c");
  const cols = new Set([...document.querySelectorAll(".c-col:checked")].map((el) => el.value));
  const hadCols = new Set(id ? collectionsOf(prev).map((k) => k.id) : []);
  const obj = {
    ...prev,
    id: newId_,
    name, alias: val("cAlias"), realName: val("cReal"), actor: val("cActor"), universe: val("cUniverse"),
    status: val("cStatus"), branch: $("cBranch").value, affiliations: split(val("cAff")), photo: val("cPhoto"),
    focus: cropUrl() && JSON.stringify(crop) !== JSON.stringify(FOCUS) ? crop : null,
    photos: [...new Set(val("cPhotos").split(/\s+/).filter(isHttpUrl))].filter((u) => u !== val("cPhoto")),
    summary: val("cSummary"), bio: val("cBio"), powers: val("cPowers").split("\n").map((x) => x.trim()).filter(Boolean), equipment, story, relations, works, roles
  };
  let mantles = state.mantles;
  if (mantleKey && id) {
    // Foto e descrizione vanno all'identità; quelle della persona non cambiano.
    const extra = { id: mantleKey, photo: obj.photo, photos: obj.photos, focus: obj.focus, summary: obj.summary, bio: obj.bio };
    Object.assign(obj, { photo: prev.photo || "", photos: prev.photos || [], focus: prev.focus || null, summary: prev.summary || "", bio: prev.bio || "" });
    // L'identità resta quella aperta (es. Captain America di John Walker, che nel nome ha solo U.S. Agent).
    // Cambia solo se è stata davvero rinominata nel campo "Identità".
    const edited = mantleKey.split("@")[0];
    const before = mantleNamesOf(prev).map(mantleSlug), after = mantleNamesOf({ ...obj, name }).map(mantleSlug);
    let slug = edited;
    if (before.includes(edited) && !after.includes(edited)) {
      const fresh = after.filter((x) => !before.includes(x));
      slug = fresh[0] || after[before.indexOf(edited)] || "";
    }
    if (slug) extra.id = `${slug}@${id}`;
    // Il testo del catalogo non modificato non si salva: così segue gli aggiornamenti.
    if (extra.summary === HEROES[id]?.[slug]?.text) extra.summary = "";
    mantles = [...state.mantles.filter((x) => x.id !== mantleKey && x.id !== extra.id), extra];
    ui.face[id] = slug || "persona";
  }
  if (obj.photo !== (prev?.photo || "")) { obj.photoManual = true; obj.photoAuto = false; }
  const characters = id ? state.characters.map((c) => (c.id === id ? obj : c)) : [...state.characters, obj];
  const next = { ...state, characters, mantles };
  // Le raccolte si toccano solo se è cambiata una spunta.
  if (cols.size !== hadCols.size || [...cols].some((k) => !hadCols.has(k))) next.collections = collections().map((k) => {
    const has = k.members.includes(newId_), on = cols.has(k.id);
    return has === on ? k : { ...k, members: on ? [...k.members, newId_] : k.members.filter((m) => m !== newId_) };
  });
  saveState(next, { reason: `personaggio "${name}"` });
  closeSheet();
  toast("Scheda salvata");
  if (!id) location.hash = `#/personaggio/${obj.id}`;
}
function deleteChar(id) {
  const c = char(id);
  if (!c || !confirm(`Eliminare la scheda di "${c.name}"?`)) return;
  saveState({
    ...state,
    // Ricordato, così gli aggiornamenti del catalogo non lo rimettono.
    deletedCharacters: [...new Set([...(state.deletedCharacters || []), id])],
    characters: state.characters.filter((x) => x.id !== id)
      .map((x) => (x.relations || []).some((r) => r.id === id) ? { ...x, relations: x.relations.filter((r) => r.id !== id) } : x)
  }, { reason: `eliminato personaggio "${c.name}"`, forceBackup: true });
  closeSheet();
  location.hash = "#/personaggi";
  toast("Personaggio eliminato");
}

/* ---- Evento ---- */
function editEvent(id) {
  const e = id ? byId(state.events, id) : null;
  const works = new Set(e?.works || []);
  const chars = new Set(e?.characters || []);
  const nextOrder = Math.max(0, ...state.events.map((x) => x.order || 0)) + 10;
  const storyOrdered = [...sortByStory(state.nodes, state.nodes), ...sortWorks(state.nodes.filter((n) => typeof n.chrono !== "number"), state.nodes)];
  openSheet(e ? "Modifica evento" : "Nuovo evento", `
    ${field("Nome dell'evento", `<input id="eName" value="${esc(e?.name || "")}" placeholder="Es. La battaglia di New York">`)}
    <div class="field-row">
      ${field("Quando (nella storia)", `<input id="eWhen" value="${esc(e?.when || "")}" placeholder="Es. 2012">`)}
      ${field("Posizione", `<input id="eOrder" type="number" value="${e?.order ?? nextOrder}">`, "Più basso = prima. Da 300 in su: altri universi.")}
    </div>
    ${field("Cosa succede", `<textarea id="eSummary" rows="4">${esc(e?.summary || "")}</textarea>`)}
    ${field("Conseguenze", `<textarea id="eCons" rows="4">${esc(e?.consequences || "")}</textarea>`)}
    <fieldset><legend>Opere in cui succede</legend>
      <input type="search" id="eWorkFilter" placeholder="Filtra titoli…" aria-label="Filtra titoli" class="mb">
      <div class="work-checks">${storyOrdered.map((w) => `
        <div class="work-check e-work-row" data-label="${esc(normalize(w.label))}">
          <label><input type="checkbox" class="e-work" value="${esc(w.id)}" ${works.has(w.id) ? "checked" : ""}><span>${esc(w.label)}</span></label>
        </div>`).join("")}</div>
    </fieldset>
    <fieldset><legend>Personaggi coinvolti</legend>
      <input type="search" id="eCharFilter" placeholder="Filtra personaggi…" aria-label="Filtra personaggi" class="mb">
      <div class="work-checks">${[...state.characters].sort((a, b) => compareIt(a.name, b.name)).map((c) => `
        <div class="work-check e-char-row" data-label="${esc(normalize(c.name))}">
          <label><input type="checkbox" class="e-char" value="${esc(c.id)}" ${chars.has(c.id) ? "checked" : ""}><span>${esc(c.name)} · ${esc(c.universe || "?")}</span></label>
        </div>`).join("")}</div>
    </fieldset>`,
    `${e ? `<button class="btn btn-danger" data-action="delete-event" data-id="${esc(e.id)}">Elimina</button>` : ""}
     <button class="btn btn-primary" data-action="save-event" data-id="${esc(e?.id || "")}">Salva</button>`);
}
function saveEvent(id) {
  const name = val("eName");
  if (!name) return toast("Inserisci il nome dell'evento", "error");
  const prev = id ? byId(state.events, id) : {};
  const obj = {
    ...prev, id: id || newId("ev"), name, when: val("eWhen"), order: Number(val("eOrder")) || 0,
    summary: val("eSummary"), consequences: val("eCons"),
    works: [...document.querySelectorAll(".e-work:checked")].map((el) => el.value),
    characters: [...document.querySelectorAll(".e-char:checked")].map((el) => el.value)
  };
  const events = id ? state.events.map((e) => (e.id === id ? obj : e)) : [...state.events, obj];
  saveState({ ...state, events }, { reason: `evento "${name}"` });
  closeSheet();
  toast("Evento salvato");
  if (!id) location.hash = `#/evento/${obj.id}`;
}
function deleteEvent(id) {
  const e = byId(state.events, id);
  if (!e || !confirm(`Eliminare l'evento "${e.name}"?`)) return;
  saveState({ ...state, events: state.events.filter((x) => x.id !== id) }, { reason: `eliminato evento "${e.name}"`, forceBackup: true });
  closeSheet();
  location.hash = "#/eventi";
  toast("Evento eliminato");
}

/* ---- Immagini automatiche (TMDB) ---- */
let tmdbRunning = false;
async function tmdbFillOne(kind) {
  const key = state.settings.tmdbKey;
  if (!key) return;
  try {
    if (kind === "work") {
      const r = await findPoster(key, { label: val("fTitle"), type: $("fType").value });
      if (!r) return toast("Nessuna copertina trovata su TMDB", "error");
      $("fPoster").value = r.url; toast("Copertina trovata: ricordati di salvare");
    } else {
      return;
    }
  } catch (err) { toast(err.message, "error"); }
}
async function runTmdb() {
  const key = state.settings.tmdbKey;
  if (!key) return toast("Inserisci e salva prima la chiave TMDB", "error");
  if (tmdbRunning) return;
  const doWorks = $("tmdbWorks")?.checked ?? true;
  const doChars = $("tmdbChars")?.checked ?? false;
  const works = doWorks ? state.nodes.filter((n) => !n.poster && !n.posterManual) : [];
  const chars = doChars ? state.characters.filter((c) => !c.photo && !c.photoManual && actorName(c.actor)) : [];
  const total = works.length + chars.length;
  if (!total) return toast("Niente da cercare: hanno già tutti un'immagine (o l'hai scelta tu).");
  tmdbRunning = true;
  const status = (t) => { if ($("tmdbStatus")) $("tmdbStatus").textContent = t; };
  const posters = {}, photos = {}, byActor = {};
  let done = 0, found = 0, fatal = null;
  const tick = () => status(`Cerco… ${done}/${total} · trovate ${found}`);
  const guard = (err) => { if (/non valida/.test(err.message)) fatal = err; return null; };
  // Code di lavoro eseguite da 4 "operai" in parallelo (TMDB accetta molte richieste al secondo).
  const jobs = [
    ...works.map((w) => async () => { const r = await findPoster(key, w).catch(guard); if (r) { posters[w.id] = r; found++; } }),
    ...chars.map((c) => async () => {
      const name = actorName(c.actor);
      if (!(name in byActor)) byActor[name] = findPhoto(key, c).catch(guard);
      const r = await byActor[name];
      if (r) { photos[c.id] = r; found++; }
    })
  ];
  const worker = async () => {
    while (jobs.length && !fatal) { const job = jobs.shift(); await job(); done++; tick(); await sleep(25); }
  };
  try {
    await Promise.all([worker(), worker(), worker(), worker()]);
    if (fatal) throw fatal;
  } catch (err) {
    toast(err.message, "error");
  } finally {
    tmdbRunning = false;
  }
  if (!found) { status(`Fatto: nessuna immagine trovata su ${done}.`); return; }
  const nodes = state.nodes.map((n) => posters[n.id] && !n.poster && !n.posterManual
    ? { ...n, poster: posters[n.id].url, posterAuto: true, tmdbId: posters[n.id].tmdbId } : n);
  const characters = state.characters.map((c) => photos[c.id] && !c.photo && !c.photoManual
    ? { ...c, photo: photos[c.id].url, photoAuto: true } : c);
  saveState({ ...state, nodes, characters }, { reason: "immagini automatiche da TMDB", forceBackup: true });
  status(`Fatto: ${found} immagini aggiunte su ${done} cercate.`);
  toast(`${found} immagini aggiunte`);
}

/* ---- Dati e account ---- */
function openData() {
  const list = readLocalBackups();
  const owner = isOwner();
  const appPanels = `
    <section class="panel">
      <h3 class="label">App</h3>
      <div class="row"><span>Versione <b>${esc(APP_VERSION)}</b></span><button class="btn btn-ghost" data-action="force-update">Forza aggiornamento</button></div>
      <p class="muted small">L'app si aggiorna da sola quando la riapri. Usa il pulsante solo se vedi ancora una versione vecchia.</p>
    </section>
    <section class="panel">
      <h3 class="label">Modalità anti-spoiler</h3>
      <label class="switch-row">
        <span><b>Nascondi gli spoiler</b><br><span class="muted small">Trame, stati, storie ed eventi delle opere che non hai ancora visto restano nascosti finché non li tocchi.</span></span>
        <input type="checkbox" id="spoilerToggle" class="switch" ${ui.spoiler ? "checked" : ""}>
      </label>
    </section>`;
  if (!owner) {
    openSheet("Dati e account", `
      <section class="panel">
        <h3 class="label">Account</h3>
        <div class="row"><b>${esc(currentUser?.email || "—")}</b><button class="btn btn-ghost" data-action="logout">Esci</button></div>
        <p class="muted small">${Object.keys(state.watched).length} visti su ${state.nodes.length} opere. Le tue spunte sono solo tue: gli altri non le vedono.</p>
        <p class="muted small">Il catalogo (opere, personaggi, eventi) è curato da Antonio e lo puoi consultare in sola lettura.</p>
      </section>${appPanels}`);
    return;
  }
  openSheet("Dati e account", `
    <section class="panel">
      <h3 class="label">Account</h3>
      <div class="row"><b>${esc(currentUser?.email || "—")}</b><button class="btn btn-ghost" data-action="logout">Esci</button></div>
      <p class="muted small">${state.nodes.length} opere · ${state.edges.length} collegamenti · ${state.characters.length} personaggi · ${Object.keys(state.watched).length} visti</p>
    </section>
    <section class="panel">
      <h3 class="label">Amici con accesso</h3>
      <p class="muted small">Chi è in questa lista entra con il proprio account Google, vede il catalogo in sola lettura e segna i propri visti, che restano suoi.
        Per invitare qualcuno aggiungi la sua email Google e mandagli il link del sito.</p>
      <div id="accessList" class="rows"><p class="muted small">Carico la lista…</p></div>
      <div class="field-row">
        <input id="accessEmail" type="email" autocomplete="off" placeholder="email.amico@gmail.com" aria-label="Email da autorizzare">
        <button class="btn btn-outline" data-action="access-add">Aggiungi</button>
      </div>
    </section>${appPanels}
    <section class="panel">
      <h3 class="label">Locandine e foto automatiche</h3>
      <p class="muted small">Le immagini arrivano da <a href="https://www.themoviedb.org/" target="_blank" rel="noopener">TMDB</a>, un archivio gratuito di film e serie.
        Serve una chiave personale gratuita: crea un account e copiala da <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noopener">Impostazioni → API</a>.
        La ricerca riempie solo le immagini mancanti: quelle che scrivi o cancelli tu non vengono mai sostituite.</p>
      <div class="field-row">
        <input id="tmdbKey" type="password" autocomplete="off" placeholder="Chiave API o Read Access Token" value="${esc(state.settings.tmdbKey || "")}" aria-label="Chiave TMDB">
        <button class="btn btn-outline" data-action="tmdb-save-key">Salva chiave</button>
      </div>
      <label class="check"><input type="checkbox" id="tmdbWorks" checked><span>Copertine delle opere</span></label>
      <label class="check"><input type="checkbox" id="tmdbChars"><span>Foto dei personaggi (foto dell'attore che li interpreta)</span></label>
      <div class="row-actions"><button class="btn btn-primary" data-action="tmdb-run" ${state.settings.tmdbKey ? "" : "disabled"}>${I.image}<span>Cerca immagini mancanti</span></button></div>
      <p id="tmdbStatus" class="muted small" aria-live="polite"></p>
      <p class="muted small">Questo prodotto usa l'API di TMDB ma non è approvato né certificato da TMDB.</p>
    </section>
    <section class="panel">
      <h3 class="label">Backup su file</h3>
      <p class="muted small">Scarica tutti i dati (comprese le spunte "visto") o ripristinali da un file.</p>
      <div class="field-row">
        <button class="btn btn-primary" data-action="export">Esporta backup</button>
        <button class="btn btn-outline" data-action="import">Importa backup…</button>
      </div>
    </section>
    <section class="panel">
      <h3 class="label">Copie di sicurezza online</h3>
      <p class="muted small">Una al giorno, salvata da sola prima della prima modifica: restano le ultime 10 e le trovi da qualsiasi computer o telefono. Le spunte "visto" non sono comprese.</p>
      <div id="cloudList" class="rows"><p class="muted small">Carico l'elenco…</p></div>
      <div class="row-actions"><button class="btn btn-outline" data-action="cloud-save">Salva una copia adesso</button></div>
    </section>
    <section class="panel">
      <h3 class="label">Backup automatici su questo dispositivo</h3>
      <p class="muted small">Gli ultimi 5 stati, salvati prima delle modifiche (al massimo uno ogni 10 minuti, sempre prima di eliminazioni e import).</p>
      <div class="rows">${list.map((b, i) => `
        <div class="row">
          <span><b>${esc(fmtDate(b.ts))}</b><br><span class="muted small">Prima di: ${esc(b.reason)}</span></span>
          <span class="row-actions">
            <button class="btn btn-ghost small" data-action="download-local" data-index="${i}">Scarica</button>
            <button class="btn btn-outline small" data-action="restore-local" data-index="${i}">Ripristina</button>
          </span>
        </div>`).join("") || empty("Nessun backup locale per ora.")}</div>
    </section>
    <section class="panel">
      <h3 class="label">Catalogo predefinito</h3>
      <p class="muted small">Aggiunge opere, personaggi e collegamenti del catalogo che non hai ancora, senza toccare le tue modifiche.</p>
      <button class="btn btn-outline" data-action="integrate">Integra catalogo</button>
    </section>`);
  loadAccessList();
  loadCloudList();
}

/* ---- Riparazione delle schede unite per errore dalla 2.14.0 (es. i tre Peter Parker) ---- */
let repairing = false;
async function repairWrongMerges() {
  if (repairing) return;
  repairing = true;
  try {
    const copies = [];
    for (const b of await listBackups()) copies.push(() => readBackup(b.slot));
    for (const b of readLocalBackups()) copies.push(async () => b.data);
    let read = 0, restored = [], next = state;
    for (const load of copies) {
      let copy; try { copy = await load(); } catch (err) { console.warn("Copia non leggibile:", err); continue; }
      if (!copy?.characters?.length) continue;
      read++;
      const r = repairSplit(next, copy);
      if (r.restored.length) { next = r.next; restored = [...restored, ...r.restored]; }
    }
    if (!read) return; // nessuna copia leggibile: si riprova alla prossima apertura
    next = withCollections(finishSplitFix(next));
    const ok = await saveState(next, { reason: "separazione delle versioni unite per errore", forceBackup: true, forceCloud: restored.length > 0 });
    if (ok && restored.length) toast(`Versioni separate di nuovo: ${restored.map((id) => { const c = next.characters.find((x) => x.id === id); return c ? `${splitName(c).main} (${c.universe})` : id; }).join(", ")}`);
  } catch (err) {
    console.warn("Riparazione rimandata:", err);
  } finally { repairing = false; }
}

/* ---- Copie online (solo proprietario) ---- */
async function loadCloudList() {
  let html;
  try {
    html = (await listBackups()).map((b) => `
      <div class="row">
        <span><b>${esc(fmtDate(b.ts))}</b><br><span class="muted small">Prima di: ${esc(b.reason)} · ${Number(b.characters) || 0} personaggi</span></span>
        <span class="row-actions">
          <button class="btn btn-ghost small" data-action="cloud-download" data-slot="${esc(b.slot)}">Scarica</button>
          <button class="btn btn-outline small" data-action="cloud-restore" data-slot="${esc(b.slot)}" data-when="${esc(fmtDate(b.ts))}">Ripristina</button>
        </span>
      </div>`).join("") || empty("Nessuna copia online per ora.");
  } catch (err) {
    console.warn("Copie online non lette:", err);
    html = `<p class="muted small">Elenco non disponibile: serve la connessione.</p>`;
  }
  const box = $("cloudList");
  if (box) box.innerHTML = html;
}
async function cloudSave() {
  try {
    await saveBackup(cloudCopy(state), "copia manuale");
    lastCloudBackup = Date.now();
    toast("Copia online salvata");
  } catch (err) { toast(describeError(err), "error"); }
  loadCloudList();
}
async function cloudDownload(slot) {
  try { downloadJson(backupPayload(await readBackup(slot)), `marvel-nexus_online_${fileStamp()}.json`); }
  catch (err) { toast(describeError(err), "error"); }
}
async function cloudRestore(slot, when) {
  if (!confirm(`Ripristinare il catalogo com'era il ${when}? Le tue spunte "visto" restano. Lo stato attuale viene prima salvato in una copia.`)) return;
  try {
    const old = await readBackup(slot);
    await saveBackup(cloudCopy(state), "ripristino di una copia");
    const data = plainState({ ...old, watched: state.watched, settings: { ...(old.settings || {}), tmdbKey: state.settings.tmdbKey || "" } });
    // Le copie fatte prima della 2.14.1 dicono schema 11 anche se sono precedenti: conta il segno della riparazione.
    const from = needsSplitFix(old) ? Math.min(old.schemaVersion || 1, 10) : old.schemaVersion || 1;
    const next = unifyDuplicates(from < SCHEMA_VERSION ? migrate(data, from).next : data, from).next;
    if (await saveState(next, { reason: "ripristino di una copia online", forceBackup: true })) { closeSheet(); toast("Catalogo ripristinato"); }
  } catch (err) { toast(describeError(err), "error"); }
}

/* ---- Amici con accesso (solo proprietario) ---- */
let accessEmails = [];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function renderAccessList() {
  const box = $("accessList");
  if (!box) return;
  box.innerHTML = accessEmails.map((m) => `
    <div class="row"><span>${esc(m)}</span>
      <button class="btn btn-ghost small" data-action="access-remove" data-email="${esc(m)}">Rimuovi</button></div>`).join("")
    || `<p class="muted small">Nessun amico per ora: il catalogo lo vedi solo tu.</p>`;
}
async function loadAccessList() {
  try {
    const snap = await getDoc(accessDocRef);
    accessEmails = snap.exists() && Array.isArray(snap.data().emails) ? snap.data().emails : [];
  } catch (err) {
    accessEmails = [];
    console.warn("Lista accessi non letta:", err);
  }
  renderAccessList();
}
async function saveAccessList(emails, okMessage) {
  try {
    await setDoc(accessDocRef, { emails, updatedAt: serverTimestamp() });
    accessEmails = emails;
    renderAccessList();
    toast(okMessage);
  } catch (err) {
    toast(describeError(err), "error");
  }
}
function addAccess() {
  const email = val("accessEmail").toLowerCase();
  if (!EMAIL_RE.test(email)) return toast("Scrivi un'email valida.", "error");
  if (email === (currentUser?.email || "").toLowerCase()) return toast("È il tuo account: hai già accesso completo.");
  if (accessEmails.includes(email)) return toast("Questa email è già nella lista.");
  saveAccessList([...accessEmails, email].sort(), `${email} può entrare`);
}
function removeAccess(email) {
  if (!confirm(`Togliere l'accesso a ${email}?\n\nI suoi visti restano salvati: se lo riaggiungi li ritrova.`)) return;
  saveAccessList(accessEmails.filter((m) => m !== email), `Accesso rimosso a ${email}`);
}
async function importBackup(file) {
  if (!file) return;
  try {
    const data = validateImported(JSON.parse(await file.text()));
    if (!confirm(`Importare "${file.name}"?\n\n${data.nodes.length} opere · ${data.characters.length} personaggi\n\nI dati attuali verranno SOSTITUITI (prima ne scarico una copia).`)) return;
    downloadJson(backupPayload(state), `marvel-nexus-prima-di-import-${fileStamp()}.json`);
    saveState(data, { reason: `import di ${file.name}`, forceBackup: true });
    closeSheet();
    toast("Backup importato");
  } catch (err) {
    toast(`Import non riuscito: ${err.message}`, "error");
  } finally {
    $("importFile").value = "";
  }
}
function integrateCatalog() {
  const { next, added } = computeCatalogMerge(state);
  if (!added.nodes && !added.edges && !added.characters) return toast("Il catalogo è già tutto presente.");
  if (!confirm(`Aggiungere dal catalogo:\n• ${added.nodes} opere\n• ${added.characters} personaggi\n• ${added.edges} collegamenti?\n\nSe avevi eliminato apposta qualcosa del catalogo, verrà riaggiunto.`)) return;
  saveState(next, { reason: "integrazione catalogo", forceBackup: true });
  closeSheet();
  toast("Catalogo integrato");
}

/* =========================================================
   Azioni
   ========================================================= */
function toggleSeen(id) {
  const watched = { ...state.watched };
  const nowSeen = !watched[id];
  if (nowSeen) watched[id] = Date.now(); else delete watched[id];
  saveWatched(watched);
  const w = work(id);
  if (w) toast(nowSeen ? `✓ ${titleOf(w)}` : `${titleOf(w)}: da vedere`);
}

const ACTIONS = {
  "toggle-seen": (el) => toggleSeen(el.dataset.id),
  "work-filter": (el) => { ui.workFilter = el.dataset.value; render({ keepScroll: true }); },
  "work-order": (el) => { ui.order = el.dataset.value; setPref("mn.order", ui.order); render({ keepScroll: true }); },
  "reveal": (el) => { ui.revealed.add(el.dataset.key); render({ keepScroll: true }); },
  "new-event": () => editEvent(null),
  "edit-event": (el) => editEvent(el.dataset.id),
  "save-event": (el) => saveEvent(el.dataset.id || null),
  "delete-event": (el) => deleteEvent(el.dataset.id),
  "tmdb-save-key": () => {
    const key = val("tmdbKey");
    saveState({ ...state, settings: { ...state.settings, tmdbKey: key } }, { reason: "chiave TMDB" });
    toast(key ? "Chiave TMDB salvata" : "Chiave TMDB rimossa");
    openData();
  },
  "tmdb-run": () => runTmdb(),
  "access-add": () => addAccess(),
  "access-remove": (el) => removeAccess(el.dataset.email),
  "tmdb-work": () => tmdbFillOne("work"),
  "tmdb-char": () => tmdbFillOne("char"),
  "map-card-close": () => selectNode(null),
  "edit-mantle": (el) => editMantle(el.dataset.id, el.dataset.face),
  "face": (el) => { ui.face[el.dataset.id] = el.dataset.value; render({ keepScroll: true }); },
  "col-new": () => editCollection(null),
  "col-rename": (el) => editCollection(el.dataset.id),
  "col-save": (el) => saveCollection(el.dataset.id || null),
  "col-delete": (el) => deleteCollection(el.dataset.id),
  "col-add": (el) => openCollectionAdd(el.dataset.id),
  "col-put": (el) => { setMember(el.dataset.id, el.dataset.char, true); $("colPicks").innerHTML = collectionPicks(el.dataset.id, $("colSearch").value); },
  "col-remove": (el) => { setMember(el.dataset.id, el.dataset.char, false); toast("Tolto dalla raccolta"); },
  "crop-reset": () => { crop = { ...FOCUS }; drawCrop(); },
  "char-collections": (el) => openCharCollections(el.dataset.id),
  "map-select": (el) => focusNode(el.dataset.id),
  "photo-pick": (el) => { ui.photoPick[el.dataset.id] = el.dataset.url; render({ keepScroll: true }); },
  "back": (el) => { if (sessionStorage.getItem("mn.nav")) history.back(); else location.hash = el.dataset.fallback; },
  "scroll-to": (el) => $(el.dataset.target)?.scrollIntoView({ behavior: "smooth", block: "start" }),
  "new-work": () => editWork(null),
  "edit-work": (el) => editWork(el.dataset.id),
  "save-work": (el) => saveWork(el.dataset.id || null),
  "delete-work": (el) => deleteWork(el.dataset.id),
  "new-edge": (el) => newEdge(el.dataset.id || ""),
  "save-edge": saveEdge,
  "delete-edge": (el) => deleteEdge(el.dataset.id),
  "new-char": () => editChar(null),
  "new-char-for-work": (el) => editChar(null, [el.dataset.id]),
  "edit-char": (el) => editChar(el.dataset.id),
  "save-char": (el) => saveChar(el.dataset.id || null, el.dataset.mantle || null),
  "delete-char": (el) => deleteChar(el.dataset.id),
  "editor-tab": (el) => setEditorTab(el.dataset.pane),
  "new-variant": (el) => newVariant(el.dataset.id),
  "rel-add": () => $("relRows").insertAdjacentHTML("beforeend", relRow()),
  "rel-remove": (el) => el.closest(".rel-row")?.remove(),
  "close-sheet": closeSheet,
  "open-data": openData,
  "export": () => { downloadJson(backupPayload(state), `marvel-nexus-backup-${fileStamp()}.json`); toast("Backup scaricato"); },
  "import": () => $("importFile").click(),
  "integrate": integrateCatalog,
  "cloud-save": () => cloudSave(),
  "cloud-download": (el) => cloudDownload(el.dataset.slot),
  "cloud-restore": (el) => cloudRestore(el.dataset.slot, el.dataset.when),
  "restore-local": (el) => {
    const b = readLocalBackups()[Number(el.dataset.index)];
    if (!b || !confirm(`Ripristinare il backup del ${fmtDate(b.ts)}? I dati attuali verranno sostituiti.`)) return;
    saveState(b.data, { reason: `ripristino backup ${fmtDate(b.ts)}`, forceBackup: true });
    closeSheet(); toast("Backup ripristinato");
  },
  "download-local": (el) => {
    const b = readLocalBackups()[Number(el.dataset.index)];
    if (b) downloadJson(backupPayload(b.data, new Date(b.ts)), `marvel-nexus-backup-${fileStamp(new Date(b.ts))}.json`);
  },
  "map-relayout": () => relayout(true),
  "force-update": () => forceUpdate(),
  "login": async () => {
    try { await login(); } catch (err) {
      if (!["auth/popup-closed-by-user", "auth/cancelled-popup-request"].includes(err?.code)) showAuth("error", err.message || String(err));
    }
  },
  "logout": async () => { closeSheet(); await logout(); }
};

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (el && OWNER_ACTIONS.has(el.dataset.action) && !isOwner()) { e.preventDefault(); return; }
  if (!el) return;
  const fn = ACTIONS[el.dataset.action];
  if (fn) { e.preventDefault(); fn(el, e); }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSheet();
  if ((e.key === "Enter" || e.key === " ") && e.target.matches?.('[data-action="reveal"]')) { e.preventDefault(); ACTIONS.reveal(e.target); }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "spoilerToggle") {
    ui.spoiler = e.target.checked;
    setPref("mn.spoiler", ui.spoiler ? "on" : "off");
    ui.revealed.clear();
    render({ keepScroll: true });
    toast(ui.spoiler ? "Anti-spoiler attivo" : "Anti-spoiler disattivato");
  }
});
$("sheetBackdrop").addEventListener("click", closeSheet);
$("importFile").addEventListener("change", (e) => importBackup(e.target.files[0]));
window.addEventListener("hashchange", () => sessionStorage.setItem("mn.nav", "1"));

function filterWorkChecks() {
  const q = normalize(val("cWorkFilter"));
  const only = $("cOnlyChecked")?.checked;
  document.querySelectorAll(".work-check").forEach((r) => {
    r.hidden = (q && !r.dataset.label.includes(q)) || (only && !r.querySelector(".c-work").checked);
  });
}
document.addEventListener("change", (e) => {
  if (e.target.id === "cOnlyChecked") filterWorkChecks();
  if (e.target.classList?.contains("c-work") && $("cWorkCount")) $("cWorkCount").textContent = `${document.querySelectorAll(".c-work:checked").length} opere selezionate`;
});
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.matches?.('input[type="search"]')) {
    const btn = t.parentElement?.querySelector(`[data-clear="${t.id}"]`);
    if (btn) btn.hidden = !t.value;
  }
  if (t.id === "topSearchInput") { ui.topIdx = -1; renderTopResults(); }
  else if (t.id === "charSearch") { ui.charQuery = t.value; $("charGrid").innerHTML = charGridHtml(); scrollMemory.delete("personaggi//"); }
  else if (t.id === "globalSearch") { ui.searchQuery = t.value; debouncedSearch(); }
  else if (t.id === "cWorkFilter") filterWorkChecks();
  else if (t.id === "cPhoto" || t.id === "cPhotos") {
    if (t.id === "cPhoto") $("cPhotoPreview").innerHTML = photoPreview([t.value.trim()]);
    else $("cPhotosPreview").innerHTML = photoPreview(t.value.split(/\s+/));
    if (cropUrl() !== $("cropImg").getAttribute("src")) crop = { ...FOCUS }; // foto nuova: si riparte dal centro
    drawCrop();
  }
  else if (t.id === "cropZoom") { crop = cleanFocus({ ...crop, zoom: t.value }); drawCrop(); }
  else if (t.id === "mapSearch") { ui.mapSearch = t.value; debouncedMap(); }
  else if (t.id === "colSearch") $("colPicks").innerHTML = collectionPicks(t.dataset.id, t.value);
  else if (t.id === "eventSearch") { ui.eventQuery = t.value; debouncedSearch(); }
  else if (t.id === "eWorkFilter" || t.id === "eCharFilter") {
    const q = normalize(t.value);
    const cls = t.id === "eWorkFilter" ? ".e-work-row" : ".e-char-row";
    document.querySelectorAll(cls).forEach((r) => { r.hidden = q && !r.dataset.label.includes(q); });
  }
});
const debouncedSearch = debounce(() => render({ keepScroll: true }), 150);
const debouncedMap = debounce(() => { $("mapCount").textContent = `${updateGraph(state, { filter: ui.mapFilter, search: ui.mapSearch, charId: ui.mapChar }, true)} titoli`; }, 200);
document.addEventListener("change", (e) => {
  if (e.target.id === "charUniverse") { ui.charUniverse = e.target.value; render({ keepScroll: true }); return; }
  const box = e.target.closest?.("input[data-col]");
  if (box) setMember(box.dataset.col, box.dataset.char, box.checked);
});
$("mapFilter").addEventListener("change", (e) => {
  ui.mapFilter = e.target.value;
  $("mapCount").textContent = `${updateGraph(state, { filter: ui.mapFilter, search: ui.mapSearch, charId: ui.mapChar }, true)} titoli`;
});
/* ---- Barra di ricerca in alto: suggerimenti mentre scrivi ---- */
function topItems() {
  const r = searchAll($("topSearchInput").value);
  if (!r) return [];
  const items = [
    ...r.works.slice(0, 4).map((w) => ({ href: `#/opera/${w.id}`, label: titleOf(w), meta: `${w.type}${yearOf(w) !== 9999 ? " · " + yearOf(w) : ""}`, kind: "Opera" })),
    ...r.collections.slice(0, 2).map((k) => ({ href: `#/raccolta/${k.id}`, label: k.name, meta: `${membersOf(k).length} personaggi`, kind: "Raccolta" })),
    ...r.characters.slice(0, 6).map((c) => ({ href: `#/personaggio/${c.id}`, label: personName(c), meta: [heroNames(c), c.universe].filter(Boolean).join(" · "), kind: "Personaggio" })),
    ...r.events.slice(0, 2).map((e) => ({ href: `#/evento/${e.id}`, label: e.name, meta: e.when || "", kind: "Evento" }))
  ];
  const total = r.works.length + r.collections.length + r.characters.length + r.events.length;
  return { items, total };
}
function renderTopResults() {
  const box = $("topResults"), input = $("topSearchInput");
  const { items = [], total = 0 } = topItems();
  if (!input.value.trim()) { box.hidden = true; input.setAttribute("aria-expanded", "false"); return; }
  box.innerHTML = (items.length ? items.map((it, i) => `
      <a class="top-result ${i === ui.topIdx ? "is-active" : ""}" href="${esc(it.href)}" role="option" data-search-pick ${i === ui.topIdx ? 'aria-selected="true"' : ""}>
        <span class="top-result-kind">${it.kind}</span>
        <span class="top-result-text"><b>${esc(it.label)}</b>${it.meta ? `<span>${esc(it.meta)}</span>` : ""}</span>
      </a>`).join("") : `<p class="top-empty">Nessun risultato</p>`)
    + (total > items.length ? `<a class="top-all" href="#/cerca" data-search-all>Vedi tutti i ${total} risultati</a>` : "");
  box.hidden = false;
  input.setAttribute("aria-expanded", "true");
}
function resetTopSearch() {
  const input = $("topSearchInput");
  input.value = ""; ui.topIdx = -1;
  $("topResults").hidden = true; input.setAttribute("aria-expanded", "false");
  document.querySelector('[data-clear="topSearchInput"]').hidden = true;
}
$("topSearch").addEventListener("submit", (e) => {
  e.preventDefault();
  const { items = [] } = topItems();
  const chosen = items[ui.topIdx] || (items.length === 1 ? items[0] : null);
  if (chosen) { resetTopSearch(); $("topSearchInput").blur(); location.hash = chosen.href; return; }
  ui.searchQuery = $("topSearchInput").value;
  resetTopSearch();
  if (parseRoute().name === "cerca") render(); else location.hash = "#/cerca";
});
$("topSearchInput").addEventListener("keydown", (e) => {
  const { items = [] } = topItems();
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    if (!items.length) return;
    e.preventDefault();
    let i = ui.topIdx + (e.key === "ArrowDown" ? 1 : -1);
    if (i >= items.length) i = -1;
    if (i < -1) i = items.length - 1;
    ui.topIdx = i;
    renderTopResults();
  } else if (e.key === "Escape") { resetTopSearch(); }
});
$("topSearchInput").addEventListener("focus", () => { if ($("topSearchInput").value.trim()) renderTopResults(); });
document.addEventListener("pointerdown", (e) => { if (!e.target.closest("#topSearch")) { $("topResults").hidden = true; $("topSearchInput").setAttribute("aria-expanded", "false"); } });
document.addEventListener("click", (e) => {
  // Svuota le barre di ricerca quando si apre un risultato.
  const clear = e.target.closest("[data-clear]");
  if (clear) {
    const input = $(clear.dataset.clear);
    if (input) { input.value = ""; input.dispatchEvent(new Event("input", { bubbles: true })); input.focus(); }
    if (clear.dataset.clear === "topSearchInput") resetTopSearch();
    return;
  }
  if (e.target.closest("[data-search-all]")) { ui.searchQuery = $("topSearchInput").value; resetTopSearch(); return; }
  if (e.target.closest("[data-search-pick]")) { resetTopSearch(); return; }
  const link = e.target.closest('a[href^="#/"]');
  if (!link) return;
  if (link.closest("#searchResults") && ui.searchQuery) ui.searchQuery = "";
  if (link.closest("#charGrid") && ui.charQuery) { ui.charQuery = ""; scrollMemory.delete("personaggi//"); }
  if (link.closest("#eventList") && ui.eventQuery) { ui.eventQuery = ""; scrollMemory.delete("eventi//"); }
});

/* =========================================================
   Login e sincronizzazione
   ========================================================= */
function setSync(online) {
  $("syncDot").classList.toggle("online", online);
  $("syncDot").title = online ? "Sincronizzato" : "Offline / in attesa del cloud";
}
function showAuth(mode, detail = "") {
  const screen = $("authScreen");
  if (!mode) { screen.hidden = true; return; }
  screen.hidden = false;
  $("authMessage").textContent = {
    loading: "Caricamento…",
    "signed-out": "Accedi con il tuo account Google per entrare in Marvel Nexus.",
    denied: `L'account ${detail} non è ancora autorizzato. Chiedi ad Antonio di aggiungere questa email alla lista degli amici, poi riprova.`,
    error: `Accesso non riuscito: ${detail}`
  }[mode] || "";
  $("loginBtn").hidden = mode === "loading" || mode === "denied";
  $("authLogoutBtn").hidden = mode !== "denied";
}

function compose() {
  // Fino alla 2.2.0 i visti e la chiave TMDB del proprietario stavano nel catalogo: finché non vengono spostati li uso da lì.
  const legacyWatched = isOwner() && catalogData.watched && typeof catalogData.watched === "object" ? catalogData.watched : {};
  const legacyKey = isOwner() ? (catalogData.settings?.tmdbKey || "") : "";
  const settings = { ...(catalogData.settings || {}) }; delete settings.tmdbKey;
  return plainState({
    ...catalogData,
    characters: Array.isArray(catalogData.characters) && catalogData.characters.length ? catalogData.characters : cloneState(INITIAL_DATA).characters,
    watched: { ...legacyWatched, ...personal.watched },
    settings: { ...settings, tmdbKey: personal.tmdbKey || legacyKey }
  });
}

// Quando ho sia il catalogo sia i dati personali: disegno, e (solo il proprietario) aggiorno lo schema
// o sposto i visti nel documento personale.
function afterLoad() {
  if (!catalogData || !personalLoaded) return;
  state = compose();
  hasData = true;
  if (isOwner() && catalogFromServer && !migrationDone) {
    const version = catalogData.schemaVersion || 1;
    let next = state;
    const notes = [];
    if (version < SCHEMA_VERSION) {
      const r = migrate(next, version); next = r.next; notes.push(...r.notes);
    }
    // Novità scritte in js/aggiunte.js e non ancora applicate (una sola volta, senza toccare le modifiche a mano).
    if (pendingAdditions(next).length) {
      const { next: n, stats, missing } = applyAdditions(next); next = n;
      if (missing.length) console.warn("Aggiunte: riferimenti non trovati", missing);
      const parts = [stats.nodes && `${stats.nodes} nuove opere`, stats.characters && `${stats.characters} nuovi personaggi`,
        stats.edges && `${stats.edges} collegamenti`, stats.events && `${stats.events} eventi`].filter(Boolean);
      notes.push(parts.length ? `Catalogo aggiornato: ${parts.join(", ")}` : "Catalogo aggiornato");
    }
    const joined = unifyDuplicates(next, version);
    if (joined.merged.length) { next = joined.next; notes.push(`${joined.merged.length} doppioni uniti`); }
    else if (version < SCHEMA_VERSION) next = joined.next;
    const uni = fixDefaultUniverse(next);
    next = uni.next;
    if (uni.fixed.length) notes.push(`Universo corretto per ${uni.fixed.length} personaggi: ${uni.fixed.slice(0, 5).map((c) => `${personName(c)} (${c.universe})`).join(", ")}${uni.fixed.length > 5 ? "…" : ""}`);
    next = withCollections(next);
    if (next !== state || catalogHasPersonal() || !isSplit()) {
      migrationDone = true;
      saveState(next, { reason: "aggiornamento del catalogo", forceBackup: true, forceCloud: version < SCHEMA_VERSION })
        .then((ok) => {
          if (ok && notes.length) toast(notes.join(" · "));
          if (ok && needsSplitFix(state)) return repairWrongMerges(); // anche se c'erano novità da applicare
        });
      return;
    }
    if (needsSplitFix(state)) { migrationDone = true; repairWrongMerges(); }
  }
  render({ keepScroll: true });
}

function subscribe() {
  lastCloudBackup = null;
  const onError = (err) => {
    console.error("Errore Firestore:", err);
    setSync(false);
    if (err.code === "permission-denied") showAuth("denied", currentUser?.email || "");
    else toast(describeError(err), "error");
  };
  unsubscribe = watchCatalog({
    onSync: setSync,
    onError,
    onMissing: () => {
      if (isOwner()) writeCatalog(catalogPayload(cloneState(INITIAL_DATA))).catch((err) => toast(describeError(err), "error"));
    },
    onData: (data, fromServer) => { catalogData = data; catalogFromServer = fromServer; afterLoad(); }
  });
  unsubUser = onSnapshot(userDocRef(currentUser.uid), (snap) => {
    if (!snap.exists() && snap.metadata.fromCache) return; // aspetto la risposta del server
    const d = snap.exists() ? snap.data() : {};
    personal = {
      watched: d.watched && typeof d.watched === "object" ? d.watched : {},
      tmdbKey: d.tmdbKey || ""
    };
    personalLoaded = true;
    afterLoad();
  }, onError);
}

onAuthStateChanged(auth, (user) => {
  currentUser = user;
  if (unsubscribe) { unsubscribe(); unsubscribe = null; }
  if (unsubUser) { unsubUser(); unsubUser = null; }
  catalogData = null; catalogFromServer = false; personal = { watched: {}, tmdbKey: "" }; personalLoaded = false;
  document.body.classList.toggle("readonly", Boolean(user) && !isOwner());
  if (!user) {
    state = plainState({}); hasData = false; migrationDone = false;
    closeSheet(); setSync(false); showAuth("signed-out"); render();
    return;
  }
  showAuth(null);
  subscribe();
});
redirectResult.then((res) => { if (res?.error) showAuth("error", res.error.message); });

/* =========================================================
   Avvio
   ========================================================= */
$("mapFilter").innerHTML = `<option value="all">Tutte le fasi e gli universi</option>` + BRANCH_GROUPS.map((g) =>
  `<optgroup label="${esc(g.label)}">${g.saga ? `<option value="saga:${g.saga}">${esc(g.label)} — tutta</option>` : ""}${g.keys.map((k) =>
    `<option value="${k}">${esc(BRANCHES[k].label)}</option>`).join("")}</optgroup>`).join("");
showAuth("loading");
render();

/* ---------------- Aggiornamenti dell'app ---------------- */
const APP_VERSION = window.APP_VERSION || "sviluppo";
if ("serviceWorker" in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    // È arrivata una nuova versione: ricarica, ma senza perdere una modifica in corso.
    if (!hadController || reloading) return;
    if (document.body.classList.contains("sheet-open")) {
      toast("Nuova versione disponibile: verrà caricata appena chiudi il pannello.");
      const wait = setInterval(() => {
        if (!document.body.classList.contains("sheet-open")) { clearInterval(wait); reloading = true; location.reload(); }
      }, 1000);
      return;
    }
    reloading = true;
    location.reload();
  });
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => {
    const check = () => reg.update().catch(() => {});
    check();
    // Controlla di nuovo ogni volta che l'app torna in primo piano (utile sul telefono).
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
    if (reg.waiting) reg.waiting.postMessage("SKIP_WAITING");
  }).catch((err) => console.warn("Service worker non registrato:", err));
}

async function forceUpdate() {
  if (!confirm("Scaricare di nuovo l'app dal server? I tuoi dati restano al sicuro sul cloud.")) return;
  try {
    const regs = await navigator.serviceWorker?.getRegistrations?.() || [];
    await Promise.all(regs.map((r) => r.unregister()));
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
  } catch (err) { console.warn(err); }
  location.replace(location.pathname + "?v=" + Date.now() + location.hash);
}
