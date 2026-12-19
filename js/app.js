/* =====================================================================
   ZHI 中 — страницы и маршрутизация
   ===================================================================== */

const view = () => $('#view');

/* ---------- иероглифы как формулы ---------- */
function hzFormula(c) {
  const H = typeof HZ !== 'undefined' && HZ[c]; if (!H) return '';
  const parts = H.f.map(([g, m, r]) => `<span class="hp ${r === 's' ? 'snd' : 'mean'}"><b class="zh">${esc(g)}</b><i>${esc(m)}</i></span>`).join('<span class="op">+</span>');
  const T = HZ_TYPES[H.t];
  return `<article class="hzf">
    <div class="hz-res"><button class="play sm" data-say="${esc(c)}" aria-label="Прослушать">▶</button><b class="zh">${esc(c)}</b><span class="py">${esc(H.py)}${ruPyHtml(H.py)}</span><span class="ru">${esc(H.m)}</span></div>
    <div class="hz-eq">${parts}<span class="op">=</span><span class="hp res"><b class="zh">${esc(c)}</b><i>${esc(H.m)}</i></span></div>
    <div class="hz-why"><span class="hz-t t-${H.t}" title="${esc(T[1])}">${esc(T[0])}</span> ${esc(H.why)}</div>
  </article>`;
}
function wfHtml(w) {
  const F = WF[w];
  return `<div class="wf"><button class="play sm" data-say="${esc(w)}" aria-label="Прослушать">▶</button>
    ${F[0].map(([c, m]) => `<span class="hp mean"><b class="zh">${esc(c)}</b><i>${esc(m)}</i></span>`).join('<span class="op">+</span>')}
    <span class="op">=</span><span class="hp res"><b class="zh w" data-w="${esc(w)}">${esc(w)}</b><i>${esc(F[1])}</i></span></div>`;
}
function formulasHtml(id, L) {
  if (typeof HZ === 'undefined') return '';
  const chars = (L.chars || []).filter(c => HZ[c]);
  const words = [...new Set(lessonTokens(id))].filter(w => WF[w]).slice(0, 8);
  return `<p class="muted">Иероглиф — не картинка целиком, а формула из частей. Слева чаще всего стоит <b>ключ</b> — он подсказывает <b>смысл</b> (氵 вода, 扌 рука, 讠 речь, 亻 человек), справа — <b>фонетик</b>, который подсказывает <b>звук</b>. Выучив 200 частей, вы угадываете смысл и чтение незнакомых знаков.
    <span class="hp mean legend"><i>смысл</i></span> <span class="hp snd legend"><i>звук</i></span></p>
    <div class="hzfs">${chars.map(hzFormula).join('')}</div>
    ${words.length ? `<h4 class="label">Слова-формулы</h4><p class="muted">Слова складываются из иероглифов так же, как иероглифы из частей: значения слогов дают значение слова.</p><div class="wfs">${words.map(wfHtml).join('')}</div>` : ''}`;
}

/* ---------- конспект: китайские вставки, объяснения грамматики, разбор строк ---------- */
function zInline(s) { // «[[汉字|pīnyīn]]» внутри русского текста → кликабельные слова с пиньинем
  return esc(s || '').replace(/\[\[([^|\]]+)\|([^\]]*)\]\]/g, (_, zh, p) =>
    `<span class="zi"><span class="zh">${tokHtml(zh.includes(' ') ? zh.split(' ') : segment(zh))}</span>${p ? `<i class="zpy">${esc(p)}</i>` : ''}</span>`);
}
function noteOf(id) { return typeof GNOTES !== 'undefined' ? GNOTES[id] : null; }
function exHtml(e) {
  return `<div class="ex"><button class="play sm" data-say="${esc(e[0])}" aria-label="Прослушать">▶</button><div><div class="zh big2">${tokHtml(e[3] ? e[3].split(' ') : segment(e[0]))}</div><div class="py">${esc(e[1])} ${ruPyHtml(e[1])}</div><div class="muted">${esc(e[2])}</div></div></div>`;
}
function gnoteHtml(id, num) {
  const G = GRAMMAR.find(x => x.id === id); if (!G) return '';
  const N = noteOf(id);
  const head = `${num ? `<span class="gnum">${num}</span>` : ''}<h3 class="zh">${esc(G.title)}</h3><div class="struct zh">${esc(G.struct)}</div>`;
  if (!N) return `<article class="gnote">${head}<p>${G.ru}</p><div class="examples">${G.ex.map(exHtml).join('')}</div></article>`;
  return `<article class="gnote" id="gn-${id}">${head}
    <p class="g-what">${zInline(N.what)}</p>
    <h4 class="label">Почему так</h4><p>${zInline(N.why)}</p>
    <h4 class="label">Собираем фразу по шагам</h4><ol class="g-steps">${N.steps.map(x => `<li>${zInline(x)}</li>`).join('')}</ol>
    <h4 class="label">Примеры</h4><div class="examples">${G.ex.map(exHtml).join('')}</div>
    ${N.wrong.length ? `<h4 class="label">Частые ошибки</h4><div class="g-wrong">${N.wrong.map(w => `<div class="gw">
      <div class="bad"><b>✗</b> <span class="zh">${esc(w[0])}</span></div>
      <div class="good"><b>✓</b> <span class="zh">${tokHtml(w[2].split(' '))}</span> <i class="zpy">${esc(w[3])}</i></div>
      <p>${zInline(w[4])}</p></div>`).join('')}</div>` : ''}
    ${N.compare ? `<h4 class="label">Не путать</h4><p>${zInline(N.compare)}</p>` : ''}
  </article>`;
}
function pinyinLine(t) { // пиньинь строки по словам
  const P = { '，': ',', '。': '.', '！': '!', '？': '?', '：': ':', '；': ';', '、': ',', '“': '“', '”': '”' };
  const arr = t.split(' ');
  const s = arr.map((w, i) => /[一-鿿]/.test(w) ? tokPy(arr, i) : (P[w] || w)).join(' ')
    .replace(/ ([,.!?:;”])/g, '$1').replace(/“ /g, '“');
  return s.replace(/(^|[.!?“] *)([a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü])/g, (m, a, c) => a + c.toUpperCase());
}
function zhAuto(s) { // китайские куски внутри русского пояснения → кликабельные слова с пиньинем
  return esc(s || '').replace(/[\u4e00-\u9fff][\u4e00-\u9fff，、]*/g, m => `<span class="zh zi-auto">${tokHtml(segment(m))}</span>`);
}
function zhRich(tok, ru) { // готовая фраза в разборе: слова кликабельны, пиньинь по словам и перевод целиком
  const t = Array.isArray(tok) ? tok.join(' ') : tok;
  return `<div class="line zrich"><button class="play sm" data-say="${esc(t.replace(/\s+/g, ''))}" aria-label="Прослушать">▶</button><div><span class="zh">${tokHtml(t)}</span><div class="bd-py">${esc(pinyinLine(t))} ${ruPyHtml(pinyinLine(t))}</div>${ru ? `<div class="bd-ru">${esc(ru)}</div>` : ''}</div></div>`;
}
function grammarIn(line, ids) { // какие темы урока встречаются в строке
  const toks = new Set(line.split(' '));
  return ids.filter(g => { const N = noteOf(g); return N && N.mark.some(m => m.split('+').every(x => toks.has(x))); });
}

/* ---------- кликабельные слова ---------- */
function toneOf(p) { // тон первого слога пиньиня
  const c = (p || '').normalize('NFD').match(/[\u0304\u0301\u030c\u0300]/);
  return c ? { '\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4 }[c[0]] : 5;
}
const SUBJ = /^(我|你|您|他|她|它|我们|你们|他们|她们|咱们|大家|还|就|也|都|又|一定|先|可能|今天|明天|现在|以前|以后|时候|所以|但是|可是|必须|，)$/;
function polyPy(arr, i, base) { // чтение многозначных иероглифов по соседним словам (得 děi/dé, 为 wèi, 着 zháo…)
  const t = arr[i], p = arr[i - 1] || '', n = arr[i + 1] || '', n2 = arr[i + 2] || '';
  if (t === '得') {
    if (!p || SUBJ.test(p) || PUNCT.test(p)) return n === '了' ? 'dé' : 'děi';
    if (n === '了' && (/^[零一二三四五六七八九十百千万两第]/.test(n2) || /^(冠军|奖|病|感冒|重感冒)$/.test(n2) || /奖$/.test(n2))) return 'dé';
    if (p === '不' && (!n || PUNCT.test(n) || /^(啊|呀|的|吗|呢)$/.test(n))) return 'dé';
  }
  if (t === '为') return /^(主|止|准)$/.test(n) || (/(化|成|作|认|以|改|称|视|选|置|造)$/.test(p) && !/^(可以|所以)$/.test(p)) || arr.slice(Math.max(0, i - 6), i).includes('以') ? 'wéi' : 'wèi';
  if (t === '了' && p === '不' && ((n && !PUNCT.test(n) && n !== '吗' && n !== '吧') || (arr[i - 2] && !SUBJ.test(arr[i - 2]) && !PUNCT.test(arr[i - 2])))) return 'liǎo';
  if (t === '了' && p === '得' && arr[i - 2] && !SUBJ.test(arr[i - 2]) && !PUNCT.test(arr[i - 2]) && (!n || n === '吗' || PUNCT.test(n))) return 'liǎo';
  if (t === '着' && (p === '不' || p === '得' || (['睡','找','猜'].includes(p) && n === '了'))) return 'zháo';
  if (t === '干' && p === '不' && /^(都|也|就|什么|工作|活)$/.test(arr[i - 2] || '')) return 'gàn';
  if (t === '干' && (/^(又|很|太|真|不|比较|特别|非常|最|更|这么|那么|容易|晒|吹|晾|擦|烤)$/.test(p) || /^(干|干净)$/.test(n))) return 'gān';
  if (t === '量' && (/^(总|产|数|质|重|大|能|流|含|销|用|储|雨|运|少|适|资源)$/.test(p) || (p === '的' && (!n || PUNCT.test(n))))) return 'liàng';
  if (t === '调' && /^(高|低|好|整|节|皮)$/.test(n)) return 'tiáo';
  if (t === '地' && /^(在|到|从|往|种|土|草|片|块|这块|那块|一块)$/.test(p) && !/^(的|得)$/.test(n)) return 'dì';
  if (t === '干' && n === '了' && /^(如果|一些|河|湖|井|快|早就)$/.test(p)) return 'gān';
  if (t === '重' && /^(来|新|复|做|写|修|建|演|读|播|装|选|开|返|游|逢)$/.test(n)) return 'chóng';
  if (t === '只' && (/^[零一二两三四五六七八九十百千万几这那每多]+$/.test(p))) return 'zhī';
  if (t === '还' && (/^(钱|书)$/.test(n) || (n === '给' && (arr.slice(Math.max(0, i - 6), i).includes('把') || /^(要|去|得|该|会|能|没|没有|不|已经|马上|按时|及时|就)$/.test(p))))) return 'huán';
  if (t === '假' && (/^(天|周|星期|个|月|年|放|请|休|病|产|暑|寒|长)$/.test(p) || /(天|星期|个月)$/.test(p) || n === '期')) return 'jià';
  if (t === '空' && (/^(话|气|中|心|空)$/.test(n) || /^(夜|天|星|太|高|上|挖|空)$/.test(p))) return 'kōng';
  if (t === '假' && p === '了' && /^(请|放|休)$/.test(arr[i - 2] || '')) return 'jià';
  if (t === '处' && /^(远|到|各|住|深|何|此|别|多|一|两|几|高|低|好|坏|长|短|用|益|害|有害|无|难|之|心|痛)$/.test(p)) return 'chù';
  if (t === '背' && /^(着|起|上|包|到|在)$/.test(n)) return 'bēi';
  if (t === '种' && !/^([零一二三四五六七八九十百千两几这那哪每多各]|这么|那么)$/.test(p) && (/^(树|花|菜|地|了|过|着|粮食|水果|苹果|的|不|出|下去|棉花|草|庄稼|水稻|回来|活|满)$/.test(n) || !n || PUNCT.test(n) || p === '用来' || p === '来' || p === '换')) return 'zhòng';
  if (t === '长' && (/^(大|高|在|出|成|出来|起来|身体|个子)$/.test(n) || /^(组|班|校|部|市|县|局|科|院|处|社)$/.test(p) || p === '难' || (n === '得' && n2 !== '多'))) return 'zhǎng';
  return base;
}
function tokPy(arr, i) { // пиньинь слова с изменением тона 一 и 不 перед следующим слогом
  const t = arr[i], base = polyPy(arr, i, DICT[t] ? DICT[t][0] : (numPy(t) || '?'));
  if (t !== '一' && t !== '不') return base;
  const nx = arr[i + 1], prev = arr[i - 1];
  if (!nx || !/[一-鿿]/.test(nx) || !DICT[nx]) return base;
  if (t === '一' && (prev === '第' || /^[零一二三四五六七八九十百千万]+$/.test(nx) || /^[零二三四五六七八九十]$/.test(prev || ''))) return base;
  const tn = toneOf(DICT[nx][0]);
  if (t === '不') return tn === 4 ? 'bú' : base;
  return tn === 4 ? 'yí' : tn === 5 ? base : 'yì';
}
function tokHtml(tokens) {
  const arr = Array.isArray(tokens) ? tokens : tokens.split(' ');
  return arr.map((t, i) => {
    if (t === '\n') return '<br>';
    if (PUNCT.test(t) || !/[一-鿿]/.test(t)) return `<span class="p">${esc(t)}</span>`;
    if (DICT[t] || numPy(t)) return `<span class="w" data-w="${t}"><ruby>${t}<rt>${tokPy(arr, i)}</rt></ruby></span>`;
    return `<span class="w unk" data-w="${t}"><ruby>${t}<rt>?</rt></ruby></span>`;
  }).join('');
}

/* ---------- герои диалогов (Open Peeps, CC0 — openpeeps.com) ---------- */
const CAST = {
  anna: { name: 'Аня', zh: '安娜', sk: '#F6D7C3', tp: '#9CC9EE', hr: '#E8C07A', base: 'hoodie' },
  max: { name: 'Марк', zh: '马克', sk: '#F2CDB4', tp: '#CFE3F7', hr: '#8B5A2B', base: 'buttonshirt' },
  liming: { name: 'Ли Мин', zh: '李明', sk: '#EBC29B', tp: '#F4A259', hr: '#2B2B2B', base: 'buttonpocketshirt' },
  wangfang: { name: 'Ван Фан', zh: '王芳', sk: '#F0C8A6', tp: '#E86A6A', hr: '#2B2B2B', base: 'tee' },
  zhang: { name: 'Учитель Чжан', zh: '张老师', sk: '#E9C3A0', tp: '#7A8B99', hr: '#CFCFCF', base: 'shirtcoat' },
  chen: { name: 'Менеджер Чэнь', zh: '陈经理', sk: '#EEC6A8', tp: '#2F4858', hr: '#2B2B2B', base: 'blazerblacktee' },
};
const POSE_BODY = { ex: 'explaining', cf: 'coffee', pd: 'polkadotjacket', tee: 'tee' };
const isName = w => /^(李明|安娜|达莉娅|王|马克|王芳|张老师|陈经理|张|北京|莫斯科|俄罗斯|上海)$/.test(w) || (typeof ZH_NAMES !== 'undefined' && ZH_NAMES.includes(w));
function peep(who, pose = 'b', face = 'smile', cls = '') {
  const c = CAST[who]; if (!c) return '';
  const body = pose === 'b' || !POSE_BODY[pose] ? c.base : POSE_BODY[pose];
  return `<svg class="peep ${cls}" viewBox="184 210 940 1130" role="img" aria-label="${esc(c.name)}" style="--sk:${c.sk};--tp:${c.tp};--hr:${c.hr}"><use href="img/cast.svg#b-${body}"/><use href="img/cast.svg#h-${who}"/><use href="img/cast.svg#f-${face}"/></svg>`;
}
function picHtml(P) { // сцена из нескольких героев
  return `<div class="pic-scene">${P.who.map(([w, p, f]) => `<figure>${peep(w, p, f)}<figcaption>${esc(CAST[w] ? CAST[w].name : w)}</figcaption></figure>`).join('')}</div>`;
}
function comicHtml(lines) { // диалог-комикс: аватар, облачко с репликой; собеседники по разные стороны
  const side = {}; let n = 0;
  return `<div class="comic">${lines.map(l => {
    const play = `<button class="play sm" data-say="${esc(sentenceOf(l))}" aria-label="Прослушать">▶</button>`;
    if (!l.who) return `<div class="c-nar">${play}<div><span class="zh">${tokHtml(l.t)}</span><div class="tr">${esc(l.ru)}</div></div></div>`;
    if (!(l.who in side)) side[l.who] = n++ % 2 ? 'r' : 'l';
    return `<div class="c-row ${side[l.who]}"><div class="c-ava">${peep(l.who, l.pose, l.face)}<span>${esc(CAST[l.who].name)}</span></div>
      <div class="c-bub">${play}<div><span class="zh">${tokHtml(l.t)}</span><div class="tr">${esc(l.ru)}</div></div></div></div>`;
  }).join('')}</div>`;
}
function textHtml(lines) {
  if (lines.some(l => l.who)) return comicHtml(lines);
  return `<div class="text">${lines.map((l, k) => `
    <div class="line">
      <button class="play sm" data-say="${esc(sentenceOf(l))}" aria-label="Прослушать">▶</button>
      <div>${l.s ? `<span class="spk">${tokHtml(l.s)}：</span>` : ''}<span class="zh">${tokHtml(l.t)}</span>
      <div class="tr">${esc(l.ru)}</div></div>
    </div>`).join('')}</div>`;
}
function textControls(lines) {
  return `<div class="row ctrl">
    <button class="btn ghost sm toggle" data-toggle="show-py">Пиньинь</button>
    <button class="btn ghost sm toggle" data-toggle="show-tr">Перевод</button>
    <button class="btn ghost sm" data-say="${esc(lines.map(sentenceOf).join('。'))}">▶ Весь текст</button>
    <span class="muted small">Нажмите на любое слово — пиньинь, перевод, звук и добавление в повторение.</span></div>`;
}

function showWordPop(el) {
  closePop();
  const w = el.dataset.w; const d = DICT[w] || (numPy(w) ? [numPy(w), 'число'] : null);
  const pop = document.createElement('div'); pop.className = 'pop';
  const inSrs = !!Store.data.srs[w];
  pop.innerHTML = d ? `
    <div class="pop-zh">${w}</div><div class="pop-py">${d[0]} ${ruPyHtml(d[0])}</div><div class="pop-ru">${esc(d[1])}</div>
    <div class="row"><button class="btn sm ghost" data-say="${w}">▶ Звук</button>
    <button class="btn sm ${inSrs ? 'ghost' : 'primary'}" id="popAdd">${inSrs ? '✓ В повторении' : '+ В повторение'}</button>${trBtn()}${useHtml(w)}</div>
`
    : `<div class="pop-zh">${w}</div><div class="pop-ru">Слова пока нет во встроенном словаре.</div>
    <div class="row"><button class="btn sm ghost" data-say="${w}">▶ Звук</button></div>`;
  document.body.appendChild(pop);
  const r = el.getBoundingClientRect();
  pop.style.top = (window.scrollY + r.bottom + 8) + 'px';
  pop.style.left = Math.max(8, Math.min(window.innerWidth - pop.offsetWidth - 8, window.scrollX + r.left - 20)) + 'px';
  const add = $('#popAdd', pop);
  if (add) add.onclick = () => { SRS.add(w, 'click'); if (typeof OWN !== 'undefined') OWN.markIfEarly(w); Store.save(); add.textContent = '✓ В повторении'; add.className = 'btn sm ghost'; updateBadge(); };
  Audio.say(w);
}
function closePop() { $$('.pop').forEach(p => p.remove()); }

/* ---------- транскрипция русскими буквами (Палладий) ---------- */
const trBtn = () => `<button class="btn ghost sm tr-btn${Store.data.profile.showTr ? ' on' : ''}" data-trt title="Транскрипция русскими буквами (система Палладия), ударная гласная — заглавная">транскрипция</button>`;
function applyTr() { document.body.classList.toggle('show-tr', !!Store.data.profile.showTr); $$('.tr-btn').forEach(b => b.classList.toggle('on', !!Store.data.profile.showTr)); }
/* ---------- общие обработчики ---------- */
document.addEventListener('click', e => {
  const trt = e.target.closest('[data-trt]'); if (trt) { e.stopPropagation(); Store.data.profile.showTr = !Store.data.profile.showTr; Store.save(); applyTr(); return; }
  const cert = e.target.closest('a[href^="certificate.html"]');
  if (cert && Cloud.on) { e.preventDefault(); location.href = cert.getAttribute('href'); return; }
  const say = e.target.closest('[data-say]'); if (say) { Audio.say(say.dataset.say); return; }
  const w = e.target.closest('.w'); if (w) { showWordPop(w); return; }
  const tg = e.target.closest('[data-toggle]');
  if (tg) { const cls = tg.dataset.toggle; const box = tg.closest('section, .page') || document.body; box.classList.toggle(cls); tg.classList.toggle('on'); return; }
  const jump = e.target.closest('[data-jump]');
  if (jump) { const t = document.getElementById(jump.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if (e.target.closest('#toCards')) { const it = $('.acc-item[data-mount="cards"]'); if (it) { if (!it.classList.contains('open')) $('[data-acc]', it).click(); it.scrollIntoView({ behavior: 'smooth' }); } return; }
  const acc = e.target.closest('[data-acc]');
  if (acc) { const item = acc.closest('.acc-item'); const open = item.classList.contains('open'); $$('.acc-item', item.parentNode).forEach(x => x.classList.remove('open')); if (!open) { item.classList.add('open'); if (item.dataset.mount) MOUNT[item.dataset.mount](item); } return; }
  if (!e.target.closest('.pop')) closePop();
});

/* ---------- шаблоны ---------- */
const ellipse = (cls = '') => `<svg class="ellipse ${cls}" viewBox="0 0 600 160" preserveAspectRatio="none"><ellipse cx="300" cy="80" rx="292" ry="62" transform="rotate(-4 300 80)"/></svg>`;
const arrow = '<svg class="arr" viewBox="0 0 24 24"><path d="M6 18L18 6M8 6h10v10"/></svg>';
function pctLabel(p) { return p == null ? '—' : p + '%'; }
function nextLesson() {
  const start = Store.data.profile.startLevel || 1;
  const order = lessonOrder().filter(id => LESSONS[id].level >= start);
  return order.find(id => !lessonFull(id)) || order[0] || lessonOrder()[0];
}
function lessonPct(id) { // доля пройденного: 4 навыка; итоговый тест — отдельно, ✓ или ✗
  const st = Store.lessonState(id);
  return Math.round(['reading', 'listening', 'writing', 'speaking'].filter(x => st.sections[x] != null).length / 4 * 100);
}
const testOk = id => (Store.lessonState(id).test || 0) >= 80;
const testMark = id => Store.lessonState(id).test == null ? 'тест —' : testOk(id) ? 'тест ✓' : 'тест ✗';
const lessonFull = id => lessonPct(id) === 100 && testOk(id);
const levelOf = id => LEVELS.find(l => l.lessons.includes(id)) || LEVELS.find(l => l.id === LESSONS[id].level);
function ckptOf(id) { // контрольная точка после каждых двух уроков и в конце уровня
  const lv = levelOf(id), i = lv.lessons.indexOf(id), last = i === lv.lessons.length - 1;
  if (i < 0 || (i % 2 === 0 && !last)) return null;
  const ids = i % 2 === 1 ? lv.lessons.slice(i - 1, i + 1) : [id];
  const res = ids.map(x => (Store.data.checks[x] || []).slice(-1)[0]).filter(Boolean);
  const p = res.length === ids.length ? Math.min(...res.map(r => r.pct)) : null;
  return { ids, last, lv, pct: p, href: '#/check/lessons-' + ids.join(','), label: ids.length > 1 ? `уроки ${lessonNo(ids[0])}–${lessonNo(ids[1])}` : `урок ${lessonNo(ids[0])}` };
}
function ckptCard(c) {
  const st = c.pct == null ? '' : c.pct >= 80 ? '<span class="vtag ok">✓ ' + c.pct + '%</span>' : '<span class="vtag warn">↺ ' + c.pct + '%</span>';
  return `<a class="ckpt" href="${c.href}"><small>Контрольная точка</small><b>Повторение: ${c.label}</b><span>Слова, грамматика и все четыре навыка этих уроков — чтобы ничего не забылось.</span>${st}</a>`
    + (c.last ? `<a class="ckpt fin" href="#/check/level-${c.lv.id}"><small>Конец уровня</small><b>Повторение всего ${c.lv.code}</b><span>Все уроки уровня вперемешку. Затем — экзамен ${c.lv.code} в формате HSK.</span></a>` : '');
}
function vidCard(lid, k) { // урок как видео: заставка, крупный номер и название, полоска прогресса
  const L = LESSONS[lid], st = Store.lessonState(lid), pct = lessonPct(lid), nxt = nextLesson() === lid;
  const longest = Math.max(...L.ru.split(/[\s:—-]+/).map(w => w.length)); // крупно, но без переносов посреди слова
  const fs = Math.min(8.8, 56 / (longest * 0.68)).toFixed(2); // в долях ширины заставки
  return `<a class="vid" href="#/lesson/${lid}">
    <div class="vthumb t${k % 6}">
      <span class="vzh" aria-hidden="true">${L.title}</span>
      <div class="vnum"><small>Урок</small><b>${pad2(k + 1)}</b></div>
      <div class="vtitle" lang="ru" style="font-size:${fs}cqw">${esc(L.ru)}</div>
      <span class="vseal" aria-hidden="true">课</span>
      ${(() => { const m = Memory.status(lid).k; return m === 'forgot' || m === 'review' ? `<span class="vtag warn">↺ ${m === 'forgot' ? 'Забывается' : 'Повторить'}</span>` : lessonFull(lid) ? '<span class="vtag ok">✓ Пройден полностью</span>' : nxt ? `<span class="vtag">▶ Дальше (${pct}%)</span>` : ''; })()}
      <span class="vdur">${lessonNo(lid)}</span>
      <div class="vbar"><i style="width:${pct}%"></i></div>
    </div>
    <div class="vmeta"><span class="vava">${L.title.slice(0, 1)}</span><div>
      <b>${L.title} — ${esc(L.ru)}</b>
      <span>Урок ${lessonNo(lid)} · ${esc(L.topic)}</span>
      <span>${newWords(lid).length} новых слов · ${pct ? `пройдено ${pct}%` : 'не начат'} · ${testMark(lid)}</span>
    </div></div>
  </a>`;
}
function lessonNo(id) { const [l, n] = id.split('-'); return `${l}.${n}`; }

/* =====================================================================
   Страницы
   ===================================================================== */
const PAGES = {
  home() {
    const nl = nextLesson(); const L = LESSONS[nl];
    const due = SRS.due().length; const weak = Store.weakest();
    const tot = Store.skillTotals();
    return `
    <section class="hero">
      <div class="blob"></div>
      <h1>Китайский для <span class="circled">жизни, работы${ellipse()}</span> и чтения настоящих статей</h1>
      <div class="row"><a class="btn pill" href="#/lesson/${nl}">Дальше: урок ${lessonNo(nl)} (${lessonPct(nl)}%) ${arrow}</a>
      <a class="btn pill ghost" href="#/method">Как мы учимся</a></div>
    </section>
    <section class="home-recs">${focusHtml()}</section>
    <section class="today">
      <div class="today-grid">
        <a class="tile" href="#/review"><span class="muted">Повторение сегодня</span><b>${due}</b><span>${due ? 'карточек ждут — начать ↗' : 'всё повторено'}</span></a>
        <a class="tile" href="#/lesson/${nl}"><span class="muted">Следующий урок</span><b class="zh">${L.title}</b><span>${L.ru} · ${L.topic}</span></a>
        <a class="tile" href="#/practice/adaptive"><span class="muted">Слабое место</span><b>${weak ? SKILLS[weak.k].ru : '—'}</b><span>${weak ? `${Math.round(weak.p * 100)}% верных · адаптивная тренировка ↗` : 'Появится после первых заданий'}</span></a>
        <div class="tile"><span class="muted">Серия дней</span><b>${Store.streak()}</b><span>${Object.keys(SKILLS).map(k => `${SKILLS[k].zh} ${pctLabel(pct(tot[k].c, tot[k].t))}`).join(' · ')}</span></div>
      </div>
    </section>
    <section class="acc levels">
      ${LEVELS.map((lv, k) => {
        const done = lv.lessons.filter(id => Store.lessonState(id).done).length;
        return `<div class="acc-item ${k === 0 ? 'open' : ''}">
          <div class="acc-head" data-acc><span class="num">${pad2(k + 1)}</span><h3>${lv.code} · ${lv.name}</h3><span class="pm"></span></div>
          <div class="acc-body"><div class="acc-cols">
            <div></div>
            <div><ul class="dots"><li>${esc(lv.desc)}</li></ul>
              <p class="small">Уроков: ${lv.lessons.length || 'в разработке'} · пройдено: ${done} · словарь HSK: ${HSKW.stats(lv.id).deck} из ${HSK[lv.id].length} слов</p>
              ${lv.lessons.length ? `<a class="btn pill" href="#/level/${lv.id}">Открыть уровень ${arrow}</a>` : `<a class="btn pill ghost" href="#/reader">Тексты уровня ${arrow}</a>`}
            </div></div></div>
        </div>`;
      }).join('')}
    </section>
    <section class="split">
      <div class="split-img"><div class="big-hz">学</div></div>
      <div><svg class="spark" viewBox="0 0 40 40"><path d="M20 2v36M2 20h36M7 7l26 26M33 7L7 33"/></svg>
        <p>Каждый урок — четыре навыка: 读 чтение, 听 слушание, 写 письмо, 说 говорение. Тексты — о повседневной жизни, работе и бизнесе, госуправлении, а на старших уровнях — статьи о мозге. Каждый урок начинается с конспекта, где объяснён каждый шаг грамматики. Ошибки не теряются: платформа возвращает их в повторение и перестраивает тренировки под ваши слабые места.</p></div>
    </section>
    <section class="cta"><a href="#/lesson/${nl}" class="cta-link"><span class="circled">Начать урок${ellipse('wide')}</span>${arrow}</a></section>`;
  },

  welcome() {
    if (Cloud.on && !Cloud.done) {
      setTimeout(() => Cloud.finish(false), 10000); // claude.ai не ответил — показываем форму
      return `<section class="hero welcome"><div class="blob"></div><h1>ZHI 中</h1><p class="lead">Загружаю ваш прогресс…</p></section>`;
    }
    const nm = Store.data.profile.name || Cloud.accountName || '';
    const nmEn = Store.data.profile.nameEn || (nm ? translit(nm) : '');
    return `<section class="hero welcome">
      <div class="blob"></div>
      <h1>Добро пожаловать в <span class="circled">ZHI 中${ellipse()}</span></h1>
      <p class="lead">Китайский для жизни, работы и чтения статей. Девять уровней нового стандарта HSK 3.0, конспект с подробной грамматикой в каждом уроке, четыре навыка в каждом уроке, интервальное повторение и сертификат после каждого уровня.</p>
      <div class="form">
        <label>Как вас зовут?<input class="field" id="wName" placeholder="Имя и фамилия" autocomplete="name" value="${esc(nm)}"></label>
        <label>Имя латиницей — для сертификата на английском<input class="field" id="wNameEn" placeholder="Name Surname" value="${esc(nmEn)}"></label>
        <h4 class="label">С чего начнём?</h4>
        <div class="start-opts">
          <button class="opt" data-start="1"><b>С нуля</b><span>Никогда не учил(а) китайский — начать с HSK 1</span></button>
          <button class="opt" data-start="test"><b>Определить уровень</b><span>Короткий тест, 5 минут — платформа предложит, с какого уровня начать</span></button>
          <div class="opt pick"><b>Я знаю свой уровень</b><span>${LEVELS.map(l => `<button class="lvl" data-start="pick" data-lvl="${l.id}">${l.code}</button>`).join(' ')}</span></div>
        </div>
        <p class="small muted">Уже занимались на другом устройстве? <a href="#/account">Войдите в аккаунт</a> · Преподаватель? <a href="#/teacher">Кабинет преподавателя</a></p>
      </div></section>`;
  },

  placement() {
    return `<section class="page-head"><span class="eyebrow">Тест на уровень</span><h1>Определим ваш уровень</h1>
      <p class="lead">Задания идут от HSK 1 к HSK 9. Если не знаете ответа — выбирайте наугад, это нормально. Результаты теста не влияют на статистику.</p></section>
      <section id="placeRes"></section><section id="placeBox"></section>`;
  },

  method() {
    const P = [
      ['Spaced repetition', 'Интервальное повторение', 'Каждое слово урока и весь словарь HSK 3.0 (11 000 слов, раздел «Слова») попадают в колоду порциями. Алгоритм SM-2 показывает его через 1 → 3 → 7 → 15 → … дней. Ошибка в любом упражнении возвращает слово на сегодня.'],
      ['Active recall', 'Активное припоминание', 'Карточки сначала скрывают ответ: вспомните сами, затем оцените себя. В упражнениях — набор иероглифов, диктант, сборка фраз вместо пассивного узнавания.'],
      ['Comprehensible input', 'Понятный ввод', 'Тексты на 90% из знакомых слов. Любое слово кликабельно: пиньинь, перевод, звук. Можно вставить свой текст — платформа разметит знакомые слова.'],
      ['Output practice', 'Практика речи', 'Письмо по чертам, перевод на китайский, шэдоуинг с распознаванием речи и подробный промт для разговора с ChatGPT по каждому уроку.'],
      ['Interleaving', 'Чередование', 'Итоговые тесты, экзамены и тренировки смешивают навыки: два задания одного типа подряд не идут.'],
      ['Adaptive learning', 'Адаптивность', 'Каждый ответ записывается по навыку и грамматической теме. Адаптивная тренировка собирается из ваших ошибок, слабого навыка и проблемной грамматики.'],
    ];
    return `<section class="page-head"><h1>Как мы учимся</h1><p class="lead">Уровни HSK 1 → 9 (стандарт HSK 3.0). Каждый урок проходит пять шагов, к любому можно вернуться.</p></section>
    <section class="acc">${['Конспект: иероглифы, подробная грамматика (что это, почему так, сборка по шагам, частые ошибки), новые слова и разбор текста строка за строкой', 'Карточки: каждое новое слово со звуком и пиньинем, затем короткая проверка и интервальное повторение', 'Чтение: текст урока, клик по слову, вопросы на понимание', 'Слушание: слова и фразы на слух, диктант', 'Письмо: прописи по чертам, сборка фраз, перевод на китайский', 'Говорение: шэдоуинг + промт для ChatGPT, оценка заносится в статистику', 'Итоговый тест: все навыки вперемешку, проходной балл 80%. После уровня — экзамен (80%) и сертификат PDF'].map((s, k) => `
      <div class="acc-item"><div class="acc-head static"><span class="num">${pad2(k)}</span><h3>${esc(s.split(':')[0])}</h3></div><div class="acc-note">${esc(s.split(':')[1])}</div></div>`).join('')}</section>
    <section class="principles">${P.map(p => `<div class="pr"><b>${p[0]}</b><span>${p[1]}</span><p>${p[2]}</p></div>`).join('')}</section>
    <section class="credits" id="credits"><h4 class="label">Источники и лицензии</h4>
      <p class="small muted">Все тексты уроков, диалоги, задания, объяснения грамматики, синонимы и пробные экзамены написаны для ZHI; официальные списки HSK 3.0 используются только как контрольные перечни слов, грамматики и тем.</p>
      <ul class="small muted">
        <li>Списки слов, иероглифов, грамматики и тем HSK 3.0 — набор <a href="https://github.com/ofou/hsk" target="_blank" rel="noopener">ofou/hsk</a> (MIT), зеркало программы chinesetest.cn; прежний список HSK 2.0 — <a href="https://github.com/glxxyz/hskhsk.com" target="_blank" rel="noopener">hskhsk.com</a> (MIT). Русские переводы — ZHI.</li>
        <li>Деление уровней 7–9 по частотности — <a href="https://github.com/rspeer/wordfreq" target="_blank" rel="noopener">wordfreq</a> (Apache 2.0; данные CC BY-SA 4.0).</li>
        <li>Герои диалогов — <a href="https://www.openpeeps.com" target="_blank" rel="noopener">Open Peeps</a> Пабло Стэнли (CC0), сборка @opeepsfun/open-peeps (MIT).</li>
        <li>Порядок черт — <a href="https://hanziwriter.org" target="_blank" rel="noopener">Hanzi Writer</a> (MIT), данные черт — Make Me a Hanzi (Arphic Public License); PDF-сертификаты — html2pdf.js (MIT).</li>
      </ul></section>`;
  },

  level(id) {
    const lv = LEVELS.find(l => l.id === +id); if (!lv) return notFound();
    const exam = Store.data.exams[lv.id];
    const allDone = lv.lessons.every(x => Store.lessonState(x).done);
    return `<section class="page-head"><span class="eyebrow">Уровень ${pad2(lv.id)}</span><h1>${lv.code} · ${lv.name}</h1><p class="lead">${esc(lv.desc)}</p></section>
    <section class="vids">
      ${lv.lessons.map((lid, k) => { const c = ckptOf(lid); return vidCard(lid, k) + (c ? ckptCard(c) : ''); }).join('')}
    </section>
    <section class="exam-block words-block">
      <div><span class="eyebrow">Словарь уровня</span><h2>${HSK[lv.id].length} слов ${lv.code}</h2>
      <p>Уроки дают ядро лексики в контексте, а полный официальный список ${lv.code} учится порциями с карточками и интервальным повторением. В повторении: ${HSKW.stats(lv.id).deck}, выучено: ${HSKW.stats(lv.id).learned}.</p></div>
      <div class="row"><a class="btn pill" href="#/words/${lv.id}">Учить слова ${lv.code} ${arrow}</a></div>
    </section>
    <section class="exam-block">
      <div><span class="eyebrow">Итог уровня</span><h2>Экзамен ${lv.code}</h2>
      <p>Около 28 заданий: все навыки из уроков уровня и слова ${lv.code} вперемешку. Проходной балл — 80%. После сдачи выдаётся именной сертификат в PDF.</p>
      ${!allDone ? '<p class="muted small">Рекомендуем сначала пройти итоговые тесты всех уроков уровня.</p>' : ''}</div>
      <div class="row">
        <a class="btn pill ghost" href="#/check/level-${lv.id}">Что забылось на уровне?</a>
        ${lv.id >= 4 ? `<a class="btn pill ghost" href="#/syn/${lv.id}">Синонимы HSK ${lv.id}</a>` : ''}
        <a class="btn pill ghost" href="#/mock/${lv.id}">Пробный HSK + HSKK с таймером${(Store.data.mock || {})[lv.id] ? ((Store.data.mock[lv.id].ok) ? ' ✓' : ' ✗') : ''}</a>
        <a class="btn pill" href="#/exam/${lv.id}">${exam ? `Пересдать (лучший: ${exam.score}%)` : 'Сдать экзамен'} ${arrow}</a>
        ${exam && exam.score >= 80 ? `<a class="btn pill red" href="certificate.html?level=${lv.id}" target="_blank">Сертификат PDF ${arrow}</a>` : ''}
      </div>
    </section>`;
  },

  lesson(id) {
    const L = LESSONS[id]; if (!L) return notFound();
    const st = Store.lessonState(id); st.ts = st.ts || Date.now();
    SRS.addMany(newWords(id), id); updateBadge();
    const nw = newWords(id);
    const order = lessonOrder(); const k = order.indexOf(id);
    const sec = [['cards', 'Карточки слов', '记'], ['reading', 'Чтение', '读'], ['listening', 'Слушание', '听'], ['writing', 'Письмо', '写'], ['speaking', 'Говорение', '说'], ['test', 'Итоговый тест', '考']];
    const gt = g => GRAMMAR.find(x => x.id === g);
    return `<div class="page" data-lesson="${id}">
    <section class="page-head lesson-head">
      <div class="blob small"></div>
      <span class="eyebrow">${LEVELS.find(l => l.id === L.level).code} · Урок ${lessonNo(id)} · ${esc(L.topic)}</span>
      <h1><span class="zh">${tokHtml(segment(L.title))}</span></h1>
      <p class="lead">${esc(L.ru)}</p>
      ${(() => { const m = Memory.status(id); return m.k === 'new' ? '' : `<p class="mem-line">${STATUS_DOT(m.k)} Память: ${m.label}${Memory.days(id) != null ? ' · занимались ' + ago(Memory.days(id)) : ''}${Memory.strength(id) != null ? ` · сила ${Memory.strength(id)}%` : ''} · <a href="#/check/lessons-${id}">проверить себя ↗</a></p>`; })()}
    </section>
    <section class="notes">
      <h4 class="label">00 · Конспект урока</h4>
      <div class="note-intro">
        <p class="lead">${esc(L.scene)}</p>
        <p>В этом уроке: ${L.grammar.map(g => `<button class="linkish zh" data-jump="gn-${g}">${esc(gt(g).title.split(' — ')[0])}</button>`).join(' · ')} и ${nw.length} новых слов.
        Прочитайте конспект сверху вниз: сначала иероглифы и грамматика, затем новые слова — прямо перед текстом, где они встретятся. Потом закрепите слова на карточках и переходите к упражнениям.</p>
      </div>
      <h2 class="n-h"><span>1</span>Иероглифы как формулы</h2>
      ${formulasHtml(id, L)}
      <h2 class="n-h"><span>2</span>Грамматика</h2>
      ${L.grammar.map((g, i) => gnoteHtml(g, '2.' + (i + 1))).join('')}
      <h2 class="n-h"><span>3</span>Новые слова</h2>
      <div class="row">${trBtn()}</div><div class="vocab">${nw.map(w => `<div class="v-row"><button class="play sm" data-say="${w}" aria-label="Прослушать">▶</button><span class="w zh" data-w="${w}">${w}</span><span class="py">${esc(py(w))}${ruZhHtml(w)}</span><span class="ru">${esc(tr(w))}</span>${useHtml(w, true)}</div>`).join('')}</div>
      <p class="small muted">Все слова урока уже добавлены в интервальное повторение. Нажмите на слово — откроется карточка со звуком.</p>
      <h2 class="n-h"><span>4</span>Разбор текста</h2>
      <p class="muted">Каждая строка: иероглифы, пиньинь, перевод и конструкции, которые в ней работают.</p>
      <div class="breakdown">${L.text.map((l, k) => { const gs = grammarIn(l.t, L.grammar); return `<div class="bd-line">
        <span class="bd-n">${pad2(k + 1)}</span>
        <div><div class="bd-zh"><button class="play sm" data-say="${esc(sentenceOf(l))}" aria-label="Прослушать">▶</button>${l.s ? `<span class="spk">${tokHtml(l.s)}：</span>` : ''}<span class="zh">${tokHtml(l.t)}</span></div>
        <div class="bd-py">${esc(pinyinLine(l.t))} ${ruPyHtml(pinyinLine(l.t))}</div><div class="bd-ru">${esc(l.ru)}</div>
        ${gs.length ? `<div class="bd-g">${gs.map(g => `<button class="gchip" data-jump="gn-${g}">${esc(gt(g).title)}</button>`).join('')}</div>` : ''}</div></div>`; }).join('')}</div>
      <h2 class="n-h"><span>5</span>Шпаргалка</h2>
      <div class="cheat">${L.grammar.map(g => `<div><b class="zh">${esc(gt(g).title)}</b><span class="zh">${esc(gt(g).struct)}</span></div>`).join('')}</div>
      <div class="row"><button class="btn pill" id="toCards">Конспект прочитан — к карточкам ${arrow}</button></div>
    </section>
    <section class="acc sections">
      ${sec.map(([key, name, zh], n) => {
        const val = key === 'test' ? st.test : st.sections[key];
        return `<div class="acc-item" data-mount="${key}" data-lesson="${id}">
          <div class="acc-head" data-acc><span class="num grad">${pad2(n + 1)}</span><span class="label-sm">${zh}</span><h3>${name}</h3><span class="score">${key === 'cards' ? '' : pctLabel(val)}</span><span class="pm"></span></div>
          <div class="acc-body"><div class="mount"></div></div></div>`;
      }).join('')}
    </section>
    ${ckptOf(id) ? `<section class="ckpt-box"><h4 class="label">Контрольная точка</h4>${ckptCard(ckptOf(id))}</section>` : ''}
    <nav class="pager">${k > 0 ? `<a href="#/lesson/${order[k - 1]}">← Урок ${lessonNo(order[k - 1])}</a>` : '<span></span>'}
      <a href="#/level/${L.level}">Все уроки уровня</a>
      ${k < order.length - 1 ? `<a href="#/lesson/${order[k + 1]}">Урок ${lessonNo(order[k + 1])} →</a>` : '<span></span>'}</nav>
    </div>`;
  },

  review() {
    const due = SRS.due(); const all = Object.entries(Store.data.srs);
    const stages = { 'новое': 0, 'изучается': 0, 'закрепляется': 0, 'выучено': 0 };
    all.forEach(([, c]) => stages[SRS.stage(c)]++);
    const next = all.filter(([, c]) => c.due > Date.now()).sort((a, b) => a[1].due - b[1].due)[0];
    return `<section class="page-head"><span class="eyebrow">Spaced repetition · Active recall</span><h1>Повторение</h1>
      <p class="lead">${due.length ? `Сегодня к повторению: ${due.length}` : 'На сегодня всё повторено.'}${!due.length && next ? ` Следующая карточка — ${new Date(next[1].due).toLocaleString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}.` : ''}</p></section>
    <section class="stages">${Object.entries(stages).map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`).join('')}</section>
    <section id="srsBox">${due.length ? '' : `<div class="row"><button class="btn pill ghost" id="srsHard">Повторить трудные слова</button><a class="btn pill ghost" href="#/practice/mixed">Смешанная практика ${arrow}</a></div>`}</section>
    <section><h4 class="label">Колода (${all.length})</h4><div class="deck">${all.sort((a, b) => a[1].due - b[1].due).map(([w, c]) => `<span class="w deck-w" data-w="${w}"><b class="zh">${w}</b><i>${SRS.stage(c)}${c.lapses ? ' · ошибок ' + c.lapses : ''}</i></span>`).join('') || '<p class="muted">Колода пустая — откройте первый урок.</p>'}</div></section>`;
  },

  grammar(id) {
    if (id) {
      const G = GRAMMAR.find(x => x.id === id); if (!G) return notFound();
      const used = lessonOrder().filter(l => LESSONS[l].grammar.includes(id));
      const err = Store.data.grammarErr[id] || 0;
      return `<section class="page-head"><span class="eyebrow">Грамматика · HSK ${G.level}${err ? ` · ошибок: ${err}` : ''}</span><h1 class="zh">${esc(G.title)}</h1></section>
        <section class="gram notes">${gnoteHtml(id)}
        <p class="small">Встречается в уроках: ${used.map(l => `<a href="#/lesson/${l}">${lessonNo(l)} ${LESSONS[l].title}</a>`).join(' · ') || '—'}</p>
        <div class="row"><a class="btn pill" href="#/practice/grammar-${id}">Потренировать тему ${arrow}</a><a class="btn pill ghost" href="#/grammar">Все темы</a></div></section>`;
    }
    return `<section class="page-head"><span class="eyebrow">Справочник</span><h1>Грамматика</h1><p class="lead">Любая тема доступна в любой момент. Красная метка — темы, где у вас были ошибки.</p><div class="row"><a class="btn pill ghost" href="#/syn">Синонимы 近义词 HSK 4–9: как не перепутать ${arrow}</a></div></section>
      ${LEVELS.map(l => l.id).map(lv => `<section><h4 class="label">HSK ${lv}</h4><div class="glist">${GRAMMAR.filter(g => g.level === lv).map(g => `<a class="gitem ${Store.data.grammarErr[g.id] ? 'err' : ''}" href="#/grammar/${g.id}"><b class="zh">${esc(g.title)}</b><span class="zh">${esc(g.struct)}</span>${Store.data.grammarErr[g.id] ? `<i>ошибок: ${Store.data.grammarErr[g.id]}</i>` : ''}</a>`).join('')}</div></section>`).join('')}
      <section><h4 class="label">Тематический указатель уроков</h4><div class="glist">${lessonOrder().map(l => `<a class="gitem" href="#/lesson/${l}"><b>${lessonNo(l)} <span class="zh">${LESSONS[l].title}</span></b><span>${LESSONS[l].ru} · ${LESSONS[l].topic}</span></a>`).join('')}</div></section>`;
  },

  reader(id) {
    if (id === 'custom') {
      return `<section class="page-head"><span class="eyebrow">Comprehensible input</span><h1>Свой текст</h1>
        <p class="lead">Вставьте новость, абстракт статьи или фрагмент отчёта на китайском. Платформа разобьёт его на слова: знакомые из словаря — с пиньинем и переводом, незнакомые — со ссылкой на БКРС.</p></section>
        <section><textarea class="field zh" id="customText" rows="6" placeholder="粘贴中文文本…">${esc((() => { try { return localStorage.getItem('hanlu-custom'); } catch (e) { return ''; } })() || '研究发现，睡眠对大脑和记忆非常重要。')}</textarea>
        <div class="row"><button class="btn pill" id="parse">Разметить текст</button></div><div id="customOut" class="page"></div></section>`;
    }
    if (id) {
      const T = READER.find(r => r.id === id); if (!T) return notFound();
      return `<div class="page"><section class="page-head"><span class="eyebrow">${esc(T.field)} · HSK ${T.level}</span><h1 class="zh">${T.title}</h1><p class="lead">${esc(T.ru)}</p></section>
        <section>${textControls(T.text)}${textHtml(T.text)}<div class="row"><button class="btn pill" id="readerQ">Проверить понимание ${arrow}</button></div><div id="readerQuiz"></div></section></div>`;
    }
    const fields = [...new Set(READER.map(r => r.field))];
    return `<section class="page-head"><span class="eyebrow">Библиотека</span><h1>Чтение</h1><p class="lead">Повседневная жизнь, город, бизнес, госуправление и статьи о мозге для старших уровней. Каждое слово кликабельно.</p></section>
      <section class="acc">${READER.map((r, k) => `<div class="acc-item"><a class="acc-head" href="#/reader/${r.id}"><span class="num grad">${pad2(k + 1)}</span><span class="label-sm">${esc(r.field)}</span><h3><span class="zh">${r.title}</span> <small>${esc(r.ru)} · HSK ${r.level}</small></h3>${arrow}</a></div>`).join('')}
      <div class="acc-item"><a class="acc-head" href="#/reader/custom"><span class="num grad">${pad2(READER.length + 1)}</span><span class="label-sm">Любая тема</span><h3>Свой текст <small>вставить и разметить</small></h3>${arrow}</a></div></section>
      <p class="small muted">Тексты уроков: ${lessonOrder().map(l => `<a href="#/lesson/${l}">${lessonNo(l)} ${LESSONS[l].title}</a>`).join(' · ')}. Темы: ${fields.join(', ')}.</p>`;
  },

  practice(mode) {
    const titles = { adaptive: 'Адаптивная тренировка', mistakes: 'Работа над ошибками', mixed: 'Смешанная практика' };
    let title = titles[mode];
    if (mode.startsWith('skill-')) { const k = mode.slice(6); title = 'Тренировка: ' + (SKILLS[k] ? SKILLS[k].ru : EXTRA_SKILLS[k]); }
    if (mode.startsWith('grammar-')) title = 'Грамматика: ' + (GRAMMAR.find(g => g.id === mode.slice(8)) || {}).title;
    return `<section class="page-head"><span class="eyebrow">Практика</span><h1>${esc(title || 'Практика')}</h1></section><section id="practiceBox"></section>`;
  },

  exam(level) {
    const lv = LEVELS.find(l => l.id === +level); if (!lv || !lv.lessons.length) return notFound();
    return `<section class="page-head"><span class="eyebrow">Экзамен</span><h1>${lv.code} · ${lv.name}</h1><p class="lead">Задания всех навыков вперемешку. Проходной балл — 80%. Не торопитесь: звук можно переслушать кнопкой ▶.</p></section><section id="examBox"><button class="btn pill" id="startExam">Начать экзамен ${arrow}</button></section>`;
  },

  profile() {
    const p = Store.data.profile;
    return `<section class="page-head"><span class="eyebrow">Профиль</span><h1>${esc(p.name || 'Профиль')}</h1></section>
      <section class="form">
        <label>Имя<input class="field" id="pName" value="${esc(p.name)}"></label>
        <label>Имя латиницей (для сертификата на английском)<input class="field" id="pNameEn" value="${esc(p.nameEn || '')}"></label>
        <label>Стартовый уровень<select class="field" id="pStart">${LEVELS.map(l => `<option value="${l.id}" ${(p.startLevel || 1) === l.id ? 'selected' : ''}>${l.code} · ${l.name}</option>`).join('')}</select></label>
        <a class="small" href="#/placement">Пройти тест на уровень ↗</a>
        <label>Скорость озвучки: <b id="rateV">${p.rate}</b><input type="range" id="pRate" min="0.5" max="1.2" step="0.05" value="${p.rate}"></label>
        <div class="row"><button class="btn pill" id="pSave">Сохранить</button><button class="btn pill ghost" data-say="你好，我是你的中文老师。">▶ Проверить голос</button></div>
        <p class="small muted">Голос: ${Audio.voice ? esc(Audio.voice.name) : 'китайский голос не найден'}.</p>
        ${Audio.voice ? '' : `<details class="small muted"><summary>Как установить китайский голос</summary><ul>
          <li><b>Windows:</b> Параметры → Время и язык → Речь → Добавить голоса → «Китайский (упрощённое письмо, Китай)», затем перезапустите браузер.</li>
          <li><b>macOS:</b> Системные настройки → Универсальный доступ → Устный контент → Системный голос → Управление голосами → китайский (Tingting).</li>
          <li><b>iPhone / iPad:</b> Настройки → Универсальный доступ → Устный контент → Голоса → Китайский.</li>
          <li><b>Android:</b> Настройки → Синтез речи → Google → Установить голосовые данные → Китайский.</li>
          <li><b>Linux:</b> проще всего открыть платформу в Chrome — в нём встроены голоса Google.</li></ul></details>`}
        <h4 class="label">Аккаунт и резервная копия</h4>
        ${Cloud.on ? `<p class="small muted">${esc(Cloud.status || (Cloud.ready ? 'Платформа открыта в claude.ai: прогресс сохраняется в вашем аккаунте Claude и одинаков на всех устройствах, где вы открываете эту ссылку.' : 'Загружаю прогресс из аккаунта Claude…'))}</p>` : ''}
        <p class="small muted">${typeof Sync !== 'undefined' && Sync.user ? `Вы вошли как ${esc(Sync.user.login)} — прогресс синхронизируется между устройствами автоматически.` : typeof Sync !== 'undefined' && Sync.available ? 'Войдите в аккаунт, чтобы прогресс был одинаковым на всех устройствах и его видел преподаватель.' : 'Прогресс хранится в этом браузере. Файл прогресса переносит его на другое устройство и подходит для отправки преподавателю.'}</p>
        <div class="row"><a class="btn pill" href="#/account">${typeof Sync !== 'undefined' && Sync.user ? 'Аккаунт' : 'Войти / создать аккаунт'} ${arrow}</a><a class="btn pill ghost" href="#/teacher">Кабинет преподавателя ${arrow}</a></div>
        <div class="row"><button class="btn pill ghost" id="pExport">Скачать прогресс</button><label class="btn pill ghost">Загрузить прогресс<input type="file" id="pImport" accept=".json" hidden></label>
        <button class="btn pill ghost danger" id="pReset">Сбросить всё</button></div>
        <h4 class="label">Сертификаты</h4>
        <div class="row">${LEVELS.map(l => { const e = Store.data.exams[l.id]; return e && e.score >= 80 ? `<a class="btn pill red" target="_blank" href="certificate.html?level=${l.id}">${l.code} ${arrow}</a>` : ''; }).join('') || '<span class="muted">Пока нет — сдайте экзамен уровня.</span>'}
        <a class="btn pill ghost" target="_blank" href="certificate.html?level=1&preview=1">Пример сертификата ${arrow}</a></div>
      </section>`;
  },
};

function notFound() { return '<section class="page-head"><h1>Не найдено</h1><a href="#/">На главную</a></section>'; }

/* =====================================================================
   Разделы урока (монтируются при открытии аккордеона)
   ===================================================================== */
/* ---------- письменное задание в формате HSK: связный текст с ключевыми словами ---------- */
const hanCount = s => (s.match(/[一-鿿]/g) || []).length;
function essayHtml(id) {
  const E = LESSONS[id].essay; if (!E) return '';
  const saved = (Store.data.essays || {})[id];
  return `<h4 class="label">Шаг 3 · Короткий текст · как в письменной части HSK</h4>
    <p class="q-ru">${esc(E.q)}</p>
    <p class="muted">Напишите связный текст: ${E.min}–${E.max} иероглифов. Обязательно используйте: ${E.kw.map(k => `<b class="zh kw">${esc(k)}</b>`).join(' ')}</p>
    <textarea class="field essay" rows="6" placeholder="写在这里……">${esc(saved ? saved.text : '')}</textarea>
    <div class="essay-meta"><span class="ecount"></span><span class="ekw"></span></div>
    <div class="row"><button class="btn pill" id="esCheck">Проверить</button><button class="btn pill ghost" id="esGive">Не помню — показать образец</button></div>
    <div class="es-res"></div>
    <div class="es-ans hidden">
      <h4 class="label">Образец</h4>
      <div class="line"><button class="play sm" data-say="${esc(E.a.replace(/\s+/g, ''))}" aria-label="Прослушать">▶</button>
        <div><span class="zh">${tokHtml(E.a)}</span><div class="bd-py">${esc(pinyinLine(E.a))} ${ruPyHtml(pinyinLine(E.a))}</div><div class="bd-ru">${esc(E.ru)}</div></div></div>
      <p class="muted small">Сравните с образцом: те же ли конструкции, нет ли пропущенных 的/了, верный ли порядок слов. Для подробной проверки отправьте свой текст ChatGPT-экзаменатору.</p>
      <div class="row"><a class="btn pill ghost" id="esGpt" target="_blank" rel="noopener" href="#">Проверить у ChatGPT ${arrow}</a></div>
      <p class="muted small">Как получилось?</p>
      <div class="row"><button class="btn sm ghost" data-es="10">Почти как образец</button><button class="btn sm ghost" data-es="6">Есть ошибки</button><button class="btn sm ghost" data-es="2">Не получилось</button></div>
    </div>`;
}
function essayMount(m, id, item) {
  const E = LESSONS[id].essay; if (!E) return;
  const ta = $('.essay', m), lv = LESSONS[id].level;
  const upd = () => {
    const t = ta.value, n = hanCount(t);
    $('.ecount', m).innerHTML = `<b class="${n >= E.min && n <= E.max ? 'ok' : ''}">${n}</b> / ${E.min}–${E.max} иероглифов`;
    $('.ekw', m).innerHTML = E.kw.map(k => `<span class="${t.includes(k) ? 'ok' : 'muted'}">${t.includes(k) ? '✓' : '·'} ${esc(k)}</span>`).join(' ');
  };
  let timer;
  ta.oninput = () => {
    upd(); clearTimeout(timer);
    timer = setTimeout(() => { (Store.data.essays = Store.data.essays || {})[id] = { text: ta.value, ts: Date.now() }; Store.save(); }, 500);
  };
  upd();
  const gpt = () => `Ты — экзаменатор HSK ${lv} (стандарт HSK 3.0). Задание: «${E.q}» Объём ${E.min}–${E.max} иероглифов, обязательные слова: ${E.kw.join(', ')}.
Мой текст:
${ta.value.trim() || '(текст не написан)'}
Проверь как на экзамене: 1) выпиши каждую ошибку и исправление, объясни по-русски, почему так; 2) не используй в исправлениях слова выше HSK ${lv}; 3) оцени содержание, грамматику, лексику и связность; 4) в конце напиши «ИТОГ: X/10».`;
  const show = () => { $('.es-ans', m).classList.toggle('hidden', false); $('#esGpt', m).href = 'https://chatgpt.com/?q=' + encodeURIComponent(gpt()); };
  $('#esCheck', m).onclick = () => {
    const t = ta.value, n = hanCount(t), ends = (t.match(/[。！？]/g) || []).length;
    const rows = [
      [n >= E.min && n <= E.max, `Объём: ${n} иероглифов (нужно ${E.min}–${E.max})`],
      ...E.kw.map(k => [t.includes(k), `Слово ${k}`]),
      [ends >= 3, 'Несколько законченных предложений (。)'],
    ];
    $('.es-res', m).innerHTML = `<ul class="checklist">${rows.map(([ok, s]) => `<li class="${ok ? 'ok' : 'bad'}">${ok ? '✓' : '✗'} ${esc(s)}</li>`).join('')}</ul>`;
    (Store.data.essays = Store.data.essays || {})[id] = { text: t, ts: Date.now() }; Store.save(); show();
  };
  $('#esGive', m).onclick = () => { show(); $('#esGive', m).style.display = 'none'; };
  $$('[data-es]', m).forEach(btn => btn.onclick = () => {
    const v = +btn.dataset.es; Store.addPoints('writing', v, 10, id);
    const st = Store.lessonState(id); st.sections.writing = Math.max(st.sections.writing || 0, v * 10); Store.save(); refreshScore(item, st.sections.writing);
    $$('[data-es]', m).forEach(x => x.disabled = true); btn.classList.add('on'); toast('Оценка учтена в письме');
  });
}

const MOUNT = {
  cards(item) {
    const id = item.dataset.lesson; const L = LESSONS[id]; const m = $('.mount', item);
    const nw = newWords(id);
    m.innerHTML = `<p class="muted">Каждое слово: иероглиф, звук, пиньинь и перевод. «Уже знаю» — слово уйдёт в длинный интервал повторения. В конце — короткая проверка.</p><div class="cbox"></div>`;
    if (!nw.length) { $('.cbox', m).innerHTML = '<p class="muted">В этом уроке нет новых слов.</p>'; return; }
    learnSession($('.cbox', m), L.level, nw, { tag: 'Слова урока', more: false });
  },
  reading(item) {
    const id = item.dataset.lesson; const L = LESSONS[id]; const m = $('.mount', item);
    m.innerHTML = `<p class="muted">${esc(L.scene)}</p>${textControls(L.text)}${textHtml(L.text)}
      <div class="row"><button class="btn pill" id="rq">Вопросы на понимание ${arrow}</button></div><div class="qbox"></div>`;
    $('#rq', m).onclick = () => runQuiz($('.qbox', m), Gen.reading(id), { onDone: r => { Store.setSection(id, 'reading', r.pct); refreshScore(item, r.pct); }, regen: () => Gen.reading(id) });
  },
  listening(item) {
    const id = item.dataset.lesson; const m = $('.mount', item);
    m.innerHTML = `<p class="muted">Не подглядывайте в текст. Сначала слушайте, потом отвечайте — кнопка ▶ повторяет звук. Совет: сделайте раздел ещё раз завтра, задания будут другими.</p><div class="qbox"></div>`;
    runQuiz($('.qbox', m), Gen.listening(id), { onDone: r => { Store.setSection(id, 'listening', r.pct); refreshScore(item, r.pct); }, regen: () => Gen.listening(id) });
  },
  writing(item) {
    const id = item.dataset.lesson; const m = $('.mount', item);
    const nc = newChars(id), ac = lessonChars(id);
    m.innerHTML = `<h4 class="label">Шаг 1 · Прописи: иероглифы урока</h4>
      <p class="muted">Нажмите на иероглиф и напишите его по чертам — порядок черт проверяется. Зелёные уже прописаны. «Прописать все подряд» ведёт от первого непрописанного к следующему.</p>
      <div class="seg"><button class="on" data-set="new">Новые в уроке · ${nc.length}</button><button data-set="all">Все в тексте · ${ac.length}</button></div>
      <div class="hzw-count"></div><div class="hzw-grid"></div>
      <div class="row"><button class="btn pill" id="hzRun">Прописать все подряд ${arrow}</button></div>
      <div class="hzw-pad"></div>
      <h4 class="label">Шаг 2 · Сборка фраз и перевод</h4>
      <p class="muted">Для набора иероглифов включите китайскую раскладку (pinyin IME).</p><div class="qbox"></div>${essayHtml(id)}`;
    essayMount(m, id, item);
    let set = nc;
    const draw = () => {
      const w = Store.data.written || {}; const done = set.filter(c => w[c]).length;
      $('.hzw-count', m).innerHTML = `<b>${done}</b> из ${set.length} прописано`;
      $('.hzw-grid', m).innerHTML = set.map(c => `<button class="hzw ${w[c] ? (w[c].m <= 2 ? 'ok' : 'meh') : ''}" data-ch="${c}"><b class="zh">${c}</b><i>${esc(charPy(c, id))}</i></button>`).join('');
    };
    draw();
    $$('.seg button', m).forEach(b => b.onclick = () => { $$('.seg button', m).forEach(x => x.classList.toggle('on', x === b)); set = b.dataset.set === 'all' ? ac : nc; draw(); $('.hzw-pad', m).innerHTML = ''; });
    const open = (c, chain) => strokePad($('.hzw-pad', m), c, id, () => { draw(); if (chain) { const w = Store.data.written; const nx = set.find(x => !w[x]); if (nx) setTimeout(() => open(nx, true), 700); else toast('Все иероглифы прописаны!'); } });
    $('.hzw-grid', m).onclick = e => { const b = e.target.closest('.hzw'); if (b) open(b.dataset.ch, false); };
    $('#hzRun', m).onclick = () => { const w = Store.data.written || {}; open(set.find(x => !w[x]) || set[0], true); };
    runQuiz($('.qbox', m), Gen.writing(id, { chars: false }), { onDone: r => { Store.setSection(id, 'writing', r.pct); refreshScore(item, r.pct); }, regen: () => Gen.writing(id, { chars: false }) });
  },

  speaking(item) {
    const id = item.dataset.lesson; const m = $('.mount', item); const prompt = gptPrompt(id);
    const log = Store.data.speak[id] || [];
    const P = LESSONS[id].pic;
    m.innerHTML = `${P ? `
      <h4 class="label">Опишите картинку · как в устном экзамене HSKK</h4>
      ${picHtml(P)}
      <p class="q-ru">${esc(P.q)}</p>
      <p class="muted">Скажите вслух 2–3 фразы по-китайски, потом откройте образец и сравните.</p>
      <div class="row"><button class="btn pill ghost" id="picShow">Показать образец</button></div>
      <div class="pic-ans hidden"><div class="line"><button class="play sm" data-say="${esc(P.a.replace(/\s+/g, ''))}" aria-label="Прослушать">▶</button>
        <div><span class="zh">${tokHtml(P.a)}</span><div class="bd-py">${esc(pinyinLine(P.a))} ${ruPyHtml(pinyinLine(P.a))}</div><div class="bd-ru">${esc(P.ru)}</div></div></div>
        <p class="muted small">Как получилось?</p>
        <div class="row"><button class="btn sm ghost" data-pic="10">Сказал(а) похоже</button><button class="btn sm ghost" data-pic="6">Частично</button><button class="btn sm ghost" data-pic="2">Не получилось</button></div></div>` : ''}
      <h4 class="label">${P ? 'Шаг 2' : 'Шаг 1'} · Шэдоуинг</h4><p class="muted">Слушайте фразу и повторяйте за диктором. В Chrome, Edge и Safari речь распознаётся автоматически, а в любом браузере можно записать себя и сравнить с образцом.</p><div class="qbox"></div>
      <h4 class="label">${P ? 'Шаг 3' : 'Шаг 2'} · Разговор с ChatGPT по уроку</h4>
      <p class="muted">Скопируйте промт и вставьте в ChatGPT (лучше — в голосовом режиме приложения, тогда тренируется и произношение). В конце ChatGPT выставит оценку «ИТОГ: X/10» — внесите её ниже, она пойдёт в статистику говорения.</p>
      <textarea class="field prompt" readonly rows="12">${esc(prompt)}</textarea>
      <div class="row"><button class="btn pill" id="cp">Скопировать промт</button><a class="btn pill ghost" target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(prompt)}">Открыть в ChatGPT ${arrow}</a></div>
      <div class="row"><label class="inline">Оценка ChatGPT: <input class="field num" type="number" min="0" max="10" step="0.5" id="gs"> / 10</label><button class="btn pill ghost" id="gsSave">Сохранить</button></div>
      <p class="small muted">${log.length ? 'Разговоры: ' + log.map(x => `${new Date(x.ts).toLocaleDateString('ru-RU')} — ${x.score}/10`).join(' · ') : 'Разговоров по этому уроку пока не было.'}</p>`;
    runQuiz($('.qbox', m), Gen.speaking(id), { onDone: r => { Store.setSection(id, 'speaking', r.pct); refreshScore(item, r.pct); }, regen: () => Gen.speaking(id) });
    if (P) {
      $('#picShow', m).onclick = () => { $('.pic-ans', m).classList.remove('hidden'); $('#picShow', m).style.display = 'none'; };
      $$('[data-pic]', m).forEach(btn => btn.onclick = () => {
        const v = +btn.dataset.pic; Store.addPoints('speaking', v, 10, id);
        const st = Store.lessonState(id); st.sections.speaking = Math.max(st.sections.speaking || 0, v * 10); Store.save(); refreshScore(item, st.sections.speaking);
        $$('[data-pic]', m).forEach(x => x.disabled = true); btn.classList.add('on'); toast('Оценка учтена в говорении');
      });
    }
    $('#cp', m).onclick = () => { navigator.clipboard.writeText(prompt).then(() => toast('Промт скопирован'), () => { $('.prompt', m).select(); document.execCommand('copy'); toast('Промт скопирован'); }); };
    $('#gsSave', m).onclick = () => {
      const v = parseFloat($('#gs', m).value); if (isNaN(v) || v < 0 || v > 10) return toast('Введите оценку от 0 до 10');
      Store.addPoints('speaking', v, 10, id);
      (Store.data.speak[id] = Store.data.speak[id] || []).push({ score: v, ts: Date.now() });
      const st = Store.lessonState(id); st.sections.speaking = Math.max(st.sections.speaking || 0, Math.round(v * 10)); Store.save();
      toast('Оценка сохранена'); MOUNT.speaking(item);
    };
  },
  test(item) {
    const id = item.dataset.lesson; const m = $('.mount', item); const order = lessonOrder(); const nxt = order[order.indexOf(id) + 1];
    m.innerHTML = `<p class="muted">Все навыки вперемешку. Проходной балл — 80%. Ошибки попадут в «Работу над ошибками», слова — в повторение.</p><div class="qbox"></div>`;
    runQuiz($('.qbox', m), Gen.lessonTest(id), {
      passAt: 80, regen: () => Gen.lessonTest(id), next: nxt ? ['Следующий урок →', '#/lesson/' + nxt] : null,
      onDone: r => {
        const st = Store.lessonState(id); st.test = Math.max(st.test || 0, r.pct); if (r.pct >= 80) st.done = true; Memory.passed(id, r.pct); Store.save(); refreshScore(item, r.pct);
        if (r.pct >= 80) toast('Урок пройден!');
      },
    });
  },
};
/* ---------- прописи одного иероглифа ---------- */
function charWord(c, id) { // слово урока, в котором встречается иероглиф
  if (DICT[c]) return c;
  return lessonTokens(id).find(t => t.includes(c) && DICT[t]) || Object.keys(DICT).find(t => t.includes(c)) || '';
}
const PY_V = 'aeiouüvāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ';
const PY_RE = new RegExp(`(?:zh|ch|sh|[bpmfdtnlgkhjqxzcsrwy])?[${PY_V}]+(?:ng(?![${PY_V}])|n(?![${PY_V}])|r(?![${PY_V}]))?`, 'gi');
function pySyllables(p) { return (p.match(PY_RE) || []); }
function charPy(c, id) {
  if (c === '儿') return 'ér';
  const w = charWord(c, id); if (!w) return '';
  const syl = pySyllables(DICT[w][0]); const k = [...w].indexOf(c);
  return syl.length === [...w].length && k >= 0 ? syl[k] : DICT[w][0];
}
function strokePad(box, c, id, onDone) {
  const w = charWord(c, id);
  box.innerHTML = `<div class="hanzi-wrap"><div class="hz-cell"></div><div class="hz-info"><div class="q-zh big">${c}</div>
    <div><b>${esc(charPy(c, id))}</b>${w ? ` · ${w === c ? '' : `в слове <span class="zh">${w}</span> ${esc(DICT[w][0])} — `}${esc(DICT[w][1])}` : ''}</div>
    ${typeof HZ !== 'undefined' && HZ[c] ? `<div class="small muted">${HZ[c].f.map(x => x[0] + ' ' + x[1]).join(' + ')}</div>` : ''}
    <div class="row"><button class="btn ghost sm" data-hz="show">Показать порядок черт</button><button class="btn ghost sm" data-hz="again">Заново</button><button class="btn ghost sm" data-say="${c}">▶</button></div>
    <div class="hz-res muted small"></div></div></div>`;
  box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const cell = $('.hz-cell', box);
  if (!window.HanziWriter) { cell.innerHTML = `<div class="hz-fallback zh">${c}</div>`; return; }
  const wr = HanziWriter.create(cell, c, { width: 240, height: 240, padding: 10, showOutline: true, strokeColor: '#f4f1ea', outlineColor: '#333', drawingColor: '#f4f1ea', highlightColor: '#c8f065', showCharacter: false, drawingWidth: 22,
    charDataLoader: (ch, ok, bad) => hanziData(ch).then(ok, bad) });
  const quiz = () => wr.quiz({ onComplete: s => {
    const W = Store.data.written = Store.data.written || {}; const x = W[c];
    W[c] = { m: x ? Math.min(x.m, s.totalMistakes) : s.totalMistakes, n: (x ? x.n : 0) + 1, ts: Date.now() };
    Store.record('writing', s.totalMistakes <= 3, id);
    $('.hz-res', box).innerHTML = s.totalMistakes <= 2 ? '<span class="ok-t">Отлично!</span>' : `Ошибок в чертах: ${s.totalMistakes}. Попробуйте ещё раз — «Заново».`;
    onDone();
  } });
  quiz();
  $('[data-hz="show"]', box).onclick = () => { wr.cancelQuiz(); wr.showCharacter(); wr.animateCharacter({ onComplete: () => { wr.hideCharacter(); quiz(); } }); };
  $('[data-hz="again"]', box).onclick = () => { wr.cancelQuiz(); quiz(); };
}
function refreshScore(item, p) { const s = $('.score', item); if (s) s.textContent = p + '%'; }

/* ---------- промт для ChatGPT ---------- */
function gptPrompt(id) {
  const L = LESSONS[id]; const lv = LEVELS.find(l => l.id === L.level);
  const words = lessonTokens(id).filter(w => !isName(w));
  const gram = L.grammar.map(g => GRAMMAR.find(x => x.id === g));
  const weakG = Object.entries(Store.data.grammarErr).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([g]) => GRAMMAR.find(x => x.id === g)).filter(Boolean);
  const mistakesWords = Object.entries(Store.data.srs).filter(([, c]) => c.lapses > 0).sort((a, b) => b[1].lapses - a[1].lapses).slice(0, 8).map(([w]) => w);
  return `Ты — мой преподаватель китайского языка и партнёр по разговорной практике. Проведи со мной разговорное занятие строго по материалу урока.

ОБО МНЕ
- Имя: ${Store.data.profile.name}. Родной язык: русский.
- Уровень: ${lv.code} (${lv.name}). Темы: повседневная жизнь, работа и бизнес, госуправление, нейробиология (на старших уровнях).

УРОК ${lessonNo(id)}: «${L.title}» — ${L.ru} (${L.topic})
Ситуация для ролевой игры: ${L.scene}

ЛЕКСИКА УРОКА (используй прежде всего её, новые слова — только с переводом в скобках):
${words.map(w => `${w} (${py(w)}) — ${tr(w)}`).join('\n')}

ГРАММАТИКА УРОКА (мне нужно употребить каждую конструкцию хотя бы 2 раза — направляй вопросами):
${gram.map(g => `- ${g.title}: ${g.struct}. Пример: ${g.ex[0][0]} (${g.ex[0][1]}) — ${g.ex[0][2]}`).join('\n')}

ТЕКСТ УРОКА (опора для пересказа):
${L.text.map(l => (l.s ? l.s.replace(/\s/g, '') + '：' : '') + sentenceOf(l)).join('\n')}
${weakG.length || mistakesWords.length ? `
МОИ СЛАБЫЕ МЕСТА (по статистике платформы — уделяй им особое внимание):
${weakG.length ? '- Грамматика: ' + weakG.map(g => g.title).join('; ') + '\n' : ''}${mistakesWords.length ? '- Слова с ошибками: ' + mistakesWords.join('，') : ''}` : ''}

ПЛАН ЗАНЯТИЯ (по шагам, не переходи дальше, пока я не отвечу):
1. Разминка — 3 простых вопроса обо мне по теме урока.
2. Ролевая игра по ситуации — 8–10 реплик. Ты начинаешь.
3. Пересказ — попроси пересказать текст урока своими словами (3–5 предложений).
4. Перевод — дай 3 фразы на русском, я перевожу на китайский устно.
5. Свободный вопрос по моей сфере, но только с лексикой урока.

ПРАВИЛА
- Говори по-китайски, в пределах ${lv.code} и слов урока. Короткие фразы, один вопрос за раз, жди мой ответ.
- В текстовом режиме под каждой своей репликой пиши пиньинь и перевод в скобках. В голосовом — говори медленно, перевод давай только по просьбе «翻译».
- После каждого моего ответа с ошибкой: ❌ моя фраза → ✅ правильный вариант + одна строка объяснения по-русски (тоны, порядок слов, счётные слова, выбор слова). Если ответ верный — коротко похвали и усложни следующий вопрос.
- Если я перехожу на русский или молчу — дай подсказку-шаблон на китайском с пропуском.
- Не читай мне лекций: 80% времени говорю я.

ФИНАЛ
Когда план пройден (или я напишу «结束»), выставь оценки по шкале 0–10: грамматика, лексика, беглость, понимание, произношение (если был голос). Затем:
- 3 мои главные ошибки с исправлением;
- 5 слов/конструкций для повторения;
- последней строкой строго в формате: ИТОГ: X/10

Начинай прямо сейчас: поздоровайся и задай первый вопрос разминки.`;
}

/* =====================================================================
   Роутер
   ===================================================================== */
function route() {
  closePop(); applyTr();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const parts = (location.hash.replace(/^#\/?/, '') || '').split('/');
  const [p, a] = parts;
  let page = p && Object.prototype.hasOwnProperty.call(PAGES, p) ? p : 'home';
  if (!Store.data.profile.name && !['placement', 'account', 'teacher'].includes(page)) page = 'welcome';
  view().innerHTML = PAGES[page](a, parts[2]);
  $$('.nav a').forEach(x => x.classList.toggle('active', x.dataset.p === page || (page === 'lesson' && x.dataset.p === 'level') || (page === 'topic' && x.dataset.p === 'topics') || (page === 'check' && x.dataset.p === 'progress') || (page === 'level' && x.dataset.p === 'home') || (page === 'syn' && x.dataset.p === 'grammar') || (page === 'mock' && x.dataset.p === 'home')));
  window.scrollTo(0, 0);
  updateBadge();
  AFTER[page] && AFTER[page](a, parts[2]);
}

function saveWelcome() {
  const n = $('#wName').value.trim(); if (!n) { toast('Введите имя'); $('#wName').focus(); return false; }
  Store.data.profile.name = n; Store.data.profile.nameEn = $('#wNameEn').value.trim() || translit(n); Store.save(); return true;
}
function translit(s) {
  const m = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' };
  return s.split('').map(c => { const l = c.toLowerCase(); const t = m[l]; if (t === undefined) return c; return c === l ? t : t.charAt(0).toUpperCase() + t.slice(1); }).join('');
}

const AFTER = {
  welcome() {
    const wn = $('#wName'), we = $('#wNameEn');
    if (!wn) return;
    let enTouched = !!Store.data.profile.nameEn;
    const keep = () => { // имя сохраняется сразу, не дожидаясь выбора уровня
      const n = wn.value.trim(); if (!n) return;
      if (!enTouched) we.value = translit(n);
      Store.data.profile.name = n; Store.data.profile.nameEn = we.value.trim() || translit(n); Store.save();
    };
    wn.addEventListener('input', keep);
    we.addEventListener('input', () => { enTouched = true; keep(); });
    keep();
    $$('[data-start]').forEach(b => b.onclick = () => {
      if (!saveWelcome()) return;
      if (b.dataset.start === 'test') { location.hash = '#/placement'; return; }
      Store.data.profile.startLevel = b.dataset.lvl ? +b.dataset.lvl : 1; Store.save();
      location.hash = '#/level/' + Store.data.profile.startLevel;
    });
  },
  placement() {
    runQuiz($('#placeBox'), Gen.placement(), {
      noRecord: true,
      onDone: r => {
        const by = {}; r.results.forEach(x => { const l = x.q.plevel; by[l] = by[l] || { c: 0, t: 0 }; by[l].t++; if (x.ok) by[l].c++; });
        let rec = 1;
        for (const l of Object.keys(by).map(Number).sort((a, b) => a - b)) { if (by[l].c / by[l].t >= 0.67) rec = Math.min(6, l + 1); else break; }
        const recLv = LEVELS.find(l => l.id === rec);
        Store.data.profile.startLevel = rec; Store.save();
        $('#placeBox').innerHTML = '';
        $('#placeRes').innerHTML = `<div class="quiz result"><span class="eyebrow">Рекомендация</span>
          <div class="huge-num">${rec}</div><h2>Начните с ${recLv.code} · ${recLv.name}</h2>
          <div class="skill-row">${Object.entries(by).map(([l, v]) => `<div><span>HSK ${l}</span><b>${v.c}/${v.t}</b></div>`).join('')}</div>
          <p class="muted">Уровни ниже рекомендуемого можно закрыть быстро: сдайте экзамен уровня, чтобы получить сертификат.</p>
          <div class="row"><a class="btn pill primary" href="#/level/${rec}">Перейти к ${recLv.code}</a><a class="btn pill ghost" href="#/placement" onclick="setTimeout(route)">Пройти тест ещё раз</a></div></div>`;
      },
    });
  },
  review() { const box = $('#srsBox'); if (SRS.due().length) srsSession(box); else if ($('#srsHard')) $('#srsHard').onclick = () => { const hard = Object.entries(Store.data.srs).sort((a, b) => b[1].lapses - a[1].lapses || a[1].iv - b[1].iv).slice(0, 15).map(([w]) => w); srsSession(box, hard); }; },
  reader(id) {
    if (id === 'custom') {
      const go = () => { const t = $('#customText').value; try { localStorage.setItem('hanlu-custom', t); } catch (e) {} const toks = segment(t); const known = toks.filter(x => DICT[x]).length; const zh = toks.filter(x => /[一-鿿]/.test(x)).length;
        $('#customOut').innerHTML = `${textControls([{ t: t }])}<div class="text"><div class="line"><button class="play sm" data-say="${esc(t)}">▶</button><div class="zh">${tokHtml(toks)}</div></div></div><p class="small muted">Знакомо: ${known} из ${zh} слов (${pct(known, zh) || 0}%). Комфортное чтение — от 90%.</p>`; };
      $('#parse').onclick = go; go();
    } else if (id) {
      const T = READER.find(r => r.id === id);
      $('#readerQ').onclick = () => runQuiz($('#readerQuiz'), Gen.readerQs(T), { regen: () => Gen.readerQs(T) });
    }
  },
  practice(mode) {
    let gen;
    if (mode === 'adaptive') gen = () => Gen.adaptive();
    else if (mode === 'mistakes') gen = () => Store.data.mistakes.slice(0, 15).map(m => m.q);
    else if (mode === 'mixed') gen = () => Gen.mixed();
    else if (mode.startsWith('skill-')) gen = () => Gen.skillDrill(mode.slice(6));
    else if (mode.startsWith('grammar-')) { const g = mode.slice(8); gen = () => lessonOrder().flatMap(id => Gen.grammar(id)).filter(q => q.g === g).concat(lessonOrder().filter(id => LESSONS[id].grammar.includes(g)).flatMap(id => Gen.grammar(id)).filter(q => q.g !== g).slice(0, 2)); }
    const qs = gen();
    if (!qs.length) { $('#practiceBox').innerHTML = '<p class="lead">Здесь пока пусто — ошибок нет. Отлично!</p><a class="btn pill" href="#/practice/mixed">Смешанная практика</a>'; return; }
    runQuiz($('#practiceBox'), qs, { regen: gen });
  },
  exam(level) {
    $('#startExam').onclick = () => runQuiz($('#examBox'), Gen.levelExam(+level), {
      passAt: 80, regen: () => Gen.levelExam(+level),
      onDone: r => {
        const prev = Store.data.exams[level];
        if (!prev || r.pct >= prev.score) {
          Store.data.exams[level] = { score: r.pct, date: Date.now(), certNo: prev && prev.certNo || `ZHI-${level}-${Date.now().toString(36).toUpperCase().slice(-6)}` };
          Store.save();
        }
        if (r.pct >= 80) $('#examBox').insertAdjacentHTML('beforeend', `<div class="row"><a class="btn pill red" target="_blank" href="certificate.html?level=${level}">Получить сертификат PDF ${arrow}</a></div>`);
      },
    });
  },
  profile() {
    $('#pRate').oninput = e => $('#rateV').textContent = e.target.value;
    $('#pSave').onclick = () => { Store.data.profile.name = $('#pName').value.trim() || Store.data.profile.name; Store.data.profile.nameEn = $('#pNameEn').value.trim() || translit(Store.data.profile.name); Store.data.profile.startLevel = +$('#pStart').value; Store.data.profile.rate = +$('#pRate').value; Store.save(); toast('Сохранено'); route(); };
    $('#pExport').onclick = () => Cloud.saveFile(`zhi-progress-${today()}.json`, JSON.stringify(Store.data, null, 1));
    $('#pImport').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { Store.data = Object.assign(Store.defaults(), JSON.parse(t)); Store.save(); toast('Прогресс загружен'); route(); } catch (err) { toast('Файл не подходит'); } }); };
    $('#pReset').onclick = async () => { if (await ask('Удалить весь прогресс? Это необратимо.', 'Удалить')) { try { localStorage.removeItem(LS_KEY); } catch (e) {} Store.data = Store.defaults(); Store.save(); route(); } };
  },
};

/* ---------- сессия карточек ---------- */
function srsSession(box, list) {
  let queue = shuffle(list || SRS.due()); let done = 0;
  const modes = ['zh', 'ru', 'audio'];
  const next = () => {
    if (!queue.length) { box.innerHTML = `<div class="quiz result"><div class="huge-num">${done}</div><p class="lead">карточек повторено. Следующие появятся по расписанию.</p><a class="btn pill" href="#/practice/mixed">Смешанная практика ${arrow}</a></div>`; updateBadge(); return; }
    const w = queue[0]; const c = Store.data.srs[w]; const mode = c.reps < 1 ? 'zh' : modes[Math.floor(Math.random() * 3)];
    const front = mode === 'zh' ? `<div class="q-zh huge">${w}</div><div class="q-sub">Вспомните произношение и значение</div>`
      : mode === 'ru' ? `<div class="q-ru">${esc(tr(w))}</div><div class="q-sub">Вспомните слово и как оно пишется</div>`
      : `<button class="play" data-say="${w}">▶</button><div class="q-sub">Что вы слышите? Вспомните значение и иероглифы</div>`;
    const ivs = [0, 1, 2, 3].map(g => { const sim = { ...c }; const save = Store.data.srs[w]; Store.data.srs[w] = sim; const s = Store.save; Store.save = () => {}; SRS.grade(w, g); const iv = Store.data.srs[w].iv; Store.data.srs[w] = save; Store.save = s; return g === 0 ? '<1 мин' : iv + ' дн'; });
    box.innerHTML = `<div class="quiz card"><div class="quiz-top"><span class="tag">Карточки</span><span class="muted">осталось ${queue.length}</span></div>
      <div class="q-body">${front}</div>
      <div class="back hidden"><div class="q-zh big">${w}</div><div class="pinyin">${py(w)} ${ruZhHtml(w)}</div><div class="q-ru">${esc(tr(w))}</div><div class="row"><button class="btn sm ghost" data-say="${w}">▶</button>${trBtn()}${useHtml(w)}</div></div>
      <div class="q-actions"><button class="btn primary" id="show">Показать ответ</button>
      <div class="grades hidden">${['Не помню', 'Трудно', 'Хорошо', 'Легко'].map((t, g) => `<button class="btn grade g${g}" data-g="${g}">${t}<small>${ivs[g]}</small></button>`).join('')}</div></div></div>`;
    if (mode === 'audio') setTimeout(() => Audio.say(w), 200);
    $('#show').onclick = () => { $('.back', box).classList.remove('hidden'); $('.grades', box).classList.remove('hidden'); $('#show').remove(); if (mode !== 'audio') Audio.say(w); };
    $$('.grade', box).forEach(b => b.onclick = () => {
      const g = +b.dataset.g; SRS.grade(w, g); Store.record('vocab', g >= 2, Store.data.srs[w].src || 'free');
      queue.shift(); if (g === 0) queue.push(w); else done++; next();
    });
  };
  next();
}

function updateBadge() { const n = SRS.due().length; $$('.due-badge').forEach(b => { b.textContent = n; b.style.display = n ? '' : 'none'; }); const f = $('.float-pill'); if (f) f.style.display = n ? '' : 'none'; }

