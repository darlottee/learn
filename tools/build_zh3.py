#!/usr/bin/env python3
"""Сборка js/lessons3.js — уроки ZHI по стандарту HSK 3.0 из tools/zh3/l*.txt и tools/zh3/notes3.py.

Формат урока (tools/zh3/lN.txt):
  @gloss 李明 | Lǐ Míng | Ли Мин (имя)       — слово вне словаря HSK (имена, термины)
  ## 1-1 | 你好！ | Привет! Знакомство | Жизнь · знакомство
  g: shi ma ne                             — темы грамматики урока
  tp: 1 2                                  — номера тем 话题 (tools/hsk3/话题.csv)
  scene: описание ситуации
  pic: anna:ex:bigsmile zhang:b:smile      — картинка для задания «Опишите картинку» (герой:поза:лицо)
  picq: вопрос к картинке
  pica: 这是安娜。 = Это Аня.               — образец ответа
  安娜: 你好！ = Привет!                    — реплика (герой берётся по имени; [поза,лицо] — после имени)
  - 今天星期一。 = Сегодня понедельник.     — повествование без говорящего
  ? Вопрос | верный | неверный | неверный // почему так
  _ 我___老师。 = Я учитель. | 是 | 很 | 吗 @shi // почему так
  > Я учитель. = 我是老师|我是老师啊 // почему так
  * 我你是                                 — иероглифы для прописей
  w: задание | ключ1 ключ2                 — письменное задание (с HSK 3), ключевые слова обязательны
  wa: образец = перевод                    — образец текста; каждое ключевое слово должно в нём встречаться
Синонимы (tools/zh3/syn.txt) — формат в первых строках файла.
Китайский пишется без пробелов: слова делятся автоматически по словарю (самое длинное слово).
Пробел между иероглифами — принудительная граница слов.

Проверки: все слова есть в словаре; слова не выше уровня урока (кроме @gloss); у каждого задания
есть «почему так»; темы грамматики существуют; объём текста в границах уровня.
Запуск: python3 tools/build_zh3.py
"""
import os, json, re, subprocess, sys, pathlib, importlib.util

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'tools' / 'zh3'
HAN = re.compile(r'[\u4e00-\u9fff]')
PUN = '，。！？：；、“”…（）《》'
CAST = {'安娜': 'anna', '马克': 'max', '李明': 'liming', '王芳': 'wangfang', '张老师': 'zhang', '陈经理': 'chen'}
POSES = {'b', 'ex', 'cf', 'pd', 'tee'}
FACES = {'smile', 'calm', 'bigsmile', 'concerned', 'awe', 'serious', 'cheeky', 'tired', 'explaining'}
# объём текста урока в иероглифах: (минимум, максимум) по уровням
LEN = {1: (50, 220), 2: (110, 320), 3: (200, 450), 4: (300, 650), 5: (450, 900), 6: (600, 1200), 7: (800, 1600), 8: (1000, 2000), 9: (1200, 2400)}

js = """global.window={};const fs=require('fs');const R=f=>fs.readFileSync(f,'utf8').replace(/^const /gm,'var ');
eval(R('js/data.js'));eval(R('js/content.js'));eval(R('js/hsk.js'));eval(R('js/notes.js'));
process.stdout.write(JSON.stringify({DICT, G: GRAMMAR.map(g => g.id), N: Object.keys(GNOTES), HSK}));"""
base = json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))
DICT, HSK = base['DICT'], base['HSK']
LV = {}
for l in sorted(HSK, key=int):
    for w in HSK[l]: LV.setdefault(w, int(l))
NUM = re.compile(r'^[零一二两三四五六七八九十百千万]+$')

spec = importlib.util.spec_from_file_location('notes3', SRC / 'notes3.py'); N3 = importlib.util.module_from_spec(spec); spec.loader.exec_module(N3)
errors = []
def err(msg): errors.append(msg)

# ---------- словарь и сегментация ----------
GLOSS = {}
GLOSS_LV = {}  # уровень, на котором слово впервые дано с пояснением: на следующих уровнях оно уже знакомо
def vocab(w): return w in DICT or w in GLOSS
MAXW = 8
ALIAS = {'没': 1}  # 没 — краткая форма 没有 (HSK1)
FUNC1 = set('的了在是有会就都也不很和对给才把被让从向跟着过地得吗呢吧啊又还再最更太要能去来到说上下里中个们人')
def cost(w, level):
    if w in GLOSS: return 1
    l = LV.get(w) or ALIAS.get(w)
    if l:
        if l > level: return 10
        c = 1 + l * 0.01  # при равенстве — более частотное слово (所有+的, а не 所+有的)
        if len(w) == 1 and w not in FUNC1: c += 0.05  # одиночный знаменательный иероглиф — хуже, чем служебный (的 话题, а не 的话 题)
        return c
    if NUM.match(w): return 1
    if w in DICT: return 3 if level < 7 else 1.5
    return None

def seg_chunk(s, level=9):
    """Деление на слова динамическим программированием: минимум «стоимости» — слова уровня урока дешевле,
    слова выше уровня и составные слова вне списка HSK дороже (их лучше разбить, если можно)."""
    toks, i, raw = [], 0, []
    while i < len(s):  # не-иероглифы — отдельными кусками
        ch = s[i]
        if ch.isspace(): i += 1; continue
        if not HAN.search(ch):
            j = i
            while j < len(s) and not HAN.search(s[j]) and not s[j].isspace() and (s[j] not in PUN or j == i): j += 1
            if j == i: j = i + 1
            raw.append((False, s[i:j])); i = j; continue
        j = i
        while j < len(s) and HAN.search(s[j]): j += 1
        raw.append((True, s[i:j])); i = j
    for han, part in raw:
        if not han: toks.append(part); continue
        n = len(part); best = [(0, [])] + [(1e9, None)] * n
        for a in range(n):
            if best[a][1] is None: continue
            for l in range(1, min(MAXW, n - a) + 1):
                w = part[a:a + l]; c = cost(w, level)
                if c is None: c = 20 if l == 1 else None
                if c is None: continue
                v = best[a][0] + c
                if v < best[a + l][0]: best[a + l] = (v, best[a][1] + [w])
        toks += best[n][1]
    return toks

DEHUA_NEXT = {'，', ',', '就', '那', '那么', '再', '也', '还'}
DEHUA_NOUN = set('我 你 他 她 它 您 我们 你们 他们 她们 咱们 别人 大家 老师 妈妈 爸爸 父母 朋友 医生 说 讲 过 听 这样 那样 这些 那些'.split())
def seg(s, level=9):
    s = s.strip()
    toks = [t for part in re.split(r'(?<=[\u4e00-\u9fff]) +(?=[\u4e00-\u9fff])', s) for t in seg_chunk(part, level)]
    out = []
    for i, t in enumerate(toks):
        p = toks[i - 1] if i else ''
        n = toks[i + 1] if i + 1 < len(toks) else ''
        # «的话» — «если» только перед запятой или 就 и не после «他/老师/说…» («его слова»); иначе это 的 + 话
        if t == '的话' and (n not in DEHUA_NEXT or p in DEHUA_NOUN): out += ['的', '话']
        elif t == '个人' and re.match(r'^([零一二三四五六七八九十百千两几这那每]|这么|那么)$', p): out += ['个', '人']  # 两个人 — «два человека», не «личный»
        else: out.append(t)
    return out

_COMP = {}
def comp_level(t):
    """Наименьший уровень, при котором слово целиком складывается из слов HSK (每天 = 每 + 天 → 2)."""
    if t in _COMP: return _COMP[t]
    n = len(t); best = [0] + [99] * n
    for a in range(n):
        if best[a] >= 99: continue
        for b in range(a + 1, n + 1):
            w = t[a:b]
            if w == t: continue
            l = LV.get(w) or ALIAS.get(w) or (1 if NUM.match(w) else None)
            if l: best[b] = min(best[b], max(best[a], l))
    _COMP[t] = best[n] if n > 1 else 99
    return _COMP[t]

def tok_level(t):
    if t in LV: return LV[t]
    if t in GLOSS: return 0
    if t in ALIAS: return ALIAS[t]
    if NUM.match(t): return 1
    return None

# ---------- пиньинь ----------
TONES = {'\u0304': 1, '\u0301': 2, '\u030c': 3, '\u0300': 4}
import unicodedata
def tone_of(p):
    for c in unicodedata.normalize('NFD', p):
        if c in TONES: return TONES[c]
    return 5
NUMPY = dict(zip('零一二两三四五六七八九十百千万', ['líng', 'yī', 'èr', 'liǎng', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ', 'shí', 'bǎi', 'qiān', 'wàn']))
def py_tok(t):
    if t in DICT: return DICT[t][0]
    if t in GLOSS: return GLOSS[t][0]
    if NUM.match(t): return ''.join(NUMPY[c] for c in t)
    return ''

HIDDEN_OK = set('个人 才能 穿着 都会 得了 就是 的话 新年 学会 大大 不算 进步 只有 男人 好好 要是 地带 遍地 得手 过半 穿过 别看 存在 刚好 前后 和好 不得 把手 一一 真是'.split())
def check_tokens(toks, where, level, allow=()):
    for t in toks:
        if not HAN.search(t): continue
        l = tok_level(t)
        if l is None and t not in DICT and t not in allow: err(f'{where}: нет в словаре «{t}»')
        elif l and l > level and t not in allow: err(f'{where}: слово выше уровня HSK{level}: «{t}» (HSK{l})')
        elif l is None and t in DICT and level < 7 and t not in allow and comp_level(t) > level:
            err(f'{where}: «{t}» нет в списке HSK — добавьте @gloss или разбейте пробелом')
    # слово выше уровня, «спрятанное» разбиением на простые части (难怪 → 难 + 怪)
    for i in range(len(toks) - 1):
        for j in (2, 3):
            w2 = ''.join(toks[i:i + j])
            if i + j <= len(toks) and w2 in LV and LV[w2] > level and w2 not in allow and len(w2) >= 2 and w2 not in HIDDEN_OK:
                err(f'{where}: скрытое слово выше уровня «{w2}» (HSK{LV[w2]}) в «{" ".join(toks[i:i+j])}»')

# ---------- разбор уроков ----------
lessons, order = {}, []
for f in sorted(SRC.glob('l*.txt')):
    cur = None
    for n, raw in enumerate(f.read_text(encoding='utf-8').split('\n'), 1):
        line = raw.strip(); where = f'{f.name}:{n}'
        if not line or line.startswith('#') and not line.startswith('##'): continue
        if line.startswith('@gloss'):
            w, p, r = [x.strip() for x in line[6:].split('|')]; GLOSS[w] = (p, r)
            fl = int(re.sub(r'\D', '', f.stem) or 9); GLOSS_LV[w] = min(GLOSS_LV.get(w, 99), fl); continue
        if line.startswith('## '):
            lid, title, ru, topic = [x.strip() for x in line[3:].split('|')]
            cur = dict(id=lid, level=int(lid.split('-')[0]), title=title, ru=ru, topic=topic, grammar=[], scene='',
                       text=[], read=[], gap=[], tr=[], chars=[], pic=None, src=where, allow=[], tp=[], essay=None)
            lessons[lid] = cur; order.append(lid); continue
        if cur is None: err(f'{where}: строка вне урока'); continue
        body, why = (line.split(' // ', 1) + [''])[:2] if ' // ' in line else (line, '')
        m = re.match(r'^(g|scene|pic|picq|pica|allow|tp|w|wa):\s*(.*)$', line)
        if m:
            k, v = m.groups()
            if k == 'g': cur['grammar'] = v.split()
            elif k == 'scene': cur['scene'] = v
            elif k == 'allow': cur['allow'] += v.split()
            elif k == 'tp': cur['tp'] = [int(x) for x in v.split()]
            elif k == 'pic': cur['pic'] = dict(who=[x.split(':') for x in v.split()], q='', a='', ru='')
            elif k == 'picq': cur['pic']['q'] = v
            elif k == 'pica': a, r = v.split(' = ', 1); cur['pic']['a'] = a.strip(); cur['pic']['ru'] = r.strip()
            elif k == 'w': q, kw = v.split(' | ', 1); cur['essay'] = dict(q=q.strip(), kw=kw.split(), a='', ru='', at=where)
            elif k == 'wa': a, r = v.split(' = ', 1); cur['essay']['a'] = a.strip(); cur['essay']['ru'] = r.strip()
            continue
        c = line[0]
        if c == '?':
            parts = [x.strip() for x in body[1:].split('|')]
            cur['read'].append(dict(q=parts[0], o=parts[1:], a=0, why=why.strip(), at=where))
        elif c == '_':
            m = re.match(r'^_\s*(.+?) = (.+?) \| (.+?) @(\w+)$', body.strip())
            if not m: err(f'{where}: неверная строка пропуска'); continue
            q, ru, opts, g = m.groups()
            cur['gap'].append(dict(q=q.strip(), ru=ru.strip(), o=[x.strip() for x in opts.split('|')], a=0, g=g, why=why.strip(), at=where))
        elif c == '>':
            ru, zh = body[1:].split(' = ', 1)
            cur['tr'].append(dict(ru=ru.strip(), zh=zh.strip(), why=why.strip(), at=where))
        elif c == '*':
            cur['chars'] = [x for x in body[1:] if HAN.search(x)]
        elif c == '-':
            zh, ru = body[1:].split(' = ', 1)
            cur['text'].append(dict(t=zh.strip(), ru=ru.strip(), at=where))
        else:
            m = re.match(r'^([^:：\[]+)(?:\[([^\]]*)\])?[:：]\s*(.+?) = (.+)$', body)
            if not m: err(f'{where}: не понимаю строку: {line[:40]}'); continue
            spk, opts, zh, ru = m.groups()
            d = dict(s=spk.strip(), t=zh.strip(), ru=ru.strip(), at=where)
            who = CAST.get(spk.strip()); pose, face = 'b', 'smile'
            for o in (opts or '').split(','):
                o = o.strip()
                if not o: continue
                if o in CAST.values(): who = o
                elif o in POSES: pose = o
                elif o in FACES: face = o
                else: err(f'{where}: неизвестная поза/лицо {o}')
            if who: d.update(who=who, pose=pose, face=face)
            cur['text'].append(d)

# ---------- грамматика ----------
NAMES0 = set(CAST) | {'张', '王', '北京', '莫斯科', '俄罗斯', '上海', '中国'}
NOTES = list(getattr(N3, 'NOTES', []))
relevel = dict(getattr(N3, 'RELEVEL', {}))
for f in sorted(SRC.glob('n[0-9]*.py')):  # темы следующих уровней: n2.py, n3.py, …
    sp = importlib.util.spec_from_file_location(f.stem, f); M = importlib.util.module_from_spec(sp); sp.loader.exec_module(M)
    NOTES += getattr(M, 'NOTES', []); relevel.update(getattr(M, 'RELEVEL', {}))
gids = set(base['G']) | {x['id'] for x in NOTES}

def inline(text, where, level, allow=()):
    def one(mm):
        s = mm.group(1)
        if re.search(r'[A-Za-zА-Яа-яЁё+…]', s):
            for t in s.split():
                if HAN.search(t): check_tokens(seg(re.sub(r'[^\u4e00-\u9fff]+', ' ', t)), where, 9, allow)
            return ' '.join(f'[[{t}|{py_line(seg(t))}]]' if HAN.search(t) else t for t in s.split())
        toks = seg(s); check_tokens(toks, where, 9, allow)
        return '[[' + ' '.join(toks) + '|' + py_line(toks).replace('|', '') + ']]'
    return re.sub(r'\{([^{}]+)\}', one, text)

PMAP = {'，': ',', '。': '.', '！': '!', '？': '?', '：': ':', '；': ';', '、': ',', '“': '“', '”': '”', '…': '…'}
SUBJ = re.compile(r'^(我|你|您|他|她|它|我们|你们|他们|她们|咱们|大家|还|就|也|都|又|一定|先|可能|今天|明天|现在|以前|以后|时候|所以|但是|可是|必须|，)$')
PUNC_RE = re.compile(r'^[，。！？：；、“”‘’（）《》…—,.!?:;"\'()\s]+$')
def poly_py(arr, i, base):  # то же правило, что polyPy в app.js
    t = arr[i]; p = arr[i - 1] if i > 0 else ''; n = arr[i + 1] if i + 1 < len(arr) else ''; n2 = arr[i + 2] if i + 2 < len(arr) else ''
    if t == '得':
        if not p or SUBJ.match(p) or PUNC_RE.match(p): return 'dé' if n == '了' else 'děi'
        if n == '了' and (re.match(r'^[零一二三四五六七八九十百千万两第]', n2) or n2 in ('冠军', '奖', '病', '感冒', '重感冒') or n2.endswith('奖')): return 'dé'
        if p == '不' and (not n or PUNC_RE.match(n) or n in ('啊', '呀', '的', '吗', '呢')): return 'dé'
    if t == '为': return 'wéi' if n in ('主', '止', '准') or (re.search(r'(化|成|作|认|以|改|称|视|选|置|造)$', p) and p not in ('可以', '所以')) or '以' in arr[max(0, i - 6):i] else 'wèi'
    pp = arr[i - 2] if i > 1 else ''
    if t == '了' and p == '不' and ((n and not PUNC_RE.match(n) and n not in ('吗', '吧')) or (pp and not SUBJ.match(pp) and not PUNC_RE.match(pp))): return 'liǎo'
    if t == '了' and p == '得' and pp and not SUBJ.match(pp) and not PUNC_RE.match(pp) and (not n or n == '吗' or PUNC_RE.match(n)): return 'liǎo'
    if t == '着' and (p in ('不', '得') or (p in ('睡', '找', '猜') and n == '了')): return 'zháo'
    if t == '干' and p == '不' and (arr[i - 2] if i > 1 else '') in ('都', '也', '就', '什么', '工作', '活'): return 'gàn'
    if t == '干' and (p in ('又', '很', '太', '真', '不', '比较', '特别', '非常', '最', '更', '这么', '那么', '容易', '晒', '吹', '晾', '擦', '烤') or n in ('干', '干净')): return 'gān'
    if t == '量' and (p in ('总', '产', '数', '质', '重', '大', '能', '流', '含', '销', '用', '储', '雨', '运', '少', '适', '资源') or (p == '的' and (not n or PUNC_RE.match(n)))): return 'liàng'
    if t == '调' and n in ('高', '低', '好', '整', '节', '皮'): return 'tiáo'
    if t == '地' and p in ('在', '到', '从', '往', '种', '土', '草', '片', '块', '这块', '那块', '一块') and n not in ('的', '得'): return 'dì'
    if t == '干' and n == '了' and p in ('如果', '一些', '河', '湖', '井', '快', '早就'): return 'gān'
    if t == '重' and n in ('来', '新', '复', '做', '写', '修', '建', '演', '读', '播', '装', '选', '开', '返', '游', '逢'): return 'chóng'
    if t == '只' and re.match(r'^[零一二两三四五六七八九十百千万几这那每多]+$', p or 'x'): return 'zhī'
    if t == '还' and (n in ('钱', '书') or (n == '给' and ('把' in arr[max(0, i - 6):i] or p in ('要', '去', '得', '该', '会', '能', '没', '没有', '不', '已经', '马上', '按时', '及时', '就')))): return 'huán'
    if t == '假' and (p in ('天', '周', '星期', '个', '月', '年', '放', '请', '休', '病', '产', '暑', '寒', '长') or re.search(r'(天|星期|个月)$', p) or n == '期'): return 'jià'
    if t == '空' and (n in ('话', '气', '中', '心', '空') or p in ('夜', '天', '星', '太', '高', '上', '挖', '空')): return 'kōng'
    if t == '假' and p == '了' and (arr[i - 2] if i > 1 else '') in ('请', '放', '休'): return 'jià'
    if t == '处' and p in ('远', '到', '各', '住', '深', '何', '此', '别', '多', '一', '两', '几', '高', '低', '好', '坏', '长', '短', '用', '益', '害', '有害', '无', '难', '之', '心', '痛'): return 'chù'
    if t == '背' and n in ('着', '起', '上', '包', '到', '在'): return 'bēi'
    if t == '种' and not re.match(r'^([零一二三四五六七八九十百千两几这那哪每多各]|这么|那么)$', p) and (n in ('树', '花', '菜', '地', '了', '过', '着', '粮食', '水果', '苹果', '的', '不', '出', '下去', '棉花', '草', '庄稼', '水稻', '回来', '活', '满') or not n or PUNC_RE.match(n) or p in ('用来', '来', '换')): return 'zhòng'
    if t == '长' and (n in ('大', '高', '在', '出', '成', '出来', '起来', '身体', '个子') or p in ('组', '班', '校', '部', '市', '县', '局', '科', '院', '处', '社') or p == '难' or (n == '得' and n2 != '多')): return 'zhǎng'
    return base

def py_line(toks):
    s = ''
    for k, t in enumerate(toks):
        if HAN.search(t):
            p = poly_py(toks, k, py_tok(t))
            nxt = next((py_tok(x) for x in toks[k + 1:k + 2] if HAN.search(x)), '')
            if t in ('不', '一') and nxt and tone_of(nxt.split()[0]) == 4: p = 'bú' if t == '不' else 'yí'
            elif t == '一' and nxt and toks[k + 1] not in ('一',) and k + 1 < len(toks) and tone_of(nxt) in (1, 2, 3): p = 'yì'
            s += (' ' if s and not s.endswith('“') else '') + p
        else: s += PMAP.get(t, t)
    s = re.sub(r'\s+([,.!?:;”])', r'\1', s)
    return re.sub(r'(^|[.!?] )([a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])', lambda m: m.group(1) + m.group(2).upper(), s)

gout, nout = [], {}
for G in NOTES:
    w = f'тема {G["id"]}'
    for k in ('id', 'level', 'title', 'struct', 'ru', 'what', 'why', 'steps', 'ex', 'mark'):
        if k not in G: err(f'{w}: нет поля {k}')
    exs = [(seg(zh), ru) for zh, ru in G.get('ex', [])]
    NA = set(GLOSS) if G['level'] >= 7 else ()  # заметкам 7–9 можно слова из глосс уроков
    for t, _ in exs: check_tokens(t, w, 9, NA)
    if os.environ.get('NOTELV'):
        hi_ = sorted({x for t, _ in exs for x in seg(''.join(t), G['level']) if HAN.search(x) and x not in NAMES0 and ((tok_level(x) or 0) > G['level'] or tok_level(x) == 0)})
        if hi_ and G['level'] >= int(os.environ['NOTELV']): print('  выше уровня в теме', G['id'], ' '.join(hi_))
    gout.append(dict(id=G['id'], level=G['level'], title=G['title'], struct=G['struct'], ru=G['ru'], hsk=G.get('hsk', []),
                     ex=[[''.join(t), py_line(t), ru] for t, ru in exs]))
    nout[G['id']] = {
        'what': inline(G['what'], w, 9, NA), 'why': inline(G['why'], w, 9, NA), 'steps': [inline(s, w, 9, NA) for s in G['steps']],
        'ex': [[''.join(t), py_line(t), ru, ' '.join(t)] for t, ru in exs],
        'wrong': [[b, py_line(seg(b)), ' '.join(seg(g)), py_line(seg(g)), inline(y, w, 9, NA)] for b, g, y in G.get('wrong', [])],
        'compare': inline(G.get('compare', ''), w, 9, NA), 'mark': G['mark'],
    }

# ---------- уроки: проверка и вывод ----------
ESSAY_LEN = {3: (80, 100), 4: (100, 150), 5: (150, 220), 6: (220, 300), 7: (300, 400), 8: (400, 500), 9: (500, 600)}
out, levels = {}, {}
for lid in order:
    L = lessons[lid]; lv = L['level']; w = f'{lid}'
    allow = set(L['allow']) | set(GLOSS)
    for g in L['grammar']:
        if g not in gids: err(f'{w}: нет темы грамматики {g}')
    text = []
    for x in L['text']:
        toks = seg(x['t'], lv); check_tokens(toks, x['at'], lv, allow)
        d = {'t': ' '.join(toks), 'ru': x['ru']}
        if x.get('s'):
            st = seg(x['s']); check_tokens(st, x['at'], 9, allow); d['s'] = ' '.join(st)
        for k in ('who', 'pose', 'face'):
            if x.get(k): d[k] = x[k]
        text.append(d)
    chars = sum(len(HAN.findall(x['t'])) for x in L['text'])
    # слова вне списка уровня, пропущенные через @gloss/allow (кроме имён героев и географии): не больше 4 на урок
    NAMES = set(CAST) | {'张', '王', '北京', '莫斯科', '俄罗斯', '上海', '中国', '四川', '长城', '春节'} | {
        w for w, (p, r) in GLOSS.items() if re.search(r'\((имя|фамилия|город|страна|река|место|династия|название)', r)}
    extra = {t for x in text for t in x['t'].split() if HAN.search(t) and t not in NAMES and GLOSS_LV.get(t, 99) >= lv and (t in LV or comp_level(t) > lv) and (tok_level(t) == 0 or (tok_level(t) or 0) > lv)}
    if len(extra) > 4: err(f'{w}: слишком много слов выше уровня ({len(extra)}): {" ".join(sorted(extra))}')
    lo, hi = LEN[lv]
    if not lo <= chars <= hi: err(f'{w}: объём текста {chars} иероглифов, нужно {lo}–{hi}')
    for q in L['read']:
        if not q['why']: err(f'{q["at"]}: нет «почему так»')
        if len(q['o']) < 3: err(f'{q["at"]}: нужно 3 варианта')
    for q in L['gap']:
        if not q['why']: err(f'{q["at"]}: нет «почему так»')
        if q['g'] not in gids: err(f'{q["at"]}: нет темы {q["g"]}')
        if '___' not in q['q']: err(f'{q["at"]}: нет ___')
        check_tokens(seg(q['q'].replace('___', q['o'][0]), lv), q['at'], lv, allow)
        if len(set(q['o'])) != len(q['o']): err(f'{q["at"]}: повтор вариантов')
        for o in q['o'][1:]: check_tokens(seg(o, lv), q['at'] + ' (вариант)', lv, allow)
    for q in L['tr']:
        if not q['why']: err(f'{q["at"]}: нет «почему так»')
        for a in q['zh'].split('|'): check_tokens(seg(a, lv), q['at'], lv, allow)
    for k, n in (('read', 3), ('gap', 4), ('tr', 3)):
        if len(L[k]) < n: err(f'{w}: заданий {k} {len(L[k])}, нужно не меньше {n}')
    if len(L['chars']) < 4: err(f'{w}: мало иероглифов для прописей')
    pic = None
    if L['pic']:
        P = L['pic']; at = toks = seg(P['a'], lv); check_tokens(toks, f'{w} pic', lv, allow)
        for spec_ in P['who']:
            if spec_[0] not in CAST.values(): err(f'{w}: pic — нет героя {spec_[0]}')
        pic = {'who': P['who'], 'q': P['q'], 'a': ' '.join(toks), 'ru': P['ru']}
        if not P['q'] or not P['a']: err(f'{w}: pic без вопроса или образца')
    else: err(f'{w}: нет картинки для говорения (pic)')
    # письменное задание в формате HSK: связный текст с ключевыми словами (с HSK 3)
    essay = None
    if lv >= 3:
        E = L['essay']
        if not E or not E['a']: err(f'{w}: нет письменного задания (w:/wa:)')
        else:
            lo, hi = ESSAY_LEN[lv]; toks = seg(E['a'], lv); check_tokens(toks, E['at'], lv, allow)
            for k in E['kw']:
                check_tokens(seg(k, lv), E['at'], lv, allow)
                if k not in E['a']: err(f'{E["at"]}: ключевого слова {k} нет в образце')
            n = len(HAN.findall(E['a']))
            if not lo <= n <= hi + 20: err(f'{E["at"]}: образец {n} иероглифов, нужно {lo}–{hi}')
            essay = {'q': E['q'], 'kw': E['kw'], 'min': lo, 'max': hi, 'a': ' '.join(toks), 'ru': E['ru']}
    out[lid] = {'level': lv, 'title': L['title'], 'ru': L['ru'], 'topic': L['topic'], 'scene': L['scene'], 'grammar': L['grammar'],
                'text': text, 'read': [{k: q[k] for k in ('q', 'o', 'a', 'why')} for q in L['read']],
                'gap': [{**{k: q[k] for k in ('q', 'ru', 'o', 'a', 'g', 'why')}, 'qt': ' '.join(seg(q['q'].replace('___', q['o'][q['a']]), lv))} for q in L['gap']],
                'tr': [{**{k: q[k] for k in ('ru', 'zh', 'why')}, 'zt': ' '.join(seg(q['zh'].split('|')[0], lv))} for q in L['tr']], 'chars': L['chars'], 'pic': pic, 'essay': essay, 'v3': 1}
    levels.setdefault(lv, []).append(lid)

# ---------- покрытие официальной грамматики (语法.csv) на собранных уровнях ----------
import csv
OFF = {}
with open(ROOT / 'tools' / 'hsk3' / '语法.csv', encoding='utf-8') as f:
    for r in csv.DictReader(f):
        n = int(r['No.']); lvs = r['级别']
        lv_ = 7 if '七' in lvs else '一二三四五六'.index(lvs[0]) + 1
        OFF[n] = (lv_, r['语法内容'], r['细目'])
covered = {}
for gid, (lv_, nums) in relevel.items():
    for n in nums: covered.setdefault(n, []).append(gid)
for G in NOTES:
    for n in G.get('hsk', []): covered.setdefault(n, []).append(G['id'])
used = {g for L in lessons.values() for g in L['grammar']} | {q['g'] for L in lessons.values() for q in L['gap']}
for lv_ in sorted(levels):
    band = 7 if lv_ >= 7 else lv_
    if band == 7 and not all(l in levels for l in (7, 8, 9)): continue
    miss = [n for n, (l, c, d) in OFF.items() if l == band and n not in covered]
    if miss: err(f'HSK{lv_}: не покрыты пункты грамматики {miss[:30]}{"…" if len(miss) > 30 else ""} ({len(miss)})')
    lvl_ids = {gid for n, (l, c, d) in OFF.items() if l == band for gid in covered.get(n, [])}
    unused = sorted(g for g in lvl_ids if g not in used)
    if unused: err(f'HSK{lv_}: темы грамматики без урока: {" ".join(unused)}')

# ---------- покрытие тем (话题.csv): каждая тема уровня — хотя бы в одном уроке (tp: номера) ----------
TOP = {}
with open(ROOT / 'tools' / 'hsk3' / '话题.csv', encoding='utf-8') as f:
    for r in csv.DictReader(f):
        lvs = r['级别']; TOP[int(r['No.'])] = 7 if '七' in lvs else '一二三四五六'.index(lvs[0]) + 1
for lv_ in sorted(levels):
    band = 7 if lv_ >= 7 else lv_
    if band == 7 and not all(l in levels for l in (7, 8, 9)): continue
    have = {n for L in lessons.values() if (7 if L['level'] >= 7 else L['level']) == band for n in L['tp']}
    for L in lessons.values():
        if L['level'] == lv_ and not L['tp']: err(f'{L["id"]}: нет tp (номера тем 话题)')
    miss = [n for n, l in TOP.items() if l == band and n not in have]
    if miss and lv_ in (band, 9): err(f'HSK{lv_}: не покрыты темы 话题 {miss}')

# ---------- синонимы (近义词辨析) HSK 4–9: tools/zh3/syn.txt ----------
SYN = []
syn_path = ROOT / 'tools' / 'zh3' / 'syn.txt'
if syn_path.exists():
    cur = None
    for ln, line in enumerate(syn_path.read_text(encoding='utf-8').split('\n'), 1):
        line = line.strip(); w = f'syn.txt:{ln}'
        if not line or (line.startswith('#') and not line.startswith('## ')): continue
        if line.startswith('## '):
            sid, lv_, words, title = [x.strip() for x in line[3:].split('|')]
            cur = dict(id=sid, lv=int(lv_), words=words.split(), title=title, d='', ex=[], q=[]); SYN.append(cur)
            if not 4 <= cur['lv'] <= 9: err(f'{w}: уровень синонимов 4–9')
            for x in cur['words']:
                l = tok_level(x)
                if l is None or l > cur['lv']: err(f'{w}: слово {x} не входит в HSK1–{cur["lv"]} (уровень {l})')
            continue
        if cur is None: err(f'{w}: строка до заголовка ##'); continue
        k, _, body = line.partition(': ')
        if k == 'd': cur['d'] += (' ' if cur['d'] else '') + inline(body, w, cur['lv'])
        elif k == 'e':
            word, rest = [x.strip() for x in body.split('|', 1)]; zh, ru = [x.strip() for x in rest.split(' = ', 1)]
            if word not in cur['words']: err(f'{w}: {word} не из группы')
            if word not in zh: err(f'{w}: в примере нет слова {word}')
            toks = seg(zh, cur['lv']); check_tokens(toks, w, cur['lv'])
            cur['ex'].append({'w': word, 't': ' '.join(toks), 'ru': ru})
        elif k == 'q':
            body, _, why = body.partition(' // ')
            if not why.strip(): err(f'{w}: нет «почему так»')
            parts = [x.strip() for x in body.split(' | ')]
            zr, opts = parts[0], parts[1:]
            if ' = ' not in zr or '___' not in zr: err(f'{w}: нужен формат «zh ___ = ru | верно | неверно»'); continue
            zh, ru = [x.strip() for x in zr.split(' = ', 1)]
            if len(opts) < 2 or any(o not in cur['words'] for o in opts): err(f'{w}: варианты должны быть словами группы')
            check_tokens(seg(zh.replace('___', opts[0]), cur['lv']), w, cur['lv'])
            a, b = zh.split('___', 1)
            cur['q'].append({'q': ' '.join(seg(a, cur['lv'])) + ' ___ ' + ' '.join(seg(b, cur['lv'])), 'ru': ru, 'o': opts, 'a': 0, 'why': why.strip()})
        else: err(f'{w}: неизвестная строка')
    ids = [g['id'] for g in SYN]
    for g in SYN:
        if ids.count(g['id']) > 1: err(f'синонимы: повтор id {g["id"]}')
        if not g['d'] or len(g['ex']) < len(g['words']) or len(g['q']) < 4: err(f'синонимы {g["id"]}: нужно объяснение, пример на каждое слово и ≥4 задания')
        for x in g['words']:
            if not any(e['w'] == x for e in g['ex']): err(f'синонимы {g["id"]}: нет примера для {x}')
    for lv_ in range(4, 10):
        if sum(1 for g in SYN if g['lv'] == lv_) < 6: err(f'синонимы: на HSK{lv_} меньше 6 групп')

# ---------- примеры к словам («Как используется»): уроки → синонимы → Tatoeba ----------
NAME_RE = re.compile(r'\((имя|фамилия|город|страна|река|место|династия|название)')
def ex_level(toks, w):
    """Наибольший уровень слов фразы, кроме самого слова; None — во фразе есть незнакомое слово."""
    m = 0
    for t in toks:
        if t == w or not HAN.search(t): continue
        l = LV.get(t) or ALIAS.get(t) or (1 if NUM.match(t) else None)
        if l is None and t in GLOSS: l = 1  # имена и термины с пояснением в уроке
        if l is None and t in DICT and comp_level(t) < 99: l = comp_level(t)  # связки сегментатора: 的时候, 很多, 一个
        if l is None: return None
        m = max(m, l)
    return m
cand = []  # (токены, перевод, источник, приоритет)
def split_pairs(toks, ru):
    """Абзац → пары «предложение — перевод», если китайский и русский делятся на одинаковое число предложений."""
    zs, cur = [], []
    for i, t in enumerate(toks):
        cur.append(t)
        if t in ('。', '！', '？') and not (i + 1 < len(toks) and toks[i + 1] in ('”', '’')): zs.append(cur); cur = []
        elif t in ('”', '’') and i > 0 and toks[i - 1] in ('。', '！', '？'): zs.append(cur); cur = []
    if cur and any(HAN.search(x) for x in cur): zs.append(cur)
    rs = [x for x in re.split(r'(?<=[.!?…»])\s+(?=[А-ЯЁ«—])', ru.strip()) if x]
    return list(zip(zs, rs)) if len(zs) == len(rs) else ([(toks, ru)] if len(zs) <= 1 else [])
for lid, L in out.items():
    for l in L['text']:
        for zt, rt in split_pairs(l['t'].split(' '), l['ru']):
            n = len(HAN.findall(''.join(zt)))
            if 4 <= n <= 70: cand.append((zt, rt, lid, 0))
for gid, N in nout.items():
    for e in N.get('ex') or []:
        if len(e) >= 4 and e[3]: cand.append((e[3].split(' '), e[2], 'g:' + gid, 1))
for g in SYN:
    for e in g['ex']: cand.append((e['t'].split(' '), e['ru'], 'syn', 1))
for exf in sorted(SRC.glob('ex[0-9]*.txt')):  # свои примеры к трудным словам: «слово | фраза = перевод»
    for ln, line in enumerate(exf.read_text(encoding='utf-8').split('\n'), 1):
        line = line.strip(); w = f'{exf.name}:{ln}'
        if not line or line.startswith('#'): continue
        try:
            word, rest = [x.strip() for x in line.split('|', 1)]; zh, ru = [x.strip() for x in rest.split(' = ', 1)]
        except ValueError: err(f'{w}: формат «слово | фраза = перевод»'); continue
        if word not in LV: err(f'{w}: {word} нет в списке HSK'); continue
        toks = seg(zh, 9)
        if word not in toks: err(f'{w}: слово {word} не выделилось во фразе ({" ".join(toks)})'); continue
        cap = 9 if LV[word] >= 7 else max(LV[word], 3)
        check_tokens(toks, w, cap, allow=(word,))
        cand.append((toks, ru, 'ex:' + word, -1))
tat_path = SRC / 'tatoeba_cmn_rus.tsv'
if tat_path.exists():
    for line in tat_path.read_text(encoding='utf-8').split('\n'):
        if not line or line.startswith('#'): continue
        tid, zh, ru = line.split('\t')
        cand.append((seg(zh, 9), ru, 't' + tid, 2))
by_word = {}
for toks, ru, src, pr in cand:
    for t in set(toks):
        if t in LV: by_word.setdefault(t, []).append((toks, ru, src, pr))
EXAMPLES = {}
for w, lv_w in LV.items():
    best = []
    for toks, ru, src, pr in by_word.get(w, []):
        m = ex_level(toks, w)
        cap = 9 if lv_w >= 7 else max(lv_w, 3)  # HSK 1–2: слова до HSK 3; 7–9 — одна официальная ступень
        if m is None: continue
        over = m > cap
        if over and (pr > 0 or m > cap + 1): continue  # на уровень выше — только фраза из наших уроков и только если иначе нет примера
        n = len(HAN.findall(''.join(toks)))
        if src.startswith('ex:'): pr, src = (-2 if src == 'ex:' + w else -1), 'ex'  # свой пример к этому слову — первым
        best.append((over, pr, abs(n - 14), ' '.join(toks), ru, src))
    best.sort()
    seen = set(); pick = []
    if best and not best[0][0]: best = [b for b in best if not b[0]]
    for b in best:
        if b[3] in seen: continue
        seen.add(b[3]); pick.append([b[3], b[4], b[5]])
        if len(pick) == 2: break
    if pick: EXAMPLES[w] = pick

if errors:
    print('\n'.join(errors[:200])); print(f'ОШИБОК: {len(errors)}'); sys.exit(1)

J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
gloss = {w: list(v) for w, v in GLOSS.items()}
names = sorted(set(CAST) | {w for w, (p, r) in GLOSS.items() if re.search(r'\((имя|фамилия|город|страна|река|место|династия|название)|^Пекин|^Москва|^Россия|^Шанхай', r)})
(ROOT / 'js' / 'lessons3.js').write_text(f"""/* Сгенерировано tools/build_zh3.py из tools/zh3/ — правьте исходники, а не этот файл.
   Уроки по стандарту HSK 3.0: диалоги с героями, «почему так» в каждом задании, картинка для говорения. */
(function (G) {{ for (const w in G) if (!DICT[w]) DICT[w] = G[w]; }})({J(gloss)});
var ZH_NAMES = {J(names)};
(function () {{
  const L3 = {J(out)};
  Object.assign(LESSONS, L3);
  const LV3 = {J(levels)};
  for (const lv in LV3) {{ const L = LEVELS.find(l => l.id === +lv); if (L) L.lessons = LV3[lv]; }}
  const G3 = {J(gout)};
  G3.forEach(g => {{ const i = GRAMMAR.findIndex(x => x.id === g.id); if (i >= 0) GRAMMAR[i] = g; else GRAMMAR.push(g); }});
  const RL = {J(relevel)};
  GRAMMAR.forEach(g => {{ if (RL[g.id]) {{ g.level = RL[g.id][0]; g.hsk = RL[g.id][1] || []; }} }});
  if (typeof GNOTES !== 'undefined') {{ Object.assign(GNOTES, {J(nout)}); GRAMMAR.forEach(g => {{ const n = GNOTES[g.id]; if (n) g.ex = n.ex; }}); }}
}})();
""", encoding='utf-8')
(ROOT / 'js' / 'examples.js').write_text('/* Сгенерировано tools/build_zh3.py: примеры к словам — тексты уроков ZHI, синонимы и Tatoeba (https://tatoeba.org, CC BY 2.0 FR; источник «t…» = номер фразы). */\nvar EXAMPLES = ' + J(EXAMPLES) + ';\n', encoding='utf-8')
print(f'примеры: {len(EXAMPLES)} из {len(LV)} слов HSK')
(ROOT / 'js' / 'syn.js').write_text('/* Сгенерировано tools/build_zh3.py из tools/zh3/syn.txt — правьте исходник. Синонимы 近义词 HSK 4–9. */\nvar SYN = ' + J(SYN) + ';\n', encoding='utf-8')
print(f'OK: уроков {len(out)} ({", ".join(f"HSK{k}: {len(v)}" for k, v in sorted(levels.items()))}), тем грамматики {len(gout)}, глосс {len(gloss)}, групп синонимов {len(SYN)}')
for lid in order:
    L = lessons[lid]; print(f'  {lid} {L["title"]}: {sum(len(HAN.findall(x["t"])) for x in L["text"])} иерогл., заданий {len(L["read"])}+{len(L["gap"])}+{len(L["tr"])}')
