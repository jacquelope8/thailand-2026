const CACHE = 'thailand-v20';
const scope = new URL(self.registration.scope);
const shell = [
  './', './index.html', './style.css?v=20', './schedule.js?v=15', './itinerary.js?v=20', './postcards.js?v=20', './postcards.json', './feedback.js?v=20', './assets/supabase-2.95.3.js',
  './assets/carnival/thailand-route.webp', './assets/carnival/hero.webp', './assets/carnival/white-lotus-poster.webp', './assets/carnival/racha-island.webp',
  ...Array.from({length: 15}, (_, i) => './assets/carnival/dec-' + (i + 8) + '.webp'),
  ...['lion','dragon','tiger'].map(animal => './assets/carnival/mascots/' + animal + '.webp')
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(shell)));
});

self.addEventListener('activate', event => {
  event.waitUntil(Promise.all([
    self.clients.claim(),
    caches.delete('thailand-v5'),
    caches.delete('thailand-v6'),
    caches.delete('thailand-v7'),
    caches.delete('thailand-v8'),
    caches.delete('thailand-v9'),
    caches.delete('thailand-v10'),
    caches.delete('thailand-v11'),
    caches.delete('thailand-v12'),
    caches.delete('thailand-v13'),
    caches.delete('thailand-v14'),
    caches.delete('thailand-v15'),
    caches.delete('thailand-v16'),
    caches.delete('thailand-v17'),
    caches.delete('thailand-v18'),
    caches.delete('thailand-v19')
  ]));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET') return;

  const inScope = url.origin === scope.origin && url.pathname.startsWith(scope.pathname);
  const page = inScope && request.mode === 'navigate';
  const asset = inScope && shell.some(path => new URL(path, scope).pathname === url.pathname);
  if (!page && !asset && request.destination !== 'image') return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = page ? new URL('./index.html', scope).href : request;
    try {
      const response = await fetch(request, page ? {cache: 'no-cache'} : undefined);
      // Auth callbacks can contain a one-time code. Cache only the canonical page.
      if ((response.ok || response.type === 'opaque') && (!page || !url.search)) {
        await cache.put(key, response.clone()).catch(() => {});
      }
      return response;
    } catch {
      return (await cache.match(key)) || Response.error();
    }
  })());
});
