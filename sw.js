// Balahop service worker: uygulamayı çevrimdışı da açar.
// Dosyalarda değişiklik yaptığında VERSION'ı bir artır.
const VERSION = 'balahop-v22';
const SHELL = [
  '/', '/index.html', '/css/style.css', '/manifest.webmanifest', '/icon.svg',
  '/icons/icon-192.png', '/icons/icon-512.png', '/icons/apple-touch-icon.png',
  '/js/util.js', '/js/art.js', '/js/audio.js', '/js/home.js', '/js/shell.js',
  '/js/games/dress.js', '/js/games/toothbrush.js', '/js/games/cake.js', '/js/games/hingel.js', '/js/games/kitchen.js', '/js/games/sivas.js', '/vendor/pixi.min.js', '/js/px/engine.js', '/js/px/art.js', '/js/px/hingel.js', '/js/games/balloons.js', '/js/games/colors.js', '/js/games/animals.js',
  '/js/games/train.js', '/js/games/shapes.js', '/js/games/size.js', '/js/games/shadow.js',
  '/js/stories/chars.js', '/js/stories/keloglan.js', '/js/stories/paylasim.js', '/js/stories/dis.js', '/js/stories/karanlik.js', '/js/stories/sabir.js', '/js/story.js',
  '/js/install.js', '/js/main.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(async c => {
    await c.addAll(SHELL);
    // hazır seslendirmeleri de önbelleğe al (internetsiz oynansın)
    try {
      const r = await fetch('/audio/index.json');
      if (r.ok) {
        await c.put('/audio/index.json', r.clone());
        const { files } = await r.json();
        await c.addAll([...new Set(Object.values(files))].map(f => '/audio/' + f));
      }
    } catch (err) {}
  }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Önce önbellekten hızlıca aç, arka planda güncelle (stale-while-revalidate).
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.startsWith('/_vercel/')) return; // istatistik betiği önbelleğe alınmaz
  const ok = url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!ok) return;
  const key = req.mode === 'navigate' ? '/index.html' : req;
  e.respondWith(
    caches.open(VERSION).then(async c => {
      const hit = await c.match(key, { ignoreSearch: req.mode === 'navigate' });
      const net = fetch(req).then(r => {
        if (r && (r.ok || r.type === 'opaque')) c.put(key, r.clone());
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
