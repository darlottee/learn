/* =====================================================================
   ZHI 中 — транскрипция русскими буквами по системе Палладия:
   nǐ hǎo → нИ хАо, xuéxiào → сюэсЯо. Заглавная — ударная гласная:
   в слове ударен последний слог с тоном, слог с лёгким тоном — нет.
   ===================================================================== */
const PALL = (function () {
  const INI = { zh: 'чж', ch: 'ч', sh: 'ш', b: 'б', p: 'п', m: 'м', f: 'ф', d: 'д', t: 'т', n: 'н', l: 'л', g: 'г', k: 'к', h: 'х', j: 'цз', q: 'ц', x: 'с', r: 'ж', z: 'цз', c: 'ц', s: 'с' };
  const FIN = { a: 'а', o: 'о', e: 'э', ai: 'ай', ei: 'эй', ao: 'ао', ou: 'оу', an: 'ань', en: 'энь', ang: 'ан', eng: 'эн', ong: 'ун', i: 'и',
    ia: 'я', ie: 'е', iao: 'яо', iu: 'ю', ian: 'янь', in: 'инь', iang: 'ян', ing: 'ин', iong: 'юн',
    u: 'у', ua: 'уа', uo: 'о', uai: 'уай', ui: 'уй', uan: 'уань', un: 'унь', uang: 'уан',
    v: 'юй', ve: 'юэ', van: 'юань', vn: 'юнь' };
  const ZERO = { yi: 'и', ya: 'я', ye: 'е', yao: 'яо', you: 'ю', yan: 'янь', yin: 'инь', yang: 'ян', ying: 'ин', yong: 'юн', yo: 'йо',
    wu: 'у', wa: 'ва', wo: 'во', wai: 'вай', wei: 'вэй', wan: 'вань', wen: 'вэнь', wang: 'ван', weng: 'вэн',
    yu: 'юй', yue: 'юэ', yuan: 'юань', yun: 'юнь',
    a: 'а', o: 'о', e: 'э', ai: 'ай', ei: 'эй', ao: 'ао', ou: 'оу', an: 'ань', en: 'энь', ang: 'ан', eng: 'эн', er: 'эр' };
  // все допустимые слоги: «латиница без тона» → кириллица
  const SYL = Object.assign({}, ZERO), SOLO = { ng: 'н', m: 'м', n: 'нь', hm: 'хм', hng: 'хн' };
  for (const i in INI) for (const f in FIN) {
    const jqx = /^[jqx]$/.test(i);
    if (jqx && /^v/.test(f)) { SYL[i + 'u' + f.slice(1)] = INI[i] + FIN[f]; continue; } // ju = jü
    if (jqx && !/^i/.test(f)) continue; // после j q x только i и ü
    if (/^v/.test(f) && !/^[nl]$/.test(i)) continue;
    if (/^(zh|ch|sh|r)$/.test(i) && /^i./.test(f)) continue;
    let r = INI[i] + FIN[f];
    if (f === 'i' && /^(zh|ch|sh|r)$/.test(i)) r = INI[i] + 'и';
    if (f === 'i' && /^[zcs]$/.test(i)) r = INI[i] + 'ы';
    if (i === 'h' && f === 'ui') r = 'хуэй';
    SYL[i + f] = r;
  }
  const plain = s => s.toLowerCase().replace(/[üǖǘǚǜ]/g, 'v').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
  function split(p) { // делит слитный пиньинь на слоги; из вариантов — с меньшим числом слогов
    const n = p.length, best = new Array(n + 1).fill(null); best[n] = []; best[n].cost = 0;
    for (let i = n - 1; i >= 0; i--) {
      for (let L = Math.min(6, n - i); L >= 1; L--) {
        const s = p.slice(i, i + L), rest = best[i + L];
        if (!(s in SYL) || !rest) continue;
        const c = [s, ...rest]; // слог на гласную внутри слова — штраф: fangan = fan·gan
        c.cost = 10 + (i > 0 && /^[aeo]/.test(s) ? 1 : 0) + rest.cost;
        if (!best[i] || c.cost < best[i].cost) best[i] = c;
      }
    }
    return best[0];
  }
  // после -н (финаль -ng) перед гласной — ъ: péngyou → пэнъю, Cháng'ān → чанъань
  const glue = a => a.reduce((acc, x) => acc + (/н$/.test(acc) && /^[аоэуияеёю]/i.test(x) ? 'ъ' : '') + x, '');
  // буквы слога с тоном: «xué» → p = 'xue', тон на 'e'
  function letters(raw) {
    let p = '', toned = [];
    for (const c of raw.toLowerCase()) {
      const d = c.normalize('NFD'); let base = d[0];
      if (c === 'ü' || d.includes('\u0308')) base = 'v';
      if (!/[a-z]/.test(base)) continue;
      p += base; toned.push(/[\u0300\u0301\u0304\u030C]/.test(d));
    }
    return { p, toned };
  }
  const CAND = { a: 'ая', e: 'эе', o: 'оё', i: 'иы', u: 'ую', v: 'ю' }, CV = /[аеёиоуыэюя]/;
  function syls(raw) { // [{cy, tone}]
    let { p, toned } = letters(raw); if (!p) return [];
    if (SOLO[p]) return [{ cy: SOLO[p], tone: toned.some(Boolean), tv: '' }];
    let er = false; // эризация: wánr, yìdiǎnr
    if (p.length > 2 && p.endsWith('r') && !split(p) && split(p.slice(0, -1))) { er = true; p = p.slice(0, -1); }
    const ss = split(p); if (!ss) return [{ cy: raw, tone: false, tv: '' }];
    let k = 0;
    const out = ss.map(s => { const t = toned.slice(k, k + s.length); const j = t.indexOf(true); k += s.length; return { cy: SYL[s], tone: j >= 0, tv: j >= 0 ? s[j] : '' }; });
    if (er) out[out.length - 1].cy += 'р';
    return out;
  }
  function upVowel(x) { // заглавная — гласная, на которой в пиньине знак тона
    const vs = [...x.cy].map((c, i) => [c, i]).filter(([c]) => CV.test(c)); if (!vs.length) return x.cy;
    const hit = vs.find(([c]) => (CAND[x.tv] || '').includes(c)) || vs[vs.length - 1];
    return x.cy.slice(0, hit[1]) + hit[0].toUpperCase() + x.cy.slice(hit[1] + 1);
  }
  // слово: ударный — последний слог с тоном (zhīdào → чжидАо), слог с лёгким тоном безударный (xièxie → сЕсе, péngyou → пЭнъю)
  function chunk(ch) {
    const ss = ch.split(/['’]/).flatMap(syls); if (!ss.length) return '';
    let st = -1; ss.forEach((x, i) => { if (x.tone) st = i; }); if (st < 0) st = 0;
    return glue(ss.map((x, i) => i === st ? upVowel(x) : x.cy));
  }
  const SEP = /^[\s,，.。!?！？…·\-—/:：;；“”"«»()（）]*$/;
  // «xuéxiào» → «сюэсЯо»; пробелы и знаки сохраняются, апостроф — граница слога
  const word = py => String(py).split(/([\s,，.。!?！？…·\-—/:：;；“”"«»()（）]+)/).map(ch => SEP.test(ch) ? ch : chunk(ch)).join('');
  return { word, split, SYL };
})();
const ruZh = w => { const e = typeof DICT !== 'undefined' && DICT[w]; return e && e[0] ? PALL.word(e[0]) : ''; };
const ruPyHtml = p => p ? `<span class="ru-tr">[${esc(PALL.word(p))}]</span>` : '';
const ruZhHtml = w => { const e = typeof DICT !== 'undefined' && DICT[w]; return e && e[0] ? ruPyHtml(e[0]) : ''; };
