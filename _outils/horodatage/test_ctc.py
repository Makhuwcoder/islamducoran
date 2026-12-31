import numpy as np, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from ctc import aligner_ctc

rng = np.random.default_rng(1)
C = 8
cible = [3, 5, 5, 2, 7, 1, 4]            # contient une répétition (5,5)
# vérité terrain : trames de départ de chaque caractère, avec des blancs entre
vrai = [(4, 9), (12, 16), (19, 24), (24, 30), (34, 40), (40, 47), (50, 55)]
T = 60
E = np.full((T, C), -8.0)
E[:, 0] = -0.05                           # blanc par défaut
for (a, z), c in zip(vrai, cible):
    E[a:z, :] = -8.0
    E[a:z, c] = -0.05
E += rng.normal(0, 0.3, E.shape)
E = E - np.logaddexp.reduce(E, axis=1, keepdims=True)
d, f, p = aligner_ctc(E.astype(np.float32), cible)
ok = all(abs(d[i] - vrai[i][0]) <= 1 and abs(f[i] - vrai[i][1]) <= 1 for i in range(len(cible)))
print("debuts", d, "fins", f)
print("probas mini", round(min(p), 2))
print("OK" if ok else "ECHEC")
sys.exit(0 if ok else 1)
