/* =====================================================================
   ZHI 中 — словарь HSK 1–6 (≈5000 слов): изучение порциями, повторение,
   тесты по словам уровня. Слова идут от самых частотных к редким.
   ===================================================================== */

const HSKW = {
  _lv: null,
  levelOf(w) {
    if (!this._lv) { this._lv = {}; Object.keys(HSK).forEach(l => HSK[l].forEach(x => { if (!this._lv[x]) this._lv[x] = +l; })); }
    return this._lv[w] || null;
  },
  total(lv) { return HSK[lv].length; },
  cumulative(lv) { let n = 0; for (let l = 1; l <= lv; l++) n += HSK[l].length; return n; },
  stats(lv) {
    const s = Store.data.srs; let deck = 0, learned = 0, due = 0; const now = Date.now();
    HSK[lv].forEach(w => { const c = s[w]; if (!c) return; deck++; if (c.iv >= 21) learned++; if (c.due <= now) due++; });
    return { total: HSK[lv].length, deck, learned, due, fresh: HSK[lv].length - deck };
  },
  nextNew(lv, n) { return HSK[lv].filter(w => !Store.data.srs[w]).slice(0, n); },
  status(w) { const c = Store.data.srs[w]; return !c ? 'new' : c.iv >= 21 ? 'learned' : 'learning'; },
  markKnown(w, lv) { // «уже знаю»: слово сразу уходит в длинный интервал, но продолжает повторяться
    SRS.add(w, 'hsk' + lv); const c = Store.data.srs[w]; if (!c) return;
    c.reps = Math.max(c.reps, 3); c.iv = Math.max(c.iv, 21); c.due = Date.now() + c.iv * DAY;
  },
};

/* ---------- генераторы заданий по словам HSK ---------- */
Object.assign(Gen, {
  hskQuestion(w, lv, kind) {
    const pool = HSK[lv] || HSK[1];
    const others = sample(pool.filter(x => x !== w && tr(x) !== tr(w)), 3);
    const base = { skill: kind === 'audio' ? 'listening' : 'vocab', lesson: 'hsk' + lv, words: [w], explain: `${w} · ${py(w)} — ${tr(w)}` };
    if (kind === 'ru') return { ...base, type: 'mc', zhOptions: true, prompt: `<div class="q-ru">${esc(tr(w))}</div><div class="q-sub">Выберите слово</div>`, options: [w, ...others], answer: 0 };
    if (kind === 'audio') return { ...base, type: 'mc', audio: w, prompt: '<div class="q-sub">Прослушайте слово и выберите перевод</div>', options: [tr(w), ...others.map(tr)], answer: 0 };
    if (kind === 'py') return { ...base, type: 'mc', prompt: `<div class="q-zh big">${w}</div><div class="q-sub">Как читается слово?</div>`, options: [py(w), ...others.map(py)].map((p, i) => p || '—' + i), answer: 0 };
    return { ...base, type: 'mc', prompt: `<div class="q-zh big">${w}</div><div class="q-sub">Что означает это слово?</div>`, options: [tr(w), ...others.map(tr)], answer: 0 };
  },
  hskQuiz(words, lv) {
    const kinds = ['zh', 'ru', 'audio', 'py'];
    return interleave(words.map((w, i) => this.hskQuestion(w, lv, kinds[i % kinds.length])));
  },
  /* слова уровня для теста: изученные в приоритете, иначе — частотные слова уровня */
  hskSample(lv, n) {
    const studied = HSK[lv].filter(w => Store.data.srs[w]);
    const pick = studied.length >= n ? sample(studied, n) : studied.concat(sample(HSK[lv].filter(w => !Store.data.srs[w]).slice(0, Math.max(60, n * 4)), n - studied.length));
    return pick.map((w, i) => this.hskQuestion(w, lv, ['zh', 'ru', 'audio'][i % 3]));
  },
});

/* экзамен уровня и тест на уровень дополнительно проверяют словарь HSK */
(function () {
  const exam = Gen.levelExam.bind(Gen);
  Gen.levelExam = level => interleave([...exam(level), ...Gen.hskSample(level, 6)]);
  const place = Gen.placement.bind(Gen);
  Gen.placement = () => {
    const qs = place();
    LEVELS.forEach(lv => {
      const w = sample(HSK[lv.id].slice(20, 300), 1)[0];
      if (w) qs.push({ ...Gen.hskQuestion(w, lv.id, 'zh'), plevel: lv.id });
    });
    return qs.sort((a, b) => a.plevel - b.plevel);
  };
})();

/* ---------- страницы ---------- */
Object.assign(PAGES, {
  words(lv) {
    if (lv) return wordsLevelPage(+lv);
    const all = LEVELS.map(l => ({ l, s: HSKW.stats(l.id) }));
    const deck = all.reduce((a, x) => a + x.s.deck, 0); const learned = all.reduce((a, x) => a + x.s.learned, 0);
    return `<section class="page-head"><span class="eyebrow">Словарь HSK 1–6 · ${HSKW.cumulative(6)} слов</span><h1>Слова</h1>
      <p class="lead">Полный официальный список слов HSK. Внутри уровня слова идут от самых частотных к редким. Учите порциями по 5–20 слов: карточки → проверка → интервальное повторение. У вас в повторении ${deck} слов, выучено ${learned}.</p></section>
      <section class="acc">${all.map(({ l, s }) => `<div class="acc-item"><a class="acc-head" href="#/words/${l.id}"><span class="num grad">${pad2(l.id)}</span><span class="label-sm">${l.code}</span>
        <h3>${s.total} слов <small>в повторении ${s.deck} · выучено ${s.learned} · всего к ${l.code}: ${HSKW.cumulative(l.id)}</small></h3>${arrow}</a>
        <div class="wbar"><i style="width:${s.deck / s.total * 100}%"></i><b style="width:${s.learned / s.total * 100}%"></b></div></div>`).join('')}</section>
      <section><h4 class="label">Поиск по словарю</h4><input class="field" id="wSearch" placeholder="汉字, pinyin (без тонов) или слово по-русски"><div id="wFound" class="words"></div></section>`;
  },
});

function wordsLevelPage(lv) {
  const L = LEVELS.find(l => l.id === lv); if (!L) return notFound();
  const s = HSKW.stats(lv);
  return `<section class="page-head"><span class="eyebrow">Словарь · ${L.code} · ${L.name}</span><h1>${s.total} слов ${L.code}</h1>
    <p class="lead">В повторении ${s.deck}, выучено ${s.learned}, новых ${s.fresh}. ${s.fresh ? `При 10 новых словах в день уровень займёт ~${Math.ceil(s.fresh / 10)} дн.` : 'Все слова уровня в работе!'}</p>
    <div class="wbar big"><i style="width:${s.deck / s.total * 100}%"></i><b style="width:${s.learned / s.total * 100}%"></b></div></section>
    <section class="row">
      <label class="inline">Новых слов за раз: <select class="field" id="wN">${[5, 10, 15, 20].map(n => `<option ${n === (Store.data.profile.wordsN || 10) ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <button class="btn pill" id="wLearn" ${s.fresh ? '' : 'disabled'}>Учить новые слова ${arrow}</button>
      <button class="btn pill ghost" id="wReview" ${s.deck ? '' : 'disabled'}>Повторить слова уровня${s.due ? ` (${s.due})` : ''}</button>
      <button class="btn pill ghost" id="wTest">Тест по словам · 20</button>
    </section>
    <section id="wordsBox"></section>
    <section><div class="row tabs">${[['all', 'Все'], ['new', 'Новые'], ['learning', 'Изучаются'], ['learned', 'Выучены']].map(([k, t], i) => `<button class="btn sm ghost ${i ? '' : 'on'}" data-wf="${k}">${t}</button>`).join('')}</div>
    <div class="words" id="wList"></div></section>
    <nav class="pager">${lv > 1 ? `<a href="#/words/${lv - 1}">← HSK ${lv - 1}</a>` : '<span></span>'}<a href="#/words">Все уровни</a>${lv < 6 ? `<a href="#/words/${lv + 1}">HSK ${lv + 1} →</a>` : '<span></span>'}</nav>`;
}

const wcard = w => { const st = HSKW.status(w); return `<button class="wcard w ${st}" data-w="${w}"><span class="zh">${w}</span><span class="py">${esc(py(w))}</span><span class="ru">${esc(tr(w))}</span></button>`; };

function stripRu(s) { return s.toLowerCase().replace(/ё/g, 'е'); }

Object.assign(AFTER, {
  words(lv) {
    if (!lv) {
      const inp = $('#wSearch'); const out = $('#wFound');
      const all = [...new Set(Object.keys(HSK).flatMap(l => HSK[l]))];
      inp.oninput = () => {
        const q = inp.value.trim(); if (!q) { out.innerHTML = ''; return; }
        const qp = stripTones(q); const qr = stripRu(q);
        const res = all.filter(w => w.includes(q) || (qp && stripTones(py(w)) === qp) || (qp.length > 2 && stripTones(py(w)).startsWith(qp)) || (/[а-я]/i.test(q) && stripRu(tr(w)).includes(qr))).slice(0, 60);
        out.innerHTML = res.length ? res.map(w => wcard(w).replace('</button>', `<i class="lv">HSK ${HSKW.levelOf(w)}</i></button>`)).join('') : '<p class="muted">Ничего не найдено.</p>';
      };
      return;
    }
    lv = +lv; const list = $('#wList'); let filter = 'all'; let shown = 300;
    const draw = () => {
      const ws = HSK[lv].filter(w => filter === 'all' || HSKW.status(w) === filter);
      list.innerHTML = ws.slice(0, shown).map(wcard).join('') + (ws.length > shown ? `<button class="btn pill ghost" id="wMore">Показать ещё (${ws.length - shown})</button>` : '') + (ws.length ? '' : '<p class="muted">Здесь пока пусто.</p>');
      const m = $('#wMore'); if (m) m.onclick = () => { shown += 600; draw(); };
    };
    $$('[data-wf]').forEach(b => b.onclick = () => { filter = b.dataset.wf; shown = 300; $$('[data-wf]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
    draw();
    const box = $('#wordsBox');
    $('#wN').onchange = e => { Store.data.profile.wordsN = +e.target.value; Store.save(); };
    $('#wLearn').onclick = () => learnSession(box, lv, HSKW.nextNew(lv, +$('#wN').value));
    $('#wReview').onclick = () => {
      const now = Date.now(); const due = HSK[lv].filter(w => Store.data.srs[w] && Store.data.srs[w].due <= now);
      srsSession(box, due.length ? due : sample(HSK[lv].filter(w => Store.data.srs[w]), 20)); box.scrollIntoView({ behavior: 'smooth' });
    };
    $('#wTest').onclick = () => { runQuiz(box, Gen.hskSample(lv, 20), { regen: () => Gen.hskSample(lv, 20), onDone: () => draw() }); box.scrollIntoView({ behavior: 'smooth' }); };
  },
});

/* Изучение новой порции: знакомство с каждым словом → проверка → в интервальное повторение */
function learnSession(box, lv, words, opts = {}) {
  if (!words.length) return toast('Новых слов на этом уровне не осталось');
  let k = 0; const known = new Set();
  box.scrollIntoView({ behavior: 'smooth' });
  const card = () => {
    const w = words[k];
    box.innerHTML = `<div class="quiz card"><div class="quiz-top"><span class="tag">${esc(opts.tag || 'Новые слова · HSK ' + lv)}</span><span class="muted">${pad2(k + 1)} / ${pad2(words.length)}</span></div>
      <div class="bar"><i style="width:${k / words.length * 100}%"></i></div>
      <div class="q-body"><div class="q-zh huge">${w}</div><div class="pinyin">${esc(py(w))}</div><div class="q-ru">${esc(tr(w))}</div>
        <div class="row"><button class="btn sm ghost" data-say="${w}">▶ Ещё раз</button><a class="small muted" target="_blank" rel="noopener" href="https://bkrs.info/slovo.php?ch=${encodeURIComponent(w)}">Примеры в БКРС ↗</a></div></div>
      <div class="q-actions"><button class="btn ghost" id="lBack" ${k ? '' : 'disabled'}>←</button><button class="btn ghost" id="lKnow">Уже знаю</button><button class="btn primary" id="lNext">${k + 1 < words.length ? 'Дальше →' : 'Проверить себя →'}</button></div></div>`;
    setTimeout(() => Audio.say(w), 150);
    $('#lBack', box).onclick = () => { k--; card(); };
    $('#lKnow', box).onclick = () => { known.add(w); go(); };
    $('#lNext', box).onclick = () => { known.delete(w); go(); };
  };
  const go = () => { k++; if (k < words.length) card(); else quiz(); };
  const quiz = () => {
    known.forEach(w => HSKW.markKnown(w, lv));
    const learn = words.filter(w => !known.has(w));
    SRS.addMany(learn, 'hsk' + lv); updateBadge();
    if (!learn.length) { done(); return; }
    runQuiz(box, Gen.hskQuiz(learn, lv), { onDone: () => done() });
  };
  const done = () => {
    if (opts.more === false) { box.insertAdjacentHTML('beforeend', `<div class="row"><button class="btn pill ghost" id="lAgain">Пройти карточки ещё раз</button><a class="btn pill ghost" href="#/review">К повторению</a></div>`); $('#lAgain', box).onclick = () => learnSession(box, lv, words, opts); return; }
    box.insertAdjacentHTML('beforeend', `<div class="row"><button class="btn pill" id="lMore">Ещё ${words.length} слов ${arrow}</button><a class="btn pill ghost" href="#/review">К повторению</a></div>`);
    $('#lMore', box).onclick = () => { const n = HSKW.nextNew(lv, words.length); if (!n.length) return toast('Все слова уровня уже в работе'); learnSession(box, lv, n); };
    const list = $('#wList'); if (list) $$('[data-wf].on').forEach(b => b.click());
  };
  card();
}
