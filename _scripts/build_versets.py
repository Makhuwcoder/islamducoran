#!/usr/bin/env python3
"""Extrait des blocs de traduction (_etudes/trad-sN-blocM.md) les versets (arabe, translittération, traduction)
vers assets/lab/v/sN.json — utilisé par /atelier/ pour insérer les versets à l'identique."""
import re, glob, json, os, collections
pat = re.compile(r'\{% include verset\.html(.*?)%\}', re.S)
def f(b, k):
    m = re.search(r'\b' + k + r'="((?:[^"\\]|\\.)*)"', b); return m.group(1) if m else ""
def clean(t):
    t = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', t)
    t = re.sub(r'\\"([^"\\]*)\\"', r'‹\1›', t).replace('\\"', "'")
    return t.replace('*', '').strip()
out = collections.defaultdict(list)
for fn in sorted(glob.glob('_etudes/trad-s*-bloc*.md')):
    t = open(fn, encoding='utf8').read()
    for m in pat.finditer(t):
        b = m.group(1); ref = f(b, 'ref').strip()
        mm = re.match(r'S\.?(\d+):(\d+)(?:[-–](\d+))?$', ref)
        if not mm: continue
        s, a = int(mm[1]), int(mm[2]); z = int(mm[3] or mm[2])
        out[s].append({"a": a, "z": z, "ar": f(b, 'ar'), "trl": clean(f(b, 'trl')), "trad": clean(f(b, 'trad'))})
os.makedirs('assets/lab/v', exist_ok=True)
for s, L in out.items():
    L.sort(key=lambda x: (x["a"], x["z"]))
    json.dump(L, open(f'assets/lab/v/s{s}.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'sourates,', sum(len(v) for v in out.values()), 'blocs')
