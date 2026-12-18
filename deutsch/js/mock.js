/* =====================================================================
   KLAR — пробный экзамен уровня с таймером (формат Goethe / telc):
   модули Lesen → Hören → Schreiben → Sprechen из заданий уроков уровня.
   Модуль сдан от 60 % — как на экзаменах Goethe-Zertifikat.
   ===================================================================== */
const MOCK_MIN = { // минуты: чтение (2 текста), слушание (2 записи), письмо (1 задание), подготовка к устной части
  A1: [20, 12, 15, 3], A2: [20, 15, 20, 5], B1: [30, 15, 25, 10], B2: [30, 20, 40, 15], C1: [35, 20, 45, 15], C2: [40, 20, 50, 15],
};
const MOCK_PARTS = [['lesen', 'Lesen', 'Чтение'], ['hoeren', 'Hören', 'Слушание'], ['schreiben', 'Schreiben', 'Письмо'], ['sprechen', 'Sprechen', 'Говорение']];
function mockTasks(lv) {
  const all = LEVELS.find(l => l.id === lv).lessons.flatMap(id => (LESSONS[id].tasks || []).map((t, n) => ({ id, n, t })));
  const pick = (k, c) => sample(all.filter(x => x.t.k === k && (k === 'lesen' || k === 'hoeren' ? (x.t.q || []).length : (x.t.model || []).length)), c);
  return { lesen: pick('lesen', 2), hoeren: pick('hoeren', 2), schreiben: pick('schreiben', 1), sprechen: pick('sprechen', 1) };
}
const mm = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
let mockTimer = null;
function mockClock(sec, onEnd) {
  clearInterval(mockTimer); let left = sec; const tick = () => {
    const el = $('#mkT'); if (!el) { clearInterval(mockTimer); return; }
    el.textContent = mm(left); el.classList.toggle('low', left <= 60);
    if (left-- <= 0) { clearInterval(mockTimer); toast('Время вышло'); onEnd(); }
  }; tick(); mockTimer = setInterval(tick, 1000);
}

Object.assign(PAGES, {
  mock(lv) {
    const L = LEVELS.find(l => l.id === lv); const T = MOCK_MIN[lv]; if (!L || !T) return notFound();
    const last = (Store.data.mock || {})[lv];
    return `<div class="wrap page"><section class="page-head"><span class="eyebrow">Пробный экзамен · ${lv}</span><h1>Экзамен ${lv} с таймером</h1>
      <p class="lead">Как настоящий Goethe / telc: четыре модуля подряд, у каждого своё время. Задания берутся из уроков уровня в случайном порядке. Как на экзамене, перевода и словаря нет — они появятся в разборе после модуля. Модуль сдан, если набрано 60 % и больше.</p></section>
      <section id="mk"><div class="glist">${MOCK_PARTS.map(([k, de, ru], i) => `<div class="gitem"><b>${de} · ${ru}</b><span>${i === 3 ? `подготовка ${T[3]} мин + ответ 5 мин` : T[i] + ' мин'}${i === 0 ? ' · 2 текста' : i === 1 ? ' · 2 записи, каждую можно прослушать 2 раза' : i === 2 ? ' · 1 задание, оценка по образцу или в ChatGPT' : ' · оценка по образцу'}</span></div>`).join('')}</div>
      ${last ? `<p class="small muted">Последняя попытка ${new Date(last.ts).toLocaleDateString('ru-RU')}: ${MOCK_PARTS.map(([k, de]) => `${de} ${last.parts[k] ?? '—'}%`).join(' · ')} — ${last.ok ? '✓ сдан' : '✗ не сдан'}</p>` : ''}
      <div class="row"><button class="btn red" id="mkGo">Начать экзамен</button><a class="btn ghost" href="#/level/${lv}">К уровню</a></div></section></div>`;
  }
});

AFTER.mock = lv => {
  const go = $('#mkGo'); if (!go) return;
  go.onclick = () => {
    const T = MOCK_MIN[lv]; const tasks = mockTasks(lv); const res = {}; const box = $('#mk'); let step = 0;
    const head = (de, ru) => `<div class="mkbar"><b>${de} · ${ru}</b><span>Осталось <b id="mkT">—</b></span></div>`;
    const next = () => { step++; window.scrollTo(0, 0); run(); };
    const quizPart = (k) => { // Lesen / Hören: тексты и все вопросы на одной странице, как в бланке
      const [, de, ru] = MOCK_PARTS[step]; const items = tasks[k]; const plays = {};
      box.innerHTML = head(de, ru) + items.map((x, j) => `<div class="mkt"><h3>${esc(x.t.title)}</h3><p class="small muted">${esc(x.t.task || '')}</p>
        ${k === 'hoeren' ? `<button class="btn ghost" data-mkplay="${j}">▶ Слушать (осталось 2)</button>` : `<div class="doc mkdoc">${x.t.text.map(l => `<p>${l.s ? `<b>${esc(l.s)}:</b> ` : ''}${esc(l.t)}</p>`).join('')}</div>`}
        ${x.t.q.map((q, i) => `<div class="mkq"><p>${j + 1}.${i + 1} ${esc(q.q)}</p>${shuffle(q.o.map((o, m) => m)).map(m => `<label class="mko"><input type="radio" name="q${j}_${i}" value="${m}"> ${esc(q.o[m])}</label>`).join('')}<div class="mkwhy small"></div></div>`).join('')}</div>`).join('')
        + `<div class="row"><button class="btn red" id="mkDone">Сдать модуль</button></div>`;
      $$('[data-mkplay]', box).forEach(b => b.onclick = () => { const j = +b.dataset.mkplay; plays[j] = (plays[j] || 0) + 1; if (plays[j] > 2) return toast('Запись можно прослушать только 2 раза');
        Audio.say(items[j].t.text.map(l => l.t).join(' ')); b.textContent = plays[j] >= 2 ? 'Прослушано 2 раза' : '▶ Слушать ещё раз (осталось 1)'; if (plays[j] >= 2) b.disabled = true; });
      const finish = () => { clearInterval(mockTimer); let c = 0, t = 0;
        items.forEach((x, j) => x.t.q.forEach((q, i) => { t++; const v = $(`input[name="q${j}_${i}"]:checked`, box); const ok = v && +v.value === q.a; if (ok) c++;
          const w = $$('.mkq', $$('.mkt', box)[j])[i]; w.classList.add(ok ? 'ok' : 'bad'); $('.mkwhy', w).textContent = `${ok ? '✓' : '✗ Верно: ' + q.o[q.a] + '.'} ${q.why || ''}`; Store.record(k === 'hoeren' ? 'listening' : 'reading', ok, x.id); }));
        res[k] = pct(c, t); $$('input', box).forEach(x => x.disabled = true);
        if (k === 'hoeren') $$('.mkt', box).forEach((el, j) => el.insertAdjacentHTML('beforeend', `<details><summary class="small">Текст записи</summary><div class="doc">${textHtml(items[j].t.text)}</div></details>`));
        $('#mkDone', box).outerHTML = `<p class="lead">${de}: ${c} из ${t} — ${res[k]}% ${res[k] >= 60 ? '✓' : '✗'}</p><button class="btn red" id="mkNext">Следующий модуль →</button>`; $('#mkNext', box).onclick = next; };
      $('#mkDone', box).onclick = finish; mockClock(T[step] * 60, finish);
    };
    const selfScore = (k, html, onSave) => { box.insertAdjacentHTML('beforeend', `<div class="mkself">${html}<label class="label">Оценка 0–10 (по образцу или от ChatGPT)</label><div class="row"><input class="field" id="mkS" type="number" min="0" max="10" step="0.5" style="max-width:120px"><button class="btn red" id="mkSave">Сохранить и дальше →</button></div></div>`);
      $('#mkSave', box).onclick = () => { const v = parseFloat($('#mkS', box).value); if (isNaN(v) || v < 0 || v > 10) return toast('Оценка от 0 до 10'); res[k] = Math.round(v * 10); onSave && onSave(v); next(); }; };
    const run = () => {
      if (step >= 4) return result();
      const [k, de, ru] = MOCK_PARTS[step]; const x = (tasks[k] || [])[0];
      if (k === 'lesen' || k === 'hoeren') { if (!tasks[k].length) { res[k] = null; return next(); } return quizPart(k); }
      if (!x) { res[k] = null; return next(); }
      if (k === 'schreiben') {
        box.innerHTML = head(de, ru) + `<div class="mkt"><h3>${esc(x.t.title)}</h3><p>${esc(x.t.task)}</p>${x.t.points ? `<ul class="pts">${x.t.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
          <textarea class="field" id="mkW" rows="12" placeholder="Schreiben Sie hier…"></textarea><p class="small muted" id="mkWc"></p><div id="mkWv"></div></div><div class="row"><button class="btn red" id="mkDone">Сдать текст</button></div>`;
        const w = $('#mkW', box); w.oninput = () => { $('#mkWc', box).textContent = `Слов: ${(w.value.match(/\S+/g) || []).length}${x.t.words ? ' из ~' + x.t.words : ''}`; if (typeof varHint === 'function' && ['B2', 'C1', 'C2'].includes(lv)) varHint(w.value, $('#mkWv', box)); };
        const finish = () => { clearInterval(mockTimer); w.readOnly = true; $('#mkDone', box).remove(); const prompt = writePrompt(x.id, x.t, w.value);
          selfScore('schreiben', `<h4 class="label">Образец</h4><div class="doc">${textHtml(x.t.model)}</div><h4 class="label">Проверка в ChatGPT</h4><textarea class="field prompt" readonly rows="4">${esc(prompt)}</textarea><div class="row"><button class="btn ghost" id="mkCopy">Скопировать промт с моим текстом</button></div>`);
          $('#mkCopy', box).onclick = () => navigator.clipboard.writeText(prompt).then(() => toast('Промт скопирован'), () => toast('Скопируйте вручную')); };
        $('#mkDone', box).onclick = finish; mockClock(T[2] * 60, finish); return;
      }
      box.innerHTML = head(de, ru) + `<div class="mkt"><h3>${esc(x.t.title)}</h3><p>${esc(x.t.task)}</p>${x.t.cards ? `<div class="row">${x.t.cards.map(c => `<span class="chip">${esc(c)}</span>`).join('')}</div>` : ''}
        <p class="small muted">Сначала подготовка: можно делать заметки. Потом 5 минут говорите вслух — лучше записать себя на диктофон.</p><textarea class="field" rows="5" placeholder="Заметки…"></textarea></div><div class="row"><button class="btn red" id="mkDone">Я готов(а) говорить</button></div>`;
      const speak = () => { clearInterval(mockTimer); const b = $('#mkDone', box); b.textContent = 'Закончить ответ'; $('.mkbar b', box).textContent = 'Sprechen · ответ';
        b.onclick = end; mockClock(5 * 60, end); };
      const end = () => { clearInterval(mockTimer); $('#mkDone', box).remove(); selfScore('sprechen', `<h4 class="label">Образец ответа</h4><div class="doc">${textHtml(x.t.model)}</div>`); };
      $('#mkDone', box).onclick = speak; mockClock(T[3] * 60, speak);
    };
    const result = () => {
      const parts = Object.fromEntries(MOCK_PARTS.map(([k]) => [k, res[k]])); const vals = Object.values(parts).filter(v => v != null); const ok = vals.length > 0 && vals.every(v => v >= 60);
      (Store.data.mock = Store.data.mock || {})[lv] = { ts: Date.now(), parts, ok }; Store.save();
      box.innerHTML = `<div class="quiz result"><div class="huge">${ok ? '✓' : '✗'}</div><p class="lead">${ok ? 'Экзамен сдан: все модули от 60 %.' : 'Пока не сдан: модуль считается сданным от 60 %.'}</p>
        <div class="skill-row">${MOCK_PARTS.map(([k, de]) => `<div><span>${de}</span><b>${parts[k] == null ? '—' : parts[k] + '%'}</b></div>`).join('')}</div>
        <div class="row"><a class="btn ghost" href="#/mock/${lv}" onclick="setTimeout(route)">Ещё раз (другие задания)</a><a class="btn red" href="#/level/${lv}">К уровню</a></div></div>`;
    };
    run();
  };
};
