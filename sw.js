/* Bonjour! service worker (V48)
   Shell files (index.html, app.js, styles.css, data.js, calendar-data.js) are
   NETWORK-FIRST so a fresh deploy is picked up right away; they only fall back
   to the cache when offline. Images/fonts and other static assets (incl. the local
   Leaflet 1.9.4 files) are served cache-first with a background refresh. Range/media
   files (.mp3, .mp4) and cross-origin resources (Google Fonts, CDN, OSM tiles) are not intercepted. */

const CACHE = "bong-film-v48";
const SHELL_RE = /\/(index\.html|app\.js|styles\.css|data\.js|calendar-data\.js)$/;
const PRECACHE = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./calendar-data.js",
  "./app.js",
  "./manifest.json",
  "./assets/cassette-tape.png",
  "./assets/matte-bg.jpg",
  "./assets/torn-paper.png",
  "./assets/bvm-stack.png",
  "./assets/crt-bottom.jpg",
  "./assets/card-2026.png",
  "./assets/card-2027.png",
  "./assets/opening-poster.jpg",
  "./assets/profile-ha.jpg",
  "./assets/profile-ha-end.jpg",
  "./assets/icons/icon-192.png?v=31",
  "./assets/icons/icon-512.png?v=31",
  "./assets/icons/apple-touch-icon.png?v=31",
  "./assets/movies/obsession.jpg",
  "./assets/movies/how.jpg",
  "./assets/movies/lookback.jpg",
  "./assets/movies/lalaland.jpg",
  "./assets/movies/friend-still.jpg",
  "./assets/movies/tomorrow.jpg",
  "./assets/movies/newkids.jpg",
  "./assets/holdem2027/card-back-us-vintage-clean.png",
  "./assets/holdem2027/card-front-us-vintage.png",
  "./assets/holdem2027/cutouts/bong-10.png",
  "./assets/holdem2027/cutouts/bong-J.png",
  "./assets/holdem2027/cutouts/bong-Q.png",
  "./assets/holdem2027/cutouts/bong-K.png",
  "./assets/holdem2027/cutouts/bong-A.png",
  "./assets/holdem2027/cutouts/joo-10.png",
  "./assets/holdem2027/cutouts/joo-J.png",
  "./assets/holdem2027/cutouts/joo-Q.png",
  "./assets/holdem2027/cutouts/joo-K.png",
  "./assets/holdem2027/cutouts/joo-A.png",
  "./assets/holdem2027/cutouts/couple-10.png",
  "./assets/holdem2027/cutouts/couple-J.png",
  "./assets/holdem2027/cutouts/couple-Q.png",
  "./assets/holdem2027/cutouts/couple-K.png",
  "./assets/holdem2027/cutouts/couple-A.png",
  "./assets/voice/cover.jpg",
  "./assets/binder/binder-black.jpg",
  "./assets/binder/paper.jpg",
  "./assets/binder/cover-6434.jpg",
  "./assets/binder/stay-cats.jpg",
  "./assets/binder/stay-pc.jpg",
  "./assets/binder/stay-mirror.jpg",
  "./assets/binder/games-fourcut-one.jpg",
  "./assets/binder/table-1231.jpg",
  "./assets/leaflet/leaflet.css",
  "./assets/leaflet/leaflet.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(PRECACHE.map((url) => cache.add(new Request(url, { cache: "reload" })).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // fonts and CDN go straight to the network
  if (url.pathname.endsWith(".mp3") || url.pathname.endsWith(".mp4") || url.pathname.endsWith(".m4a")) return; // keep audio and video range requests untouched

  // ---- NETWORK-FIRST: page navigations + the app shell files (cache fallback offline)
  if (req.mode === "navigate" || SHELL_RE.test(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(req, { cache: "no-store" });
        if (fresh && fresh.ok) {
          if (req.mode === "navigate") cache.put("./index.html", fresh.clone());
          else cache.put(req, fresh.clone());
        }
        return fresh;
      } catch (err) {
        if (req.mode === "navigate") {
          return (await cache.match("./index.html")) || (await cache.match("./")) || Response.error();
        }
        return (await cache.match(req, { ignoreSearch: true })) || Response.error();
      }
    })());
    return;
  }

  // ---- CACHE-FIRST with background refresh: images, fonts, calendar photos, etc.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req, { ignoreSearch: true });
    const network = fetch(req)
      .then((res) => {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      })
      .catch(() => null);

    if (cached) {
      event.waitUntil(network);
      return cached;
    }

    const fresh = await network;
    return fresh || Response.error();
  })());
});
