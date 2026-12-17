#!/usr/bin/env python3
"""Aggiorna js/views.js con le visualizzazioni attuali di tutti i video in js/artists.js.
Uso: python3 tools/update-views.py"""
import re, json, datetime, pathlib, urllib.request

root = pathlib.Path(__file__).resolve().parent.parent
ids = re.findall(r'id:\s*"([\w-]{11})"', (root / "js/artists.js").read_text())
# valori della volta prima: se YouTube non risponde per un video si tiene quello vecchio
old = {}
views_file = root / "js/views.js"
if views_file.exists():
    m = re.search(r"window\.VIEWS\s*=\s*(\{.*?\});", views_file.read_text(), re.S)
    if m:
        old = json.loads(m.group(1))

views, failed = {}, []
for vid in dict.fromkeys(ids):
    n = None
    try:
        req = urllib.request.Request("https://www.youtube.com/watch?v=" + vid,
                                     headers={"User-Agent": "Mozilla/5.0", "Accept-Language": "en-US"})
        html = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
        m = re.search(r'"viewCount":"(\d+)"', html)
        if m:
            n = int(m.group(1))
    except Exception as e:
        print(vid, "errore:", e)
    if n is None:
        failed.append(vid)
        if vid in old:
            n = old[vid]
    if n is not None:
        views[vid] = max(n, old.get(vid, 0))  # le visualizzazioni non scendono mai
    print(vid, n if n is not None else "non trovato")

# se YouTube ha bloccato quasi tutte le richieste non si tocca niente
if len(failed) > len(ids) / 2:
    raise SystemExit("YouTube non ha risposto per %d video su %d: nessun file aggiornato." % (len(failed), len(dict.fromkeys(ids))))

out = ("/* Visualizzazioni YouTube per video. Generato da tools/update-views.py, non modificare a mano. */\n"
       "window.VIEWS_UPDATED = %s;\nwindow.VIEWS = %s;\n") % (
    json.dumps(datetime.date.today().isoformat()), json.dumps(views, indent=2))
(root / "js/views.js").write_text(out)
print("Totale:", sum(views.values()))

# Classifica settimanale "I più visti" (js/ranking.js): una fotografia a settimana dei 10 video più visti
# nelle ultime 4 settimane, con le visualizzazioni di quel giorno (servono a calcolare le settimane dopo).
# Se l'ultima fotografia ha meno di 7 giorni viene aggiornata, altrimenti se ne aggiunge una nuova:
# così la home confronta sempre la settimana in corso con quella prima.
rank_file = root / "js/ranking.js"
history = []
if rank_file.exists():
    m = re.search(r"window\.RANKING\s*=\s*(\[.*\]);", rank_file.read_text(), re.S)
    if m:
        history = json.loads(m.group(1))
today = datetime.date.today()
# Power Ranking: conta le visualizzazioni fatte nelle ultime 4 settimane. Ogni fotografia si salva le
# visualizzazioni di tutti i video; la base è quella di circa 4 settimane fa (o la più vecchia, se lo storico
# è più corto, purché di almeno 7 giorni). Senza base si usano le visualizzazioni totali.
def age(x): return (today - datetime.date.fromisoformat(x["week"])).days
snaps = [x for x in history if x.get("views") and age(x) >= 7]
old4 = [x for x in snaps if age(x) >= 28]
base = old4[-1] if old4 else (snaps[0] if snaps else None)
def gain(kv):
    vid, n = kv
    return max(0, n - base["views"].get(vid, 0)) if base else n
top = [vid for vid, _ in sorted(views.items(), key=lambda kv: (-gain(kv), -kv[1]))[:10]]
snap = {"week": today.isoformat(), "top": top, "views": views}
if history and (today - datetime.date.fromisoformat(history[-1]["week"])).days < 7:
    snap["week"] = history[-1]["week"]
    # la fotografia della settimana tiene le visualizzazioni del giorno in cui è stata fatta:
    # sono la base per contare le 4 settimane successive
    if history[-1].get("views"):
        snap["views"] = history[-1]["views"]
    history[-1] = snap
else:
    history.append(snap)
# si tengono le ultime 52 settimane; le voci "seed" (aggiunte a mano: da quando un video è al n.1) restano sempre
seeds = [x for x in history if x.get("seed")]
history = seeds + [x for x in history if not x.get("seed")][-52:]
rank_file.write_text("/* Classifica settimanale dei video più visti. Generato da tools/update-views.py, non modificare a mano. */\n"
                     "window.RANKING = " + json.dumps(history, indent=2) + ";\n")
print("Classifica:", ", ".join(top[:5]))
