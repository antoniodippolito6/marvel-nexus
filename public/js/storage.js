// Marvel Nexus — come il catalogo viene salvato su Firestore.
// Un documento Firestore può pesare al massimo 1 MB: per questo i personaggi sono divisi in PARTS documenti.
//   marvel_maps/antonio_main              opere, collegamenti, eventi, impostazioni, ordine dei personaggi, rev
//   marvel_maps/antonio_main/parts/pN     una parte dei personaggi: { rev, characters }
// A ogni salvataggio principale e parti ricevono lo stesso rev: se non coincidono si aspettano i pezzi mancanti.
//   marvel_backups/index + marvel_backups/sN   ultime copie complete del catalogo, compresse
import {
  db, doc, getDoc, onSnapshot, writeBatch, serverTimestamp, mapDocRef
} from "./firebase.js";

export const FORMAT = 2;
export const PARTS = 8;
export const BACKUP_SLOTS = 10;
const partRef = (i) => doc(db, "marvel_maps", "antonio_main", "parts", `p${i}`);
const backupRef = (id) => doc(db, "marvel_backups", id);
const plain = (x) => JSON.parse(JSON.stringify(x));

/** Parte in cui sta un personaggio: dipende solo dal suo id, quindi non cambia mai. */
export function partOf(id) {
  let h = 0;
  for (const ch of String(id)) h = (Math.imul(h, 31) + ch.codePointAt(0)) >>> 0;
  return h % PARTS;
}

let main = null;           // ultimo documento principale ricevuto
let parts = [];            // ultime parti ricevute
export const isSplit = () => main?.format === FORMAT;

/** Rimette insieme il catalogo; null se manca una parte o se una non è ancora della stessa versione. */
function assemble() {
  if (!main) return null;
  if (!isSplit()) return main; // formato vecchio: tutto in un documento
  const byId = new Map();
  for (let i = 0; i < PARTS; i++) {
    if (!parts[i] || parts[i].rev !== main.rev) return null;
    for (const c of parts[i].characters) byId.set(c.id, c);
  }
  const { rev: _r, order = [], format: _f, ...rest } = main;
  const characters = [];
  for (const id of order) if (byId.has(id)) { characters.push(byId.get(id)); byId.delete(id); }
  return { ...rest, characters: [...characters, ...byId.values()] };
}

/** Ascolta il catalogo. onData(catalogo, dalServer), onMissing() se non esiste ancora, onSync(online). */
export function watchCatalog({ onData, onMissing, onSync, onError }) {
  main = null; parts = [];
  let fromServer = false;
  const emit = () => { const data = assemble(); if (data) onData(data, fromServer); };
  const stops = [onSnapshot(mapDocRef, { includeMetadataChanges: true }, (snap) => {
    fromServer = !snap.metadata.fromCache;
    onSync(fromServer);
    if (!snap.exists()) { if (fromServer) onMissing(); return; }
    main = snap.data();
    emit();
  }, onError)];
  for (let i = 0; i < PARTS; i++) {
    stops.push(onSnapshot(partRef(i), (snap) => {
      parts[i] = snap.exists() ? snap.data() : null;
      if (isSplit()) emit();
    }, onError));
  }
  return () => stops.forEach((stop) => stop());
}

/**
 * Salva tutto in un colpo solo: o tutto o niente. Le parti si riscrivono sempre tutte, anche se non cambiate:
 * così due dispositivi che salvano insieme non possono lasciare pezzi di versioni diverse.
 */
export function writeCatalog(payload) {
  const { characters, ...rest } = payload;
  const groups = Array.from({ length: PARTS }, () => []);
  for (const c of plain(characters)) groups[partOf(c.id)].push(c);
  const rev = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
  const batch = writeBatch(db);
  groups.forEach((list, i) => batch.set(partRef(i), { rev, characters: list }));
  batch.set(mapDocRef, { ...rest, format: FORMAT, rev, order: characters.map((c) => c.id) });
  return batch.commit();
}

/* ---------------- Copie di sicurezza online ---------------- */
const toBase64 = (bytes) => { let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(s); };
const fromBase64 = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
const pipe = async (data, stream) => new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(stream)).arrayBuffer());

async function pack(data) {
  const json = JSON.stringify(data);
  if (typeof CompressionStream === "undefined") return { encoding: "json", data: json };
  return { encoding: "gzip", data: toBase64(await pipe(new TextEncoder().encode(json), new CompressionStream("gzip"))) };
}
async function unpack(d) {
  if (d.encoding === "json") return JSON.parse(d.data);
  return JSON.parse(new TextDecoder().decode(await pipe(fromBase64(d.data), new DecompressionStream("gzip"))));
}

/** Elenco delle copie, dalla più recente: [{ slot, ts, reason, characters, works }]. */
export async function listBackups() {
  const snap = await getDoc(backupRef("index"));
  const items = snap.exists() && Array.isArray(snap.data().items) ? snap.data().items : [];
  return [...items].sort((a, b) => b.ts - a.ts);
}
/** Salva una copia al posto della più vecchia. */
export async function saveBackup(data, reason) {
  const items = await listBackups();
  const used = new Set(items.map((b) => b.slot));
  const free = Array.from({ length: BACKUP_SLOTS }, (_, i) => `s${i}`).find((s) => !used.has(s));
  const slot = free || items[items.length - 1].slot;
  const packed = await pack(data);
  const info = { slot, ts: Date.now(), reason, characters: data.characters.length, works: data.nodes.length };
  const batch = writeBatch(db);
  batch.set(backupRef(slot), { ...packed, ts: info.ts, savedAt: serverTimestamp() });
  batch.set(backupRef("index"), { items: [info, ...items.filter((b) => b.slot !== slot)] });
  await batch.commit();
  return info;
}
export async function readBackup(slot) {
  const snap = await getDoc(backupRef(slot));
  if (!snap.exists()) throw new Error("copia non trovata");
  return unpack(snap.data());
}
