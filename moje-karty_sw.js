const CACHE_NAME = 'moje-karty-offline-v10';

const LOCAL_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon.svg',
  './logos/lidl-logo.png',
  './logos/kaufland-logo.png',
  './logos/penny-logo.jpg',
  './logos/albert.svg',
  './logos/tesco-logo.png',
  './logos/dm-logo.png',
  './logos/benu-logo.png',
  './logos/drmax-logo.png',
  './logos/tescoma.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of LOCAL_ASSETS) {
        try {
          await cache.add(url);
        } catch (err) {
          // Necháme běžet dál i když některý soubor zatím chybí
        }
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  // Externí obrázky z Wikimedia Commons necháme projít přímo přes síť s fallbackem na lokální logo
  if (url.origin !== self.location.origin && url.hostname.includes('wikimedia.org')) {
    event.respondWith(
      fetch(event.request).catch(() => new Response('', { status: 504 }))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && url.origin === self.location.origin) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkResponse;
        })
        .catch(() => {
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('', { status: 504 });
        });
    })
  );
});
