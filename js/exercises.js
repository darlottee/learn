/* =====================================================================
   ZHI 中 — генераторы упражнений и «прогонщик» заданий
   Каждое задание помечено навыком (reading / listening / writing /
   speaking / grammar / vocab) — так платформа видит, где трудности.
   ===================================================================== */

const NUM_PY = { 零: 'líng', 〇: 'líng', 一: 'yī', 二: 'èr', 两: 'liǎng', 三: 'sān', 四: 'sì', 五: 'wǔ', 六: 'liù', 七: 'qī', 八: 'bā', 九: 'jiǔ', 十: 'shí', 百: 'bǎi', 千: 'qiān', 万: 'wàn' };
const numPy = w => /^[零〇一二两三四五六七八九十百千万]+$/.test(w) ? [...w].map(c => NUM_PY[c]).join('') : '';
const py = w => (DICT[w] ? DICT[w][0] : numPy(w));
const tr = w => (DICT[w] ? DICT[w][1] : '');
const linePinyin = line => line.t.split(' ').filter(t => !PUNCT.test(t)).map(t => py(t) || t).join(' ');

function distractorWords(w, pool, n = 3) {
  const others = shuffle(pool.filter(x => x !== w && tr(x) !== tr(w)));
  const extra = shuffle(Object.keys(DICT).filter(x => x !== w && !pool.includes(x) && x.length > 1));
  return others.concat(extra).slice(0, n);
}

const Gen = {
  reading(id) {
    return LESSONS[id].read.map(r => ({
      type: 'mc', skill: 'reading', lesson: id, prompt: `<div class="q-ru">${esc(r.q)}</div>`,
      options: r.o, answer: r.a, why: r.why, hint: r.why ? '' : 'Перечитайте текст урока — ответ в нём.',
    }));
  },
  readerQs(text) {
    return text.q.map(r => ({ type: 'mc', skill: 'reading', lesson: 'reader:' + text.id, prompt: `<div class="q-ru">${esc(r.q)}</div>`, options: r.o, answer: r.a }));
  },
  vocab(id, n = 6) {
    const words = newWords(id).filter(w => !isName(w));
    const pool = lessonTokens(id);
    return sample(words, n).map((w, i) => {
      const d = distractorWords(w, pool);
      if (i % 2 === 0) return {
        type: 'mc', skill: 'vocab', lesson: id, words: [w],
        prompt: `<div class="q-zh big">${w}</div><div class="q-sub">Что означает это слово?</div>`,
        options: [tr(w), ...d.map(tr)], answer: 0, explain: `${w} · ${py(w)} — ${tr(w)}`,
      };
      return {
        type: 'mc', skill: 'vocab', lesson: id, words: [w], zhOptions: true,
        prompt: `<div class="q-ru">${esc(tr(w))}</div><div class="q-sub">Выберите слово</div>`,
        options: [w, ...d], answer: 0, explain: `${w} · ${py(w)} — ${tr(w)}`,
      };
    });
  },
  listening(id, n = 6) {
    const L = LESSONS[id]; const pool = lessonTokens(id);
    const words = newWords(id).filter(w => !isName(w));
    const qs = [];
    sample(words, 2).forEach(w => qs.push({
      type: 'mc', skill: 'listening', lesson: id, words: [w], audio: w,
      prompt: '<div class="q-sub">Прослушайте слово и выберите перевод</div>',
      options: [tr(w), ...distractorWords(w, pool).map(tr)], answer: 0, explain: `${w} · ${py(w)} — ${tr(w)}`,
    }));
    sample(L.text, 2).forEach(line => {
      const others = sample(L.text.filter(x => x !== line), 2);
      qs.push({
        type: 'mc', skill: 'listening', lesson: id, audio: sentenceOf(line),
        prompt: '<div class="q-sub">Прослушайте фразу. Что она значит?</div>',
        options: [line.ru, ...others.map(o => o.ru)], answer: 0, zx: line.t, zxRu: line.ru,
      });
    });
    sample(L.text, 1).forEach(line => {
      const others = sample(L.text.filter(x => x !== line), 2);
      qs.push({
        type: 'mc', skill: 'listening', lesson: id, audio: sentenceOf(line), zhOptions: true,
        prompt: '<div class="q-sub">Прослушайте и выберите, какую фразу вы услышали</div>',
        options: [sentenceOf(line), ...others.map(sentenceOf)], answer: 0, zx: line.t, zxRu: line.ru,
      });
    });
    if (L.v3) sample(L.read, 1).forEach(r => qs.push({ // как в экзамене HSK: весь диалог на слух и вопрос по нему
      type: 'mc', skill: 'listening', lesson: id, audio: L.text.map(sentenceOf).join(''),
      prompt: `<div class="q-sub">Прослушайте весь диалог и ответьте на вопрос</div><div class="q-ru">${esc(r.q)}</div>`,
      options: r.o, answer: r.a, why: r.why,
    }));
    sample(words.filter(w => w.length <= 3), 2).forEach(w => qs.push({
      type: 'dictation', skill: 'listening', lesson: id, words: [w], audio: w,
      prompt: '<div class="q-sub">Диктант: прослушайте и запишите слово иероглифами или пиньинем (тоны можно не ставить)</div>',
      answers: [w], pinyin: py(w), explain: `${w} · ${py(w)} — ${tr(w)}`,
    }));
    return shuffle(qs).slice(0, n);
  },
  writing(id, { chars = true } = {}) {
    const L = LESSONS[id]; const qs = [];
    if (chars) L.chars.slice(0, 3).forEach(c => qs.push({ type: 'hanzi', skill: 'writing', lesson: id, char: c, prompt: '<div class="q-sub">Напишите иероглиф по чертам</div>' }));
    const lines = L.text.filter(l => l.t.split(' ').filter(t => !PUNCT.test(t)).length >= 3 && l.t.split(' ').filter(t => !PUNCT.test(t)).length <= 9);
    sample(lines, 2).forEach(line => {
      const toks = line.t.split(' ').filter(t => !PUNCT.test(t));
      qs.push({ type: 'order', skill: 'writing', lesson: id, ru: line.ru, tokens: toks, answerText: toks.join(''),
        prompt: `<div class="q-sub">Соберите фразу из слов</div><div class="q-ru">${esc(line.ru)}</div>`, zx: line.t, zxRu: line.ru });
    });
    L.tr.forEach(t => qs.push({ type: 'type', skill: 'writing', lesson: id, ru: t.ru, answers: t.zh.split('|'),
      prompt: `<div class="q-sub">Переведите на китайский (иероглифами)</div><div class="q-ru">${esc(t.ru)}</div>`, zx: t.zt || segment(t.zh.split('|')[0]).join(' '), zxRu: t.ru, why: t.why }));
    if (typeof HZ !== 'undefined') {
      const upto = lessonOrder().slice(0, lessonOrder().indexOf(id) + 1);
      const seenC = new Set(upto.flatMap(x => LESSONS[x].chars)), seenW = new Set(upto.flatMap(x => lessonTokens(x)));
      let keys = Object.keys(HZ).filter(k => seenC.has(k)); if (keys.length < 8) keys = Object.keys(HZ);
      const eq = parts => parts.map(([g, m, r]) => `<span class="hp ${r === 's' ? 'snd' : 'mean'}"><b class="zh">${esc(g)}</b><i>${esc(m)}</i></span>`).join('<span class="op">+</span>');
      sample(L.chars.filter(c => HZ[c] && HZ[c].f.length > 1), 1).forEach(c => {
        const H = HZ[c]; const comps = H.f.map(x => x[0]);
        const near = keys.filter(k => k !== c && HZ[k].f.some(x => comps.includes(x[0])));
        const opts = shuffle([c, ...sample([...new Set([...sample(near, 2), ...sample(keys.filter(k => k !== c), 3)])].filter(k => k !== c), 3)]);
        qs.push({ type: 'mc', skill: 'writing', lesson: id, zhOptions: true,
          prompt: `<div class="q-sub">Соберите иероглиф из частей</div><div class="hz-eq q-eq">${eq(H.f)}<span class="op">= ?</span></div><div class="q-ru">«${esc(H.m)}»</div>`,
          options: opts, answer: opts.indexOf(c), explain: `${H.f.map(x => x[0]).join(' + ')} = ${c} ${H.py} — ${H.why}` });
      });
      const ws = [...new Set(lessonTokens(id))].filter(w => WF[w]);
      sample(ws, 1).forEach(w => {
        const F = WF[w]; let others = Object.keys(WF).filter(k => k !== w && seenW.has(k)); if (others.length < 3) others = Object.keys(WF).filter(k => k !== w && k.length === w.length);
        const opts = shuffle([w, ...sample(others, 3)]);
        qs.push({ type: 'mc', skill: 'writing', lesson: id, zhOptions: true,
          prompt: `<div class="q-sub">Соберите слово: какое слово получится?</div><div class="hz-eq q-eq">${eq(F[0])}<span class="op">= ?</span></div>`,
          options: opts, answer: opts.indexOf(w), explain: `${F[0].map(x => x[0]).join(' + ')} = ${w} — ${F[1]}` });
      });
    }
    return qs;
  },
  grammar(id) {
    return LESSONS[id].gap.map(g => ({
      type: 'mc', skill: 'grammar', lesson: id, g: g.g, zhOptions: true,
      prompt: `<div class="q-zh">${esc(g.q)}</div><div class="q-sub">${esc(g.ru)}</div>`,
      options: g.o, answer: g.a, zx: g.qt || segment(g.q.replace('___', g.o[g.a])).join(' '), zxRu: g.ru, why: g.why,
    }));
  },
  speaking(id, n = 3) {
    return sample(LESSONS[id].text, n).map(line => ({
      type: 'speak', skill: 'speaking', lesson: id, text: sentenceOf(line), pinyin: linePinyin(line), ru: line.ru,
      prompt: '<div class="q-sub">Прослушайте, затем произнесите фразу вслух</div>',
    }));
  },
  /* Итоговый тест урока — чередование всех типов (interleaving) */
  lessonTest(id) {
    const qs = [
      ...sample(this.reading(id), 2), ...sample(this.listening(id), 3),
      ...sample(this.writing(id, { chars: false }), 3), ...sample(this.grammar(id), 3), ...sample(this.vocab(id), 3),
    ];
    return interleave(qs);
  },
  levelExam(level) {
    const ids = LEVELS.find(l => l.id === level).lessons; const qs = [];
    const per = Math.max(1, Math.round(4 / ids.length));
    ids.forEach(id => {
      qs.push(...sample(this.reading(id), per), ...sample(this.listening(id), per), ...sample(this.writing(id, { chars: false }), per),
        ...sample(this.grammar(id), per), ...sample(this.vocab(id), per));
    });
    return interleave(sample(qs, Math.min(qs.length, 22)));
  },
  /* Адаптивная сессия: ошибки + слабый навык + проблемная грамматика + смешанное */
  adaptive() {
    const studied = studiedLessons();
    const qs = [];
    Store.data.mistakes.slice(0, 5).forEach(m => qs.push(m.q));
    const weak = Store.weakest();
    const bySkill = (sk, id) => sk === 'reading' ? this.reading(id) : sk === 'listening' ? this.listening(id) : sk === 'writing' ? this.writing(id, { chars: false }) : this.speaking(id, 2);
    if (weak) studied.forEach(id => qs.push(...sample(bySkill(weak.k, id), 2)));
    const gErr = Object.entries(Store.data.grammarErr).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
    studied.forEach(id => qs.push(...this.grammar(id).filter(q => gErr.includes(q.g)).slice(0, 2)));
    studied.forEach(id => qs.push(...sample([...this.vocab(id, 2), ...this.listening(id, 2)], 2)));
    const uniq = []; const seen = new Set();
    qs.forEach(q => { const k = Store.qKey(q); if (!seen.has(k)) { seen.add(k); uniq.push(q); } });
    return interleave(uniq.slice(0, 15));
  },
  skillDrill(skill) {
    const studied = studiedLessons(); const qs = [];
    studied.forEach(id => {
      if (skill === 'reading') qs.push(...this.reading(id));
      if (skill === 'listening') qs.push(...this.listening(id, 4));
      if (skill === 'writing') qs.push(...this.writing(id));
      if (skill === 'speaking') qs.push(...this.speaking(id, 2));
      if (skill === 'grammar') qs.push(...this.grammar(id));
      if (skill === 'vocab') qs.push(...this.vocab(id, 4));
    });
    return sample(qs, 10);
  },
  /* Тест на определение уровня: по 3 задания на уровень, от простого к сложному */
  placement() {
    const qs = [];
    LEVELS.filter(l => l.lessons.length).forEach(lv => {
      const ids = lv.lessons;
      const pick = ids[Math.floor(Math.random() * ids.length)];
      const g = sample(this.grammar(pick), 2); const v = sample(this.vocab(ids[(ids.indexOf(pick) + 1) % ids.length], 2), 1);
      [...g, ...v].forEach(q => qs.push({ ...q, plevel: lv.id }));
    });
    return qs;
  },
  mixed() {
    const qs = []; studiedLessons().forEach(id => qs.push(...this.lessonTest(id)));
    return interleave(sample(qs, 12));
  },
};

function studiedLessons() {
  const ids = lessonOrder().filter(id => Store.data.lessons[id] || Store.data.stats[id]);
  return ids.length ? ids : [lessonOrder()[0]];
}
/* Перемешиваем так, чтобы два задания одного навыка не шли подряд, когда это возможно */
function interleave(qs) {
  const groups = {}; shuffle(qs).forEach(q => (groups[q.skill] = groups[q.skill] || []).push(q));
  const out = []; let last = null;
  while (out.length < qs.length) {
    const keys = Object.keys(groups).filter(k => groups[k].length).sort((a, b) => groups[b].length - groups[a].length);
    const k = keys.find(x => x !== last) || keys[0];
    out.push(groups[k].shift()); last = k;
  }
  return out;
}

/* =====================================================================
   Runner — показывает задания по одному: ответ → проверка → разбор
   ===================================================================== */
function runQuiz(root, questions, opts = {}) {
  let i = 0; const results = [];
  const state = {};

  const render = () => {
    if (i >= questions.length) return finish();
    const q = questions[i];
    state.q = q; state.checked = false; state.order = []; state.hanziResult = null; state.speakResult = null;
    const skillName = SKILLS[q.skill] ? SKILLS[q.skill].ru : EXTRA_SKILLS[q.skill];
    root.innerHTML = `
      <div class="quiz">
        <div class="quiz-top"><span class="tag">${skillName}</span><span class="muted">${pad2(i + 1)} / ${pad2(questions.length)}</span></div>
        <div class="bar"><i style="width:${i / questions.length * 100}%"></i></div>
        <div class="q-body">
          ${q.audio ? `<button class="play" data-say="${esc(q.audio)}" aria-label="Прослушать">▶</button>` : ''}
          ${q.prompt || ''}
          <div class="q-input"></div>
        </div>
        <div class="q-feedback"></div>
        <div class="q-actions"><button class="btn primary" id="qCheck">Проверить</button><button class="btn ghost" id="qGive">Не помню — показать ответ</button></div>
      </div>`;
    const inp = $('.q-input', root);
    if (q.type === 'mc') {
      const idx = shuffle(q.options.map((_, k) => k));
      inp.innerHTML = `<div class="opts ${q.zhOptions ? 'zh' : ''}">${idx.map(k => `<button class="opt" data-k="${k}">${esc(q.options[k])}</button>`).join('')}</div>`;
      $$('.opt', inp).forEach(b => b.onclick = () => { if (state.checked) return; $$('.opt', inp).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); });
    } else if (q.type === 'type' || q.type === 'dictation') {
      inp.innerHTML = `<input class="field zh" id="qText" autocomplete="off" placeholder="${q.type === 'dictation' ? '汉字 или pinyin' : 'Наберите иероглифы (китайская раскладка)'}">`;
      setTimeout(() => $('#qText', root) && $('#qText', root).focus(), 50);
      $('#qText', root).onkeydown = e => { if (e.key === 'Enter') $('#qCheck', root).click(); };
    } else if (q.type === 'order') {
      const pool = shuffle(q.tokens.map((t, k) => ({ t, k })));
      inp.innerHTML = `<div class="order-ans"></div><div class="order-pool">${pool.map(p => `<button class="chip" data-k="${p.k}">${p.t}</button>`).join('')}</div>`;
      const ans = $('.order-ans', inp);
      $$('.order-pool .chip', inp).forEach(b => b.onclick = () => {
        if (state.checked) return;
        if (b.classList.contains('used')) return; b.classList.add('used');
        state.order.push(+b.dataset.k);
        const c = document.createElement('button'); c.className = 'chip in'; c.textContent = b.textContent;
        c.onclick = () => { if (state.checked) return; state.order.splice(state.order.indexOf(+b.dataset.k), 1); b.classList.remove('used'); c.remove(); };
        ans.appendChild(c);
      });
    } else if (q.type === 'hanzi') {
      inp.innerHTML = `<div class="hanzi-wrap"><div id="hz"></div><div class="hz-info"><div class="q-zh big">${q.char}</div><div>${py(q.char)} — ${esc(tr(q.char))}</div>
        <button class="btn ghost sm" id="hzShow">Показать порядок черт</button><button class="btn ghost sm" id="hzQuiz">Написать заново</button></div></div>`;
      $('#qCheck', root).textContent = 'Пропустить';
      mountHanzi(root, q.char, r => { state.hanziResult = r; $('#qCheck', root).textContent = 'Проверить'; });
    } else if (q.type === 'speak') {
      inp.innerHTML = `<div class="speak">
        <div class="q-zh big">${esc(q.text)}</div><div class="pinyin">${esc(q.pinyin)} ${ruPyHtml(q.pinyin)}</div><div class="muted">${esc(q.ru)}</div>
        <div class="row"><button class="btn ghost" data-say="${esc(q.text)}">▶ Образец</button>
        ${Audio.canListen() ? '<button class="btn ghost" id="rec">● Распознать мою речь</button>' : ''}
        ${Audio.canRecord() ? '<button class="btn ghost" id="mine">🎙 Записать себя</button>' : ''}</div>
        <div class="mine-play"></div>
        <div class="heard"></div>
        <div class="self muted">${Audio.canListen() ? 'Нет микрофона? Оцените себя честно:' : 'Запишите себя, сравните с образцом и оцените честно:'}
          <button class="btn sm ghost" data-self="1">Получилось</button><button class="btn sm ghost" data-self="0">Не получилось</button></div></div>`;
      const recBtn = $('#rec', root);
      if (recBtn) recBtn.onclick = async () => {
        recBtn.textContent = '● Слушаю…';
        try {
          const alts = await Audio.listen();
          const best = alts.map(a => ({ a, s: similarity(normZh(a), normZh(q.text)) })).sort((x, y) => y.s - x.s)[0];
          recBtn.textContent = '● Распознать ещё раз';
          if (!best) { $('.heard', inp).innerHTML = '<span class="bad">Ничего не услышала — попробуйте ещё раз.</span>'; return; }
          state.speakResult = best.s >= 0.7;
          $('.heard', inp).innerHTML = `Распознано: <b class="zh">${esc(best.a)}</b> · совпадение <b>${Math.round(best.s * 100)}%</b>`;
        } catch (e) { recBtn.textContent = '● Распознать мою речь'; toast('Не удалось включить микрофон'); }
      };
      const mineBtn = $('#mine', root); let active = null;
      if (mineBtn) mineBtn.onclick = async () => {
        if (active) { mineBtn.disabled = true; active.stop(); return; }
        try {
          active = await Audio.recorder(10000); mineBtn.textContent = '■ Остановить запись';
          active.done.then(blob => {
            active = null; mineBtn.disabled = false; mineBtn.textContent = '🎙 Записать ещё раз';
            $('.mine-play', inp).innerHTML = `<span class="muted small">Ваша запись:</span> <audio controls src="${URL.createObjectURL(blob)}"></audio> <button class="btn sm ghost" data-say="${esc(q.text)}">▶ Образец</button>`;
          });
        } catch (e) { toast('Нет доступа к микрофону'); }
      };
      $$('[data-self]', inp).forEach(b => b.onclick = () => { state.speakResult = b.dataset.self === '1'; $$('[data-self]', inp).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); });
    }
    if (q.audio) setTimeout(() => Audio.say(q.audio), 250);
    $('#qCheck', root).onclick = () => check(false);
    $('#qGive', root).onclick = () => check(true); // ответ и «почему так» всегда доступны; засчитывается как ошибка и уходит в повторение
  };

  const check = (giveUp) => {
    const q = state.q;
    if (state.checked) { i++; return render(); }
    let ok = false; let given = '';
    if (giveUp) {
      if (q.type === 'mc') $$('.opt', root).forEach(b => { if (+b.dataset.k === q.answer) b.classList.add('ok'); });
    } else if (q.type === 'mc') {
      const sel = $('.opt.sel', root); if (!sel) return toast('Выберите вариант');
      ok = +sel.dataset.k === q.answer; given = q.options[+sel.dataset.k];
      $$('.opt', root).forEach(b => { if (+b.dataset.k === q.answer) b.classList.add('ok'); else if (b === sel) b.classList.add('bad'); });
    } else if (q.type === 'type') {
      given = $('#qText', root).value; if (!given.trim()) return toast('Введите ответ');
      ok = q.answers.some(a => normZh(a) === normZh(given));
    } else if (q.type === 'dictation') {
      given = $('#qText', root).value; if (!given.trim()) return toast('Введите ответ');
      ok = q.answers.some(a => normZh(a) === normZh(given)) || stripTones(given) === stripTones(q.pinyin);
    } else if (q.type === 'order') {
      if (state.order.length < q.tokens.length) return toast('Используйте все слова');
      given = state.order.map(k => q.tokens[k]).join(''); ok = given === q.answerText;
    } else if (q.type === 'hanzi') {
      ok = state.hanziResult ? state.hanziResult.mistakes <= 3 : false;
    } else if (q.type === 'speak') {
      if (state.speakResult === null) return toast('Запишите себя или оцените самостоятельно');
      ok = state.speakResult;
    }
    state.checked = true; const gb = $('#qGive', root); if (gb) gb.style.display = 'none';
    results.push({ q, ok, given });
    if (!opts.noRecord) {
      Store.record(q.skill, ok, q.lesson, { g: q.g, words: q.words, q: (q.type === 'hanzi' || q.type === 'speak') ? null : q });
      if (q.type === 'hanzi' && !ok) Store.addMistake(q, q.lesson, q.skill);
    }
    if (opts.onAnswer) opts.onAnswer(q, ok);
    const fb = $('.q-feedback', root);
    const gl = q.g ? GRAMMAR.find(x => x.id === q.g) : null;
    const correct = q.type === 'mc' ? q.options[q.answer] : q.type === 'order' ? q.answerText : q.type === 'type' || q.type === 'dictation' ? q.answers[0] + (q.pinyin ? ' · ' + q.pinyin : '') : '';
    fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}">
      <b>${ok ? 'Верно' : giveUp ? 'Ответ (вернётся в повторении)' : 'Ошибка'}</b>
      ${!ok && correct && !q.zx ? `<div>Правильно: ${/[一-鿿]/.test(correct) ? zhAuto(correct) : esc(correct)}</div>` : !ok && q.zx && q.type === 'mc' ? `<div>Правильно: ${/[一-鿿]/.test(correct) ? zhAuto(correct) : esc(correct)}</div>` : ''}
      ${q.zx ? zhRich(q.zx, q.zxRu) : q.explain ? `<div class="muted zh">${esc(q.explain)}</div>` : ''}
      ${q.why ? `<div class="why"><b>Почему так:</b> ${zhAuto(q.why)}</div>` : ''}
      ${!ok && gl ? `<div>Повторите тему: <a href="#/grammar/${gl.id}" target="_blank">${esc(gl.title)} ↗</a></div>` : ''}
      ${!ok && q.hint ? `<div class="muted">${esc(q.hint)}</div>` : ''}
    </div>`;
    $('#qCheck', root).textContent = i + 1 < questions.length ? 'Далее →' : 'Результат';
  };

  const finish = () => {
    const c = results.filter(r => r.ok).length; const p = pct(c, results.length) || 0;
    const by = {};
    results.forEach(r => { by[r.q.skill] = by[r.q.skill] || { c: 0, t: 0 }; by[r.q.skill].t++; if (r.ok) by[r.q.skill].c++; });
    const errs = results.filter(r => !r.ok);
    root.innerHTML = `<div class="quiz result">
      <div class="huge-num">${p}<small>%</small></div>
      <p class="lead">${opts.passAt ? (p >= opts.passAt ? 'Пройдено.' : `Нужно ${opts.passAt}% — попробуйте ещё раз после повторения.`) : `${c} из ${results.length} верно.`}</p>
      <div class="skill-row">${Object.entries(by).map(([k, v]) => `<div><span>${SKILLS[k] ? SKILLS[k].ru : EXTRA_SKILLS[k]}</span><b>${pct(v.c, v.t)}%</b></div>`).join('')}</div>
      ${errs.length ? `<h4>Разбор ошибок</h4><ul class="errs">${errs.map(r => `<li><span class="tag">${SKILLS[r.q.skill] ? SKILLS[r.q.skill].ru : EXTRA_SKILLS[r.q.skill]}</span> ${r.q.prompt ? r.q.prompt.replace(/<[^>]+>/g, ' ') : ''} ${r.q.char || ''} ${r.q.text || ''}
        ${r.q.g ? ` · <a href="#/grammar/${r.q.g}">тема ↗</a>` : ''}</li>`).join('')}</ul><p class="muted">Ошибочные слова уже поставлены в повторение на сегодня, а задания — в «Работу над ошибками».</p>` : ''}
      <div class="row"><button class="btn ghost" id="again">Пройти ещё раз</button>${opts.next ? `<a class="btn primary" href="${opts.next[1]}">${opts.next[0]}</a>` : ''}</div>
    </div>`;
    $('#again', root).onclick = () => { if (opts.regen) questions = opts.regen(); i = 0; results.length = 0; render(); };
    if (opts.onDone) opts.onDone({ pct: p, by, results });
  };
  render();
}

function similarity(a, b) { // доля совпадающих иероглифов (по LCS)
  if (!a || !b) return 0;
  const m = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let x = 1; x <= a.length; x++) for (let y = 1; y <= b.length; y++)
    m[x][y] = a[x - 1] === b[y - 1] ? m[x - 1][y - 1] + 1 : Math.max(m[x - 1][y], m[x][y - 1]);
  return m[a.length][b.length] / Math.max(a.length, b.length);
}

const HZ_BUCKETS = {};
function hanziData(c) {
  const k = c.codePointAt(0) % 48;
  HZ_BUCKETS[k] = HZ_BUCKETS[k] || fetch(`vendor/hanzi/${k}.json`).then(r => r.ok ? r.json() : Promise.reject()).catch(() => ({}));
  return HZ_BUCKETS[k].then(b => b[c] || fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${c}.json`).then(r => r.json()));
}
function mountHanzi(root, char, onDone) {
  const el = $('#hz', root); if (!el) return;
  if (!window.HanziWriter) {
    el.innerHTML = `<div class="hz-fallback zh">${char}</div><p class="muted">Модуль прописей не загрузился (нужен интернет). Напишите иероглиф на бумаге и оцените себя:</p>
      <button class="btn sm ghost" id="hzOk">Написала верно</button>`;
    $('#hzOk', root).onclick = () => onDone({ mistakes: 0 });
    return;
  }
  const w = HanziWriter.create(el, char, { width: 220, height: 220, padding: 10, showOutline: true, strokeColor: '#f4f1ea', outlineColor: '#333', drawingColor: '#f4f1ea', highlightColor: '#c8f065', radicalColor: '#e0473a', showCharacter: false, drawingWidth: 22,
    // данные черт лежат в самом проекте (vendor/hanzi, 48 пакетов) — прописи работают без внешних серверов
    charDataLoader: (c, ok, bad) => hanziData(c).then(ok, bad) });
  const quiz = () => w.quiz({ onComplete: s => onDone({ mistakes: s.totalMistakes }) });
  quiz();
  $('#hzShow', root).onclick = () => { w.cancelQuiz(); w.showCharacter(); w.animateCharacter({ onComplete: () => { w.hideCharacter(); quiz(); } }); };
  $('#hzQuiz', root).onclick = () => { w.cancelQuiz(); quiz(); };
}
