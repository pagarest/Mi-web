const CACHE_NAME = 'advent-calendar-v1';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './fotos/day_01.jpg',
    './fotos/day_02.jpg',
    './fotos/day_03.jpg',
    './fotos/day_04.jpg',
    './fotos/day_05.jpg',
    './fotos/day_06.jpg',
    './fotos/day_07.jpg',
    './fotos/day_08.jpg',
    './fotos/day_09.jpg',
    './fotos/day_10.jpg',
    './fotos/day_11.jpg',
    './fotos/day_12.jpg',
    './fotos/day_13.jpg',
    './fotos/day_14.jpg',
    './fotos/day_15.jpg',
    './fotos/day_16.jpg',
    './fotos/day_17.jpg',
    './fotos/day_18.jpg',
    './fotos/day_19.jpg',
    './fotos/day_20.jpg',
    './fotos/day_21.jpg',
    './fotos/day_22.jpg',
    './fotos/day_23.jpg',
    './fotos/day_24.jpg'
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
