/* KLAR — офлайн-кэш (область: /deutsch/) */
const CACHE = 'klar-v32';
const CORE = ['./', 'index.html', 'css/style.css', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'js/data/levels.js', 'js/data/grammar_a1.js', 'js/data/grammar_a2.js', 'js/data/grammar_b1.js', 'js/data/grammar_c.js', 'js/data/dict.js', 'js/data/dict_a2.js', 'js/data/dict_b1.js', 'js/data/dict_b2.js', 'js/data/dict_c1.js', 'js/data/vocab_a1.js', 'js/data/vocab_a2.js', 'js/data/vocab_b1.js', 'js/data/vocab_b2.js', 'js/data/vocab_c1.js', 'js/data/vocab_c2.js', 'js/data/lessons_a.js', 'js/data/lessons_a2.js', 'js/data/lessons_b1.js', 'js/data/lessons_b2.js', 'js/data/lessons_c1.js', 'js/data/lessons_c2.js', 'js/data/tasks_a1.js', 'js/data/tasks_a2.js', 'js/data/tasks_b1.js', 'js/data/tasks_b2.js', 'js/data/tasks_c1.js', 'js/data/tasks_c2.js', 'js/data/schreiben_tpl.js', 'js/data/reader.js', 'js/data/longtexts_c2.js', 'js/data/standards.js', 'js/data/freq_words.js', 'js/data/variants.js', 'js/data/examples_de.js',
  'js/core.js', 'js/cloud.js', 'js/exercises.js', 'js/art.js', 'js/app.js', 'js/tasks.js', 'js/plan.js', 'js/testdaf.js', 'js/variants.js', 'js/mock.js', 'js/own.js', 'js/data/tr_de.js', 'js/translit.js', 'js/main.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('klar-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
