"""Alignement forcé CTC (Viterbi) : place chaque caractère d'une transcription dans des émissions de modèle acoustique."""
import numpy as np

NEG = -1e30


def aligner_ctc(logp, cible, blanc=0):
    """logp : (T, C) log-probabilités ; cible : liste d'indices (sans blanc).
    Retourne (debuts, fins, probas) par caractère, en indices de trames (fin exclue)."""
    T = logp.shape[0]
    L = len(cible)
    if L == 0:
        return [], [], []
    S = 2 * L + 1
    ext = np.full(S, blanc, dtype=np.int64)
    ext[1::2] = cible
    repetes = int(np.sum(np.asarray(cible[1:]) == np.asarray(cible[:-1]))) if L > 1 else 0
    if T < L + repetes:
        raise ValueError("audio trop court pour la transcription (%d trames pour %d caractères)" % (T, L))
    saut = np.zeros(S, dtype=bool)
    saut[2:] = (ext[2:] != blanc) & (ext[2:] != ext[:-2])
    dp = np.full(S, NEG)
    dp[0] = logp[0, blanc]
    dp[1] = logp[0, ext[1]]
    retour = np.zeros((T, S), dtype=np.int8)
    for t in range(1, T):
        b = np.empty(S); b[0] = NEG; b[1:] = dp[:-1]
        c = np.full(S, NEG); c[2:] = dp[:-2]; c = np.where(saut, c, NEG)
        piles = np.stack((dp, b, c))
        idx = piles.argmax(axis=0)
        dp = piles[idx, np.arange(S)] + logp[t, ext]
        retour[t] = idx
    s = S - 1 if (S < 2 or dp[S - 1] >= dp[S - 2]) else S - 2
    etats = np.empty(T, dtype=np.int64)
    for t in range(T - 1, -1, -1):
        etats[t] = s
        s -= int(retour[t, s])
    debuts = [None] * L
    fins = [None] * L
    somme = [0.0] * L
    nb = [0] * L
    for t in range(T):
        s = etats[t]
        if s % 2 == 1:
            k = (s - 1) // 2
            if debuts[k] is None:
                debuts[k] = t
            fins[k] = t + 1
            somme[k] += float(np.exp(logp[t, ext[s]]))
            nb[k] += 1
    probas = [somme[k] / nb[k] if nb[k] else 0.0 for k in range(L)]
    return debuts, fins, probas
