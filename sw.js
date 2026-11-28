// Network first, saved copy when offline
const CACHE = "sofia-kids";
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.add("./index.html"))));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
