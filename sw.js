const CACHE = "bloom-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./data.js",
  "./manifest.json"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(
    caches.match(req).then(cached => {
      const fetchPromise = fetch(req).then(net => {
        if (net && net.status === 200 && net.type === "basic") {
          const copy = net.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return net;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
