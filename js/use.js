/* =====================================================================
   ZHI — «Как используется»: кнопка у слова раскрывает фразы-примеры
   (из уроков, конспектов, синонимов, Tatoeba). Слово во фразе выделено
   цветом; у фразы — пиньинь и перевод целиком, каждое слово кликабельно.
   ===================================================================== */
function useHtml(w, small) {
  if (typeof EXAMPLES === 'undefined' || !EXAMPLES[w]) return '';
  return `<button class="btn ${small ? 'sm' : 'sm'} ghost use-btn" data-use="${esc(w)}">Как используется</button>`;
}
function useBoxHtml(w) {
  return (EXAMPLES[w] || []).map(([t, ru, src]) => {
    const html = tokHtml(t).split(`class="w" data-w="${w}"`).join(`class="w hl" data-w="${w}"`);
    const from = /^t\d+$/.test(src) ? `<a href="https://tatoeba.org/ru/sentences/show/${src.slice(1)}" target="_blank" rel="noopener">Tatoeba №${src.slice(1)}</a>`
      : src === 'ex' ? ''
      : src === 'syn' ? '<a href="#/syn">из раздела «Синонимы»</a>'
      : src.startsWith('g:') ? `<a href="#/grammar/${esc(src.slice(2))}">из грамматики</a>`
      : LESSONS[src] ? `<a href="#/lesson/${src}">из урока ${lessonNo(src)}</a>` : '';
    return `<div class="line use-ex"><button class="play sm" data-say="${esc(t.replace(/\s+/g, ''))}" aria-label="Прослушать">▶</button>
      <div><span class="zh">${html}</span><div class="bd-py">${esc(pinyinLine(t))}</div><div class="bd-ru">${esc(ru)}</div>${from ? `<div class="use-src">${from}</div>` : ''}</div></div>`;
  }).join('');
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-use]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const w = b.dataset.use; let box = b.nextElementSibling;
  if (!box || !box.classList.contains('use-box')) { box = document.createElement('div'); box.className = 'use-box'; box.innerHTML = useBoxHtml(w); b.after(box); b.classList.add('on'); return; }
  box.classList.toggle('hidden'); b.classList.toggle('on', !box.classList.contains('hidden'));
}, true);
