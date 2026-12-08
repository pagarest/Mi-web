const CACHE_NAME = 'advent-calendar-v1';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    '../leito-fotos-1/day_01.jpg',
    '../leito-fotos-1/day_02.jpg',
    '../leito-fotos-1/day_03.jpg',
    '../leito-fotos-1/day_04.jpg',
    '../leito-fotos-1/day_05.jpg',
    '../leito-fotos-1/day_06.jpg',
    '../leito-fotos-1/day_07.jpg',
    '../leito-fotos-1/day_08.jpg',
    '../leito-fotos-1/day_09.jpg',
    '../leito-fotos-1/day_10.jpg',
    '../leito-fotos-1/day_11.jpg',
    '../leito-fotos-1/day_12.jpg',
    '../leito-fotos-2/day_13.jpg',
    '../leito-fotos-2/day_14.jpg',
    '../leito-fotos-2/day_15.jpg',
    '../leito-fotos-2/day_16.jpg',
    '../leito-fotos-2/day_17.jpg',
    '../leito-fotos-2/day_18.jpg',
    '../leito-fotos-2/day_19.jpg',
    '../leito-fotos-2/day_20.jpg',
    '../leito-fotos-2/day_21.jpg',
    '../leito-fotos-2/day_22.jpg',
    '../leito-fotos-2/day_23.jpg',
    '../leito-fotos-2/day_24.jpg'
];

// Instalar: cachear todo
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

// Activar: limpiar caches viejas
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
            )
        ).then(() => self.clients.claim())
    );
});

// Fetch: cache first, luego red
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(cached => cached || fetch(event.request))
    );
});
