"""3 creativos verticales 9:16 (1080x1920, exportados a 2x) en inglés, un hook por público.
Uso: python3 build_stories.py  -> escribe story_<id>.html
Reutiliza el dibujo vectorial del producto de build.py."""
import importlib.util
from pathlib import Path

HERE = Path(__file__).parent
spec = importlib.util.spec_from_file_location("b", HERE / "build.py")
b = importlib.util.module_from_spec(spec)
spec.loader.exec_module(b)  # also rewrites nextgen/portatil html, harmless
product = b.product

# ---- the 3 hooks: same structure, different buyer -------------------------
VARIANTS = [
    dict(
        id="01_budget", fg="#FFFFFF",
        bg="#E60023", deep="#9E0018", accent="#FFD400", ink="#2B2B2B",
        eyebrow="LOW BUDGET? SAME.",
        headline='Premium sound.<br><span>Not</span> premium price.',
        sub="Noise cancelling earbuds that don't wipe out your wallet.",
        level="SAVE MODE: ON",
        screen_ui="BUDGET RUN",
    ),
    dict(
        id="02_always_wanted", fg="#FFFFFF",
        bg="#0A8FE8", deep="#05599A", accent="#FFE14D", ink="#14213D",
        eyebrow="STILL IN YOUR CART?",
        headline='You\'ve wanted<br>these <span>forever.</span>',
        sub="This is your sign. Cancel the noise, keep the game.",
        level="ACHIEVEMENT UNLOCKED",
        screen_ui="WISHLIST CLEARED",
    ),
    dict(
        id="03_squad", fg="#1C1C1C",
        bg="#FFC400", deep="#B07A00", accent="#E60023", ink="#1C1C1C",
        eyebrow="PLAYER 2 HAS JOINED",
        headline='Grab one.<br>Gift one.<br><span>Save more.</span>',
        sub="The more pairs you get, the more you save.",
        level="CO-OP BONUS",
        screen_ui="2 PLAYERS READY",
    ),
]

CSS = '''
*{box-sizing:border-box;margin:0;padding:0} body{background:#111}
.ad{width:1080px;height:1920px;position:relative;overflow:hidden;background:var(--bg);color:var(--fg);font-family:Rubik,Inter,sans-serif}
.burst{position:absolute;left:50%;top:1040px;width:2200px;height:2200px;margin:-1100px 0 0 -1100px;border-radius:50%;
  background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.12) 0 6deg,transparent 6deg 14deg);
  -webkit-mask-image:radial-gradient(circle,#000 20%,transparent 62%)}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.25) 3px,transparent 3.5px);background-size:30px 30px;
  -webkit-mask-image:linear-gradient(160deg,#000 0%,transparent 35%,transparent 70%,#000 100%)}
.top{position:absolute;left:70px;right:70px;top:150px;display:flex;justify-content:space-between;align-items:center}
.logo{font:900 32px/1 Rubik;background:#fff;color:var(--bg);padding:13px 24px;border-radius:999px;box-shadow:0 6px 0 var(--deep)}
.lvl{font:800 20px/1 Rubik;letter-spacing:.08em;border:3px solid currentColor;padding:11px 18px;border-radius:999px}
.eyebrow{position:absolute;left:0;right:0;top:268px;text-align:center}
.eyebrow span{display:inline-block;font:900 30px/1 Rubik;letter-spacing:.06em;background:var(--ink);color:#fff;padding:14px 26px;border-radius:14px;transform:rotate(-2deg)}
h1{position:absolute;left:40px;right:40px;top:350px;text-align:center;font-family:"Lilita One",Rubik,sans-serif;font-weight:400;
  font-size:var(--hs);line-height:.95;color:var(--fg);text-shadow:0 8px 0 var(--deep),0 9px 0 var(--deep),0 16px 30px rgba(0,0,0,.22)}
h1 span{color:var(--accent)}
.sub{position:absolute;left:110px;right:110px;top:var(--subtop);text-align:center;font:700 34px/1.25 Rubik}

/* handheld (generic unibody, no brand cues) */
.hh{position:absolute;left:70px;top:var(--hhtop);width:940px;height:500px;background:#fff;border-radius:150px;
  box-shadow:0 16px 0 var(--deep),0 40px 70px rgba(0,0,0,.28);transform:scale(.88);transform-origin:top center}
.hh .scr{position:absolute;left:210px;top:46px;width:520px;height:408px;border-radius:26px;background:#141414;padding:14px}
.hh .scr .in{position:relative;width:100%;height:100%;border-radius:16px;overflow:hidden;background:radial-gradient(circle at 50% 42%,#fff 0%,#F2F0EC 55%,#DFDAD1 100%)}
.hh .scr .grid{position:absolute;inset:0;background-image:linear-gradient(rgba(0,0,0,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.045) 1px,transparent 1px);background-size:22px 22px}
.hh .scr .prod{position:absolute;left:55px;top:12px;width:370px;height:357px}
.hh .scr .ui{position:absolute;left:14px;top:14px;font:800 15px/1 Rubik;letter-spacing:.1em;color:#fff;background:var(--bg);padding:8px 12px;border-radius:8px}
.hh .scr .ok{position:absolute;right:14px;bottom:14px;font:800 15px/1 Rubik;letter-spacing:.06em;color:#1B7F3A;background:#DFF5E5;padding:8px 12px;border-radius:8px}
.stick{position:absolute;width:86px;height:86px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#555,#1d1d1d);box-shadow:0 0 0 10px #ECEAE6,inset 0 -6px 0 rgba(0,0,0,.4)}
.dpad{position:absolute;width:96px;height:96px}
.dpad:before,.dpad:after{content:"";position:absolute;background:#262626;border-radius:8px}
.dpad:before{left:32px;top:0;width:32px;height:96px}.dpad:after{top:32px;left:0;width:96px;height:32px}
.abxy{position:absolute;width:120px;height:120px}
.abxy i{position:absolute;width:40px;height:40px;border-radius:50%;background:#262626;box-shadow:inset 0 -5px 0 rgba(0,0,0,.45)}
.abxy i:nth-child(1){left:40px;top:0}.abxy i:nth-child(2){left:80px;top:40px;background:var(--bg)}.abxy i:nth-child(3){left:40px;top:80px}.abxy i:nth-child(4){left:0;top:40px}
.spk{position:absolute;display:grid;grid-template-columns:repeat(3,8px);gap:7px}
.spk i{width:8px;height:8px;border-radius:50%;background:#CFCBC4}

.sticker{position:absolute;display:grid;place-items:center;text-align:center;font:900 30px/1 Rubik;text-transform:uppercase}
.off{right:26px;top:calc(var(--hhtop) - 50px);width:230px;height:230px;color:var(--ink);background:var(--accent);transform:rotate(10deg);
  clip-path:polygon(50% 0,61% 13%,77% 6%,80% 23%,96% 26%,89% 41%,100% 54%,86% 63%,90% 80%,73% 80%,65% 96%,50% 87%,35% 96%,27% 80%,10% 80%,14% 63%,0 54%,11% 41%,4% 26%,20% 23%,23% 6%,39% 13%)}
.off b{display:block;font:400 76px/.9 "Lilita One";margin:4px 0}
.off small{font-size:22px}

.feats{position:absolute;left:70px;right:70px;top:calc(var(--hhtop) + 478px);display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.feats span{background:rgba(255,255,255,.18);border:3px solid currentColor;border-radius:999px;padding:13px 22px;font:800 25px/1 Rubik}

.offer{position:absolute;left:70px;right:70px;top:calc(var(--hhtop) + 562px);background:#fff;color:var(--ink);border-radius:36px;
  padding:28px 34px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 12px 0 var(--deep)}
.offer .l small{display:block;font:800 20px/1 Rubik;letter-spacing:.12em;color:#8A8680}
.offer .l b{display:block;font:400 72px/1 "Lilita One";color:var(--ink);margin-top:6px}
.offer .r{text-align:right;font:900 28px/1.15 Rubik;text-transform:uppercase}
.offer .r em{font-style:normal;color:#fff;background:var(--bg);padding:2px 10px;border-radius:8px;display:inline-block;margin-top:6px}
.cta{position:absolute;left:170px;right:170px;top:calc(var(--hhtop) + 748px);display:flex;align-items:center;justify-content:center;gap:18px;
  background:var(--ink);color:#fff;border-radius:999px;padding:22px 30px;font:900 40px/1 Rubik;letter-spacing:.04em;text-transform:uppercase;box-shadow:0 10px 0 rgba(0,0,0,.35)}
.cta .p{width:62px;height:62px;border-radius:50%;background:var(--accent);display:grid;place-items:center}
.cta .p i{width:0;height:0;border-left:22px solid var(--ink);border-top:13px solid transparent;border-bottom:13px solid transparent;margin-left:6px}
.star{position:absolute;width:40px;height:40px;background:var(--accent);clip-path:polygon(50% 0,62% 38%,100% 38%,69% 61%,80% 100%,50% 76%,20% 100%,31% 61%,0 38%,38% 38%)}
'''

HTML = '''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Sevencrush — {id}</title>
<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Rubik:wght@500;700;800;900&display=swap" rel="stylesheet">
<style>{css}</style></head><body>
<div class="ad" style="--bg:{bg};--fg:{fg};--deep:{deep};--accent:{accent};--ink:{ink};--subtop:{subtop}px;--hhtop:{hhtop}px;--hs:{hs}px">
 <div class="burst"></div><div class="dots"></div>
 <div class="top"><span class="logo">sevencrush</span><span class="lvl">{level}</span></div>
 <div class="eyebrow"><span>{eyebrow}</span></div>
 <h1>{headline}</h1>
 <div class="sub">{sub}</div>

 <div class="hh">
  <div class="stick" style="left:62px;top:70px"></div>
  <div class="dpad" style="left:58px;top:250px"></div>
  <div class="abxy" style="right:46px;top:60px"><i></i><i></i><i></i><i></i></div>
  <div class="stick" style="right:62px;top:270px"></div>
  <div class="spk" style="left:84px;top:400px"><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <div class="scr"><div class="in"><div class="grid"></div>
    <div class="prod">{product}</div>
    <div class="ui">{screen_ui}</div><div class="ok">&#10003; PAIRED</div>
  </div></div>
 </div>
 <div class="sticker off"><span><small>UP TO</small><b>25%</b>OFF</span></div>
 <div class="star" style="left:80px;top:calc(var(--hhtop) - 70px)"></div>
 <div class="star" style="right:120px;top:calc(var(--hhtop) + 420px);transform:scale(.7)"></div>

 <div class="feats"><span>Noise cancelling</span><span>Spatial audio</span><span>Find if lost</span></div>
 <div class="offer">
  <div class="l"><small>WIRELESS EARBUDS</small><b>$69</b></div>
  <div class="r">Up to 25% off<br><em>+ extra off on 2+ pairs</em></div>
 </div>
 <div class="cta"><span class="p"><i></i></span>Shop now</div>
</div></body></html>'''

for v in VARIANTS:
    lines = v["headline"].count("<br>") + 1
    hs = 112 if lines < 3 else 100
    subtop = 345 + int(hs * .95 * lines) + 28
    hhtop = subtop + 112
    html = HTML.format(css=CSS, product=product("p" + v["id"][:2]), subtop=subtop, hhtop=hhtop, hs=hs, **v)
    (HERE / f"story_{v['id']}.html").write_text(html, encoding="utf-8")
    print("wrote", v["id"], "hhtop", hhtop)
