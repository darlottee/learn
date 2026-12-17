# KLAR — частотность слов (шкала Zipf, пакет wordfreq: pip install wordfreq).
# Читает слова из stdin (по одному в строке), печатает JSON {слово: zipf}. Используется tools/level.js; таблица не коммитится.
import sys, json
from wordfreq import zipf_frequency
ws = [w.strip() for w in sys.stdin if w.strip()]
print(json.dumps({w: zipf_frequency(w, 'de') for w in ws}, ensure_ascii=False))
