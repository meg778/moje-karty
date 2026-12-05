const CACHE_NAME = 'moje-karty-offline-v9';

const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "./icon.svg",
  "https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js",
  "https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js",
  "https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js",
  "./logos/lidl-logo.png",
  "./logos/kaufland-logo.png",
  "./logos/penny-logo.jpg",
  "./logos/albert.svg",
  "./logos/tesco-logo.png",
  "./logos/dm-logo.png",
  "./logos/benu-logo.png",
  "./logos/drmax-logo.png",
  "./logos/a3-sport.svg",
  "./logos/alza-cz.svg",
  "./logos/asko-nabytek.svg",
  "./logos/bageterie-boulevard.svg",
  "./logos/bambule.svg",
  "./logos/bata.svg",
  "./logos/bauhaus.svg",
  "./logos/billa.svg",
  "./logos/burger-king.svg",
  "./logos/c-a.svg",
  "./logos/ccc.svg",
  "./logos/ceske-drahy.svg",
  "./logos/cinema-city.svg",
  "./logos/cinestar.svg",
  "./logos/coop.svg",
  "./logos/costa-coffee.svg",
  "./logos/crosscafe.svg",
  "./logos/datart.svg",
  "./logos/decathlon.svg",
  "./logos/deichmann.svg",
  "./logos/douglas.svg",
  "./logos/dracik.svg",
  "./logos/eurooil.svg",
  "./logos/fokus-optik.svg",
  "./logos/globus.svg",
  "./logos/grandoptical.svg",
  "./logos/h-m.svg",
  "./logos/hecht.svg",
  "./logos/hornbach.svg",
  "./logos/humanic.svg",
  "./logos/ikea.svg",
  "./logos/intersport.svg",
  "./logos/istores.svg",
  "./logos/jysk.svg",
  "./logos/kanzelsberger.svg",
  "./logos/kfc.svg",
  "./logos/kik.svg",
  "./logos/knihy-dobrovsky.svg",
  "./logos/kosik-cz.svg",
  "./logos/lindex.svg",
  "./logos/luxor.svg",
  "./logos/makro.svg",
  "./logos/manufaktura.svg",
  "./logos/marks-spencer.svg",
  "./logos/mcdonald-s.svg",
  "./logos/megapixel.svg",
  "./logos/mol.svg",
  "./logos/mountfield.svg",
  "./logos/m\u00f6belix.svg",
  "./logos/new-yorker.svg",
  "./logos/notino.svg",
  "./logos/obi.svg",
  "./logos/omv.svg",
  "./logos/orion-domaci-potreby.svg",
  "./logos/orlen-benzina.svg",
  "./logos/orsay.svg",
  "./logos/pepco.svg",
  "./logos/pet-center.svg",
  "./logos/pilulka.svg",
  "./logos/planeo.svg",
  "./logos/pompo.svg",
  "./logos/regiojet.svg",
  "./logos/reserved.svg",
  "./logos/rohlik-cz.svg",
  "./logos/rossmann.svg",
  "./logos/sconto-nabytek.svg",
  "./logos/sephora.svg",
  "./logos/shell.svg",
  "./logos/sinsay.svg",
  "./logos/smarty-cz.svg",
  "./logos/sportisimo.svg",
  "./logos/starbucks.svg",
  "./logos/super-zoo.svg",
  "./logos/takko-fashion.svg",
  "./logos/tchibo.svg",
  "./logos/tescoma.svg",
  "./logos/teta-drogerie.svg",
  "./logos/xxxlutz.svg",
  "./logos/yves-rocher.svg",
  "./logos/zabka.svg"
];
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => {
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
    })
  );
});
