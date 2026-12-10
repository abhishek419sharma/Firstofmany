// Offline support for the standalone Mental Strength app.
// Network first (so edited lessons show up straight away), falling back to the cached copy
// when offline or when the network is slow. Bump VERSION with each release.
// tests/check-content.js fails if an app file is missing from PRECACHE.

const VERSION = '0.1.0';
const CACHE = `mental-strength-${VERSION}`;
const TIMEOUT_MS = 4000;

const PRECACHE = [
  './',
  'index.html',
  'standalone.js',
  'ms.js',
  'manifest.webmanifest',
  'vendor/lit.js',
  'src/app.js',
  'src/controller.js',
  'src/core/content.js',
  'src/core/dates.js',
  'src/core/db.js',
  'src/core/helplines.js',
  'src/core/i18n.js',
  'src/core/ids.js',
  'src/core/onboarding.js',
  'src/core/router.js',
  'src/core/scoring.js',
  'src/core/version.js',
  'src/screens/help.js',
  'src/screens/home.js',
  'src/screens/onboarding.js',
  'src/screens/results.js',
  'src/screens/settings.js',
  'src/ui/icons.js',
  'src/ui/parts.js',
  'src/ui/styles.js',
  'content/en/assessment.json',
  'content/en/helplines.json',
  'content/en/safety.json',
  'content/en/ui.json',
  'icons/icon.svg',
  'icons/favicon-32.png',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
];

const SCOPE = new URL(self.registration.scope).pathname;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE.map((p) => new Request(p, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('mental-strength-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function fromCache(request) {
  const cache = await caches.open(CACHE);
  const navigate = request.mode === 'navigate';
  return (
    (await cache.match(request, { ignoreSearch: navigate })) ||
    (navigate ? (await cache.match('index.html')) || cache.match('./') : undefined)
  );
}

async function respond(request, network) {
  const timeout = new Promise((resolve) => setTimeout(resolve, TIMEOUT_MS, null));
  const first = await Promise.race([network.catch(() => null), timeout]);
  if (first && first.ok) return first;
  const cached = await fromCache(request);
  if (cached) return cached;
  return first || network;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE)) return;
  const network = fetch(request);
  // Keep the cached copy fresh whenever the network answers, even after a timeout.
  event.waitUntil(
    network
      .then((response) => {
        if (!response.ok || response.type !== 'basic') return undefined;
        const copy = response.clone();
        return caches.open(CACHE).then((cache) => cache.put(request, copy));
      })
      .catch(() => undefined),
  );
  event.respondWith(respond(request, network));
});
