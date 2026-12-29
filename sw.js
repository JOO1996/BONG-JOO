/* 115万キロのフィルム service worker (V11)
   App shell: network-first for page navigations, stale-while-revalidate for same-origin assets.
   Range/media files (.mp3, .mp4) and cross-origin resources (Google Fonts, CDN) are not intercepted. */

const CACHE = "bong-film-v11";
const PRECACHE = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./app.js",
  "./manifest.json",
  "./assets/cassette-tape.png",
  "./assets/matte-bg.jpg",
  "./assets/torn-paper.png",
  "./assets/card-2026.png",
  "./assets/card-2027.png",
  "./assets/opening-poster.jpg",
  "./assets/poster-calendar.jpg",
  "./assets/poster-talk.jpg",
  "./assets/poster-movies.jpg",
  "./assets/poster-letter.jpg",
  "./assets/poster-quiz.jpg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png",
  "./assets/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(PRECACHE.map((url) => cache.add(url).catch(() => null))))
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
  if (url.pathname.endsWith(".mp3") || url.pathname.endsWith(".mp4")) return; // keep audio and video range requests untouched

  if (req.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) cache.put("./index.html", fresh.clone());
        return fresh;
      } catch (err) {
        return (await cache.match("./index.html")) || (await cache.match("./")) || Response.error();
      }
    })());
    return;
  }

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
