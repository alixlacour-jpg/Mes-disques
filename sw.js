// Réseau d'abord (mises à jour), copie locale si pas de connexion
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then(r => { if (r.ok) { const c = r.clone(); caches.open("disques").then(x => x.put(e.request, c)); } return r; })
      .catch(() => caches.match(e.request))
  );
});
