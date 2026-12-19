/* =====================================================================
   ZHI 中 — ядро: хранилище, статистика навыков, SRS, звук, утилиты
   ===================================================================== */

const LS_KEY = 'hanlu-v1';
const DAY = 86400000;

const Store = {
  data: null,
  defaults() {
    return {
      profile: { name: '', nameEn: '', rate: 0.8, created: Date.now() },
      stats: {},        // stats[lessonId][skill] = {c, t}
      lessons: {},      // lessons[id] = {sections:{reading:%,...}, test:%, done:bool, ts}
      exams: {},        // exams[level] = {score, date, skills:{...}, certNo}
      srs: {},          // srs[word] = {ef, iv, reps, due, lapses, src}
      mistakes: [],     // [{q, lesson, skill, ts, n}]
      grammarErr: {},   // grammarErr[id] = count
      days: {},         // days['2026-12-15'] = число ответов
      speak: {},        // speak[lessonId] = [{score, ts, src}]
      grammarStat: {},  // grammarStat[id] = {c, t} — точность по теме
      checks: {},       // checks[lessonId] = [{pct, ts}] — проверки «что забылось»
      written: {},      // written[иероглиф] = {m: ошибок в лучшей попытке, n: попыток, ts} — прописи
    };
  },
  load() {
    try { const d = this.defaults(), raw = JSON.parse(localStorage.getItem(LS_KEY) || '{}'); this.data = Object.assign(d, raw); this.data.profile = Object.assign(this.defaults().profile, raw.profile || {}); }
    catch (e) { this.data = this.defaults(); }
    return this.data;
  },
  save() { try { localStorage.setItem(LS_KEY, JSON.stringify(this.data)); } catch (e) {} },

  /* ---- статистика: каждое действие учитывается по навыку и уроку ---- */
  record(skill, ok, lesson = 'free', extra = {}) {
    const d = this.data;
    d.stats[lesson] = d.stats[lesson] || {};
    const s = d.stats[lesson][skill] = d.stats[lesson][skill] || { c: 0, t: 0 };
    s.t += 1; if (ok) s.c += 1;
    const day = today(); d.days[day] = (d.days[day] || 0) + 1;
    if (extra.g && !ok) d.grammarErr[extra.g] = (d.grammarErr[extra.g] || 0) + 1;
    if (extra.g) { d.grammarStat = d.grammarStat || {}; const gs = d.grammarStat[extra.g] = d.grammarStat[extra.g] || { c: 0, t: 0 }; gs.t += 1; if (ok) gs.c += 1; }
    if (extra.words) extra.words.forEach(w => ok ? null : SRS.lapse(w, lesson));
    if (!ok && extra.q) this.addMistake(extra.q, lesson, skill);
    if (ok && extra.q) this.resolveMistake(extra.q);
    this.save();
  },
  addPoints(skill, c, t, lesson) {   // для оценок «X из Y» (говорение, ChatGPT)
    const d = this.data;
    d.stats[lesson] = d.stats[lesson] || {};
    const s = d.stats[lesson][skill] = d.stats[lesson][skill] || { c: 0, t: 0 };
    s.c += c; s.t += t; this.save();
  },
  skillTotals(filter = () => true) {
    const out = {};
    Object.keys({ ...SKILLS, ...EXTRA_SKILLS }).forEach(k => out[k] = { c: 0, t: 0 });
    Object.entries(this.data.stats).forEach(([lid, sk]) => {
      if (!filter(lid)) return;
      Object.entries(sk).forEach(([k, v]) => { if (out[k]) { out[k].c += v.c; out[k].t += v.t; } });
    });
    return out;
  },
  weakest(filter) {
    const t = this.skillTotals(filter);
    let worst = null;
    Object.keys(SKILLS).forEach(k => {
      if (t[k].t < 3) return;
      const p = t[k].c / t[k].t;
      if (!worst || p < worst.p) worst = { k, p };
    });
    return worst;
  },
  qKey(q) { return q.key || JSON.stringify([q.type, q.prompt || q.ru || q.audio || q.char, q.answerText || q.answer]); },
  addMistake(q, lesson, skill) {
    const key = this.qKey(q);
    const m = this.data.mistakes.find(x => x.key === key);
    if (m) { m.n += 1; m.ts = Date.now(); }
    else this.data.mistakes.unshift({ key, q, lesson, skill, ts: Date.now(), n: 1 });
    this.data.mistakes = this.data.mistakes.slice(0, 150);
  },
  resolveMistake(q) {
    const key = this.qKey(q);
    this.data.mistakes = this.data.mistakes.filter(x => x.key !== key);
  },
  lessonState(id) { return this.data.lessons[id] = this.data.lessons[id] || { sections: {}, test: null, done: false }; },
  setSection(id, sec, pct) {
    const st = this.lessonState(id);
    st.sections[sec] = Math.max(st.sections[sec] || 0, pct); st.ts = st.last = Date.now(); this.save();
  },
  streak() {
    let n = 0; let d = new Date();
    for (;;) {
      const k = d.toISOString().slice(0, 10);
      if (this.data.days[k]) { n++; d = new Date(d - DAY); } else break;
    }
    return n;
  },
};

function today() { return new Date().toISOString().slice(0, 10); }

/* ---------------------------------------------------------------------
   SRS — интервальное повторение (вариант алгоритма SM-2)
   Оценки: 0 «не помню», 1 «трудно», 2 «хорошо», 3 «легко».
   --------------------------------------------------------------------- */
const SRS = {
  add(word, src) {
    if (!DICT[word]) return;
    const s = Store.data.srs;
    if (!s[word]) s[word] = { ef: 2.5, iv: 0, reps: 0, due: Date.now(), lapses: 0, src, added: Date.now() };
  },
  addMany(words, src) { words.forEach(w => this.add(w, src)); Store.save(); },
  grade(word, g) {
    const c = Store.data.srs[word]; if (!c) return;
    const q = [1, 3, 4, 5][g];
    if (g === 0) { c.reps = 0; c.iv = 0; c.lapses += 1; c.due = Date.now() + 60 * 1000; }
    else {
      c.reps += 1;
      if (c.reps === 1) c.iv = g === 3 ? 3 : 1;
      else if (c.reps === 2) c.iv = g === 3 ? 7 : 3;
      else c.iv = Math.round(c.iv * c.ef * (g === 1 ? 0.6 : g === 3 ? 1.3 : 1));
      c.due = Date.now() + c.iv * DAY;
    }
    c.ef = Math.max(1.3, c.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
    Store.save();
  },
  lapse(word) { // ошибка в упражнении → слово снова к повторению сегодня
    const c = Store.data.srs[word]; if (!c) return;
    c.due = Date.now(); c.lapses += 1; c.reps = Math.max(0, c.reps - 1);
  },
  due() { const n = Date.now(); return Object.entries(Store.data.srs).filter(([, c]) => c.due <= n).map(([w]) => w); },
  stage(c) { return c.iv >= 21 ? 'выучено' : c.iv >= 4 ? 'закрепляется' : c.reps ? 'изучается' : 'новое'; },
};

/* ---------------------------------------------------------------------
   Звук: озвучка (Web Speech TTS) и распознавание речи (zh-CN)
   --------------------------------------------------------------------- */
const Audio = {
  voice: null,
  init() {
    if (!('speechSynthesis' in window)) return;
    const pick = () => {
      const vs = speechSynthesis.getVoices();
      this.voice = vs.find(v => /zh[-_]CN/i.test(v.lang) && /Google|Tingting|Xiaoxiao|Yunxi/i.test(v.name))
        || vs.find(v => /zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)) || null;
    };
    pick(); speechSynthesis.onvoiceschanged = pick;
  },
  say(text, rate) {
    if (!('speechSynthesis' in window)) { toast('Браузер не поддерживает озвучку'); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/\s+/g, ''));
    u.lang = 'zh-CN'; if (this.voice) u.voice = this.voice;
    else if (!this.warned && speechSynthesis.getVoices().length) { this.warned = true; toast('Китайский голос не найден в системе — как установить, смотрите в Профиле'); }
    u.rate = rate || Store.data.profile.rate || 0.8;
    speechSynthesis.speak(u);
  },
  canRecord() { return !(typeof Cloud !== 'undefined' && Cloud.on) && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); },
  /* Запись своего голоса (работает во всех современных браузерах): start() → stop() → Blob */
  async recorder(maxMs = 10000) {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream); const chunks = [];
    rec.ondataavailable = e => e.data.size && chunks.push(e.data);
    const done = new Promise(res => { rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); res(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })); }; });
    rec.start(); const timer = setTimeout(() => rec.state !== 'inactive' && rec.stop(), maxMs);
    return { stop() { clearTimeout(timer); if (rec.state !== 'inactive') rec.stop(); return done; }, done };
  },
  canListen() { return !(typeof Cloud !== 'undefined' && Cloud.on) && !!(window.SpeechRecognition || window.webkitSpeechRecognition); },
  listen() {
    return new Promise((resolve, reject) => {
      const R = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!R) return reject(new Error('no-sr'));
      const r = new R(); r.lang = 'zh-CN'; r.interimResults = false; r.maxAlternatives = 3;
      r.onresult = e => resolve(Array.from(e.results[0]).map(a => a.transcript));
      r.onerror = e => reject(e); r.onend = () => resolve([]);
      r.start();
    });
  },
};

/* ---------- утилиты ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const pct = (c, t) => t ? Math.round(c / t * 100) : null;
const pad2 = n => String(n).padStart(2, '0');
const PUNCT = /^[，。！？：；、“”‘’（）《》…—,.!?:;"'()\s]+$/;
const isWord = t => !PUNCT.test(t) && !!DICT[t];
const normZh = s => s.replace(/[\s，。！？：；、“”‘’,.!?:;"']/g, '');
const stripTones = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ü/g, 'v').toLowerCase().replace(/[^a-z]/g, '');

function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2400);
}

/* Разбор произвольного китайского текста по словарю (жадный поиск самого длинного слова) */
let SEG_MAX = 0;
function segment(text) {
  if (!SEG_MAX) SEG_MAX = Math.max(...Object.keys(DICT).map(k => k.length));
  const maxLen = SEG_MAX;
  const out = []; let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (/\s/.test(ch)) { if (ch === '\n') out.push('\n'); i++; continue; }
    if (!/[一-鿿]/.test(ch)) { // латиница, цифры, пунктуация — одним куском
      let j = i; while (j < text.length && !/[一-鿿\s]/.test(text[j])) j++;
      out.push(text.slice(i, j)); i = j; continue;
    }
    let found = null;
    for (let l = Math.min(maxLen, text.length - i); l > 0; l--) {
      const w = text.substr(i, l); if (DICT[w]) { found = w; break; }
    }
    if (found) { out.push(found); i += found.length; } else { out.push(ch); i++; }
  }
  return out;
}

/* Все слова урока и новые слова (вычисляются из текстов) */
function lessonTokens(id) {
  const L = LESSONS[id]; const set = new Set();
  L.text.forEach(l => (l.t.split(' ')).forEach(t => { if (isWord(t)) set.add(t); }));
  return Array.from(set);
}
function lessonChars(id) { // все иероглифы текста урока в порядке появления
  const set = new Set();
  LESSONS[id].text.forEach(l => [...((l.s || '') + l.t)].forEach(ch => { if (/[\u4e00-\u9fff]/.test(ch)) set.add(ch); }));
  return Array.from(set);
}
function newChars(id) { // иероглифы, которых не было в предыдущих уроках
  const prev = new Set();
  for (const x of lessonOrder()) { if (x === id) break; lessonChars(x).forEach(c => prev.add(c)); }
  return lessonChars(id).filter(c => !prev.has(c));
}
function lessonOrder() { return LEVELS.flatMap(l => l.lessons); }
function newWords(id) {
  const order = lessonOrder(); const prev = new Set();
  for (const x of order) { if (x === id) break; lessonTokens(x).forEach(w => prev.add(w)); }
  return lessonTokens(id).filter(w => !prev.has(w));
}
function sentenceOf(line) { return line.t.replace(/\s+/g, ''); }

/* Слияние двух копий прогресса (например, с телефона и с ноутбука) без потерь */
function mergeProgress(a, b) {
  if (!a) return b; if (!b) return a;
  const out = Object.assign(Store.defaults(), a);
  const newer = (a.updated || 0) >= (b.updated || 0) ? a : b;
  const older = newer === a ? b : a;
  out.profile = { ...older.profile };
  Object.entries(newer.profile || {}).forEach(([k, v]) => { if (v !== '' && v != null) out.profile[k] = v; });
  out.profile.created = Math.min(a.profile && a.profile.created || Infinity, b.profile && b.profile.created || Infinity);
  if (!isFinite(out.profile.created)) out.profile.created = Date.now();
  out.lessons = { ...a.lessons };
  Object.entries(b.lessons || {}).forEach(([id, l]) => {
    const x = out.lessons[id]; if (!x) { out.lessons[id] = l; return; }
    const sec = { ...x.sections }; Object.entries(l.sections || {}).forEach(([k, v]) => sec[k] = Math.max(sec[k] || 0, v));
    out.lessons[id] = { sections: sec, test: Math.max(x.test || 0, l.test || 0) || x.test || l.test, done: !!(x.done || l.done), ts: Math.max(x.ts || 0, l.ts || 0), last: Math.max(x.last || 0, l.last || 0) || undefined, reps: Math.max(x.reps || 0, l.reps || 0) };
  });
  out.exams = { ...a.exams };
  Object.entries(b.exams || {}).forEach(([lv, e]) => { const x = out.exams[lv]; if (!x || e.score > x.score) out.exams[lv] = { ...e, certNo: (x && x.certNo) || e.certNo }; });
  out.srs = { ...a.srs };
  Object.entries(b.srs || {}).forEach(([w, c]) => { const x = out.srs[w]; if (!x || (c.reps > x.reps) || (c.reps === x.reps && c.due > x.due)) out.srs[w] = c; });
  out.stats = JSON.parse(JSON.stringify(a.stats || {}));
  Object.entries(b.stats || {}).forEach(([lid, sk]) => {
    out.stats[lid] = out.stats[lid] || {};
    Object.entries(sk).forEach(([k, v]) => { const x = out.stats[lid][k]; if (!x || v.t > x.t) out.stats[lid][k] = v; });
  });
  const mk = {}; [...(b.mistakes || []), ...(a.mistakes || [])].forEach(m => { if (!mk[m.key] || m.ts > mk[m.key].ts) mk[m.key] = m; });
  out.mistakes = Object.values(mk).sort((x, y) => y.ts - x.ts).slice(0, 150);
  const max = (p, q) => { const r = { ...p }; Object.entries(q || {}).forEach(([k, v]) => r[k] = Math.max(r[k] || 0, v)); return r; };
  out.grammarErr = max(a.grammarErr, b.grammarErr); out.days = max(a.days, b.days);
  out.speak = { ...a.speak };
  Object.entries(b.speak || {}).forEach(([id, arr]) => { const seen = new Set((out.speak[id] || []).map(x => x.ts)); out.speak[id] = [...(out.speak[id] || []), ...arr.filter(x => !seen.has(x.ts))]; });
  out.grammarStat = { ...(a.grammarStat || {}) };
  Object.entries(b.grammarStat || {}).forEach(([g, v]) => { const x = out.grammarStat[g]; if (!x || v.t > x.t) out.grammarStat[g] = v; });
  out.checks = { ...(a.checks || {}) };
  Object.entries(b.checks || {}).forEach(([id, arr]) => { const seen = new Set((out.checks[id] || []).map(x => x.ts)); out.checks[id] = [...(out.checks[id] || []), ...arr.filter(x => !seen.has(x.ts))].slice(-20); });
  out.written = { ...(a.written || {}) };
  Object.entries(b.written || {}).forEach(([ch, w]) => { const x = out.written[ch]; out.written[ch] = !x ? w : { m: Math.min(x.m, w.m), n: Math.max(x.n || 0, w.n || 0), ts: Math.max(x.ts || 0, w.ts || 0) }; });
  out.updated = Math.max(a.updated || 0, b.updated || 0);
  return out;
}


/* Диалог подтверждения внутри страницы (стандартный confirm() в некоторых окнах заблокирован) */
function ask(msg, yes = 'Да', no = 'Отмена') {
  return new Promise(res => {
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = `<div class="modal-box"><p></p><div class="row"><button class="btn pill" data-a="1"></button><button class="btn pill ghost" data-a="0"></button></div></div>`;
    m.querySelector('p').textContent = msg; m.querySelector('[data-a="1"]').textContent = yes; m.querySelector('[data-a="0"]').textContent = no;
    m.onclick = e => { const b = e.target.closest('[data-a]'); if (!b && e.target !== m) return; m.remove(); res(!!b && b.dataset.a === '1'); };
    document.body.appendChild(m); m.querySelector('[data-a="0"]').focus();
  });
}
