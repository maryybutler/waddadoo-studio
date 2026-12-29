'use strict';
// Change the cache version for each new app-shell release.
const PREFIX = 'waddadoo-studio:' + self.registration.scope + ':';
const CACHE = PREFIX + 'v0.3-pwa-1';
const root = new URL('./', self.registration.scope);
const shell = new URL('index.html', root).href;
const assets = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']
  .map(path => new URL(path, root).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(assets)));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== root.origin) return;
  if (req.mode === 'navigate' && (url.pathname === root.pathname || url.pathname === new URL(shell).pathname)) {
    // Prefer fresh builds online; keep the last complete working shell for offline use.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(req);
        if (response.ok) {
          await cache.put(shell, response.clone());
          return response;
        }
        return (await cache.match(shell)) || response;
      } catch {
        return (await cache.match(shell)) || Response.error();
      }
    })());
  } else if (assets.includes(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(req)) || fetch(req);
    })());
  }
});
