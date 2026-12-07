/* Online a friss jegyzet töltődik be. Internet nélkül a mentett példány nyílik meg. */
const CACHE = 'tetel67-v2';
const ASSETS = [
  './', './index.html', './4%25_tetetelFo.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png',
];

self.addEventListener('install', event => {
  const requests = ASSETS.map(asset => new Request(new URL(asset, self.registration.scope), {
    cache: 'reload',
  }));
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(requests)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('tetel67-') && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  if (request.mode === 'navigate') {
    const cacheKey = new URL(request.url);
    cacheKey.search = '';
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request, {cache: 'reload'});
        if (response.ok && response.url.startsWith(self.registration.scope)) {
          await cache.put(cacheKey.href, response.clone()).catch(() => {});
        }
        return response;
      } catch {
        return await cache.match(cacheKey.href) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return await cache.match(request, {ignoreSearch: true}) || fetch(request);
  })());
});
