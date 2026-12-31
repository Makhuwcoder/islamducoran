#!/usr/bin/env python3
"""Répartit les sourates demandées en lots de taille comparable ; imprime la matrice JSON pour GitHub Actions."""
import json, re, sys, os

spec, donnees = sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "assets/lab/v"
LOT = int(sys.argv[3]) if len(sys.argv) > 3 else 520
res = []
for part in re.split(r"[,\s]+", spec.strip()):
    if part:
        a, _, b = part.partition("-")
        res += range(int(a), int(b or a) + 1)
res = [s for s in res if 1 <= s <= 114]
lots, cur, n = [], [], 0
for s in res:
    k = max(e["z"] for e in json.load(open(os.path.join(donnees, "s%d.json" % s), encoding="utf-8")))
    if cur and n + k > LOT:
        lots.append(cur); cur, n = [], 0
    cur.append(s); n += k
if cur:
    lots.append(cur)
print(json.dumps([{"id": "%d-%d" % (l[0], l[-1]), "sourates": ",".join(map(str, l))} for l in lots]))
