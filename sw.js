const CACHE = 'memoires-maroc-v10-solidarite';
const SHELL = [
  './', 'index.html', 'src/styles.css', 'src/app.js','src/store.js','src/textiles.js','src/womens.js','src/audiences.js','src/boutique.js','src/boutique-core.js','src/actualites.js','src/solidarite.js','src/histoires.js','src/communaute.js','src/communaute.js','src/communaute-core.js','src/store-contact-config.js', 'src/search.js', 'src/source-types.js',
  'src/data/entries.json', 'src/data/source-type-labels.json', 'src/assets/volubilis.jpg', 'src/assets/concept.svg',
  'manifest.webmanifest', 'icons/mark.svg'
];
const NETWORK_FIRST = new Set([
  './', 'index.html', 'src/styles.css', 'src/app.js','src/store.js','src/textiles.js','src/womens.js','src/audiences.js','src/boutique.js','src/boutique-core.js','src/actualites.js','src/solidarite.js','src/histoires.js','src/communaute.js','src/communaute.js','src/communaute-core.js','src/store-contact-config.js', 'src/search.js',
  'src/data/entries.json', 'src/data/source-type-labels.json', 'manifest.webmanifest'
]);

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  const cacheFirst = () => caches.match(request).then((cached) => {
    if (cached) return cached;
    return fetch(request).then((response) => {
      if (response.ok) caches.open(CACHE).then((cache) => cache.put(request, response.clone()));
      return response;
    }).catch(() => caches.match('index.html'));
  });

  if (![...NETWORK_FIRST].some((p) => url.pathname.endsWith(p.replace('./','/')))) {
    event.respondWith(cacheFirst());
    return;
  }

  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE);
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      return await caches.match(request) || await caches.match('index.html');
    }
  })());
});
