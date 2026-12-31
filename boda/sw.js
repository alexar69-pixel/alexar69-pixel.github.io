/* Service worker limitado a /boda/. No guarda formularios ni respuestas de API. */
const CACHE = 'maqui-alex-offline-v2';
const offline = new URL('./offline.html', self.location.href).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.add(offline)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('maqui-alex-offline-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || ![scope.pathname, scope.pathname + 'index.html'].includes(url.pathname)) return;
  event.respondWith(fetch(request, {cache:'no-cache'}).catch(async () => (await caches.match(offline, {cacheName: CACHE})) || new Response('Sin conexión. Vuelve a intentarlo.', {status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})));
});
