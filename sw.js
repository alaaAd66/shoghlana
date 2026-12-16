/* شغلانة · service worker
   بيخزن هيكل التطبيق عشان يفتح من غير نت.
   أي طلب على Supabase (دومين تاني) بيعدي زي ما هو — مفيش تخزين لبيانات المستخدمين. */
const VER = 'shoghlana-v3';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './css/dark.css',
  './js/config.js',
  './js/ui.js',
  './js/api.js',
  './js/real.js',
  './js/admin.js',
  './js/theme.js',
  './js/pwa.js','js/marketer.js','js/posts.js',
  './vendor/supabase.js',
  './assets/logo-lockup.png',
  './assets/logo-icon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './assets/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VER).then(c => Promise.allSettled(SHELL.map(u => c.add(new Request(u, { cache: 'reload' })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VER).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;      // Supabase وغيره: نت عادي
  if (url.pathname.endsWith('/sw.js')) return;

  // صفحات: نت الأول، ولو مفيش نت نرجع المخزّن
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(r => {
        const copy = r.clone();
        caches.open(VER).then(c => c.put('./index.html', copy)).catch(() => {});
        return r;
      }).catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }

  // ملفات: المخزّن الأول، وبعدين نت
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r && r.ok && r.type === 'basic') {
        const copy = r.clone();
        caches.open(VER).then(c => c.put(req, copy)).catch(() => {});
      }
      return r;
    }).catch(() => hit))
  );
});
