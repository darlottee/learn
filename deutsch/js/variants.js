/* =====================================================================
   KLAR — «Как сказать иначе»: варианты выражений B2–C2, упражнения,
   строка «Иначе» в карточке слова и подсказка о повторах в письме
   ===================================================================== */
const VAR_LV = ['B2', 'C1', 'C2'];
const lvIdx = id => LEVELS.findIndex(l => l.id === id);
function varLevel() { // уровень по умолчанию — текущий уровень ученика, но не ниже B2
  const cur = (levelOf(nextLesson()) || {}).id; return VAR_LV.includes(cur) ? cur : 'B2';
}
function varPick() { const v = Store.data.profile.varLv; return VAR_LV.includes(v) ? v : varLevel(); }
const varItems = (g, lv) => g.items.filter(it => lvIdx(it.lv) <= lvIdx(lv));
const styleTag = st => `<span class="vstyle vs-${{ р: 'r', у: 'u', н: 'n', п: 'p', ф: 'f' }[st]}">${VAR_STYLE[st]}</span>`;

function varDrillHtml(g) {
  return `<div class="vdrill doc">${g.drill.map((p, k) => typeof p === 'string' ? deHtml(p)
    : `<span class="vslot"><select class="field vsel" data-slot="${k}"><option value="">— выберите —</option>${shuffle(p.opts.map((o, i) => i)).map(i => `<option value="${i}">${esc(p.opts[i].t)}</option>`).join('')}</select><small class="vwhy"></small></span>`).join('')}</div>
    <div class="row"><button class="btn red" id="vdCheck">Проверить</button><button class="btn ghost" id="vdShow">Показать ответы</button></div><div class="vdres"></div>`;
}
function varDrillBind(g, root) {
  const slots = () => $$('.vsel', root).map(s => ({ s, p: g.drill[+s.dataset.slot] }));
  $('#vdCheck', root).onclick = () => {
    const all = slots(); if (all.some(x => x.s.value === '')) return toast('Заполните все пропуски');
    let ok = 0; all.forEach(({ s, p }) => { const o = p.opts[+s.value]; const why = s.parentNode.querySelector('.vwhy');
      s.classList.toggle('ok', o.ok); s.classList.toggle('bad', !o.ok); if (o.ok) ok++;
      why.innerHTML = o.ok ? '✓ Верно' + (p.opts.filter(x => x.ok).length > 1 ? `. Тоже подходит: ${p.opts.filter(x => x.ok && x !== o).map(x => esc(x.t)).join(' / ')}` : '') : `✗ ${esc(o.why)} Верно: ${p.opts.filter(x => x.ok).map(x => esc(x.t)).join(' / ')}`; });
    const p = pct(ok, all.length); $('.vdres', root).innerHTML = `<p class="lead">${ok} из ${all.length} верно.</p>`;
    const st = Store.data.varDone = Store.data.varDone || {}; st[g.id] = Math.max(st[g.id] || 0, p); Store.save();
    Store.addPoints('writing', ok, all.length, 'var:' + g.id);
  };
  $('#vdShow', root).onclick = () => slots().forEach(({ s, p }) => { s.value = String(p.opts.findIndex(o => o.ok)); s.classList.remove('bad'); s.classList.add('ok'); s.parentNode.querySelector('.vwhy').textContent = ''; });
}

/* тест по группе: значение (перевод среди вариантов других групп) и стиль */
const STYLE_Q = [['р', 'Только в разговоре с друзьями'], ['у', 'Устно, в эссе — осторожно'], ['н', 'Нейтрально — везде'], ['п', 'Письменный текст, эссе'], ['ф', 'Книжно, официально']];
function varQuiz(ids, lv, n) {
  const pool = ids.flatMap(id => varItems(VARIANTS.groups[id], lv).map(it => ({ it, g: VARIANTS.groups[id] })));
  const others = Object.values(VARIANTS.groups).flatMap(g => g.items.map(it => ({ it, g })));
  const qs = shuffle(pool).slice(0, n).map(({ it, g }, k) => {
    if (k % 3 === 2) { const opts = STYLE_Q.map(s => s[1]); return { type: 'mc', skill: 'vocab', prompt: `<div class="q-ru">Где уместно: <b class="hl-de">${deHtml(it.de)}</b>?</div><div class="small muted">${deHtml(it.ex)}</div>`, options: opts, answer: STYLE_Q.findIndex(s => s[0] === it.st), why: `«${it.de}» — ${VAR_STYLE[it.st]} стиль. ${it.note}` }; }
    const wrong = shuffle(others.filter(o => o.g !== g && o.it.ru !== it.ru)).reduce((a, o) => (a.length < 3 && !a.includes(o.it.ru) ? [...a, o.it.ru] : a), []);
    const opts = shuffle([it.ru, ...wrong]);
    return { type: 'mc', skill: 'vocab', prompt: `<div class="q-ru">Что значит <b class="hl-de">${deHtml(it.de)}</b>?</div><div class="small muted">${deHtml(it.ex)}</div>`, options: opts, answer: opts.indexOf(it.ru), why: `${it.de} — ${it.ru}. ${it.note} Пример: ${it.ex} — ${it.exru}` };
  });
  return qs;
}

Object.assign(PAGES, {
  variants(id) {
    const lv = varPick(); const done = Store.data.varDone || {};
    const lvChips = `<div class="lv-chips">${VAR_LV.map(l => `<button class="chip ${l === lv ? 'on' : ''}" data-vlv="${l}">${l}</button>`).join('')}</div>`;
    const g = id && VARIANTS.groups[id];
    if (g) {
      const its = varItems(g, lv); const cat = VARIANTS.cats.find(c => c.groups.includes(id)); const k = cat.groups.indexOf(id);
      return `<div class="wrap page"><section class="page-head"><span class="eyebrow">Как сказать иначе · ${esc(g.cat)}</span><h1>${esc(g.title)}</h1><p class="lead">Вместо ${esc(g.gloss)} — ${its.length} ${plural(its.length, 'вариант', 'варианта', 'вариантов')} до уровня ${lv}.</p>${lvChips}</section>
        <section class="notes"><div class="why on vwhy-top"><h5>Почему так</h5>${esc(g.why)}</div>
        <div class="vlist">${its.map(it => `<div class="vitem"><button class="play" data-say="${esc(it.de.replace(/…|\+ ?(Dat|Akk|Gen)\.?|\//g, ' '))}" aria-label="Прослушать">▶</button><div>
          <div class="vde"><b>${deHtml(it.de)}</b> <span class="vru">${esc(it.ru)}</span></div>
          <div class="vtags"><span class="tag">${it.lv}</span>${styleTag(it.st)}</div>
          <div class="small">${esc(it.note)}</div>
          <div class="vex"><button class="play sm" data-say="${esc(it.ex)}">▶</button> <span class="de">${deHtml(it.ex)}</span><div class="ru small muted">${esc(it.exru)}</div></div></div></div>`).join('')}</div>
        ${its.length < g.items.length ? `<p class="small muted">Ещё ${g.items.length - its.length} — выше уровня ${lv}: <a href="#/variants/${id}" data-vlv="C2">показать все</a></p>` : ''}
        <h2 class="n-h"><span>1</span>Замените повторы</h2><p class="muted">Выберите в каждом пропуске подходящий вариант. Часть вариантов содержит ошибку — после проверки вы увидите, почему.</p>
        ${varDrillHtml(g)}
        <h2 class="n-h"><span>2</span>Проверьте себя</h2><p class="muted">Значение и стиль вариантов этой группы.</p><div class="qbox" id="vq"></div>
        </section>
        <nav class="row" style="justify-content:space-between">${k > 0 ? `<a class="more" href="#/variants/${cat.groups[k - 1]}">← ${esc(VARIANTS.groups[cat.groups[k - 1]].title)}</a>` : '<span></span>'}<a class="more" href="#/variants">Все группы</a>${k < cat.groups.length - 1 ? `<a class="more" href="#/variants/${cat.groups[k + 1]}">${esc(VARIANTS.groups[cat.groups[k + 1]].title)} →</a>` : '<span></span>'}</nav></div>`;
    }
    const n = Object.keys(VARIANTS.groups).length;
    return `<div class="wrap"><section class="page-head"><span class="eyebrow">B2 · C1 · C2</span><h1>Как сказать иначе</h1>
      <p class="lead">Синонимы и равноценные выражения, чтобы не повторять одно и то же в эссе, на устном экзамене и в TestDaF. ${n} групп по смыслу: у каждого варианта — уровень, стиль, пояснение и пример; в конце группы — упражнение на замену повторов.</p>${lvChips}
      <p class="small muted">Слова с такой группой в карточке слова помечены строкой «Иначе». В письменных заданиях B2–C2 сайт подсвечивает слова, которые повторяются 3 раза и больше.</p></section>
      ${VARIANTS.cats.map(c => `<section><h4 class="label">${esc(c.name)}</h4><div class="glist">${c.groups.map(id => { const g = VARIANTS.groups[id]; const d = done[id];
        return `<a class="gitem" href="#/variants/${id}"><b>${esc(g.title)}${d != null ? ` <span class="${d >= 70 ? 'ok-mark' : 'muted'}">${d >= 70 ? '✓' : d + '%'}</span>` : ''}</b><span>вместо ${esc(g.gloss)}: ${varItems(g, lv).slice(-3).map(it => esc(it.de)).join(' · ')}</span></a>`; }).join('')}</div></section>`).join('')}
      <section class="split2"><h2>Смешанный тест</h2><div><p>12 вопросов по всем группам вашего уровня: значение и стиль.</p><div class="qbox" id="vq"></div></div></section></div>`;
  }
});
AFTER.variants = id => {
  $$('[data-vlv]').forEach(b => b.onclick = e => { e.preventDefault(); Store.data.profile.varLv = b.dataset.vlv; Store.save(); route(); });
  const lv = varPick(); const g = id && VARIANTS.groups[id];
  if (g) varDrillBind(g, $('.page'));
  const ids = g ? [id] : Object.keys(VARIANTS.groups); const n = g ? Math.min(9, varItems(g, lv).length) : 12;
  const box = $('#vq'); if (box) runQuiz(box, varQuiz(ids, lv, n), { regen: () => varQuiz(ids, lv, n) });
};

/* строка «Иначе» в карточке слова */
function varPopHtml(l) {
  const ids = VAR_INDEX[l]; if (!ids) return '';
  return ids.slice(0, 2).map(id => { const g = VARIANTS.groups[id]; const alt = g.items.filter(it => it.lv !== 'A1' && it.lv !== 'A2').slice(-4);
    return `<div class="pvar"><b>Иначе:</b> ${alt.map(it => esc(it.de)).join(' · ')} <a href="#/variants/${id}">все варианты →</a></div>`; }).join('');
}

/* подсказка о повторах в письме: лемма из групп «Как сказать иначе» 3+ раз (частые служебные — 4+) */
const VAR_FREQ = new Set(['auch', 'können', 'viel', 'gut', 'sehr', 'heute', 'geben', 'machen', 'sagen', 'sollen', 'müssen']);
function varRepeats(text) {
  const cnt = {}; clauses(text).forEach(c => { const ws = wordsOf(c); ws.forEach((w, i) => { const l = lemmaIn(w, ws, i); if (l && VAR_INDEX[l]) cnt[l] = (cnt[l] || 0) + 1; }); });
  return Object.entries(cnt).filter(([l, n]) => n >= (VAR_FREQ.has(l) ? 4 : 3)).sort((a, b) => b[1] - a[1]);
}
function varHint(text, out) {
  if (!out) return; const reps = varRepeats(text);
  out.innerHTML = reps.length ? `<div class="vhint"><b>Повторы:</b> ${reps.slice(0, 4).map(([l, n]) => { const g = VARIANTS.groups[VAR_INDEX[l][0]];
    return `<div>«${esc(lemmaLabel(l))}» — ${n} ${plural(n, 'раз', 'раза', 'раз')}. Можно иначе: ${g.items.filter(it => lvIdx(it.lv) >= lvIdx('B2')).slice(0, 3).map(it => `<i>${esc(it.de)}</i>`).join(', ')} · <a href="#/variants/${g.id}" target="_blank">все варианты ↗</a></div>`; }).join('')}</div>` : '';
}
