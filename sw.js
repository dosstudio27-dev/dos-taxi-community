// Cache only the public static application, never ride data or other sites.
const CACHE = 'dos-taxi-community-2.0.0';
const ASSETS = ['./classic.html','./fleet.mjs','./shift.mjs','./shift.css','./','./index.html','./style.css','./app.mjs','./core.mjs','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const allowed = new Set(ASSETS.map(path => new URL(path,self.registration.scope).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('dos-taxi-community-') && key !== CACHE).map(key => caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if(event.request.method !== 'GET' || !allowed.has(event.request.url)) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const cached=await cache.match(event.request);
    if(cached) return cached;
    return fetch(event.request);
  }));
});

