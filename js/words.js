/* =====================================================================
   ZHI 中 — словарь HSK 3.0 (11 000 слов): изучение порциями, повторение,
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


/* ---------- Свои слова: слово из другого уровня раньше времени или своё (например, от преподавателя) ----------
   own[w] = {ts, lv?}            — слово HSK, взятое заранее: учится сейчас, на своём уровне помечено «взято»
   own[w] = {ts, py, ru}         — своё слово, которого нет в словаре HSK: добавляется в словарь этого устройства */
const OWN = {
  get d() { return Store.data.own || (Store.data.own = {}); },
  isCustom(w) { const o = this.d[w]; return !!(o && o.ru); },
  charPy(w) { return [...w].map(c => DICT[c] ? DICT[c][0].split(/[,;/ ]/)[0] : '').join(' ').trim(); },
  inject() { const own = Store.data && Store.data.own; if (!own) return; Object.entries(own).forEach(([w, o]) => { if (o.ru && (!DICT[w] || DICT[w]._own)) { const e = [o.py || this.charPy(w), o.ru]; e._own = 1; DICT[w] = e; } }); },
  take(w, ru, pyv) { // → 'hsk' | 'custom' | 'had' | 'noru'
    if (DICT[w] && !DICT[w]._own) { const had = !!Store.data.srs[w]; if (!this.d[w]) this.d[w] = { ts: Date.now(), lv: HSKW.levelOf(w) }; SRS.add(w, 'own'); return had ? 'had' : 'hsk'; }
    const old = this.d[w]; ru = (ru || (old && old.ru) || '').trim(); if (!ru) return 'noru';
    this.d[w] = { ts: (old && old.ts) || Date.now(), py: (pyv || (old && old.py) || '').trim(), ru };
    if (DICT[w] && DICT[w]._own) delete DICT[w];
    this.inject(); SRS.add(w, 'own'); return 'custom';
  },
  markIfEarly(w) { const lv = HSKW.levelOf(w); if (lv && lv > userLevel() && !this.d[w]) this.d[w] = { ts: Date.now(), lv }; },
  remove(w) { const custom = this.isCustom(w); delete this.d[w]; if (custom) { delete DICT[w]; delete Store.data.srs[w]; } else if (Store.data.srs[w] && Store.data.srs[w].src === 'own' && !Store.data.srs[w].reps) delete Store.data.srs[w]; Store.save(); },
  list() { return Object.entries(this.d).sort((a, b) => b[1].ts - a[1].ts).map(([w]) => w).filter(w => DICT[w]); },
  parse(text) { // строка: «学习» | «电脑 — компьютер» | «打卡 dǎkǎ — отмечаться» | «学习, 电脑, 打卡»
    const lines = text.split(/\n/).flatMap(l => /[—–:=\t]| - /.test(l) ? [l] : l.split(/[,，、;；\s]+/));
    return lines.map(l => l.trim()).filter(Boolean).map(l => {
      const m = l.match(/^([\u3400-\u9fff\uf900-\ufaff]+)\s*[（(]?([a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü' ]*?)[）)]?\s*(?:(?:[—–:=\t]| - |-)\s*(.*))?$/);
      return m ? { w: m[1], py: (m[2] || '').trim(), ru: (m[3] || '').trim() } : { bad: l };
    });
  },
};
(function () { // свои слова попадают в словарь сразу после загрузки и после синхронизации
  const load = Store.load.bind(Store); Store.load = function () { const d = load(); OWN.inject(); return d; };
  const save = Store.save.bind(Store); Store.save = function () { OWN.inject(); return save(); };
  const merge = mergeProgress; mergeProgress = function (a, b) { const out = merge(a, b); if (out && a && b) out.own = Object.assign({}, b.own || {}, a.own || {}); return out; };
})();

function ownBlockHtml() {
  const ws = OWN.list(); const fresh = ws.filter(w => Store.data.srs[w] && !Store.data.srs[w].reps).length;
  return `<section class="own" id="ownBlock"><h4 class="label">Свои слова</h4>
    <p class="muted">Нужно слово раньше его уровня или преподаватель дал своё? Впишите — оно сразу пойдёт в изучение и повторение. Слово из HSK будет отмечено «взято» на своём уровне; слово не из HSK — добавится в ваш словарь (с переводом).</p>
    <textarea class="field" id="ownIn" rows="4" placeholder="По одному слову в строке или через запятую:&#10;学习&#10;电脑 — компьютер&#10;打卡 dǎkǎ — отмечаться"></textarea>
    <div class="row"><button class="btn pill" id="ownAdd">Добавить в изучение</button><span class="muted small" id="ownMsg"></span></div>
    ${ws.length ? `<div class="row"><b>Мои слова · ${ws.length}</b>${fresh ? `<button class="btn pill" id="ownLearn">Учить новые · ${fresh} ${arrow}</button>` : ''}<button class="btn pill ghost" id="ownRev">Повторить мои слова</button></div>
    <div class="words own-list">${ws.map(w => `<div class="wcard-wrap">${wcard(w).replace('</button>', `<i class="lv">${OWN.isCustom(w) ? 'своё' : 'HSK ' + HSKW.levelOf(w)}</i></button>`)}<button class="own-x" data-ownx="${esc(w)}" aria-label="Убрать" title="Убрать из моих слов">×</button></div>`).join('')}</div>
    <div id="ownBox"></div>` : ''}</section>`;
}
function ownBlockAfter() {
  const blk = $('#ownBlock'); if (!blk) return;
  const redraw = () => { const y = window.scrollY; route(); window.scrollTo(0, y); }; // перерисовать всю страницу: счётчики уровней тоже меняются
  $('#ownAdd').onclick = () => {
    const items = OWN.parse($('#ownIn').value); if (!items.length) return toast('Впишите слово');
    const r = { hsk: [], custom: [], had: [], noru: [], bad: [] };
    items.forEach(x => { if (x.bad) r.bad.push(x.bad); else r[OWN.take(x.w, x.ru, x.py)].push(x.w); });
    Store.save(); updateBadge();
    const msg = [r.hsk.length && `из HSK: ${r.hsk.map(w => w + ' (HSK ' + HSKW.levelOf(w) + ')').join(', ')}`, r.custom.length && `свои: ${r.custom.join(', ')}`, r.had.length && `уже были в повторении: ${r.had.join(', ')}`,
      r.noru.length && `нет в словаре HSK — добавьте перевод: ${r.noru.join(', ')}`, r.bad.length && `не распознано: ${r.bad.join(', ')}`].filter(Boolean).join(' · ');
    const keep = [...r.noru.map(w => w + ' — '), ...r.bad].join('\n');
    redraw(); $('#ownIn').value = keep; $('#ownMsg').textContent = msg; if (keep) $('#ownIn').focus();
  };
  $$('[data-ownx]', blk).forEach(b => b.onclick = () => { OWN.remove(b.dataset.ownx); updateBadge(); redraw(); });
  const box = () => $('#ownBox');
  const l = $('#ownLearn'); if (l) l.onclick = () => learnSession(box(), userLevel(), OWN.list().filter(w => Store.data.srs[w] && !Store.data.srs[w].reps), { tag: 'Мои слова', more: false });
  const rv = $('#ownRev'); if (rv) rv.onclick = () => { srsSession(box(), OWN.list().filter(w => Store.data.srs[w])); box().scrollIntoView({ behavior: 'smooth' }); };
}

/* ---------- страницы ---------- */
Object.assign(PAGES, {
  words(lv) {
    if (lv) return wordsLevelPage(+lv);
    const all = LEVELS.map(l => ({ l, s: HSKW.stats(l.id) }));
    const deck = all.reduce((a, x) => a + x.s.deck, 0); const learned = all.reduce((a, x) => a + x.s.learned, 0);
    return `<section class="page-head"><span class="eyebrow">Словарь HSK 3.0 · ${HSKW.cumulative(9)} слов</span><h1>Слова</h1>
      <p class="lead">Полный официальный список слов HSK. Внутри уровня слова идут от самых частотных к редким. Учите порциями по 5–20 слов: карточки → проверка → интервальное повторение. У вас в повторении ${deck} слов, выучено ${learned}.</p></section>
      ${ownBlockHtml()}
      <section class="own-search"><h4 class="label">Найти слово в словаре HSK — и взять сразу</h4><input class="field" id="wSearch" placeholder="汉字, pinyin (без тонов) или слово по-русски"><div id="wFound" class="words"></div></section>
      <section class="acc">${all.map(({ l, s }) => `<div class="acc-item"><a class="acc-head" href="#/words/${l.id}"><span class="num grad">${pad2(l.id)}</span><span class="label-sm">${l.code}</span>
        <h3>${s.total} слов <small>в повторении ${s.deck} · выучено ${s.learned} · всего к ${l.code}: ${HSKW.cumulative(l.id)}</small></h3>${arrow}</a>
        <div class="wbar"><i style="width:${s.deck / s.total * 100}%"></i><b style="width:${s.learned / s.total * 100}%"></b></div></div>`).join('')}</section>`;
  },
});

function wordsLevelPage(lv) {
  const L = LEVELS.find(l => l.id === lv); if (!L) return notFound();
  const s = HSKW.stats(lv);
  return `<section class="page-head"><span class="eyebrow">Словарь · ${L.code} · ${L.name}</span><h1>${s.total} слов ${L.code}</h1>
    <p class="lead">В повторении ${s.deck}, выучено ${s.learned}, новых ${s.fresh}. ${s.fresh ? `При 10 новых словах в день уровень займёт ~${Math.ceil(s.fresh / 10)} дн.` : 'Все слова уровня в работе!'}</p>
    ${(() => { const n = HSK[lv].filter(w => Store.data.own && Store.data.own[w]).length; return `<p class="muted small">${n ? `Взято заранее: ${n} ${plural(n, 'слово', 'слова', 'слов')} (отмечены значком 取). ` : ''}Слово с другого уровня или своё — <a href="#/words">«Свои слова»</a>.</p>`; })()}
    <div class="wbar big"><i style="width:${s.deck / s.total * 100}%"></i><b style="width:${s.learned / s.total * 100}%"></b></div></section>
    <section class="row">
      <label class="inline">Новых слов за раз: <select class="field" id="wN">${[5, 10, 15, 20].map(n => `<option ${n === (Store.data.profile.wordsN || 10) ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <button class="btn pill" id="wLearn" ${s.fresh ? '' : 'disabled'}>Учить новые слова ${arrow}</button>
      <button class="btn pill ghost" id="wReview" ${s.deck ? '' : 'disabled'}>Повторить слова уровня${s.due ? ` (${s.due})` : ''}</button>
      <button class="btn pill ghost" id="wTest">Тест по словам · 20</button>${trBtn()}
    </section>
    <section id="wordsBox"></section>
    <section><div class="row tabs">${[['all', 'Все'], ['new', 'Новые'], ['learning', 'Изучаются'], ['learned', 'Выучены']].map(([k, t], i) => `<button class="btn sm ghost ${i ? '' : 'on'}" data-wf="${k}">${t}</button>`).join('')}</div>
    <div class="words" id="wList"></div></section>
    <nav class="pager">${lv > 1 ? `<a href="#/words/${lv - 1}">← HSK ${lv - 1}</a>` : '<span></span>'}<a href="#/words">Все уровни</a>${lv < 9 ? `<a href="#/words/${lv + 1}">HSK ${lv + 1} →</a>` : '<span></span>'}</nav>`;
}

const wcard = w => { const st = HSKW.status(w); const own = Store.data.own && Store.data.own[w]; return `<button class="wcard w ${st}${own ? ' own' : ''}" data-w="${w}"${own ? ' title="Взято заранее — в «Своих словах»"' : ''}><span class="zh">${w}</span><span class="py">${esc(py(w))}${ruZhHtml(w)}</span><span class="ru">${esc(tr(w))}</span></button>`; };

function stripRu(s) { return s.toLowerCase().replace(/ё/g, 'е'); }

Object.assign(AFTER, {
  words(lv) {
    if (!lv) {
      ownBlockAfter();
      const inp = $('#wSearch'); const out = $('#wFound');
      const all = [...new Set(Object.keys(HSK).flatMap(l => HSK[l]))];
      inp.oninput = () => {
        const q = inp.value.trim(); if (!q) { out.innerHTML = ''; return; }
        const qp = stripTones(q); const qr = stripRu(q);
        const res = all.filter(w => w.includes(q) || (qp && stripTones(py(w)) === qp) || (qp.length > 2 && stripTones(py(w)).startsWith(qp)) || (/[а-я]/i.test(q) && stripRu(tr(w)).includes(qr))).slice(0, 60);
        out.innerHTML = res.length ? res.map(w => `<div class="wcard-wrap">${wcard(w).replace('</button>', `<i class="lv">HSK ${HSKW.levelOf(w)}</i></button>`)}${Store.data.srs[w] ? '' : `<button class="own-take" data-take="${w}" title="Учить сейчас">+ учить</button>`}</div>`).join('') : `<p class="muted">В словаре HSK не найдено.${/[\u3400-\u9fff]/.test(q) ? ' Можно добавить как своё слово — выше, в «Свои слова», с переводом.' : ''}</p>`;
        $$('[data-take]', out).forEach(b => b.onclick = () => { OWN.take(b.dataset.take); Store.save(); updateBadge(); toast(`${b.dataset.take} — в изучении`); b.remove(); const y = window.scrollY; route(); window.scrollTo(0, y); });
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
      <div class="q-body"><div class="q-zh huge">${w}</div><div class="pinyin">${esc(py(w))} ${ruZhHtml(w)}</div><div class="q-ru">${esc(tr(w))}</div>
        <div class="row"><button class="btn sm ghost" data-say="${w}">▶ Ещё раз</button>${useHtml(w)}</div></div>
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
