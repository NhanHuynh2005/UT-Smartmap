/* UT SmartMap offline support.
   Pages: network first, so anyone online always gets the newest upload; the saved copy is used only when there is no connection.
   Icons and the manifest: saved copy first.
   Only this site's own files are saved. Fonts and satellite tiles from other sites are never stored. */
const VERSION = "21cdd4c26a52";            // change this whenever index.html changes, so old saved copies are cleared
const CACHE = "ut-smartmap-" + VERSION;
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-32.png", "./icon-192.png",
              "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("ut-smartmap-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;           // other sites: let the browser handle them

  if (req.mode === "navigate") {                             // the page itself: network first
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put("./index.html", copy)); }
          return res;
        })
        .catch(() => caches.match("./index.html").then((r) => r || caches.match("./")))
    );
    return;
  }

  event.respondWith(                                         // icons, manifest: saved copy first
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});
