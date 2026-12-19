#!/usr/bin/env node
/* Проверка уровня текстов ZHI по словарю HSK 3.0 (js/hsk.js).
   Для каждого урока: доля слов выше уровня урока и сами эти слова.
   Запуск: node tools/zh_level.js [--all] */
global.window = {}; const fs = require('fs'); const path = require('path');
const R = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/^const /gm, 'var ');
eval(R('js/data.js')); eval(R('js/content.js')); eval(R('js/hsk.js'));
const LV = {}; Object.keys(HSK).forEach(l => HSK[l].forEach(w => { if (!LV[w]) LV[w] = +l; }));
const HAN = /[\u4e00-\u9fff]/;
// уровень токена: само слово, иначе — максимум по частям (числа, 上个月 и т. п.), иначе по иероглифам
function level(t) {
  if (LV[t]) return LV[t];
  for (let i = t.length - 1; i > 0; i--) { const a = t.slice(0, i), b = t.slice(i); if ((LV[a] || /^[一二三四五六七八九十百千万两]+$/.test(a)) && (LV[b] || /^[一二三四五六七八九十百千万两个]+$/.test(b))) return Math.max(LV[a] || 1, LV[b] || 1); }
  if (/^[一二三四五六七八九十百千万零两]+$/.test(t)) return 1;
  return 0; // нет в HSK (имя собственное, термин)
}
const all = process.argv.includes('--all'); let bad = 0;
for (const lv of LEVELS) for (const id of lv.lessons) {
  const L = LESSONS[id]; const toks = L.text.flatMap(x => x.t.split(' ')).filter(t => HAN.test(t));
  const above = {}, unk = {};
  toks.forEach(t => { const l = level(t); if (l > L.level) above[t] = l; else if (!l) unk[t] = 1; });
  const n = Object.keys(above).length, share = toks.filter(t => above[t]).length / toks.length;
  const chars = toks.join('').length;
  if (all || share > 0.05) { bad++; console.log(`${id} (HSK${L.level}) ${chars} иерогл., выше уровня ${(share * 100).toFixed(1)}%: ${Object.entries(above).map(([w, l]) => w + l).join(' ')}${Object.keys(unk).length ? ' | нет в HSK: ' + Object.keys(unk).join(' ') : ''}`); }
}
console.log(bad ? `уроков с превышением: ${bad}` : 'OK');
