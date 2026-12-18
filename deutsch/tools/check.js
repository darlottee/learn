/* KLAR — проверка содержания: словарь, программа, грамматика.
   node deutsch/tools/check.js [--unknown] */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..', 'js');
const files = [...fs.readFileSync(path.join(root, '..', 'index.html'), 'utf8').matchAll(/src="js\/(data\/[^"]+)"/g)].map(m => m[1]);
const ctx = {}; vm.createContext(ctx);
let src = files.filter(f => fs.existsSync(path.join(root, f))).map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
src += '\n;this.LEVELS=LEVELS;this.GRAMMAR=GRAMMAR;this.LESSONS=LESSONS;this.DICT=typeof DICT!=="undefined"?DICT:{};this.FUNC=typeof FUNC!=="undefined"?FUNC:new Set();this.stdStatus=typeof stdStatus!=="undefined"?stdStatus:null;this.STD=typeof STD!=="undefined"?STD:{};this.STD_CAT=typeof STD_CAT!=="undefined"?STD_CAT:{};this.WORDS=typeof WORDS!=="undefined"?WORDS:{};this.READER=typeof READER!=="undefined"?READER:[];this.VARIANTS=typeof VARIANTS!=="undefined"?VARIANTS:null;';
vm.runInContext(src, ctx);
const { LEVELS, GRAMMAR, LESSONS, DICT, FUNC, READER } = ctx;
const FORMS = {}; Object.entries(DICT).forEach(([l, e]) => [l, ...(e[3] || '').split(/\s+/).filter(Boolean)].forEach(f => (FORMS[f.toLowerCase()] = FORMS[f.toLowerCase()] || []).push(l)));
const WORD_RE = /([A-Za-zÄÖÜäöüßéÉ]+(?:-[A-Za-zÄÖÜäöüßéÉ]+)*|\d+(?:[.,:]\d+)*)/g;
const words = s => (String(s).match(WORD_RE) || []).filter(w => !/^\d/.test(w));
const lvOf = id => LEVELS.findIndex(l => l.lessons.includes(id) || l.plan.some(p => p[0] === id));
const errs = []; const unknown = {};
const scan = (s, where) => words(s).forEach(w => { if (!FORMS[w.toLowerCase()]) (unknown[w] = unknown[w] || new Set()).add(where); });
const braces = s => (String(s || '').match(/\{([^}]+)\}/g) || []).map(x => x.slice(1, -1)).filter(b => !/^-|-$/.test(b));
// уроки
const planIds = new Set(LEVELS.flatMap(l => l.plan.map(p => p[0])));
LEVELS.forEach(l => l.lessons.forEach(id => { if (!LESSONS[id]) errs.push(`${l.id}: урок ${id} указан, но не написан`); if (!l.plan.find(p => p[0] === id)) errs.push(`${id} нет в программе ${l.id}`); }));
Object.entries(LESSONS).forEach(([id, L]) => {
  if (!planIds.has(id)) errs.push(`урок ${id} не входит в программу`);
  if (!LEVELS.some(l => l.lessons.includes(id))) errs.push(`урок ${id} не подключён к уровню`);
  L.grammar.forEach(g => { const G = GRAMMAR.find(x => x.id === g); if (!G) errs.push(`${id}: нет грамматики ${g}`); else if (G.in && LESSONS[G.in] && lvOf(G.in) > lvOf(id)) errs.push(`${id}: тема ${g} используется раньше, чем вводится (${G.in})`); });
  if (L.grammar.length && L.grammar.every(g => { const G = GRAMMAR.find(x => x.id === g); return G && G.in !== id; })) errs.push(`${id}: в уроке нет новой грамматики — только повторение`);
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
  (L.rm || []).forEach(r => { if (!r.ru) errs.push(`${id}: Redemittel без перевода: ${r.de}`); scan(r.de, id); });
  (L.tasks || []).forEach((t, n) => { const w = `${id}.task${n}`; if (!['lesen', 'hoeren', 'schreiben', 'sprechen'].includes(t.k)) errs.push(`${w}: неизвестный тип`);
    if (!t.title || !t.task) errs.push(`${w}: нет названия или формулировки`);
    (t.text || []).forEach(l => { if (!l.ru) errs.push(`${w}: фраза без перевода`); scan(l.t, w); }); (t.model || []).forEach(l => { if (!l.ru) errs.push(`${w}: образец без перевода`); scan(l.t, w); });
    if ((t.k === 'lesen' || t.k === 'hoeren') && !(t.q || []).length) errs.push(`${w}: нет вопросов`); (t.q || []).forEach(q => { if (!q.why) errs.push(`${w}: вопрос без «почему так»`); if (q.a >= q.o.length) errs.push(`${w}: неверный ответ`); });
    if (t.k !== 'lesen' && t.k !== 'hoeren' && !(t.model || []).length) errs.push(`${w}: нет образца`); (t.cards || []).forEach(c => scan(c, w)); });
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
// примеры в тематических словарях уроков
Object.entries(ctx.WORDS || {}).forEach(([id, ws]) => { if (!LESSONS[id]) errs.push(`словарь для несуществующего урока ${id}`); ws.forEach(w => { const e = DICT[w]; if (e && e[4]) { scan(e[4], 'ws:' + id); if (!e[5]) errs.push(`${w}: пример без перевода`); } else errs.push(`${id}: слово ${w} без примера`); }); });
// «Как сказать иначе»: у каждой группы — «почему так», варианты с переводом и примером, упражнение с верным ответом и объяснением ошибок
if (ctx.VARIANTS) Object.values(ctx.VARIANTS.groups).forEach(g => { const w = 'var:' + g.id;
  if (!g.why) errs.push(`${w}: нет «почему так»`); if (g.items.length < 6) errs.push(`${w}: мало вариантов`); if (!g.keys.length) errs.push(`${w}: нет ключевых слов`);
  g.keys.forEach(k => { if (!DICT[k]) errs.push(`${w}: ключ ${k} не в словаре`); });
  g.items.forEach(it => { if (!it.ru || !it.ex || !it.exru || !it.note) errs.push(`${w}: неполный вариант ${it.de}`); if (!['р', 'у', 'н', 'п', 'ф'].includes(it.st)) errs.push(`${w}: стиль ${it.st}`);
    if (!LEVELS.find(l => l.id === it.lv)) errs.push(`${w}: уровень ${it.lv}`); scan(it.de.replace(/\+ ?(Dat|Akk|Gen)\.?/g, ''), w); scan(it.ex, w); });
  if (!g.drill) errs.push(`${w}: нет упражнения`); else { const slots = g.drill.filter(p => typeof p !== 'string'); if (slots.length < 3) errs.push(`${w}: в упражнении меньше 3 пропусков`);
    g.drill.forEach(p => { if (typeof p === 'string') return scan(p, w); if (!p.opts.some(o => o.ok)) errs.push(`${w}: пропуск без верного ответа`); if (new Set(p.opts.map(o => o.t)).size !== p.opts.length) errs.push(`${w}: повтор варианта`);
      p.opts.forEach(o => { if (!o.ok && !o.why) errs.push(`${w}: неверный вариант без объяснения: ${o.t}`); if (o.ok) scan(o.t, w); }); }); } });
// соответствие официальным требованиям
const std = {}; const gaps = [];
Object.keys(ctx.STD).forEach(lv => { const st = ctx.stdStatus(lv); const by = {};
  st.forEach(it => { const c = by[it.cat] = by[it.cat] || [0, 0]; c[1]++; if (it.ok) c[0]++; else gaps.push(`${lv} ${ctx.STD_CAT[it.cat]}: ${it.de} (${it.ru})`);
    it.bad.forEach(b => { if (it.refs.length && b.why) errs.push(`${lv} ${it.key}: ссылка ${b.label} — ${b.why}`); }); });
  std[lv] = Object.entries(by).map(([c, [a, b]]) => `${ctx.STD_CAT[c]} ${a}/${b}`).join(' · '); });
// покрытие официального списка слов: слово считается пройденным, если оно встречается в уроках уровня (и ниже) или в их словаре
const wlCov = {}; const wlMiss = {}; const taught = new Set(); const lvOrder = LEVELS.map(l => l.id);
const PFX = ['ab', 'an', 'auf', 'aus', 'ein', 'mit', 'vor', 'zu', 'zurück', 'weg', 'fern', 'los', 'um', 'statt', 'teil', 'kennen', 'spazieren', 'statt', 'her', 'hin', 'nach', 'weiter', 'zusammen'];
const lemmaSet = s => { const ws = words(s).map(w => w.toLowerCase()); const ls = new Set();
  ws.forEach(w => { taught.add(w); (FORMS[w] || []).forEach(l => { ls.add(l.toLowerCase()); taught.add(l.toLowerCase()); }); });
  ws.filter(w => PFX.includes(w)).forEach(p => [...ls].forEach(l => taught.add(p + l))); };
lvOrder.forEach(lv => { (LEVELS.find(l => l.id === lv).lessons || []).forEach(id => { const L = LESSONS[id]; if (!L) return;
    [...L.text.map(t => t.t), ...(L.tr || []).map(t => t.de), ...(L.rm || []).map(r => r.de), ...(L.tasks || []).flatMap(t => [...(t.text || []), ...(t.model || [])].map(l => l.t))].forEach(lemmaSet);
    ((ctx.WORDS || {})[id] || []).forEach(w => taught.add(w.toLowerCase())); });
  const f = path.join(__dirname, 'wordlists', lv + '.txt'); if (!fs.existsSync(f)) return;
  const list = fs.readFileSync(f, 'utf8').split('\n').map(x => x.trim()).filter(Boolean);
  const miss = list.filter(w => !taught.has(w.toLowerCase()) && !(FORMS[w.toLowerCase()] || []).some(l => taught.has(l.toLowerCase())));
  wlCov[lv] = `${list.length - miss.length}/${list.length}`; wlMiss[lv] = miss; });
// цитаты «…» в объяснениях должны дословно встречаться в тексте задания (проверяются цитаты от двух слов)
const qnorm = s => s.replace(/[„“"‚‘’']/g, '').replace(/\s+/g, ' ').toLowerCase();
const quoteChk = (id, text, qs) => { const T = qnorm(text.map(x => x.t).join(' ')); (qs || []).forEach(q => { for (const m of String(q.why || '').matchAll(/«([^»]+)»/g)) { const qt = m[1];
  if (/[а-яё]/i.test(qt) || (qt.match(/[A-Za-zÄÖÜäöüß]+/g) || []).length < 2) continue;
  const parts = qt.split(/…|\.\.\.|\[[^\]]*\]/).map(p => qnorm(p).trim().replace(/[.,;:!?]+$/, '')).filter(p => p.length > 1);
  let pos = 0; for (const p of parts) { const k = T.indexOf(p, pos); if (k < 0) { errs.push(`${id}: цитата в «почему так» не найдена в тексте: «${qt}»`); break; } pos = k + p.length; } } }); };
Object.entries(LESSONS).forEach(([id, L]) => { quoteChk(id, L.text, L.read); (L.tasks || []).forEach((t, i) => { if (t.text) quoteChk(`${id}.task${i}`, t.text, t.q); }); });
READER.forEach(r => quoteChk('текст ' + r.id, r.text, r.q));
// соответствие текстов уровню (tools/level.js): балл сложности в полосе уровня и грамматика не раньше своего урока
let levelRep = 'не проверено';
try { const LVL = require('./level.js'); const bad = LVL.items.filter(i => i.low || i.high || i.early.length);
  levelRep = `текстов ${LVL.items.length}: ниже уровня ${LVL.items.filter(i => i.low).length} · выше ${LVL.items.filter(i => i.high).length} · грамматика раньше урока ${LVL.items.filter(i => i.early.length).length}` + (LVL.ZOK ? '' : ' (без частотности: pip install wordfreq)');
  bad.forEach(i => errs.push(`${i.id}: текст не соответствует уровню ${i.lv}${i.low ? ' (проще)' : ''}${i.high ? ' (сложнее)' : ''}${i.early.length ? ' (грамматика раньше урока: ' + i.early.join(', ') + ')' : ''} — node tools/level.js --id ${i.id.replace(/^r:/, '')}`)); } catch (e) { levelRep = 'ошибка: ' + e.message; }
const unk = Object.keys(unknown).sort((a, b) => a.localeCompare(b));
const gramLv = LEVELS.map(l => { const nw = GRAMMAR.filter(g => l.lessons.includes(g.in)).length; const rep = new Set(l.lessons.flatMap(id => LESSONS[id].grammar.filter(g => { const G = GRAMMAR.find(x => x.id === g); return G && !l.lessons.includes(G.in); }))); return l.lessons.length ? `${l.id}: новых тем ${nw}, повторений с прошлых уровней ${rep.size}${rep.size ? ' (' + [...rep].join(', ') + ')' : ''}` : null; }).filter(Boolean);
const report = { уровень_текстов: levelRep, грамматика_по_уровням: gramLv, соответствие: std, слова_goethe: wlCov, пробелов: gaps.length, уровни: LEVELS.map(l => `${l.id}: уроков ${l.lessons.length}/${l.plan.length}, тем ${(l.syl || []).length}, грамматики ${GRAMMAR.filter(g => g.level === l.id).length}`), грамматика: GRAMMAR.length, слов: Object.keys(DICT).length, неизвестных_слов: unk.length, ошибок: errs.length };
console.log(JSON.stringify(report, null, 1));
errs.forEach(e => console.log('✗ ' + e));
if (process.argv.includes('--wl')) Object.entries(wlMiss).forEach(([lv, m]) => console.log(lv + ' не пройдено (' + m.length + '): ' + m.join(' ')));
if (process.argv.includes('--gaps')) gaps.forEach(g => console.log('○ ' + g));
if (process.argv.includes('--unknown')) console.log(unk.map(w => `${w} [${[...unknown[w]].slice(0, 3).join(',')}]`).join('\n'));
if (process.argv.includes('--words')) { const by = {}; unk.forEach(w => [...unknown[w]].forEach(src => (by[src] = by[src] || new Set()).add(w.toLowerCase()))); Object.entries(by).forEach(([k, v]) => console.log(k + ': ' + [...v].join(' '))); }
process.exitCode = errs.length || unk.length ? 1 : 0;
