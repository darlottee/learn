/* =====================================================================
   ZHI 中 — темы, память уроков, рекомендации, проверка «что забылось», дашборд.
   Все уроки и темы открыты всегда: можно начать с любой точки, вернуться
   к забытому и проверить себя.
   ===================================================================== */

/* ---------- темы: каждая идёт сквозь уровни, от простого к сложному ---------- */
const THEMES = [
  { id: 'people', zh: '人', name: 'Люди и общение', ru: 'Знакомство, коллеги, баланс работы и жизни, поколения', lessons: ['1-1', '1-4', '3-2', '6-4'], reader: [] },
  { id: 'home', zh: '家', name: 'Дом и быт', ru: 'Магазины, распорядок дня, квартира, доставка еды, кухня', lessons: ['1-2', '1-3', '2-3', '4-1'], reader: ['life-dumplings'] },
  { id: 'work', zh: '工', name: 'Работа и карьера', ru: 'Офис, новая работа, совещания, стресс, своё дело', lessons: ['1-4', '2-1', '2-4', '3-2', '3-4'], reader: [] },
  { id: 'city', zh: '城', name: 'Город и путешествия', ru: 'Поездки, транспорт, потерянные вещи, городская жизнь', lessons: ['2-2', '3-1', '3-3', '5-2'], reader: ['life-bikes'] },
  { id: 'tech', zh: '网', name: 'Интернет и технологии', ru: 'Приложения, госуслуги онлайн, личные данные, нейроинтерфейсы', lessons: ['4-1', '4-3', '5-4', '6-1'], reader: [] },
  { id: 'business', zh: '商', name: 'Бизнес и экономика', ru: 'Своя компания, поставки, деловой климат, рынок капитала', lessons: ['3-4', '4-4', '5-3', '6-3'], reader: ['biz-ev'] },
  { id: 'state', zh: '政', name: 'Государство и общество', ru: 'Город, цифровое правительство, экология, реформы, старение', lessons: ['3-3', '4-3', '5-2', '6-2', '6-4'], reader: ['gov-digital'] },
  { id: 'brain', zh: '脑', name: 'Мозг и здоровье', ru: 'Сон, нейропластичность, интерфейс «мозг — компьютер», статьи', lessons: ['4-2', '5-1', '6-1'], reader: ['neuro-bilingual'] },
];
const themeOf = id => THEMES.find(t => t.id === id);
const themeLevels = T => T.lessons.map(l => LESSONS[l].level);
function themeIds(T, maxLv) { return T.lessons.filter(l => LESSONS[l].level <= maxLv); }
function userLevel() { // уровень, на котором человек сейчас: стартовый или самый высокий, где уже занимался
  const touched = lessonOrder().filter(id => Store.data.lessons[id] && (Store.data.lessons[id].last || Store.data.lessons[id].done));
  return Math.max(Store.data.profile.startLevel || 1, ...touched.map(id => LESSONS[id].level), 1);
}

/* ---------- память урока: результат «выцветает» со временем, повторение удлиняет срок ---------- */
const Memory = {
  st(id) { return Store.data.lessons[id]; },
  lastCheck(id) { const a = (Store.data.checks || {})[id]; return a && a.length ? a[a.length - 1] : null; },
  last(id) { const st = this.st(id); if (!st) return null; const ch = this.lastCheck(id); return Math.max(st.last || 0, ch ? ch.ts : 0, st.done ? st.ts || 0 : 0) || null; },
  score(id) { // последний известный результат, %
    const st = this.st(id); if (!st) return null;
    const ch = this.lastCheck(id);
    if (ch && ch.ts >= (st.last || 0) - 1000) return ch.pct;
    if (st.test != null) return st.test;
    const v = Object.values(st.sections || {}).filter(x => x != null);
    return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null;
  },
  days(id) { const t = this.last(id); return t ? Math.floor((Date.now() - t) / DAY) : null; },
  strength(id) {
    const s = this.score(id), t = this.last(id); if (s == null || !t) return null;
    const half = 5 * Math.pow(2, Math.min((this.st(id).reps || 0), 5)); // 5 → 10 → 20 → 40 … дней
    return Math.round(s * Math.pow(0.5, (Date.now() - t) / DAY / half));
  },
  status(id) {
    const st = this.st(id), s = this.strength(id);
    if (!st || s == null) return { k: 'new', label: 'не начат' };
    if (!st.done && !this.lastCheck(id)) return this.days(id) > 7 ? { k: 'review', label: 'начат и заброшен' } : { k: 'wip', label: 'в процессе' };
    if (s >= 70) return { k: 'fresh', label: 'помнится' };
    if (s >= 45) return { k: 'review', label: 'пора повторить' };
    return { k: 'forgot', label: 'забывается' };
  },
  passed(id, pct) { // успешный тест или проверка: срок памяти удлиняется
    const st = Store.lessonState(id); st.last = Date.now();
    if (pct >= 70) st.reps = (st.reps || 0) + 1;
  },
};
const ago = d => d == null ? '' : d === 0 ? 'сегодня' : d === 1 ? 'вчера' : `${d} ${plural(d, 'день', 'дня', 'дней')} назад`;
function plural(n, a, b, c) { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 10 || h >= 20) ? b : c; }

/* ---------- рекомендации: что делать дальше, исходя из ошибок и успехов ---------- */
function recommendations() {
  const R = []; const d = Store.data;
  const due = SRS.due().length;
  if (due) R.push({ k: 'warn', t: `${due} ${plural(due, 'карточка ждёт', 'карточки ждут', 'карточек ждут')} повторения. Начните день с них — 5–10 минут.`, href: '#/review', b: 'Повторить' });
  const fading = lessonOrder().map(id => ({ id, s: Memory.status(id) })).filter(x => x.s.k === 'forgot' || x.s.k === 'review')
    .sort((a, b) => (Memory.strength(a.id) || 0) - (Memory.strength(b.id) || 0));
  if (fading.length) {
    const ids = fading.slice(0, 4).map(x => x.id);
    R.push({ k: 'bad', t: `Похоже, забываются: ${ids.map(id => `урок ${lessonNo(id)} «${LESSONS[id].ru}» (${ago(Memory.days(id))})`).join(', ')}. Короткая проверка покажет, что именно стоит повторить.`, href: '#/check/lessons-' + ids.join(','), b: 'Проверить себя' });
  }
  const gs = d.grammarStat || {};
  const badG = Object.entries(d.grammarErr).filter(([g, n]) => n >= 2 && GRAMMAR.find(x => x.id === g))
    .map(([g, n]) => ({ g, n, acc: gs[g] && gs[g].t ? gs[g].c / gs[g].t : 0 })).filter(x => x.acc < 0.85).sort((a, b) => b.n - a.n).slice(0, 2);
  badG.forEach(x => { const G = GRAMMAR.find(y => y.id === x.g); R.push({ k: 'bad', t: `Частая ошибка — «${G.title}»: ${x.n} ${plural(x.n, 'ошибка', 'ошибки', 'ошибок')}. Перечитайте объяснение («почему так» и «частые ошибки») и сделайте тренировку по теме.`, href: '#/grammar/' + x.g, b: 'К теме' }); });
  const tot = Store.skillTotals(); const weak = Store.weakest();
  if (weak && weak.p < 0.75) R.push({ k: 'warn', t: `Слабый навык — ${SKILLS[weak.k].ru.toLowerCase()}: ${Math.round(weak.p * 100)}% верных. Тренировка соберёт задания именно на него.`, href: '#/practice/skill-' + weak.k, b: 'Тренировать' });
  const hardW = Object.entries(d.srs).filter(([, c]) => c.lapses >= 3).length;
  if (hardW >= 3) R.push({ k: 'warn', t: `${hardW} ${plural(hardW, 'слово', 'слова', 'слов')} вы забывали трижды и больше. Повторите их отдельно — в «Повторении» есть кнопка «трудные слова».`, href: '#/review', b: 'Трудные слова' });
  if (d.mistakes.length >= 5) R.push({ k: 'warn', t: `В «Работе над ошибками» ${d.mistakes.length} ${plural(d.mistakes.length, 'задание', 'задания', 'заданий')}. Верный ответ убирает задание из списка.`, href: '#/practice/mistakes', b: 'Исправить' });
  const talked = Object.values(d.speak).flat().some(x => Date.now() - x.ts < 7 * DAY);
  const started = lessonOrder().filter(id => Store.data.lessons[id] && Store.data.lessons[id].last);
  if (started.length && !talked) { const id = started[started.length - 1]; R.push({ k: 'info', t: `Неделю не было разговорной практики. Возьмите промт урока ${lessonNo(id)} или темы и поговорите с ChatGPT 10 минут — оценка попадёт в статистику.`, href: '#/lesson/' + id, b: 'Говорение' }); }
  const strong = Object.keys(SKILLS).filter(k => tot[k].t >= 8 && tot[k].c / tot[k].t >= 0.85);
  if (strong.length) R.push({ k: 'ok', t: `Отлично получается: ${strong.map(k => `${SKILLS[k].ru.toLowerCase()} ${Math.round(tot[k].c / tot[k].t * 100)}%`).join(', ')}. Так держать — можно смело двигаться дальше.`, href: '#/lesson/' + nextLesson(), b: 'Дальше' });
  const nl = nextLesson();
  if (!R.length || R.every(r => r.k === 'ok' || r.k === 'info')) R.push({ k: 'info', t: `Следующий шаг — урок ${lessonNo(nl)} «${LESSONS[nl].ru}».`, href: '#/lesson/' + nl, b: 'Начать' });
  return R;
}
function focusHtml() {
  const R = recommendations(); const r = R[0]; if (!r) return '';
  return `<a class="d-card d-focus slim ${r.k}" href="${r.href}"><span class="d-k">Сейчас важно</span><p>${esc(r.t)}</p><span class="d-btn">${r.b}</span></a>${R.length > 1 ? `<a class="d-link" href="#/progress">Ещё ${R.length - 1} ${plural(R.length - 1, 'совет', 'совета', 'советов')} в сводке ›</a>` : ''}`;
}

/* ---------- генераторы для тем и проверки ---------- */
Gen.topic = function (T, maxLv, skill) {
  const ids = themeIds(T, maxLv); const qs = [];
  ids.forEach(id => {
    if (skill === 'reading') qs.push(...this.reading(id));
    if (skill === 'listening') qs.push(...this.listening(id, 4));
    if (skill === 'writing') qs.push(...this.writing(id, { chars: false }));
    if (skill === 'speaking') qs.push(...this.speaking(id, 2));
  });
  if (skill === 'reading') T.reader.map(r => READER.find(x => x.id === r)).filter(r => r && r.level <= maxLv).forEach(r => qs.push(...this.readerQs(r)));
  return interleave(sample(qs, 12));
};
Gen.check = function (ids) {
  const per = Math.min(6, Math.max(1, Math.round(28 / ids.length)));
  const qs = [];
  ids.forEach(id => {
    const pool = [...this.reading(id), ...this.listening(id), ...this.writing(id, { chars: false }), ...this.grammar(id), ...this.vocab(id)];
    qs.push(...sample(pool, per));
  });
  return interleave(qs);
};
function checkScope(scope) {
  if (!scope || scope === 'auto') {
    const fading = lessonOrder().filter(id => ['forgot', 'review'].includes(Memory.status(id).k)).sort((a, b) => (Memory.strength(a) || 0) - (Memory.strength(b) || 0)).slice(0, 6);
    const ids = fading.length ? fading : lessonOrder().filter(id => Store.data.lessons[id] && Store.data.lessons[id].last).sort((a, b) => (Memory.last(a) || 0) - (Memory.last(b) || 0)).slice(0, 6);
    return { ids, title: 'Что забылось', sub: ids.length ? 'Уроки, которые вы давно не открывали или проходили слабее всего.' : '' };
  }
  if (scope === 'all') return { ids: lessonOrder(), title: 'Весь курс HSK 1–9', sub: 'По одному-два задания из каждого урока: быстрый срез всего, что вы знаете.' };
  let m = scope.match(/^level-(\d)$/);
  if (m) { const lv = LEVELS.find(l => l.id === +m[1]); return lv ? { ids: lv.lessons, title: `${lv.code} · ${lv.name}`, sub: 'Все уроки уровня.' } : null; }
  m = scope.match(/^topic-(\w+)-(\d)$/);
  if (m) { const T = themeOf(m[1]); return T ? { ids: themeIds(T, +m[2]), title: `Тема «${T.name}» до HSK ${m[2]}`, sub: T.ru } : null; }
  m = scope.match(/^lessons-([\d,-]+)$/);
  if (m) { const ids = m[1].split(',').filter(id => LESSONS[id]); return ids.length ? { ids, title: ids.length === 1 ? `Урок ${lessonNo(ids[0])}` : 'Выбранные уроки', sub: '' } : null; }
  return null;
}

/* ---------- промт ChatGPT по теме ---------- */
function gptTopicPrompt(T, maxLv) {
  const ids = themeIds(T, maxLv); const lv = LEVELS.find(l => l.id === maxLv);
  const words = [...new Set(ids.flatMap(id => lessonTokens(id)))].filter(w => DICT[w] && /[一-鿿]/.test(w) && !isName(w)).slice(-70);
  const gram = [...new Set(ids.flatMap(id => LESSONS[id].grammar))].map(g => GRAMMAR.find(x => x.id === g)).filter(Boolean).slice(-10);
  const weakG = Object.entries(Store.data.grammarErr).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([g]) => GRAMMAR.find(x => x.id === g)).filter(Boolean);
  return `Ты — мой преподаватель китайского языка и партнёр по разговорной практике. Проведи разговорное занятие по теме «${T.name}» (${T.ru}).

ОБО МНЕ
- Имя: ${Store.data.profile.name}. Родной язык: русский. Уровень в этой теме: до ${lv.code}.
- Я прохожу эту тему от простого к сложному. Ситуации из моих уроков:
${ids.map(id => `  • ${LEVELS.find(l => l.id === LESSONS[id].level).code}, урок ${lessonNo(id)} «${LESSONS[id].title}» — ${LESSONS[id].scene}`).join('\n')}

ЛЕКСИКА ТЕМЫ (используй прежде всего её; новые слова — только с переводом в скобках):
${words.map(w => `${w} (${py(w)}) — ${tr(w)}`).join('\n')}

ГРАММАТИКА, КОТОРУЮ НУЖНО ВЫЗВАТЬ В МОЕЙ РЕЧИ:
${gram.map(g => `- ${g.title}: ${g.struct}`).join('\n')}
${weakG.length ? `\nМОИ СЛАБЫЕ МЕСТА ПО СТАТИСТИКЕ: ${weakG.map(g => g.title).join('; ')} — проверь их отдельно.\n` : ''}
ПЛАН (по шагам, один вопрос за раз, жди мой ответ):
1. Разминка — 3 вопроса обо мне по теме, сначала на уровне HSK 1–2.
2. Лестница сложности — постепенно поднимай уровень вопросов до ${lv.code}, по ситуациям моих уроков. Если я ошибаюсь дважды подряд — спустись на ступень.
3. Ролевая игра — 8–10 реплик в самой сложной ситуации, которую я выдержал.
4. Мини-монолог — попроси рассказать 4–6 предложений по теме.
5. Проверка забытого — 5 коротких вопросов на слова и конструкции из списка выше, которые я ещё не употребил.

ПРАВИЛА
- Говори по-китайски, короткими фразами. В текстовом режиме под репликой — пиньинь и перевод; в голосовом — медленно, перевод по слову «翻译».
- Каждую мою ошибку: ❌ моя фраза → ✅ правильно + одна строка объяснения по-русски.
- 80% времени говорю я.

ФИНАЛ (или когда я напишу «结束»): оценки 0–10 за грамматику, лексику, беглость, понимание; 3 главные ошибки; список слов и конструкций, которые я забыл; до какого уровня я уверенно держусь в теме. Последней строкой строго: ИТОГ: X/10

Начинай: поздоровайся и задай первый вопрос разминки.`;
}

/* ---------- кольца в стиле «Активности» ---------- */
const SKILL_COL = { reading: '#ff9f0a', listening: '#3fd0ff', writing: '#ff3b4f', speaking: '#b6f24a' };
function rings(list, size, w = 18) {
  const c = size / 2; let r = c - w / 2;
  return `<svg class="rings" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${list.map(([p, col]) => {
    const L = 2 * Math.PI * r; const out = `<circle cx="${c}" cy="${c}" r="${r}" stroke="${col}" stroke-opacity=".18" stroke-width="${w}" fill="none"/>
      <circle cx="${c}" cy="${c}" r="${r}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="${Math.max(0.001, L * Math.min(100, p) / 100)} ${L}" transform="rotate(-90 ${c} ${c})"/>`;
    r -= w + 4; return out; }).join('')}</svg>`;
}

/* ---------- страницы ---------- */
const STATUS_DOT = k => `<i class="mdot m-${k}"></i>`;
Object.assign(PAGES, {
  topics() {
    return `<section class="page-head"><span class="eyebrow">Темы · от HSK 1 до HSK 6</span><h1>Темы</h1>
      <p class="lead">Каждая тема проходит через уровни — от первых фраз до статей. Все уроки открыты: можно начать с любой темы и уровня, вернуться к забытому и проверить себя.</p></section>
      <section class="themes">${THEMES.map(T => {
        const lv = themeLevels(T); const done = T.lessons.filter(l => Store.lessonState(l).done).length;
        const fade = T.lessons.filter(l => ['forgot', 'review'].includes(Memory.status(l).k)).length;
        return `<a class="theme" href="#/topic/${T.id}">
          <span class="th-zh zh">${T.zh}</span>
          <div><b>${T.name}</b><span>${esc(T.ru)}</span>
          <small>HSK ${Math.min(...lv)}–${Math.max(...lv)} · ${T.lessons.length} ${plural(T.lessons.length, 'урок', 'урока', 'уроков')} · пройдено ${done}${fade ? ` · <em>повторить: ${fade}</em>` : ''}</small>
          <div class="th-dots">${T.lessons.map(l => STATUS_DOT(Memory.status(l).k)).join('')}</div></div></a>`;
      }).join('')}</section>
      <section class="exam-block"><div><span class="eyebrow">Проверка забытого</span><h2>Что я уже забыла?</h2>
        <p>Короткий тест по урокам, которые вы давно не открывали. Результат покажет по каждому уроку: помнится, стоит повторить или забылось.</p></div>
        <div class="row"><a class="btn pill" href="#/check/auto">Проверить себя ${arrow}</a><a class="btn pill ghost" href="#/check/all">Весь курс</a></div></section>`;
  },
  topic(id, lvArg) {
    const T = themeOf(id); if (!T) return notFound();
    const lvs = themeLevels(T); const minLv = Math.min(...lvs), maxT = Math.max(...lvs);
    const lv = Math.min(maxT, Math.max(minLv, +lvArg || userLevel()));
    const ids = themeIds(T, lv); const prompt = gptTopicPrompt(T, lv);
    const texts = T.reader.map(r => READER.find(x => x.id === r)).filter(Boolean);
    const key = 'topic:' + T.id; const log = Store.data.speak[key] || [];
    const sk = [['reading', '读', 'Чтение', 'тексты уроков и статьи темы'], ['listening', '听', 'Слушание', 'слова и фразы на слух, диктант'], ['writing', '写', 'Письмо', 'сборка фраз, перевод, формулы иероглифов'], ['speaking', '说', 'Говорение', 'шэдоуинг; ниже — промт для ChatGPT']];
    return `<div class="page"><section class="page-head"><span class="eyebrow">Тема · HSK ${minLv}–${maxT}</span><h1><span class="zh">${T.zh}</span> ${esc(T.name)}</h1><p class="lead">${esc(T.ru)}</p>
      <div class="lv-chips"><span class="muted small">Мой уровень в теме:</span>${[...new Set(lvs)].sort().map(n => `<a class="chip ${n === lv ? 'on' : ''}" href="#/topic/${T.id}/${n}">до HSK ${n}</a>`).join('')}</div></section>
      <section class="vids">${T.lessons.map((l, k) => vidCard(l, k)).join('')}</section>
      <section><h4 class="label">Четыре навыка по теме (уроки до HSK ${lv})</h4>
        <div class="skill-tiles">${sk.map(([s, zh, n, d]) => `<a class="stile" href="#/practice/topic-${T.id}-${lv}-${s}"><span class="zh">${zh}</span><b>${n}</b><small>${d}</small></a>`).join('')}
        <a class="stile chk" href="#/check/topic-${T.id}-${lv}"><span class="zh">考</span><b>Что забылось?</b><small>проверка по всем урокам темы</small></a></div></section>
      ${texts.length ? `<section><h4 class="label">Статьи и тексты темы</h4><div class="glist">${texts.map(r => `<a class="gitem" href="#/reader/${r.id}"><b class="zh">${r.title}</b><span>${esc(r.ru)} · HSK ${r.level}</span></a>`).join('')}</div></section>` : ''}
      <section><h4 class="label">Говорение с ChatGPT по теме</h4>
        <p class="muted">Скопируйте промт в ChatGPT (лучше в голосовом режиме). Он проведёт вас по «лестнице» от простых вопросов к ${LEVELS.find(l => l.id === lv).code}, найдёт, что забылось, и в конце поставит «ИТОГ: X/10» — внесите оценку, она попадёт в дашборд.</p>
        <textarea class="field prompt" readonly rows="10">${esc(prompt)}</textarea>
        <div class="row"><button class="btn pill" id="cpT">Скопировать промт</button><a class="btn pill ghost" target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(prompt)}">Открыть в ChatGPT ${arrow}</a></div>
        <div class="row"><label class="inline">Оценка ChatGPT: <input class="field num" type="number" min="0" max="10" step="0.5" id="gsT"> / 10</label><button class="btn pill ghost" id="gsTSave" data-key="${key}">Сохранить</button></div>
        <p class="small muted">${log.length ? 'Разговоры: ' + log.map(x => `${new Date(x.ts).toLocaleDateString('ru-RU')} — ${x.score}/10`).join(' · ') : 'Разговоров по теме пока не было.'}</p></section></div>`;
  },
  check(scope) {
    const S = checkScope(scope); if (!S) return notFound();
    return `<section class="page-head"><span class="eyebrow">Проверка забытого</span><h1>${esc(S.title)}</h1>
      <p class="lead">${S.ids.length ? `${esc(S.sub)} Уроки: ${S.ids.map(id => `<a href="#/lesson/${id}">${lessonNo(id)} ${LESSONS[id].title}</a>`).join(' · ')}. Задания из всех навыков вперемешку; в конце — разбор по каждому уроку.` : 'Пока нечего проверять: начните любой урок или выберите уровень ниже.'}</p>
      <div class="lv-chips"><span class="muted small">Другой охват:</span><a class="chip" href="#/check/auto">что забылось</a>${LEVELS.map(l => `<a class="chip" href="#/check/level-${l.id}">${l.code}</a>`).join('')}<a class="chip" href="#/check/all">весь курс</a></div></section>
      <section id="checkBox">${S.ids.length ? `<button class="btn pill" id="startCheck">Начать проверку ${arrow}</button>` : ''}</section><section id="checkRes"></section>`;
  },
  progress() {
    const d = Store.data; const tot = Store.skillTotals(); const all = lessonOrder();
    const done = all.filter(id => Store.lessonState(id).done).length;
    const started = all.filter(id => Memory.status(id).k !== 'new');
    const fresh = started.filter(id => ['fresh', 'wip'].includes(Memory.status(id).k)).length;
    const memP = started.length ? Math.round(fresh / started.length * 100) : 0;
    const answers = Object.keys(SKILLS).reduce((a, k) => a + tot[k].t, 0), correct = Object.keys(SKILLS).reduce((a, k) => a + tot[k].c, 0);
    const accP = answers ? Math.round(correct / answers * 100) : 0;
    const courseP = Math.round(done / all.length * 100);
    const recs = recommendations(); const top = recs[0];
    const week = [...Array(7)].map((_, k) => { const t = new Date(Date.now() - (6 - k) * DAY); return { v: d.days[t.toISOString().slice(0, 10)] || 0, l: t.toLocaleDateString('ru-RU', { weekday: 'short' }).slice(0, 2) }; });
    const wMax = Math.max(1, ...week.map(x => x.v)), wSum = week.reduce((a, x) => a + x.v, 0);
    const gs = d.grammarStat || {};
    const bad = [
      ...Object.entries(d.grammarErr).filter(([g]) => GRAMMAR.find(x => x.id === g)).map(([g, n]) => ({ n, zh: GRAMMAR.find(x => x.id === g).title.split(' — ')[0], ru: GRAMMAR.find(x => x.id === g).title.split(' — ')[1] || 'грамматика', href: '#/grammar/' + g })),
      ...Object.entries(d.srs).filter(([, c]) => c.lapses >= 2).map(([w, c]) => ({ n: c.lapses, zh: w, ru: tr(w), href: '#/review' })),
    ].sort((a, b) => b.n - a.n).slice(0, 3);
    const good = [
      ...Object.keys(SKILLS).filter(k => tot[k].t >= 8 && tot[k].c / tot[k].t >= 0.85).map(k => ({ zh: SKILLS[k].zh, ru: SKILLS[k].ru, v: Math.round(tot[k].c / tot[k].t * 100) + '%' })),
      ...Object.entries(gs).filter(([g, v]) => v.t >= 3 && v.c / v.t >= 0.9 && GRAMMAR.find(x => x.id === g)).map(([g, v]) => ({ zh: GRAMMAR.find(x => x.id === g).title.split(' — ')[0], ru: 'грамматика', v: Math.round(v.c / v.t * 100) + '%' })),
      ...all.filter(id => (Memory.strength(id) || 0) >= 85).map(id => ({ zh: LESSONS[id].title, ru: 'урок ' + lessonNo(id), v: Memory.strength(id) + '%' })),
    ].slice(0, 3);
    const date = new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' });
    const ensoP = courseP; const R = 92, L = 2 * Math.PI * R;
    const SKZ = { reading: '读', listening: '听', writing: '写', speaking: '说' };
        return `<div class="zen">
      <header class="z-head"><span class="z-date">${date}</span><h1>Сводка</h1><span class="z-seal zh" aria-hidden="true">概</span></header>
      <section class="z-hero">
        <svg class="z-enso" viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="${R}" class="z-enso-bg"/>
          <circle cx="110" cy="110" r="${R}" class="z-enso-fg" stroke-dasharray="${Math.max(0.001, L * Math.min(100, ensoP) / 100)} ${L}" transform="rotate(-90 110 110)"/>
          <text x="110" y="118" text-anchor="middle" class="z-enso-n">${courseP}<tspan dx="2" class="z-enso-u">%</tspan></text></svg>
        <dl class="z-stats">
          <div><dt><span class="zh">课</span>Курс</dt><dd>${done}<small> / ${all.length} уроков</small></dd></div>
          <div><dt><span class="zh">记</span>Память</dt><dd>${started.length ? memP + '<small> % помнится</small>' : '<small>появится после первого урока</small>'}</dd></div>
          <div><dt><span class="zh">准</span>Точность</dt><dd>${answers ? accP + '<small> % верно</small>' : '<small>появится после первых ответов</small>'}</dd></div>
        </dl>
      </section>
      ${top ? `<section class="z-now ${top.k}"><span class="z-k">Сейчас важно</span><p>${esc(top.t)}</p>
        <a class="z-go" href="${top.href}">${top.b} <span aria-hidden="true">→</span></a>
        ${recs.length > 1 ? `<details class="z-more"><summary>Ещё ${recs.length - 1} ${plural(recs.length - 1, 'совет', 'совета', 'советов')}</summary>${recs.slice(1).map(r => `<a class="z-rec" href="${r.href}"><i class="${r.k}"></i><span>${esc(r.t)}</span><b>›</b></a>`).join('')}</details>` : ''}</section>` : ''}
      <section class="z-skills">${Object.keys(SKILLS).map(k => { const p = pct(tot[k].c, tot[k].t); return `<a class="z-skill" href="#/practice/skill-${k}">
        <span class="zh">${SKZ[k]}</span><b>${p == null ? '—' : p + '<small>%</small>'}</b><em>${SKILLS[k].ru}</em><i style="--p:${p || 0}%"></i></a>`; }).join('')}</section>
      <section class="z-block"><div class="z-row"><span class="z-k">Путь</span><a href="#/check/auto">Проверить память ›</a></div>
        <div class="z-grid">${LEVELS.filter(l => l.lessons.length).map(l => `<span class="z-lv">${l.id}</span><div class="z-sqs">${l.lessons.map(id => { const s = Memory.status(id); return `<a class="z-sq m-${s.k}" href="#/lesson/${id}" title="${lessonNo(id)} ${esc(LESSONS[id].ru)} — ${s.label}"></a>`; }).join('')}</div>`).join('')}</div>
        <div class="z-legend"><span><i class="m-fresh"></i>помнится</span><span><i class="m-review"></i>повторить</span><span><i class="m-forgot"></i>забывается</span><span><i class="m-new"></i>впереди</span></div></section>
      <section class="z-two">
        <div class="z-list"><span class="z-k">Ошибки</span>${bad.length ? bad.map(x => `<a href="${x.href}"><b class="zh">${esc(x.zh)}</b><span>${esc(x.ru)}</span><em>×${x.n}</em></a>`).join('') : '<p class="z-empty">Пока чисто</p>'}
          ${d.mistakes.length ? `<a class="z-link" href="#/practice/mistakes">Работа над ошибками · ${d.mistakes.length} ›</a>` : ''}</div>
        <div class="z-list ok"><span class="z-k">Получается</span>${good.length ? good.map(x => `<div><b class="zh">${esc(x.zh)}</b><span>${esc(x.ru)}</span><em>${x.v}</em></div>`).join('') : '<p class="z-empty">Появится после первых тестов</p>'}</div>
      </section>
      <section class="z-block z-week"><div class="z-row"><span class="z-k">Неделя</span><span class="z-sub">серия ${Store.streak()} ${plural(Store.streak(), 'день', 'дня', 'дней')} · ${wSum} ${plural(wSum, 'ответ', 'ответа', 'ответов')}</span></div>
        <div class="z-bars">${week.map((x, k) => `<div><i style="height:${Math.max(2, x.v / wMax * 100)}%" class="${x.v ? 'on' : ''}${k === 6 ? ' today' : ''}"></i><span>${x.l}</span></div>`).join('')}</div></section>
      <details class="z-detail"><summary>Подробно по урокам</summary><table class="tbl"><tr><th>Урок</th>${Object.keys(SKILLS).map(k => `<th>${SKILLS[k].ru}</th>`).join('')}<th>Тест</th><th>Память</th></tr>
        ${all.map(l => { const st = Store.lessonState(l); const s = Memory.status(l); return `<tr><td><a href="#/lesson/${l}">${lessonNo(l)} <span class="zh">${LESSONS[l].title}</span></a></td>${Object.keys(SKILLS).map(k => `<td>${pctLabel(st.sections[k])}</td>`).join('')}<td>${pctLabel(st.test)}${st.done ? ' ✓' : ''}</td><td>${STATUS_DOT(s.k)} ${s.label}</td></tr>`; }).join('')}</table></details>
    </div>`;
  },
});

const _practiceTitle = PAGES.practice;
PAGES.practice = function (mode) {
  const m = (mode || '').match(/^topic-(\w+)-(\d)-(\w+)$/);
  if (m) { const T = themeOf(m[1]); return `<section class="page-head"><span class="eyebrow">Тема · до HSK ${m[2]}</span><h1>${T ? esc(T.name) : ''}: ${SKILLS[m[3]] ? SKILLS[m[3]].ru : ''}</h1><p class="lead"><a href="#/topic/${m[1]}/${m[2]}">← к теме</a></p></section><section id="practiceBox"></section>`; }
  return _practiceTitle(mode);
};
const _practiceAfter = AFTER.practice;
AFTER.practice = function (mode) {
  const m = (mode || '').match(/^topic-(\w+)-(\d)-(\w+)$/);
  if (m) { const T = themeOf(m[1]); if (!T) return; const gen = () => Gen.topic(T, +m[2], m[3]); runQuiz($('#practiceBox'), gen(), { regen: gen }); return; }
  return _practiceAfter(mode);
};
AFTER.topic = function () {
  const ta = $('.prompt'); if (!ta) return;
  $('#cpT').onclick = () => navigator.clipboard.writeText(ta.value).then(() => toast('Промт скопирован'), () => { ta.select(); document.execCommand('copy'); toast('Промт скопирован'); });
  $('#gsTSave').onclick = e => {
    const v = parseFloat($('#gsT').value); if (isNaN(v) || v < 0 || v > 10) return toast('Введите оценку от 0 до 10');
    const key = e.target.dataset.key;
    Store.addPoints('speaking', v, 10, key);
    (Store.data.speak[key] = Store.data.speak[key] || []).push({ score: v, ts: Date.now() }); Store.save();
    toast('Оценка сохранена'); route();
  };
};
AFTER.check = function (scope) {
  const S = checkScope(scope); const btn = $('#startCheck'); if (!S || !btn) return;
  btn.onclick = () => runQuiz($('#checkBox'), Gen.check(S.ids), {
    regen: () => Gen.check(S.ids),
    onDone: r => {
      const per = {};
      r.results.forEach(x => { const id = x.q.lesson; if (!LESSONS[id]) return; per[id] = per[id] || { c: 0, t: 0, g: new Set() }; per[id].t++; if (x.ok) per[id].c++; else if (x.q.g) per[id].g.add(x.q.g); });
      Object.entries(per).forEach(([id, v]) => {
        const p = Math.round(v.c / v.t * 100);
        (Store.data.checks[id] = Store.data.checks[id] || []).push({ pct: p, ts: Date.now() });
        Store.data.checks[id] = Store.data.checks[id].slice(-20);
        Memory.passed(id, p);
      });
      Store.save();
      const rows = S.ids.filter(id => per[id]).map(id => ({ id, p: Math.round(per[id].c / per[id].t * 100), v: per[id] })).sort((a, b) => a.p - b.p);
      const verdict = p => p >= 80 ? ['fresh', 'помнится'] : p >= 60 ? ['review', 'повторить'] : ['forgot', 'забылось'];
      const forgot = rows.filter(x => x.p < 60).map(x => x.id);
      $('#checkRes').innerHTML = `<h4 class="label">Разбор по урокам</h4><div class="chk-rows">${rows.map(x => { const [k, l] = verdict(x.p); return `<div class="chk-row m-${k}">${STATUS_DOT(k)}<a href="#/lesson/${x.id}"><b>${lessonNo(x.id)}</b> <span class="zh">${LESSONS[x.id].title}</span> — ${esc(LESSONS[x.id].ru)}</a>
          <span class="chk-p">${x.p}% · ${l}</span>${x.v.g.size ? `<span class="small">${[...x.v.g].map(g => `<a href="#/grammar/${g}">${esc(GRAMMAR.find(y => y.id === g).title.split(' — ')[0])}</a>`).join(' · ')}</span>` : ''}
          ${k === 'fresh' ? '' : `<a class="btn pill ${k === 'forgot' ? 'red' : 'ghost'} sm" href="#/lesson/${x.id}">${k === 'forgot' ? 'Перечитать конспект' : 'Повторить'} ${arrow}</a>`}</div>`; }).join('')}</div>
        ${forgot.length ? `<p class="lead">Забылось: ${forgot.map(id => `урок ${lessonNo(id)}`).join(', ')}. Откройте конспект, пройдите карточки и итоговый тест урока — затем проверьте себя ещё раз через несколько дней.</p>` : '<p class="lead">Отлично — всё проверенное помнится. Следующая проверка — через пару недель.</p>'}`;
    },
  });
};
