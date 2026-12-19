/* =====================================================================
   KLAR — страницы и маршрутизация
   ===================================================================== */
const view = () => $('#view');
const arrow = '→';

/* ---------- немецкий текст: каждое слово кликабельно ---------- */
function deHtml(s) {
  return tokens(String(s)).map(x => x.w ? `<span class="w${lemmaOf(x.t) ? '' : ' unk'}" data-w="${esc(x.t)}">${esc(x.t)}</span>` : esc(x.t)).join('');
}
function inl(s) { // русский текст с немецкими вставками {…}
  return esc(s || '').replace(/\{([^}]+)\}/g, (_, d) => `<b class="hl-de">${/^-|-$/.test(d) ? d : deHtml(d)}</b>`).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
}
function lineHtml(l, k) {
  return `<div class="ln"><button class="play" data-say="${esc(l.t)}" aria-label="Прослушать">▶</button><div>
    <div class="de">${l.s ? `<span class="spk">${esc(l.s)}:</span>` : ''}${deHtml(l.t)}</div>
    <div class="ru">${esc(l.ru)}</div>
    <div class="tools"><button class="tg" data-ru>перевод</button><button class="tg" data-slow="${esc(l.t)}">медленно</button></div></div></div>`;
}
function textHtml(lines) {
  return `<div class="row"><button class="btn ghost sm" data-all="${esc(JSON.stringify(lines.map(l => l.t)))}">▶ Весь текст</button><button class="btn ghost sm" data-allru>Перевод всех фраз</button></div>
    <div class="text">${lines.map(lineHtml).join('')}</div>`;
}
function showWordPop(el) {
  closePop(); const f = el.dataset.w; const ctx = el.closest('.de, .q-de, .ex, .gw, td, li, p'); const l = lemmaIn(f, ...(ctx ? clauseOf(ctx.textContent, f) : [[f], 0])); const e = l && DICT[l];
  const pop = document.createElement('div'); pop.className = 'pop';
  pop.innerHTML = e ? `<div class="pw">${esc(f)} <span class="ru-tr">[${esc(l.toLowerCase() === f.toLowerCase() ? ruTr(l) : DE_RU.of(f))}]</span></div>${l.toLowerCase() !== f.toLowerCase() ? `<div class="pl">← ${esc(lemmaLabel(l))} ${ruTrHtml(l)}</div>` : e[1] && e[1] !== 'V' ? `<div class="pl">${esc(lemmaLabel(l))}</div>` : ''}
    <div class="pr">${esc(e[0])}</div>${e[2] ? `<div class="pi">${esc(e[2])}</div>` : ''}
    <div class="row"><button class="btn ghost sm" data-say="${esc(f)}">▶ ${esc(f)}</button>${trBtn()}${l !== f ? `<button class="btn ghost sm" data-say="${esc(lemmaLabel(l))}">▶ ${esc(lemmaLabel(l))}</button>` : ''}
    ${FUNC.has(l) ? '' : `<button class="btn sm ${Store.data.srs[l] ? 'ghost' : 'red'}" id="popAdd">${Store.data.srs[l] ? '✓ В повторении' : '+ В повторение'}</button>`}</div>
    ${typeof varPopHtml === 'function' ? varPopHtml(l) : ''}
    ${useBtnHtml(l)}`
    : `<div class="pw">${esc(f)}</div><div class="pr muted">Слова пока нет во встроенном словаре.</div><div class="row"><button class="btn ghost sm" data-say="${esc(f)}">▶ Звук</button></div>`;
  document.body.appendChild(pop);
  const r = el.getBoundingClientRect();
  pop.style.top = (window.scrollY + r.bottom + 8) + 'px';
  pop.style.left = Math.max(8, Math.min(window.innerWidth - pop.offsetWidth - 8, window.scrollX + r.left - 20)) + 'px';
  const ub = $('[data-use]', pop); if (ub) ub.onclick = ev => { ev.stopPropagation(); const box = $('.use-box', pop); box.hidden = !box.hidden; if (!box.innerHTML) box.innerHTML = useHtml(l); ub.classList.toggle('on', !box.hidden);
    pop.style.left = Math.max(8, Math.min(window.innerWidth - pop.offsetWidth - 8, parseFloat(pop.style.left))) + 'px'; };
  const add = $('#popAdd', pop); if (add) add.onclick = () => { SRS.add(l, 'click'); Store.save(); add.textContent = '✓ В повторении'; add.className = 'btn ghost sm'; updateBadge(); };
  Audio.say(f);
}
/* ---------- «Как используется»: примеры к трудным словам (глаголы, наречия, союзы, предлоги…) из текстов уроков ---------- */
let USE_IDX = null, WORD_LV = null;
const LV_N = id => LEVELS.findIndex(x => x.id === id);
function wordLv(l) { // уровень слова: тематический словарь урока, иначе первое появление в тексте урока
  if (!WORD_LV) { WORD_LV = {}; lessonOrder().forEach(id => { const n = LV_N(levelOf(id).id); (WORDS[id] || []).forEach(w => { if (!(w in WORD_LV)) WORD_LV[w] = n; }); }); }
  const a = useIndex()[l]; const first = a && a.length ? a[0].n : 99; return l in WORD_LV ? Math.min(WORD_LV[l], first) : first;
}
function useIndex() { // лемма → фразы уроков и заданий с переводом, по порядку курса
  if (USE_IDX) return USE_IDX; USE_IDX = {};
  const put = (t, ru, id) => { if (!t || !ru) return; const n = LV_N(levelOf(id).id); lemmasOf(t).forEach(l => (USE_IDX[l] = USE_IDX[l] || []).push({ t, ru, n })); };
  lessonOrder().forEach(id => { const L = LESSONS[id]; if (L && L.text) L.text.forEach(x => put(x.t, x.ru, id));
    if (L && L.rm) L.rm.forEach(x => put(x.de, x.ru, id)); });
  return USE_IDX;
}
const useHard = l => { const e = DICT[l]; return !!e && e[1] !== 'N' && e[1] !== 'L'; }; // все слова, кроме имён
function useList(l) { // свой пример из словаря урока — первым; затем короткие фразы не выше уровня слова
  const e = DICT[l]; const out = []; if (e && e[4] && e[5]) out.push({ t: e[4], ru: e[5] });
  const lv = wordLv(l);
  const a = (useIndex()[l] || []).filter(x => x.n <= lv && wordsOf(x.t).length <= 16).sort((x, y) => wordsOf(x.t).length - wordsOf(y.t).length);
  a.forEach(x => { if (out.length < 2 && !out.some(o => o.t === x.t)) out.push(x); }); return out;
}
function useBtnHtml(l) { return useHard(l) && useList(l).length ? `<div class="row"><button class="btn ghost sm" data-use>Как используется</button></div><div class="use-box" hidden></div>` : ''; }
function useHtml(l) { // фраза с выделенным словом, перевод по словам и целиком, озвучка
  return useList(l).map(x => {
    const words = []; clauses(x.t).forEach(c => { const ws = wordsOf(c); ws.forEach((w, i) => words.push([w, lemmaIn(w, ws, i)])); });
    let k = 0; const de = tokens(x.t).map(tk => { if (!tk.w) return esc(tk.t); const [w, lm] = words[k++] || [tk.t, lemmaOf(tk.t)]; return lm === l ? `<mark>${esc(w)}</mark>` : esc(w); }).join('');
    const ww = words.map(([w, lm]) => { const e = lm && DICT[lm]; let ru = e ? e[0].split(/[;,(]/)[0].trim() : '—'; if (/артикль/.test(ru)) ru = 'артикль'; else if (ru.length > 18) ru = ru.slice(0, 17) + '…';
      return `<span class="uw${lm === l ? ' hit' : ''}"><b>${esc(w)}</b><i>${esc(ru)}</i></span>`; }).join('');
    return `<div class="use-ex"><div class="use-de"><button class="play sm" data-say="${esc(x.t)}" aria-label="Прослушать">▶</button><span>${de}</span></div>
      <div class="use-ww">${ww}</div><div class="use-ru">${esc(x.ru)}</div></div>`;
  }).join('');
}
function closePop() { $$('.pop').forEach(p => p.remove()); }

/* транскрипция русскими буквами: одна кнопка включает её во всех словах; выбор запоминается */
const trBtn = () => `<button class="btn ghost sm tr-btn${Store.data.profile.showTr ? ' on' : ''}" data-trt title="Транскрипция русскими буквами, ударная гласная — заглавная">транскрипция</button>`;
function applyTr() { document.body.classList.toggle('show-tr', !!Store.data.profile.showTr); $$('.tr-btn').forEach(b => b.classList.toggle('on', !!Store.data.profile.showTr)); }
document.addEventListener('click', e => {
  const trt = e.target.closest('[data-trt]'); if (trt) { e.stopPropagation(); Store.data.profile.showTr = !Store.data.profile.showTr; Store.save(); applyTr(); return; }
  const say = e.target.closest('[data-say]'); if (say) { Audio.say(say.dataset.say); return; }
  const slow = e.target.closest('[data-slow]'); if (slow) { Audio.say(slow.dataset.slow, 0.6); return; }
  const all = e.target.closest('[data-all]'); if (all) { Audio.sayMany(JSON.parse(all.dataset.all)); return; }
  if (e.target.closest('[data-allru]')) { const t = e.target.closest('section, .page, .mount').querySelector('.text'); if (t) t.classList.toggle('show-ru'); e.target.classList.toggle('on'); return; }
  const tr = e.target.closest('[data-ru]'); if (tr) { tr.closest('.ln').classList.toggle('show'); tr.classList.toggle('on'); return; }
  const w = e.target.closest('.w'); if (w) { showWordPop(w); return; }
  const jump = e.target.closest('[data-jump]'); if (jump) { const t = document.getElementById(jump.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth' }); return; }
  const acc = e.target.closest('[data-acc]');
  if (acc) { const item = acc.closest('.acc-item'); const open = item.classList.contains('open'); $$('.acc-item', item.parentNode).forEach(x => x.classList.remove('open')); if (!open) { item.classList.add('open'); if (item.dataset.mount) MOUNT[item.dataset.mount](item); } return; }
  if (!e.target.closest('.pop')) closePop();
});

/* ---------- общие куски ---------- */
function pctLabel(p) { return p == null ? '—' : p + '%'; }
function lessonNo(id) { const lv = levelOf(id); return `${lv.id}.${lv.lessons.indexOf(id) + 1}`; }
function nextLesson() {
  const ids = LEVELS.map(l => l.id); const start = ids.indexOf(Store.data.profile.startLevel || 'A0');
  const order = lessonOrder().filter(id => ids.indexOf(levelOf(id).id) >= start);
  return order.find(id => !lessonFull(id)) || order[0] || lessonOrder()[0];
}
function lessonParts(id) { // части урока для процента: 4 навыка и задания (если есть); тест — отдельно, ✓ или ✗
  const st = Store.lessonState(id), L = LESSONS[id], tk = Store.data.tasks || {};
  const parts = ['reading', 'listening', 'writing', 'speaking'].map(x => st.sections[x] != null);
  if (L.tasks && L.tasks.length && typeof taskKey === 'function') parts.push(L.tasks.every((_, n) => tk[taskKey(id, n)] != null));
  return parts;
}
function lessonPct(id) { const ps = lessonParts(id); return Math.round(ps.filter(Boolean).length / ps.length * 100); }
const testOk = id => (Store.lessonState(id).test || 0) >= 70;
const testMark = id => testOk(id) ? 'тест ✓' : 'тест ✗';
const lessonFull = id => lessonPct(id) === 100 && testOk(id);
function ckptOf(id) { // контрольная точка после каждых двух уроков и в конце уровня
  const lv = levelOf(id), i = lv.lessons.indexOf(id), last = i === lv.lessons.length - 1;
  if (i % 2 === 0 && !last) return null;
  const ids = i % 2 === 1 ? lv.lessons.slice(i - 1, i + 1) : [id];
  const res = ids.map(x => (Store.data.checks[x] || []).slice(-1)[0]).filter(Boolean);
  const pct = res.length === ids.length ? Math.min(...res.map(r => r.pct)) : null;
  return { ids, last, lv, pct, href: '#/check/lessons-' + ids.join(','), label: ids.length > 1 ? `уроки ${lessonNo(ids[0])}–${lessonNo(ids[1])}` : `урок ${lessonNo(ids[0])}` };
}
function ckptCard(c) {
  const st = c.pct == null ? '' : c.pct >= 80 ? '<span class="vtag ok">✓ ' + c.pct + '%</span>' : '<span class="vtag warn">↺ ' + c.pct + '%</span>';
  return `<a class="ckpt" href="${c.href}"><small>Контрольная точка</small><b>Повторение: ${c.label}</b><span>Слова, грамматика и все четыре навыка этих уроков — чтобы ничего не забылось.</span>${st}</a>`
    + (c.last ? `<a class="ckpt fin" href="#/exam/${c.lv.id}"><small>Конец уровня</small><b>Итоговый тест ${c.lv.id}</b><span>Все темы уровня. Затем — «Что забылось на уровне?» для точечного повторения.</span></a>` : '');
}
function vidCard(id, k) {
  const L = LESSONS[id], st = Store.lessonState(id), p = lessonPct(id), m = Memory.status(id).k;
  const longest = Math.max(...L.ru.split(/[\s:—-]+/).map(w => w.length));
  const fs = Math.min(8.4, 56 / (longest * 0.68)).toFixed(2);
  const tag = m === 'forgot' || m === 'review' ? `<span class="vtag warn">↺ ${m === 'forgot' ? 'Забывается' : 'Повторить'}</span>` : lessonFull(id) ? '<span class="vtag ok">✓ Пройден полностью</span>' : nextLesson() === id ? `<span class="vtag">▶ Дальше (${p}%)</span>` : '';
  return `<a class="vid" href="#/lesson/${id}"><div class="vthumb t${k % 6}">${ART.pattern(k, 'currentColor')}
      <div class="vnum"><small>Урок</small><b>${pad2(k + 1)}</b></div><div class="vtitle" style="font-size:${fs}cqw">${esc(L.ru)}</div>
      <span class="vlv">${levelOf(id).id}</span>${tag}<span class="vdur">${esc(L.title)}</span>${p ? `<div class="vbar"><i style="width:${p}%"></i></div>` : ''}</div>
    <div class="vmeta"><span class="vava">${levelOf(id).id}</span><div><b>${esc(L.title)} — ${esc(L.ru)}</b><span>Урок ${lessonNo(id)} · ${esc(L.topic)}</span><span>${newLemmas(id).length} новых слов${extraLemmas(id).length ? ' + ' + extraLemmas(id).length + ' частотных' : ''} · ${lessonFull(id) ? '✓ пройден полностью' : (p || st.test != null ? 'пройдено ' + p + '%' + ' · ' + testMark(id) : 'не начат')}</span></div></div></a>`;
}
function gtitle(g) { const G = GRAMMAR.find(x => x.id === g); return G ? G.title : g; }
function gnoteHtml(id, num, lid) {
  const G = GRAMMAR.find(x => x.id === id); if (!G) return '';
  const rep = lid && G.in && G.in !== lid ? ` · повторение, впервые в уроке ${lessonNo(G.in)}` : '';
  return `<article class="gnote${rep ? ' g-rep' : ''}" id="gn-${id}">${num ? `<span class="gnum">${num} · ${G.level}${rep}</span>` : `<span class="gnum">${G.level}${rep}</span>`}<h3>${esc(G.title)}</h3><div class="struct">${esc(G.struct)}</div>
    <p>${inl(G.what || G.ru)}</p>
    ${G.why ? `<h4>Почему так</h4><p>${inl(G.why)}</p>` : ''}
    ${G.table ? `<table class="tbl-g">${G.table.map((r, k) => `<tr>${r.map(c => k ? `<td>${inl(c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table>` : ''}
    ${G.steps ? `<h4>Собираем фразу по шагам</h4><ol class="g-steps">${G.steps.map(s => `<li>${inl(s)}</li>`).join('')}</ol>` : ''}
    <h4>Примеры</h4>${G.ex.map(x => `<div class="ex"><button class="play" data-say="${esc(x[0])}">▶</button><div><div class="de">${deHtml(x[0])}</div><div class="ru">${esc(x[1])}</div></div></div>`).join('')}
    ${G.wrong && G.wrong.length ? `<h4>Частые ошибки</h4>${G.wrong.map(w => `<div class="gw"><span class="bad">${esc(w[0])}</span> → <span class="good">${esc(w[1])}</span><p>${inl(w[2])}</p></div>`).join('')}` : ''}
    ${G.compare ? `<h4>Не путать</h4><p>${inl(G.compare)}</p>` : ''}</article>`;
}

/* =====================================================================
   Страницы
   ===================================================================== */
const PAGES = {
  home() {
    const nl = nextLesson();
    return `<section class="hero">${ART.land()}<div class="hero-in">
        <h1>Немецкий.<br>Ясно — до C2.</h1>
        <p>От первого «Hallo» до статей о бизнесе, мозге и государстве. Каждый урок — конспект с объяснением «почему так», четыре навыка и подготовка к TestDaF.</p>
        <div class="row"><a class="btn white" href="#/lesson/${nl}">Дальше: урок ${lessonNo(nl)} (${lessonPct(nl)}%) ${arrow}</a><a class="more" href="#/testdaf">Что такое TestDaF</a></div></div></section>
      <div class="wrap">
      <section>${focusHtml()}</section>
      <section><div class="sec-head"><h2>Уровни</h2><a class="more" href="#/topics">Все темы</a></div>
        <div class="cards4">${LEVELS.map((lv, k) => { const done = lv.lessons.filter(lessonFull).length; return `<a class="rcard ${k === 7 ? 'dark' : ''}" href="#/level/${lv.id}">${ART.pattern(k)}
          <span class="n">${lv.id}</span><span class="t">${esc(lv.name)}</span><span class="d">${esc(lv.short)}</span>
          <span class="f"><span>${lv.lessons.length ? `${done}/${lv.lessons.length} уроков` : 'скоро'}</span><span>Открыть</span></span>
          ${lv.lessons.length ? `<i class="bar" style="width:${done / lv.lessons.length * 100}%"></i>` : ''}</a>`; }).join('')}
          <a class="rcard dark" href="#/testdaf">${ART.pattern(3)}<span class="n">TDN</span><span class="t">TestDaF</span><span class="d">Формат, стратегии, задания по всем четырём частям</span><span class="f"><span>Экзамен</span><span>Открыть</span></span></a></div></section>
      <section class="feature">${ART.architecture()}<div class="panel"><h2>TestDaF: цель курса</h2>
        <p>Цифровой TestDaF — четыре части: Lesen, Hören, Schreiben, Sprechen. Для большинства университетов нужен уровень TDN 4 во всех частях. Здесь — формат каждой задачи, стратегии и тренировочные задания.</p>
        <div class="lines"><a href="#/testdaf">Формат экзамена и уровни TDN</a><a href="#/testdaf/lesen">Тренировка: Lesen</a><a href="#/testdaf/hoeren">Тренировка: Hören</a></div></div></section>
      <section><div class="sec-head"><h2>Темы экзамена</h2><a class="more" href="#/topics">Все темы</a></div>
        <div class="strip">${THEMES.map((T, k) => `<a class="tcard" href="#/topic/${T.id}"><div class="ph" style="background:linear-gradient(160deg,${['#8a8d92', '#6f7277', '#9b9ea3', '#5f6267'][k % 4]},#4d5055)">${ART.pattern(k)}<b>${esc(T.de)}</b><i>${esc(T.lv)}</i></div><h4>${esc(T.name)}</h4><span>${esc(T.ru)}</span></a>`).join('')}</div></section>
      <section class="split2"><h2>Выучить отдельно то, что забыли</h2><div>
        <p>Любой урок, тема и грамматика открыты всегда. Проверка покажет, что забылось, а сводка — где чаще всего ошибки.</p>
        <div class="lines red"><a href="#/grammar">Вся грамматика A0–C2</a><a href="#/check/auto">Проверить, что забылось</a><a href="#/progress">Моя сводка</a><a href="#/reader">Тексты и статьи</a></div></div></section>
      </div>`;
  },
  welcome() {
    if (Cloud.on && !Cloud.done) { setTimeout(() => Cloud.finish(false), 10000); return `<div class="wrap welcome-box"><h1>KLAR</h1><p class="lead">Загружаю прогресс…</p></div>`; }
    const nm = Store.data.profile.name || Cloud.accountName || '';
    return `<section class="hero">${ART.land()}<div class="hero-in"><h1>Willkommen!</h1><p>Немецкий от нуля до C2 и подготовка к TestDaF.</p></div></section>
      <div class="wrap welcome-box">
        <label class="label">Как вас зовут?</label><input class="field" id="wName" placeholder="Имя и фамилия" value="${esc(nm)}">
        <h4 class="label">С чего начнём?</h4>
        <div class="start-opts">
          <button class="opt" data-start="A0"><b>С нуля</b><span>Никогда не учил(а) немецкий — алфавит, звуки, первые фразы</span></button>
          <button class="opt" data-start="test"><b>Определить уровень</b><span>Короткий тест — платформа предложит, с какого уровня начать</span></button>
          <div class="opt"><b>Я знаю свой уровень</b><div class="lv-chips">${LEVELS.map(l => `<button class="chip" data-start="${l.id}">${l.id}</button>`).join('')}</div></div>
        </div></div>`;
  },
  level(id) {
    const lv = LEVELS.find(l => l.id === id); if (!lv) return notFound();
    const gs = GRAMMAR.filter(g => g.level === id);
    return `<div class="wrap"><section class="page-head"><span class="eyebrow">Уровень ${lv.id}</span><h1>${esc(lv.name)}</h1><p class="lead">${esc(lv.desc)}</p></section>
      ${lv.lessons.length ? `<section class="vids">${lv.lessons.map((x, k) => { const c = ckptOf(x); return vidCard(x, k) + (c ? ckptCard(c) : ''); }).join('')}</section>` : `<section><p class="lead">Уроки этого уровня готовятся. Уже сейчас доступны грамматика уровня, темы и тексты.</p></section>`}
      ${lv.plan ? `<section><h4 class="label">Программа уровня</h4><div class="glist">${lv.plan.map(p => `<div class="gitem ${LESSONS[p[0]] ? '' : 'soon'}">${LESSONS[p[0]] ? `<a href="#/lesson/${p[0]}"><b>${esc(p[1])}</b></a>` : `<b>${esc(p[1])}</b>`}<span>${esc(p[2])}${LESSONS[p[0]] ? '' : ' · скоро'}</span></div>`).join('')}</div></section>` : ''}
      <section><h4 class="label">Грамматика ${lv.id}</h4><div class="glist">${gs.map(g => `<a class="gitem" href="#/grammar/${g.id}"><b>${esc(g.title)}</b><span>${esc(g.struct)}</span></a>`).join('') || '<p class="muted">—</p>'}</div></section>
      ${lv.lessons.length ? `<section class="row"><a class="btn ghost" href="#/check/level-${lv.id}">Что забылось на уровне?</a>${MOCK_MIN[lv.id] ? `<a class="btn ghost" href="#/mock/${lv.id}">Пробный экзамен с таймером</a>` : ''}${['B2', 'C1', 'C2'].includes(lv.id) ? '<a class="btn ghost" href="#/variants">Как сказать иначе</a>' : ''}<a class="btn ghost" href="#/dict/${lv.id}">Словарь уровня</a><a class="btn red" href="#/exam/${lv.id}">Тест уровня ${lv.id} ${arrow}</a></section>` : ''}</div>`;
  },
  lesson(id) {
    const L = LESSONS[id]; if (!L) return notFound();
    const st = Store.lessonState(id); st.ts = st.ts || Date.now();
    const nw = newLemmas(id); SRS.addMany(nw.filter(w => !NAMES.test(w)), id); updateBadge();
    const order = lessonOrder(); const k = order.indexOf(id); const m = Memory.status(id);
    const sec = [['cards', 'Карточки слов', 'Wörter'], ['reading', 'Чтение', 'Lesen'], ['listening', 'Слушание', 'Hören'], ['writing', 'Письмо', 'Schreiben'], ['speaking', 'Говорение', 'Sprechen'], ...(L.tasks && L.tasks.length ? [['tasks', 'Задания как на экзамене', 'Prüfung']] : []), ['test', 'Итоговый тест', 'Test']];
    return `<div class="wrap page" data-lesson="${id}">
      <section class="page-head"><span class="eyebrow">${levelOf(id).id} · Урок ${lessonNo(id)} · ${esc(L.topic)}</span><h1>${esc(L.title)}</h1><p class="lead">${esc(L.ru)}</p>
        <div class="lprog"><div class="vbar"><i style="width:${lessonPct(id)}%"></i></div><span class="small muted">${lessonFull(id) ? '✓ Урок пройден полностью' : 'Пройдено ' + lessonPct(id) + '% (чтение, слушание, письмо, говорение' + (L.tasks && L.tasks.length ? ', задания' : '') + ') · итоговый ' + testMark(id)}</span></div>
        ${m.k !== 'new' ? `<p class="small muted"><i class="mdot m-${m.k}"></i>Память: ${m.label}${Memory.days(id) != null ? ' · занимались ' + ago(Memory.days(id)) : ''} · <a href="#/check/lessons-${id}">проверить себя</a></p>` : ''}</section>
      <section class="notes">
        <h4 class="label">00 · Конспект урока</h4><p class="lead">${esc(L.scene)}</p>
        <p>В этом уроке: ${L.grammar.map(g => { const G = GRAMMAR.find(x => x.id === g); return `<a href="#gn-${g}" data-jump="gn-${g}">${esc(gtitle(g))}</a>${G && G.in && G.in !== id ? ' (повторение)' : ''}`; }).join(' · ')} и ${nw.length} новых слов. Прочитайте конспект сверху вниз: сначала грамматика, затем новые слова — прямо перед текстом, где они встретятся. Здесь объяснено всё, что будет в тексте и заданиях.</p>
        <h2 class="n-h"><span>1</span>Грамматика</h2>${L.grammar.map((g, i) => gnoteHtml(g, '1.' + (i + 1), id)).join('')}
        <h2 class="n-h"><span>2</span>Новые слова</h2>
        <div class="row">${trBtn()}</div><div class="vocab">${nw.map(w => `<div class="v-row"><button class="play" data-say="${esc(lemmaLabel(w))}">▶</button><div><b class="w" data-w="${esc(w)}">${esc(lemmaLabel(w))}</b> ${ruTrHtml(w)}<i>${esc(ru(w))}${DICT[w][2] ? ' · ' + esc(DICT[w][2]) : ''}</i></div></div>`).join('')}</div>
        <h2 class="n-h"><span>3</span>Текст урока</h2><p class="muted">Нажмите на любое слово — перевод, форма и звук. ▶ — прослушать фразу, «перевод» — увидеть перевод фразы.</p>
        ${textHtml(L.text)}
        ${typeof rmHtml === 'function' ? rmHtml(L) : ''}
        ${['B2', 'C1', 'C2'].includes(levelOf(id).id) ? '<p class="small">Чтобы не повторять одни и те же слова в письме и в устной речи: <a href="#/variants">Как сказать иначе — синонимы B2–C2</a>.</p>' : ''}
        <h2 class="n-h"><span>4</span>Шпаргалка</h2>${L.grammar.map(g => { const G = GRAMMAR.find(x => x.id === g); return G ? `<div class="gitem"><b>${esc(G.title)}</b><span>${esc(G.struct)}</span></div>` : ''; }).join('')}
      </section>
      <section class="acc">${sec.map(([key, name, de], n) => { const v = key === 'test' ? st.test : key === 'tasks' ? (L.tasks.map((t, i) => taskScore(id, i)).filter(x => x != null).length ? Math.round(L.tasks.reduce((a, t, i) => a + (taskScore(id, i) || 0), 0) / L.tasks.length) : null) : st.sections[key]; return `<div class="acc-item" data-mount="${key}" data-lesson="${id}">
        <div class="acc-head" data-acc><span class="num">${pad2(n + 1)}</span><span class="zh">${de}</span><h3>${name}</h3><span class="score">${key === 'cards' ? '' : key === 'test' ? (v == null ? '—' : v >= 70 ? '✓' : '✗') : pctLabel(v)}</span><span class="pm"></span></div>
        <div class="acc-body"><div class="mount"></div></div></div>`; }).join('')}</section>
      ${ckptOf(id) ? `<section class="ckpt-box"><h4 class="label">Контрольная точка</h4>${ckptCard(ckptOf(id))}</section>` : ''}
      <nav class="row" style="justify-content:space-between">${k > 0 ? `<a class="more" href="#/lesson/${order[k - 1]}">← Урок ${lessonNo(order[k - 1])}</a>` : '<span></span>'}<a class="more" href="#/level/${levelOf(id).id}">Все уроки ${levelOf(id).id}</a>${k < order.length - 1 ? `<a class="more" href="#/lesson/${order[k + 1]}">Урок ${lessonNo(order[k + 1])}</a>` : ''}</nav></div>`;
  },
  grammar(id) {
    if (id) {
      const G = GRAMMAR.find(x => x.id === id); if (!G) return notFound();
      const used = lessonOrder().filter(l => LESSONS[l].grammar.includes(id));
      return `<div class="wrap"><section class="page-head"><span class="eyebrow">Грамматика · ${G.level}${Store.data.grammarErr[id] ? ' · ошибок: ' + Store.data.grammarErr[id] : ''}</span><h1>${esc(G.title)}</h1></section>
        <section class="notes">${gnoteHtml(id)}<p class="small">${used.length ? 'В уроках: ' + used.map(l => `<a href="#/lesson/${l}">${lessonNo(l)} ${esc(LESSONS[l].title)}</a>`).join(' · ') : ''}</p>
        <div class="row"><a class="btn red" href="#/practice/grammar-${id}">Потренировать тему ${arrow}</a><a class="btn ghost" href="#/grammar">Вся грамматика</a></div></section></div>`;
    }
    return `<div class="wrap"><section class="page-head"><span class="eyebrow">Справочник</span><h1>Грамматика A0–C2</h1><p class="lead">Любая тема доступна в любой момент: что это, почему так, сборка по шагам, частые ошибки. Красная метка — темы, где у вас были ошибки.</p></section>
      ${LEVELS.map(l => { const gs = GRAMMAR.filter(g => g.level === l.id); return gs.length ? `<section><h4 class="label">${l.id} · ${esc(l.name)}</h4><div class="glist">${gs.map(g => `<a class="gitem" href="#/grammar/${g.id}"><b>${esc(g.title)}</b><span>${esc(g.struct)}</span>${Store.data.grammarErr[g.id] ? `<i>ошибок: ${Store.data.grammarErr[g.id]}</i>` : ''}</a>`).join('')}</div></section>` : ''; }).join('')}</div>`;
  },
  reader(id) {
    if (id === 'custom') return `<div class="wrap"><section class="page-head"><span class="eyebrow">Свой текст</span><h1>Любая статья</h1><p class="lead">Вставьте статью или абзац на немецком. Слова из словаря станут кликабельными с переводом и формой, остальные — со ссылкой на Мультитран. Каждую фразу можно прослушать.</p></section>
      <section><textarea class="field" id="cText" rows="7" placeholder="Text hier einfügen…">${esc(localStorage.getItem('klar-custom') || 'Studien zeigen, dass Schlaf für das Gehirn sehr wichtig ist. Im Schlaf werden Erinnerungen gespeichert.')}</textarea>
      <div class="row"><button class="btn red" id="cGo">Разметить текст</button></div><div id="cOut"></div></section></div>`;
    if (id) {
      const T = READER.find(r => r.id === id); if (!T) return notFound();
      return `<div class="wrap page"><section class="page-head"><span class="eyebrow">${esc(T.field)} · ${T.level}</span><h1>${esc(T.title)}</h1><p class="lead">${esc(T.ru)}</p>${T.note ? `<p class="small muted">${esc(T.note)}</p>` : ''}</section>
        <section class="notes">${textHtml(T.text)}${T.q && T.q.length ? `<div class="row"><button class="btn red" id="rQ">Проверить понимание ${arrow}</button></div><div id="rQuiz"></div>` : ''}</section></div>`;
    }
    return `<div class="wrap"><section class="page-head"><span class="eyebrow">Чтение</span><h1>Тексты и статьи</h1><p class="lead">Тексты в стиле экзамена и статьи по темам: учёба, работа, наука, общество — а на C1–C2 бизнес, нейробиология, государство и ветеринария. Каждое слово кликабельно.</p></section>
      ${LEVELS.map(l => { const rs = READER.filter(r => r.level === l.id); return rs.length ? `<section><h4 class="label">${l.id}</h4><div class="glist">${rs.map(r => `<a class="gitem" href="#/reader/${r.id}"><b>${esc(r.title)}</b><span>${esc(r.ru)} · ${esc(r.field)}</span></a>`).join('')}</div></section>` : ''; }).join('')}
      <section><h4 class="label">Настоящие статьи</h4><div class="lines red">${SOURCES.map(s => `<a target="_blank" rel="noopener" href="${s[1]}">${esc(s[0])} — ${esc(s[2])}</a>`).join('')}<a href="#/reader/custom">Вставить свою статью и разметить</a></div></section></div>`;
  },
  review() {
    const due = SRS.due(); const all = Object.entries(Store.data.srs);
    const stages = { 'новое': 0, 'изучается': 0, 'закрепляется': 0, 'выучено': 0 }; all.forEach(([, c]) => stages[SRS.stage(c)]++);
    return `<div class="wrap"><section class="page-head"><span class="eyebrow">Интервальное повторение</span><h1>Повторение</h1><p class="lead">${due.length ? `Сегодня к повторению: ${due.length}` : 'На сегодня всё повторено.'}</p></section>
      <section class="tdn" style="grid-template-columns:repeat(4,1fr)">${Object.entries(stages).map(([k, v]) => `<div><b>${v}</b><span class="muted">${k}</span></div>`).join('')}</section>
      <section id="srsBox"></section>
      <section><h4 class="label">Колода (${all.length})</h4><p>${all.sort((a, b) => a[1].due - b[1].due).slice(0, 300).map(([w, c]) => `<span class="chip w" data-w="${esc(w)}">${esc(lemmaLabel(w))} <small class="muted">${SRS.stage(c)}</small></span>`).join(' ') || '<span class="muted">Колода пустая — откройте первый урок.</span>'}</p></section></div>`;
  },
  practice(mode) {
    let t = { adaptive: 'Адаптивная тренировка', mistakes: 'Работа над ошибками', mixed: 'Смешанная практика' }[mode];
    if (mode.startsWith('skill-')) t = 'Тренировка: ' + SKILLS[mode.slice(6)].ru;
    if (mode.startsWith('grammar-')) t = gtitle(mode.slice(8));
    const m = mode.match(/^topic-(\w+)-(\w+)$/); if (m) t = `${(themeOf(m[1]) || {}).name}: ${SKILLS[m[2]].ru}`;
    return `<div class="wrap"><section class="page-head"><span class="eyebrow">Практика</span><h1>${esc(t || 'Практика')}</h1></section><section id="practiceBox"></section></div>`;
  },
  exam(lv) {
    const L = LEVELS.find(l => l.id === lv); if (!L || !L.lessons.length) return notFound();
    return `<div class="wrap"><section class="page-head"><span class="eyebrow">Тест уровня</span><h1>${L.id} · ${esc(L.name)}</h1><p class="lead">Задания из всех уроков уровня вперемешку. Проходной балл — 75%.${MOCK_MIN[L.id] ? ` Хотите в формате настоящего экзамена, по модулям и со временем? — <a href="#/mock/${L.id}">пробный экзамен с таймером</a>.` : ''}</p></section><section id="examBox"><button class="btn red" id="startExam">Начать ${arrow}</button></section></div>`;
  },
  placement() { return `<div class="wrap"><section class="page-head"><span class="eyebrow">Тест на уровень</span><h1>Определим ваш уровень</h1><p class="lead">Задания идут от A0 к C2. Не знаете — выбирайте наугад. Результат не влияет на статистику.</p></section><section id="placeBox"></section></div>`; },
  profile() {
    const p = Store.data.profile;
    return `<div class="wrap"><section class="page-head"><span class="eyebrow">Профиль</span><h1>${esc(p.name || 'Профиль')}</h1></section>
      <section class="welcome-box" style="padding-top:0">
        <label class="label">Имя</label><input class="field" id="pName" value="${esc(p.name)}">
        <label class="label">Стартовый уровень</label><div class="lv-chips">${LEVELS.map(l => `<button class="chip ${p.startLevel === l.id ? 'on' : ''}" data-lv="${l.id}">${l.id}</button>`).join('')}</div>
        <label class="label">Скорость речи: <b id="rateV">${p.rate}</b></label><input type="range" id="pRate" min="0.6" max="1.2" step="0.05" value="${p.rate}" style="width:100%">
        <div class="row"><button class="btn red" id="pSave">Сохранить</button><button class="btn ghost" data-say="Guten Tag! Ich bin Ihre Deutschlehrerin.">▶ Проверить голос</button></div>
        <label class="label">Голос</label><div id="pVoiceBox">${voiceBoxHtml()}</div>
        <h4 class="label">Резервная копия</h4><p class="small muted">Прогресс хранится на этом устройстве. Файл переносит его на другое.</p>
        <div class="row"><button class="btn ghost" id="pExport">Скачать прогресс</button><label class="btn ghost">Загрузить прогресс<input type="file" id="pImport" accept=".json" hidden></label><button class="btn ghost" id="pReset">Сбросить всё</button></div>
      </section></div>`;
  },
};
function notFound() { return '<div class="wrap"><section class="page-head"><h1>Не найдено</h1><a class="more" href="#/">На главную</a></section></div>'; }

/* ---------- разделы урока ---------- */
const MOUNT = {
  cards(item) {
    const id = item.dataset.lesson; const m = $('.mount', item);
    const ws = newLemmas(id).filter(w => !NAMES.test(w));
    m.innerHTML = `<p class="muted">Слова урока (${ws.length}): нажмите слово — услышите его, ▶ у примера — фразу целиком.</p>${wordTable(ws, id)}
      <h4 class="label">Карточки</h4><p class="muted">Слово → вспомните перевод → откройте → оцените себя. Оценка решает, когда слово вернётся.</p><div class="cbox"></div>${freqBlock(id)}`;
    flashSession($('.cbox', m), ws, id); bindFreq(m, id);
  },
  reading(item) {
    const id = item.dataset.lesson; const L = LESSONS[id]; const m = $('.mount', item);
    m.innerHTML = `${textHtml(L.text)}<div class="row"><button class="btn red" id="rq">Вопросы на понимание ${arrow}</button></div><div class="qbox"></div>`;
    $('#rq', m).onclick = () => runQuiz($('.qbox', m), Gen.reading(id), { onDone: r => { Store.setSection(id, 'reading', r.pct); refresh(item, r.pct); }, regen: () => Gen.reading(id) });
  },
  listening(item) {
    const id = item.dataset.lesson; const m = $('.mount', item);
    m.innerHTML = `<p class="muted">Сначала слушайте, текст не подсматривайте. ▶ повторяет звук.</p><div class="qbox"></div>`;
    runQuiz($('.qbox', m), Gen.listening(id), { onDone: r => { Store.setSection(id, 'listening', r.pct); refresh(item, r.pct); }, regen: () => Gen.listening(id) });
  },
  writing(item) {
    const id = item.dataset.lesson; const m = $('.mount', item);
    m.innerHTML = `<p class="muted">Сборка фраз и перевод на немецкий. Умлауты можно писать как ae / oe / ue, ß — как ss.</p><div class="qbox"></div>`;
    runQuiz($('.qbox', m), Gen.writing(id), { onDone: r => { Store.setSection(id, 'writing', r.pct); refresh(item, r.pct); }, regen: () => Gen.writing(id) });
  },
  speaking(item) {
    const id = item.dataset.lesson; const m = $('.mount', item); const prompt = gptPrompt(id); const log = Store.data.speak[id] || [];
    m.innerHTML = `<h4 class="label">Шаг 1 · Повторяйте за диктором</h4><div class="qbox"></div>
      <h4 class="label">Шаг 2 · Разговор с ChatGPT по уроку</h4><p class="muted">Скопируйте промт в ChatGPT (лучше в голосовом режиме). В конце он поставит «ИТОГ: X/10» — внесите оценку.</p>
      <textarea class="field prompt" readonly rows="10">${esc(prompt)}</textarea>
      <div class="row"><button class="btn red" data-copy>Скопировать промт</button><a class="btn ghost" target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(prompt)}">Открыть в ChatGPT ↗</a></div>
      <div class="row"><input class="field" type="number" min="0" max="10" step="0.5" id="gs" style="width:90px" placeholder="0–10"><button class="btn ghost" id="gsSave">Сохранить оценку</button></div>
      <p class="small muted">${log.length ? 'Разговоры: ' + log.map(x => `${new Date(x.ts).toLocaleDateString('ru-RU')} — ${x.score}/10`).join(' · ') : 'Разговоров по уроку пока не было.'}</p>`;
    runQuiz($('.qbox', m), Gen.speaking(id), { onDone: r => { Store.setSection(id, 'speaking', r.pct); refresh(item, r.pct); }, regen: () => Gen.speaking(id) });
    bindPrompt(m, prompt, id, () => MOUNT.speaking(item));
  },
  test(item) {
    const id = item.dataset.lesson; const m = $('.mount', item); const order = lessonOrder(); const nx = order[order.indexOf(id) + 1];
    m.innerHTML = `<p class="muted">Все навыки вперемешку. Проходной балл — 70%.</p><div class="qbox"></div>`;
    runQuiz($('.qbox', m), Gen.lessonTest(id), { passAt: 70, regen: () => Gen.lessonTest(id), next: nx ? ['Следующий урок →', '#/lesson/' + nx] : null,
      onDone: r => { const st = Store.lessonState(id); st.test = Math.max(st.test || 0, r.pct); if (r.pct >= 70) st.done = true; Memory.passed(id, r.pct); Store.save(); const sc = $('.score', item); if (sc) sc.textContent = st.test >= 70 ? '✓' : '✗'; } });
  },
};
function refresh(item, p) { const s = $('.score', item); if (s) s.textContent = p + '%'; }
function bindPrompt(m, prompt, key, again) {
  $('[data-copy]', m).onclick = () => navigator.clipboard.writeText(prompt).then(() => toast('Промт скопирован'), () => { const t = $('.prompt', m); t.select(); document.execCommand('copy'); toast('Промт скопирован'); });
  const sv = $('#gsSave', m); if (sv) sv.onclick = () => {
    const v = parseFloat($('#gs', m).value); if (isNaN(v) || v < 0 || v > 10) return toast('Оценка от 0 до 10');
    Store.addPoints('speaking', v, 10, key); (Store.data.speak[key] = Store.data.speak[key] || []).push({ score: v, ts: Date.now() });
    if (LESSONS[key]) { const st = Store.lessonState(key); st.sections.speaking = Math.max(st.sections.speaking || 0, Math.round(v * 10)); }
    Store.save(); toast('Оценка сохранена'); again();
  };
}
/* частотный словарь к уроку: слова уровня сверх лексики урока, порциями по 20 */
const learnedW = w => Store.data.srs[w] && SRS.stage(Store.data.srs[w]) === 'выучено';
function freqBlock(id) {
  const xs = extraLemmas(id); if (!xs.length) return '';
  const done = xs.filter(learnedW).length;
  return `<div class="freq"><h4 class="label">Частотный словарь к уроку · ${xs.length} ${plural(xs.length, 'слово', 'слова', 'слов')}</h4>
    <p class="muted">Самые употребительные слова уровня ${levelOf(id).id} сверх лексики урока, по убыванию частоты. Учите порциями по 20 — в карточки попадают ещё не выученные слова. Выучено ${done} из ${xs.length}.</p>
    <div class="row"><button class="btn red" data-fx="cards">Карточки: 20 слов ${arrow}</button><button class="btn ghost" data-fx="list">Список слов</button></div><div class="cbox fx-box"></div><div class="fx-tab"></div></div>`;
}
function bindFreq(m, id) {
  const xs = extraLemmas(id); const c = $('[data-fx="cards"]', m), l = $('[data-fx="list"]', m); if (!c) return;
  c.onclick = () => { const fresh = xs.filter(w => !learnedW(w)); flashSession($('.fx-box', m), (fresh.length ? fresh : shuffle(xs.slice())).slice(0, 20), id); };
  l.onclick = () => { const t = $('.fx-tab', m); if (t.innerHTML) { t.innerHTML = ''; l.textContent = 'Список слов'; } else { t.innerHTML = wordTable(xs, id); l.textContent = 'Скрыть список'; } };
}
/* таблица слов: слово, перевод, пример */
function wordTable(ws, id, opts = {}) {
  return `<div class="wtab">${ws.map(w => { const e = DICT[w]; const ex = exampleOf(w, id); const c = Store.data.srs[w];
    return `<div class="wrow${opts.lock ? ' lock' : ''}" data-w="${esc(w)}"><button class="play" data-say="${esc(lemmaLabel(w))}">▶</button>
      <div class="wl"><b>${esc(lemmaLabel(w))}</b>${ruTrHtml(w)}${c ? `<i class="st st-${['новое', 'изучается', 'закрепляется', 'выучено'].indexOf(SRS.stage(c))}" title="${SRS.stage(c)}"></i>` : ''}<span class="ru">${esc(e[0])}</span>${e[2] ? `<span class="small muted">${esc(e[2])}</span>` : ''}</div>
      ${ex && !opts.lock ? `<div class="wx"><span class="de">${deHtml(ex[0])}</span>${ex[1] ? `<span class="small muted">${esc(ex[1])}</span>` : ''}</div>` : '<div></div>'}</div>`; }).join('')}</div>`;
}
/* выбор голоса: список обновляется сам, когда iPad догружает скачанные голоса */
function voiceBoxHtml() {
  const vs = Audio.voices; const cnt = {}; vs.forEach(v => cnt[v.name] = (cnt[v.name] || 0) + 1);
  const tail = v => { const u = v.voiceURI || ''; const m = u.match(/(compact|enhanced|premium|siri|eloquence)/i); return ' (' + (m ? m[1].toLowerCase() : (v.localService ? 'на устройстве' : 'онлайн') + ' · ' + (u.split(/[./:]/).filter(Boolean).slice(-2).join('.') || '?')) + ')'; };
  const lab = v => `${v.name}${cnt[v.name] > 1 ? tail(v) : ''} · ${v.lang} · ${Audio.quality(v)}`;
  return `<select class="field" id="pVoice"><option value="system" ${Audio.system || !vs.length ? 'selected' : ''}>Голос из настроек iPad (системный)</option>${vs.map((v, i) => `<option value="${i}" ${!Audio.system && Audio.voice === v ? 'selected' : ''}>${esc(lab(v))}</option>`).join('')}</select>${vs.length ? '' : '<p class="small muted">Отдельных немецких голосов браузер не показал — будет звучать голос из настроек устройства.</p>'}
    <div class="row"><button class="btn ghost" id="pVoiceRe">Обновить список голосов</button></div>
    <p class="small muted"><b>Markus или другой скачанный голос не виден в списке?</b> Выберите «Голос из настроек iPad» и поставьте нужный голос немецким по умолчанию: Настройки → Универсальный доступ → Устное содержимое → Голоса → Немецкий → отметьте Markus. Тогда приложение говорит этим голосом.</p>
    <p class="small muted">Скачали новый голос (например, Markus улучшенный)? Настройки → Универсальный доступ → Устное содержимое → Голоса → Немецкий. Затем полностью закройте Safari или приложение (смахнуть вверх) и откройте снова — голос появится здесь с пометкой «улучшенный» или «премиум». Если не появился, нажмите «Обновить список голосов».</p>
    <details class="small muted"><summary>Все немецкие голоса устройства (${vs.length})</summary>${vs.map(v => `<div>${esc(v.name)} · ${esc(v.lang)} · ${esc(v.voiceURI)}${v.localService ? '' : ' · онлайн'}</div>`).join('') || 'нет'}</details>`;
}
function voiceBoxAfter() {
  const b = $('#pVoiceBox'); if (!b) return; b.dataset.n = Audio.voices.length;
  const sel = $('#pVoice'); if (sel) sel.onchange = e => { if (e.target.value === 'system') { Audio.system = true; Audio.voice = null; Store.data.profile.voice = 'system'; } else { const v = Audio.voices[+e.target.value]; if (!v) return; Audio.system = false; Audio.voice = v; Store.data.profile.voice = Audio.key(v); } Store.save(); Audio.say('Guten Tag! So klingt diese Stimme.'); };
  $('#pVoiceRe').onclick = () => { Audio.pick(); b.innerHTML = voiceBoxHtml(); voiceBoxAfter(); toast(`Немецких голосов: ${Audio.voices.length}`); };
}
/* карточки: слово → перевод → самооценка */
function flashSession(box, list, lessonId) {
  if (!list.length) { box.innerHTML = '<p class="lead">Здесь пока пусто.</p>'; return; }
  let i = 0;
  const show = () => {
    if (i >= list.length) { box.innerHTML = `<div class="quiz"><p class="lead">Готово: ${list.length} ${plural(list.length, 'слово', 'слова', 'слов')}.</p></div>`; updateBadge(); return; }
    const w = list[i]; const e = DICT[w]; const ex = exampleOf(w, lessonId);
    box.innerHTML = `<div class="quiz"><div class="quiz-top"><span class="tag">Карточка</span><span class="muted small">${pad2(i + 1)} / ${pad2(list.length)}</span></div><div class="qbar"><i style="width:${i / list.length * 100}%"></i></div>
      <div class="row"><button class="play big" data-say="${esc(lemmaLabel(w))}">▶</button><div class="q-de" style="font-size:34px">${esc(lemmaLabel(w))} ${ruTrHtml(w)}</div>${trBtn()}</div>
      <div id="back" class="hidden"><div class="q-ru">${esc(e[0])}</div>${e[2] ? `<div class="muted">${esc(e[2])}</div>` : ''}${ex ? `<div class="ex"><button class="play" data-say="${esc(ex[0])}">▶</button><div><div class="de">${deHtml(ex[0])}</div>${ex[1] ? `<div class="ru">${esc(ex[1])}</div>` : ''}</div></div>` : ''}</div>
      <div class="q-actions" id="front"><button class="btn red" id="flip">Показать перевод</button></div>
      <div class="q-actions hidden" id="grade"><button class="btn ghost" data-g="0">Не помню</button><button class="btn ghost" data-g="1">Трудно</button><button class="btn ghost" data-g="2">Хорошо</button><button class="btn ghost" data-g="3">Легко</button></div></div>`;
    Audio.say(lemmaLabel(w));
    $('#flip', box).onclick = () => { $('#back', box).classList.remove('hidden'); $('#front', box).classList.add('hidden'); $('#grade', box).classList.remove('hidden'); };
    $$('[data-g]', box).forEach(b => b.onclick = () => { SRS.add(w, 'cards'); SRS.grade(w, +b.dataset.g); Store.record('vocab', +b.dataset.g >= 2, (Store.data.srs[w] || {}).src || 'free'); i++; show(); });
  };
  show();
}
function updateBadge() { const n = SRS.due().length; $$('.due-badge').forEach(b => { b.textContent = n; b.style.display = n ? '' : 'none'; }); const f = $('.float-pill'); if (f) f.style.display = n ? '' : 'none'; }

/* ---------- промт для ChatGPT ---------- */
function gptPrompt(id) {
  const L = LESSONS[id]; const lv = levelOf(id);
  const words = newLemmas(id).filter(w => !NAMES.test(w));
  const weakG = Object.entries(Store.data.grammarErr).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([g]) => gtitle(g));
  return `Du bist meine Deutschlehrerin und Gesprächspartnerin. Проведи со мной разговорное занятие по материалу урока. Объяснения — по-русски, разговор — по-немецки.

ОБО МНЕ: ${Store.data.profile.name}, родной язык русский, уровень ${lv.id}. Цель — сдать TestDaF (TDN 4–5).

УРОК ${lessonNo(id)}: «${L.title}» — ${L.ru} (${L.topic})
Ситуация: ${L.scene}

ЛЕКСИКА УРОКА (используй прежде всего её):
${words.map(w => `${lemmaLabel(w)} — ${ru(w)}`).join('\n')}

ГРАММАТИКА (вызови в моей речи каждую конструкцию хотя бы 2 раза):
${L.grammar.map(g => { const G = GRAMMAR.find(x => x.id === g); return G ? `- ${G.title}: ${G.struct}` : ''; }).join('\n')}

ТЕКСТ УРОКА (опора для пересказа):
${L.text.map(l => (l.s ? l.s + ': ' : '') + l.t).join('\n')}
${weakG.length ? `\nМОИ СЛАБЫЕ МЕСТА: ${weakG.join('; ')} — проверь их отдельно.\n` : ''}
ПЛАН (один вопрос за раз, жди мой ответ):
1. Разминка — 3 вопроса обо мне по теме.
2. Ролевая игра по ситуации — 8–10 реплик, ты начинаешь.
3. Пересказ текста урока (3–5 предложений).
4. Перевод — 3 фразы с русского, я перевожу устно.
5. ${['B2', 'C1', 'C2'].includes(lv.id) ? 'Мини-задание в формате TestDaF Sprechen: выскажи и обоснуй мнение (1 минута).' : 'Свободный вопрос по теме с лексикой урока.'}

ПРАВИЛА: говори в пределах уровня ${lv.id}; каждую мою ошибку: ❌ моя фраза → ✅ правильно + одна строка «почему так» по-русски (падеж, порядок слов, род, форма глагола). В текстовом режиме под репликой — перевод в скобках.

ФИНАЛ (или когда я напишу «Ende»): оценки 0–10 за грамматику, лексику, беглость, понимание; 3 главные ошибки с объяснением; 5 слов для повторения. Последней строкой строго: ИТОГ: X/10

Fang bitte jetzt an: begrüße mich und stelle die erste Frage.`;
}

/* =====================================================================
   Роутер и обработчики страниц
   ===================================================================== */
function route() {
  applyTr();
  closePop(); if ('speechSynthesis' in window) speechSynthesis.cancel();
  const parts = (location.hash.replace(/^#\/?/, '') || '').split('/'); const [p, a, b] = parts;
  let page = p && Object.prototype.hasOwnProperty.call(PAGES, p) ? p : 'home';
  if (!Store.data.profile.name && page !== 'placement') page = 'welcome';
  view().innerHTML = PAGES[page](a, b);
  const nav = { dict: 'dict', lesson: 'home', level: 'home', topic: 'topics', check: 'progress', practice: 'progress', exam: 'home', mock: 'home' }[page] || page;
  $$('.nav a').forEach(x => x.classList.toggle('active', x.dataset.p === nav));
  window.scrollTo(0, 0); updateBadge();
  AFTER[page] && AFTER[page](a, b);
}
const AFTER = {
  welcome() {
    const wn = $('#wName'); if (!wn) return;
    wn.oninput = () => { const n = wn.value.trim(); if (n) { Store.data.profile.name = n; Store.save(); } };
    $$('[data-start]').forEach(b => b.onclick = () => {
      const n = wn.value.trim(); if (!n) { toast('Введите имя'); wn.focus(); return; }
      Store.data.profile.name = n; const s = b.dataset.start;
      if (s === 'test') { Store.save(); location.hash = '#/placement'; return; }
      Store.data.profile.startLevel = s; Store.save(); location.hash = '#/lesson/' + nextLesson(); route();
    });
  },
  lesson() {},
  reader(id) {
    if (id === 'custom') {
      const go = () => { const t = $('#cText').value; try { localStorage.setItem('klar-custom', t); } catch (e) {}
        const lines = t.split(/(?<=[.!?])\s+/).filter(x => x.trim()).map(s => ({ t: s.trim(), ru: '' }));
        $('#cOut').innerHTML = `<div class="row"><button class="btn ghost sm" data-all="${esc(JSON.stringify(lines.map(l => l.t)))}">▶ Весь текст</button></div><div class="text">${lines.map(l => `<div class="ln"><button class="play" data-say="${esc(l.t)}">▶</button><div><div class="de">${deHtml(l.t)}</div><div class="tools"><button class="tg" data-slow="${esc(l.t)}">медленно</button><a class="tg" target="_blank" rel="noopener" href="https://translate.google.com/?sl=de&tl=ru&text=${encodeURIComponent(l.t)}">перевод фразы ↗</a></div></div></div>`).join('')}</div>`; };
      $('#cGo').onclick = go; go(); return;
    }
    const T = READER.find(r => r.id === id); const b = $('#rQ');
    if (T && b) b.onclick = () => runQuiz($('#rQuiz'), T.q.map(r => ({ type: 'mc', skill: 'reading', lesson: 'reader:' + T.id, prompt: `<div class="q-ru">${esc(r.q)}</div>`, options: r.o, answer: r.a, why: r.why })), {});
  },
  review() {
    const due = SRS.due();
    if (due.length) flashSession($('#srsBox'), sample(due, Math.min(due.length, 25)));
    else $('#srsBox').innerHTML = `<div class="row"><a class="btn ghost" href="#/practice/mixed">Смешанная практика ${arrow}</a></div>`;
  },
  practice(mode) {
    let gen; const m = mode.match(/^topic-(\w+)-(\w+)$/);
    if (mode === 'adaptive') gen = () => Gen.adaptive();
    else if (mode === 'mistakes') gen = () => Store.data.mistakes.slice(0, 15).map(x => x.q);
    else if (mode === 'mixed') gen = () => Gen.mixed();
    else if (mode.startsWith('skill-')) gen = () => Gen.skillDrill(mode.slice(6));
    else if (mode.startsWith('grammar-')) gen = () => Gen.grammarDrill(mode.slice(8));
    else if (m) gen = () => Gen.topic(themeOf(m[1]), m[2]);
    const qs = gen ? gen() : [];
    if (!qs.length) { $('#practiceBox').innerHTML = '<p class="lead">Здесь пока пусто — ошибок нет.</p>'; return; }
    runQuiz($('#practiceBox'), qs, { regen: gen });
  },
  exam(lv) {
    const gen = () => { const ids = LEVELS.find(l => l.id === lv).lessons; return interleave(sample(ids.flatMap(id => Gen.lessonTest(id)), 24)); };
    $('#startExam').onclick = () => runQuiz($('#examBox'), gen(), { passAt: 75, regen: gen, onDone: r => { const p = Store.data.exams[lv]; if (!p || r.pct >= p.score) { Store.data.exams[lv] = { score: r.pct, date: Date.now() }; Store.save(); } } });
  },
  placement() {
    runQuiz($('#placeBox'), Gen.placement(), { noRecord: true, onDone: r => {
      const ok = {}; r.results.forEach(x => { ok[x.q.plevel] = ok[x.q.plevel] || { c: 0, t: 0 }; ok[x.q.plevel].t++; if (x.ok) ok[x.q.plevel].c++; });
      let lv = 'A0'; LEVELS.forEach(l => { const v = ok[l.id]; if (v && v.c / v.t >= 0.67) lv = LEVELS[Math.min(LEVELS.indexOf(l) + 1, LEVELS.length - 1)].id; });
      $('#placeBox').insertAdjacentHTML('beforeend', `<div class="quiz"><p class="lead">Рекомендуем начать с уровня <b>${lv}</b>.</p><button class="btn red" id="plGo">Начать с ${lv} ${arrow}</button></div>`);
      $('#plGo').onclick = () => { Store.data.profile.startLevel = lv; Store.save(); location.hash = '#/level/' + lv; };
    } });
  },
  profile() {
    let lv = Store.data.profile.startLevel;
    $$('[data-lv]').forEach(b => b.onclick = () => { lv = b.dataset.lv; $$('[data-lv]').forEach(x => x.classList.toggle('on', x === b)); });
    $('#pRate').oninput = e => $('#rateV').textContent = e.target.value;
    voiceBoxAfter(); Audio.onChange = () => { const b = $('#pVoiceBox'); if (!b) { Audio.onChange = null; return; } if (b.dataset.n !== String(Audio.voices.length)) { b.innerHTML = voiceBoxHtml(); voiceBoxAfter(); } };
    $('#pSave').onclick = () => { Object.assign(Store.data.profile, { name: $('#pName').value.trim() || Store.data.profile.name, startLevel: lv, rate: +$('#pRate').value }); Store.save(); toast('Сохранено'); route(); };
    $('#pExport').onclick = () => Cloud.saveFile(`klar-progress-${today()}.json`, JSON.stringify(Store.data));
    $('#pImport').onchange = e => { const f = e.target.files[0]; if (f) f.text().then(t => { try { Store.data = Object.assign(Store.defaults(), JSON.parse(t)); Store.save(); toast('Прогресс загружен'); route(); } catch (err) { toast('Файл не подходит'); } }); };
    $('#pReset').onclick = async () => { if (await ask('Удалить весь прогресс?', 'Удалить')) { Store.data = Store.defaults(); Store.save(); route(); } };
  },
};

/* ---------- словарь уровня: заполняется по мере прохождения ---------- */
const lessonOpened = () => true; // словарь уровня открыт целиком, без прохождения уроков
function levelWords(lv) { return lv.lessons.map(id => [id, newLemmas(id).filter(w => !NAMES.test(w)), extraLemmas(id)]); }
function dictLevel(lvId) { return LEVELS.find(l => l.id === lvId) || levelOf(nextLesson()) || LEVELS[0]; }
Object.assign(PAGES, {
  dict(lvId) {
    const lv = dictLevel(lvId);
    const groups = levelWords(lv); const total = groups.reduce((a, g) => a + g[1].length + g[2].length, 0); const nx = groups.reduce((a, g) => a + g[2].length, 0);
    const open = groups.filter(([id]) => lessonOpened(id)); const nOpen = open.reduce((a, g) => a + g[1].length + g[2].length, 0);
    const learned = open.flatMap(g => [...g[1], ...g[2]]).filter(learnedW).length;
    return `<div class="wrap"><section class="page-head"><span class="eyebrow">Словарь уровня</span><h1>${lv.id} · ${esc(lv.name)}</h1>
      <p class="lead">Все слова уровня: ${total}, выучено ${learned}. Можно учить любой урок в любом порядке.</p>${nx ? `<p class="small muted">В том числе частотный словарь уровня — ${nx} самых употребительных слов сверх лексики уроков.</p>` : ''}
      <div class="qbar" style="max-width:420px"><i style="width:${total ? learned / total * 100 : 0}%"></i></div>
      <div class="row">${trBtn()}</div><div class="row tabs">${LEVELS.filter(l => l.lessons.length).map(l => `<a class="chip${l.id === lv.id ? ' on' : ''}" href="#/dict/${l.id}">${l.id}</a>`).join('')}</div></section>
      <section><div class="row"><input class="field" id="dq" placeholder="Поиск: слово или перевод" style="max-width:340px"><button class="btn red" id="dCards">Карточки: 20 слов ${arrow}</button></div><div class="cbox" id="dBox"></div><div id="dRes"></div></section>
      ${groups.map(([id, ws, xs]) => `<section class="dgroup" data-l="${id}"><h4 class="label"><a href="#/lesson/${id}">Урок ${lessonNo(id)} · ${esc(LESSONS[id].title)}</a> <span class="muted">· ${ws.length} слов${xs.length ? ' + ' + xs.length + ' частотных' : ''}</span></h4>
        ${lessonOpened(id) ? wordTable(ws, id) + (xs.length ? `<button class="btn ghost" data-dx="${id}">Частотные слова (${xs.length})</button><div class="dx-tab"></div>` : '') : `<p class="muted small">🔒 Откроется, когда начнёте урок. <a href="#/lesson/${id}">Начать →</a></p>`}</section>`).join('')}
      <section><p class="small muted">${nx ? 'Частотный словарь: отбор по частоте — wordfreq и Tatoeba; переводы проверены вручную. Формы слов — Викисловарь (CC BY-SA 4.0), примеры — Tatoeba (CC BY 2.0 FR) и собственные. ' : ''}Транскрипция русскими буквами (кнопка «транскрипция», ударная гласная — заглавная): по произношению из Викисловаря (IPA, CC BY-SA 4.0, через kaikki.org); редкие слова без записи — по правилам чтения.</p></section></div>`;
  },
});
AFTER.dict = lvId => {
  const ws = levelWords(dictLevel(lvId)).filter(([id]) => lessonOpened(id)).flatMap(g => [...g[1], ...g[2]]);
  $$('[data-dx]').forEach(b => b.onclick = () => { const t = b.nextElementSibling; if (t.innerHTML) { t.innerHTML = ''; b.textContent = `Частотные слова (${extraLemmas(b.dataset.dx).length})`; } else { t.innerHTML = wordTable(extraLemmas(b.dataset.dx), b.dataset.dx); b.textContent = 'Скрыть частотные слова'; } });
  const b = $('#dCards'); if (b) b.onclick = () => { const fresh = ws.filter(w => !Store.data.srs[w] || SRS.stage(Store.data.srs[w]) !== 'выучено'); flashSession($('#dBox'), shuffle(fresh.length ? fresh : ws).slice(0, 20)); $('#dBox').scrollIntoView({ behavior: 'smooth' }); };
  const q = $('#dq'); if (q) q.oninput = () => { const v = q.value.trim().toLowerCase(); const res = $('#dRes');
    $$('.dgroup').forEach(g => g.style.display = v ? 'none' : '');
    if (!v) { res.innerHTML = ''; return; }
    const hit = ws.filter(w => w.toLowerCase().includes(v) || lemmaLabel(w).toLowerCase().includes(v) || DICT[w][0].toLowerCase().includes(v));
    res.innerHTML = hit.length ? `<p class="small muted">Найдено: ${hit.length}${hit.length > 150 ? ' (показаны первые 150)' : ''}</p>` + wordTable(hit.slice(0, 150)) : '<p class="muted">Ничего не найдено.</p>'; };
};
