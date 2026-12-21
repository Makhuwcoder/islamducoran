#!/usr/bin/env python3
"""Récupère les réponses publiées (service Questions) et écrit une page par réponse dans _faq/.
N'interrompt jamais la construction du site : en cas d'échec, les pages existantes sont conservées."""
import json, re, sys, urllib.request, pathlib

racine = pathlib.Path(__file__).resolve().parent.parent
cfg = (racine / "_config.yml").read_text(encoding="utf-8")
m = re.search(r'^questions_api_url:\s*"([^"]+)"', cfg, re.M)
if not m:
    print("sync_faq : pas d'adresse de service, rien à faire."); sys.exit(0)
try:
    req = urllib.request.Request(m.group(1).rstrip("/") + "/api/reponses", headers={"User-Agent": "islamducoran-build"})
    data = json.load(urllib.request.urlopen(req, timeout=30))
except Exception as e:
    print("sync_faq : service injoignable (%s), pages non mises à jour." % e); sys.exit(0)

dossier = racine / "_faq"
dossier.mkdir(exist_ok=True)
for f in dossier.glob("*.md"):
    f.unlink()
n = 0
for r in data.get("reponses", []):
    slug = r["slug"]
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", slug):
        continue
    lab = data["categories"].get(r["categorie"], r["categorie"])
    fm = ["---", "title: " + json.dumps(r["question"], ensure_ascii=False),
          "categorie: " + json.dumps(lab, ensure_ascii=False),
          "date: " + r["publie_le"], "maj: " + (r.get("maj_le") or r["publie_le"]), "---", ""]
    (dossier / (slug + ".md")).write_text("\n".join(fm) + r["reponse"].strip() + "\n", encoding="utf-8")
    n += 1
print("sync_faq : %d réponse(s) écrite(s)." % n)
