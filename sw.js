// Makes the app work offline. Online it always asks for the newest files first, so an update you push
// reaches people the next time they open the app; there is no version number to bump.
const CACHE = 'dough-calculator';
const FILES = ['./', 'recipes.js', 'library.js', 'icons.js', 'texts.js', 'learn.js', 'moves.js', 'language.js', 'de.js', 'es.js', 'fr.js', 'it.js', 'store.js', 'firebase-config.js', 'account.js', 'manifest.webmanifest', 'fonts/figtree-latin-wght-normal.woff2', 'fonts/figtree-latin-ext-wght-normal.woff2', 'icons/icon.svg', 'icons/jar.svg', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  const key = e.request.mode === 'navigate' ? new URL('./', self.registration.scope).href : url.origin + url.pathname;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), old = await cache.match(key);
    const fresh = fetch(e.request.mode === 'navigate' ? key : e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) cache.put(key, r.clone()); return r });
    if (!old) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    // A slow connection should not hold up the app: after 2.5 s use the saved copy
    const slow = new Promise(ok => setTimeout(() => ok(old), 2500));
    return Promise.race([fresh.then(r => r.ok ? r : old).catch(() => old), slow]);
  })());
});
