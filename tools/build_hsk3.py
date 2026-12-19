#!/usr/bin/env python3
"""Собирает js/hsk.js — словарь HSK 3.0 (стандарт 2021, учебная программа 2025): 9 уровней, 11 000 слов.

Источники:
  tools/hsk3/词汇.csv     — официальный список слов по уровням 1–6 и общей группе 7–9
                           (ofou/hsk, MIT: зеркало программы chinesetest.cn, см. tools/hsk3/LICENSE)
  tools/hsk3/ru/r*.txt   — русские переводы ZHI, строка в строку с порядком слов в 词汇.csv,
                           которых не было в словаре курса (омографы — с номером: 本1, 本2)
  tools/build_hsk.py     — прежний словарь HSK 2.0: его слова остаются в словаре (прогресс SRS сохраняется)
  js/data.js, js/content.js — словарь уроков курса (их перевод и пиньинь главнее)

Уровни 7, 8, 9: официально это одна группа «7–9» (5636 слов). Для учёбы она делится на три
части по частотности (wordfreq, корпус китайского): 7 — самые употребительные, 9 — самые редкие.

Запуск: python3 tools/build_hsk3.py
"""
import csv, json, pathlib, re, sys
from collections import OrderedDict

ROOT = pathlib.Path(__file__).resolve().parent.parent
H3 = ROOT / 'tools' / 'hsk3'
sys.path.insert(0, str(ROOT / 'tools'))
import build_hsk  # noqa: E402

LV = {'一级': 1, '二级': 2, '三级': 3, '四级': 4, '五级': 5, '六级': 6, '七-九级': 7}

# дополнительные значения омографов для слов, которые уже есть в словаре курса
EXTRA = {
    '本': 'этот, данный (книжн.)', '点': 'заказывать (блюдо); точка', '会': 'собрание, встреча',
    '好': 'hào — любить, быть склонным', '看': 'kān — присматривать', '两': 'лян (50 г)',
    '只': 'zhī — счётное слово для животных; один из пары', '别': 'прикалывать, закреплять',
    '打': 'с (предлог, разг.: 打今天起)', '地': 'dì — земля', '得': 'dé — получать',
    '过去': 'проходить (туда)', '着': 'zháo — результат действия (睡着, 找着)', '才': 'талант',
    '该': 'должен, следует', '干': 'gān — сухой', '为': 'wèi — для, ради',
    '行': 'háng — ряд; профессия', '中': 'zhòng — попасть в цель', '种': 'zhòng — сажать',
    '背': 'bēi — нести на спине', '重': 'chóng — снова, повторно', '当': 'dàng — считать за; подходящий',
    '倒': 'dào — наоборот; наливать', '结果': 'jiēguǒ — приносить плоды', '生': 'сырой; незнакомый',
    '作为': 'поступок; действовать', '成年': 'целый год', '冲': 'chòng — направленный к; резкий',
    '系': 'jì — завязывать', '签': 'бирка; жребий', '涨': 'zhàng — набухать', '地道': 'dìdào — подземный ход',
    '横': 'hèng — грубый', '卷': 'juàn — свиток; том', '圈': 'juàn — загон', '吐': 'tù — рвота',
    '折': 'shé — сломаться; терпеть убыток', '挨': 'āi — рядом; по очереди', '大意': 'dàyì — основная мысль',
    '晃': 'huǎng — сверкать, мелькнуть', '拧': 'níng — выжимать',
}

def read_lines(p):
    return [l for l in p.read_text(encoding='utf-8').split('\n') if l]

def norm_py(py):
    return py.strip().replace('’', "'").replace('‘', "'")

def main():
    existing = build_hsk.load_existing()
    _, legacy, _, _ = build_hsk.build(existing)  # слова прежнего списка HSK 2.0 с переводом
    rows = list(csv.DictReader(open(H3 / '词汇.csv', newline='', encoding='utf-8')))
    if len(rows) != 11000: sys.exit(f'词汇.csv: ожидалось 11000 строк, есть {len(rows)}')
    # переводы: i-е вхождение ключа в r*.txt соответствует i-му вхождению в 词汇.csv
    ru = {}
    for f in sorted((H3 / 'ru').glob('r*.txt')):
        for n, line in enumerate(read_lines(f), 1):
            if line.count('|') != 1: sys.exit(f'{f.name}:{n}: неверная строка')
            k, v = line.split('|'); ru.setdefault(k, []).append(v.strip())
    used = {k: 0 for k in ru}
    senses = OrderedDict()            # base -> [(pinyin, ru|None)]
    levels = {i: [] for i in range(1, 10)}
    band = []
    for r in rows:
        w = r['词语'].strip(); base = re.sub(r'\d+$', '', w); py = norm_py(r['拼音'])
        lv = LV.get(re.split('[（(]', r['级别'].strip())[0])
        if not lv: sys.exit(f'неизвестный уровень: {r["级别"]}')
        tr = None
        if w in ru and used[w] < len(ru[w]):
            tr = ru[w][used[w]]; used[w] += 1
        senses.setdefault(base, []).append((py, tr))
        if lv < 7:
            if base not in levels[lv]: levels[lv].append(base)
        elif base not in band: band.append(base)
    # второе значение слова, которое уже есть на уровнях 1–6 (和2, 打2…), остаётся на своём нижнем уровне
    low = {w for i in range(1, 7) for w in levels[i]}
    band = [w for w in band if w not in low]
    left = [k for k in ru if used[k] != len(ru[k])]
    if left: sys.exit('лишние переводы: ' + ' '.join(left))

    # 7–9: делим по частотности
    from wordfreq import get_frequency_dict
    fq = get_frequency_dict('zh')
    band.sort(key=lambda w: -fq.get(w, 0))
    third = -(-len(band) // 3)
    levels[7], levels[8], levels[9] = band[:third], band[third:2 * third], band[2 * third:]
    # внутри уровней 1–6 — тоже от частых к редким
    for i in range(1, 7): levels[i].sort(key=lambda w: -fq.get(w, 0))

    add, more, missing = {}, {}, []
    for base, lst in senses.items():
        trs = [(p, t) for p, t in lst if t]
        if base in existing or (not trs and base in legacy):
            if base not in existing: add[base] = legacy[base]
            if base in EXTRA: more[base] = EXTRA[base]
            continue
        if not trs:
            missing.append(base); continue
        first_py = lst[0][0]
        parts, seen_t = [], set()
        for p, t in trs:
            if t in seen_t: continue
            seen_t.add(t)
            parts.append(t if (p == first_py or not parts) else f'{p} — {t}')
        if len(parts) > 1 and all(p == first_py for p, _ in trs):
            text = '; '.join(f'{i}) {x}' for i, x in enumerate(parts, 1))
        else:
            text = '; '.join(parts)
        add[base] = [first_py, text]
    if missing: sys.exit('Нет перевода: ' + ' '.join(missing))
    # слова прежнего списка HSK 2.0, которых нет в HSK 3.0: остаются в словаре
    kept = 0
    for w, v in legacy.items():
        if w not in add and w not in existing: add[w] = v; kept += 1

    out = ['/* СГЕНЕРИРОВАНО tools/build_hsk3.py — не редактировать вручную.',
           '   Словарь HSK 3.0 (стандарт 2021, программа 2025): уровни 1–6 и группа 7–9, разделённая для учёбы на 7, 8, 9 по частотности.',
           '   Список слов: ofou/hsk (MIT), зеркало chinesetest.cn; частотность: wordfreq. Переводы — ZHI. */',
           'const HSK = ' + json.dumps({str(k): v for k, v in levels.items()}, ensure_ascii=False, separators=(',', ':')) + ';',
           '(function () { const add = ' + json.dumps(add, ensure_ascii=False, separators=(',', ':')) + ';',
           '  for (const w in add) if (!DICT[w]) DICT[w] = add[w];',
           '  const more = ' + json.dumps({**build_hsk.DUAL, **more}, ensure_ascii=False, separators=(',', ':')) + ';',
           '  for (const w in more) if (DICT[w] && !DICT[w][1].includes(more[w])) DICT[w][1] += "; " + more[w]; })();', '']
    (ROOT / 'js' / 'hsk.js').write_text('\n'.join(out), encoding='utf-8')
    cum = 0; info = []
    for i in range(1, 10): cum += len(levels[i]); info.append(f'{i}:{len(levels[i])}')
    print(f'OK: {" ".join(info)}; всего уникальных {len({w for v in levels.values() for w in v})}; '
          f'новых в словаре {len(add)} (из них прежних HSK 2.0 {kept}); доп. значений {len(more)}')

if __name__ == '__main__':
    main()
