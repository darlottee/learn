/* KLAR — транскрипция каждого слова словаря русскими буквами с заглавной ударной гласной.
   Источник произношения: английский и немецкий Викисловарь (IPA), выгрузки kaikki.org (CC BY-SA 4.0):
     curl -s https://kaikki.org/dictionary/German/kaikki.org-dictionary-German.jsonl | python3 -c "<слово → первая IPA>" > ipa.json
     curl -s https://kaikki.org/dewiktionary/Deutsch/kaikki.org-dictionary-Deutsch.jsonl | python3 -c "<то же>" > ipa_de.json
   node deutsch/tools/build_tr.js ipa.json ipa_de.json  →  deutsch/js/data/tr_de.js  (первый файл главнее)
   Слово без IPA: сложное слово собирается из частей с IPA (ударение — на первой части), иначе — правила чтения (js/translit.js). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..', 'js');
const IPA = Object.assign({}, ...process.argv.slice(2).reverse().map(f => Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(f, 'utf8'))).filter(([, v]) => /[a-zæ-ʒ]/.test(v)))));
const files = [...fs.readFileSync(path.join(root, '..', 'index.html'), 'utf8').matchAll(/src="js\/(data\/[^"]+)"/g)].map(m => m[1]).filter(f => !/tr_de/.test(f));
const ctx = { esc: s => s }; vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8').replace(/^const (\w+)\s*=/mg, 'var $1 ='), ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'translit.js'), 'utf8').replace(/^const (\w+)\s*=/mg, 'var $1 ='), ctx);
const DICT = vm.runInContext('DICT', ctx), rule = vm.runInContext('DE_RU.rule', ctx);

/* IPA → кириллица */
const NS = '\u032F'; // неслоговой
function ipaRu(ipa) {
  let s = ipa.split(/[,~]| or /)[0].replace(/[\/\[\]()ʔ.‿ˌ]/g, '').replace(/\u0361/g, '').replace(/ː|ˑ/g, '').trim();
  s = s.normalize('NFD').replace(/([mŋɱ])[\u0329\u030D]/g, 'ən').replace(/([nl])[\u0329\u030D]/g, 'ə$1').replace(/\u0303/g, 'N').replace(/[\u0325\u0329\u030D\u031E\u031D\u0320\u031F\u0324\u0330\u0339\u031C]/g, '').normalize('NFC');
  const out = []; let stress = false, stressedDone = false; let i = 0; const V = 'aɑäeɛəiɪoɔuʊyʏøœɐ';
  const vowelAt = k => !!s[k] && V.includes(s[k]);
  const add = (c, v, schwa) => { if (v && stress) { c = c[0].toUpperCase() + c.slice(1); stress = false; stressedDone = true; } out.push([c, v, schwa]); };
  while (i < s.length) {
    const c = s[i], n = s[i + 1] || '', r = s.slice(i);
    if (c === 'ˈ') { const nv = [...s.slice(i + 1)].find(x => V.includes(x)); if (!stressedDone && !(nv === 'ə' && s.indexOf('ˈ', i + 1) > 0)) stress = true; i++; continue; } // ˈbəˈfyː: ударение не на шва
    if (c === ' ') { add(' ', false); i++; continue; }
    const di = [['aɪ', 'ай'], ['ai', 'ай'], ['aʊ', 'ау'], ['au', 'ау'], ['ɔʏ', 'ой'], ['ɔɪ', 'ой'], ['oɪ', 'ой'], ['ɔy', 'ой']].find(([g]) => r.startsWith(g));
    if (di) { add(di[1], true); i += di[0].length; if (s[i] === NS) i++; continue; }
    if ((c === 'i' || c === 'ɪ') && n === NS && vowelAt(i + 2) && out.length && !out[out.length - 1][1]) { add('и', false); i += 2; continue; } // Station: -ци-он
    if (vowelAt(i) && n === NS) { add({ i: 'й', ɪ: 'й', y: 'й', ʏ: 'й', u: 'у', ʊ: 'у', ɐ: 'р', o: 'о' }[c] || '', c === 'u' || c === 'ʊ' || c === 'o'); i += 2; continue; }
    if (c === 'j' && vowelAt(i + 1)) { const m = { a: 'я', ɑ: 'я', e: 'е', ɛ: 'е', ə: 'е', o: 'ё', ɔ: 'ё', u: 'ю', ʊ: 'ю', i: 'и', ɪ: 'и', y: 'ю', ʏ: 'ю' }[n]; if (m) { add(m, true); i += 2; continue; } }
    if (r.startsWith('ər') && !vowelAt(i + 2)) { add('эр', true, true); i += 2; continue; }
    if (c === 'ɐ') { add(/[ʁrʀ]/.test(n) ? 'э' : 'эр', true, true); i++; continue; }
    const cc = [['tʃ', 'ч'], ['ts', 'ц'], ['dʒ', 'дж'], ['pf', 'пф'], ['ŋk', 'нк'], ['ŋ', 'нг'], ['ç', 'хь']].find(([g]) => r.startsWith(g));
    if (cc) { add(cc[1], false); i += cc[0].length; continue; }
    if (vowelAt(i)) { add({ a: 'а', ɑ: 'а', ä: 'а', e: 'э', ɛ: 'э', ə: 'э', i: 'и', ɪ: 'и', o: 'о', ɔ: 'о', u: 'у', ʊ: 'у', y: 'ю', ʏ: 'ю', ø: 'ё', œ: 'ё' }[c], true, c === 'ə'); i++; continue; }
    if (c === 'N') { add('н', false); i++; continue; }
    const m = { p: 'п', b: 'б', t: 'т', d: 'д', k: 'к', ɡ: 'г', g: 'г', f: 'ф', v: 'в', w: 'в', s: 'с', z: 'з', ʃ: 'ш', ʒ: 'ж', x: 'х', χ: 'х', h: 'х', m: 'м', n: 'н', l: 'л', r: 'р', ʁ: 'р', ʀ: 'р', ɾ: 'р', j: 'й', c: 'к', ɲ: 'нь' }[c];
    if (m) add(m, false);
    i++;
  }
  if (!stressedDone) { const k = out.findIndex(x => x[1] && !x[2]) ; const j = k >= 0 ? k : out.findIndex(x => x[1]); if (j >= 0) out[j][0] = out[j][0].replace(/[аэиоуюёяе]/, ch => ch.toUpperCase()); } // одно ударение всегда видно, не на шва
  const res = out.map(x => x[0]).join('').replace(/\s+/g, ' ').trim();
  return res;
}
const ipaOf = w => IPA[w] || IPA[w.toLowerCase()] || IPA[w[0].toUpperCase() + w.slice(1)];
const lower = t => t.toLowerCase();
/* сложное слово из частей: Arbeitgeberbescheinigung = Arbeitgeber + Bescheinigung */
function compound(w) {
  const s = w.toLowerCase(); const best = new Array(s.length + 1).fill(null); best[0] = [];
  for (let a = 0; a < s.length; a++) {
    if (!best[a]) continue;
    for (let b = s.length; b >= a + 3; b--) {
      let part = s.slice(a, b), link = '';
      let ip = ipaOf(part) || ipaOf(part[0].toUpperCase() + part.slice(1));
      if (!ip && a > 0) for (const L of ['s', 'es', 'n', 'en', 'e']) if (part.startsWith(L) && part.length - L.length >= 3) { const p2 = part.slice(L.length); const i2 = ipaOf(p2) || ipaOf(p2[0].toUpperCase() + p2.slice(1)); if (i2) { ip = i2; link = L; break; } }
      if (!ip) continue;
      const cand = [...best[a], [link, ip]];
      if (!best[b] || cand.length < best[b].length) best[b] = cand;
    }
  }
  const p = best[s.length]; if (!p || p.length < 2) return null;
  return p.map(([link, ip], k) => (link ? lower(rule(link)) : '') + (k ? lower(ipaRu(ip)) : ipaRu(ip))).join('');
}
const FIX = { 'ß': 'эсцЭт', Dr: 'дОктор', Trust: 'трАст' };
const ABC = { A: 'а', B: 'бэ', C: 'цэ', D: 'дэ', E: 'э', F: 'эф', G: 'гэ', H: 'ха', I: 'и', J: 'йот', K: 'ка', L: 'эль', M: 'эм', N: 'эн', O: 'о', P: 'пэ', Q: 'ку', R: 'эр', S: 'эс', T: 'тэ', U: 'у', V: 'фау', W: 'вэ', X: 'икс', Y: 'юпсилон', Z: 'цэт', Ä: 'э', Ö: 'ё', Ü: 'ю' };
const spell = w => { const a = [...w].map(c => ABC[c] || c); const k = a.length - 1; a[k] = a[k].replace(/[аэиоуюёяе]/, ch => ch.toUpperCase()); return a.join('-'); };
const TR = {}; let fromIpa = 0, fromComp = 0, fromRule = 0;
for (const l of Object.keys(DICT)) {
  const parts = l.split(/\s+/); const outp = [];
  for (const p of parts) {
    if (p === 'sich') { outp.push(parts.length > 1 ? 'зихь' : 'зИхь'); continue; }
    if (FIX[p]) { outp.push(FIX[p]); continue; }
    if (/^[A-ZÄÖÜ]{2,4}$/.test(p)) { outp.push(spell(p)); continue; } // сокращение читается по буквам: DSH → дэ-эс-хА
    const ip = ipaOf(p.replace(/[^A-Za-zÄÖÜäöüß-]/g, ''));
    if (ip) { outp.push(ipaRu(ip)); fromIpa++; continue; }
    const c = /^[A-Za-zÄÖÜäöüß]{7,}$/.test(p) && compound(p); if (c) { outp.push(c); fromComp++; continue; }
    outp.push(rule(p)); fromRule++;
  }
  TR[l] = outp.join(' ');
}
fs.writeFileSync(path.join(root, 'data', 'tr_de.js'), `/* транскрипция слов русскими буквами, ударная гласная — заглавная. Произношение: Викисловарь (IPA, CC BY-SA 4.0) через kaikki.org; остальное — правила чтения. Сборка: tools/build_tr.js */\nconst TR_DE = ${JSON.stringify(TR)};\n`);
console.error(`слов ${Object.keys(TR).length}: по IPA ${fromIpa}, из частей ${fromComp}, по правилам ${fromRule}`);
