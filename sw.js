/* ZHI 中 — офлайн-режим: свои файлы из кэша, шрифты и библиотеки кэшируются при первом открытии */
const CACHE = 'zhi-v19';
const CORE = ['./', './index.html', './certificate.html', './css/style.css', './js/data.js', './js/content.js', './js/core.js', './js/hsk.js', './js/notes.js', './js/lessons3.js', './img/cast.svg', './js/chars.js', './js/cloud.js', './js/exercises.js', './js/ru_zh.js', './js/app.js', './js/mock.js', './js/syn.js', './js/synpage.js', './js/examples.js', './js/ruhl.js', './js/hl_zh.js', './js/use.js', './js/plan.js', './js/words.js', './js/sync.js', './js/teacher.js', './js/main.js', './vendor/hanzi-writer.min.js', './vendor/html2pdf.bundle.min.js', './manifest.webmanifest', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.pathname.includes('/api/')) return; // API — всегда в сеть, без кэша
  const own = url.origin === location.origin;
  // свои файлы: сначала сеть (чтобы обновления приходили сразу), без сети — кэш
  // CDN (шрифты, прописи): сначала кэш
  e.respondWith(own
    ? fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))
    : caches.match(e.request).then(m => m || fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })));
});
