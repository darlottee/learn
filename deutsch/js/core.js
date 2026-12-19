/* =====================================================================
   KLAR — ядро: хранилище, статистика, SRS, немецкий голос, словарь, утилиты
   ===================================================================== */
const LS_KEY = 'klar-v1';
const DAY = 86400000;
const SKILLS = {
  reading: { ru: 'Чтение', de: 'Lesen' }, listening: { ru: 'Слушание', de: 'Hören' },
  writing: { ru: 'Письмо', de: 'Schreiben' }, speaking: { ru: 'Говорение', de: 'Sprechen' },
};
const EXTRA_SKILLS = { grammar: 'Грамматика', vocab: 'Лексика' };

const Store = {
  data: null,
  defaults() {
    return {
      profile: { name: '', rate: 0.9, created: Date.now(), startLevel: 'A0' },
      stats: {}, lessons: {}, exams: {}, srs: {}, mistakes: [], grammarErr: {}, grammarStat: {}, days: {}, speak: {}, checks: {}, tdf: {},
    };
  },
  load() {
    try { this.data = Object.assign(this.defaults(), JSON.parse(localStorage.getItem(LS_KEY) || '{}')); }
    catch (e) { this.data = this.defaults(); }
    return this.data;
  },
  save() { try { localStorage.setItem(LS_KEY, JSON.stringify(this.data)); } catch (e) {} },
  record(skill, ok, lesson = 'free', extra = {}) {
    const d = this.data;
    d.stats[lesson] = d.stats[lesson] || {};
    const s = d.stats[lesson][skill] = d.stats[lesson][skill] || { c: 0, t: 0 };
    s.t += 1; if (ok) s.c += 1;
    const day = today(); d.days[day] = (d.days[day] || 0) + 1;
    if (extra.g) {
      if (!ok) d.grammarErr[extra.g] = (d.grammarErr[extra.g] || 0) + 1;
      const gs = d.grammarStat[extra.g] = d.grammarStat[extra.g] || { c: 0, t: 0 }; gs.t += 1; if (ok) gs.c += 1;
    }
    if (extra.words) extra.words.forEach(w => ok ? null : SRS.lapse(w));
    if (!ok && extra.q) this.addMistake(extra.q, lesson, skill);
    if (ok && extra.q) this.resolveMistake(extra.q);
    this.save();
  },
  addPoints(skill, c, t, lesson) {
    const d = this.data; d.stats[lesson] = d.stats[lesson] || {};
    const s = d.stats[lesson][skill] = d.stats[lesson][skill] || { c: 0, t: 0 };
    s.c += c; s.t += t; this.save();
  },
  skillTotals(filter = () => true) {
    const out = {}; Object.keys({ ...SKILLS, ...EXTRA_SKILLS }).forEach(k => out[k] = { c: 0, t: 0 });
    Object.entries(this.data.stats).forEach(([lid, sk]) => { if (!filter(lid)) return; Object.entries(sk).forEach(([k, v]) => { if (out[k]) { out[k].c += v.c; out[k].t += v.t; } }); });
    return out;
  },
  weakest() {
    const t = this.skillTotals(); let worst = null;
    Object.keys(SKILLS).forEach(k => { if (t[k].t < 3) return; const p = t[k].c / t[k].t; if (!worst || p < worst.p) worst = { k, p }; });
    return worst;
  },
  qKey(q) { return q.key || JSON.stringify([q.type, q.prompt || q.ru || q.audio, q.answerText || q.answer]); },
  addMistake(q, lesson, skill) {
    const key = this.qKey(q); const m = this.data.mistakes.find(x => x.key === key);
    if (m) { m.n += 1; m.ts = Date.now(); } else this.data.mistakes.unshift({ key, q, lesson, skill, ts: Date.now(), n: 1 });
    this.data.mistakes = this.data.mistakes.slice(0, 150);
  },
  resolveMistake(q) { const key = this.qKey(q); this.data.mistakes = this.data.mistakes.filter(x => x.key !== key); },
  lessonState(id) { return this.data.lessons[id] = this.data.lessons[id] || { sections: {}, test: null, done: false }; },
  setSection(id, sec, pct) { const st = this.lessonState(id); st.sections[sec] = Math.max(st.sections[sec] || 0, pct); st.ts = st.last = Date.now(); this.save(); },
  streak() { let n = 0; let d = new Date(); for (;;) { const k = d.toISOString().slice(0, 10); if (this.data.days[k]) { n++; d = new Date(d - DAY); } else break; } return n; },
};
function today() { return new Date().toISOString().slice(0, 10); }

/* слияние прогресса двух устройств (для режима claude.ai) */
function mergeProgress(a, b) {
  const out = JSON.parse(JSON.stringify(a)); const newer = (b.updated || 0) > (a.updated || 0) ? b : a;
  out.profile = { ...a.profile, ...Object.fromEntries(Object.entries(newer.profile || {}).filter(([, v]) => v !== '' && v != null)) };
  Object.entries(b.lessons || {}).forEach(([id, l]) => {
    const x = out.lessons[id]; if (!x) { out.lessons[id] = l; return; }
    const sec = { ...x.sections }; Object.entries(l.sections || {}).forEach(([k, v]) => sec[k] = Math.max(sec[k] || 0, v));
    out.lessons[id] = { sections: sec, test: Math.max(x.test || 0, l.test || 0) || null, done: !!(x.done || l.done), ts: Math.max(x.ts || 0, l.ts || 0), last: Math.max(x.last || 0, l.last || 0) || undefined, reps: Math.max(x.reps || 0, l.reps || 0) };
  });
  Object.entries(b.mock || {}).forEach(([k, v]) => { out.mock = out.mock || {}; if (!out.mock[k] || v.ts > out.mock[k].ts) out.mock[k] = v; });
  Object.entries(b.varDone || {}).forEach(([k, v]) => { out.varDone = out.varDone || {}; out.varDone[k] = Math.max(out.varDone[k] || 0, v); });
  Object.entries(b.srs || {}).forEach(([w, c]) => { const x = out.srs[w]; if (!x || c.reps > x.reps || (c.reps === x.reps && c.due > x.due)) out.srs[w] = c; });
  const best = key => Object.entries(b[key] || {}).forEach(([k, v]) => { out[key] = out[key] || {}; const x = out[key][k]; if (!x || (v.t || 0) > (x.t || 0)) out[key][k] = v; });
  Object.entries(b.stats || {}).forEach(([lid, sk]) => { out.stats[lid] = out.stats[lid] || {}; Object.entries(sk).forEach(([k, v]) => { const x = out.stats[lid][k]; if (!x || v.t > x.t) out.stats[lid][k] = v; }); });
  best('grammarStat');
  const max = (p, q) => { const r = { ...p }; Object.entries(q || {}).forEach(([k, v]) => r[k] = Math.max(r[k] || 0, v)); return r; };
  out.grammarErr = max(a.grammarErr, b.grammarErr); out.days = max(a.days, b.days);
  ['speak', 'checks'].forEach(key => Object.entries(b[key] || {}).forEach(([id, arr]) => { out[key] = out[key] || {}; const seen = new Set((out[key][id] || []).map(x => x.ts)); out[key][id] = [...(out[key][id] || []), ...arr.filter(x => !seen.has(x.ts))].slice(-30); }));
  Object.entries(b.exams || {}).forEach(([k, e]) => { const x = out.exams[k]; if (!x || e.score > x.score) out.exams[k] = e; });
  Object.entries(b.tdf || {}).forEach(([k, e]) => { const x = (out.tdf = out.tdf || {})[k]; if (!x || e.ts > x.ts) out.tdf[k] = e; });
  const mk = {}; [...(b.mistakes || []), ...(a.mistakes || [])].forEach(m => { if (!mk[m.key] || m.ts > mk[m.key].ts) mk[m.key] = m; });
  out.mistakes = Object.values(mk).sort((x, y) => y.ts - x.ts).slice(0, 150);
  out.updated = Math.max(a.updated || 0, b.updated || 0);
  return out;
}

/* ---------- словарь: лемма → перевод, грамматика, все формы ---------- */
const FORMS = {};
function buildForms() {
  Object.entries(DICT).forEach(([lemma, e]) => {
    const add = f => { const k = f.toLowerCase(); (FORMS[k] = FORMS[k] || []).includes(lemma) || FORMS[k].push(lemma); };
    add(lemma); (e[3] || '').split(/\s+/).filter(Boolean).forEach(add);
  });
}
function lemmaOf(form) { const f = FORMS[form.toLowerCase()]; return f ? f[0] : null; }
function gloss(lemma) { const e = DICT[lemma]; return e ? { lemma, ru: e[0], art: e[1], info: e[2] } : null; }
function lemmaLabel(l) { const e = DICT[l]; if (!e) return l; return e[1] && /^(der|die|das)$/.test(e[1]) ? `${e[1]} ${l}` : e[1] === 'die (Pl.)' ? `die ${l}` : l; }
const WORD_RE = /([A-Za-zÄÖÜäöüßéÉ]+(?:-[A-Za-zÄÖÜäöüßéÉ]+)*|\d+(?:[.,:]\d+)*)/g;
function tokens(s) { // [{t, w}] — w=true для слов
  const out = []; let last = 0;
  s.replace(WORD_RE, (m, _, i) => { if (i > last) out.push({ t: s.slice(last, i), w: false }); out.push({ t: m, w: /[A-Za-zÄÖÜäöüßéÉ]/.test(m) }); last = i + m.length; return m; });
  if (last < s.length) out.push({ t: s.slice(last), w: false });
  return out;
}
function wordsOf(s) { return tokens(s).filter(x => x.w).map(x => x.t); }
const SEP = ['an', 'auf', 'aus', 'ein', 'mit', 'zu', 'fern', 'ab', 'vor', 'um', 'los', 'weg', 'zurück', 'weh', 'teil', 'statt', 'fest', 'nach', 'kennen', 'spazieren'];
const CLAUSE_RE = /[.,;:!?–—]+/;
const SEP_NEXT = new Set(['und', 'oder', 'aber', 'denn', 'sondern']);
function lemmaIn(form, words, at) { // отделяемая приставка в конце той же части предложения: «Ich stehe um 7 Uhr auf» → aufstehen
  const ls = FORMS[form.toLowerCase()]; if (!ls) return null; const low = (words || []).map(w => w.toLowerCase());
  const i = at != null ? at : low.indexOf(form.toLowerCase());
  const tail = new Set(); // слова, которые могут быть отделённой приставкой: стоят после глагола и закрывают часть предложения
  low.forEach((w, j) => { if (j > i && (j === low.length - 1 || SEP_NEXT.has(low[j + 1]))) tail.add(w); });
  for (const l of ls) for (const p of SEP) if (tail.has(p) && DICT[p + l] && (DICT[p + l][1] === 'V' || DICT[l][1] === 'V')) return p + l;
  if (ls.length > 1 && i >= 0) { // «ich weiß» → wissen, а не weiß «белый»: рядом личное местоимение — значит глагол
    const near = [low[i - 1], low[i + 1]]; const lf = form.toLowerCase(); const v = form === lf && lf.length > 2 && DICT[ls[0]] && DICT[ls[0]][1] === '' && ls.find(l => DICT[l] && DICT[l][1] === 'V' && !l.includes(lf) && !l.includes(' '));
    const last = i === low.length - 1 && !COPULA.has(low[i - 1]) && low.slice(0, i).some(w => PRON_SUBJ.has(w)); // «…, was ich noch weiß»
    if (v && (near.some(w => PRON_SUBJ.has(w)) || last)) return v;
  }
  return ls[0];
}
const PRON_SUBJ = new Set(['ich', 'du', 'er', 'sie', 'es', 'man', 'wir', 'ihr', 'wer']);
const COPULA = new Set(['ist', 'sind', 'bin', 'bist', 'seid', 'war', 'waren', 'wird', 'werden', 'wurde', 'wurden', 'sei', 'wäre', 'bleibt', 'blieb', 'sehr', 'ganz', 'so', 'zu', 'nicht']);
const QUOTE_RE = /„[^“”"]*[“”"]|«[^»]*»|"[^"]*"/g;
function clauses(text) { // части предложения; цитата в кавычках — отдельная часть: «sagt „TV an“» ≠ ansagen
  const q = []; const outer = text.replace(QUOTE_RE, m => { q.push(m.slice(1, -1)); return ' '; });
  return [...outer.split(CLAUSE_RE), ...q.flatMap(x => x.split(CLAUSE_RE))];
}
function clauseOf(text, form) { // часть предложения, где стоит слово, и его номер в ней
  for (const c of clauses(text)) { const ws = wordsOf(c); const k = ws.indexOf(form); if (k >= 0) return [ws, k]; }
  return [[form], 0];
}
function lemmasOf(s) { return [...new Set(clauses(s).flatMap(c => { const ws = wordsOf(c); return ws.map((w, i) => lemmaIn(w, ws, i)); }).filter(Boolean))]; }

/* ---------- SRS (вариант SM-2), карточки — леммы ---------- */
const SRS = {
  add(l, src) { if (!DICT[l]) return; const s = Store.data.srs; if (!s[l]) s[l] = { ef: 2.5, iv: 0, reps: 0, due: Date.now(), lapses: 0, src, added: Date.now() }; },
  addMany(ls, src) { ls.forEach(l => this.add(l, src)); Store.save(); },
  grade(l, g) {
    const c = Store.data.srs[l]; if (!c) return; const q = [1, 3, 4, 5][g];
    if (g === 0) { c.reps = 0; c.iv = 0; c.lapses += 1; c.due = Date.now() + 60000; }
    else { c.reps += 1; c.iv = c.reps === 1 ? (g === 3 ? 3 : 1) : c.reps === 2 ? (g === 3 ? 7 : 3) : Math.round(c.iv * c.ef * (g === 1 ? 0.6 : g === 3 ? 1.3 : 1)); c.due = Date.now() + c.iv * DAY; }
    c.ef = Math.max(1.3, c.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))); Store.save();
  },
  lapse(l) { const c = Store.data.srs[l]; if (!c) return; c.due = Date.now(); c.lapses += 1; c.reps = Math.max(0, c.reps - 1); },
  due() { const n = Date.now(); return Object.entries(Store.data.srs).filter(([, c]) => c.due <= n).map(([w]) => w); },
  stage(c) { return c.iv >= 21 ? 'выучено' : c.iv >= 4 ? 'закрепляется' : c.reps ? 'изучается' : 'новое'; },
};

/* ---------- немецкий голос и распознавание речи ---------- */
const Audio = {
  voice: null, voices: [],
  /* оценка голоса: Premium/улучшенные голоса iPad и Mac, затем нейросетевые голоса Chrome/Edge; «шуточные» голоса iOS — в конец */
  score(v) {
    const id = (v.name + ' ' + (v.voiceURI || '')).toLowerCase(); let s = 0;
    if (/de[-_]de/i.test(v.lang)) s += 10; else if (/de[-_](at|ch)/i.test(v.lang)) s += 4;
    if (/premium|преміум|премиум/.test(id)) s += 60; else if (/enhanced|erweitert|verbessert|natural|neural|online|улучш|покращ|amélior|mejorad|migliorat/.test(id)) s += 40;
    else if (/\(.+\)/.test(v.name) && !/compact/.test(id)) s += 30; // iOS пишет качество в скобках на языке системы: «Markus (…)»
    if (/google/.test(id)) s += 20;
    if (/anna|helena|petra|markus|yannick|viktor|martin|katja|conrad|amala|seraphina|florian|vicki/.test(id)) s += 5;
    if (/eddy|flo\b|grandma|grandpa|oma|opa|reed|rocko|sandy|shelley|bad news|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|fred|junior|kathy|ralph/.test(id)) s -= 80;
    if (v.localService === false && !/google|natural|online/.test(id)) s -= 5;
    return s;
  },
  init() {
    if (!('speechSynthesis' in window)) return;
    const pick = () => {
      const seen = new Set(); // iPad часто отдаёт один и тот же голос дважды — оставляем один
      this.voices = speechSynthesis.getVoices().filter(v => /^de([-_]|$)/i.test(v.lang)).filter(v => { const k = this.key(v); if (seen.has(k)) return false; seen.add(k); return true; }).sort((a, b) => this.score(b) - this.score(a));
      const want = Store.data.profile && Store.data.profile.voice;
      this.system = want === 'system';
      this.voice = this.system ? null : (want && (this.voices.find(v => this.key(v) === want) || this.voices.find(v => v.voiceURI === want || v.name === want))) || this.voices[0] || null;
      if (typeof this.onChange === 'function') this.onChange();
    };
    this.pick = pick;
    pick(); speechSynthesis.addEventListener ? speechSynthesis.addEventListener('voiceschanged', pick) : (speechSynthesis.onvoiceschanged = pick);
    [300, 800, 2000, 5000].forEach(t => setTimeout(pick, t)); // iPad отдаёт скачанные голоса не сразу
    document.addEventListener('visibilitychange', () => { if (!document.hidden) pick(); });
  },
  key(v) { return [v.voiceURI, v.name, v.lang, v.localService ? 1 : 0].join('|'); }, // у обычного и улучшенного голоса iOS бывает одинаковое имя
  quality(v) { const s = this.score(v); return s >= 60 ? 'премиум' : s >= 40 ? 'улучшенный' : s >= 10 ? 'обычный' : 'не рекомендуется'; },
  utter(t, rate) { const u = new SpeechSynthesisUtterance(t); u.lang = this.voice ? this.voice.lang : 'de-DE'; if (this.voice && !this.system) u.voice = this.voice; u.rate = rate || Store.data.profile.rate || 0.9; return u; },
  play(lines, rate) {
    /* iPad «жуёт» начало фразы, если speak() идёт сразу после cancel(), и обрывает фразу, если объект фразы собран сборщиком мусора:
       ждём, пока движок остановится, и держим ссылки на фразы до конца озвучки */
    const busy = speechSynthesis.speaking || speechSynthesis.pending; speechSynthesis.cancel();
    clearTimeout(this._t); const us = lines.map(t => this.utter(t, rate)); this._q = us;
    this._t = setTimeout(() => { if (speechSynthesis.paused) speechSynthesis.resume(); us.forEach(u => speechSynthesis.speak(u)); }, busy ? 280 : 60);
  },
  say(text, rate) {
    if (!('speechSynthesis' in window)) { toast('Браузер не поддерживает озвучку'); return; }
    this.play([text], rate);
  },
  sayMany(lines, rate) { // диалог: фразы подряд
    if (!('speechSynthesis' in window)) return; this.play(lines, rate);
  },
  canListen() { return !(typeof Cloud !== 'undefined' && Cloud.on) && !!(window.SpeechRecognition || window.webkitSpeechRecognition); },
  listen() {
    return new Promise((resolve, reject) => {
      const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return reject(new Error('no-sr'));
      const r = new R(); r.lang = 'de-DE'; r.interimResults = false; r.maxAlternatives = 3;
      r.onresult = e => resolve(Array.from(e.results[0]).map(a => a.transcript)); r.onerror = e => reject(e); r.onend = () => resolve([]); r.start();
    });
  },
};

/* ---------- утилиты ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const pct = (c, t) => t ? Math.round(c / t * 100) : null;
const pad2 = n => String(n).padStart(2, '0');
function norm(s) { // сравнение ответов: регистр, пунктуация, ß/ss, умлауты через e
  return String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}
function similarity(a, b) { // доля совпадающих слов (LCS по словам)
  const x = norm(a).split(' '), y = norm(b).split(' '); if (!x[0] || !y[0]) return 0;
  const m = Array.from({ length: x.length + 1 }, () => new Array(y.length + 1).fill(0));
  for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) m[i][j] = x[i - 1] === y[j - 1] ? m[i - 1][j - 1] + 1 : Math.max(m[i - 1][j], m[i][j - 1]);
  return m[x.length][y.length] / Math.max(x.length, y.length);
}
function plural(n, a, b, c) { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c; }
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }
function ask(msg, yes = 'Да', no = 'Отмена') {
  return new Promise(res => {
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = `<div class="modal-box"><p></p><div class="row"><button class="btn red" data-a="1"></button><button class="btn ghost" data-a="0"></button></div></div>`;
    m.querySelector('p').textContent = msg; m.querySelector('[data-a="1"]').textContent = yes; m.querySelector('[data-a="0"]').textContent = no;
    m.onclick = e => { const b = e.target.closest('[data-a]'); if (!b && e.target !== m) return; m.remove(); res(!!b && b.dataset.a === '1'); };
    document.body.appendChild(m);
  });
}
const lessonOrder = () => LEVELS.flatMap(l => l.lessons);
const levelOf = id => LEVELS.find(l => l.lessons.includes(id));
function lessonLemmas(id) { const L = LESSONS[id]; return [...new Set(L.text.flatMap(l => lemmasOf(l.t)))]; }
const _newCache = {};
function newLemmas(id) { // новые слова урока: из текста (чего не было раньше) + тематический словарь урока
  if (_newCache[id]) return _newCache[id];
  const prev = new Set(); for (const x of lessonOrder()) { if (x === id) break; lessonLemmas(x).forEach(w => prev.add(w)); (WORDS[x] || []).forEach(w => prev.add(w)); }
  const own = lessonLemmas(id).filter(w => !prev.has(w) && !FUNC.has(w) && DICT[w][1] !== 'N');
  return _newCache[id] = [...new Set([...own, ...(WORDS[id] || []).filter(w => DICT[w] && !prev.has(w))])];
}
function extraLemmas(id) { // частотные слова уровня, распределённые по урокам (по убыванию частоты)
  const lv = levelOf(id); const L = (typeof FREQ !== 'undefined' && lv && FREQ[lv.id]) || []; if (!L.length) return [];
  const n = lv.lessons.length, i = lv.lessons.indexOf(id); return L.slice(Math.round(i * L.length / n), Math.round((i + 1) * L.length / n));
}
function exampleOf(w, id) { // пример к слову: из словаря или фраза урока, где оно встречается
  const e = DICT[w]; if (e && e[4]) return [e[4], e[5] || ''];
  const ids = id ? [id, ...lessonOrder()] : lessonOrder();
  for (const x of ids) { const l = LESSONS[x] && LESSONS[x].text.find(t => lemmasOf(t.t).includes(w)); if (l) return [l.t, l.ru]; }
  return null;
}
