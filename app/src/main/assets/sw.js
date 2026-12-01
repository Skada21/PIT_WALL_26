const CACHE_NAME = 'pitwall-v20';
const SHELL_ASSETS = [
  './',
  'index.html',
  'style.css',
  'f1_history_sfx.js',
  'app.js',
  'RED BULL RACING.png',
  'FERRARI.png',
  'MCLAREN.png',
  'MERCEDES.png',
  'ASTON MARTIN.png',
  'ALPINE.png',
  'WILLIAMS.png',
  'RB FORMULA 1 TEAM.png',
  'AUDI.png',
  'HAAS.png',
  'CADILLAC.png',
  'RED BULL ARRIBA.png',
  'FERRARI ARRIBA.png',
  'MCLAREN ARRIBA.png',
  'MERCEDES ARRIBA.png',
  'ASTON MARTIN ARRIBA.png',
  'ALPINE ARRIBA.png',
  'WILLIAMS ARRIBA.png',
  'RB FORMULA 1 TEAM ARRIBA.png',
  'AUDI ARRIBA.png',
  'HAAS ARRIBA.png',
  'CADILLAC ARRIBA.png',
  encodeURI('audio/Golden Era (1970s F1 Theme).mp3'),
  encodeURI('audio/Telemetry (F1 Broadcast Theme).mp3'),
  encodeURI('audio/Checkered Flag (Symphonic Rock).mp3'),
  encodeURI('audio/Grand Prix Suite (Symphonic Rock).mp3'),
  encodeURI('audio/Sector 3 (Night Grand Prix).mp3'),
  encodeURI('audio/Redline Apex (Symphonic Heavy Rock).mp3'),
  encodeURI('audio/Heavy Sector (Atmospheric Rock).mp3')
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(SHELL_ASSETS.map((url) => cache.add(url)))
    )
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
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
