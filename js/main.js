/* ZHI 中 — запуск (подключается последним, после всех модулей) */
Store.load(); Audio.init();
window.addEventListener('hashchange', route);
if (typeof Sync !== 'undefined') Sync.init();
Cloud.onLoad = newName => { updateBadge(); if (newName || /^#\/(profile|account)?$/.test(location.hash) || location.hash === '' || document.querySelector('.welcome')) route(); };
Cloud.init(); // включает режим claude.ai синхронно, до первой отрисовки
route();
if (!Cloud.inArtifact() && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
