/* =====================================================================
   ZHI — «Как используется»: кнопка у слова раскрывает фразы-примеры
   (из уроков, конспектов, синонимов, Tatoeba). Слово во фразе выделено
   цветом; у фразы — пиньинь и перевод целиком, каждое слово кликабельно.
   ===================================================================== */
// примеры слова без размеченных как ошибочные ("-": иероглиф там лишь часть другого слова)
function useExamples(w) {
  const m = typeof HL_ZH !== 'undefined' ? HL_ZH[w] : null;
  return (typeof EXAMPLES !== 'undefined' && EXAMPLES[w] || []).map((e, i) => [e, i]).filter(([, i]) => !(m && m[i] === '-'));
}
function useHtml(w, small) {
  if (!useExamples(w).length) return '';
  return `<button class="btn sm ghost use-btn" data-use="${esc(w)}">Как используется</button>`;
}
// перевод фразы, в нём выделено это слово: ручная разметка (HL_ZH) или поиск форм словарного перевода
const RU_LET = /[а-яёa-z0-9-]/i;
function useRuHtml(w, i, ru) {
  const m = typeof HL_ZH !== 'undefined' && HL_ZH[w] ? HL_ZH[w][i] : undefined;
  if (m === undefined) return ruHl(ru, DICT[w] ? DICT[w][1] : '');
  const spans = [];
  for (const p of String(m).split('|').filter(Boolean)) {
    let k = -1, from = 0;
    while ((from = ru.indexOf(p, from)) >= 0) { if (from === 0 || !RU_LET.test(ru[from - 1]) || !RU_LET.test(p[0])) { k = from; break; } from++; }
    if (k < 0) k = ru.indexOf(p);
    if (k < 0) continue;
    let e = k + p.length;
    if (RU_LET.test(p[p.length - 1])) while (e < ru.length && /[а-яё]/i.test(ru[e])) e++;
    if (!spans.some(([a, b]) => k < b && e > a)) spans.push([k, e]);
  }
  spans.sort((x, y) => x[0] - y[0]);
  let out = '', pos = 0;
  for (const [a, b] of spans) { out += esc(ru.slice(pos, a)) + `<mark class="ru-hl">${esc(ru.slice(a, b))}</mark>`; pos = b; }
  return out + esc(ru.slice(pos));
}
function useBoxHtml(w) {
  return useExamples(w).map(([[t, ru, src], i]) => {
    const html = tokHtml(t).split(`class="w" data-w="${w}"`).join(`class="w hl" data-w="${w}"`);
    const from = /^t\d+$/.test(src) ? `<a href="https://tatoeba.org/ru/sentences/show/${src.slice(1)}" target="_blank" rel="noopener">Tatoeba №${src.slice(1)}</a>`
      : src === 'ex' ? ''
      : src === 'syn' ? '<a href="#/syn">из раздела «Синонимы»</a>'
      : src.startsWith('g:') ? `<a href="#/grammar/${esc(src.slice(2))}">из грамматики</a>`
      : LESSONS[src] ? `<a href="#/lesson/${src}">из урока ${lessonNo(src)}</a>` : '';
    return `<div class="line use-ex"><button class="play sm" data-say="${esc(t.replace(/\s+/g, ''))}" aria-label="Прослушать">▶</button>
      <div><span class="zh">${html}</span><div class="bd-py">${esc(pinyinLine(t))} ${ruPyHtml(pinyinLine(t))}</div><div class="bd-ru">${useRuHtml(w, i, ru)}</div>${from ? `<div class="use-src">${from}</div>` : ''}</div></div>`;
  }).join('');
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-use]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const w = b.dataset.use; let box = b.nextElementSibling;
  if (!box || !box.classList.contains('use-box')) { box = document.createElement('div'); box.className = 'use-box'; box.innerHTML = useBoxHtml(w); b.after(box); b.classList.add('on'); return; }
  box.classList.toggle('hidden'); b.classList.toggle('on', !box.classList.contains('hidden'));
}, true);
