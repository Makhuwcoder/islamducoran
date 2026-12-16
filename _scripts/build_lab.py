#!/usr/bin/env python3
"""Génère les données du Laboratoire linguistique (assets/lab/*.json) à partir de
quran-morphology.txt (fork du Quranic Arabic Corpus v0.4, mustafa0x/quran-morphology).
Usage : python3 _scripts/build_lab.py /chemin/quran-morphology.txt"""
import json, re, sys, os, glob, collections, yaml

SRC = sys.argv[1]
OUT = "assets/lab"
os.makedirs(OUT, exist_ok=True)
DIAC = re.compile("[ً-ٰٟۖ-ۭـ]")
def norm(t):
    t = DIAC.sub("", t)
    return t.translate(str.maketrans({"ٱ":"ا","أ":"ا","إ":"ا","آ":"ا","ى":"ي","ؤ":"و","ئ":"ي"}))

words = collections.OrderedDict()   # (s,v,w) -> {"forms":[], "root":"", "lem":""}
for line in open(SRC, encoding="utf8"):
    line = line.rstrip("\n")
    if not line: continue
    loc, form, pos, feat = line.split("\t")
    s, v, w, seg = loc.split(":")
    d = words.setdefault((int(s), int(v), int(w)), {"f": [], "root": "", "lem": "", "pos": ""})
    d["f"].append(form)
    m = re.search(r"ROOT:([^|]+)", feat)
    if m: d["root"] = m.group(1)
    m = re.search(r"LEM:([^|]+)", feat)
    if m and pos != "P" and not d["lem"]: d["lem"] = m.group(1)
    if pos in ("V", "N") and not d["pos"]: d["pos"] = pos

# --- données par sourate ---
fr = {}
for f in glob.glob("_data/verses/s*.yml"):
    for e in yaml.safe_load(open(f, encoding="utf8")) or []:
        m = re.match(r"S\.(\d+):(\d+)$", str(e.get("ref", "")))
        if m: fr[(int(m[1]), int(m[2]))] = e.get("trad", "")
bys = collections.defaultdict(lambda: collections.defaultdict(list))
for (s, v, w), d in words.items():
    bys[s][v].append(["".join(d["f"]), d["root"], d["lem"]])
for s, vs in bys.items():
    obj = {str(v): {"w": ws, "fr": fr.get((s, v), "")} for v, ws in vs.items()}
    json.dump(obj, open(f"{OUT}/s{s}.json", "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))

# --- occurrences par racine ---
occ = collections.defaultdict(lambda: collections.defaultdict(list))
for (s, v, w), d in words.items():
    if d["root"]:
        occ[d["root"]][d["lem"] or "—"].append(f"{s}:{v}:{w}")
occ_out = {r: {l: " ".join(x) for l, x in sorted(ls.items(), key=lambda kv: -len(kv[1]))} for r, ls in occ.items()}
json.dump(occ_out, open(f"{OUT}/occ.json", "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))

# --- formes (mot sans voyelles / lemme -> racines) ---
forms = collections.defaultdict(set)
for d in words.values():
    if d["root"]:
        forms[norm("".join(d["f"]))].add(d["root"])
        if d["lem"]: forms[norm(d["lem"])].add(d["root"])
json.dump({k: sorted(v) for k, v in forms.items()}, open(f"{OUT}/forms.json", "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))

# --- études liées (champ racine du front matter) ---
et = collections.defaultdict(list)
for f in glob.glob("_etudes/*.md"):
    txt = open(f, encoding="utf8").read()
    m = re.match(r"---\n(.*?)\n---", txt, re.S)
    if not m: continue
    try: fm = yaml.safe_load(m.group(1))
    except Exception: continue
    for r in re.split(r"[·,/]", str(fm.get("racine") or "")):
        key = norm(re.sub(r"[\s\-–]", "", r))
        if len(key) >= 3:
            et[key].append([fm.get("title", ""), "/etudes/" + os.path.basename(f)[:-3] + "/"])
json.dump(et, open(f"{OUT}/etudes.json", "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
print("mots", len(words), "racines", len(occ), "formes", len(forms), "racines liées à des études", len(et))
