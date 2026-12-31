#!/usr/bin/env python3
"""Build the font installer (python3 install/build.py). files/*.ttf are the fonts; the
iPhone profiles in files/*.mobileconfig and index.html are made here."""
import json,uuid,base64
from pathlib import Path
import qrcode
from fontTools.ttLib import TTFont
from fontTools import subset
r=Path(__file__).parent;top=r.parent;U="https://stanleywoosweeleong.github.io/IsaacSeeFont/install/"
F={"isaac":"IsaacSee"}
MV={"isaac":3}   # number in more/<key>-<n>.woff2: raise it when that font changes
TPL='''<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>PayloadContent</key><array><dict>
<key>Font</key><data>@DATA@</data>
<key>Name</key><string>@NAME@</string>
<key>PayloadDisplayName</key><string>@NAME@</string>
<key>PayloadIdentifier</key><string>@ID@.font</string>
<key>PayloadType</key><string>com.apple.font</string>
<key>PayloadUUID</key><string>@U1@</string>
<key>PayloadVersion</key><integer>1</integer>
</dict></array>
<key>PayloadDescription</key><string>这个描述文件只有一套字体，没有其他设置。</string>
<key>PayloadDisplayName</key><string>@NAME@</string>
<key>PayloadIdentifier</key><string>@ID@</string>
<key>PayloadOrganization</key><string>Woo Brothers</string>
<key>PayloadRemovalDisallowed</key><false/>
<key>PayloadType</key><string>Configuration</string>
<key>PayloadUUID</key><string>@U2@</string>
<key>PayloadVersion</key><integer>1</integer>
</dict></plist>
'''
D=json.loads((top/"src/data.json").read_text(encoding="utf-8"))["pens"];P={};has=None;base=None;X=json.loads((r/"src/text.json").read_text(encoding="utf-8"));(r/"more").mkdir(exist_ok=True)
for k,n in F.items():
    f=r/f"files/{n}-Hand.ttf";b=f.read_bytes();c=set(TTFont(f).getBestCmap());has=c if has is None else has&c;q=set(TTFont(top/f"fonts/{k}-{D[k]['ver']}.woff2").getBestCmap());base=q if base is None else base&q
    name=D[k]["zh"]+"手书";i=f"io.github.stanleywoosweeleong.font.{n}Hand";x=TPL
    for a,v in {"@DATA@":base64.b64encode(b).decode(),"@NAME@":name,"@ID@":i,"@U1@":str(uuid.uuid5(uuid.NAMESPACE_URL,i+".font")).upper(),"@U2@":str(uuid.uuid5(uuid.NAMESPACE_URL,i)).upper()}.items():x=x.replace(a,v)
    m=r/f"files/{n}-Hand.mobileconfig";m.write_text(x,encoding="utf-8")
    P[k]={"zh":D[k]["zh"],"name":name,"file":n+"-Hand","ver":D[k]["ver"],"own":X["own"],"lw":X["lw"],"more":MV.get(k,2),"ttf":len(b),"mc":m.stat().st_size,"d":D[k]["d"]}
base={c for c in base if c>126}
for k,n in F.items():          # everyday characters, figures and letters, as a second web font
    f=TTFont(r/f"files/{n}-Hand.ttf");o=subset.Options();o.layout_features=[];o.notdef_outline=True;z=subset.Subsetter(o);z.populate(unicodes=has-base);z.subset(f);f.flavor="woff2";f.save(r/f"more/{k}-{MV.get(k,2)}.woff2")
pic=(r/"src/pic.js").read_text(encoding="utf-8")
q=qrcode.QRCode(border=2,error_correction=qrcode.constants.ERROR_CORRECT_M);q.add_data(U);q.make();M=q.get_matrix()
qr=f'<svg viewBox="0 0 {len(M)} {len(M)}" role="img" aria-label="QR" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path fill="#000" d="'+"".join(f"M{x} {y}h1v1h-1z" for y,R in enumerate(M) for x,v in enumerate(R) if v)+'"/></svg>'
tpl="`"+TPL.replace("@DATA@","${data}").replace("@NAME@","${esc(name)}").replace("@ID@","${id}").replace("@U1@","${uuid()}").replace("@U2@","${uuid()}")+"`"
h=(r/"src/page.html").read_text(encoding="utf-8");dump=lambda o:json.dumps(o,ensure_ascii=False,separators=(",",":"))
for a,b in {"__PENS__":dump(P),'"__HAS__"':dump("".join(chr(c) for c in sorted(base))),'"__MORE__"':dump("".join(chr(c) for c in sorted(has-base) if c>32)),"__T2S__":dump(X["t2s"]),"__NUM__":f"{sum(0x4e00<=c<=0x9fff for c in has):,}","__PIC__":pic,"__QR__":qr,"__TPL__":tpl}.items():
    assert h.count(a)==1,a
    h=h.replace(a,b)
(r/"index.html").write_text(f'''<!DOCTYPE html>
<html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>施明思手书字体</title><meta name="description" content="把施明思长老的手书字体装进 iPhone，或写字成图用 WhatsApp 传送。免费。Woo Brothers 制作。">
<meta name="theme-color" content="#231A15"><meta property="og:type" content="website"><meta property="og:url" content="{U}"><meta property="og:title" content="施明思手书字体"><meta property="og:description" content="把施明思长老的手书字体装进手机。免费。"><meta property="og:image" content="{U}icons/isaac-see-font-preview.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="manifest.webmanifest"><link rel="icon" type="image/png" href="icons/isaac-see-font-icon-192.png"><link rel="apple-touch-icon" href="icons/isaac-see-font-apple-touch-icon.png"><meta name="apple-mobile-web-app-title" content="手书字体">
</head><body>
{h}</body></html>
''',encoding="utf-8")
print("ok",{k:(p["ttf"],p["mc"]) for k,p in P.items()})
