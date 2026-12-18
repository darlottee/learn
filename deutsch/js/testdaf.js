/* =====================================================================
   KLAR — TestDaF: формат, стратегии, тренировка по частям;
   «Программа» — полный перечень тем и грамматики по уровням с покрытием.
   Задания оригинальные, в формате экзамена. Официальные Modellsätze —
   по ссылке на testdaf.de (их нельзя копировать).
   ===================================================================== */
const TDF = {
  parts: [
    { id: 'lesen', de: 'Lesen', ru: 'Чтение', time: '≈ 55 мин', n: '7 заданий',
      what: 'Тексты на темы университета, науки и общества: от коротких объявлений до научно-популярных статей. Форматы — выбор ответа, соотнесение, «да / нет / в тексте не сказано», заполнение пропусков.',
      tips: ['Сначала прочитайте вопросы, потом ищите ответ в тексте — вопросы идут в порядке текста.', '«Text sagt dazu nichts» — если в тексте нет ни подтверждения, ни опровержения. Не додумывайте.', 'Ищите синонимы: в тексте редко повторяются слова из вопроса.', 'Сложные определения «распаковывайте» в придаточные (см. грамматику B2–C1).', 'Не застревайте: одно задание — не больше 8 минут.'] },
    { id: 'hoeren', de: 'Hören', ru: 'Слушание', time: '≈ 40 мин', n: '7 заданий',
      what: 'Диалоги в университете, интервью, фрагменты лекций и радиопередач. Большинство текстов звучит один раз. Форматы — выбор ответа, «верно / неверно», заметки.',
      tips: ['Прочитайте вопросы до прослушивания и подчеркните ключевые слова.', 'Следите за сигналами структуры: «zunächst», «ein weiterer Punkt», «zusammenfassend».', 'Модальные глаголы выдают уверенность говорящего: soll = «говорят», dürfte = «вероятно».', 'Записывайте опорные слова, а не целые фразы.'] },
    { id: 'schreiben', de: 'Schreiben', ru: 'Письмо', time: '≈ 60 мин', n: '2 задания',
      what: 'Первое задание — кратко и связно изложить информацию из материалов. Второе — аргументированный текст: обсудить вопрос, привести доводы за и против, опереться на данные (например, график) и обосновать своё мнение.',
      tips: ['План до письма: введение — аргументы — пример — своё мнение — вывод.', 'Используйте связки: einerseits / andererseits, hinzu kommt, dem steht gegenüber, zusammenfassend.', 'Описывая график: тема, источник, главная тенденция, сравнение, вывод. «um» — на сколько, «auf» — до какого значения.', 'Оставьте 5 минут на проверку: глагол на 2-м месте / в конце придаточного, окончания, артикли.'] },
    { id: 'sprechen', de: 'Sprechen', ru: 'Говорение', time: '≈ 35 мин', n: '7 заданий',
      what: 'Ответы записываются на компьютер: представиться и дать информацию, описать и прокомментировать график, дать совет, высказать и обосновать мнение, взвесить «за и против», сформулировать гипотезу. На подготовку и ответ — ограниченное время.',
      tips: ['Используйте время подготовки, чтобы набросать 3–4 опорных слова.', 'Структура ответа: тезис — причина — пример — вывод.', 'Если забыли слово — перефразируйте, не молчите.', 'Говорите до конца отведённого времени, но без пустых повторов.'] },
  ],
  tdn: [['TDN 3', 'около B2', 'Хватает для некоторых программ и Studienkolleg'], ['TDN 4', 'B2–C1', 'Нужен большинству университетов во всех четырёх частях'], ['TDN 5', 'C1', 'Высший уровень экзамена']],

  /* --- тренировочные задания (оригинальные) --- */
  lesen: {
    title: 'Studieren mit Kind', lv: 'B2',
    text: [
      { t: 'Etwa sechs Prozent aller Studierenden in Deutschland haben mindestens ein Kind.', ru: 'Около шести процентов всех студентов в Германии имеют хотя бы одного ребёнка.' },
      { t: 'Viele Hochschulen haben in den letzten Jahren eigene Kitas eröffnet, deren Öffnungszeiten an die Vorlesungszeiten angepasst sind.', ru: 'Многие вузы в последние годы открыли собственные детские сады, часы работы которых подстроены под расписание лекций.' },
      { t: 'Dennoch berichten studierende Eltern, dass sie häufiger als ihre Kommilitonen ihr Studium unterbrechen müssen.', ru: 'Тем не менее студенты-родители рассказывают, что им приходится прерывать учёбу чаще, чем однокурсникам.' },
      { t: 'Als Hauptgrund nennen sie finanzielle Belastungen, denn das BAföG reicht für eine Familie oft nicht aus.', ru: 'Главной причиной они называют финансовую нагрузку: стипендии BAföG на семью часто не хватает.' },
      { t: 'Eine Studentin aus Köln meint dagegen, das Studium sei mit Kind sogar planbarer geworden, weil sie ihre Zeit bewusster einteile.', ru: 'Одна студентка из Кёльна, напротив, считает, что с ребёнком учёба стала даже более предсказуемой, потому что она осознаннее распределяет время.' },
      { t: 'Fachleute empfehlen, Teilzeitstudiengänge auszubauen und Prüfungstermine flexibler zu gestalten.', ru: 'Специалисты рекомендуют расширять программы с частичной занятостью и делать сроки экзаменов гибче.' },
    ],
    q: [
      { q: 'Многие вузы открыли свои детские сады.', o: ['Да', 'Нет', 'В тексте не сказано'], a: 0, why: '«Viele Hochschulen haben … eigene Kitas eröffnet».' },
      { q: 'Детские сады работают и по выходным.', o: ['В тексте не сказано', 'Да', 'Нет'], a: 0, why: 'Сказано лишь, что часы подстроены под лекции. О выходных — ничего.' },
      { q: 'Студенты-родители прерывают учёбу реже других.', o: ['Нет', 'Да', 'В тексте не сказано'], a: 0, why: '«häufiger als ihre Kommilitonen» — чаще, а не реже.' },
      { q: 'Главная причина перерывов —', o: ['деньги', 'нехватка мест в детсадах', 'сложные экзамены'], a: 0, why: '«finanzielle Belastungen» — финансовая нагрузка.' },
      { q: 'Почему в 5-й фразе «sei» и «einteile»?', o: ['Передаётся чужое мнение (Konjunktiv I)', 'Это будущее время', 'Это ошибка'], a: 0, why: 'Konjunktiv I показывает: это слова студентки, а не автора.' },
      { q: 'Какое мнение у студентки из Кёльна?', o: ['С ребёнком учиться даже легче планировать', 'Учиться с ребёнком невозможно', 'Нужно больше детских садов'], a: 0, why: '«sogar planbarer geworden».' },
      { q: 'Что рекомендуют специалисты?', o: ['Больше частичной формы обучения и гибкие сроки экзаменов', 'Выше BAföG', 'Отменить экзамены'], a: 0, why: 'Последняя фраза.' },
    ] },
  hoeren: {
    title: 'Interview: Ein Semester im Ausland', lv: 'B2',
    text: [
      { s: 'Moderatorin', t: 'Herr Weber, Sie beraten Studierende, die ins Ausland gehen möchten. Wann sollte man mit der Planung beginnen?', ru: 'Господин Вебер, вы консультируете студентов, которые хотят поехать за границу. Когда стоит начинать планирование?' },
      { s: 'Herr Weber', t: 'Am besten ein Jahr vorher. Die Bewerbungsfristen für Stipendien enden oft schon im Herbst.', ru: 'Лучше всего за год. Сроки подачи на стипендии часто заканчиваются уже осенью.' },
      { s: 'Moderatorin', t: 'Viele fürchten, dass sie durch den Aufenthalt Zeit verlieren.', ru: 'Многие боятся, что из-за поездки потеряют время.' },
      { s: 'Herr Weber', t: 'Das ist verständlich. Wenn man die Kurse aber vorher mit dem Prüfungsamt abstimmt, werden sie in der Regel anerkannt.', ru: 'Это понятно. Но если заранее согласовать курсы с экзаменационным отделом, их, как правило, засчитывают.' },
      { s: 'Moderatorin', t: 'Und die Kosten?', ru: 'А расходы?' },
      { s: 'Herr Weber', t: 'Die sind sehr unterschiedlich. In Skandinavien ist das Leben teuer, in Osteuropa deutlich günstiger. Ein Erasmus-Zuschuss deckt allerdings nur einen Teil.', ru: 'Они очень разные. В Скандинавии жизнь дорогая, в Восточной Европе — заметно дешевле. Однако грант Erasmus покрывает лишь часть.' },
      { s: 'Herr Weber', t: 'Mein wichtigster Rat: Sprechen Sie mit Studierenden, die schon zurück sind. Deren Erfahrungen sind oft wertvoller als jede Broschüre.', ru: 'Мой главный совет: поговорите со студентами, которые уже вернулись. Их опыт часто ценнее любой брошюры.' },
    ],
    q: [
      { q: 'Когда начинать планирование?', o: ['За год', 'За полгода', 'Осенью перед поездкой'], a: 0, why: '«Am besten ein Jahr vorher.»' },
      { q: 'Курсы за границей засчитываются всегда.', o: ['Неверно', 'Верно'], a: 0, why: 'Только «wenn man die Kurse vorher … abstimmt» и «in der Regel» — не всегда.' },
      { q: 'Erasmus покрывает все расходы.', o: ['Неверно', 'Верно'], a: 0, why: '«deckt allerdings nur einen Teil».' },
      { q: 'Главный совет Вебера:', o: ['Поговорить с вернувшимися студентами', 'Читать брошюры', 'Ехать в Восточную Европу'], a: 0, why: '«Sprechen Sie mit Studierenden, die schon zurück sind.»' },
    ] },
  schreiben: {
    title: 'Sollten Studiengebühren wieder eingeführt werden?', lv: 'B2–C1',
    task: 'В Германии обучение в государственных вузах в основном бесплатное. Некоторые политики предлагают снова ввести плату за обучение. Напишите аргументированный текст (~250 слов): опишите данные графика, приведите аргументы за и против и обоснуйте своё мнение, учитывая ситуацию в вашей стране.',
    chart: { title: 'Wie finanzieren Studierende ihr Studium? (Angaben in %, fiktive Daten)', bars: [['Eltern', 52], ['Nebenjob', 38], ['BAföG', 12], ['Kredit', 5], ['Stipendium', 4]] },
    redemittel: ['Die Grafik zeigt, wie … / Aus der Grafik geht hervor, dass …', 'Den größten Anteil machen … aus, nämlich … Prozent.', 'Nur … Prozent finanzieren ihr Studium durch …', 'Befürworter argumentieren, dass …', 'Dem ist entgegenzuhalten, dass …', 'Hinzu kommt, dass …', 'In meinem Heimatland …', 'Abwägend komme ich zu dem Schluss, dass …'],
    muster: 'Die Grafik zeigt, wie Studierende in Deutschland ihr Studium finanzieren. Den größten Anteil machen die Eltern aus: 52 Prozent werden von ihnen unterstützt. Fast vier von zehn Studierenden haben außerdem einen Nebenjob, während nur zwölf Prozent BAföG erhalten. Kredite und Stipendien spielen kaum eine Rolle.\n\nBefürworter von Studiengebühren argumentieren, dass die Hochschulen zusätzliche Einnahmen dringend benötigen, um Lehre und Ausstattung zu verbessern. Außerdem würden Studierende ihr Studium zielstrebiger abschließen, wenn es Geld kostet.\n\nDem ist jedoch entgegenzuhalten, dass Gebühren vor allem Kinder aus Familien mit geringem Einkommen abschrecken könnten. Die Grafik verdeutlicht, wie stark der Studienerfolg schon heute vom Elternhaus abhängt. Hinzu kommt, dass viele Studierende bereits neben dem Studium arbeiten müssen; Gebühren würden diese Belastung weiter erhöhen.\n\nIn meinem Heimatland gibt es sowohl gebührenfreie als auch kostenpflichtige Studienplätze. Dort zeigt sich, dass vor allem wohlhabende Familien von den bezahlten Plätzen profitieren.\n\nAbwägend komme ich zu dem Schluss, dass allgemeine Studiengebühren mehr schaden als nützen. Sinnvoller wäre es, die Hochschulen stärker staatlich zu finanzieren und das BAföG auszubauen.' },
  sprechen: [
    ['Sich informieren', 'Вы новичок в университете и звоните в студенческую службу, чтобы узнать о местах в общежитии. Задайте вопросы о цене, сроках и документах.', '30 с подготовка · 60 с ответ'],
    ['Rat geben', 'Ваш однокурсник не успевает готовиться к экзаменам из-за подработки. Дайте ему совет и обоснуйте его.', '60 с · 90 с'],
    ['Grafik beschreiben', 'Опишите график «Wie finanzieren Studierende ihr Studium?» (из задания Schreiben): тема, главные данные, сравнение.', '60 с · 90 с'],
    ['Meinung äußern', 'Нужно ли делать посещение лекций обязательным? Выскажите мнение и обоснуйте его.', '60 с · 90 с'],
    ['Vor- und Nachteile abwägen', 'Университет думает перенести все лекции в онлайн. Взвесьте преимущества и недостатки.', '90 с · 120 с'],
    ['Hypothesen formulieren', 'Что изменилось бы, если бы в Германии все студенты жили в общежитиях? Сформулируйте предположения.', '60 с · 90 с'],
    ['Stellung nehmen', 'Ваш друг считает, что учиться за границей — пустая трата времени. Возразите ему и приведите аргументы.', '60 с · 90 с'],
  ],
};

function tdfPrompt(kind) {
  if (kind === 'schreiben') return `Du bist ein erfahrener Bewerter für den digitalen TestDaF (Schreiben). Объяснения — по-русски.

ЗАДАНИЕ: ${TDF.schreiben.task}
Тема: «${TDF.schreiben.title}». Данные графика: ${TDF.schreiben.chart.bars.map(b => b[0] + ' ' + b[1] + '%').join(', ')}.

Я пришлю свой текст. Оцени его по критериям TestDaF: 1) выполнение задания и полнота (описание графика, аргументы за и против, своё мнение, ссылка на родную страну); 2) структура и связность (Kohärenz, связки); 3) лексика и стиль (академический регистр); 4) грамматика.
Для каждой ошибки: ❌ фрагмент → ✅ исправление + «почему так» одной строкой.
В конце: ориентировочный уровень TDN (3, 4 или 5) с объяснением, 3 совета, исправленная версия текста. Последней строкой строго: ИТОГ: X/10`;
  return `Du bist Prüferin im digitalen TestDaF (Sprechen). Проведи со мной тренировку всех семи заданий по очереди. Объяснения — по-русски, задания — по-немецки.

ЗАДАНИЯ (одно за раз; назови время подготовки и ответа, жди мой ответ):
${TDF.sprechen.map((s, k) => `${k + 1}. ${s[0]} — ${s[1]} (${s[2]})`).join('\n')}

После каждого ответа: оценка по шкале TDN 3/4/5, что было хорошо, 2–3 ошибки (❌ → ✅ + почему так), одна полезная фраза-«Redemittel» для этого типа задания.
В конце: общий уровень TDN, сильные и слабые стороны, план на неделю. Последней строкой строго: ИТОГ: X/10

Fang bitte mit Aufgabe 1 an.`;
}
function chartSvg(c) {
  const W = 560, bh = 34, H = c.bars.length * bh + 20; const max = Math.max(...c.bars.map(b => b[1]));
  return `<figure class="chart"><figcaption>${esc(c.title)}</figcaption><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(c.title)}">${c.bars.map((b, k) => { const w = (W - 190) * b[1] / max; return `<text x="0" y="${k * bh + 26}" font-size="15" fill="#1d1d1f">${esc(b[0])}</text><rect x="120" y="${k * bh + 10}" width="${w}" height="22" rx="3" fill="${k ? '#8a8d92' : '#e30d14'}"/><text x="${128 + w}" y="${k * bh + 26}" font-size="15" fill="#1d1d1f">${b[1]} %</text>`; }).join('')}</svg></figure>`;
}
const tdfResult = (k) => { const r = (Store.data.tdf || {})[k]; return r ? `<span class="muted small">последний результат: ${r.score}${r.max === 10 ? '/10' : '%'} · ${new Date(r.ts).toLocaleDateString('ru-RU')}</span>` : ''; };

Object.assign(PAGES, {
  testdaf(part) {
    const P = TDF.parts.find(p => p.id === part);
    if (!P) return `<div class="wrap"><section class="page-head"><span class="eyebrow">Экзамен</span><h1>TestDaF</h1>
        <p class="lead">Test Deutsch als Fremdsprache — экзамен для поступления в немецкие вузы. Сдаётся на компьютере в тестовом центре, четыре части, около трёх часов. Результат — уровень TDN 3, 4 или 5 отдельно по каждой части.</p></section>
      <section class="tdn">${TDF.tdn.map(t => `<div><b>${t[0]}</b><span>${t[1]}</span><p class="small muted">${t[2]}</p></div>`).join('')}</section>
      <section class="tdf-parts">${TDF.parts.map((p, k) => `<a class="rcard ${k % 2 ? 'dark' : ''}" href="#/testdaf/${p.id}">${ART.pattern(k)}<span class="n">${p.de}</span><span class="t">${p.ru}</span><span class="d">${p.n} · ${p.time}</span><span class="f"><span>Формат и тренировка</span><span>Открыть</span></span></a>`).join('')}</section>
      <section class="split2"><h2>Официальные материалы</h2><div><p>Бесплатные тренировочные задания и пробный экзамен — на официальном сайте TestDaF. Задания KLAR написаны с нуля в том же формате; «слитые» экзаменационные материалы мы не используем: это нарушает правила экзамена и авторское право.</p>
        <div class="lines red"><a target="_blank" rel="noopener" href="https://www.testdaf.de">testdaf.de — подготовка и пробный тест ↗</a><a href="#/syllabus">Программа A0–C2 и покрытие тем</a><a href="#/reader">Тексты в стиле экзамена</a></div></div></section>
      <section><h4 class="label">Что учить к TestDaF</h4><div class="glist">${['B2', 'C1'].flatMap(l => GRAMMAR.filter(g => g.level === l)).map(g => `<a class="gitem" href="#/grammar/${g.id}"><b>${esc(g.title)}</b><span>${g.level} · ${esc(g.struct)}</span></a>`).join('')}</div></section></div>`;
    const head = `<section class="page-head"><span class="eyebrow">TestDaF · ${P.n} · ${P.time}</span><h1>${P.de} — ${P.ru}</h1><p class="lead">${esc(P.what)}</p></section>
      <section class="strategy"><h4 class="label">Стратегии</h4><ol>${P.tips.map(t => `<li>${inl(t)}</li>`).join('')}</ol></section>`;
    if (part === 'lesen') { const L = TDF.lesen; return `<div class="wrap page">${head}<section class="notes"><h4 class="label">Тренировка · ${L.lv} ${tdfResult('lesen')}</h4><h2>${esc(L.title)}</h2>
        <p class="muted">Прочитайте текст и ответьте на вопросы. Любое слово кликабельно, перевод фразы — по кнопке. На экзамене перевода не будет: сначала попробуйте без него.</p>${textHtml(L.text)}
        <div class="row"><button class="btn red" id="tdGo">Ответить на вопросы ${arrow}</button></div><div id="tdQ"></div></section></div>`; }
    if (part === 'hoeren') { const H = TDF.hoeren; return `<div class="wrap page">${head}<section class="notes"><h4 class="label">Тренировка · ${H.lv} ${tdfResult('hoeren')}</h4><h2>${esc(H.title)}</h2>
        <p class="muted">Сначала прочитайте вопросы, затем прослушайте интервью один раз — как на экзамене. Текст откроется после ответов.</p>
        <div class="row"><button class="btn red" id="tdPlay">▶ Слушать интервью</button><button class="btn ghost" id="tdGo">Вопросы ${arrow}</button></div><div id="tdQ"></div><div id="tdScript" class="hidden">${textHtml(H.text)}</div></section></div>`; }
    if (part === 'schreiben') { const S = TDF.schreiben; const pr = tdfPrompt('schreiben'); return `<div class="wrap page">${head}<section class="notes"><h4 class="label">Тренировка · ${S.lv} ${tdfResult('schreiben')}</h4><h2>${esc(S.title)}</h2><p>${esc(S.task)}</p>${chartSvg(S.chart)}
        <h4 class="label">Полезные фразы</h4><div class="glist">${S.redemittel.map(r => `<div class="gitem"><b>${deHtml(r)}</b></div>`).join('')}</div>
        <h4 class="label">Ваш текст</h4><textarea class="field" id="tdText" rows="12" placeholder="Schreiben Sie hier …">${esc(localStorage.getItem('klar-tdf-text') || '')}</textarea><p class="small muted" id="tdCount"></p><div id="tdVar"></div>
        <h4 class="label">Проверка с ChatGPT</h4><p class="muted">Скопируйте промт, затем отправьте свой текст. ChatGPT оценит по критериям TestDaF и поставит «ИТОГ: X/10».</p>
        <textarea class="field prompt" readonly rows="8">${esc(pr)}</textarea>
        <div class="row"><button class="btn red" data-copy>Скопировать промт</button><a class="btn ghost" target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(pr)}">Открыть в ChatGPT ↗</a></div>
        <div class="row"><input class="field" type="number" min="0" max="10" step="0.5" id="gs" style="width:90px" placeholder="0–10"><button class="btn ghost" id="tdSave">Сохранить оценку</button></div>
        <div class="row"><button class="btn ghost" id="tdMuster">Показать образец ответа</button></div><div id="tdM" class="hidden">${S.muster.split('\n\n').map(p => `<p class="de">${deHtml(p)}</p>`).join('')}</div></section></div>`; }
    if (part === 'sprechen') { const pr = tdfPrompt('sprechen'); return `<div class="wrap page">${head}<section class="notes"><h4 class="label">Семь заданий ${tdfResult('sprechen')}</h4>
        <div class="glist">${TDF.sprechen.map((s, k) => `<div class="gitem"><b>${k + 1}. ${esc(s[0])}</b><span>${esc(s[1])}</span><span class="muted small">${esc(s[2])}</span><button class="btn ghost sm" data-timer="${k}">⏱ Таймер</button></div>`).join('')}</div>
        <div id="tdTimer" class="lead"></div>
        <h4 class="label">Симулятор с ChatGPT</h4><p class="muted">Лучше всего в голосовом режиме: ChatGPT задаёт задания по очереди и оценивает каждый ответ по шкале TDN.</p>
        <textarea class="field prompt" readonly rows="8">${esc(pr)}</textarea>
        <div class="row"><button class="btn red" data-copy>Скопировать промт</button><a class="btn ghost" target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(pr)}">Открыть в ChatGPT ↗</a></div>
        <div class="row"><input class="field" type="number" min="0" max="10" step="0.5" id="gs" style="width:90px" placeholder="0–10"><button class="btn ghost" id="tdSave">Сохранить оценку</button></div></section></div>`; }
    return notFound();
  },

  syllabus(lvId) {
    const lvs = lvId ? LEVELS.filter(l => l.id === lvId) : LEVELS;
    const total = LEVELS.reduce((a, l) => a + l.plan.length, 0), ready = LEVELS.reduce((a, l) => a + l.lessons.length, 0);
    return `<div class="wrap"><section class="page-head"><span class="eyebrow">Программа</span><h1>Все темы A0–C2</h1>
      <p class="lead">Полный перечень тем и грамматики по уровням — по официальным спискам Goethe-Institut (A1–B1), шкале CEFR (B2–C2) и тематике TestDaF. У каждой темы — урок, где она проходится; у каждой грамматической темы — объяснение и тренировка, доступные уже сейчас.</p>
      <p class="small muted">Готово уроков: ${ready} из ${total}. Грамматика: ${GRAMMAR.length} тем — все с объяснением «почему так» и упражнениями.</p>
      <div class="lv-chips"><a class="chip ${lvId ? '' : 'on'}" href="#/syllabus">Все</a>${LEVELS.map(l => `<a class="chip ${lvId === l.id ? 'on' : ''}" href="#/syllabus/${l.id}">${l.id}</a>`).join('')}</div></section>
      ${lvs.map(l => { const gs = GRAMMAR.filter(g => g.level === l.id); return `<section><div class="sec-head"><h2>${l.id} · ${esc(l.name)}</h2><span class="muted small">уроков ${l.lessons.length}/${l.plan.length} · тем ${l.syl.length} · грамматики ${gs.length}</span></div>
        ${stdBlock(l.id)}
        <div class="syl"><div><h4 class="label">Темы</h4>${l.syl.map(([t, id]) => { const ok = !!LESSONS[id]; const p = l.plan.find(x => x[0] === id); return `<div class="syl-row"><i class="${ok ? 'ok' : 'soon'}">${ok ? '✓' : '○'}</i><span>${esc(t)}</span>${ok ? `<a href="#/lesson/${id}">урок ${lessonNo(id)}</a>` : `<em>${esc(p ? p[1] : id)} · скоро</em>`}</div>`; }).join('')}</div>
        <div><h4 class="label">Грамматика</h4>${gs.map(g => { const ok = !!LESSONS[g.in]; return `<div class="syl-row"><i class="ok">✓</i><a href="#/grammar/${g.id}">${esc(g.title)}</a>${ok ? `<a href="#/lesson/${g.in}">урок ${lessonNo(g.in)}</a>` : `<a href="#/practice/grammar-${g.id}">тренировка</a>`}</div>`; }).join('')}</div></div></section>`; }).join('')}</div>`;
  },
});

Object.assign(AFTER, {
  testdaf(part) {
    const save = (k, score, max) => { Store.data.tdf = Store.data.tdf || {}; Store.data.tdf[k] = { score, max, ts: Date.now() }; Store.save(); };
    const quiz = (k, set, onDone) => runQuiz($('#tdQ'), set.q.map(r => ({ type: 'mc', skill: k === 'lesen' ? 'reading' : 'listening', lesson: 'tdf:' + k, prompt: `<div class="q-ru">${esc(r.q)}</div>`, options: r.o, answer: r.a, why: r.why })), { onDone: r => { save(k, r.pct, 100); onDone && onDone(); } });
    if (part === 'lesen') $('#tdGo').onclick = () => quiz('lesen', TDF.lesen);
    if (part === 'hoeren') {
      $('#tdPlay').onclick = () => Audio.sayMany(TDF.hoeren.text.map(l => l.t));
      $('#tdGo').onclick = () => quiz('hoeren', TDF.hoeren, () => $('#tdScript').classList.remove('hidden'));
    }
    if (part === 'schreiben' || part === 'sprechen') {
      const m = $('.page'); bindPrompt(m, tdfPrompt(part), 'tdf:' + part, route);
      $('#tdSave').onclick = () => { const v = parseFloat($('#gs').value); if (isNaN(v) || v < 0 || v > 10) return toast('Оценка от 0 до 10'); save(part, v, 10); Store.record(part === 'schreiben' ? 'writing' : 'speaking', v >= 6, 'tdf'); toast('Оценка сохранена'); route(); };
    }
    if (part === 'schreiben') {
      const t = $('#tdText'), c = () => { const n = (t.value.match(/\S+/g) || []).length; $('#tdCount').textContent = `${n} слов${n < 200 ? ' · цель ~250' : ''}`; try { localStorage.setItem('klar-tdf-text', t.value); } catch (e) {} if (typeof varHint === 'function') varHint(t.value, $('#tdVar')); };
      t.oninput = c; c(); $('#tdMuster').onclick = () => $('#tdM').classList.toggle('hidden');
    }
    if (part === 'sprechen') {
      let timer = null;
      $$('[data-timer]').forEach(b => b.onclick = () => {
        clearInterval(timer); const s = TDF.sprechen[+b.dataset.timer]; const [prep, ans] = (s[2].match(/\d+/g) || [60, 90]).map(Number);
        let phase = 'Подготовка', left = prep; const box = $('#tdTimer');
        const tick = () => { box.innerHTML = `<b>${phase}: ${left} с</b> · ${esc(s[0])}`; if (left-- <= 0) { if (phase === 'Подготовка') { phase = 'Ответ'; left = ans; Audio.say('Bitte sprechen Sie jetzt.'); } else { clearInterval(timer); box.innerHTML = '<b>Время вышло.</b>'; } } };
        tick(); timer = setInterval(tick, 1000);
      });
    }
  },
});

/* сверка уровня с официальными требованиями (реестр standards.js) */
function stdBlock(lv) {
  if (typeof stdStatus !== 'function' || !STD[lv]) return '';
  const st = stdStatus(lv); const ok = st.filter(i => i.ok).length; const cats = [...new Set(st.map(i => i.cat))];
  return `<div class="stdbox"><h4 class="label">Сверка с официальными требованиями · ${ok}/${st.length}</h4><p class="small muted">${esc(STD[lv].src)}</p>
    ${cats.map(c => { const its = st.filter(i => i.cat === c); const n = its.filter(i => i.ok).length;
      return `<details${n < its.length ? ' open' : ''}><summary><b>${STD_CAT[c]}</b> <span class="muted">${n}/${its.length}</span></summary>${its.map(i => { const r = i.rs.find(x => x.ok);
        return `<div class="syl-row"><i class="${i.ok ? 'ok' : 'soon'}">${i.ok ? '✓' : '○'}</i><span>${esc(i.de)} <span class="muted small">— ${esc(i.ru)}</span></span>${r && r.href ? `<a href="${r.href}">${esc(r.label.length > 38 ? r.label.slice(0, 36) + '…' : r.label)}</a>` : '<em>в работе</em>'}</div>`; }).join('')}</details>`; }).join('')}</div>`;
}
