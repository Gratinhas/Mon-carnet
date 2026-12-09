/* Mon espace — copie hors connexion, build 293 (fabriqué par outils/telephone-publier.js) */
const V = 'monespace-293', CORE = ['./', 'index.html', 'app-293.js', 'manifest.json', 'icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {}))))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('monespace-') && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== self.location.origin) return;
  e.respondWith(fetch(r).then((res) => {
    if (res && res.ok && (r.mode === 'navigate' || /.(js|json|png|gz|html|css)$/.test(u.pathname) || u.pathname.endsWith('/'))) { const c = res.clone(); caches.open(V).then((x) => x.put(r, c)); }
    return res;
  }).catch(() => caches.match(r).then((m) => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
self.addEventListener('notificationclick', (e) => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => (cs.length ? cs[0].focus() : self.clients.openWindow('./')))); });
