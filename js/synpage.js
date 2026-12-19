/* =====================================================================
   ZHI — синонимы 近义词辨析 HSK 4–9: в чём разница, примеры, задания
   с «почему так» и смешанная тренировка. Данные — js/syn.js (SYN).
   ===================================================================== */
const SYN_LV = [4, 5, 6, 7, 8, 9];
function synDefaultLv() {
  const nl = nextLesson(); const lv = nl && LESSONS[nl] ? LESSONS[nl].level : 4;
  return Math.min(9, Math.max(4, lv));
}
const synQHtml = q => { const [a, b] = q.q.split('___'); return `<span class="zh">${tokHtml(a.trim())}</span><span class="syn-gap">＿＿</span><span class="zh">${tokHtml(b.trim())}</span>`; };
function synQuestions(groups) {
  return groups.flatMap(g => g.q.map(q => ({
    type: 'mc', skill: 'vocab', lesson: 'syn:' + g.id, zhOptions: true,
    prompt: `<div class="q-zh">${synQHtml(q)}</div><div class="q-sub">${esc(q.ru)}</div>`,
    options: q.o, answer: q.a, explain: `${q.q.replace(/\s+/g, '').replace('___', q.o[q.a])} — ${q.ru}`, why: q.why,
  })));
}

Object.assign(PAGES, {
  syn(level) {
    if (typeof SYN === 'undefined') return notFound();
    const lv = SYN_LV.includes(+level) ? +level : synDefaultLv();
    const groups = SYN.filter(g => g.lv === lv); const done = Store.data.synDone || {};
    return `<section class="page-head"><span class="eyebrow">近义词 · синонимы</span><h1>Как не перепутать: HSK ${lv}</h1>
      <p class="lead">В заданиях HSK 4–9 часто нужно выбрать из двух-трёх похожих слов. Здесь — чем они отличаются, примеры и упражнения с объяснением «почему так». Слова и предложения не выше уровня HSK ${lv}.</p>
      <div class="seg syn-tabs">${SYN_LV.map(l => `<a class="${l === lv ? 'on' : ''}" href="#/syn/${l}">HSK ${l} · ${SYN.filter(g => g.lv === l).length}</a>`).join('')}</div><div class="row">${trBtn()}</div></section>
      <section class="syn-list">${groups.map(g => `<details class="syn-g" id="syn-${g.id}">
        <summary><span class="syn-w zh">${g.words.map(w => `${esc(w)}<i>${esc(py(w))}</i>`).join('<b>·</b>')}</span><span class="syn-t">${esc(g.title)}</span><span class="syn-s">${done[g.id] != null ? (done[g.id] >= 80 ? '✓ ' : '') + done[g.id] + '%' : ''}</span></summary>
        <div class="syn-body">
          <div class="syn-words">${g.words.map(w => `<div class="v-row"><button class="play sm" data-say="${w}" aria-label="Прослушать">▶</button><span class="w zh" data-w="${w}">${w}</span><span class="py">${esc(py(w))}${ruZhHtml(w)}</span><span class="ru">${esc(tr(w))}</span></div>`).join('')}</div>
          <p class="syn-d">${zInline(g.d)}</p>
          <h4 class="label">Примеры</h4>
          ${g.ex.map(e => `<div class="line"><button class="play sm" data-say="${esc(e.t.replace(/\s+/g, ''))}" aria-label="Прослушать">▶</button><div><b class="zh syn-tag">${esc(e.w)}</b> <span class="zh">${tokHtml(e.t)}</span><div class="bd-py">${esc(pinyinLine(e.t))}</div><div class="bd-ru">${esc(e.ru)}</div></div></div>`).join('')}
          <h4 class="label">Выберите слово</h4>
          <div class="syn-qs" data-g="${g.id}">${g.q.map((q, i) => `<div class="mkq" data-i="${i}"><p class="zh">${synQHtml(q)}</p><p class="small muted">${esc(q.ru)}</p>
            <div class="opts zh">${shuffle(q.o.map((o, k) => k)).map(k => `<button class="opt" data-k="${k}">${esc(q.o[k])}</button>`).join('')}</div><div class="mkwhy small"></div></div>`).join('')}</div>
          <div class="syn-res small muted"></div>
        </div></details>`).join('')}</section>
      <section class="exam-block"><div><span class="eyebrow">Тренировка</span><h2>Вперемешку: HSK 4–${lv}</h2><p>12 случайных заданий из всех групп до HSK ${lv}. Ошибки попадают в статистику словаря.</p></div>
        <div class="row"><button class="btn pill" id="synMix">Начать ${arrow}</button></div></section><section id="synMixBox"></section>`;
  },
});

AFTER.syn = level => {
  if (typeof SYN === 'undefined') return;
  const lv = SYN_LV.includes(+level) ? +level : synDefaultLv();
  $$('.syn-qs').forEach(box => {
    const g = SYN.find(x => x.id === box.dataset.g); const ans = {};
    $$('.mkq', box).forEach(w => {
      const q = g.q[+w.dataset.i];
      $$('.opt', w).forEach(b => b.onclick = () => {
        if (w.dataset.done) return; w.dataset.done = 1; const k = +b.dataset.k; const ok = k === q.a; ans[w.dataset.i] = ok;
        b.classList.add(ok ? 'ok' : 'bad'); if (!ok) $$('.opt', w).find(x => +x.dataset.k === q.a).classList.add('ok');
        w.classList.add(ok ? 'ok' : 'bad'); $('.mkwhy', w).textContent = `${ok ? '✓' : '✗ Верно: ' + q.o[q.a] + '.'} ${q.why}`;
        Store.record('vocab', ok, 'syn:' + g.id);
        if (Object.keys(ans).length === g.q.length) {
          const c = Object.values(ans).filter(Boolean).length, p = pct(c, g.q.length);
          const st = Store.data.synDone = Store.data.synDone || {}; st[g.id] = Math.max(st[g.id] || 0, p); Store.save();
          const res = box.nextElementSibling; res.innerHTML = `${c} из ${g.q.length} — ${p}%. <button class="linkish" data-again>Ещё раз</button>`;
          $('[data-again]', res).onclick = () => { route(); setTimeout(() => { const d = $('#syn-' + g.id); if (d) { d.open = true; d.scrollIntoView(); } }, 50); };
        }
      });
    });
  });
  const mix = $('#synMix'); if (!mix) return;
  const gen = () => shuffle(synQuestions(SYN.filter(g => g.lv <= lv))).slice(0, 12);
  mix.onclick = () => { mix.closest('.exam-block').style.display = 'none'; runQuiz($('#synMixBox'), gen(), { passAt: 80, regen: gen }); };
};
