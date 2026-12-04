# -*- coding: utf-8 -*-
"""Build index.html from src/ and data/prices.json.  Usage: python3 tools/build.py"""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda p: open(os.path.join(R, p), encoding='utf-8').read()
P = json.loads(rd('data/prices.json'))
ORDER = ['ulthera', 'thermage', 'shurink', 'rejuran', 'botox', 'onda', 'xerf', 'oligio', 'inmode', 'juvelook', 'potenza', 'pico', 'radiesse']
KEYS = ('s', 'c', 'b', 't', 'o', 'v', 'vat', 'cond', 'u')
rows = []
for r in P['rows']:
    assert r['t'] in ORDER, r
    assert r['s'] in ('hp', 'gu') and r['vat'] in ('i', 'e', 'u'), r
    assert isinstance(r['v'], int) and r['v'] > 0 and r['u'].startswith('http'), r
    o = {k: r[k] for k in KEYS}
    if r.get('f'): o['f'] = 1
    rows.append(o)
rows.sort(key=lambda r: (ORDER.index(r['t']), r['o'], r['v']))
js = "window.KBP={asof:'%s',rows:[\n" % P['asof'] + ',\n'.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) for r in rows) + "\n]};\n"
s = rd('src/kobeau.src.html')
for ph, txt in (('/*I18N*/', rd('src/i18n.js')), ('/*CLINICS*/', rd('src/clinics-data.js')), ('/*PRICES*/', js)):
    assert s.count(ph) == 1, ph
    s = s.replace(ph, txt.replace('</', '<\\/'))
open(os.path.join(R, 'index.html'), 'w', encoding='utf-8').write(s)
print('built index.html: %d chars, %d price rows, %d clinics, as of %s' % (len(s), len(rows), len({(r['c'], r['b']) for r in rows}), P['asof']))
