"""Creativos 04 (todas las consolas) y 05 (jugando de verdad), 9:16, inglés, sin botón de compra.
Uso: python3 build_extra.py"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageChops

HERE = Path(__file__).parent
P = HERE / "productos"


def cutout(name, tol=22):
    """Quita el fondo claro conectado a los bordes (flood fill) y recorta."""
    im = Image.open(P / name).convert("RGB")
    w, h = im.size
    mask = Image.new("L", (w, h), 0)
    ref = im.getpixel((2, 2))
    # binary map of "background-like" pixels
    bgl = Image.new("L", (w, h), 0)
    px, bp = im.load(), bgl.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            if r > 200 and g > 200 and b > 200 and max(r, g, b) - min(r, g, b) < tol:
                bp[x, y] = 255
    # keep only background regions connected to the border
    for seed in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (w // 2, 0), (w // 2, h - 1)]:
        if bgl.getpixel(seed) == 255:
            ImageDraw.floodfill(bgl, seed, 128)
    alpha = bgl.point(lambda v: 0 if v == 128 else 255).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    out = im.convert("RGBA")
    out.putalpha(alpha)
    out = out.crop(alpha.getbbox())
    dst = P / f"cut_{Path(name).stem}.png"
    out.save(dst)
    return f"productos/{dst.name}"


def crop_alpha(name):
    im = Image.open(P / name).convert("RGBA")
    dst = P / f"crop_{Path(name).stem}.png"
    im.crop(im.getchannel("A").getbbox()).save(dst)
    return f"productos/{dst.name}"


IMG = {
    "switch": crop_alpha("cut_switch2.png"),
    "portal": crop_alpha("portal_front.png"),
    "ally": cutout("ally_front.png"),
    "deck": cutout("deck_front.png"),
}

# Store prices (Shopify, Dec 2026)
CONSOLES = [
    ("switch", "Nintendo Switch 2", "$374.99", "$499.99", "-25%"),
    ("portal", "PS5 Portal", "$169", "$199", "-15%"),
    ("ally", "ROG Xbox Ally X", "$749.99", "$999.99", "-25%"),
    ("deck", "Steam Deck 512GB LCD", "$486.99", "$649", "-25%"),
]

BASE = '''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Sevencrush — {id}</title>
<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Rubik:wght@500;600;700;800;900&display=swap" rel="stylesheet">
<style>
*{{box-sizing:border-box;margin:0;padding:0}} body{{background:#111}}
.ad{{width:1080px;height:1920px;position:relative;overflow:hidden;background:var(--bg);color:#fff;font-family:Rubik,Inter,sans-serif;
  --bg:{bg};--deep:{deep};--accent:#FFE14D;--ink:#14122B}}
.burst{{position:absolute;left:50%;top:1050px;width:2300px;height:2300px;margin:-1150px 0 0 -1150px;border-radius:50%;
  background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.12) 0 6deg,transparent 6deg 14deg);-webkit-mask-image:radial-gradient(circle,#000 18%,transparent 60%)}}
.dots{{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.22) 3px,transparent 3.5px);background-size:30px 30px;
  -webkit-mask-image:linear-gradient(160deg,#000 0%,transparent 32%,transparent 72%,#000 100%)}}
.top{{position:absolute;left:70px;right:70px;top:150px;display:flex;justify-content:space-between;align-items:center;z-index:3}}
.logo{{font:900 32px/1 Rubik;background:#fff;color:var(--bg);padding:13px 24px;border-radius:999px;box-shadow:0 6px 0 var(--deep)}}
.lvl{{font:800 20px/1 Rubik;letter-spacing:.08em;border:3px solid #fff;padding:11px 18px;border-radius:999px}}
.eyebrow{{position:absolute;left:0;right:0;text-align:center;z-index:3}}
.eyebrow span{{display:inline-block;font:900 30px/1 Rubik;letter-spacing:.06em;background:var(--ink);color:#fff;padding:14px 26px;border-radius:14px;transform:rotate(-2deg)}}
h1{{position:absolute;left:30px;right:30px;text-align:center;font-family:"Lilita One",Rubik,sans-serif;font-weight:400;font-size:112px;line-height:.96;z-index:3;
  text-shadow:0 8px 0 var(--deep),0 9px 0 var(--deep),0 16px 30px rgba(0,0,0,.25)}}
h1 span{{color:var(--accent)}}
.sub{{position:absolute;left:90px;right:90px;text-align:center;font:700 34px/1.25 Rubik;z-index:3}}
.star{{position:absolute;width:40px;height:40px;background:var(--accent);clip-path:polygon(50% 0,62% 38%,100% 38%,69% 61%,80% 100%,50% 76%,20% 100%,31% 61%,0 38%,38% 38%)}}
.sticker{{position:absolute;display:grid;place-items:center;text-align:center;font:900 30px/1 Rubik;text-transform:uppercase;z-index:4;color:var(--ink);background:var(--accent);transform:rotate(10deg);
  clip-path:polygon(50% 0,61% 13%,77% 6%,80% 23%,96% 26%,89% 41%,100% 54%,86% 63%,90% 80%,73% 80%,65% 96%,50% 87%,35% 96%,27% 80%,10% 80%,14% 63%,0 54%,11% 41%,4% 26%,20% 23%,23% 6%,39% 13%)}}
.sticker b{{display:block;font:400 70px/.9 "Lilita One";margin:4px 0}} .sticker small{{font-size:21px}}
{css}
</style></head><body><div class="ad">{body}</div></body></html>'''

# ---------------- 04: every console
CSS4 = '''
.eyebrow{top:262px} h1{top:338px} .sub{top:575px}
.grid{position:absolute;left:50px;right:50px;top:660px;height:880px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:22px}
.tile{position:relative;background:#fff;border-radius:40px;box-shadow:0 12px 0 var(--deep),0 30px 50px rgba(0,0,0,.25);overflow:hidden}
.tile img{position:absolute;left:22px;right:22px;top:58px;width:calc(100% - 44px);height:calc(100% - 175px);object-fit:contain}
.tile .tag{position:absolute;right:18px;top:18px;font:900 24px/1 Rubik;color:var(--ink);background:var(--accent);padding:8px 12px;border-radius:10px}
.tile .n{position:absolute;left:24px;right:24px;bottom:62px;font:800 24px/1.1 Rubik;color:#1E1E1E}
.tile .pr{position:absolute;left:24px;bottom:20px;font:400 40px/1 "Lilita One";color:var(--bg)}
.tile .pr s{font:600 21px/1 Rubik;color:#8A8680;margin-left:8px}
.sticker{right:16px;top:585px;width:210px;height:210px}
.foot{position:absolute;left:50px;right:50px;top:1580px;text-align:center;font:900 30px/1.25 Rubik;text-transform:uppercase}
.foot em{font-style:normal;color:var(--ink);background:var(--accent);padding:4px 12px;border-radius:10px}
'''
tiles = "".join(
    f'<div class="tile"><span class="tag">{off}</span><img src="{IMG[k]}" alt="{n}"><div class="n">{n}</div><div class="pr">{now}<s>{was}</s></div></div>'
    for k, n, now, was, off in CONSOLES)
BODY4 = f'''<div class="burst"></div><div class="dots"></div>
<div class="top"><span class="logo">sevencrush</span><span class="lvl">SELECT YOUR PLAYER</span></div>
<div class="eyebrow"><span>CAN'T PICK JUST ONE?</span></div>
<h1>Every handheld.<br><span>One sale.</span></h1>
<div class="sub">4 handhelds. Up to 25% off.</div>
<div class="star" style="left:70px;top:612px"></div>
<div class="grid">{tiles}</div>
<div class="foot">Up to 25% off consoles<br><em>+ extra 15% on 2 Switch 2 accessories</em></div>'''

# ---------------- 05: playing for real (store lifestyle photo, PS5 Portal)
CSS5 = '''
.photo{position:absolute;left:0;right:0;top:0;height:1240px;background:url(productos/play_portal_a.png) center 40%/cover}
.photo:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,0) 26%,rgba(0,0,0,0) 62%,var(--bg) 100%)}
.eyebrow{top:1040px} h1{top:1115px} .sub{top:1340px}
.sticker{right:30px;top:820px;width:220px;height:220px}
.live{position:absolute;left:70px;top:250px;z-index:3;display:flex;align-items:center;gap:12px;font:800 22px/1 Rubik;letter-spacing:.1em;background:rgba(0,0,0,.45);padding:12px 18px;border-radius:999px}
.live i{width:14px;height:14px;border-radius:50%;background:#FF3B3B;box-shadow:0 0 12px #FF3B3B}
.card{position:absolute;left:70px;right:70px;top:1450px;background:#fff;color:var(--ink);border-radius:34px;padding:24px 30px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 12px 0 var(--deep)}
.card small{display:block;font:800 19px/1 Rubik;letter-spacing:.1em;color:#8A8680}
.card b{font:400 66px/1 "Lilita One"}
.card s{font:700 28px/1 Rubik;color:#8A8680;margin-left:10px}
.card .r{text-align:right;font:900 24px/1.2 Rubik;text-transform:uppercase}
.card .r em{font-style:normal;display:inline-block;margin-top:6px;color:#fff;background:var(--bg);padding:3px 10px;border-radius:8px}
.fine{position:absolute;left:70px;right:70px;top:1612px;text-align:center;font:600 21px/1.3 Rubik;opacity:.85}
'''
BODY5 = '''<div class="photo"></div><div class="dots" style="opacity:.5"></div>
<div class="top"><span class="logo">sevencrush</span><span class="lvl">PLAYER 1: YOU</span></div>
<div class="live"><i></i>PLAYING NOW</div>
<div class="sticker"><span><small>SAVE</small><b>15%</b>NOW</span></div>
<div class="eyebrow"><span>SOMEONE TOOK THE TV?</span></div>
<h1>Keep playing.<br><span>From the couch.</span></h1>
<div class="sub">Your PS5 games, in your hands. Any room in the house.</div>
<div class="card"><div><small>PS5 PORTAL</small><b>$169</b><s>$199</s></div><div class="r">15% off<br><em>right now</em></div></div>
<div class="fine">Requires a PS5 console and a Wi-Fi connection.</div>'''

for id_, bg, deep, css, body in [
    ("04_all_consoles", "#6A3CFF", "#3A1CA8", CSS4, BODY4),
    ("05_playing", "#1452E8", "#0A2C8C", CSS5, BODY5),
]:
    (HERE / f"prod_{id_}.html").write_text(BASE.format(id=id_, bg=bg, deep=deep, css=css, body=body), encoding="utf-8")
    print("wrote", id_)
