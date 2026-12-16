#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Сборка js/content.js из tools/content_src.py.

  pip install pypinyin
  python3 tools/build_content.py

Проверяет, что каждое слово в текстах и примерах есть в словаре (js/data.js или GLOSS),
проставляет пиньинь по контексту фразы, печатает пиньинь новых слов для проверки глазами.
"""
import json, re, sys, unicodedata, pathlib
from pypinyin import pinyin, Style

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'tools'))
import content_src as S  # noqa: E402

HAN = re.compile(r'[一-鿿]')
PUNCT = {'，': ',', '。': '.', '！': '!', '？': '?', '：': ':', '；': ';', '、': ',', '“': '"', '”': '"'}
CAPS = {'北京', '上海', '中国', '越南', '东南亚', '阿尔茨海默病', '俄罗斯'}

data_js = (ROOT / 'js' / 'data.js').read_text(encoding='utf-8')
EXIST = {m.group(1): m.group(2) for m in re.finditer(r"'([^']+)': \['([^']*)',", data_js)}
# полный словарь HSK (js/hsk.js): слова оттуда не нужно дублировать в GLOSS
_hsk = (ROOT / 'js' / 'hsk.js').read_text(encoding='utf-8')
_m = re.search(r'const add = (\{.*?\});\n', _hsk, re.S)
if _m:
    for _w, (_p, _r) in json.loads(_m.group(1)).items(): EXIST.setdefault(_w, _p)

TONE = {'\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4}
def tone(s):
    for c in unicodedata.normalize('NFD', s):
        if c in TONE: return TONE[c]
    return 5

def sandhi(word, syls):
    """Изменение тона 一 и 不, слияние 儿 (эризация)."""
    syls = list(syls)
    for i, ch in enumerate(word):
        if i + 1 >= len(syls): break
        nxt = tone(syls[i + 1])
        if ch == '不' and syls[i] == 'bù' and nxt == 4: syls[i] = 'bú'
        if ch == '一' and syls[i] in ('yī', 'yí', 'yì') and (i == 0 or word[i - 1] not in '第十统唯'):
            syls[i] = 'yí' if nxt == 4 else 'yì'
    if len(word) > 1 and word.endswith('儿') and syls and syls[-1] in ('ér', 'er'):
        syls = syls[:-2] + [syls[-2] + 'r']
    return syls

def syl_join(syls, word=''):
    if word: syls = sandhi(word, syls)
    out = ''
    for i, s in enumerate(syls):
        base = unicodedata.normalize('NFD', s)[:1].lower()
        out += ("'" if i and base in 'aoe' else '') + s
    return out

def token_pinyin(tokens):
    """Пиньинь каждого токена с учётом контекста (pypinyin получает уже разбитые слова)."""
    han_tokens = [t for t in tokens if HAN.search(t)]
    res = pinyin(han_tokens, style=Style.TONE, heteronym=False, errors='ignore')
    # pinyin() возвращает по слогу на иероглиф — раскладываем обратно по токенам
    flat = [r[0] for r in res]
    out, k = {}, 0
    for t in han_tokens:
        n = len(t)
        p = syl_join(flat[k:k + n], t); k += n
        if t in CAPS: p = p[:1].upper() + p[1:]
        out.setdefault(t, p)
    return out, [(t, None) for t in tokens]

new_dict, missing, used = {}, {}, set()

def register(tokens, where):
    ctx, _ = token_pinyin(tokens)
    for t in tokens:
        if not HAN.search(t): continue
        used.add(t)
        if t in EXIST or t in new_dict: continue
        if t in S.GLOSS:
            g = S.GLOSS[t]
            py, ru = (g if isinstance(g, tuple) else (ctx[t], g))
            new_dict[t] = [py, ru]
        else:
            missing.setdefault(t, where)

def py_of(t):
    if t in new_dict: return new_dict[t][0]
    if t in EXIST: return EXIST[t]
    return ''

def sentence_pinyin(tokens):
    parts = []
    for t in tokens:
        if HAN.search(t): parts.append(py_of(t))
        else: parts.append(PUNCT.get(t, t))
    s = ''
    for p in parts:
        if p in ',.!?:;' or (p == '"' and s.endswith(' ') is False and s.count('"') % 2 == 1): s += p
        else: s += (' ' if s else '') + p
    s = re.sub(r'\s+([,.!?:;])', r'\1', s)
    return s[:1].upper() + s[1:]

lessons_out = {}
for L in S.LESSONS:
    for k, (t, ru) in enumerate(L['text']): register(t.split(), f"{L['id']} текст {k+1}")
for G in S.GRAMMAR:
    for zh, ru in G['ex']: register(zh.split(), f"грамматика {G['id']}")

if missing:
    print('НЕТ В СЛОВАРЕ:')
    for t, w in missing.items(): print(f'  {t}\t({w})')
    sys.exit(1)

gids = {g['id'] for g in S.GRAMMAR} | set(re.findall(r"\{ id: '([^']+)'", data_js))
for L in S.LESSONS:
    for g in L['grammar']: assert g in gids, f"{L['id']}: нет грамматики {g}"
    for gp in L['gap']: assert gp[3] in gids, f"{L['id']}: нет грамматики {gp[3]}"
    lessons_out[L['id']] = {
        'level': L['level'], 'title': L['title'], 'ru': L['ru'], 'topic': L['topic'], 'scene': L['scene'],
        'grammar': L['grammar'],
        'text': [{'t': t, 'ru': ru} for t, ru in L['text']],
        'read': [{'q': q, 'o': o, 'a': 0} for q, o in L['read']],
        'gap': [{'q': q, 'ru': ru, 'o': o, 'a': 0, 'g': g} for q, ru, o, g in L['gap']],
        'tr': [{'ru': ru, 'zh': zh} for ru, zh in L['tr']],
        'chars': list(L['chars']),
    }

grammar_out = [{
    'id': G['id'], 'level': G['level'], 'title': G['title'], 'struct': G['struct'], 'ru': G['ru'],
    'ex': [[zh.replace(' ', ''), sentence_pinyin(zh.split()), ru] for zh, ru in G['ex']],
} for G in S.GRAMMAR]

levels = {}
for L in S.LESSONS: levels.setdefault(L['level'], []).append(L['id'])
levels[2] = ['2-1', '2-2'] + [x for x in levels.get(2, []) if x not in ('2-1', '2-2')]

J = lambda o: json.dumps(o, ensure_ascii=False, indent=1)
out = f"""/* Сгенерировано tools/build_content.py из tools/content_src.py — правьте исходник, а не этот файл. */
Object.assign(DICT, {J(new_dict)});
GRAMMAR.push(...{J(grammar_out)});
Object.assign(LESSONS, {J(lessons_out)});
{J([[k, v, S.LEVEL_DESC.get(k, '')] for k, v in sorted(levels.items())])}.forEach(([id, lessons, desc]) => {{
  const L = LEVELS.find(l => l.id === id); L.lessons = lessons; if (desc) L.desc = desc;
}});
"""
(ROOT / 'js' / 'content.js').write_text(out, encoding='utf-8')
print(f'OK: уроков {len(lessons_out)}, грамматики {len(grammar_out)}, новых слов {len(new_dict)}')
if '-v' in sys.argv:
    for t, (p, r) in new_dict.items(): print(f'{t}\t{p}\t{r}')
unused = [g for g in S.GLOSS if g not in used]
if unused: print('В GLOSS, но не используются:', ' '.join(unused))
