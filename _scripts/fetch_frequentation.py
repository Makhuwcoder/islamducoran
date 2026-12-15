#!/usr/bin/env python3
"""Récupère les statistiques publiques (lien de partage Umami) et écrit _data/frequentation.json.
Ne fait jamais échouer le build : en cas d'erreur, la page affiche « données en cours de collecte »."""
import json, re, sys, time, datetime, urllib.request, urllib.error, urllib.parse, yaml

BASE = "https://cloud.umami.is/analytics/eu"
cfg = yaml.safe_load(open("_config.yml", encoding="utf8"))
SHARE = (cfg.get("umami_share_id") or "").strip()
OUT = "_data/frequentation.json"
if not SHARE:
    print("umami_share_id vide : rien à récupérer"); sys.exit(0)

def get(path, token=None, **params):
    url = BASE + path + ("?" + urllib.parse.urlencode(params) if params else "")
    req = urllib.request.Request(url, headers={"User-Agent": "islamducoran-stats", **({"x-umami-share-token": token, "x-umami-share-context": "1"} if token else {})})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.loads(r.read().decode("utf8"))
    except urllib.error.HTTPError as e:
        print("::warning::HTTP %s sur %s : %s" % (e.code, path, e.read()[:200].decode("utf8", "replace")))
        raise

def val(x):
    return x.get("value", 0) if isinstance(x, dict) else (x or 0)

def safe(fn, default=None):
    try: return fn()
    except Exception as e:
        print("::warning::échec appel : %s" % e); return default

try:
    sh = get(f"/api/share/{SHARE}")
    wid, tok = sh["websiteId"], sh["token"]
except Exception as e:
    print("::warning::Lien de partage inaccessible : %s" % e); sys.exit(0)

now = int(time.time() * 1000)
day = 86400000
data = {"genere": datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC"), "periodes": {}}
for key, days, unit in (("7j", 7, "day"), ("30j", 30, "day"), ("12m", 365, "month")):
    a, b = now - days * day, now
    P = {"startAt": a, "endAt": b}
    st = safe(lambda: get(f"/api/websites/{wid}/stats", tok, **P), {}) or {}
    pv = safe(lambda: get(f"/api/websites/{wid}/pageviews", tok, unit=unit, timezone="Europe/Paris", **P), {}) or {}
    def metric(t, *alts):
        for name in (t,) + alts:
            r = safe(lambda: get(f"/api/websites/{wid}/metrics", tok, type=name, limit=10, **P))
            if isinstance(r, list): return r[:10]
        return []
    ev = metric("event")
    def docs(ev_name):
        for prm in ("eventName", "event"):
            r = safe(lambda: get(f"/api/websites/{wid}/event-data/values", tok, propertyName="document", **{prm: ev_name}, **P))
            if isinstance(r, list): return {i.get("value"): i.get("total", 0) for i in r}
        return {}
    lec, dl = docs("Lecture"), docs("Telechargement")
    rows = [{"nom": n, "lectures": lec.get(n, 0), "telechargements": dl.get(n, 0)} for n in set(lec) | set(dl)]
    rows.sort(key=lambda r: -(r["lectures"] + r["telechargements"]))
    visits = val(st.get("visits")) or 0
    data["periodes"][key] = {
        "visiteurs": val(st.get("visitors")), "visites": visits, "pages_vues": val(st.get("pageviews")),
        "duree": int((val(st.get("totaltime")) / visits)) if visits else 0,
        "serie": {"pages": pv.get("pageviews", []), "visiteurs": pv.get("sessions", [])},
        "pages": metric("path", "url"), "sources": metric("referrer"), "pays": metric("country"),
        "appareils": metric("device"), "navigateurs": metric("browser"),
        "evenements": {e.get("x"): e.get("y") for e in ev},
        "documents": rows[:10],
    }
json.dump(data, open(OUT, "w", encoding="utf8"), ensure_ascii=False)
print("::notice::écrit %s (visiteurs 30j = %s)" % (OUT, data["periodes"]["30j"]["visiteurs"]))
