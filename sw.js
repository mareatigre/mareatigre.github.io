// Vigía de Marea · service worker MÍNIMO (02/12, v18h). Solo existe para que el celu ofrezca "Instalar app".
// NO guarda nada en caché: cada vez se pide todo a la red, así los datos (estado.js, onda.js) siempre son los últimos.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request));
});
