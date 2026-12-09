// Service worker mínimo: hace la app instalable y muestra la última copia guardada si no hay conexión.
// Siempre intenta primero la red, para que los cambios publicados lleguen de inmediato.
const CACHE = "custodia-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r).then((res) => {
      const copia = res.clone();
      caches.open(CACHE).then((c) => c.put(r, copia));
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }))
  );
});
