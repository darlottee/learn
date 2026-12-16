#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Сборка js/notes.js из tools/notes_src.py и tools/notes_src_b.py.

· проверяет, что у каждой темы грамматики есть объяснение и что все слова есть в словаре;
· расставляет пиньинь (по словарю платформы) для китайских вставок {…}, примеров и ошибок;
· примеры из объяснений заменяют старые примеры тем (GRAMMAR[].ex).
Запуск: python3 tools/build_notes.py  (после build_content.py и build_hsk.py)
"""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'tools'))
from notes_src import NOTES, NGLOSS  # noqa: E402
from notes_src_b import NOTES_B  # noqa: E402

HAN = re.compile(r'[一-鿿]')
PUNCT = {'，': ',', '。': '.', '！': '!', '？': '?', '：': ':', '；': ';', '、': ',', '“': '"', '”': '"', '…': '…'}

data_js = (ROOT / 'js' / 'data.js').read_text(encoding='utf-8')
PY = {m.group(1): m.group(2) for m in re.finditer(r"'([^']+)': \['([^']*)',", data_js)}
content_js = (ROOT / 'js' / 'content.js').read_text(encoding='utf-8')
m = re.search(r'Object\.assign\(DICT, (\{.*?\n\})\);', content_js, re.S)
for w, (p, _r) in json.loads(m.group(1)).items(): PY.setdefault(w, p)
hsk_js = (ROOT / 'js' / 'hsk.js').read_text(encoding='utf-8')
m = re.search(r'const add = (\{.*?\});\n', hsk_js, re.S)
for w, (p, _r) in json.loads(m.group(1)).items(): PY.setdefault(w, p)
for w, (p, _r) in NGLOSS.items(): PY.setdefault(w, p)

_g = data_js[data_js.index('const GRAMMAR'):data_js.index('const LEVELS')]
gids = set(re.findall(r"\{ id: '([^']+)', level:", _g)) | set(re.findall(r"\"id\": \"([^\"]+)\",\s*\"level\"", content_js))
missing, used_gloss = {}, set()

def pinyin(zh, where):
    parts = []
    for t in zh.split():
        if HAN.search(t):
            if t in NGLOSS: used_gloss.add(t)
            if t not in PY: missing.setdefault(t, where); parts.append('?')
            else: parts.append(PY[t])
        else: parts.append(PUNCT.get(t, t))
    s = ''
    for p in parts:
        if p in ',.!?:;…' or (p == '"' and s.count('"') % 2 == 1): s += p
        else: s += (' ' if s else '') + p
    sentence = re.search(r'[。！？]', zh) and HAN.search(zh.split()[0])  # заглавная — только у целых предложений
    return s[:1].upper() + s[1:] if sentence else s

def inline(text, where):
    def one(mm):
        seg = mm.group(1)
        if re.search(r'[A-Za-zА-Яа-яЁё+]', seg):  # формула: «A 比 B + прилагательное» — пиньинь только у китайских слов
            return ' '.join(f'[[{t}|{pinyin(t, where)}]]' if HAN.search(t) else t for t in seg.split())
        return '[[' + ' '.join(seg.split()) + '|' + pinyin(seg, where).replace('|', '') + ']]'
    return re.sub(r'\{([^{}]+)\}', one, text)

out, seen = {}, set()
for N in NOTES + NOTES_B:
    i = N['id']
    assert i not in seen, f'повтор {i}'; seen.add(i)
    assert i in gids, f'нет такой темы грамматики: {i}'
    w = f'тема {i}'
    out[i] = {
        'what': inline(N['what'], w), 'why': inline(N['why'], w),
        'steps': [inline(s, w) for s in N['steps']],
        'ex': [[zh.replace(' ', ''), pinyin(zh, w), ru, ' '.join(zh.split())] for zh, ru in N['ex']],
        'wrong': [[b.replace(' ', ''), pinyin(b, w), ' '.join(g.split()), pinyin(g, w), inline(why, w)] for b, g, why in N.get('wrong', [])],
        'compare': inline(N.get('compare', ''), w),
        'mark': N['mark'],
    }
    assert out[i]['ex'], f'{i}: нет примеров'

lost = sorted(gids - seen)
if lost: print('Темы без объяснений:', ' '.join(lost)); sys.exit(1)
if missing:
    print('НЕТ В СЛОВАРЕ (добавьте в NGLOSS):')
    for t, w in missing.items(): print(f'  {t}\t({w})')
    sys.exit(1)

J = lambda o: json.dumps(o, ensure_ascii=False, indent=1)
gloss = {w: v for w, v in NGLOSS.items() if w in used_gloss}
(ROOT / 'js' / 'notes.js').write_text(f"""/* Сгенерировано tools/build_notes.py из tools/notes_src*.py — правьте исходники, а не этот файл.
   Подробные объяснения грамматики: что это, почему так, сборка по шагам, ошибки, сравнение. */
Object.assign(DICT, {J(gloss)});
const GNOTES = {J(out)};
GRAMMAR.forEach(g => {{ const n = GNOTES[g.id]; if (n) g.ex = n.ex; }});
""", encoding='utf-8')
print(f'OK: объяснений {len(out)}, новых слов {len(gloss)}')
unused = [w for w in NGLOSS if w not in used_gloss]
if unused: print('В NGLOSS, но не используются:', ' '.join(unused))
