/* =====================================================================
   ZHI 中 — аккаунты и синхронизация прогресса между устройствами.
   Работает, когда платформа запущена через server/server.js.
   На статическом хостинге (GitHub Pages, файл с диска) — тихо отключается,
   прогресс остаётся в браузере, а перенос делается файлом.
   ===================================================================== */

/* Краткая сводка для преподавателя (считается на устройстве ученика) */
function progressSummary(d) {
  const skills = {}; Object.keys({ ...SKILLS, ...EXTRA_SKILLS }).forEach(k => skills[k] = { c: 0, t: 0 });
  Object.values(d.stats || {}).forEach(sk => Object.entries(sk).forEach(([k, v]) => { if (skills[k]) { skills[k].c += v.c; skills[k].t += v.t; } }));
  let weak = null; Object.keys(SKILLS).forEach(k => { if (skills[k].t >= 3) { const p = skills[k].c / skills[k].t; if (!weak || p < weak.p) weak = { k, p }; } });
  const order = lessonOrder(); const L = d.lessons || {};
  const done = order.filter(id => L[id] && L[id].done);
  const next = order.find(id => !(L[id] && L[id].done));
  const tests = order.filter(id => L[id] && L[id].test != null).map(id => L[id].test);
  const srs = d.srs || {}; const now = Date.now();
  const words = {}; LEVELS.forEach(l => words[l.id] = HSK[l.id].filter(w => srs[w]).length);
  const days = d.days || {}; const dayKeys = Object.keys(days).sort();
  let active7 = 0; for (let i = 0; i < 7; i++) if (days[new Date(now - i * DAY).toISOString().slice(0, 10)]) active7++;
  const answers = Object.values(days).reduce((x, y) => x + y, 0);
  return {
    name: d.profile && d.profile.name, startLevel: d.profile && d.profile.startLevel || 1,
    lessonsDone: done.length, lessonsTotal: order.length, next: next || null, testAvg: tests.length ? Math.round(tests.reduce((x, y) => x + y, 0) / tests.length) : null,
    exams: Object.fromEntries(Object.entries(d.exams || {}).map(([lv, e]) => [lv, e.score])),
    skills: Object.fromEntries(Object.entries(skills).map(([k, v]) => [k, { p: v.t ? Math.round(v.c / v.t * 100) : null, t: v.t }])),
    weakest: weak ? weak.k : null,
    deck: Object.keys(srs).length, learned: Object.values(srs).filter(c => c.iv >= 21).length, due: Object.values(srs).filter(c => c.due <= now).length,
    words, mistakes: (d.mistakes || []).length,
    grammarTop: Object.entries(d.grammarErr || {}).sort((x, y) => y[1] - x[1]).slice(0, 5).map(([g, n]) => [g, n]),
    lastDay: dayKeys[dayKeys.length - 1] || null, active7, answers,
  };
}

const Sync = {
  available: false, user: null, token: null, rev: 0, timer: null, busy: false, lastSync: 0, status: '',
  url(p) { return new URL('api/' + p, location.href.split('#')[0]).href; },
  async call(p, method = 'GET', body) {
    const r = await fetch(this.url(p), { method, headers: { 'Content-Type': 'application/json', ...(this.token ? { Authorization: 'Bearer ' + this.token } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json().catch(() => ({}));
    if (r.status === 401 && this.token && p !== 'login') { this.forget(); }
    if (!r.ok) throw Object.assign(new Error(j.error || 'Ошибка сети'), { status: r.status, body: j });
    return j;
  },
  async init() {
    // перехватываем сохранение: каждое изменение прогресса уходит на сервер (с задержкой)
    const save = Store.save.bind(Store);
    Store.save = () => { Store.data.updated = Date.now(); save(); if (this.user) this.schedule(); };
    if (!location.protocol.startsWith('http') || (typeof Cloud !== 'undefined' && Cloud.inArtifact())) return;
    // на чисто статических хостингах сервера заведомо нет — не делаем лишний запрос
    if (/(\.github\.io|\.netlify\.app|\.pages\.dev|\.vercel\.app)$/.test(location.hostname)) return;
    try {
      const ctl = new AbortController(); setTimeout(() => ctl.abort(), 4000);
      const r = await fetch(this.url('health'), { signal: ctl.signal });
      const j = await r.json(); this.available = !!(j && j.app === 'zhi');
    } catch (e) { this.available = false; }
    if (!this.available) return;
    this.token = localStorage.getItem('zhi-token');
    if (this.token) {
      try { this.user = (await this.call('me')).user; await this.pull(); }
      catch (e) { if (e.status !== 401) this.status = 'Нет связи с сервером — прогресс сохранится в браузере и отправится позже'; }
    }
    this.refreshUi();
  },
  refreshUi() { const h = location.hash; if (/^#\/(account|teacher|profile)/.test(h)) route(); },
  forget() { this.token = null; this.user = null; this.rev = 0; localStorage.removeItem('zhi-token'); },
  async auth(kind, body) {
    const j = await this.call(kind, 'POST', body);
    this.token = j.token; this.user = j.user; localStorage.setItem('zhi-token', j.token);
    await this.pull();
    if (!Store.data.profile.name) { Store.data.profile.name = j.user.name; Store.data.profile.nameEn = translit(j.user.name); }
    Store.save();
  },
  async logout() { try { await this.call('logout', 'POST'); } catch (e) {} this.forget(); },
  async pull() {
    const j = await this.call('progress'); this.rev = j.rev || 0;
    if (j.data) { Store.data = mergeProgress(Store.data, j.data); localStorage.setItem(LS_KEY, JSON.stringify(Store.data)); }
    await this.push();
  },
  schedule() { clearTimeout(this.timer); this.timer = setTimeout(() => this.push().catch(() => {}), 2500); },
  async push(retry = true) {
    if (!this.user || this.busy) { if (this.user) this.schedule(); return; }
    this.busy = true;
    try {
      const j = await this.call('progress', 'PUT', { data: Store.data, baseRev: this.rev, summary: progressSummary(Store.data) });
      this.rev = j.rev; this.lastSync = Date.now(); this.status = '';
    } catch (e) {
      if (e.status === 409 && retry) { // прогресс изменился на другом устройстве — объединяем
        if (e.body.data) Store.data = mergeProgress(Store.data, e.body.data);
        localStorage.setItem(LS_KEY, JSON.stringify(Store.data)); this.rev = e.body.rev || 0; this.busy = false;
        return this.push(false);
      }
      this.status = 'Не удалось синхронизировать: ' + e.message;
    } finally { this.busy = false; }
  },
};

/* ---------------- страница «Аккаунт» ---------------- */
Object.assign(PAGES, {
  account() {
    if (!Sync.available) return `<section class="page-head"><span class="eyebrow">Аккаунт</span><h1>Синхронизация</h1>
      <p class="lead">Эта копия платформы открыта без сервера (например, с GitHub Pages или с диска), поэтому прогресс хранится только в этом браузере.</p></section>
      <section class="form"><ul class="dots">
        <li>Перенос на другое устройство: Профиль → «Скачать прогресс», затем на новом устройстве «Загрузить прогресс».</li>
        <li>Преподавателю: ученики присылают файл прогресса, а «Кабинет преподавателя» показывает по нему полную сводку — сервер не нужен.</li>
        <li>Аккаунты, автоматическая синхронизация и классы включаются, если запустить платформу командой <code>node server/server.js</code> (см. README).</li></ul>
        <div class="row"><a class="btn pill" href="#/profile">В профиль ${arrow}</a><a class="btn pill ghost" href="#/teacher">Кабинет преподавателя ${arrow}</a></div></section>`;
    const u = Sync.user;
    if (!u) return `<section class="page-head"><span class="eyebrow">Аккаунт</span><h1>Вход</h1>
      <p class="lead">С аккаунтом прогресс сохраняется на сервере и одинаков на телефоне и компьютере, а преподаватель видит ваши результаты.</p></section>
      <section class="auth-grid">
        <form class="form" id="fLogin"><h4 class="label">Уже есть аккаунт</h4>
          <label>Логин или e-mail<input class="field" name="login" autocomplete="username" required></label>
          <label>Пароль<input class="field" type="password" name="password" autocomplete="current-password" required></label>
          <button class="btn pill">Войти ${arrow}</button></form>
        <form class="form" id="fReg"><h4 class="label">Новый аккаунт</h4>
          <label>Имя и фамилия<input class="field" name="name" value="${esc(Store.data.profile.name || '')}" autocomplete="name" required></label>
          <label>Логин или e-mail<input class="field" name="login" autocomplete="username" required></label>
          <label>Пароль (не короче 8 символов)<input class="field" type="password" name="password" autocomplete="new-password" minlength="8" required></label>
          <div class="row"><label class="inline"><input type="radio" name="role" value="student" checked> Я ученик</label><label class="inline"><input type="radio" name="role" value="teacher"> Я преподаватель</label></div>
          <button class="btn pill">Создать аккаунт ${arrow}</button>
          <p class="small muted">Прогресс, уже накопленный в этом браузере, перенесётся в аккаунт.</p></form>
      </section>`;
    return `<section class="page-head"><span class="eyebrow">Аккаунт · ${u.role === 'teacher' ? 'преподаватель' : 'ученик'}</span><h1>${esc(u.name)}</h1>
      <p class="lead">Логин: ${esc(u.login)}. ${Sync.status ? esc(Sync.status) : `Прогресс синхронизируется автоматически${Sync.lastSync ? ` · последний раз ${new Date(Sync.lastSync).toLocaleTimeString('ru-RU')}` : ''}.`}</p></section>
      <section class="form">
        ${u.role === 'teacher' ? `<a class="btn pill" href="#/teacher">Кабинет преподавателя ${arrow}</a>` : `
        <h4 class="label">Мой класс</h4>
        ${(u.classes || []).length ? `<div class="glist">${u.classes.map(c => `<div class="gitem"><b>${esc(c.name)}</b><span>код ${c.code}</span><button class="btn sm ghost" data-leave="${c.code}">Выйти из класса</button></div>`).join('')}</div>` : '<p class="muted small">Попросите у преподавателя код класса — тогда он будет видеть ваши результаты.</p>'}
        <div class="row"><input class="field" id="jCode" placeholder="Код класса, например K7Q2MZ" maxlength="12"><button class="btn pill ghost" id="jBtn">Вступить</button></div>`}
        <div class="row"><button class="btn pill ghost" id="syncNow">Синхронизировать сейчас</button><button class="btn pill ghost danger" id="logout">Выйти из аккаунта</button></div>
      </section>`;
  },
});

Object.assign(AFTER, {
  account() {
    const form = (id, kind) => { const f = $(id); if (!f) return; f.onsubmit = async e => {
      e.preventDefault(); const fd = Object.fromEntries(new FormData(f).entries());
      try { await Sync.auth(kind, fd); toast(kind === 'login' ? 'Вы вошли' : 'Аккаунт создан'); location.hash = Sync.user.role === 'teacher' ? '#/teacher' : '#/'; route(); }
      catch (err) { toast(err.message); }
    }; };
    form('#fLogin', 'login'); form('#fReg', 'register');
    const on = (id, fn) => { const b = $(id); if (b) b.onclick = fn; };
    on('#logout', async () => { await Sync.logout(); toast('Вы вышли из аккаунта'); route(); });
    on('#syncNow', async () => { await Sync.pull().catch(e => toast(e.message)); toast(Sync.status || 'Синхронизировано'); route(); });
    on('#jBtn', async () => { try { Sync.user = (await Sync.call('join', 'POST', { code: $('#jCode').value })).user; toast('Вы в классе'); route(); } catch (e) { toast(e.message); } });
    $$('[data-leave]').forEach(b => b.onclick = async () => { if (!(await ask('Выйти из класса?'))) return; Sync.user = (await Sync.call('join/' + b.dataset.leave, 'DELETE')).user; route(); });
  },
});
