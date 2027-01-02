#!/usr/bin/env python3
"""Savoir de l'espace de débats, reconstruit à chaque publication à partir des seuls sites Islam du Coran.
1. Site principal : la traduction de assets/lab/sN.json est réalignée sur _data/verses.
2. Sous-domaines : le texte de leurs pages est extrait vers assets/lab/freres.json.
(Les études du site principal sont trouvées par Pagefind.) Rien ne vient des visiteurs."""
import glob, html, json, os, re, subprocess, tempfile, yaml

# Un nouveau sous-domaine = une ligne ici.
FRERES = ["coranvshadith", "coranvsfatwa", "coranvssoufisme", "coranvsroquiya"]
OUTILS = {"assistant", "atelier", "laboratoire", "recherche", "frequentation"}

def versets():
    fr = {}
    for f in glob.glob("_data/verses/s*.yml"):
        for e in yaml.safe_load(open(f, encoding="utf8")) or []:
            m = re.match(r"S\.(\d+):(\d+)$", str(e.get("ref", "")))
            if m: fr[(m[1], m[2])] = e.get("trad", "")
    n = 0
    for f in glob.glob("assets/lab/s*.json"):
        s = re.search(r"s(\d+)\.json$", f)[1]
        d = json.load(open(f, encoding="utf8"))
        for v, x in d.items():
            new = fr.get((s, v), "")
            if x.get("fr", "") != new: x["fr"] = new; n += 1
        json.dump(d, open(f, "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
    print(n, "traductions réalignées")

def texte(h):
    return " ".join(html.unescape(re.sub(r"<[^>]+>", " ", h)).split())

def passages(hote, fichier):
    s = open(fichier, encoding="utf8").read()
    t = re.search(r"<title>(.*?)</title>", s, re.S)
    titre = texte(t[1]) if t else hote
    s = re.sub(r"<!--.*?-->", " ", s, flags=re.S)
    s = re.sub(r"<(head|script|style|nav|header|footer|button|select)\b.*?</\1>", " ", s, flags=re.S | re.I)
    nom = os.path.basename(fichier)
    base = f"https://{hote}/" + ("" if nom == "index.html" else nom)
    ancre = ""
    for bloc in re.split(r"(?=<(?:h[1-3]|section|article)\b)", s):
        m = re.match(r"<[^>]*\bid=\"([^\"]+)\"", bloc)
        if m: ancre = "#" + m[1]
        mots, morceau = texte(bloc).split(), ""
        for mot in mots + [None]:
            if mot is None or len(morceau) + len(mot) > 900:
                if len(morceau) > 80: yield {"u": base + ancre, "t": titre, "x": morceau.strip()}
                morceau = ""
            if mot: morceau += mot + " "

def freres():
    out = []
    with tempfile.TemporaryDirectory() as tmp:
        for nom in FRERES:
            d = os.path.join(tmp, nom)
            r = subprocess.run(["git", "clone", "-q", "--depth", "1", f"https://github.com/Makhuwcoder/{nom}.git", d])
            if r.returncode:
                print(f"::warning::{nom} inaccessible : absent du savoir de l'agent pour cette publication"); continue
            hote = open(os.path.join(d, "CNAME"), encoding="utf8").read().strip()
            avant = len(out)
            for f in sorted(glob.glob(d + "/*.html")):
                if os.path.basename(f)[:-5] not in OUTILS: out += passages(hote, f)
            print(hote, len(out) - avant, "passages")
    json.dump(out, open("assets/lab/freres.json", "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))

versets()
freres()
