const CACHE_NAME = 'crinadesign-pwa-v3';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/android-chrome-192x192.png',
  '/android-chrome-512x512.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  // Return early if not a GET request (e.g., POST for EmailJS)
  if (event.request.method !== 'GET') return;

  event.respondWith(
    // Always fetch first to get the latest, fallback to cache if offline
    fetch(event.request).then(response => {
      // Check if valid response
      if(!response || response.status !== 200 || response.type !== 'basic') {
        return response;
      }
      
      // Cache the fresh response
      const responseToCache = response.clone();
      caches.open(CACHE_NAME)
        .then(cache => {
          if(event.request.url.startsWith('http')) {
            cache.put(event.request, responseToCache);
          }
        });
        
      return response;
    }).catch(() => {
      // If offline, try finding it in the cache
      return caches.match(event.request).then(response => {
        if (response) {
          return response;
        }
        // If offline and request is a navigation page, fallback to index.html
        if (event.request.mode === 'navigate') {
          return caches.match('/index.html');
        }
      });
    })
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});
