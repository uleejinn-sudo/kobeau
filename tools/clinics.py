# -*- coding: utf-8 -*-
"""Rebuild src/clinics-data.js from the HIRA open-data zip.
Source: data.go.kr dataset 15051059 (건강보험심사평가원 전국 병의원 및 약국 현황), published quarterly.
Usage: python3 -I tools/clinics.py <downloaded.zip> <as-of date YYYY-MM-DD>
The zip holds CSV files in cp949: the first is the facility list, and one lists departments per facility.
"""
import zipfile, io, csv, json, collections, re, sys, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
z = zipfile.ZipFile(sys.argv[1]); asof = sys.argv[2]
assert re.match(r'^\d{4}-\d\d-\d\d$', asof)
def rows(info):
    r = csv.reader(io.TextIOWrapper(z.open(info), encoding='cp949', errors='replace')); h = next(r)
    for x in r: yield dict(zip(h, x))
def find(*cols):
    for i in z.infolist():
        h = next(csv.reader(io.TextIOWrapper(z.open(i), encoding='cp949', errors='replace')))
        if all(c in h for c in cols): return i
    raise SystemExit('no CSV with columns %s' % (cols,))
fac = find('요양기관명', '종별코드명', '좌표(X)'); dept = find('진료과목코드명', '과목별 전문의수')
BR = ('데이뷰', '세라미크')   # these two brands are listed nationwide, everything else Seoul only
base = {}
for d in rows(fac):
    if d['종별코드명'] not in ('의원', '병원'): continue
    if d['시도코드명'] == '서울' or any(b in d['요양기관명'] for b in BR): base[d['암호화요양기호']] = d
dep = collections.defaultdict(dict)
for d in rows(dept):
    k = d['암호화요양기호']
    if k in base and d['진료과목코드명'] in ('피부과', '성형외과'):
        try: n = int(d['과목별 전문의수'] or 0)
        except ValueError: n = 0
        dep[k][d['진료과목코드명']] = n
out = []
for k, d in base.items():
    v = dep.get(k, {})
    if not v and not any(b in d['요양기관명'] for b in BR): continue
    addr = re.sub(r'^서울특별시\s+', '', d['주소']).strip()
    if d['시도코드명'] == '서울': gu = d['시군구코드명']
    else:
        t = d['주소'].split(' '); gu = d['시도코드명'].replace('전남광주', '광주') + ' ' + (t[1] if len(t) > 1 else '')
    hp = d['병원홈페이지'].strip()
    if not re.match(r'^https?://[^\s"\'<>]+$', hp): hp = ''
    try: x = round(float(d['좌표(X)']), 5); y = round(float(d['좌표(Y)']), 5)
    except ValueError: x = y = 0
    try: docs = int(d['총의사수'] or 0)
    except ValueError: docs = 0
    out.append([d['요양기관명'].strip(), gu, d['읍면동'].strip(), addr, d['전화번호'].strip(), hp, x, y, v.get('피부과', -1), v.get('성형외과', -1), docs])
out.sort(key=lambda r: (-(max(r[8], 0) + max(r[9], 0)), -r[10], r[0]))
js = 'window.KBC=' + json.dumps({'asof': asof, 'src': '건강보험심사평가원 전국 병의원 및 약국 현황', 'rows': out}, ensure_ascii=False, separators=(',', ':')) + ';'
p = os.path.join(R, 'src/clinics-data.js')
old = open(p, encoding='utf-8').read() if os.path.exists(p) else ''
old_names = {(r[0], r[3]) for r in json.loads(old[old.index('{'):old.rindex('}') + 1].replace('<\\/', '</'))['rows']} if old else set()
new_names = {(r[0], r[3]) for r in out}
open(p, 'w', encoding='utf-8').write(js.replace('</', '<\\/'))
print('%d clinics (was %d): +%d new, -%d gone' % (len(out), len(old_names), len(new_names - old_names), len(old_names - new_names)))
for n in sorted(new_names - old_names)[:40]: print('  +', n[0], '|', n[1])
