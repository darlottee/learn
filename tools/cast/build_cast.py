#!/usr/bin/env python3
"""Собирает img/cast.svg — спрайт персонажей для иллюстрированных диалогов ZHI.

Рисунки: Open Peeps (Pablo Stanley, CC0, https://www.openpeeps.com), отрисованы из npm-пакета
@opeepsfun/open-peeps (MIT). Сборка: node render.js spec.json out.json (см. /home/user/peeps).
Спрайт: тело для каждой позы (b-<герой>-<поза>), голова с волосами (h-<герой>), лица (f-<эмоция>).
"""
import json, re, subprocess, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
PEEPS = pathlib.Path('/home/user/peeps')
TMP = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/tmp')

CAST = {  # голова, волосы, кожа, базовая одежда, цвета одежды
  'anna':  dict(head='ColorMedium', hair='#E8C07A', skin='#F6D7C3', base='Hoodie', top='#9CC9EE', acc=None),
  'max':   dict(head='ShortFour', hair='#8B5A2B', skin='#F2CDB4', base='ButtonShirt', top='#CFE3F7', acc=None),
  'liming':dict(head='ShortOne', hair=None, skin='#EBC29B', base='ButtonPocketShirt', top='#F4A259', acc=None),
  'wangfang':dict(head='BangsTwo', hair=None, skin='#F0C8A6', base='Tee', top='#E86A6A', acc=None),
  'zhang': dict(head='GrayShort', hair='#CFCFCF', skin='#E9C3A0', base='ShirtCoat', top='#7A8B99', acc='Glasses'),
  'chen':  dict(head='MediumStraight', hair=None, skin='#EEC6A8', base='BlazerBlackTee', top='#2F4858', acc=None),
}
POSES = {'b': None, 'ex': 'Explaining', 'cf': 'Coffee', 'pd': 'PolkadotJacket', 'tee': 'Tee'}
FACES = ['Smile', 'Calm', 'BigSmile', 'Concerned', 'Awe', 'Serious', 'Cheeky', 'Tired', 'Explaining']

def body(c, pose):
    t = POSES[pose] or c['base']
    o = {'skinColor': c['skin'], 'topColor': c['top']}
    if t == 'BlazerBlackTee': o['blazerColor'] = c['top']
    if t == 'ShirtCoat': o['jacketColor'] = c['top']
    if t == 'Coffee': o['cupColor'] = '#FFFFFF'
    if t == 'Paper': o['paperColor'] = '#FFFFFF'
    return {'type': t, 'options': o}

# рисуем с цветами-метками и заменяем их на CSS-переменные: одна поза — один символ на всех героев
SK, TP, HR = '#FE0001', '#FE0002', '#FE0003'
VARS = {SK: 'var(--sk)', TP: 'var(--tp)', HR: 'var(--hr)'}
def body(t):
    o = {'skinColor': SK, 'topColor': TP}
    if t == 'BlazerBlackTee': o['blazerColor'] = TP
    if t == 'ShirtCoat': o['jacketColor'] = TP
    if t == 'Coffee': o['cupColor'] = '#FFFFFF'
    if t == 'Paper': o['paperColor'] = '#FFFFFF'
    return {'type': t, 'options': o}
BODIES = sorted({c['base'] for c in CAST.values()} | {v for v in POSES.values() if v})
spec = {}
for t in BODIES:
    spec['body_' + t] = {'body': body(t), 'head': {'type': 'Bald', 'options': {}}, 'face': {'type': 'Smile', 'options': {}}}
for k, c in CAST.items():
    s_ = {'body': body('Tee'), 'head': {'type': c['head'], 'options': {'skinColor': SK, 'hairColor': HR}}, 'face': {'type': 'Smile', 'options': {}}}
    if c['acc']: s_['accessory'] = {'type': c['acc'], 'options': {}}
    spec['head_' + k] = s_
for f in FACES:
    spec['face_' + f] = {'body': body('Tee'), 'head': {'type': 'Bald', 'options': {}}, 'face': {'type': f, 'options': {}}}
(TMP / 'cast_spec.json').write_text(json.dumps(spec))
subprocess.check_call(['node', 'render.js', str(TMP / 'cast_spec.json'), str(TMP / 'cast_out.json')], cwd=PEEPS)
out = json.loads((TMP / 'cast_out.json').read_text())

def group(svg, gid):
    """Возвращает (атрибуты, содержимое) группы <g id=gid> с учётом вложенности."""
    m = re.search(r'<g id="%s"([^>]*)>' % gid, svg)
    i, depth = m.end(), 1
    for t in re.finditer(r'<g\b[^>]*?(/?)>|</g>', svg[i:]):
        if t.group(0).startswith('</'): depth -= 1
        elif not t.group(1): depth += 1
        if depth == 0: return m.group(1), svg[i:i + t.start()]
    raise ValueError(gid)

def slim(s):  # целые координаты (холст ~1000 единиц) — файл в 2 раза меньше
    s = re.sub(r'(?<![#\w])(-?\d+)\.(\d)\d*', lambda m: str(round(float(m.group(1) + '.' + m.group(2)))), s)
    for a, b in VARS.items(): s = s.replace(f'"{a}"', f'"{b}"').replace(a, b)
    return re.sub(r'\s+', ' ', s)

sym = []
for key, svg in out.items():
    kind, name = key.split('_', 1)
    if kind == 'face':
        a, inner = group(svg, 'Face'); sym.append(f'<symbol id="f-{name.lower()}" overflow="visible"><g{a}>{inner}</g></symbol>')
    elif kind == 'body':
        a, inner = group(svg, 'Body'); sym.append(f'<symbol id="b-{name.lower()}" overflow="visible"><g{a}>{inner}</g></symbol>')
    else:
        parts = ''.join(f'<g{group(svg, g)[0]}>{group(svg, g)[1]}</g>' for g in ('Hair', 'Beard', 'Accessories'))
        sym.append(f'<symbol id="h-{name}" overflow="visible">{parts}</symbol>')
svg = ('<svg xmlns="http://www.w3.org/2000/svg">\n<!-- Open Peeps by Pablo Stanley, CC0 (openpeeps.com); rendered with @opeepsfun/open-peeps (MIT) -->\n'
       + '\n'.join(slim(x) for x in sym) + '\n</svg>\n')
(ROOT / 'img').mkdir(exist_ok=True)
(ROOT / 'img' / 'cast.svg').write_text(svg)
cast = {k: {'sk': c['skin'], 'tp': c['top'], 'hr': c['hair'] or '#2B2B2B', 'base': c['base'].lower()} for k, c in CAST.items()}
print('img/cast.svg', len(svg), 'байт'); print('CAST =', json.dumps(cast))
