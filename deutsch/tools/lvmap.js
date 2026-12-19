/* KLAR — уровень каждой леммы: файл словаря (dict.js = A1 … dict_c1 = C1), тема урока (WS) или первое появление в тексте урока.
   node deutsch/tools/lvmap.js > out.json */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..', 'js');
const files = [...fs.readFileSync(path.join(root, '..', 'index.html'), 'utf8').matchAll(/src="js\/(data\/[^"]+)"/g)].map(m => m[1]);
const ctx = {}; vm.createContext(ctx);
const IDS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const FILE_LV = { 'data/dict.js': 1 };
const fileLv = f => { if (FILE_LV[f]) return FILE_LV[f]; const m = f.match(/_(a|b|c)([12])?\.js$/); if (!m) return 0; return m[2] ? { a: 0, b: 2, c: 4 }[m[1]] + +m[2] : 1; };
const LV = {};
vm.runInContext('var __WS_HOOK = null;', ctx);
for (const f of files) {
  let src = fs.readFileSync(path.join(root, f), 'utf8').replace(/^const (\w+)\s*=/mg, 'var $1 =');
  const before = new Set(vm.runInContext('typeof DICT!=="undefined"?Object.keys(DICT):[]', ctx));
  if (/vocab_/.test(f)) src = src.replace(/\bWS\('([a-c][0-2]-\d+)'/g, "__wsLv='$1';WS('$1'");
  vm.runInContext('var __wsLv=null;' + src, ctx);
  const after = vm.runInContext('typeof DICT!=="undefined"?Object.keys(DICT):[]', ctx);
  const fl = fileLv(f); if (fl) after.forEach(k => { if (!before.has(k) && !(k in LV)) LV[k] = fl; });
}
const LEVELS = vm.runInContext('LEVELS', ctx), WORDS = vm.runInContext('typeof WORDS!=="undefined"?WORDS:{}', ctx);
const lvOf = id => LEVELS.findIndex(l => l.lessons.includes(id));
Object.entries(WORDS).forEach(([id, ws]) => { const n = lvOf(id); if (n < 0) return; ws.forEach(w => { if (!(w in LV) || n < LV[w]) LV[w] = n; }); });
process.stdout.write(JSON.stringify(LV));
