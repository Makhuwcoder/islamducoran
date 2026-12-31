import os, sys, numpy as np
sys.path.insert(0, os.path.dirname(__file__))
import aligner

ar = "الْيَوْمَ أَكْمَلْتُ لَكُمْ ۚ دِينَكُمْ"
mots = aligner.mots_du_verset(ar)
print("mots", len(mots), [aligner.romaniser(m) for m in mots])
assert len(mots) == 4
alpha = "-aieonutsrmkldghybpwcvjzfq'x"
dico = {c: i for i, c in enumerate(alpha)}
T, sec = 400, 0.02
E = np.full((T, len(dico)), -9.0); E[:, 0] = -0.02
vrai, t = [], 10
for m in mots:
    r = [c for c in aligner.romaniser(m) if c in dico]
    deb = t
    prev = None
    for c in r:
        if c == prev: t += 2                      # CTC : un blanc entre deux lettres identiques
        E[t:t + 3, :] = -9.0; E[t:t + 3, dico[c]] = -0.02; t += 3; prev = c
    vrai.append((deb * sec, t * sec)); t += 6
E = (E - np.logaddexp.reduce(E, axis=1, keepdims=True)).astype(np.float32)
w, conf = aligner.horodater(mots, E, int(T * sec * aligner.SR), dico)
ok = all(abs(w[2 * i] - vrai[i][0]) <= 0.04 and abs(w[2 * i + 1] - vrai[i][1]) <= 0.04 for i in range(len(mots)))
print("w", w, "conf", conf, "vrai", [(round(a, 2), round(b, 2)) for a, b in vrai])
print("OK" if ok else "ECHEC"); sys.exit(0 if ok else 1)
