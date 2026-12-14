"""3 creativos 9:16 en inglés con los productos reales de la tienda (fotos de Shopify en productos/).
Uso: python3 build_productos.py -> recorta las fotos y escribe prod_<id>.html"""
from pathlib import Path
from PIL import Image, ImageChops

HERE = Path(__file__).parent
P = HERE / "productos"


def trim(name, pad=0.04):
    """Recorta el blanco sobrante para que el producto llene el espacio."""
    src = P / name
    out = P / f"trim_{Path(name).stem}.png"
    im = Image.open(src).convert("RGB")
    diff = ImageChops.difference(im, Image.new("RGB", im.size, (255, 255, 255)))
    bbox = diff.point(lambda v: 255 if v > 12 else 0).convert("L").getbbox()
    l, t, r, b = bbox
    p = int(max(r - l, b - t) * pad)
    im.crop((max(l - p, 0), max(t - p, 0), min(r + p, im.width), min(b + p, im.height))).save(out)
    return f"productos/{out.name}"


IMG = {k: trim(v) for k, v in {
    "angled": "switch2_angled.jpg", "dock": "switch2_hero.png",
    "pro": "pro_controller.png", "joycon": "joycon2_pair.png",
    "wheel": "wheel_set.png", "case": "carry_case.png",
}.items()}

# Prices from the store (Shopify, Dec 2026): price / compare-at
VARIANTS = [
    dict(id="01_budget", bg="#E4002B", deep="#8E0019", accent="#FFD400", fg="#fff", ink="#1E1E1E",
         level="SAVE MODE: ON", eyebrow="LOW BUDGET? SAME.",
         headline='Switch 2.<br><span>Less</span> than you think.',
         sub="Same console. 25% off. No catch.",
         hero="angled", name="Nintendo Switch 2", now="$374.99", was="$499.99"),
    dict(id="02_always_wanted", bg="#00A6E8", deep="#00628C", accent="#FFE14D", fg="#fff", ink="#0F1E3A",
         level="ACHIEVEMENT UNLOCKED", eyebrow="STILL IN YOUR CART?",
         headline='You\'ve wanted it<br><span>forever.</span>',
         sub="This is your sign. Switch 2 is 25% off right now.",
         hero="dock", name="Nintendo Switch 2", now="$374.99", was="$499.99"),
    dict(id="03_squad", bg="#FF5A47", deep="#A8291B", accent="#FFE14D", fg="#fff", ink="#1E1E1E",
         level="CO-OP BONUS", eyebrow="PLAYER 2 HAS JOINED",
         headline='Gear up<br>for <span>co-op.</span>',
         sub="Add any 2 accessories and get an extra 15% off.",
         grid=[("joycon", "Joy-Con 2 Pair", "$74.99", "$99.99"),
               ("pro", "Switch 2 Pro Controller", "$67.49", "$89.99"),
               ("wheel", "Joy-Con 2 Wheel Set", "$18.74", "$24.99"),
               ("case", "Carrying Case + Protector", "$29.99", "$39.99")]),
]

CSS = '''
*{box-sizing:border-box;margin:0;padding:0} body{background:#111}
.ad{width:1080px;height:1920px;position:relative;overflow:hidden;background:var(--bg);color:var(--fg);font-family:Rubik,Inter,sans-serif}
.burst{position:absolute;left:50%;top:1000px;width:2300px;height:2300px;margin:-1150px 0 0 -1150px;border-radius:50%;
  background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.13) 0 6deg,transparent 6deg 14deg);-webkit-mask-image:radial-gradient(circle,#000 18%,transparent 60%)}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.25) 3px,transparent 3.5px);background-size:30px 30px;
  -webkit-mask-image:linear-gradient(160deg,#000 0%,transparent 32%,transparent 72%,#000 100%)}
.top{position:absolute;left:70px;right:70px;top:150px;display:flex;justify-content:space-between;align-items:center}
.logo{font:900 32px/1 Rubik;background:#fff;color:var(--bg);padding:13px 24px;border-radius:999px;box-shadow:0 6px 0 var(--deep)}
.lvl{font:800 20px/1 Rubik;letter-spacing:.08em;border:3px solid currentColor;padding:11px 18px;border-radius:999px}
.eyebrow{position:absolute;left:0;right:0;top:262px;text-align:center}
.eyebrow span{display:inline-block;font:900 30px/1 Rubik;letter-spacing:.06em;background:var(--ink);color:#fff;padding:14px 26px;border-radius:14px;transform:rotate(-2deg)}
h1{position:absolute;left:30px;right:30px;top:338px;text-align:center;font-family:"Lilita One",Rubik,sans-serif;font-weight:400;font-size:112px;line-height:.96;
  text-shadow:0 8px 0 var(--deep),0 9px 0 var(--deep),0 16px 30px rgba(0,0,0,.22)}
h1 span{color:var(--accent)}
.sub{position:absolute;left:100px;right:100px;top:575px;text-align:center;font:700 34px/1.25 Rubik}

.plate{position:absolute;left:60px;right:60px;top:660px;height:660px;background:#fff;border-radius:48px;overflow:hidden;
  box-shadow:0 14px 0 var(--deep),0 40px 70px rgba(0,0,0,.28)}
.plate .hero{position:absolute;inset:40px 40px 40px 40px;width:calc(100% - 80px);height:calc(100% - 80px);object-fit:contain}
.plate .badge{position:absolute;left:28px;top:28px;font:800 18px/1 Rubik;letter-spacing:.1em;color:#fff;background:var(--ink);padding:10px 14px;border-radius:10px}
.grid{position:absolute;inset:22px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:18px}
.tile{position:relative;background:#F6F5F3;border-radius:28px;overflow:hidden}
.tile img{position:absolute;left:8px;right:8px;top:4px;width:calc(100% - 16px);height:calc(100% - 78px);object-fit:contain;mix-blend-mode:multiply}
.tile .n{position:absolute;left:18px;right:18px;bottom:46px;font:800 19px/1.1 Rubik;color:#1E1E1E}
.tile .pr{position:absolute;left:18px;bottom:16px;font:900 24px/1 Rubik;color:var(--bg)}
.tile .pr s{font:600 17px/1 Rubik;color:#8A8680;margin-left:6px}

.sticker{position:absolute;display:grid;place-items:center;text-align:center;font:900 30px/1 Rubik;text-transform:uppercase}
.off{right:22px;top:600px;width:220px;height:220px;color:var(--ink);background:var(--accent);transform:rotate(10deg);
  clip-path:polygon(50% 0,61% 13%,77% 6%,80% 23%,96% 26%,89% 41%,100% 54%,86% 63%,90% 80%,73% 80%,65% 96%,50% 87%,35% 96%,27% 80%,10% 80%,14% 63%,0 54%,11% 41%,4% 26%,20% 23%,23% 6%,39% 13%)}
.off b{display:block;font:400 70px/.9 "Lilita One";margin:4px 0}.off small{font-size:21px}

.offer{position:absolute;left:60px;right:60px;top:1352px;background:#fff;color:var(--ink);border-radius:34px;padding:24px 30px;
  display:flex;align-items:center;justify-content:space-between;gap:20px;box-shadow:0 12px 0 var(--deep)}
.offer .l small{display:block;font:800 19px/1 Rubik;letter-spacing:.1em;color:#8A8680;text-transform:uppercase}
.offer .l b{font:400 66px/1 "Lilita One";color:var(--ink)}
.offer .l s{font:700 28px/1 Rubik;color:#8A8680;margin-left:10px}
.offer .r{text-align:right;font:900 25px/1.2 Rubik;text-transform:uppercase}
.offer .r em{font-style:normal;color:#fff;background:var(--bg);padding:3px 10px;border-radius:8px;display:inline-block;margin-top:6px}
.offer.big{justify-content:center;text-align:center}
.offer.big .c{font:900 28px/1.2 Rubik;text-transform:uppercase}
.offer.big .c b{display:block;font:400 64px/1 "Lilita One";color:var(--bg);margin-top:4px}
.cta{position:absolute;left:170px;right:170px;top:1530px;display:flex;align-items:center;justify-content:center;gap:18px;background:var(--ink);color:#fff;
  border-radius:999px;padding:22px 30px;font:900 40px/1 Rubik;letter-spacing:.04em;text-transform:uppercase;box-shadow:0 10px 0 rgba(0,0,0,.35)}
.cta .p{width:62px;height:62px;border-radius:50%;background:var(--accent);display:grid;place-items:center}
.cta .p i{width:0;height:0;border-left:22px solid var(--ink);border-top:13px solid transparent;border-bottom:13px solid transparent;margin-left:6px}
.star{position:absolute;width:40px;height:40px;background:var(--accent);clip-path:polygon(50% 0,62% 38%,100% 38%,69% 61%,80% 100%,50% 76%,20% 100%,31% 61%,0 38%,38% 38%)}
'''

HTML = '''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Sevencrush — {id}</title>
<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Rubik:wght@500;600;700;800;900&display=swap" rel="stylesheet">
<style>{css}</style></head><body>
<div class="ad" style="--bg:{bg};--deep:{deep};--accent:{accent};--fg:{fg};--ink:{ink}">
 <div class="burst"></div><div class="dots"></div>
 <div class="top"><span class="logo">sevencrush</span><span class="lvl">{level}</span></div>
 <div class="eyebrow"><span>{eyebrow}</span></div>
 <h1>{headline}</h1>
 <div class="sub">{sub}</div>
 <div class="plate">{plate}</div>
 <div class="sticker off"><span><small>UP TO</small><b>25%</b>OFF</span></div>
 <div class="star" style="left:70px;top:612px"></div>
 <div class="star" style="left:40px;top:1300px;transform:scale(.7)"></div>
 {offer}
 <div class="cta"><span class="p"><i></i></span>Shop now</div>
</div></body></html>'''

for v in VARIANTS:
    if "grid" in v:
        tiles = "".join(
            f'<div class="tile"><img src="{IMG[k]}" alt=""><div class="n">{n}</div><div class="pr">{now}<s>{was}</s></div></div>'
            for k, n, now, was in v["grid"])
        plate = f'<div class="grid">{tiles}</div>'
        offer = ('<div class="offer big"><div class="c">Add 2 accessories'
                 '<b>Extra 15% off</b></div></div>')
    else:
        plate = f'<img class="hero" src="{IMG[v["hero"]]}" alt="{v["name"]}">'
        offer = (f'<div class="offer"><div class="l"><small>{v["name"]}</small><b>{v["now"]}</b><s>{v["was"]}</s></div>'
                 '<div class="r">Up to 25% off<br><em>+ extra 15% on 2 accessories</em></div></div>')
    (HERE / f"prod_{v['id']}.html").write_text(
        HTML.format(css=CSS, plate=plate, offer=offer, **v), encoding="utf-8")
    print("wrote", v["id"])
