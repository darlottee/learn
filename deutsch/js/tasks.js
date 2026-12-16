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
    const saved = localStorage.getItem('klar-task-' + taskKey(id, n)) || '';
    const form = t.form ? `<div class="form">${t.form.map((f, i) => `<label class="frow"><span>${esc(f[0])}</span><input class="field" data-fi="${i}" placeholder="${esc(f[1] || '')}"></label>`).join('')}</div>` : '';
    box.innerHTML = `${head}${t.points ? `<h4 class="label">Что должно быть в тексте</h4><ul class="pts">${t.points.map(p => `<li><label><input type="checkbox"> ${esc(p)}</label></li>`).join('')}</ul>` : ''}
      ${t.rmHint ? `<p class="small muted">Пригодится: ${t.rmHint.map(esc).join(' · ')}</p>` : ''}
      ${form || `<textarea class="field" id="tW" rows="8" placeholder="Schreiben Sie hier…">${esc(saved)}</textarea><p class="small muted" id="tWc"></p>`}
      <div class="row"><button class="btn red" id="tModel">Показать образец</button><button class="btn ghost" data-copy>Проверить в ChatGPT</button></div>
      <div id="tM" class="hidden"><h4 class="label">Образец (Musterlösung)</h4><div class="doc">${textHtml(t.model)}</div>${t.why ? `<p class="small">${esc(t.why)}</p>` : ''}</div>
      <textarea class="field prompt hidden" readonly rows="2"></textarea>`;
    const wc = () => { const v = $('#tW', box).value; localStorage.setItem('klar-task-' + taskKey(id, n), v); $('#tWc', box).textContent = `Слов: ${(v.match(/\S+/g) || []).length}${t.words ? ' из ~' + t.words : ''}`; };
    if (!form) { $('#tW', box).oninput = wc; wc(); }
    $('#tModel', box).onclick = () => { $('#tM', box).classList.remove('hidden'); done(form ? formScore(t, box) : 100); };
    $('[data-copy]', box).onclick = () => { const txt = form ? t.form.map((f, i) => f[0] + ': ' + $(`[data-fi="${i}"]`, box).value).join('\n') : $('#tW', box).value;
      const p = `Du bist Prüferin für Deutsch (${levelOf(id).id}). Проверь моё задание по-русски: ошибки (исправь и объясни правило), выполнены ли все пункты, оценка по шкале Goethe-Zertifikat. Задание: ${t.task}${t.points ? ' Пункты: ' + t.points.join('; ') : ''}\n\nМой текст:\n${txt}`;
      navigator.clipboard.writeText(p).then(() => toast('Промт с вашим текстом скопирован — вставьте в ChatGPT'), () => toast('Не удалось скопировать')); };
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
function formScore(t, box) { let ok = 0; t.form.forEach((f, i) => { const v = $(`[data-fi="${i}"]`, box).value.trim(); if (v) ok++; }); return Math.round(ok / t.form.length * 100); }
