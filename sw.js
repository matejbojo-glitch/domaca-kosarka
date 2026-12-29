const C = "domaca-kosarka-vsebina-b17e4e598ded.bin";
const F = ["./","vsebina-b17e4e598ded.bin","manifest.webmanifest","ikona.svg","ikona-180.png","ikona-192.png","ikona-512.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(F.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== C && (x.startsWith("domaca-kosarka-") || (x.startsWith("workbox-") && x.endsWith(self.registration.scope)))).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(C).then((c) => c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
