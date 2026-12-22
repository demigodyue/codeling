// Offline support. Built files have a hash in their name, so a saved copy is always right.
// The page itself is fetched fresh when there is a connection.
const CACHE = "codeling-1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) =>
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("codeling-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())),
);
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  const save = (r) => {
    if (r.ok && r.status === 200) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy))); }
    return r;
  };
  const forever = /\/assets\//.test(url.pathname);
  e.respondWith(
    forever
      ? caches.match(e.request).then((hit) => hit || fetch(e.request).then(save))
      : fetch(e.request).then(save).catch(() => caches.match(e.request).then((hit) => hit || (e.request.mode === "navigate" ? caches.match("./") : undefined) || Response.error())),
  );
});
