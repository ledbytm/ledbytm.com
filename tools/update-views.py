#!/usr/bin/env python3
"""Aggiorna js/views.js con le visualizzazioni attuali di tutti i video in js/artists.js.
Uso: python3 tools/update-views.py"""
import re, json, datetime, pathlib, urllib.request

root = pathlib.Path(__file__).resolve().parent.parent
ids = re.findall(r'id:\s*"([\w-]{11})"', (root / "js/artists.js").read_text())
views = {}
for vid in dict.fromkeys(ids):
    req = urllib.request.Request("https://www.youtube.com/watch?v=" + vid,
                                 headers={"User-Agent": "Mozilla/5.0", "Accept-Language": "en-US"})
    html = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "ignore")
    m = re.search(r'"viewCount":"(\d+)"', html)
    if m:
        views[vid] = int(m.group(1))
    print(vid, views.get(vid, "non trovato"))

out = ("/* Visualizzazioni YouTube per video. Generato da tools/update-views.py, non modificare a mano. */\n"
       "window.VIEWS_UPDATED = %s;\nwindow.VIEWS = %s;\n") % (
    json.dumps(datetime.date.today().isoformat()), json.dumps(views, indent=2))
(root / "js/views.js").write_text(out)
print("Totale:", sum(views.values()))
