<p align="center">
  <img src="public/icon.svg" width="88" alt="Marvel Nexus logo">
</p>

<h1 align="center">Marvel Nexus</h1>

<p align="center">
  A personal web app and installable PWA to keep track of the Marvel universe:<br>
  every film and series, who appears where, the key events of the story, and what I have already watched.
</p>

<p align="center">
  <a href="https://marvel-map-1e137.web.app">Live app</a> ·
  <a href="#features">Features</a> ·
  <a href="#tech-stack">Tech stack</a> ·
  <a href="#how-it-works">How it works</a>
</p>

<p align="center">
  <img src="docs/screenshots/mobile-works.png" width="250" alt="Works in story order">
  &nbsp;
  <img src="docs/screenshots/mobile-character.png" width="250" alt="Character ID card">
  &nbsp;
  <img src="docs/screenshots/mobile-event.png" width="250" alt="Key event page">
</p>

> The interface is in Italian. Access is private: you sign in with Google and only invited accounts can open the catalogue.

## Why

The Marvel Cinematic Universe now spans 90+ films and series across two sagas and six phases, plus Sony's Spider-Verse,
the X-Men films, the Netflix Defenders and animation. I wanted a single place, on my phone, to remember who is who,
how titles connect, in which order the story actually happens and what I still have to watch, without spoilers.

## Features

- **Catalogue of 97 works** grouped into the Infinity and Multiverse sagas (phases 1–6) and the other universes
  (Spider-Verse, X-Men, Defenders, S.H.I.E.L.D., animation), with plots and connections between titles.
- **Release order or story order**: switch between the order the titles came out and the order the events happen,
  with the in-universe year. "Up next" follows the chosen order.
- **500+ character ID cards**: real name, status, actor, affiliations, powers, equipment, story by phase,
  relationships, a photo gallery and every appearance with its role. Variants of the same character from other
  universes (Earth-616, Earth-96283, Earth-1610…) live in a single card, one tab per universe.
- **Key events** (the Battle of New York, the Snap, the Blip, the Incursions…) with what happens, consequences,
  works and characters involved.
- **Interactive map** of how titles connect, filterable by phase and focusable on a single character:
  tap a title to highlight its connections and see why they are linked.
- **Watched tracking** with progress, per account.
- **Anti-spoiler mode**: plots, statuses and events from works you haven't seen stay blurred until you tap them.
- **Automatic posters and actor photos** from TMDB, filling only empty fields — anything set by hand is never replaced.
- **Read-only sharing with friends**: invited Google accounts see the catalogue and keep their own watched list;
  only the owner can edit.
- **Installable PWA** that works offline and updates itself when a new version is published.

<p align="center">
  <img src="docs/screenshots/desktop-character.png" width="49%" alt="Character page on desktop">
  <img src="docs/screenshots/desktop-character-map.png" width="49%" alt="Map focused on a character">
</p>

## Tech stack

- **Vanilla JavaScript** (ES modules), HTML and CSS — no framework and no build step.
- **Firebase**: Authentication (Google sign-in), Cloud Firestore with offline persistence, Hosting.
- **Firestore Security Rules** for owner / invited-friend / per-user access.
- Catalogue split across several documents and written atomically, with automatic compressed online backups.
- **vis-network** for the connections map.
- **Service worker** with a network-first strategy and versioned caches for automatic updates.
- **TMDB API** for posters and photos.

## How it works

```
public/
  index.html, css/style.css      single-page app shell and styles
  js/app.js                      state, sync, views (works, characters, events, map, search), editors
  js/data.js                     constants, schema migrations, non-destructive catalogue additions
  js/catalog.js, profiles.js,
  js/timeline.js                 seed catalogue: works, connections, character profiles, story order, events
  js/aggiunte.js                 new releases are added here and applied once, without touching manual edits
  js/firebase.js, graph.js, tmdb.js
  sw.js, version.js, manifest.json
firestore.rules                  security rules
tools/verifica-dati.mjs          data integrity checks (node tools/verifica-dati.mjs)
```

- **Data model**: one shared catalogue document (works, connections, characters, events) that only the owner can write,
  one document per user for personal data (watched titles), and an access list of invited accounts.
- **Safe evolution of the data**: every change to the stored data is a versioned, non-destructive migration — it only
  adds what is missing and fills empty fields, so edits made in the app are never lost.
- **Versioning**: semantic versioning in `public/version.js` (also the service-worker cache name) and a
  [changelog](CHANGELOG.md).
- **AI-friendly**: [`AGENTS.md`](AGENTS.md) documents the architecture, the rules and the step-by-step recipe to add a
  new film or series, so any coding assistant can work on the project safely.

## Running your own copy

1. Create a Firebase project with Google sign-in, Firestore and Hosting enabled.
2. Put your web config in `public/js/firebase.js` and your user UID in `OWNER_UID` there and in `firestore.rules`.
3. Serve `public/` locally (`npx firebase-tools serve`), or publish with `npx firebase-tools deploy`.

## Disclaimer

Personal, non-commercial fan project. Not affiliated with, endorsed or sponsored by Marvel, Disney or Sony.
All names of characters and titles belong to their respective owners; the descriptions are written for this project.
This product uses the TMDB API but is not endorsed or certified by TMDB.
