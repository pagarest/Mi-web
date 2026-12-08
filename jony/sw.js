const CACHE_NAME = 'advent-calendar-v1';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    '../jony-fotos-1/day_01.jpg',
    '../jony-fotos-1/day_02.jpg',
    '../jony-fotos-1/day_03.jpg',
    '../jony-fotos-1/day_04.jpg',
    '../jony-fotos-1/day_05.jpg',
    '../jony-fotos-1/day_06.jpg',
    '../jony-fotos-1/day_07.jpg',
    '../jony-fotos-1/day_08.jpg',
    '../jony-fotos-1/day_09.jpg',
    '../jony-fotos-1/day_10.jpg',
    '../jony-fotos-1/day_11.jpg',
    '../jony-fotos-1/day_12.jpg',
    '../jony-fotos-2/day_13.jpg',
    '../jony-fotos-2/day_14.jpg',
    '../jony-fotos-2/day_15.jpg',
    '../jony-fotos-2/day_16.jpg',
    '../jony-fotos-2/day_17.jpg',
    '../jony-fotos-2/day_18.jpg',
    '../jony-fotos-2/day_19.jpg',
    '../jony-fotos-2/day_20.jpg',
    '../jony-fotos-2/day_21.jpg',
    '../jony-fotos-2/day_22.jpg',
    '../jony-fotos-2/day_23.jpg',
    '../jony-fotos-2/day_24.jpg'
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
