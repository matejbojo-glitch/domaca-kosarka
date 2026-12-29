const C = "domaca-kosarka-vsebina-7e281a707ab2.bin";
const F = ["./","vsebina-7e281a707ab2.bin","manifest.webmanifest","ikona.svg","kos-180.png","kos-192.png","kos-512.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(F.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== C && (x.startsWith("domaca-kosarka-") || (x.startsWith("workbox-") && x.endsWith(self.registration.scope)))).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(C).then((c) => c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
