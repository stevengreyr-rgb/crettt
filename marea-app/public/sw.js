// Red primero, copia guardada si no hay conexión. La API nunca se guarda.
const CACHE = 'marea-2';
const FILES = ['./', 'app.css', 'js/app.js', 'js/state.js', 'js/cycle.js', 'js/catalog.js', 'js/content.js', 'js/art.js', 'js/gl.js', 'js/scenes.js', 'js/assistant.js', 'fonts/figtree.woff2', 'fonts/gabarito.woff2', 'icon-192.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && !u.search) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error()));
});
