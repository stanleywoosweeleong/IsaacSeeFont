#!/usr/bin/env python3
"""Build index.html from src/ (python3 build.py). Fonts are in fonts/, Bible text in text/."""
import json,os,re,base64
from pathlib import Path
r=Path(__file__).parent;j=lambda n:json.loads((r/"src"/n).read_text(encoding="utf-8"));t=lambda n:(r/"src"/n).read_text(encoding="utf-8")
U="https://stanleywoosweeleong.github.io/IsaacSeeFont/";d=j("data.json");dump=lambda o:json.dumps(o,ensure_ascii=False,separators=(",",":"))
for k,p in d["pens"].items():p["size"]=os.path.getsize(r/f"fonts/{k}-{p['ver']}.woff2");p["pdf"]=os.path.getsize(r/f"pdf/{k}-{p['ver']}.bin")
js=t("app.js");assert js.count("__PDF__")==1;js=js.replace("__PDF__",t("pdf.js"))
for a,b in {"__PENS__":d["pens"],"__NAMES__":d["names"],"__CHAPS__":d["chaps"],"__T2S__":d["t2s"],"__CRED__":d["cred"],"__LINES__":d["lines"],"__TSIZE__":os.path.getsize(r/"text/cuvs-6.txt")}.items():
    assert js.count(a)==1,a
    js=js.replace(a,dump(b))
h=t("template.html")
for a,b in {"__JS__":js,"__QR__":t("qr.svg"),"__MARK__":t("mark.b64"),"__ICON__":"data:image/png;base64,"+base64.b64encode((r/"icons/isaac-see-bible-favicon-96.png").read_bytes()).decode()}.items():
    assert a in h,a
    h=h.replace(a,b)
head=f'''<!DOCTYPE html>
<html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no%s">
<title>施明思手书圣经</title>
<meta name="claude:search" content="The whole Chinese Bible (Chinese Union Version, simplified characters) set in the handwriting of Elder Isaac See, made from his fountain-pen copy of the Gospel of John. Read top to bottom from the right or left to right, find a chapter or word, and share a verse.">
<meta name="description" content="用施明思长老的手书读整本圣经，可竖排或横排。免费，可离线。Woo Brothers 制作。">
'''
live=f'''<meta name="theme-color" content="#231A15"><meta property="og:type" content="website"><meta property="og:url" content="{U}"><meta property="og:site_name" content="施明思手书圣经"><meta property="og:title" content="施明思手书圣经"><meta property="og:description" content="用施明思长老的手书读整本圣经，可竖排或横排。"><meta property="og:image" content="{U}icons/isaac-see-bible-preview.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" type="image/png" href="icons/isaac-see-bible-favicon-96.png"><link rel="apple-touch-icon" href="icons/isaac-see-bible-apple-touch-icon.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="施明思手书圣经">
'''
(r/"index.html").write_text(head%", viewport-fit=cover"+live+"</head><body>\n"+h+"</body></html>\n",encoding="utf-8")
(r/"preview.html").write_text(head%""+"</head><body>\n"+h+"</body></html>\n",encoding="utf-8")
print(len(h))
