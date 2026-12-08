const CACHE_NAME = 'advent-calendar-v1';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    '/jony-fotos/day_01.jpg',
    '/jony-fotos/day_02.jpg',
    '/jony-fotos/day_03.jpg',
    '/jony-fotos/day_04.jpg',
    '/jony-fotos/day_05.jpg',
    '/jony-fotos/day_06.jpg',
    '/jony-fotos/day_07.jpg',
    '/jony-fotos/day_08.jpg',
    '/jony-fotos/day_09.jpg',
    '/jony-fotos/day_10.jpg',
    '/jony-fotos/day_11.jpg',
    '/jony-fotos/day_12.jpg',
    '/jony-fotos/day_13.jpg',
    '/jony-fotos/day_14.jpg',
    '/jony-fotos/day_15.jpg',
    '/jony-fotos/day_16.jpg',
    '/jony-fotos/day_17.jpg',
    '/jony-fotos/day_18.jpg',
    '/jony-fotos/day_19.jpg',
    '/jony-fotos/day_20.jpg',
    '/jony-fotos/day_21.jpg',
    '/jony-fotos/day_22.jpg',
    '/jony-fotos/day_23.jpg',
    '/jony-fotos/day_24.jpg'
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
