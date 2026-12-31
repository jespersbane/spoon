// Opens instantly from the saved copy, then fetches the latest in the background.
// After you upload a new version, it shows up the second time the app is opened.
const CACHE = 'kitchen-stock-v5';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(new Request(f, { cache: 'reload' })).catch(err => { if (f === './') throw err; })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kitchen-stock-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope) || url.searchParams.has('check')) return;
  const key = e.request.mode === 'navigate' ? self.registration.scope : e.request;
  const fresh = caches.open(CACHE).then(async c => {
    const r = await fetch(url.href, { cache: 'no-cache' });
    if (r.ok) await c.put(key, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit || fresh));
});
