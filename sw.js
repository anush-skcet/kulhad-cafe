// Change the version number whenever you edit any file
const CACHE = 'kulhad-v1';
const FILES = [
  './', 'index.html', 'styles.css', 'app.js', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png',
  'baloo-latin-500.woff2', 'baloo-latin-800.woff2',
  'baloo-latin-ext-500.woff2', 'baloo-latin-ext-800.woff2',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  // Only delete this app's old caches: other github.io projects share the origin
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('kulhad-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Cache first, then network
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.open(CACHE).then(async (c) =>
      (await c.match(e.request, { ignoreSearch: true })) || fetch(e.request))
  );
});
