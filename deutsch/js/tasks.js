/* =====================================================================
   KLAR — задания в формате экзамена (Lesen / Hören / Schreiben / Sprechen)
   и речевые формулы (Redemittel) урока.
   Задание урока: L.tasks = [{ k: 'lesen'|'hoeren'|'schreiben'|'sprechen', title, ts (тип текста), … }]
   ===================================================================== */
const TASK_K = { lesen: ['Lesen', 'Чтение'], hoeren: ['Hören', 'Слушание'], schreiben: ['Schreiben', 'Письмо'], sprechen: ['Sprechen', 'Говорение'] };
function taskKey(id, n) { return id + '.' + n; }
function taskScore(id, n) { return (Store.data.tasks || {})[taskKey(id, n)]; }
function setTaskScore(id, n, p) { const t = Store.data.tasks = Store.data.tasks || {}; t[taskKey(id, n)] = Math.max(t[taskKey(id, n)] || 0, p); Store.save(); }

/* Redemittel: формулы для речевых действий */
function rmHtml(L) {
  if (!L.rm || !L.rm.length) return '';
  return `<h2 class="n-h"><span>R</span>Redemittel — как это сказать</h2><p class="muted">Готовые фразы для ситуаций урока. ▶ — послушать, повторяйте вслух.</p>
    <div class="rm">${L.rm.map(r => `<div class="ex"><button class="play" data-say="${esc(r.de)}">▶</button><div><div class="de">${deHtml(r.de)}</div><div class="ru">${esc(r.ru)}${r.f ? ` <span class="tag">${esc(r.f)}</span>` : ''}</div></div></div>`).join('')}</div>`;
}

MOUNT.tasks = item => {
  const id = item.dataset.lesson; const L = LESSONS[id]; const m = $('.mount', item);
  m.innerHTML = `<p class="muted">Задания как на экзамене: тот же тип текста и та же задача. В каждом — «почему так» и образец.</p>
    <div class="glist">${L.tasks.map((t, n) => `<button class="gitem" data-task="${n}" style="text-align:left"><b>${TASK_K[t.k][0]} · ${esc(t.title)}</b><span>${esc(t.ts || '')}${taskScore(id, n) != null ? ' · ' + taskScore(id, n) + '%' : ''}</span></button>`).join('')}</div><div class="tbox"></div>`;
  $$('[data-task]', m).forEach(b => b.onclick = () => openTask(id, +b.dataset.task, $('.tbox', m)));
};

function openTask(id, n, box) {
  const t = LESSONS[id].tasks[n]; const done = p => { setTaskScore(id, n, p); };
  const head = `<h3 class="t-h">${TASK_K[t.k][0]} · ${esc(t.title)}</h3><p class="lead">${esc(t.task || '')}</p>`;
  if (t.k === 'lesen' || t.k === 'hoeren') {
    const listen = t.k === 'hoeren';
    box.innerHTML = `${head}${listen ? `<div class="row"><button class="btn red" id="tPlay">▶ Слушать</button><button class="btn ghost" id="tShow">Показать текст</button></div><div id="tText" class="hidden">${textHtml(t.text)}</div>` : `<div class="doc">${textHtml(t.text)}</div>`}<div class="qbox"></div>`;
    if (listen) { $('#tPlay', box).onclick = () => Audio.say(t.text.map(l => l.t).join(' ')); $('#tShow', box).onclick = () => $('#tText', box).classList.toggle('hidden'); }
    runQuiz($('.qbox', box), t.q.map(q => ({ type: 'mc', skill: listen ? 'listening' : 'reading', lesson: id, prompt: `<div class="q-ru">${esc(q.q)}</div>`, options: q.o, answer: q.a, why: q.why })), { onDone: r => done(r.pct) });
  } else if (t.k === 'schreiben') {
    const essay = isEssay(t); const saved = localStorage.getItem('klar-task-' + taskKey(id, n)) || '';
    const form = t.form ? `<div class="form">${t.form.map((f, i) => `<label class="frow"><span>${esc(f[0])}</span><input class="field" data-fi="${i}" placeholder="${esc(f[1] || '')}" autocomplete="off"><small class="fwhy muted"></small></label>`).join('')}</div><div class="row"><button class="btn red" id="fCheck">Проверить</button></div><div class="tplres"></div>` : '';
    const tpl = t.tpl ? `<h4 class="label">${essay ? 'Шаг 1 — ' : ''}Шаблон ответа: заполните пропуски, сайт проверит сам</h4><p class="small muted">Под пропуском — подсказка. Регистр букв и ä/ae не важны.</p>
      <div class="doc tpl">${t.tpl.map((line, li) => `<p>${tplLine(line, li)}</p>`).join('')}</div>
      <div class="row"><button class="btn red" id="tplCheck">Проверить</button><button class="btn ghost" id="tplShow">Показать ответы</button></div><div class="tplres"></div>` : '';
    const free = `<textarea class="field" id="tW" rows="${essay ? 10 : 6}" placeholder="Schreiben Sie hier…">${esc(saved)}</textarea><p class="small muted" id="tWc"></p>${['B2', 'C1', 'C2'].includes((levelOf(id) || {}).id) ? '<div id="tWv"></div>' : ''}
      <h4 class="label">Промт для проверки в ChatGPT</h4><p class="small muted">Сочинение автоматически не проверить: у каждого свой текст. Кнопка копирует промт вместе с вашим текстом — вставьте его в ChatGPT.</p>
      <textarea class="field prompt" readonly rows="5" id="tP"></textarea><div class="row"><button class="btn red" data-copy>Скопировать промт с моим текстом</button></div>`;
    box.innerHTML = `${head}${t.points ? `<h4 class="label">Что должно быть в тексте</h4><ul class="pts">${t.points.map(p => `<li><label><input type="checkbox"> ${esc(p)}</label></li>`).join('')}</ul>` : ''}
      ${t.rmHint ? `<p class="small muted">Пригодится: ${t.rmHint.map(esc).join(' · ')}</p>` : ''}
      ${form}${tpl}
      ${!form ? (essay ? `<h4 class="label">Шаг 2 — своё сочинение${t.words ? ' (~' + t.words + ' слов)' : ''}</h4>${free}` : `<details class="freew"><summary class="small">Написать свой вариант целиком (по желанию, проверка в ChatGPT)</summary>${free}</details>`) : ''}
      <div class="row"><button class="btn ghost" id="tModel">Показать образец целиком</button></div>
      <div id="tM" class="hidden"><h4 class="label">Образец (Musterlösung)</h4><div class="doc">${textHtml(t.model)}</div>${t.why ? `<p class="small">${esc(t.why)}</p>` : ''}</div>`;
    if (!form) {
      const prompt = () => writePrompt(id, t, $('#tW', box).value);
      const wc = () => { const v = $('#tW', box).value; localStorage.setItem('klar-task-' + taskKey(id, n), v); $('#tWc', box).textContent = `Слов: ${(v.match(/\S+/g) || []).length}${t.words ? ' из ~' + t.words : ''}`; $('#tP', box).value = prompt(); if (typeof varHint === 'function') varHint(v, $('#tWv', box)); };
      $('#tW', box).oninput = wc; wc();
      $('[data-copy]', box).onclick = () => navigator.clipboard.writeText(prompt()).then(() => toast('Промт с вашим текстом скопирован — вставьте в ChatGPT'), () => { $('#tP', box).select(); toast('Скопируйте промт вручную'); });
    }
    if (t.tpl) {
      $('#tplCheck', box).onclick = () => { const r = tplCheck(box, false); done(r.pct); Store.addPoints('writing', r.ok, r.total, id); };
      $('#tplShow', box).onclick = () => tplCheck(box, true);
    }
    if (form) $('#fCheck', box).onclick = () => { const r = formCheck(t, box); done(r); Store.addPoints('writing', Math.round(r / 10), 10, id); };
    $('#tModel', box).onclick = () => { $('#tM', box).classList.remove('hidden'); if (!t.tpl && !form) done(100); };
  } else if (t.k === 'sprechen') {
    box.innerHTML = `${head}${t.cards ? `<h4 class="label">Карточки</h4><div class="cards-row">${t.cards.map(c => `<span class="kcard">${esc(c)}</span>`).join('')}</div>` : ''}
      <h4 class="label">Образец</h4>${textHtml(t.model)}
      <div class="row"><button class="btn ghost" data-copy>Промт для ролевой игры в ChatGPT</button></div>
      <div class="row"><span class="muted small">Как получилось?</span><button class="btn ghost" data-s="40">Трудно</button><button class="btn ghost" data-s="70">Нормально</button><button class="btn ghost" data-s="100">Легко</button></div>`;
    $('[data-copy]', box).onclick = () => { const p = `Du bist Prüferin in der mündlichen Prüfung (${levelOf(id).id}, Goethe-Zertifikat). Проведи со мной по-немецки задание: «${t.task}»${t.cards ? '. Карточки: ' + t.cards.join(', ') : ''}. Говори медленно, задавай вопросы по одному, после каждого моего ответа — короткая поправка по-русски. В конце: «ИТОГ: X/10» и 3 совета.`;
      navigator.clipboard.writeText(p).then(() => toast('Промт скопирован — вставьте в ChatGPT (лучше в голосовом режиме)'), () => toast('Не удалось скопировать')); };
    $$('[data-s]', box).forEach(b => b.onclick = () => { done(+b.dataset.s); Store.addPoints('speaking', +b.dataset.s / 10, 10, id); toast('Сохранено'); });
  }
  box.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
/* ---------- письмо: шаблон с автопроверкой ---------- */
// пропуск в шаблоне: {{ответ|вариант::подсказка::почему так}}
function tplParse(g) { const [a, hint, why] = g.split('::'); return { ans: a.split('|'), hint: hint || '', why: why || '' }; }
function tplLine(line, li) {
  let k = 0;
  return line.split(/(\{\{.+?\}\})/).map(part => {
    const m = part.match(/^\{\{(.+)\}\}$/); if (!m) return esc(part);
    const g = tplParse(m[1]); const w = Math.max(5, ...g.ans.map(a => a.length)) + 1;
    return `<span class="gapw"><input class="gapin" data-g="${li}-${k++}" data-ans="${esc(g.ans.join('|'))}" data-why="${esc(g.why)}" style="width:${w}ch" autocomplete="off" autocapitalize="off" spellcheck="false"><small>${esc(g.hint)}</small></span>`;
  }).join('');
}
function normDe(s) { return String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[„“"'’.,!?;:()–-]/g, ' ').replace(/\s+/g, ' ').trim(); }
function tplCheck(box, reveal) {
  const ins = $$('.gapin', box); let ok = 0; const wrong = [];
  ins.forEach(inp => {
    const ans = inp.dataset.ans.split('|'); const good = ans.some(a => normDe(a) === normDe(inp.value));
    if (reveal && !good) inp.value = ans[0];
    inp.classList.toggle('ok', good || reveal); inp.classList.toggle('bad', !good && !reveal);
    if (good) ok++; else wrong.push(inp);
  });
  const pct = Math.round(ok / ins.length * 100);
  const alt = i => i.dataset.ans.includes('|') ? ` (или ${esc(i.dataset.ans.split('|').slice(1).join(', '))})` : '';
  $('.tplres', box).innerHTML = reveal
    ? `<h4 class="label">Почему так</h4>${ins.map(i => `<p class="small"><b>${esc(i.dataset.ans.split('|')[0])}</b>${alt(i)} — ${esc(i.dataset.why)}</p>`).join('')}`
    : `<p><b>${ok} из ${ins.length}</b> (${pct}%)${pct === 100 ? ' — всё верно!' : ''}</p>${wrong.map(i => `<p class="small">✗ ${i.value.trim() ? `«${esc(i.value)}» → ` : ''}<b>${esc(i.dataset.ans.split('|')[0])}</b>${alt(i)} — ${esc(i.dataset.why)}</p>`).join('')}`;
  return { ok, total: ins.length, pct };
}
function formCheck(t, box) {
  let ok = 0;
  t.form.forEach((f, i) => {
    const inp = $(`[data-fi="${i}"]`, box); const v = inp.value.trim(); const good = f[2] ? new RegExp(f[2], 'i').test(v) : !!v;
    inp.classList.toggle('ok', good); inp.classList.toggle('bad', !good);
    inp.nextElementSibling.textContent = good ? '' : (f[3] || 'Заполните поле.') + (f[1] ? ` Пример: ${f[1]}` : ''); if (good) ok++;
  });
  const pct = Math.round(ok / t.form.length * 100); $('.tplres', box).innerHTML = `<p><b>${ok} из ${t.form.length}</b> полей заполнены верно (${pct}%)</p>`; return pct;
}
const ESSAY_RE = /Erörterung|Forumsbeitrag|Artikel|Leserbrief|Buchbesprechung|Meinung|Argumentation/i;
function isEssay(t) { return t.essay != null ? t.essay : ESSAY_RE.test((t.ts || '') + ' ' + t.title); }
function writePrompt(id, t, txt) {
  const lv = levelOf(id).id;
  return `Ты — экзаменатор по немецкому языку (уровень ${lv}, критерии Goethe-Zertifikat / TestDaF). Проверь моё письменное задание и ответь по-русски.

Задание: ${t.task}${t.points ? '\nОбязательные пункты: ' + t.points.join('; ') : ''}${t.words ? '\nОбъём: около ' + t.words + ' слов.' : ''}

Что сделать:
1. Выпиши все ошибки по порядку: «было → правильно» и правило в одну строку.
2. Оцени по четырём критериям (0–5): выполнение задания (все пункты?), связность и логика, словарный запас, грамматика. Итог в процентах.
3. Перепиши мой текст на уровне ${lv}, сохранив мои мысли, и выдели улучшенные места.
4. Дай 3 конкретных совета и 5 полезных выражений для такого текста.

Мой текст:
${txt.trim() || '[вставьте сюда свой текст]'}`;
}
