/* =====================================================================
   ZHI 中 — транскрипция русскими буквами по системе Палладия:
   nǐ hǎo → ни хао, xuéxiào → сюэсяо. Ударения в китайском нет —
   вместо него тон, его показывает пиньинь.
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
  const glue = a => a.reduce((acc, x) => acc + (/н$/.test(acc) && /^[аоэуияеёю]/.test(x) ? 'ъ' : '') + x, '');
  function part(raw) {
    let p = plain(raw); if (!p) return ''; if (SOLO[p]) return SOLO[p];
    let er = false; // эризация: wánr, yìdiǎnr
    if (p.length > 2 && p.endsWith('r') && !split(p) && split(p.slice(0, -1))) { er = true; p = p.slice(0, -1); }
    const ss = split(p);
    return ss ? glue(ss.map(s => SYL[s])) + (er ? 'р' : '') : raw;
  }
  const SEP = /^[\s,，.。!?！？…·\-—/]*$/;
  // «xuéxiào» → «сюэсяо»; пробелы и знаки сохраняются, апостроф — граница слога
  const word = py => String(py).split(/([\s,，.。!?！？…·\-—/]+)/).map(ch => SEP.test(ch) ? ch : glue(ch.split(/['’]/).map(part))).join('');
  return { word, split, SYL };
})();
const ruZh = w => { const e = typeof DICT !== 'undefined' && DICT[w]; return e && e[0] ? PALL.word(e[0]) : ''; };
const ruPyHtml = p => p ? `<span class="ru-tr">[${esc(PALL.word(p))}]</span>` : '';
const ruZhHtml = w => { const e = typeof DICT !== 'undefined' && DICT[w]; return e && e[0] ? ruPyHtml(e[0]) : ''; };
