#!/usr/bin/env python3
"""Готовит tools/zh3/tatoeba_cmn_rus.tsv — пары «китайская фраза → русский перевод» из Tatoeba
(https://tatoeba.org, CC BY 2.0 FR) для примеров к словам. Берутся только короткие фразы
упрощёнными иероглифами (каждый иероглиф есть в словаре курса).

Запуск (файлы — экспорт Tatoeba per_language, распакованные):
  python3 tools/prep_tatoeba.py cmn_sentences.tsv rus_sentences.tsv cmn-rus_links.tsv
"""
import csv, json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
csv.field_size_limit(10**7)
cmn_f, rus_f, links_f = sys.argv[1:4]
# все иероглифы словаря курса
chars = set()
for f in ('js/hsk.js', 'js/data.js', 'js/content.js', 'js/lessons3.js'):
    chars |= set(re.findall(r'[\u4e00-\u9fff]', (ROOT / f).read_text(encoding='utf-8')))
cmn = {}
for row in csv.reader(open(cmn_f, encoding='utf-8'), delimiter='\t', quoting=csv.QUOTE_NONE):
    if len(row) < 3: continue
    s = row[2].strip(); han = re.findall(r'[\u4e00-\u9fff]', s)
    if 4 <= len(han) <= 30 and all(c in chars for c in han) and not re.search(r'[A-Za-z0-9０-９]', s):
        cmn[row[0]] = s
links = {}
for row in csv.reader(open(links_f, encoding='utf-8'), delimiter='\t'):
    if row[0] in cmn: links.setdefault(row[0], []).append(row[1])
need = {r for v in links.values() for r in v}
rus = {}
for row in csv.reader(open(rus_f, encoding='utf-8'), delimiter='\t', quoting=csv.QUOTE_NONE):
    if len(row) >= 3 and row[0] in need: rus[row[0]] = row[2].strip()
out = []
seen = set()
for cid, rs in links.items():
    ru = next((rus[r] for r in rs if r in rus), None)
    if not ru or cmn[cid] in seen: continue
    seen.add(cmn[cid]); out.append((cid, cmn[cid], ru))
out.sort(key=lambda x: int(x[0]))
with open(ROOT / 'tools' / 'zh3' / 'tatoeba_cmn_rus.tsv', 'w', encoding='utf-8') as f:
    f.write('# Tatoeba (https://tatoeba.org), CC BY 2.0 FR: id\tфраза\tперевод\n')
    for r in out: f.write('\t'.join(x.replace('\t', ' ') for x in r) + '\n')
print('пар:', len(out))
