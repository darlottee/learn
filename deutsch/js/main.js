/* KLAR — запуск (подключается последним) */
Store.load(); buildForms(); Audio.init();
window.addEventListener('hashchange', route);
Cloud.onLoad = newName => { updateBadge(); if (newName || location.hash === '' || /^#\/(profile)?$/.test(location.hash) || document.querySelector('.welcome-box')) route(); };
Cloud.init();
route();
if (!Cloud.inArtifact() && 'serviceWorker' in navigator && location.protocol.startsWith('http')) {
  const had = !!navigator.serviceWorker.controller; // новая версия → перезагрузить один раз, чтобы сразу показать её
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !sessionStorage.getItem('klar-upd')) { sessionStorage.setItem('klar-upd', '1'); location.reload(); } });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {});
}
