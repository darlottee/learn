/* =====================================================================
   KLAR — транскрипция русскими буквами, ударная гласная заглавная: Gelassenheit → гэлАсэнхайт.
   Основа — произношение из Викисловаря (IPA, CC BY-SA 4.0), переведённое в кириллицу (js/data/tr_de.js).
   Слова без данных (и свои слова) — по правилам чтения ниже.
   ===================================================================== */
const DE_RU = (function () {
  const INSEP = ['miss', 'emp', 'ent', 'ver', 'zer', 'be', 'ge', 'er'];
  const SUFFIX = [['ierung', 'ie'], ['ieren', 'ie'], ['ismus', 'is'], ['ität', 'ä'], ['ation', 'io'], ['tion', 'io'], ['sion', 'io'], ['erei', 'ei'], ['tät', 'ä'], ['eur', 'eu'], ['euse', 'eu'],
    ['enz', 'e'], ['anz', 'a'], ['ist', 'i', 6], ['ant', 'a', 6], ['ent', 'e', 6], ['ell', 'e', 5], ['age', 'a', 5], ['ur', 'u', 5], ['gie', 'ie'], ['phie', 'ie'], ['ös', 'ö']];
  const V = 'aeiouäöüy';
  function rule(word) {
    const s = word.toLowerCase(); const u = []; let i = 0; // u: [кириллица, гласная?, позиция в слове]
    const vowel = c => !!c && V.includes(c);
    const PRE = ['zurück', 'unter', 'über', 'nach', 'ver', 'zer', 'ent', 'auf', 'aus', 'ein', 'mit', 'vor', 'ab', 'an', 'be', 'ge', 'er', 'zu', 'um'];
    const stemStart = k => k === 0 || PRE.some(p => p.length === k && s.startsWith(p));
    while (i < s.length) {
      const r = s.slice(i), prev = s[i - 1] || '', next = k => s[i + k] || '';
      const push = (c, v, n) => { u.push([c, v, i]); i += n; };
      if (!/[a-zäöüß]/.test(s[i])) { push(s[i] === '-' ? '-' : '', false, 1); continue; }
      if (r.startsWith('tsch')) { push('ч', false, 4); continue; }
      if (r.startsWith('sch')) { push('ш', false, 3); continue; }
      if (r.startsWith('chs')) { push('кс', false, 3); continue; }
      if (r.startsWith('ch')) { push(/[aou]/.test(prev) && !(s[i - 2] === 'e' && prev === 'u') ? 'х' : 'хь', false, 2); continue; }
      if (stemStart(i) && (r.startsWith('sp') || r.startsWith('st'))) { push(r[1] === 'p' ? 'шп' : 'шт', false, 2); continue; }
      if (r.startsWith('ig') && i + 2 === s.length && i > 0) { push('и', true, 1); push('хь', false, 1); continue; }
      const dv = [['ei', 'ай'], ['ai', 'ай'], ['ey', 'ай'], ['ay', 'ай'], ['eu', 'ой'], ['äu', 'ой'], ['au', 'ау'], ['ie', 'и'], ['ee', 'э'], ['eh', 'э'], ['aa', 'а'], ['ah', 'а'], ['oo', 'о'], ['oh', 'о'], ['uh', 'у'], ['ih', 'и'], ['äh', 'э'], ['öh', 'ё'], ['üh', 'ю']].find(([g]) => r.startsWith(g) && !(g[1] === 'h' && vowel(next(2))));
      if (dv) { push(dv[1], true, 2); continue; }
      if (s[i] === 'j' && vowel(next(1))) { const m = { a: 'я', e: 'е', o: 'ё', u: 'ю', ä: 'е', ö: 'ё', ü: 'ю', i: 'и', y: 'ю' }[next(1)]; push(m, true, 2); continue; }
      const two = [['ck', 'к'], ['ph', 'ф'], ['th', 'т'], ['qu', 'кв'], ['tz', 'ц'], ['dt', 'т'], ['ss', 'с'], ['nk', 'нк'], ['ng', 'нг']].find(([g]) => r.startsWith(g));
      if (two) { push(two[1], false, 2); continue; }
      const c = s[i];
      if (vowel(c)) { push({ a: 'а', e: 'э', i: 'и', o: 'о', u: 'у', ä: 'э', ö: 'ё', ü: 'ю', y: 'ю' }[c], true, 1); continue; }
      const endish = !next(1) || (!vowel(next(1)) && !/[lrn]/.test(next(1)));
      if (c === 'h' && i > 0 && vowel(prev) && vowel(next(1))) { push('', false, 1); continue; } // stehen: h между гласными не читается
      const m = { b: endish ? 'п' : 'б', d: endish ? 'т' : 'д', g: endish ? 'к' : 'г', c: /[eiy]/.test(next(1)) ? 'ц' : 'к', f: 'ф', h: 'х', k: 'к', l: 'л', m: 'м', n: 'н', p: 'п', r: 'р',
        s: vowel(next(1)) && (i === 0 || vowel(prev) || /[lrnm]/.test(prev)) ? 'з' : 'с', ß: 'с', t: 'т', v: 'ф', w: 'в', x: 'кс', z: 'ц' }[c];
      push(m || '', false, 1);
    }
    // ударение
    const vi = u.map((x, k) => x[1] ? k : -1).filter(k => k >= 0); if (!vi.length) return u.map(x => x[0]).join('');
    let st = vi[0];
    const pre = INSEP.find(p => s.startsWith(p) && s.length > p.length + 2 && vi.some(k => u[k][2] >= p.length));
    if (pre) st = vi.find(k => u[k][2] >= pre.length);
    for (const [suf, at, min] of SUFFIX) if (s.endsWith(suf) && s.length >= (min || suf.length + 2)) { const pos = s.length - suf.length + suf.indexOf(at); const k = vi.find(j => u[j][2] === pos); if (k != null) { st = k; break; } }
    return u.map((x, k) => k === st ? x[0][0].toUpperCase() + x[0].slice(1) : x[0]).join('');
  }
  const ART = { der: 'дэр', die: 'ди', das: 'дас' };
  function of(l) {
    const e = DICT[l]; const t = (typeof TR_DE !== 'undefined' && TR_DE[l]) || l.split(/(\s+)/).map(p => /\s/.test(p) ? p : (typeof TR_DE !== 'undefined' && TR_DE[p]) || (p === 'sich' ? 'зихь' : rule(p))).join('');
    const a = e && (e[1] === 'die (Pl.)' ? 'die' : /^(der|die|das)$/.test(e[1]) ? e[1] : '');
    return (a ? ART[a] + ' ' : '') + t;
  }
  return { rule, of };
})();
const ruTr = l => DE_RU.of(l);
const ruTrHtml = l => `<span class="ru-tr">[${esc(ruTr(l))}]</span>`;
