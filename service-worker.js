/* Route Ticket — offline service worker
   Bump CACHE_VERSION whenever you change index.html so phones pick up the new version. */

const CACHE_VERSION = 'route-ticket-v7';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
];

// Install: pre-cache everything the app needs to run with no signal.
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(APP_SHELL).catch(() => {
        // If the CDN is unreachable at install time, cache what we can and move on.
        return cache.addAll(APP_SHELL.filter(u => !u.startsWith('http')));
      }))
      .then(() => self.skipWaiting())
  );
});

// Activate: clear out caches from older versions.
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  // Only handle GETs.
  if (event.request.method !== 'GET') return;

  // Cache-first for everything else, with a background refresh.
  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request).then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then(c => c.put(event.request, copy));
        }
        return res;
      }).catch(() => cached);

      return cached || network;
    })
  );
});
