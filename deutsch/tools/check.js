/* KLAR — проверка содержания: словарь, программа, грамматика.
   node deutsch/tools/check.js [--unknown] */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..', 'js');
const files = [...fs.readFileSync(path.join(root, '..', 'index.html'), 'utf8').matchAll(/src="js\/(data\/[^"]+)"/g)].map(m => m[1]);
const ctx = {}; vm.createContext(ctx);
let src = files.filter(f => fs.existsSync(path.join(root, f))).map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
src += '\n;this.LEVELS=LEVELS;this.GRAMMAR=GRAMMAR;this.LESSONS=LESSONS;this.DICT=typeof DICT!=="undefined"?DICT:{};this.FUNC=typeof FUNC!=="undefined"?FUNC:new Set();this.READER=typeof READER!=="undefined"?READER:[];';
vm.runInContext(src, ctx);
const { LEVELS, GRAMMAR, LESSONS, DICT, FUNC, READER } = ctx;
const FORMS = {}; Object.entries(DICT).forEach(([l, e]) => [l, ...(e[3] || '').split(/\s+/).filter(Boolean)].forEach(f => (FORMS[f.toLowerCase()] = FORMS[f.toLowerCase()] || []).push(l)));
const WORD_RE = /([A-Za-zÄÖÜäöüßéÉ]+(?:-[A-Za-zÄÖÜäöüßéÉ]+)*|\d+(?:[.,:]\d+)*)/g;
const words = s => (String(s).match(WORD_RE) || []).filter(w => !/^\d/.test(w));
const errs = []; const unknown = {};
const scan = (s, where) => words(s).forEach(w => { if (!FORMS[w.toLowerCase()]) (unknown[w] = unknown[w] || new Set()).add(where); });
const braces = s => (String(s || '').match(/\{([^}]+)\}/g) || []).map(x => x.slice(1, -1)).filter(b => !/^-|-$/.test(b));
// уроки
const planIds = new Set(LEVELS.flatMap(l => l.plan.map(p => p[0])));
LEVELS.forEach(l => l.lessons.forEach(id => { if (!LESSONS[id]) errs.push(`${l.id}: урок ${id} указан, но не написан`); if (!l.plan.find(p => p[0] === id)) errs.push(`${id} нет в программе ${l.id}`); }));
Object.entries(LESSONS).forEach(([id, L]) => {
  if (!planIds.has(id)) errs.push(`урок ${id} не входит в программу`);
  if (!LEVELS.some(l => l.lessons.includes(id))) errs.push(`урок ${id} не подключён к уровню`);
  L.grammar.forEach(g => { if (!GRAMMAR.find(x => x.id === g)) errs.push(`${id}: нет грамматики ${g}`); });
  [...(L.gap || []), ...(L.tr || [])].forEach(q => { if (q.g && !GRAMMAR.find(x => x.id === q.g)) errs.push(`${id}: задание ссылается на неизвестную тему ${q.g}`); });
  const lvIdx = l => LEVELS.findIndex(x => x.id === l); const myLv = (LEVELS.find(l => l.lessons.includes(id)) || {}).id;
  L.grammar.forEach(g => { const G = GRAMMAR.find(x => x.id === g); if (G && lvIdx(G.level) > lvIdx(myLv)) errs.push(`${id}: грамматика ${g} (${G.level}) выше уровня урока ${myLv}`);
    if (!(L.gap || []).some(q => q.g === g) && !(L.tr || []).some(q => q.g === g)) errs.push(`${id}: тема ${g} не отрабатывается в заданиях`); });
  if ((L.gap || []).length < 4) errs.push(`${id}: мало грамматических заданий`); if ((L.read || []).length < 3) errs.push(`${id}: мало вопросов к тексту`);
  if (L.text.length < 8) errs.push(`${id}: короткий текст`);
  ['read', 'gap', 'tr'].forEach(k => { if (!(L[k] || []).length) errs.push(`${id}: нет заданий ${k}`); });
  [...(L.read || []), ...(L.gap || [])].forEach(q => { if (!q.why) errs.push(`${id}: задание без «почему так»: ${q.q}`); if (q.a >= q.o.length) errs.push(`${id}: неверный индекс ответа ${q.q}`); });
  (L.tr || []).forEach(q => { if (!q.why) errs.push(`${id}: перевод без «почему так»: ${q.ru}`); q.de.split('|').forEach(d => scan(d, id)); });
  L.text.forEach(l => { if (!l.ru) errs.push(`${id}: фраза без перевода: ${l.t}`); scan(l.t, id); });
  (L.gap || []).forEach(q => { scan(q.q.replace(/[«»][^«»]*[«»]|[А-Яа-яЁё][^]*$/, ''), id); });
});
// грамматика
const ids = new Set();
GRAMMAR.forEach(G => {
  if (ids.has(G.id)) errs.push(`дубль грамматики ${G.id}`); ids.add(G.id);
  if (!LEVELS.find(l => l.id === G.level)) errs.push(`${G.id}: неизвестный уровень`);
  const lv = LEVELS.find(l => l.id === G.level);
  if (!G.in || !lv.plan.find(p => p[0] === G.in)) errs.push(`${G.id}: не привязана к уроку программы ${G.level} (in=${G.in})`);
  ['what', 'why', 'struct', 'ex'].forEach(k => { if (!G[k]) errs.push(`${G.id}: нет поля ${k}`); });
  if (!(G.drill || []).length) errs.push(`${G.id}: нет тренировки`);
  (G.drill || []).forEach(d => { if (!d.why) errs.push(`${G.id}: тренировка без объяснения`); if (d.a >= d.o.length) errs.push(`${G.id}: неверный индекс`); });
  if (['A0', 'A1'].includes(G.level)) { G.ex.forEach(x => scan(x[0], 'g:' + G.id)); (G.table || []).forEach(r => r.forEach(c => braces(c).forEach(b => scan(b, 'g:' + G.id)))); braces(G.what).concat(braces(G.why)).forEach(b => scan(b, 'g:' + G.id)); }
  // урок, в котором тема проходится, должен её использовать (если урок написан)
  if (LESSONS[G.in] && !LESSONS[G.in].grammar.includes(G.id)) errs.push(`${G.id}: урок ${G.in} написан, но тему не включает`);
});
// программа: каждая тема и каждый урок плана
LEVELS.forEach(l => {
  (l.syl || []).forEach(([t, id]) => { if (!l.plan.find(p => p[0] === id)) errs.push(`${l.id}: тема «${t}» ссылается на ${id}, которого нет в программе`); });
  l.plan.forEach(p => { if (!(l.syl || []).some(s => s[1] === p[0]) && !GRAMMAR.some(g => g.in === p[0])) errs.push(`${l.id}: урок программы ${p[0]} не покрывает ни одной темы`); });
});
READER.filter(r => ['A0', 'A1'].includes(r.level)).forEach(r => r.text.forEach(l => scan(l.t, 'r:' + r.id)));
READER.forEach(r => { if (!LEVELS.find(l => l.id === r.level)) errs.push(`текст ${r.id}: неизвестный уровень`); r.text.forEach(l => { if (!l.ru) errs.push(`текст ${r.id}: нет перевода`); }); (r.q || []).forEach(q => { if (!q.why) errs.push(`текст ${r.id}: вопрос без объяснения`); }); });
const unk = Object.keys(unknown).sort((a, b) => a.localeCompare(b));
const report = { уровни: LEVELS.map(l => `${l.id}: уроков ${l.lessons.length}/${l.plan.length}, тем ${(l.syl || []).length}, грамматики ${GRAMMAR.filter(g => g.level === l.id).length}`), грамматика: GRAMMAR.length, слов: Object.keys(DICT).length, неизвестных_слов: unk.length, ошибок: errs.length };
console.log(JSON.stringify(report, null, 1));
errs.forEach(e => console.log('✗ ' + e));
if (process.argv.includes('--unknown')) console.log(unk.map(w => `${w} [${[...unknown[w]].slice(0, 3).join(',')}]`).join('\n'));
if (process.argv.includes('--words')) { const by = {}; unk.forEach(w => [...unknown[w]].forEach(src => (by[src] = by[src] || new Set()).add(w.toLowerCase()))); Object.entries(by).forEach(([k, v]) => console.log(k + ': ' + [...v].join(' '))); }
process.exitCode = errs.length || unk.length ? 1 : 0;
