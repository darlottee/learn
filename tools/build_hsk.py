#!/usr/bin/env python3
"""Собирает js/hsk.js — полный словарь HSK 1–6 (≈5000 слов) с пиньинем и русским переводом.

Источники:
  tools/hsk/source.tsv  — официальный список HSK 2.0 (2012) по уровням и варианты чтения (MIT, см. заголовок файла)
  tools/hsk/ru*.txt     — русские переводы: «слово|перевод» или «слово|пиньинь|перевод»
  js/data.js, js/content.js — слова, которые уже есть в словаре курса (их перевод сохраняется)

Запуск: python3 tools/build_hsk.py
"""
import json, pathlib, subprocess, sys, unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
HSK = ROOT / 'tools' / 'hsk'

def tone(s):
    for ch in unicodedata.normalize('NFD', s):
        if ch in '̄́̌̀': return '̄́̌̀'.index(ch) + 1
    return 5

def sandhi(word, syls):
    syls = list(syls)
    for i, ch in enumerate(word):
        if i + 1 >= len(syls): break
        nxt = tone(syls[i + 1])
        if ch == '不' and syls[i] == 'bù' and nxt == 4: syls[i] = 'bú'
        if ch == '一' and syls[i] in ('yī', 'yí', 'yì') and (i == 0 or word[i - 1] not in '第十统唯万') and len(word) > 1:
            syls[i] = 'yí' if nxt == 4 else 'yì'
    return syls

def join(word, py):
    syls = [s for s in py.replace("'", ' ').split() if s]
    # эризация: отдельный слог «r» сливается с предыдущим
    merged = []
    for s in syls:
        if s.lower() == 'r' and merged: merged[-1] += 'r'
        else: merged.append(s)
    syls = sandhi(word, merged)
    out = ''
    for i, s in enumerate(syls):
        base = unicodedata.normalize('NFD', s)[:1].lower()
        out += ("'" if i and base in 'aoe' else '') + s
    return out

# имена собственные пишутся с заглавной, остальное — строчными (в исходном списке встречается разнобой)
PROPER = {'中国', '北京', '汉语', '亚洲', '中文', '长城', '长江', '欧洲', '京剧'}
OU = {'oū': 'ōu', 'oú': 'óu', 'oǔ': 'ǒu', 'où': 'òu', 'Oū': 'Ōu', 'Oú': 'Óu', 'Oǔ': 'Ǒu', 'Où': 'Òu'}

def normalize(word, py):
    for a, b in OU.items(): py = py.replace(a, b)   # тон в «ou» ставится на o
    py = py.lower()
    return py[:1].upper() + py[1:] if word in PROPER else py

def load_existing():
    js = "global.window={};const fs=require('fs');" \
         "eval(fs.readFileSync('js/data.js','utf8').replace(/^const /gm,'var '));" \
         "eval(fs.readFileSync('js/content.js','utf8'));process.stdout.write(JSON.stringify(DICT));"
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))

# слова, которые официальный список даёт на двух уровнях: второе значение дописывается к переводу
DUAL = {'喂': 'кормить (HSK 6)', '长': 'zhǎng — расти; старший (HSK 3)', '得': 'děi — нужно, придётся (HSK 4)',
        '等': 'ждать (HSK 2)', '过': 'переходить; проводить (время) (HSK 3)', '还': 'huán — возвращать (HSK 3)'}

def build(existing=None):
    """Возвращает (уровни HSK 2.0, слова для словаря, DUAL). Используется и build_hsk3.py."""
    existing = existing if existing is not None else load_existing()
    ru = {}
    for f in sorted(HSK.glob('ru*.txt')):
        for n, line in enumerate(f.read_text().splitlines(), 1):
            if not line.strip() or line.startswith('#'): continue
            parts = line.split('|')
            if len(parts) == 2: ru[parts[0]] = (None, parts[1])
            elif len(parts) == 3: ru[parts[0]] = (parts[1], parts[2])
            else: sys.exit(f'{f.name}:{n}: неверная строка: {line}')
    levels = {i: [] for i in range(1, 7)}
    new, missing, seen = {}, [], set()
    for line in (HSK / 'source.tsv').read_text().splitlines():
        if line.startswith('#'): continue
        lv, w, pys, freq = line.split('\t')
        if w not in [x for _, x in levels[int(lv)]]: levels[int(lv)].append((int(freq), w))
        if w in seen: continue  # слово на двух уровнях (так в официальном списке) — в словарь добавляется один раз
        seen.add(w)
        if w in existing: continue
        if w not in ru: missing.append(w); continue
        override, tr = ru[w]
        if override: py = override
        else:
            forms = pys.split('/')
            py = next((p for p in forms if not p[:1].isupper()), forms[0])
        new[w] = [normalize(w, join(w, py)), tr]
    # слова прежней редакции списка: в уровни не входят, но остаются в словаре (прогресс по ним сохраняется)
    for line in (HSK / 'legacy.tsv').read_text().splitlines():
        if line.startswith('#') or not line.strip(): continue
        w, pys = line.split('\t')
        if w in seen or w in existing or w in new or w not in ru: continue
        seen.add(w); override, tr = ru[w]
        forms = pys.split('/'); py = override or next((p for p in forms if not p[:1].isupper()), forms[0])
        new[w] = [normalize(w, join(w, py)), tr]
    # внутри уровня слова идут по частотности: сначала самые употребительные
    levels = {k: [w for _, w in sorted(v)] for k, v in levels.items()}
    if missing: sys.exit('Нет перевода: ' + ' '.join(missing))
    return levels, new, seen, ru

def main():
    levels, new, seen, ru = build()
    unused = [w for w in ru if w not in seen]
    out = ['/* СГЕНЕРИРОВАНО tools/build_hsk.py — не редактировать вручную.',
           '   Полный словарь HSK 1–6 (HSK 2.0, официальный список 2012). Список слов: hskhsk.com (MIT). Переводы — ZHI. */',
           'const HSK = ' + json.dumps(levels, ensure_ascii=False, separators=(',', ':')) + ';',
           '(function () { const add = ' + json.dumps(new, ensure_ascii=False, separators=(',', ':')) + ';',
           '  for (const w in add) if (!DICT[w]) DICT[w] = add[w];',
           '  const more = ' + json.dumps(DUAL, ensure_ascii=False, separators=(',', ':')) + ';',
           '  for (const w in more) if (DICT[w] && !DICT[w][1].includes(more[w])) DICT[w][1] += "; " + more[w]; })();', '']
    (ROOT / 'js' / 'hsk.js').write_text('\n'.join(out))
    print(f'OK: слов HSK {sum(map(len, levels.values()))}, новых в словаре {len(new)}' + (f'; лишние переводы: {" ".join(unused)}' if unused else ''))

if __name__ == '__main__':
    main()
