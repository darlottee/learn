/* KLAR — проверка соответствия текстов уровню (не ниже и не выше).
   node tools/level.js            — сводка по уровням и список текстов вне полосы
   node tools/level.js --all      — профиль каждого текста
   node tools/level.js --id c2-1  — профиль текстов одного урока / текста читалки

   Для каждого текста считается профиль:
   ASL  — средняя длина предложения (слов)
   BASE — доля слов из базовой лексики (официальные списки Goethe A1–B1 + служебные слова), %
   LONG — доля длинных слов (≥ 13 букв: композиты, термины), %
   NOM  — доля номинализаций (-ung, -keit, -heit, -ion, -tät, -ismus, -nis, -schaft), %
   SUB  — придаточных на предложение (союзы подчинения, относительные местоимения после запятой)
   GR   — маркеры «высокой» грамматики на предложение: Konjunktiv I/II, пассив, zu-инфинитив, распространённое определение
   Из них складывается балл сложности S; для каждого уровня берётся медиана S по основным текстам уроков,
   полоса уровня — от середины до соседнего уровня ниже до середины до уровня выше.
   Текст вне полосы (с допуском) помечается: «ниже уровня» или «выше уровня». */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..', 'js');
const files = [...fs.readFileSync(path.join(root, '..', 'index.html'), 'utf8').matchAll(/src="js\/(data\/[^"]+)"/g)].map(m => m[1]);
const ctx = {}; vm.createContext(ctx);
// файлы грузятся по очереди, чтобы знать, на каком уровне слово впервые попало в словарь
const FILE_LV = { 'dict.js': 'A1', 'dict_a2.js': 'A2', 'dict_b1.js': 'B1', 'dict_b2.js': 'B2', 'dict_c1.js': 'C1', 'vocab_a1.js': 'A1', 'vocab_a2.js': 'A2', 'vocab_b1.js': 'B1', 'vocab_b2.js': 'B2', 'vocab_c1.js': 'C1', 'vocab_c2.js': 'C2' };
const LEM_LV = {};
const codeOf = f => fs.readFileSync(path.join(root, f), 'utf8').replace(/^(const|let) (\w+)/gm, 'var $2');
files.filter(f => fs.existsSync(path.join(root, f))).forEach(f => { vm.runInContext(codeOf(f), ctx);
  const lv = FILE_LV[path.basename(f)]; if (lv && ctx.DICT) Object.keys(ctx.DICT).forEach(k => { if (!(k in LEM_LV)) LEM_LV[k] = lv; }); });
const { LEVELS, LESSONS, DICT, READER, GRAMMAR } = ctx;
const LV = LEVELS.map(l => l.id);
const FORMS = {}; Object.entries(DICT).forEach(([l, e]) => [l, ...(e[3] || '').split(/\s+/).filter(Boolean)].forEach(f => (FORMS[f.toLowerCase()] = FORMS[f.toLowerCase()] || []).push(l.toLowerCase())));
const base = new Set(); ['A1', 'A2', 'B1'].forEach(lv => { const f = path.join(__dirname, 'wordlists', lv + '.txt'); if (fs.existsSync(f)) fs.readFileSync(f, 'utf8').split('\n').map(x => x.trim().toLowerCase()).filter(Boolean).forEach(w => base.add(w)); });
const FUNCW = 'der die das den dem des ein eine einen einem einer eines und oder aber denn sondern ich du er sie es wir ihr mich dich sich uns euch mir dir ihm ihnen ihn mein dein sein unser euer kein nicht in an auf aus bei mit nach von zu für über unter vor hinter neben zwischen durch gegen ohne um bis seit als wie wenn dass ob weil da so auch noch schon nur sehr ja nein doch man wer was wo wann warum wie welche welcher welches dies diese dieser dieses jener jede jeder jedes alle viel viele mehr am im zum zur vom beim ins ans aufs'.split(' ');
FUNCW.forEach(w => base.add(w));
const WORD_RE = /[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*/g;
const SUBJ = /\b(dass|weil|obwohl|obgleich|wenn|falls|ob|damit|während|nachdem|bevor|ehe|sobald|solange|seitdem|bis|indem|sodass|als ob|wohingegen|zumal|sofern|soweit|wodurch|worauf|womit|wobei|weshalb|weswegen)\b/gi;
const REL = /,\s*(?:[a-zäöüß]+\s+)?(der|die|das|dem|den|deren|dessen|denen|welche[mnrs]?|wo|was)\s/g;
const KONJ = /\b(wäre[nt]?|hätte[nt]?|würde[nt]?|könnte[nt]?|müsste[nt]?|sollte[nt]?|dürfte[nt]?|möchte[nt]?|sei(?:en)?|habe|werde|könne|müsse|solle|gebe|liege|stehe|gehe)\b/gi;
const PASS = /\b(wird|werden|wurde|wurden|worden|würde|würden)\b[^.;:!?]*\b(ge[a-zäöüß]+(?:t|en)|[a-zäöüß]+iert)\b/gi;
const ZUINF = /\b(um|ohne|anstatt|statt)\b[^.;!?]*\bzu\s+[a-zäöüß]+en\b|\b[a-zäöüß]+zu[a-zäöüß]+en\b/gi;
const LEXADJ = 'spannend|entscheidend|dringend|folgend|ausreichend|anstrengend|bedeutend|überraschend|umfassend|weiterführend|bekannt|beliebt|berühmt|verheiratet|geeignet|gesamt|getrennt|verschieden|bestimmt|gebraucht|verwandt|beschäftigt|erfahren|begabt|besonder|bequem|bereit|gesund|genau|gerecht|gemütlich|geduldig|gefährlich|gewöhnlich|gering|vergangen|verantwortlich|verständlich|erst|best|verrückt|geschlossen|geöffnet|entfernt|zufrieden|gestrig|beheizt|bezahlt|erwachsen|verletzt|gelernt';
const PARTATT = new RegExp(`\\b(?:[Dd](?:er|ie|as|en|em|es)|[Ee]in(?:e|en|em|er|es)?)\\s+(?:(?!(?:und|oder|aber|ist|sind|war|waren|hat|haben|hatte|wird|werden|wurde|kann|muss|soll|will|gibt|gab)\\s)[A-Za-zÄÖÜäöüß]+\\s+){2,5}?(?!(?:${LEXADJ}))(?:[a-zäöüß]+(?:ende|enden|endes|ender|endem)|(?:ge|be|ver|er|ent|zer|über|unter|[a-zäöüß]+ge)[a-zäöüß]+(?:te|ten|tes|ter|tem|ene|enen|enes|ener|enem)|[a-zäöüß]+ierte[nrsm]?)\\s+[A-ZÄÖÜ]`, 'g');
// частотность (Zipf) из wordfreq; кэш tools/.zipf.json, недостающие слова досчитываются через tools/zipf.py
const ZF = path.join(__dirname, '.zipf.json'); let ZIPF = fs.existsSync(ZF) ? JSON.parse(fs.readFileSync(ZF, 'utf8')) : {};
function zipfFill(words) { const need = [...new Set(words.map(w => w.toLowerCase()))].filter(w => !(w in ZIPF)); if (!need.length) return true;
  try { const r = require('child_process').execFileSync('python3', [path.join(__dirname, 'zipf.py')], { input: need.join('\n'), maxBuffer: 1 << 26 }).toString();
    Object.assign(ZIPF, JSON.parse(r)); fs.writeFileSync(ZF, JSON.stringify(ZIPF)); return true; } catch (e) { return false; } }
const isName = w => (FORMS[w.toLowerCase()] || []).some(l => (DICT[l] || DICT[l[0].toUpperCase() + l.slice(1)] || [])[1] === 'N');
const LVI = id => LEVELS.findIndex(l => l.id === id);
// распространённое определение (B2): между артиклем и причастием ≥ 2 слов («die seit Jahren steigenden Preise»); одно наречие («die frisch gebackenen») — ещё B1
// детекторы конструкций → тема грамматики (её урок берётся из GRAMMAR.in); точность важнее полноты
const PP = "(?:ge[a-zäöüß]{2,}(?:t|en)|[a-zäöüß]+(?:ab|an|auf|aus|ein|mit|vor|zu|zurück|weg|nach|um|her|hin)ge[a-zäöüß]+(?:t|en)|(?:be|ver|er|ent|zer|über|unter)[a-zäöüß]+t|[a-zäöüß]+iert)";
const NOTPP = /^(gegen|genug|gestern|gern|gerne|gehen|geben|gelten|genießen|gewinnen|gehören|gestalten|geschehen|gesamt|geöffnet|geschlossen|möbliert|verheiratet|geschieden|interessiert|verletzt|gestresst|begeistert|bekannt|beliebt|berühmt|besetzt|bestellt|verboten|erlaubt|geeignet|gesund|verwandt|bereit)$/;
const ppEnd = (aux) => new RegExp(`\\b(?:${aux})\\b[^.!?;:,]{0,60}?\\b(${PP})(?=\\s*[.!?,;:–]|\\s+(?:haben|sein|werden|worden)\\b)`, 'i');
function hasPP(txt, aux) { const re = new RegExp(ppEnd(aux).source, 'gi'); let m; while ((m = re.exec(txt))) if (!NOTPP.test(m[1].toLowerCase())) return true; return false; }
const GATES = [
  { id: 'perfekt', test: t => hasPP(t, 'habe|hast|hat|haben|habt|bin|bist|ist|sind|seid') },
  { id: 'praet-modal', re: /\b(konnte|konntest|konnten|musste|mussten|wollte|wollten|durfte|durften|sollte|sollten)\b(?!\s+(?:ich|du|er|sie|es|wir|ihr|man)?\s*\w*\s*(?:bitte))/i },
  { id: 'nebensatz', re: /\b(weil|dass)\b/i },
  { id: 'wenn-ob', re: /,\s*ob\b|\bob\s+(?:er|sie|es|ich|du|wir|ihr|man|das|der|die)\b/i },
  { id: 'konj2-hoeflich', re: /\b(würde|würdest|würden|würdet|könnten?|könntest|hätten?|hättest)\b/i },
  { id: 'passiv-a2', test: t => hasPP(t, 'wird|werden|wurde|wurden') },
  { id: 'praeteritum', re: /(?<![A-ZÄÖÜ])\b(ging|gingen|kam|kamen|sah|sahen|gab|gaben|nahm|nahmen|fand|fanden|fuhr|fuhren|sprach|sprachen|schrieb|schrieben|lief|liefen|blieb|blieben|stand|standen|saß|saßen|trank|aß|rief|bekam|bekamen|begann|begannen|verlor|traf|trafen|dachte|dachten|brachte|brachten|lag|lagen|zog|zogen|hielt|hielten|fiel|fielen|kannte|kannten)\b/ },
  { id: 'relativ', re: /,\s*(?:der|die|das|den|dem|denen|dessen|deren)\s+(?:ich|du|er|sie|es|wir|ihr|man|mir|mich|uns|dir|ihm|ihr|in|im|am|an|auf|mit|seit|gestern|heute|jeden|sehr|oft|schon|nicht|immer|gern|viel|hier|dort|meine?n?|seine?n?|ihre?n?)\b/i },
  { id: 'zu-inf', re: /\b(?:versuche[n]?|versucht|vergessen|vergisst|beginnt|beginnen|hoffe|hofft|Lust|Zeit|Spaß|erlaubt|verboten|wichtig|schwer|leicht|schön|plane|plant|vor)\b[^.!?]{0,40}\bzu\s+(?!den\b|einen\b|seinen\b|ihren\b|meinen\b|unseren\b|deinen\b)[a-zäöüß]+en\b/i },
  { id: 'umzu', re: /\bum\b[^.!?,]{0,50}\bzu\s+[a-zäöüß]+en\b|\bdamit\b(?=[^.!?]*,)|,\s*damit\b/i },
  { id: 'temporal', re: /\b(nachdem|bevor|seitdem|sobald)\b/i },
  { id: 'konj2', re: /(?<!wie )\b(wäre|wären|wärst|wärest)\b/i },
  { id: 'obwohl', re: /\b(obwohl|trotzdem)\b/i },
  { id: 'genitiv-praep', re: /\b(trotz|statt|anstatt)\s+(?:des|der|eines|einer|meines|meiner|seines|seiner|ihres|ihrer|unseres|unserer)\b/i },
  { id: 'zweiteilig', re: /\b(sowohl\b[^.!?]{1,60}\bals auch|weder\b[^.!?]{1,60}\bnoch|entweder\b[^.!?]{1,60}\boder|nicht nur\b[^.!?]{1,60}\bsondern auch|zwar\b[^.!?]{1,80}\baber)\b/i },
  { id: 'passiv', test: t => /\b(wurde|wurden)\b/i.test(t) && hasPP(t, 'wurde|wurden') },
  { id: 'je-desto', re: /\bje\s+(?:mehr|[a-zäöüß]+er)\b[^.!?]{0,80}\b(desto|umso)\b/i },
  { id: 'partizipattr', re: new RegExp(PARTATT.source) },
  { id: 'konj1', re: /\b(?:er|sie|es|man|dies|das)\s+(?:sei|habe|könne|müsse|werde|solle|gebe)\b(?!\s+ich\b)|\b(?:seien)\b/i },
  { id: 'als-ob', re: /\bals\s+(?:ob|wenn)\b/i },
  { id: 'gen-praep-b2', re: /\b(aufgrund|infolge|angesichts|bezüglich|hinsichtlich|mangels|zwecks)\b/i },
  { id: 'konsekutiv', re: /\b(sodass|so dass|sofern|vorausgesetzt)\b/i },
  { id: 'konzessiv', re: /\b(wohingegen|wenngleich)\b/i },
];
GATES.forEach(g => { if (g.re && !g.test) { const re = g.re; g.re = { test: t => re.test(t) }; } else if (g.test) g.re = { test: g.test }; });
const NOM = /(ung|ungen|keit|keiten|heit|heiten|ion|ionen|tät|täten|ismus|nis|nisse|schaft|schaften)$/;
function profile(lines, lv) {
  const txt = lines.join(' ');
  const sents = txt.split(/(?<=[.!?])\s+|\s+[–—]\s+(?=[A-ZÄÖÜ])/).map(s => s.trim()).filter(s => (s.match(WORD_RE) || []).length);
  const ws = txt.match(WORD_RE) || []; const n = ws.length || 1; const ns = sents.length || 1;
  let b = 0, lg = 0, nm = 0;
  ws.forEach(w => { const lw = w.toLowerCase(); if (base.has(lw) || (FORMS[lw] || []).some(l => base.has(l))) b++; if (w.replace(/-/g, '').length >= 13) lg++; if (/^[A-ZÄÖÜ]/.test(w) && NOM.test(lw) && lw.length > 6) nm++; });
  // OFF — доля слов, которые в программе вводятся на более высоком уровне, чем уровень текста (имена и числа не считаются)
  let off = 0, cont = 0; const offW = [];
  if (lv) { const my = Math.max(LVI(lv), LVI('A1')); ws.forEach(w => { const ls = FORMS[w.toLowerCase()] || []; if (!ls.length || ls.some(l => (DICT[l] || DICT[l[0].toUpperCase() + l.slice(1)] || [])[1] === 'N')) return; cont++;
    const min = Math.min(...ls.map(l => LVI(LEM_LV[l] || LEM_LV[l[0].toUpperCase() + l.slice(1)] || 'A1'))); if (min > my) { off++; offW.push(w); } }); }
  // RARE — доля редких слов (Zipf < 3: реже ~1 раза на миллион слов), имена не считаются
  const cw = ws.filter(w => !isName(w)); const rare = cw.filter(w => (ZIPF[w.toLowerCase()] ?? 9) < 3);
  const RARE = cw.length ? 100 * rare.length / cw.length : 0;
  const cnt = re => (txt.match(re) || []).length;
  const sub = cnt(SUBJ) + cnt(REL);
  const gr = cnt(KONJ) + cnt(PASS) + cnt(ZUINF) + cnt(PARTATT);
  const p = { RARE, rareW: rare, offW, OFF: cont ? 100 * off / cont : 0, n, ASL: n / ns, BASE: 100 * b / n, LONG: 100 * lg / n, NOM: 100 * nm / n, SUB: sub / ns, GR: gr / ns };
  // балл сложности: веса подобраны так, чтобы каждый признак давал сопоставимый вклад; редкая лексика — главный признак C1/C2
  p.S = 0.12 * p.ASL + 0.06 * (100 - p.BASE) + 0.25 * p.LONG + 0.2 * p.NOM + 1.0 * p.SUB + 1.0 * p.GR + 0.15 * p.RARE;
  p.gram = GATES.filter(g => g.re.test(txt)).map(g => g.id);
  return p;
}
// ── 1. Полосы уровня по баллу S.
//    Надёжные якоря — настоящие экзаменационные тексты, измеренные этим же профилем (в проект не копируются):
//    telc Deutsch B2, Übungstest 1 (Leseverstehen) — S 6.7;  Goethe-Zertifikat C2, Modellsatz (Lesen) — S 7.5.
//    Экзаменационное чтение (задания Lesen, читалка, длинные тексты) оценивается строго, учебные тексты, аудио и образцы — мягче:
//    они могут быть проще экзамена, но не проще предыдущего уровня. A1–B1: полосы по росту наших уровней + грамматические ворота.
const LOW_STRICT = { A0: -Infinity, A1: 1.2, A2: 1.8, B1: 2.8, B2: 6.0, C1: 6.4, C2: 6.9 };
const LOW_RELAX  = { A0: -Infinity, A1: 1.0, A2: 1.4, B1: 2.2, B2: 4.4, C1: 5.0, C2: 5.6 };
const LOW_SPOKEN = { A0: -Infinity, A1: 1.0, A2: 1.4, B1: 2.2, B2: 4.0, C1: 4.6, C2: 5.2 };  // устная речь: интервью, диалоги, образцы ответов
const HIGH       = { A0: 3.0, A1: 3.2, A2: 4.0, B1: 5.6, B2: 8.0, C1: 8.8, C2: Infinity };
const EXAM = k => k === 'lesen' || k === 'читалка';
const SPOKEN = it => it.sp || it.kind === 'hoeren' || it.kind === 'sprechen-образец' || it.lines.filter(l => /^[„"]|^[A-ZÄÖÜ][\wäöüß. ]{0,25}:\s/.test(l)).length >= it.lines.length / 2;
// A1–A2: первые три урока уровня — переходные, им достаточно нижней границы предыдущего уровня (баллы на этих уровнях близки)
const EARLY = it => ['A1', 'A2'].includes(it.lv) && (LEVELS.find(l => l.id === it.lv).lessons.indexOf(it.at) < 3);
const prevLv = lv => LV[LV.indexOf(lv) - 1];
const bandOf = it => { const T = EXAM(it.kind) ? LOW_STRICT : SPOKEN(it) ? LOW_SPOKEN : LOW_RELAX; return [EARLY(it) ? T[prevLv(it.lv)] : T[it.lv], HIGH[it.lv]]; };
const band = {}; LV.forEach(lv => band[lv] = [LOW_STRICT[lv], HIGH[lv]]);
// ── 2. Грамматические «ворота»: конструкция не должна встречаться раньше урока, где она вводится (A0–B2; на C1/C2 всё уже пройдено)
const ORDER = LEVELS.flatMap(l => l.lessons); const pos = id => ORDER.indexOf(id);
const items = [];
LEVELS.forEach(l => l.lessons.forEach(id => { const L = LESSONS[id]; if (!L) return;
  items.push({ id, at: id, lv: l.id, kind: 'урок', ref: true, sp: L.text.filter(x => x.s).length >= L.text.length / 2, lines: L.text.map(x => x.t) });
  (L.tasks || []).forEach((t, i) => {
    if ((t.text || []).length) items.push({ id: `${id}.${i}`, at: id, lv: l.id, kind: t.k, lines: t.text.map(x => x.t) });
    if ((t.model || []).length && (t.k === 'schreiben' || t.k === 'sprechen')) items.push({ id: `${id}.${i}m`, at: id, lv: l.id, kind: t.k + '-образец', lines: t.model.map(x => x.t) });
  });
}));
READER.forEach(r => { const ls = (LEVELS.find(l => l.id === r.level) || { lessons: [] }).lessons; items.push({ id: 'r:' + r.id, at: ls[ls.length - 1], lv: r.level, kind: 'читалка', lines: r.text.map(x => x.t) }); });
const ZOK = zipfFill(items.flatMap(it => it.lines.join(' ').match(WORD_RE) || []));
items.forEach(it => Object.assign(it, profile(it.lines, it.lv)));
const f1 = x => (Math.round(x * 10) / 10).toFixed(1);
const MIN_N = 60; // короче — оценка по баллу ненадёжна (реплики, карточки); грамматика проверяется у всех
const G_IN = id => { const G = GRAMMAR.find(g => g.id === id); return G ? G.in : null; };
items.forEach(it => {
  it.scored = it.n >= MIN_N; const [lo, hi] = bandOf(it); it.band = [lo, hi];
  it.low = it.scored && it.S < lo; it.high = it.scored && it.S > hi;
  it.early = it.gram.filter(g => { const at = G_IN(g); return at && pos(at) > pos(it.at); }).map(g => `${g}→${G_IN(g)}`);
});
const bad = items.filter(i => i.low || i.high || i.early.length);
const med = a => { const s = [...a].sort((x, y) => x - y); return s.length ? (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2 : NaN; };
const M = {}; LV.forEach(lv => { const r = items.filter(i => i.lv === lv && i.scored); M[lv] = r.length ? med(r.map(i => i.S)) : NaN; });
module.exports = { profile, items, M, zipfFill, WORD_RE, band, ZOK };
if (require.main === module) {
const argId = process.argv.indexOf('--id'); const only = argId > 0 ? process.argv[argId + 1] : null;
const row = i => `${i.id.padEnd(14)} ${i.lv} ${i.kind.padEnd(19)} слов ${String(i.n).padStart(4)}  ASL ${f1(i.ASL).padStart(4)}  BASE ${f1(i.BASE).padStart(4)}%  RARE ${f1(i.RARE).padStart(4)}%  LONG ${f1(i.LONG).padStart(4)}%  NOM ${f1(i.NOM).padStart(4)}%  SUB ${i.SUB.toFixed(2)}  GR ${i.GR.toFixed(2)}  S ${i.scored ? f1(i.S).padStart(4) : '  — '} [${f1(i.band[0])}…${f1(i.band[1])}]` +
  `${i.low ? '  ↓ НИЖЕ УРОВНЯ' : ''}${i.high ? '  ↑ ВЫШЕ УРОВНЯ' : ''}${i.early.length ? '  ⚠ грамматика раньше времени: ' + i.early.join(', ') : ''}`;
if (!ZOK) console.log('! частотность недоступна (pip install wordfreq) — RARE не учитывается');
console.log('Полосы (S), экзаменационное чтение: ' + LV.map(lv => `${lv} ${f1(LOW_STRICT[lv])}…${f1(HIGH[lv])}`).join(' · '));
console.log('Полосы (S), учебные тексты и письменные образцы: ' + LV.map(lv => `${lv} ${f1(LOW_RELAX[lv])}…${f1(HIGH[lv])}`).join(' · '));
console.log('Полосы (S), устная речь (аудио, диалоги, образцы ответов): ' + LV.map(lv => `${lv} ${f1(LOW_SPOKEN[lv])}…${f1(HIGH[lv])}`).join(' · '));
console.log('Медианы наших текстов: ' + LV.map(lv => `${lv} ${f1(M[lv])}`).join(' · '));
const monotone = LV.every((lv, k) => !k || !(M[lv] < M[LV[k - 1]]));
console.log(`Сложность растёт от уровня к уровню: ${monotone ? 'да' : 'НЕТ'}`);
const nl = items.filter(i => i.low).length, nh = items.filter(i => i.high).length, ne = items.filter(i => i.early.length).length;
console.log(`Текстов: ${items.length} (по баллу оценено ${items.filter(i => i.scored).length}); ниже уровня ${nl} · выше уровня ${nh} · грамматика раньше времени ${ne}`);
if (only) items.filter(i => i.id === only || i.id.startsWith(only + '.') || i.id === 'r:' + only || i.id === 'r:lang-' + only).forEach(i => console.log(row(i) + (process.argv.includes('-v') ? '\n    редкие: ' + i.rareW.join(' ') : '')));
else (process.argv.includes('--all') ? items : bad).forEach(i => console.log(row(i)));
process.exitCode = bad.length || !monotone ? 1 : 0;
}
