// Marvel Nexus — ricerca automatica di locandine e foto tramite TMDB (The Movie Database).
// Serve una chiave gratuita: https://www.themoviedb.org/settings/api (va bene sia la "API Key" sia il "Read Access Token").
// Questo prodotto usa l'API di TMDB ma non è approvato né certificato da TMDB.

const API = "https://api.themoviedb.org/3";
const IMG_POSTER = "https://image.tmdb.org/t/p/w500";
const IMG_PROFILE = "https://image.tmdb.org/t/p/w342";

async function call(key, path, params = {}) {
  const url = new URL(API + path);
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, v);
  const headers = { accept: "application/json" };
  // Il "Read Access Token" è lungo (JWT); la "API Key" classica è di 32 caratteri.
  if (key.length > 60) headers.Authorization = `Bearer ${key}`;
  else url.searchParams.set("api_key", key);
  const res = await fetch(url, { headers });
  if (res.status === 401) throw new Error("Chiave TMDB non valida");
  if (res.status === 429) { await new Promise((r) => setTimeout(r, 1500)); return call(key, path, params); }
  if (!res.ok) throw new Error(`TMDB ha risposto ${res.status}`);
  return res.json();
}

/** "Loki S1–S2 (2021–2023)" -> "Loki" ; "Thunderbolts* (2025)" -> "Thunderbolts" */
export function cleanTitle(label) {
  return String(label || "")
    .replace(/\s*\(\d{4}[^)]*\)\s*$/, "")
    .replace(/\s+S\d+(\s*[–-]\s*S?\d+)?$/i, "")
    .replace(/\*/g, "")
    .trim();
}

export async function findPoster(key, work) {
  const query = cleanTitle(work.label);
  const year = (/\((\d{4})/.exec(work.label || "") || [])[1];
  const kinds = /Serie|Animazione/i.test(work.type || "") ? ["tv", "movie"] : ["movie", "tv"];
  for (const kind of kinds) {
    for (const withYear of year ? [true, false] : [false]) {
      const params = { query, language: "it-IT", include_adult: "false" };
      if (withYear) params[kind === "movie" ? "year" : "first_air_date_year"] = year;
      const data = await call(key, `/search/${kind}`, params);
      const hit = (data.results || []).find((r) => r.poster_path);
      if (hit) return { url: IMG_POSTER + hit.poster_path, tmdbId: `${kind}/${hit.id}` };
    }
  }
  return null;
}

/** Nome dell'interprete principale, se è un attore in carne e ossa. */
export function actorName(actor) {
  const a = String(actor || "");
  if (!a || /voce|cane|motion capture/i.test(a)) return "";
  return a.split(/\s*[\/(]\s*/)[0].trim();
}

export async function findPhoto(key, char) {
  const name = actorName(char.actor);
  if (!name) return null;
  const data = await call(key, "/search/person", { query: name, language: "it-IT", include_adult: "false" });
  const results = data.results || [];
  const hit = results.find((r) => r.profile_path && r.known_for_department === "Acting") || results.find((r) => r.profile_path);
  return hit ? { url: IMG_PROFILE + hit.profile_path, tmdbId: `person/${hit.id}` } : null;
}

/** Più foto dello stesso interprete (ritratti dal profilo TMDB), la principale per prima. */
export async function findPhotos(key, char, max = 8) {
  const first = await findPhoto(key, char);
  if (!first) return [];
  const id = first.tmdbId.split("/")[1];
  const data = await call(key, `/person/${id}/images`);
  const urls = (data.profiles || []).sort((a, b) => (b.vote_count || 0) - (a.vote_count || 0)).map((p) => IMG_PROFILE + p.file_path);
  return [...new Set([first.url, ...urls])].slice(0, max);
}
