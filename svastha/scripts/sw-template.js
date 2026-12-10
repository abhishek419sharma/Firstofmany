// Svastha's service worker (written by scripts/service-worker.mjs; do not edit dist/sw.js).
// Install: saves every file of the app, so the whole course opens offline.
// Pages: from the network when online, so an update shows; the saved copy when offline.
// Files with a hash in their name never change: from the saved copy first.
// The previous version's files are kept one update longer, so a tab still open on it can load its lessons.
const VERSION = '__VERSION__';
const PRECACHE = __PRECACHE__;
const CACHE = `svastha-${VERSION}`;
// Servers add Vary headers (Origin, Accept-Encoding) that would make a saved file miss for a module script's request.
const saved = (req) => caches.match(req, { ignoreVary: true });

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(PRECACHE.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => keys.filter((k) => k.startsWith('svastha-') && k !== CACHE))
      .then(async (old) => {
        // Keep the newest older cache (the version a tab may still be running); remove the rest.
        const stamped = await Promise.all(old.map(async (k) => [k, (await (await caches.open(k)).match('./'))?.headers.get('date') ?? '']));
        stamped.sort((a, b) => Date.parse(b[1] || 0) - Date.parse(a[1] || 0));
        await Promise.all(stamped.slice(1).map(([k]) => caches.delete(k)));
      })
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(new URL('./', self.location).pathname)) return;
  if (req.mode === 'navigate') {
    // Every address of the app is the same page; the app routes from there.
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (!res.ok) return saved('./').then((hit) => hit ?? res);
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./', copy));
          return res;
        })
        .catch(() => saved('./')),
    );
    return;
  }
  if (url.pathname.includes('/assets/')) {
    event.respondWith(
      saved(req).then((hit) => hit ?? fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })),
    );
    return;
  }
  event.respondWith(fetch(req).catch(() => saved(req).then((hit) => hit ?? Response.error())));
});
