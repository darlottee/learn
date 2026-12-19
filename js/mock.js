/* =====================================================================
   ZHI — пробный экзамен HSK / HSKK с таймером.
   Части как на экзамене HSK 3.0: 听力 → 阅读 → 书写, затем устная часть HSKK
   (описать картинку). Задания берутся из уроков уровня в случайном порядке.
   Во время частей перевода нет; разбор, образцы и «почему так» — после.
   Часть сдана от 80 % (принцип курса: «тяжело в учении — легко в бою»).
   ===================================================================== */
const MK_MIN = { // минуты: 听力, 阅读, 书写, подготовка к устной части, ответ
  1: [8, 10, 8, 1, 1], 2: [10, 12, 10, 1, 2], 3: [12, 15, 15, 2, 2], 4: [15, 20, 20, 2, 2], 5: [15, 25, 30, 3, 3],
  6: [20, 30, 35, 3, 3], 7: [20, 35, 45, 4, 3], 8: [25, 40, 50, 4, 3], 9: [25, 45, 55, 5, 4],
};
const MK_PASS = 80;
const MK_PARTS = [['listen', '听力', 'Аудирование'], ['read', '阅读', 'Чтение'], ['write', '书写', 'Письмо'], ['speak', '口语 · HSKK', 'Говорение']];
const mkPick = (arr, n) => shuffle(arr.slice()).slice(0, n);
function mkTasks(lv) {
  const ids = LEVELS.find(l => l.id === lv).lessons.filter(id => LESSONS[id]);
  const withQ = mkPick(ids.filter(id => (LESSONS[id].read || []).length), 4);
  const gaps = mkPick(ids.flatMap(id => (LESSONS[id].gap || []).map(g => ({ id, g }))), lv <= 2 ? 5 : 8);
  const tr = mkPick(ids.flatMap(id => (LESSONS[id].tr || []).map(t => ({ id, t }))), lv <= 2 ? 5 : 3);
  const es = mkPick(ids.filter(id => LESSONS[id].essay), 1)[0];
  const pic = mkPick(ids.filter(id => LESSONS[id].pic), 1)[0];
  return { listen: withQ.slice(0, 2), read: withQ.slice(2, 4), gaps, tr, es, pic };
}
const mkClockFmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
let mkTimer = null;
function mkClock(sec, onEnd) {
  clearInterval(mkTimer); let left = sec; const tick = () => {
    const el = $('#mkT'); if (!el) { clearInterval(mkTimer); return; }
    el.textContent = mkClockFmt(left); el.classList.toggle('low', left <= 60);
    if (left-- <= 0) { clearInterval(mkTimer); toast('Время вышло'); onEnd(); }
  }; tick(); mkTimer = setInterval(tick, 1000);
}
const mkNorm = s => s.replace(/[\s，。！？、“”‘’：；,.!?:;"'…—]/g, '');
function mkZhText(lines) { // текст без перевода, слова кликабельны
  return `<div class="doc mkdoc">${lines.map(l => { const who = l.who && CAST[l.who] ? CAST[l.who].name : (l.s ? l.s.replace(/\s+/g, '') : '');
    return `<p>${who ? `<b class="zh">${esc(who)}：</b>` : ''}<span class="zh">${tokHtml(l.t)}</span></p>`; }).join('')}</div>`;
}

Object.assign(PAGES, {
  mock(level) {
    const lv = LEVELS.find(l => l.id === +level); const T = MK_MIN[+level]; if (!lv || !T || !lv.lessons.length) return notFound();
    const last = (Store.data.mock || {})[lv.id];
    const desc = [
      `${T[0]} мин · 2 записи, каждую можно прослушать 2 раза, вопросы на понимание`,
      `${T[1]} мин · 2 текста с вопросами и ${lv.id <= 2 ? 5 : 8} пропусков в предложениях`,
      lv.id >= 3 ? `${T[2]} мин · ${3} перевода и текст ${LESSONS[lv.lessons[0]].essay ? LESSONS[lv.lessons[0]].essay.min + '–' + LESSONS[lv.lessons[0]].essay.max : ''} иероглифов с обязательными словами` : `${T[2]} мин · 5 предложений: перевести на китайский`,
      `подготовка ${T[3]} мин + ответ ${T[4]} мин · описать картинку, оценка по образцу`,
    ];
    return `<section class="page-head"><span class="eyebrow">Пробный экзамен · ${lv.code}</span><h1>${lv.code}: экзамен с таймером</h1>
      <p class="lead">Как настоящий HSK 3.0 + устный HSKK: части идут подряд, у каждой своё время. Задания берутся из уроков уровня в случайном порядке, так что каждая попытка — новая. Во время частей перевода нет; после каждой — разбор с правильными ответами и «почему так». Часть сдана от ${MK_PASS} %.</p></section>
      <section id="mk"><div class="glist">${MK_PARTS.map(([k, zh, ru], i) => `<div class="gitem"><b><span class="zh">${zh}</span> · ${ru}</b><span>${desc[i]}</span></div>`).join('')}</div>
      ${last ? `<p class="small muted">Последняя попытка ${new Date(last.ts).toLocaleDateString('ru-RU')}: ${MK_PARTS.map(([k, , ru]) => `${ru} ${last.parts[k] ?? '—'}%`).join(' · ')} — ${last.ok ? '✓ сдан' : '✗ не сдан'}</p>` : ''}
      <div class="row"><button class="btn pill" id="mkGo">Начать экзамен ${arrow}</button><a class="btn pill ghost" href="#/level/${lv.id}">К уровню</a></div></section>`;
  },
});

AFTER.mock = level => {
  const go = $('#mkGo'); if (!go) return;
  const lv = +level;
  go.onclick = () => {
    const T = MK_MIN[lv]; const tk = mkTasks(lv); const res = {}; const box = $('#mk'); let step = 0;
    const head = (zh, ru) => `<div class="mkbar"><b><span class="zh">${zh}</span> · ${ru}</b><span>Осталось <b id="mkT">—</b></span></div>`;
    const next = () => { step++; window.scrollTo(0, 0); run(); };
    const doneBtn = (label) => `<div class="row"><button class="btn pill" id="mkDone">${label}</button></div>`;
    const afterPart = (k, c, t) => {
      res[k] = pct(c, t); $$('input', box).forEach(x => x.disabled = true);
      const [, zh] = MK_PARTS[step];
      $('#mkDone', box).outerHTML = `<p class="lead">${zh}: ${c} из ${t} — ${res[k]}% ${res[k] >= MK_PASS ? '✓' : '✗'}</p><button class="btn pill" id="mkNext">Дальше ${arrow}</button>`;
      $('#mkNext', box).onclick = next;
    };
    const qHtml = (j, i, q) => `<div class="mkq"><p>${j + 1}.${i + 1} ${esc(q.q)}</p>${shuffle(q.o.map((o, m) => m)).map(m => `<label class="mko"><input type="radio" name="q${j}_${i}" value="${m}"> <span class="${/[一-鿿]/.test(q.o[m]) ? 'zh' : ''}">${esc(q.o[m])}</span></label>`).join('')}<div class="mkwhy small"></div></div>`;
    const grade = (sel, q) => { const v = $(sel, box); return v && +v.value === q.a; };
    const mark = (w, ok, q) => { w.classList.add(ok ? 'ok' : 'bad'); $('.mkwhy', w).innerHTML = `${ok ? '✓' : '✗ Верно: ' + zhAuto(q.o[q.a]) + '.'} ${zhAuto(q.why)}`; };

    const listen = () => {
      const items = tk.listen; const plays = {};
      if (!items.length) { res.listen = null; return next(); }
      box.innerHTML = head(...MK_PARTS[0].slice(1)) + items.map((id, j) => `<div class="mkt"><h3>Запись ${j + 1}</h3>
        <p class="small muted">Прослушайте и ответьте на вопросы. Запись можно прослушать 2 раза.</p>
        <button class="btn pill ghost" data-mkplay="${j}">▶ Слушать (осталось 2)</button>
        ${LESSONS[id].read.map((q, i) => qHtml(j, i, q)).join('')}</div>`).join('') + doneBtn('Сдать часть');
      $$('[data-mkplay]', box).forEach(b => b.onclick = () => {
        const j = +b.dataset.mkplay; plays[j] = (plays[j] || 0) + 1; if (plays[j] > 2) return toast('Запись можно прослушать только 2 раза');
        Audio.say(LESSONS[items[j]].text.map(sentenceOf).join('')); b.textContent = plays[j] >= 2 ? 'Прослушано 2 раза' : '▶ Слушать ещё раз (осталось 1)'; if (plays[j] >= 2) b.disabled = true;
      });
      const finish = () => {
        clearInterval(mkTimer); if ('speechSynthesis' in window) speechSynthesis.cancel(); let c = 0, t = 0;
        items.forEach((id, j) => LESSONS[id].read.forEach((q, i) => { t++; const ok = grade(`input[name="q${j}_${i}"]:checked`, q); if (ok) c++;
          mark($$('.mkq', $$('.mkt', box)[j])[i], ok, q); Store.record('listening', ok, id); }));
        $$('.mkt', box).forEach((el, j) => el.insertAdjacentHTML('beforeend', `<details><summary class="small">Текст записи с переводом</summary>${textHtml(LESSONS[items[j]].text)}</details>`));
        afterPart('listen', c, t);
      };
      $('#mkDone', box).onclick = finish; mkClock(T[0] * 60, finish);
    };

    const read = () => {
      const items = tk.read;
      box.innerHTML = head(...MK_PARTS[1].slice(1)) + items.map((id, j) => `<div class="mkt"><h3 class="zh">${tokHtml(LESSONS[id].title)}</h3>${mkZhText(LESSONS[id].text)}
        ${LESSONS[id].read.map((q, i) => qHtml(j, i, q)).join('')}</div>`).join('')
        + (tk.gaps.length ? `<div class="mkt" id="mkGaps"><h3>Выберите слово для пропуска</h3>${tk.gaps.map(({ g }, i) => qHtml(items.length, i, { ...g, q: g.q.replace('___', ' ____ ') })).join('')}</div>` : '')
        + doneBtn('Сдать часть');
      const finish = () => {
        clearInterval(mkTimer); let c = 0, t = 0;
        items.forEach((id, j) => LESSONS[id].read.forEach((q, i) => { t++; const ok = grade(`input[name="q${j}_${i}"]:checked`, q); if (ok) c++;
          mark($$('.mkq', $$('.mkt', box)[j])[i], ok, q); Store.record('reading', ok, id); }));
        tk.gaps.forEach(({ id, g }, i) => { t++; const ok = grade(`input[name="q${items.length}_${i}"]:checked`, g); if (ok) c++;
          const w = $$('.mkq', $('#mkGaps', box))[i]; mark(w, ok, g); $('.mkwhy', w).insertAdjacentHTML('beforeend', zhRich(g.qt || segment(g.q.replace('___', g.o[g.a])).join(' '), g.ru)); Store.record('reading', ok, id); });
        $$('.mkt', box).forEach((el, j) => { if (j < items.length) el.insertAdjacentHTML('beforeend', `<details><summary class="small">Текст с переводом</summary>${textHtml(LESSONS[items[j]].text)}</details>`); });
        afterPart('read', c, t);
      };
      $('#mkDone', box).onclick = finish; mkClock(T[1] * 60, finish);
    };

    const write = () => {
      const E = tk.es && LESSONS[tk.es].essay;
      box.innerHTML = head(...MK_PARTS[2].slice(1)) + `<div class="mkt"><h3>Переведите на китайский</h3>
        ${tk.tr.map(({ t }, i) => `<div class="mkq mktr"><p>${i + 1}. ${esc(t.ru)}</p><input class="field zh" data-tr="${i}" placeholder="写在这里……" autocomplete="off"><div class="mkwhy small"></div></div>`).join('')}</div>
        ${E ? `<div class="mkt"><h3>Напишите текст</h3><p class="q-ru">${esc(E.q)}</p>
          <p class="muted">${E.min}–${E.max} иероглифов. Обязательно используйте: ${E.kw.map(k => `<b class="zh kw">${esc(k)}</b>`).join(' ')}</p>
          <textarea class="field essay" id="mkW" rows="12" placeholder="写在这里……"></textarea><div class="essay-meta"><span id="mkWc"></span><span id="mkKw"></span></div></div>` : ''}
        ${doneBtn('Сдать часть')}`;
      const w = $('#mkW', box);
      const upd = () => { const t = w.value, n = hanCount(t); $('#mkWc', box).innerHTML = `<b class="${n >= E.min && n <= E.max ? 'ok' : ''}">${n}</b> / ${E.min}–${E.max} иероглифов`;
        $('#mkKw', box).innerHTML = E.kw.map(k => `<span class="${t.includes(k) ? 'ok' : 'muted'}">${t.includes(k) ? '✓' : '·'} ${esc(k)}</span>`).join(' '); };
      if (w) { w.oninput = upd; upd(); }
      const finish = () => {
        clearInterval(mkTimer); let c = 0;
        tk.tr.forEach(({ id, t }, i) => { const inp = $(`[data-tr="${i}"]`, box); const alts = t.zh.split('|'); const ok = !!inp.value.trim() && alts.some(a => mkNorm(a) === mkNorm(inp.value)); if (ok) c++;
          inp.readOnly = true; const box2 = inp.closest('.mkq'); box2.classList.add(ok ? 'ok' : 'bad');
          $('.mkwhy', box2).innerHTML = `${ok ? '✓' : '✗ Образец:'}${zhRich(t.zt || segment(alts[0]).join(' '))}${alts.length > 1 ? `<span class="muted">Можно и: <span class="zh">${alts.slice(1).map(esc).join(' / ')}</span></span><br>` : ''}${esc(t.why || '')}`;
          Store.record('writing', ok, id); });
        const trPct = pct(c, tk.tr.length);
        if (!E) { res.write = trPct; $('#mkDone', box).outerHTML = `<p class="lead">书写: ${c} из ${tk.tr.length} — ${res.write}% ${res.write >= MK_PASS ? '✓' : '✗'}</p><p class="small muted">Если ваш перевод верен, но записан иначе, чем образцы, засчитайте его себе мысленно — проверка сравнивает точный текст.</p><button class="btn pill" id="mkNext">Дальше ${arrow}</button>`; $('#mkNext', box).onclick = next; return; }
        w.readOnly = true;
        const t = w.value, n = hanCount(t), kwOk = E.kw.filter(k => t.includes(k)).length;
        const prompt = `Ты — экзаменатор HSK ${lv} (стандарт HSK 3.0). Задание: «${E.q}» Объём ${E.min}–${E.max} иероглифов, обязательные слова: ${E.kw.join(', ')}.\nМой текст:\n${t.trim() || '(текст не написан)'}\nПроверь как на экзамене: 1) выпиши каждую ошибку и исправление, объясни по-русски, почему так; 2) не используй в исправлениях слова выше HSK ${lv}; 3) оцени содержание, грамматику, лексику и связность; 4) в конце напиши «ИТОГ: X/10».`;
        $('#mkDone', box).outerHTML = `<div class="mkself"><p>Переводы: ${c} из ${tk.tr.length}. Текст: ${n} иероглифов (нужно ${E.min}–${E.max}), обязательных слов ${kwOk} из ${E.kw.length}.</p>
          <h4 class="label">Образец</h4><div class="line"><button class="play sm" data-say="${esc(E.a.replace(/\s+/g, ''))}" aria-label="Прослушать">▶</button><div><span class="zh">${tokHtml(E.a)}</span><div class="bd-py">${esc(pinyinLine(E.a))}</div><div class="bd-ru">${esc(E.ru)}</div></div></div>
          <h4 class="label">Проверка в ChatGPT</h4><textarea class="field prompt" readonly rows="4">${esc(prompt)}</textarea>
          <div class="row"><button class="btn pill ghost" id="mkCopy">Скопировать промт с моим текстом</button><a class="btn pill ghost" target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(prompt)}">Открыть в ChatGPT ${arrow}</a></div>
          <label class="label">Оценка текста 0–10 (по образцу или от ChatGPT)</label><div class="row"><input class="field num" id="mkS" type="number" min="0" max="10" step="0.5"><button class="btn pill" id="mkSave">Сохранить и дальше ${arrow}</button></div></div>`;
        $('#mkCopy', box).onclick = () => navigator.clipboard.writeText(prompt).then(() => toast('Промт скопирован'), () => toast('Скопируйте вручную'));
        $('#mkSave', box).onclick = () => { const v = parseFloat($('#mkS', box).value); if (isNaN(v) || v < 0 || v > 10) return toast('Оценка от 0 до 10');
          Store.addPoints('writing', v, 10, tk.es); res.write = Math.round(trPct * 0.3 + v * 10 * 0.7); next(); };
      };
      $('#mkDone', box).onclick = finish; mkClock(T[2] * 60, finish);
    };

    const speak = () => {
      const P = tk.pic && LESSONS[tk.pic].pic; if (!P) { res.speak = null; return next(); }
      box.innerHTML = head(...MK_PARTS[3].slice(1)) + `<div class="mkt"><h3>Опишите картинку</h3>${picHtml(P)}<p class="q-ru">${esc(P.q)}</p>
        <p class="small muted">Сначала подготовка: можно записать план (ключевые слова). Потом говорите вслух — лучше записать себя на диктофон и потом сравнить с образцом.</p>
        <textarea class="field" rows="4" placeholder="Заметки…"></textarea></div>${doneBtn('Я готов(а) говорить')}`;
      const end = () => { clearInterval(mkTimer); const b = $('#mkDone', box); if (!b) return;
        b.outerHTML = `<div class="mkself"><h4 class="label">Образец ответа</h4><div class="line"><button class="play sm" data-say="${esc(P.a.replace(/\s+/g, ''))}" aria-label="Прослушать">▶</button><div><span class="zh">${tokHtml(P.a)}</span><div class="bd-py">${esc(pinyinLine(P.a))}</div><div class="bd-ru">${esc(P.ru)}</div></div></div>
          <p class="muted small">Сравните: всё ли главное вы назвали, хватило ли связок и правильных конструкций уровня?</p>
          <label class="label">Оценка ответа 0–10</label><div class="row"><input class="field num" id="mkS" type="number" min="0" max="10" step="0.5"><button class="btn pill" id="mkSave">Сохранить и к итогам ${arrow}</button></div></div>`;
        $('#mkSave', box).onclick = () => { const v = parseFloat($('#mkS', box).value); if (isNaN(v) || v < 0 || v > 10) return toast('Оценка от 0 до 10');
          Store.addPoints('speaking', v, 10, tk.pic); res.speak = Math.round(v * 10); next(); }; };
      const talk = () => { clearInterval(mkTimer); const b = $('#mkDone', box); b.textContent = 'Закончить ответ'; $('.mkbar b', box).innerHTML = '<span class="zh">口语</span> · ответ'; b.onclick = end; mkClock(T[4] * 60, end); };
      $('#mkDone', box).onclick = talk; mkClock(T[3] * 60, talk);
    };

    const result = () => {
      const parts = Object.fromEntries(MK_PARTS.map(([k]) => [k, res[k] ?? null])); const vals = Object.values(parts).filter(v => v != null);
      const ok = vals.length > 0 && vals.every(v => v >= MK_PASS);
      (Store.data.mock = Store.data.mock || {})[lv] = { ts: Date.now(), parts, ok }; Store.save();
      box.innerHTML = `<div class="mk-res"><div class="huge">${ok ? '✓' : '✗'}</div><p class="lead">${ok ? `Экзамен сдан: все части от ${MK_PASS} %.` : `Пока не сдан: часть считается сданной от ${MK_PASS} %. Разбор выше по каждой части уже был — повторите слабую часть в уроках и попробуйте снова.`}</p>
        <div class="mk-row">${MK_PARTS.map(([k, zh, ru]) => `<div><span>${ru}</span><b>${parts[k] == null ? '—' : parts[k] + '%'}</b></div>`).join('')}</div>
        <div class="row"><a class="btn pill ghost" href="#/mock/${lv}" onclick="setTimeout(route)">Ещё раз (другие задания)</a><a class="btn pill" href="#/level/${lv}">К уровню</a></div></div>`;
    };
    const run = () => [listen, read, write, speak, result][step]();
    run();
  };
};
