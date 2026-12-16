/* =====================================================================
   KLAR — темы, память уроков, рекомендации, проверка забытого, сводка
   ===================================================================== */
const THEMES = [
  { id: 'alltag', de: 'Alltag', name: 'Повседневная жизнь', ru: 'Знакомство, покупки, распорядок, жильё', lv: 'A0–B1' },
  { id: 'studium', de: 'Studium', name: 'Учёба и университет', ru: 'Семестр, лекции, экзамены, общежитие — главная тема TestDaF', lv: 'A1–C1' },
  { id: 'arbeit', de: 'Arbeit & Beruf', name: 'Работа и профессия', ru: 'Резюме, офис, практика, рынок труда', lv: 'A1–C1' },
  { id: 'umwelt', de: 'Umwelt', name: 'Экология и климат', ru: 'Энергия, мусор, транспорт, климат', lv: 'A2–C1' },
  { id: 'gesundheit', de: 'Gesundheit', name: 'Здоровье и питание', ru: 'Врач, спорт, сон, стресс', lv: 'A1–C1' },
  { id: 'medien', de: 'Medien', name: 'Медиа и цифровой мир', ru: 'Соцсети, интернет, ИИ, данные', lv: 'A2–C1' },
  { id: 'wissenschaft', de: 'Wissenschaft', name: 'Наука и исследования', ru: 'Эксперименты, статистика, открытия', lv: 'B1–C2' },
  { id: 'gesellschaft', de: 'Gesellschaft', name: 'Общество', ru: 'Миграция, семья, поколения, город', lv: 'B1–C1' },
  { id: 'wirtschaft', de: 'Wirtschaft', name: 'Экономика и бизнес', ru: 'Потребление, компании, рынки — на C2 деловой немецкий', lv: 'B1–C2' },
  { id: 'neuro', de: 'Neurobiologie', name: 'Нейробиология', ru: 'Мозг, память, сон, обучение — статьи C2', lv: 'C1–C2' },
  { id: 'staat', de: 'Staat & Verwaltung', name: 'Государство', ru: 'Политика, право, администрация — C2', lv: 'C1–C2' },
  { id: 'vet', de: 'Tiermedizin', name: 'Ветеринария', ru: 'Животные, здоровье, профессия ветеринара — C2', lv: 'C1–C2' },
];
const themeOf = id => THEMES.find(t => t.id === id);
const themeLessons = T => lessonOrder().filter(id => (LESSONS[id].themes || []).includes(T.id));
const themeTexts = T => READER.filter(r => (r.themes || []).includes(T.id));

/* ---------- память урока: результат «выцветает», повторение удлиняет срок ---------- */
const Memory = {
  st(id) { return Store.data.lessons[id]; },
  lastCheck(id) { const a = (Store.data.checks || {})[id]; return a && a.length ? a[a.length - 1] : null; },
  last(id) { const st = this.st(id); if (!st) return null; const ch = this.lastCheck(id); return Math.max(st.last || 0, ch ? ch.ts : 0) || null; },
  score(id) {
    const st = this.st(id); if (!st) return null; const ch = this.lastCheck(id);
    if (ch && ch.ts >= (st.last || 0) - 1000) return ch.pct;
    if (st.test != null) return st.test;
    const v = Object.values(st.sections || {}).filter(x => x != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null;
  },
  days(id) { const t = this.last(id); return t ? Math.floor((Date.now() - t) / DAY) : null; },
  strength(id) { const s = this.score(id), t = this.last(id); if (s == null || !t) return null; const half = 5 * Math.pow(2, Math.min(this.st(id).reps || 0, 5)); return Math.round(s * Math.pow(0.5, (Date.now() - t) / DAY / half)); },
  status(id) {
    const st = this.st(id), s = this.strength(id);
    if (!st || s == null) return { k: 'new', label: 'не начат' };
    if (!st.done && !this.lastCheck(id)) return this.days(id) > 7 ? { k: 'review', label: 'начат и заброшен' } : { k: 'wip', label: 'в процессе' };
    if (s >= 70) return { k: 'fresh', label: 'помнится' }; if (s >= 45) return { k: 'review', label: 'пора повторить' }; return { k: 'forgot', label: 'забывается' };
  },
  passed(id, p) { const st = Store.lessonState(id); st.last = Date.now(); if (p >= 70) st.reps = (st.reps || 0) + 1; },
};
const ago = d => d == null ? '' : d === 0 ? 'сегодня' : d === 1 ? 'вчера' : `${d} ${plural(d, 'день', 'дня', 'дней')} назад`;

/* ---------- рекомендации ---------- */
function recommendations() {
  const R = []; const d = Store.data; const due = SRS.due().length;
  if (due) R.push({ k: 'warn', t: `${due} ${plural(due, 'слово ждёт', 'слова ждут', 'слов ждут')} повторения. 5–10 минут — и слова останутся в памяти.`, href: '#/review', b: 'Повторить' });
  const fading = lessonOrder().filter(id => ['forgot', 'review'].includes(Memory.status(id).k)).sort((a, b) => (Memory.strength(a) || 0) - (Memory.strength(b) || 0));
  if (fading.length) { const ids = fading.slice(0, 4); R.push({ k: 'bad', t: `Похоже, забываются: ${ids.map(id => `урок ${lessonNo(id)} «${LESSONS[id].ru}»`).join(', ')}. Короткая проверка покажет, что повторить.`, href: '#/check/lessons-' + ids.join(','), b: 'Проверить себя' }); }
  Object.entries(d.grammarErr).filter(([g, n]) => n >= 2 && GRAMMAR.find(x => x.id === g)).map(([g, n]) => ({ g, n, acc: d.grammarStat[g] && d.grammarStat[g].t ? d.grammarStat[g].c / d.grammarStat[g].t : 0 }))
    .filter(x => x.acc < 0.85).sort((a, b) => b.n - a.n).slice(0, 2)
    .forEach(x => R.push({ k: 'bad', t: `Частая ошибка — «${gtitle(x.g)}»: ${x.n} ${plural(x.n, 'ошибка', 'ошибки', 'ошибок')}. Перечитайте «почему так» и «частые ошибки», затем тренировка.`, href: '#/grammar/' + x.g, b: 'К теме' }));
  const tot = Store.skillTotals(); const weak = Store.weakest();
  if (weak && weak.p < 0.75) R.push({ k: 'warn', t: `Слабый навык — ${SKILLS[weak.k].ru.toLowerCase()}: ${Math.round(weak.p * 100)}% верных. Тренировка соберёт задания на него.`, href: '#/practice/skill-' + weak.k, b: 'Тренировать' });
  if (d.mistakes.length >= 5) R.push({ k: 'warn', t: `В «Работе над ошибками» ${d.mistakes.length} заданий. Верный ответ убирает задание из списка.`, href: '#/practice/mistakes', b: 'Исправить' });
  const started = lessonOrder().filter(id => Store.data.lessons[id] && Store.data.lessons[id].last);
  if (started.length && !Object.values(d.speak).flat().some(x => Date.now() - x.ts < 7 * DAY)) R.push({ k: 'info', t: 'Неделю не было разговорной практики. Возьмите промт урока и поговорите с ChatGPT 10 минут.', href: '#/lesson/' + started[started.length - 1], b: 'Говорение' });
  const strong = Object.keys(SKILLS).filter(k => tot[k].t >= 8 && tot[k].c / tot[k].t >= 0.85);
  if (strong.length) R.push({ k: 'ok', t: `Отлично получается: ${strong.map(k => `${SKILLS[k].ru.toLowerCase()} ${Math.round(tot[k].c / tot[k].t * 100)}%`).join(', ')}. Можно смело двигаться дальше.`, href: '#/lesson/' + nextLesson(), b: 'Дальше' });
  const nl = nextLesson();
  if (!R.length || R.every(r => r.k === 'ok' || r.k === 'info')) R.push({ k: 'info', t: `Следующий шаг — урок ${lessonNo(nl)} «${LESSONS[nl].ru}».`, href: '#/lesson/' + nl, b: 'Начать' });
  return R;
}
function focusHtml() {
  const R = recommendations(); const r = R[0]; if (!r) return '';
  return `<a class="d-card d-focus ${r.k}" href="${r.href}"><span class="d-k">Сейчас важно</span><p>${esc(r.t)}</p><span class="d-btn">${r.b}</span></a>${R.length > 1 ? `<a class="d-link" href="#/progress">Ещё ${R.length - 1} ${plural(R.length - 1, 'совет', 'совета', 'советов')} в сводке ›</a>` : ''}`;
}
const SKILL_COL = { reading: '#ff9500', listening: '#2f6fde', writing: '#e30d14', speaking: '#34c759' };
function rings(list, size, w = 18) {
  const c = size / 2; let r = c - w / 2;
  return `<svg class="rings" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${list.map(([p, col]) => { const L = 2 * Math.PI * r;
    const o = `<circle cx="${c}" cy="${c}" r="${r}" stroke="${col}" stroke-opacity=".15" stroke-width="${w}" fill="none"/><circle cx="${c}" cy="${c}" r="${r}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="${Math.max(0.001, L * Math.min(100, p) / 100)} ${L}" transform="rotate(-90 ${c} ${c})"/>`;
    r -= w + 4; return o; }).join('')}</svg>`;
}
Gen.topic = function (T, skill) { const qs = themeLessons(T).flatMap(id => this[skill](id)); return interleave(sample(qs, 12)); };
function checkScope(scope) {
  if (!scope || scope === 'auto') {
    const f = lessonOrder().filter(id => ['forgot', 'review'].includes(Memory.status(id).k)).slice(0, 6);
    const ids = f.length ? f : lessonOrder().filter(id => Store.data.lessons[id] && Store.data.lessons[id].last).sort((a, b) => (Memory.last(a) || 0) - (Memory.last(b) || 0)).slice(0, 6);
    return { ids, title: 'Что забылось', sub: 'Уроки, которые вы давно не открывали или проходили слабее всего.' };
  }
  if (scope === 'all') return { ids: lessonOrder(), title: 'Весь курс', sub: 'По одному-два задания из каждого урока.' };
  let m = scope.match(/^level-(\w+)$/); if (m) { const lv = LEVELS.find(l => l.id === m[1]); return lv ? { ids: lv.lessons, title: `${lv.id} · ${lv.name}`, sub: 'Все уроки уровня.' } : null; }
  m = scope.match(/^topic-(\w+)$/); if (m) { const T = themeOf(m[1]); return T ? { ids: themeLessons(T), title: `Тема «${T.name}»`, sub: T.ru } : null; }
  m = scope.match(/^lessons-([\w,-]+)$/); if (m) { const ids = m[1].split(',').filter(id => LESSONS[id]); return ids.length ? { ids, title: ids.length === 1 ? `Урок ${lessonNo(ids[0])}` : `Повторение: уроки ${lessonNo(ids[0])}–${lessonNo(ids[ids.length - 1])}`, sub: ids.length > 1 ? 'Контрольная точка: слова, грамматика, чтение, слушание и письмо из этих уроков.' : '' } : null; }
  return null;
}

Object.assign(PAGES, {
  topics() {
    return `<div class="wrap"><section class="page-head"><span class="eyebrow">Темы</span><h1>Темы экзамена</h1><p class="lead">Темы, которые чаще всего встречаются в TestDaF, — от простого к сложному. На C2 добавляются бизнес, нейробиология, государство и ветеринария. Всё открыто: можно начать с любой темы.</p></section>
      <section class="strip" style="grid-auto-flow:row;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));overflow:visible">${THEMES.map((T, k) => { const ls = themeLessons(T); const done = ls.filter(l => Store.lessonState(l).done).length; return `<a class="tcard" href="#/topic/${T.id}"><div class="ph" style="background:linear-gradient(160deg,${['#8a8d92', '#6f7277', '#9b9ea3', '#5f6267'][k % 4]},#4d5055)">${ART.pattern(k)}<b>${esc(T.de)}</b><i>${esc(T.lv)}</i></div><h4>${esc(T.name)}</h4><span>${ls.length} ${plural(ls.length, 'урок', 'урока', 'уроков')} · ${themeTexts(T).length} текстов${done ? ` · пройдено ${done}` : ''}</span></a>`; }).join('')}</section>
      <section class="split2"><h2>Что я уже забыла?</h2><div><p>Короткий тест по урокам, которые вы давно не открывали. В конце — разбор по каждому уроку.</p><div class="lines red"><a href="#/check/auto">Проверить себя</a><a href="#/check/all">Весь курс</a></div></div></section></div>`;
  },
  topic(id) {
    const T = themeOf(id); if (!T) return notFound(); const ls = themeLessons(T); const texts = themeTexts(T);
    const prompt = topicPrompt(T); const key = 'topic:' + T.id; const log = Store.data.speak[key] || [];
    return `<div class="wrap page"><section class="page-head"><span class="eyebrow">Тема · ${esc(T.lv)}</span><h1>${esc(T.de)}</h1><p class="lead">${esc(T.name)}. ${esc(T.ru)}</p></section>
      ${ls.length ? `<section class="vids">${ls.map((l, k) => vidCard(l, k)).join('')}</section>
      <section><h4 class="label">Четыре навыка по теме</h4><div class="cards4">${['reading', 'listening', 'writing', 'speaking'].map((s, k) => `<a class="rcard ${k % 2 ? 'dark' : ''}" style="aspect-ratio:auto;min-height:150px" href="#/practice/topic-${T.id}-${s}">${ART.pattern(k)}<span class="n">${SKILLS[s].de}</span><span class="t">${SKILLS[s].ru}</span><span class="f"><span>12 заданий</span><span>Начать</span></span></a>`).join('')}</div>
        <div class="row"><a class="btn ghost" href="#/check/topic-${T.id}">Что забылось в теме?</a></div></section>` : '<section><p class="lead">Уроки по этой теме готовятся. Ниже — тексты и разговорная практика.</p></section>'}
      ${texts.length ? `<section><h4 class="label">Тексты и статьи</h4><div class="glist">${texts.map(r => `<a class="gitem" href="#/reader/${r.id}"><b>${esc(r.title)}</b><span>${esc(r.ru)} · ${r.level}</span></a>`).join('')}</div></section>` : ''}
      <section><h4 class="label">Говорение с ChatGPT по теме</h4><p class="muted">Промт проведёт по «лестнице» вопросов от простых к сложным и в конце даст оценку в духе TestDaF.</p>
        <textarea class="field prompt" readonly rows="9">${esc(prompt)}</textarea>
        <div class="row"><button class="btn red" data-copy>Скопировать промт</button><a class="btn ghost" target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(prompt)}">Открыть в ChatGPT ↗</a></div>
        <div class="row"><input class="field" type="number" min="0" max="10" step="0.5" id="gs" style="width:90px" placeholder="0–10"><button class="btn ghost" id="gsSave">Сохранить оценку</button></div>
        <p class="small muted">${log.length ? 'Разговоры: ' + log.map(x => `${new Date(x.ts).toLocaleDateString('ru-RU')} — ${x.score}/10`).join(' · ') : ''}</p></section></div>`;
  },
  check(scope) {
    const S = checkScope(scope); if (!S) return notFound();
    return `<div class="wrap"><section class="page-head"><span class="eyebrow">Проверка забытого</span><h1>${esc(S.title)}</h1>
      <p class="lead">${S.ids.length ? `${esc(S.sub)} Уроки: ${S.ids.map(id => `<a href="#/lesson/${id}">${lessonNo(id)}</a>`).join(' · ')}.` : 'Пока нечего проверять — начните любой урок или выберите уровень.'}</p>
      <div class="lv-chips"><span class="muted small">Охват:</span><a class="chip" href="#/check/auto">что забылось</a>${LEVELS.filter(l => l.lessons.length).map(l => `<a class="chip" href="#/check/level-${l.id}">${l.id}</a>`).join('')}<a class="chip" href="#/check/all">весь курс</a></div></section>
      <section id="checkBox">${S.ids.length ? `<button class="btn red" id="startCheck">Начать проверку ${arrow}</button>` : ''}</section><section id="checkRes"></section></div>`;
  },
  progress() {
    const d = Store.data; const tot = Store.skillTotals(); const all = lessonOrder();
    const done = all.filter(id => Store.lessonState(id).done).length;
    const started = all.filter(id => Memory.status(id).k !== 'new'); const fresh = started.filter(id => ['fresh', 'wip'].includes(Memory.status(id).k)).length;
    const memP = started.length ? Math.round(fresh / started.length * 100) : 0;
    const ans = Object.keys(SKILLS).reduce((a, k) => a + tot[k].t, 0), cor = Object.keys(SKILLS).reduce((a, k) => a + tot[k].c, 0); const accP = ans ? Math.round(cor / ans * 100) : 0;
    const recs = recommendations(); const top = recs[0];
    const week = [...Array(7)].map((_, k) => { const t = new Date(Date.now() - (6 - k) * DAY); return { v: d.days[t.toISOString().slice(0, 10)] || 0, l: t.toLocaleDateString('ru-RU', { weekday: 'short' }).slice(0, 2) }; });
    const wMax = Math.max(1, ...week.map(x => x.v)), wSum = week.reduce((a, x) => a + x.v, 0);
    const bad = [...Object.entries(d.grammarErr).filter(([g]) => GRAMMAR.find(x => x.id === g)).map(([g, n]) => ({ n, a: gtitle(g), b: 'грамматика · ' + GRAMMAR.find(x => x.id === g).level, href: '#/grammar/' + g })),
      ...Object.entries(d.srs).filter(([, c]) => c.lapses >= 2).map(([w, c]) => ({ n: c.lapses, a: lemmaLabel(w), b: ru(w), href: '#/review' }))].sort((x, y) => y.n - x.n).slice(0, 3);
    const good = [...Object.keys(SKILLS).filter(k => tot[k].t >= 8 && tot[k].c / tot[k].t >= 0.85).map(k => ({ a: SKILLS[k].ru, b: SKILLS[k].de, v: Math.round(tot[k].c / tot[k].t * 100) + '%' })),
      ...Object.entries(d.grammarStat).filter(([g, v]) => v.t >= 3 && v.c / v.t >= 0.9 && GRAMMAR.find(x => x.id === g)).map(([g, v]) => ({ a: gtitle(g), b: 'грамматика', v: Math.round(v.c / v.t * 100) + '%' })),
      ...all.filter(id => (Memory.strength(id) || 0) >= 85).map(id => ({ a: LESSONS[id].title, b: 'урок ' + lessonNo(id), v: Memory.strength(id) + '%' }))].slice(0, 3);
    const maxN = Math.max(...LEVELS.map(l => l.lessons.length), 1);
    return `<div class="dash wrap">
      <header class="d-head"><span>${new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })}</span><h1>Сводка</h1></header>
      <section class="d-card d-hero">${rings([[Math.round(done / all.length * 100), '#e30d14'], [memP, '#34c759'], [accP, '#2f6fde']], 220)}
        <div class="d-hero-stats"><div><span style="color:#e30d14">Курс</span><b>${done}<small>/${all.length} уроков</small></b></div>
        <div><span style="color:#34c759">Память</span><b>${started.length ? memP + '<small>% помнится</small>' : '—'}</b></div>
        <div><span style="color:#2f6fde">Точность</span><b>${ans ? accP + '<small>% верно</small>' : '—'}</b></div></div></section>
      ${top ? `<section class="d-card d-focus ${top.k}"><span class="d-k">Сейчас важно</span><p>${esc(top.t)}</p><a class="d-btn" href="${top.href}">${top.b}</a>
        ${recs.length > 1 ? `<details class="d-more"><summary>Ещё ${recs.length - 1} ${plural(recs.length - 1, 'совет', 'совета', 'советов')}</summary>${recs.slice(1).map(r => `<a class="d-rec" href="${r.href}"><i class="${r.k}"></i><span>${esc(r.t)}</span><b>›</b></a>`).join('')}</details>` : ''}</section>` : ''}
      <section class="d-skills">${Object.keys(SKILLS).map(k => { const p = pct(tot[k].c, tot[k].t); return `<a class="d-card d-skill" href="#/practice/skill-${k}">${rings([[p || 0, SKILL_COL[k]]], 64, 9)}<b>${p == null ? '—' : p + '<small>%</small>'}</b><span>${SKILLS[k].ru}</span></a>`; }).join('')}</section>
      <section class="d-card"><div class="d-row"><span class="d-k">Курс</span><a href="#/check/auto">Проверить память ›</a></div>
        <div class="d-grid" style="--n:${maxN}">${LEVELS.map(l => `<span class="d-lv">${l.id}</span>${Array.from({ length: maxN }, (_, k) => { const id = l.lessons[k]; if (!id) return '<span></span>'; const s = Memory.status(id); return `<a class="d-sq m-${s.k}" href="#/lesson/${id}" title="${lessonNo(id)} ${esc(LESSONS[id].ru)} — ${s.label}"></a>`; }).join('')}`).join('')}</div>
        <div class="d-legend"><span><i class="m-fresh"></i>помнится</span><span><i class="m-review"></i>повторить</span><span><i class="m-forgot"></i>забывается</span><span><i></i>впереди</span></div></section>
      <section class="d-two">
        <div class="d-card d-list"><span class="d-k">Ошибки</span>${bad.length ? bad.map(x => `<a href="${x.href}"><b>${esc(x.a)}</b><span>${esc(x.b)}</span><em>×${x.n}</em></a>`).join('') : '<p class="d-empty">Пока чисто</p>'}${d.mistakes.length ? `<a class="d-link" href="#/practice/mistakes">Работа над ошибками · ${d.mistakes.length} ›</a>` : ''}</div>
        <div class="d-card d-list ok"><span class="d-k">Получается</span>${good.length ? good.map(x => `<div><b>${esc(x.a)}</b><span>${esc(x.b)}</span><em>${x.v}</em></div>`).join('') : '<p class="d-empty">Появится после первых тестов</p>'}</div></section>
      <section class="d-card"><div class="d-row"><span class="d-k">Неделя</span><span class="d-sub">серия ${Store.streak()} ${plural(Store.streak(), 'день', 'дня', 'дней')}</span></div><b class="d-big">${wSum}<small> ответов</small></b>
        <div class="d-bars">${week.map(x => `<div><i style="height:${Math.max(4, x.v / wMax * 100)}%" class="${x.v ? 'on' : ''}"></i><span>${x.l}</span></div>`).join('')}</div></section>
      <details class="d-detail"><summary>Подробно по урокам</summary><table class="tbl"><tr><th>Урок</th>${Object.keys(SKILLS).map(k => `<th>${SKILLS[k].ru}</th>`).join('')}<th>Тест</th><th>Память</th></tr>
        ${all.map(l => { const st = Store.lessonState(l); const s = Memory.status(l); return `<tr><td><a href="#/lesson/${l}">${lessonNo(l)} ${esc(LESSONS[l].title)}</a></td>${Object.keys(SKILLS).map(k => `<td>${pctLabel(st.sections[k])}</td>`).join('')}<td>${pctLabel(st.test)}</td><td><i class="mdot m-${s.k}"></i>${s.label}</td></tr>`; }).join('')}</table></details></div>`;
  },
});
function topicPrompt(T) {
  const ls = themeLessons(T); const words = [...new Set(ls.flatMap(id => newLemmas(id)))].filter(w => !NAMES.test(w)).slice(0, 70);
  return `Du bist meine Deutschlehrerin. Проведи разговорное занятие по теме «${T.de}» (${T.name}: ${T.ru}). Объяснения — по-русски, разговор — по-немецки.
Я: ${Store.data.profile.name}, родной язык русский, цель — TestDaF (TDN 4–5).
${words.length ? `\nЛЕКСИКА ТЕМЫ ИЗ МОИХ УРОКОВ:\n${words.map(w => `${lemmaLabel(w)} — ${ru(w)}`).join('\n')}\n` : ''}
ПЛАН (один вопрос за раз):
1. Разминка — 3 простых вопроса обо мне по теме.
2. Лестница сложности — поднимай уровень вопросов (A2 → B2 → C1). Если я ошибаюсь дважды подряд — спустись на ступень.
3. Задание в формате TestDaF Sprechen: дай ситуацию из университетской жизни по теме, я высказываюсь 1–2 минуты (совет, мнение с аргументами, описание графика).
4. Проверка — 5 вопросов на слова темы, которые я ещё не употребил.
ПРАВИЛА: каждую ошибку: ❌ → ✅ + одна строка «почему так» по-русски. 80% времени говорю я.
ФИНАЛ (или «Ende»): оценки 0–10 за грамматику, лексику, беглость, понимание; примерный уровень TDN (3/4/5) с обоснованием; 3 главные ошибки; последней строкой строго: ИТОГ: X/10
Fang bitte an.`;
}
AFTER.topic = id => { const m = $('.page'); const T = themeOf(id); if (T) bindPrompt(m, topicPrompt(T), 'topic:' + id, route); };
AFTER.check = scope => {
  const S = checkScope(scope); const btn = $('#startCheck'); if (!S || !btn) return;
  btn.onclick = () => runQuiz($('#checkBox'), Gen.check(S.ids), { regen: () => Gen.check(S.ids), onDone: r => {
    const per = {}; r.results.forEach(x => { const id = x.q.lesson; if (!LESSONS[id]) return; per[id] = per[id] || { c: 0, t: 0, g: new Set() }; per[id].t++; if (x.ok) per[id].c++; else if (x.q.g) per[id].g.add(x.q.g); });
    Object.entries(per).forEach(([id, v]) => { const p = Math.round(v.c / v.t * 100); (Store.data.checks[id] = Store.data.checks[id] || []).push({ pct: p, ts: Date.now() }); Memory.passed(id, p); });
    Store.save();
    const rows = Object.entries(per).map(([id, v]) => ({ id, p: Math.round(v.c / v.t * 100), v })).sort((a, b) => a.p - b.p);
    $('#checkRes').innerHTML = `<h4 class="label">Разбор по урокам</h4><div class="lines">${rows.map(x => { const k = x.p >= 80 ? 'fresh' : x.p >= 60 ? 'review' : 'forgot'; return `<div><span><i class="mdot m-${k}"></i><a href="#/lesson/${x.id}"><b>${lessonNo(x.id)}</b> ${esc(LESSONS[x.id].ru)}</a>${x.v.g.size ? ` · <span class="small">${[...x.v.g].map(g => `<a href="#/grammar/${g}">${esc(gtitle(g))}</a>`).join(', ')}</span>` : ''}</span>
      <span><b>${x.p}%</b> ${k === 'fresh' ? 'помнится' : `<a class="btn ${k === 'forgot' ? 'red' : 'ghost'} sm" href="#/lesson/${x.id}">${k === 'forgot' ? 'Перечитать конспект' : 'Повторить'}</a>`}</span></div>`; }).join('')}</div>`;
  } });
};
