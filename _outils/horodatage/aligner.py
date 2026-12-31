#!/usr/bin/env python3
"""Horodatage mot à mot de la récitation (Husary, fichiers everyayah) par alignement forcé.

Modèle : MMS_FA de torchaudio (Meta, alignement forcé multilingue). Texte : l'arabe affiché sur le site
(assets/lab/v/sN.json), un mot = un segment séparé par des espaces et portant au moins une lettre
(même découpage que le site). Sortie : <sortie>/sN.json
   {"s": 5, "v": {"3": {"d": 48.62, "c": 0.83, "w": [début0, fin0, début1, fin1, ...]}}}
d = durée du fichier (s), c = confiance moyenne (0 à 1), w = secondes arrondies au centième.
"""
import argparse, json, os, re, subprocess, sys, time, unicodedata, urllib.request
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ctc import aligner_ctc

URL = "https://everyayah.com/data/Husary_128kbps/%03d%03d.mp3"
SR = 16000


def mots_du_verset(ar):
    """Mots tels que le site les compte : segments sans espace contenant au moins une lettre."""
    return [m for m in re.findall(r"\S+", ar) if any(unicodedata.category(c).startswith("L") for c in m)]


_uroman = None


def romaniser(mot):
    global _uroman
    if _uroman is None:
        import uroman
        _uroman = uroman.Uroman()
    r = _uroman.romanize_string(mot, lcode="ara").lower()
    return re.sub(r"[^a-z']", "", r)


def horodater(mots, logp, n_echantillons, dico):
    """mots : mots arabes ; logp : (T, C) ; dico : caractère → indice. Retourne (w, confiance)."""
    T = logp.shape[0]
    chars, borne = [], []                       # borne[i] = (premier, dernier+1) dans chars, ou None
    for m in mots:
        r = [c for c in romaniser(m) if c in dico]
        if r:
            borne.append((len(chars), len(chars) + len(r)))
            chars.extend(r)
        else:
            borne.append(None)
    d, f, p = aligner_ctc(logp, [dico[c] for c in chars])
    sec = n_echantillons / SR / T
    w, prec, probas = [], 0.0, []
    for b in borne:
        if b is None:
            w += [prec, prec]
            continue
        deb, fin = d[b[0]] * sec, f[b[1] - 1] * sec
        w += [deb, fin]
        prec = fin
        probas += p[b[0]:b[1]]
    # les mots sans lettre reconnue prennent l'instant du mot suivant (ou de fin)
    n = len(mots)
    for i in range(n - 1, -1, -1):
        if borne[i] is None:
            w[2 * i] = w[2 * i + 2] if i + 1 < n else w[2 * i]
            w[2 * i + 1] = w[2 * i]
    for i in range(1, len(w)):
        w[i] = max(w[i], w[i - 1])               # monotone
    conf = float(np.mean(probas)) if probas else 0.0
    return [round(x, 2) for x in w], round(conf, 3)


def telecharger(s, v, cache):
    chemin = os.path.join(cache, "%03d%03d.mp3" % (s, v))
    if os.path.exists(chemin) and os.path.getsize(chemin) > 1000:
        return chemin
    os.makedirs(cache, exist_ok=True)
    for essai in range(5):
        try:
            req = urllib.request.Request(URL % (s, v), headers={"User-Agent": "islamducoran-horodatage/1.0"})
            with urllib.request.urlopen(req, timeout=60) as r, open(chemin, "wb") as o:
                o.write(r.read())
            return chemin
        except Exception as e:
            print("   téléchargement %03d%03d : %s (essai %d)" % (s, v, e, essai + 1), flush=True)
            time.sleep(2 + 3 * essai)
    raise RuntimeError("téléchargement impossible %03d%03d" % (s, v))


def decoder(chemin):
    out = subprocess.run(["ffmpeg", "-v", "error", "-i", chemin, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(out, dtype="<f4").copy()


def liste_sourates(spec):
    res = []
    for part in re.split(r"[,\s]+", spec.strip()):
        if not part:
            continue
        a, _, b = part.partition("-")
        res.extend(range(int(a), int(b or a) + 1))
    return [s for s in res if 1 <= s <= 114]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--sourates", required=True)
    ap.add_argument("--donnees", default="assets/lab/v")
    ap.add_argument("--sortie", default="sortie")
    ap.add_argument("--cache", default="audio_cache")
    ap.add_argument("--max-versets", type=int, default=0, help="test : limite par sourate")
    a = ap.parse_args()

    import torch, torchaudio
    torch.set_num_threads(max(1, os.cpu_count() or 1))
    bundle = torchaudio.pipelines.MMS_FA
    modele = bundle.get_model(with_star=False).eval()
    dico = bundle.get_dict(star=None)
    print("modèle chargé ; alphabet :", "".join(sorted(dico)), flush=True)
    os.makedirs(a.sortie, exist_ok=True)

    bilan = []
    for s in liste_sourates(a.sourates):
        entrees = json.load(open(os.path.join(a.donnees, "s%d.json" % s), encoding="utf-8"))
        res, t0, faits = {}, time.time(), 0
        for e in entrees:
            if e["a"] != e["z"]:
                continue                          # versets groupés : pas de texte par verset
            v = e["a"]
            if a.max_versets and faits >= a.max_versets:
                break
            mots = mots_du_verset(e["ar"])
            if not mots:
                continue
            try:
                x = decoder(telecharger(s, v, a.cache))
                wav = torch.from_numpy(x)[None, :]
                wav = (wav - wav.mean()) / (wav.std() + 1e-7)
                with torch.inference_mode():
                    em, _ = modele(wav)
                    logp = torch.log_softmax(em[0], dim=-1).numpy()
                w, conf = horodater(mots, logp, len(x), dico)
                res[str(v)] = {"d": round(len(x) / SR, 2), "c": conf, "w": w}
                bilan.append((s, v, conf, len(x) / SR))
            except Exception as err:
                print("   ÉCHEC %d:%d : %s" % (s, v, err), flush=True)
            faits += 1
        json.dump({"s": s, "v": res}, open(os.path.join(a.sortie, "s%d.json" % s), "w", encoding="utf-8"),
                  ensure_ascii=False, separators=(",", ":"))
        confs = [r["c"] for r in res.values()]
        print("sourate %3d : %3d versets en %5.0f s ; confiance moyenne %.2f ; minimale %.2f" %
              (s, len(res), time.time() - t0, np.mean(confs) if confs else 0, min(confs) if confs else 0), flush=True)
    faibles = sorted([b for b in bilan if b[2] < 0.5], key=lambda b: b[2])[:40]
    if faibles:
        print("versets à faible confiance :", ", ".join("%d:%d (%.2f)" % (s, v, c) for s, v, c, _ in faibles))


if __name__ == "__main__":
    main()
