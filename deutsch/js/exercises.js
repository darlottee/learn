/* =====================================================================
   KLAR — задания: генераторы по навыкам и проигрыватель.
   У каждого задания есть «Почему так?» — короткое объяснение решения.
   ===================================================================== */
const NAMES = /^(Anna|Paul|Lena|Jonas|Mia|Ben|Frau|Herr|Müller|Schmidt|Weber|Wagner|Daria|Max|Sofia|Tom|Klara|Elif|Lukas|Emma)$/;
function ru(l) { const e = DICT[l]; return e ? e[0] : ''; }
function distractRu(l, pool, n = 3) { const o = shuffle(pool.filter(x => x !== l && ru(x) && ru(x) !== ru(l))).slice(0, n); return o; }
function lineWhy(line) { return `«${line.t}» — ${line.ru}`; }

const Gen = {
  reading(id) {
    const L = LESSONS[id];
    return (L.read || []).map(r => ({ type: 'mc', skill: 'reading', lesson: id, prompt: `<div class="q-ru">${esc(r.q)}</div>`, options: r.o, answer: r.a, why: r.why || 'Ответ — в тексте урока. Найдите фразу, где об этом сказано.' }));
  },
  vocab(id, n = 6) {
    const words = newLemmas(id).filter(w => !NAMES.test(w)); const pool = Object.keys(DICT).filter(w => !FUNC.has(w));
    return sample(words, n).map((w, i) => {
      const e = DICT[w]; const why = `${lemmaLabel(w)} — ${e[0]}${e[2] ? ' · ' + e[2] : ''}`;
      if (i % 2) { const o = shuffle([w, ...distractRu(w, pool)]); return { type: 'mc', skill: 'vocab', lesson: id, words: [w], prompt: `<div class="q-sub">Выберите немецкое слово</div><div class="q-ru">${esc(e[0])}</div>`, options: o.map(lemmaLabel), answer: o.indexOf(w), why }; }
      const o = shuffle([w, ...distractRu(w, pool)]);
      return { type: 'mc', skill: 'vocab', lesson: id, words: [w], prompt: `<div class="q-sub">Что означает слово?</div><div class="q-de">${esc(lemmaLabel(w))}</div>`, audio: w, options: o.map(ru), answer: o.indexOf(w), why };
    });
  },
  listening(id, n = 6) {
    const L = LESSONS[id]; const lines = L.text.filter(l => wordsOf(l.t).length <= 14); const qs = [];
    sample(lines, Math.ceil(n / 2)).forEach(line => {
      const others = shuffle(L.text.filter(x => x !== line)).slice(0, 3).map(x => x.ru);
      const o = shuffle([line.ru, ...others]);
      qs.push({ type: 'mc', skill: 'listening', lesson: id, audio: line.t, words: lemmasOf(line.t), prompt: '<div class="q-sub">Прослушайте фразу и выберите перевод</div>', options: o, answer: o.indexOf(line.ru), why: `Прозвучало: ${lineWhy(line)}` });
    });
    sample(lines.filter(l => wordsOf(l.t).length <= 8), Math.floor(n / 2)).forEach(line => {
      qs.push({ type: 'dictation', skill: 'listening', lesson: id, audio: line.t, answers: [line.t], words: lemmasOf(line.t), prompt: '<div class="q-sub">Диктант: прослушайте и напишите фразу по-немецки. Регистр и знаки препинания не важны; умлауты можно писать как ae / oe / ue.</div>', why: lineWhy(line) });
    });
    return qs;
  },
  writing(id) {
    const L = LESSONS[id]; const qs = [];
    sample(L.text.filter(l => { const n = wordsOf(l.t).length; return n >= 3 && n <= 10; }), 2).forEach(line => {
      const toks = wordsOf(line.t);
      qs.push({ type: 'order', skill: 'writing', lesson: id, tokens: toks, answerText: toks.join(' '), prompt: `<div class="q-sub">Соберите фразу из слов</div><div class="q-ru">${esc(line.ru)}</div>`,
        why: line.why || `${line.t}\nПорядок: ${orderWhy(line.t)}` });
    });
    (L.tr || []).forEach(t => qs.push({ type: 'type', skill: 'writing', lesson: id, answers: t.de.split('|'), prompt: `<div class="q-sub">Переведите на немецкий</div><div class="q-ru">${esc(t.ru)}</div>`, why: t.why || `Правильно: ${t.de.split('|')[0]}`, g: t.g }));
    return qs;
  },
  grammar(id) {
    return (LESSONS[id].gap || []).map(g => ({ type: 'mc', skill: 'grammar', lesson: id, g: g.g, prompt: `<div class="q-de">${deHtml(g.q)}</div><div class="q-sub">${esc(g.ru)}</div>`, options: g.o, answer: g.a, why: g.why || '' }));
  },
  speaking(id, n = 3) {
    return sample(LESSONS[id].text.filter(l => wordsOf(l.t).length <= 14), n).map(line => ({ type: 'speak', skill: 'speaking', lesson: id, text: line.t, ru: line.ru, prompt: '<div class="q-sub">Прослушайте и повторите фразу вслух</div>', why: `Следите за ударением и мелодией фразы. ${lineWhy(line)}` }));
  },
  lessonTest(id) { return interleave([...sample(this.reading(id), 2), ...sample(this.listening(id), 3), ...sample(this.writing(id), 3), ...sample(this.grammar(id), 3), ...sample(this.vocab(id), 3)]); },
  check(ids) {
    const per = Math.min(6, Math.max(1, Math.round(28 / ids.length))); const qs = [];
    ids.forEach(id => qs.push(...sample([...this.reading(id), ...this.listening(id), ...this.writing(id), ...this.grammar(id), ...this.vocab(id)], per)));
    return interleave(qs);
  },
  grammarDrill(g) {
    const own = (GRAMMAR.find(x => x.id === g) || {}).drill || [];
    const fromLessons = lessonOrder().flatMap(id => this.grammar(id)).filter(q => q.g === g);
    return shuffle([...own.map(d => ({ type: 'mc', skill: 'grammar', lesson: 'g:' + g, g, prompt: `<div class="q-de">${deHtml(d.q)}</div><div class="q-sub">${esc(d.ru || '')}</div>`, options: d.o, answer: d.a, why: d.why })), ...fromLessons]).slice(0, 12);
  },
  skillDrill(skill) {
    const ids = studiedLessons(); const qs = [];
    ids.forEach(id => { if (this[skill]) qs.push(...this[skill](id)); });
    return interleave(sample(qs, 10));
  },
  adaptive() {
    const ids = studiedLessons(); const qs = Store.data.mistakes.slice(0, 5).map(m => m.q);
    const weak = Store.weakest(); if (weak) ids.forEach(id => qs.push(...sample(this[weak.k](id), 2)));
    const gErr = Object.entries(Store.data.grammarErr).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
    ids.forEach(id => qs.push(...this.grammar(id).filter(q => gErr.includes(q.g)).slice(0, 2)));
    ids.forEach(id => qs.push(...sample(this.vocab(id, 2), 2)));
    const seen = new Set(); return interleave(qs.filter(q => { const k = Store.qKey(q); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 15));
  },
  mixed() { return interleave(sample(studiedLessons().flatMap(id => this.lessonTest(id)), 12)); },
  placement() {
    const qs = [];
    LEVELS.filter(l => l.lessons.length).forEach(lv => sample(lv.lessons.flatMap(id => this.grammar(id)), 3).forEach(q => qs.push({ ...q, plevel: lv.id })));
    return qs;
  },
};
function studiedLessons() { const ids = lessonOrder().filter(id => Store.data.lessons[id] || Store.data.stats[id]); return ids.length ? ids : [lessonOrder()[0]]; }
function interleave(qs) {
  const groups = {}; shuffle(qs).forEach(q => (groups[q.skill] = groups[q.skill] || []).push(q));
  const out = []; let last = null;
  while (out.length < qs.length) { const keys = Object.keys(groups).filter(k => groups[k].length).sort((a, b) => groups[b].length - groups[a].length); const k = keys.find(x => x !== last) || keys[0]; out.push(groups[k].shift()); last = k; }
  return out;
}
/* объяснение порядка слов для «соберите фразу» — по позиции спрягаемого глагола */
function orderWhy(s) {
  const w = wordsOf(s); const q = /\?\s*$/.test(s);
  const vi = w.findIndex((x, i) => { const l = lemmaOf(x); return l && DICT[l] && DICT[l][1] === 'V' && i < 3; });
  if (q && vi === 0) return 'вопрос без вопросительного слова — спрягаемый глагол стоит на первом месте.';
  if (q && vi === 1) return 'W-вопрос: вопросительное слово, затем сразу спрягаемый глагол (позиция 2).';
  if (vi === 1) return `спрягаемый глагол «${w[1]}» стоит на втором месте — главное правило немецкого предложения.`;
  return 'запомните фразу целиком: смотрите, где стоит спрягаемый глагол и что уходит в конец.';
}

/* ---------- проигрыватель ---------- */
function runQuiz(root, questions, opts = {}) {
  let i = 0; const results = []; const state = {};
  const render = () => {
    if (i >= questions.length) return finish();
    const q = questions[i]; Object.assign(state, { q, checked: false, order: [], speak: null });
    const sk = SKILLS[q.skill] ? SKILLS[q.skill].ru : EXTRA_SKILLS[q.skill];
    root.innerHTML = `<div class="quiz">
      <div class="quiz-top"><span class="tag">${sk}</span><span class="muted small">${pad2(i + 1)} / ${pad2(questions.length)}</span></div>
      <div class="qbar"><i style="width:${i / questions.length * 100}%"></i></div>
      ${q.audio ? `<button class="play big" data-say="${esc(q.audio)}" aria-label="Прослушать">▶</button>` : ''}
      ${q.prompt || ''}<div class="q-input"></div>
      <div class="q-fb"></div>
      <div class="q-actions"><button class="btn red" id="qCheck">Проверить</button><button class="btn ghost hidden" id="qWhy">Почему так?</button><button class="btn ghost" id="qGive">Не помню — показать ответ</button></div>
      <div class="why"></div></div>`;
    const inp = $('.q-input', root);
    if (q.type === 'mc') {
      inp.innerHTML = `<div class="opts">${shuffle(q.options.map((_, k) => k)).map(k => `<button class="opt" data-k="${k}">${esc(q.options[k])}</button>`).join('')}</div>`;
      $$('.opt', inp).forEach(b => b.onclick = () => { if (state.checked) return; $$('.opt', inp).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); });
    } else if (q.type === 'type' || q.type === 'dictation') {
      inp.innerHTML = `<input class="field" id="qText" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Напишите по-немецки">`;
      $('#qText', root).onkeydown = e => { if (e.key === 'Enter') $('#qCheck', root).click(); };
    } else if (q.type === 'order') {
      const pool = shuffle(q.tokens.map((t, k) => ({ t, k })));
      inp.innerHTML = `<div class="order-ans"></div><div class="order-pool">${pool.map(p => `<button class="chip" data-k="${p.k}">${esc(p.t)}</button>`).join('')}</div>`;
      const ans = $('.order-ans', inp);
      $$('.order-pool .chip', inp).forEach(b => b.onclick = () => {
        if (state.checked || b.classList.contains('used')) return; b.classList.add('used'); state.order.push(+b.dataset.k);
        const c = document.createElement('button'); c.className = 'chip'; c.textContent = b.textContent;
        c.onclick = () => { if (state.checked) return; state.order.splice(state.order.indexOf(+b.dataset.k), 1); b.classList.remove('used'); c.remove(); };
        ans.appendChild(c);
      });
    } else if (q.type === 'speak') {
      inp.innerHTML = `<div class="speak"><div class="q-de">${deHtml(q.text)}</div><div class="muted">${esc(q.ru)}</div>
        <div class="row"><button class="btn ghost sm" data-say="${esc(q.text)}">▶ Образец</button><button class="btn ghost sm" data-slow="${esc(q.text)}">▶ Медленно</button>
        ${Audio.canListen() ? '<button class="btn ghost sm" id="rec">● Проверить моё произношение</button>' : ''}</div><div class="heard"></div>
        <div class="muted small">${Audio.canListen() ? 'Или оцените себя:' : 'Повторите вслух и оцените себя честно:'} <button class="btn sm ghost" data-self="1">Получилось</button> <button class="btn sm ghost" data-self="0">Не получилось</button></div></div>`;
      const rec = $('#rec', root);
      if (rec) rec.onclick = async () => {
        rec.textContent = '● Слушаю…';
        try { const alts = await Audio.listen(); const best = alts.map(a => ({ a, s: similarity(a, q.text) })).sort((x, y) => y.s - x.s)[0]; rec.textContent = '● Ещё раз';
          if (!best) { $('.heard', inp).innerHTML = '<span class="red">Ничего не услышала — попробуйте ещё раз.</span>'; return; }
          state.speak = best.s >= 0.7; $('.heard', inp).innerHTML = `Распознано: <b>${esc(best.a)}</b> · совпадение <b>${Math.round(best.s * 100)}%</b>`;
        } catch (e) { rec.textContent = '● Проверить моё произношение'; toast('Не удалось включить микрофон'); }
      };
      $$('[data-self]', inp).forEach(b => b.onclick = () => { state.speak = b.dataset.self === '1'; $$('[data-self]', inp).forEach(x => x.classList.remove('on')); b.classList.add('on'); });
    }
    if (q.audio) setTimeout(() => Audio.say(q.audio), 250);
    $('#qCheck', root).onclick = () => check(false);
    $('#qGive', root).onclick = () => check(true); // ответ и «почему так» всегда доступны; считается ошибкой и уходит в повторение
    $('#qWhy', root).onclick = () => $('.why', root).classList.toggle('on');
  };
  const check = (giveUp) => {
    const q = state.q;
    if (state.checked) { i++; return render(); }
    let ok = false;
    if (giveUp) { if (q.type === 'mc') $$('.opt', root).forEach(b => { if (+b.dataset.k === q.answer) b.classList.add('ok'); }); }
    else if (q.type === 'mc') { const sel = $('.opt.sel', root); if (!sel) return toast('Выберите вариант'); ok = +sel.dataset.k === q.answer; $$('.opt', root).forEach(b => { if (+b.dataset.k === q.answer) b.classList.add('ok'); else if (b === sel) b.classList.add('bad'); }); }
    else if (q.type === 'type' || q.type === 'dictation') { const g = $('#qText', root).value; if (!g.trim()) return toast('Введите ответ'); ok = q.answers.some(a => norm(a) === norm(g)); }
    else if (q.type === 'order') { if (state.order.length < q.tokens.length) return toast('Используйте все слова'); ok = norm(state.order.map(k => q.tokens[k]).join(' ')) === norm(q.answerText); }
    else if (q.type === 'speak') { if (state.speak === null) return toast('Проверьте произношение или оцените себя'); ok = state.speak; }
    state.checked = true; results.push({ q, ok }); const gb = $('#qGive', root); if (gb) gb.style.display = 'none';
    if (!opts.noRecord) Store.record(q.skill, ok, q.lesson, { g: q.g, words: q.words, q: q.type === 'speak' ? null : q });
    const correct = q.type === 'mc' ? q.options[q.answer] : q.type === 'order' ? q.answerText : (q.answers || [])[0] || '';
    $('.q-fb', root).innerHTML = `<div class="fb ${ok ? '' : 'bad'}"><b>${ok ? 'Верно' : giveUp ? 'Ответ (вернётся в повторении)' : 'Ошибка'}</b>${!ok && correct && q.type !== 'speak' ? `<div>Правильно: <b>${esc(correct)}</b></div>` : ''}
      ${!ok && q.g ? `<div class="small">Тема: <a href="#/grammar/${q.g}" target="_blank">${esc((GRAMMAR.find(x => x.id === q.g) || {}).title || '')} ↗</a></div>` : ''}</div>`;
    if (q.why) { $('#qWhy', root).classList.remove('hidden'); $('.why', root).innerHTML = `<h5>Почему так</h5>${esc(q.why).replace(/\n/g, '<br>')}`; if (!ok) $('.why', root).classList.add('on'); }
    $('#qCheck', root).textContent = i + 1 < questions.length ? 'Далее →' : 'Результат';
  };
  const finish = () => {
    const c = results.filter(r => r.ok).length; const p = pct(c, results.length) || 0; const by = {};
    results.forEach(r => { by[r.q.skill] = by[r.q.skill] || { c: 0, t: 0 }; by[r.q.skill].t++; if (r.ok) by[r.q.skill].c++; });
    const errs = results.filter(r => !r.ok);
    root.innerHTML = `<div class="quiz result"><div class="huge">${p}<small>%</small></div>
      <p class="lead">${opts.passAt ? (p >= opts.passAt ? 'Пройдено.' : `Нужно ${opts.passAt}% — повторите конспект и попробуйте ещё раз.`) : `${c} из ${results.length} верно.`}</p>
      <div class="skill-row">${Object.entries(by).map(([k, v]) => `<div><span>${SKILLS[k] ? SKILLS[k].ru : EXTRA_SKILLS[k]}</span><b>${pct(v.c, v.t)}%</b></div>`).join('')}</div>
      ${errs.length ? `<h4 class="label">Разбор ошибок</h4><ul class="errs">${errs.map(r => `<li>${esc((r.q.prompt || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() || r.q.text || '')}${r.q.why ? `<div class="muted small">${esc(r.q.why)}</div>` : ''}</li>`).join('')}</ul>` : ''}
      <div class="row"><button class="btn ghost" id="again">Пройти ещё раз</button>${opts.next ? `<a class="btn red" href="${opts.next[1]}">${opts.next[0]}</a>` : ''}</div></div>`;
    $('#again', root).onclick = () => { if (opts.regen) questions = opts.regen(); i = 0; results.length = 0; render(); };
    if (opts.onDone) opts.onDone({ pct: p, by, results });
  };
  render();
}
