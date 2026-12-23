// Marvel Nexus — service worker.
// Strategia "prima la rete, poi la cache": online prendi sempre l'ultima versione,
// offline l'app si apre comunque. La versione arriva da version.js (unico punto da aggiornare).
importScripts("./version.js");
const CACHE_NAME = `marvel-nexus-${self.APP_VERSION}`;
const ASSETS = [
  "./",
  "./index.html",
  "./version.js",
  "./css/style.css",
  "./js/app.js",
  "./js/data.js",
  "./js/graph.js",
  "./js/catalog.js",
  "./js/revision_v3.js",
  "./js/revision_v5.js",
  "./js/profiles.js",
  "./js/timeline.js",
  "./js/tmdb.js",
  "./js/aggiunte.js",
  "./js/heroes.js",
  "./js/storage.js",
  "./js/duplicates.js",
  "./js/english.js",
  "./js/firebase.js",
  "./icon.svg",
  "./favicon.svg",
  "./favicon-32.png",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./manifest.json"
];

// Librerie esterne che è utile avere offline (vis-network e SDK Firebase).
const CDN_HOSTS = new Set(["unpkg.com", "www.gstatic.com", "fonts.googleapis.com", "fonts.gstatic.com"]);

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;

  // Non toccare: pagine di login Firebase (/__/), Firestore, Google Auth e ogni altro host.
  if (sameOrigin && url.pathname.startsWith("/__/")) return;
  if (!sameOrigin && !CDN_HOSTS.has(url.hostname)) return;

  event.respondWith(
    fetch(req, sameOrigin ? { cache: "no-cache" } : undefined)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return response;
      })
      .catch(() => caches.match(req).then((cached) => cached || Response.error()))
  );
});

// La pagina può chiedere di attivare subito la nuova versione.
self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});
