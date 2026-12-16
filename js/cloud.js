/* =====================================================================
   ZHI 中 — режим «артефакт claude.ai».
   Когда платформа открыта по ссылке claude.ai, браузерное хранилище
   ненадёжно, а скачивание и микрофон закрыты. Здесь:
   · прогресс хранится в личной части базы артефакта (data/users/<id>/…),
     её видит только сам ученик — даже не владелец артефакта;
   · файлы (прогресс, сертификат) сохраняются через возможность downloads.
   Вне claude.ai этот модуль ничего не делает.
   ===================================================================== */

const Cloud = {
  on: false, ready: false, done: false, accountName: '', db: null, base: '', dl: null, last: {}, timer: null, busy: false, onLoad: null,
  inArtifact() { return !!(window.claude && typeof window.claude.use === 'function'); },
  SHARDS: 8,
  shard(w) { let h = 0; for (const c of w) h = (h * 31 + c.codePointAt(0)) >>> 0; return h % this.SHARDS; },
  /* прогресс → набор документов не больше ~100 КБ каждый */
  split(d) {
    const { srs, ...rest } = d; const parts = { main: rest };
    for (let i = 0; i < this.SHARDS; i++) parts['srs' + i] = {};
    Object.entries(srs || {}).forEach(([w, c]) => { parts['srs' + this.shard(w)][w] = c; });
    return parts;
  },
  join(parts) {
    if (!parts.main) return null;
    const d = Object.assign({}, parts.main, { srs: {} });
    for (let i = 0; i < this.SHARDS; i++) Object.assign(d.srs, parts['srs' + i] || {});
    return d;
  },
  async init() {
    if (!this.inArtifact()) return;
    this.on = true; document.documentElement.classList.add('in-artifact');
    const save = Store.save.bind(Store);
    Store.save = () => { Store.data.updated = Date.now(); save(); this.schedule(); };
    const [db, user, dl] = await Promise.all(['db', 'user', 'downloads'].map(n => claude.use(n).catch(() => null)));
    this.dl = dl;
    const id = user && await user.id().catch(() => null);
    try { const me = user && await user.me(); this.accountName = (me && me.name || '').trim(); } catch (e) {}
    if (!db || !id) { this.status = 'Прогресс хранится только в этом браузере: войдите в claude.ai, чтобы он сохранялся в аккаунте.'; this.finish(false); return; }
    this.db = db; this.base = 'data/users/' + id + '/p_';
    try {
      const names = ['main', ...Array.from({ length: this.SHARDS }, (_, i) => 'srs' + i)];
      let snaps;
      for (let attempt = 0; attempt < 4; attempt++) { // ждём подтверждённых данных, а не копии из кэша
        snaps = await Promise.all(names.map(n => db.doc(this.base + n).get()));
        if (!snaps.some(s => s.metadata && s.metadata.fromCache)) break;
        await new Promise(r => setTimeout(r, 1500));
      }
      const parts = {};
      snaps.forEach((s, k) => { if (s.exists) { const j = s.data().j; this.last[names[k]] = j; parts[names[k]] = JSON.parse(j); } });
      const remote = this.join(parts);
      const hadName = !!Store.data.profile.name;
      if (remote) Store.data = mergeProgress(Store.data, Object.assign(Store.defaults(), remote));
      try { localStorage.setItem(LS_KEY, JSON.stringify(Store.data)); } catch (e) {}
      this.ready = true;
      await this.push();
      this.finish(!hadName && !!Store.data.profile.name);
    } catch (e) { this.status = 'Не удалось загрузить прогресс из аккаунта — работаем с копией в браузере.'; this.finish(false); }
  },
  finish(newName) { if (this.done) return; this.done = true; if (this.onLoad) this.onLoad(newName); },
  schedule() { if (!this.ready) return; clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), 2000); },
  async push() {
    if (!this.ready) return;
    if (this.busy) { this.schedule(); return; }
    this.busy = true;
    try {
      const parts = this.split(Store.data);
      for (const [n, v] of Object.entries(parts)) {
        const j = JSON.stringify(v);
        if (this.last[n] === j) continue;
        if (this.last[n] === undefined && n !== 'main' && j === '{}') continue;
        await this.db.doc(this.base + n).set({ j, t: Date.now() });
        this.last[n] = j;
      }
      this.status = '';
    } catch (e) {
      this.status = e && e.code === 'quota_exceeded' ? 'Хранилище артефакта переполнено.' : 'Не удалось сохранить прогресс в аккаунт, повторю позже.';
      this.busy = false; setTimeout(() => this.schedule(), 15000); return;
    }
    this.busy = false;
  },
  /* сохранить файл: в claude.ai — через downloads, иначе обычной загрузкой */
  async saveFile(filename, data) {
    const blob = data instanceof Blob ? data : new Blob([data]);
    if (this.on) {
      if (!this.dl) { toast('Скачивание недоступно в этом окне'); return false; }
      try { await this.dl.save({ filename, data: blob }); return true; }
      catch (e) { if (e && e.code !== 'declined') toast('Не удалось сохранить файл'); return false; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; a.click();
    return true;
  },
};
