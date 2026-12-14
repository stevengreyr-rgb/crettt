"""Genera los creativos estilo consola de Sevencrush (HTML hecho a mano, sin IA).
Uso: python3 build.py  -> escribe nextgen.html y portatil.html junto a este archivo."""
from pathlib import Path

HERE = Path(__file__).parent


def product(p, shell=("#FFFFFF", "#F1EEE9", "#D9D4CC"), glow=None):
    """SVG del estuche abierto + auricular suelto. `p` = prefijo para ids únicos."""
    s0, s1, s2 = shell
    glow_el = ""
    if glow:
        glow_el = f'<ellipse cx="280" cy="300" rx="230" ry="200" fill="{glow}" opacity=".55" filter="url(#{p}big)"/>'
    return f'''
<svg viewBox="0 0 560 540" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;overflow:visible">
 <defs>
  <linearGradient id="{p}shell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{s0}"/><stop offset=".55" stop-color="{s1}"/><stop offset="1" stop-color="{s2}"/></linearGradient>
  <linearGradient id="{p}lid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{s0}"/><stop offset="1" stop-color="{s2}"/></linearGradient>
  <linearGradient id="{p}cav" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2826"/><stop offset="1" stop-color="#0E0D0C"/></linearGradient>
  <radialGradient id="{p}bud" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#46433F"/><stop offset=".6" stop-color="#1A1918"/><stop offset="1" stop-color="#080807"/></radialGradient>
  <linearGradient id="{p}stem" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0E0E0D"/><stop offset=".45" stop-color="#3A3834"/><stop offset="1" stop-color="#0E0E0D"/></linearGradient>
  <radialGradient id="{p}tip" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#5A5753"/><stop offset="1" stop-color="#232220"/></radialGradient>
  <filter id="{p}soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="{p}big" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter>
 </defs>
 {glow_el}
 <ellipse cx="260" cy="470" rx="190" ry="22" fill="#000" opacity=".35" filter="url(#{p}soft)"/>
 <path d="M110 250 C110 170 160 132 250 132 C340 132 390 170 390 250 L390 262 L110 262 Z" fill="url(#{p}lid)"/>
 <path d="M140 250 C142 196 182 168 250 168 C318 168 358 196 360 250 Z" fill="url(#{p}cav)"/>
 <path d="M116 230 C126 170 178 140 250 138" stroke="#fff" stroke-width="3" fill="none" opacity=".9" stroke-linecap="round"/>
 <path d="M100 268 L400 268 L400 372 C400 432 342 462 250 462 C158 462 100 432 100 372 Z" fill="url(#{p}shell)"/>
 <rect x="100" y="264" width="300" height="5" rx="2.5" fill="#00000033"/>
 <path d="M168 282 C166 246 176 222 196 214 C216 206 232 220 230 244 L226 282 Z" fill="url(#{p}bud)"/>
 <path d="M274 282 C272 244 284 222 304 214 C324 206 338 222 334 246 L330 282 Z" fill="url(#{p}bud)"/>
 <ellipse cx="200" cy="232" rx="14" ry="10" fill="#fff" opacity=".14"/>
 <ellipse cx="308" cy="232" rx="14" ry="10" fill="#fff" opacity=".14"/>
 <rect x="100" y="276" width="300" height="12" fill="url(#{p}shell)"/>
 <path d="M112 300 C114 390 160 440 236 450" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>
 <circle cx="250" cy="420" r="5" fill="#FF4A1C"/><circle cx="250" cy="420" r="12" fill="#FF4A1C" opacity=".25"/>
 <g transform="translate(470 300) rotate(-14)">
  <rect x="-11" y="20" width="22" height="140" rx="11" fill="url(#{p}stem)"/>
  <rect x="-4" y="40" width="3" height="96" rx="1.5" fill="#fff" opacity=".2"/>
  <path d="M-42 4 C-44 -34 -18 -56 10 -54 C38 -52 52 -28 46 2 C42 26 22 38 0 38 C-24 38 -40 26 -42 4 Z" fill="url(#{p}bud)"/>
  <ellipse cx="-14" cy="-28" rx="16" ry="10" fill="#fff" opacity=".16"/>
  <ellipse cx="34" cy="-30" rx="18" ry="15" transform="rotate(-30 34 -30)" fill="url(#{p}tip)"/>
  <ellipse cx="38" cy="-33" rx="7" ry="5" transform="rotate(-30 38 -33)" fill="#111"/>
 </g>
</svg>'''


HEAD = '''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>{title}</title>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Lilita+One&family=Rubik:wght@500;700;900&display=swap" rel="stylesheet">
<style>*{{box-sizing:border-box;margin:0;padding:0}} body{{background:#111}}
.ad{{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:Inter,system-ui,sans-serif}}
{css}</style></head><body><div class="ad">{body}</div></body></html>'''

# ---------------------------------------------------------------- 1. NEXT-GEN
NEXTGEN_CSS = '''
.ad{background:radial-gradient(120% 80% at 50% 55%,#1B3FA8 0%,#0A1C5C 38%,#040A24 70%,#01030C 100%);color:#fff}
.beam{position:absolute;top:-200px;width:260px;height:1500px;background:linear-gradient(180deg,rgba(120,170,255,.35),rgba(120,170,255,0) 70%);filter:blur(30px);transform-origin:top center}
.b1{left:240px;transform:rotate(18deg)} .b2{left:560px;transform:rotate(-16deg)} .b3{left:410px;transform:rotate(2deg);opacity:.7}
.grid{position:absolute;left:-200px;right:-200px;bottom:-40px;height:520px;
  background-image:linear-gradient(rgba(110,160,255,.28) 1px,transparent 1px),linear-gradient(90deg,rgba(110,160,255,.28) 1px,transparent 1px);
  background-size:70px 70px;transform:perspective(500px) rotateX(62deg);transform-origin:bottom;
  -webkit-mask-image:linear-gradient(0deg,#000 10%,transparent 85%)}
.dust{position:absolute;inset:0;background-image:radial-gradient(#9fc2ff 1.2px,transparent 1.6px),radial-gradient(#fff 1px,transparent 1.4px);
  background-size:140px 160px,90px 110px;background-position:20px 40px,60px 10px;opacity:.35;-webkit-mask-image:radial-gradient(circle at 50% 50%,#000 20%,transparent 70%)}
.top{position:absolute;left:60px;right:60px;top:54px;display:flex;justify-content:space-between;align-items:center;font:600 18px/1 "JetBrains Mono",monospace;letter-spacing:.18em;text-transform:uppercase;color:#BFD3FF}
.top .live{display:flex;align-items:center;gap:10px}.top .live i{width:10px;height:10px;border-radius:50%;background:#FF3B3B;box-shadow:0 0 12px #FF3B3B}
.brand{font:700 26px/1 Inter;letter-spacing:.32em;color:#fff}
h1{position:absolute;left:0;right:0;top:120px;text-align:center;font-family:Anton,Impact,sans-serif;font-weight:400;
  font-size:178px;line-height:.86;letter-spacing:.005em;text-transform:uppercase;
  background:linear-gradient(180deg,#FFFFFF 0%,#DCE7FF 55%,#7FA4FF 100%);-webkit-background-clip:text;color:transparent;
  filter:drop-shadow(0 6px 30px rgba(60,120,255,.55))}
.sub{position:absolute;left:0;right:0;top:442px;text-align:center;font:500 26px/1.3 Inter;color:#C9D8FF;letter-spacing:.01em}
.prod{position:absolute;left:320px;top:590px;width:470px;height:453px;filter:drop-shadow(0 0 40px rgba(110,160,255,.45))}
.ring{position:absolute;left:290px;top:575px;width:520px;height:520px;border-radius:50%;border:2px solid rgba(140,180,255,.45);box-shadow:0 0 60px rgba(80,140,255,.5),inset 0 0 60px rgba(80,140,255,.35)}
.stats{position:absolute;left:60px;top:580px;width:270px;display:flex;flex-direction:column;gap:22px}
.stat{background:rgba(6,16,50,.6);border:1px solid rgba(140,180,255,.35);border-radius:14px;padding:14px 16px;backdrop-filter:blur(6px)}
.stat .k{font:600 13px/1 "JetBrains Mono",monospace;letter-spacing:.16em;color:#8FB0FF;text-transform:uppercase}
.stat .v{font:700 22px/1.1 Inter;margin:8px 0 10px}
.bar{height:8px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden}
.bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#3E7BFF,#9BD1FF);box-shadow:0 0 12px #5B9BFF}
.p2{position:absolute;right:60px;top:610px;width:240px;text-align:right}
.p2 .tag{display:inline-block;font:700 15px/1 "JetBrains Mono",monospace;letter-spacing:.14em;background:#fff;color:#06123F;padding:9px 12px;border-radius:6px}
.p2 .t{font-family:Anton,sans-serif;font-size:58px;line-height:.95;margin-top:14px;text-transform:uppercase}
.p2 .s{font:500 19px/1.35 Inter;color:#C9D8FF;margin-top:10px}
.foot{position:absolute;left:60px;right:60px;bottom:54px;display:flex;justify-content:space-between;align-items:flex-end}
.price{font-family:Anton,sans-serif;font-size:130px;line-height:.8}
.price small{display:block;font:600 16px/1 "JetBrains Mono",monospace;letter-spacing:.18em;color:#8FB0FF;margin-bottom:14px}
.press{display:flex;align-items:center;gap:18px;background:linear-gradient(180deg,#fff,#DDE6FF);color:#06123F;border-radius:999px;padding:18px 34px 18px 18px;
  font:800 26px/1 Inter;letter-spacing:.04em;text-transform:uppercase;box-shadow:0 0 0 6px rgba(120,170,255,.25),0 0 50px rgba(90,150,255,.7)}
.press .btn{width:52px;height:52px;border-radius:50%;background:#06123F;display:grid;place-items:center}
.press .btn b{width:0;height:0;border-left:18px solid #fff;border-top:11px solid transparent;border-bottom:11px solid transparent;margin-left:5px}
.press small{display:block;font:600 13px/1 "JetBrains Mono",monospace;letter-spacing:.16em;color:#4A5D99;margin-bottom:6px}
'''

NEXTGEN_BODY = f'''
<div class="beam b1"></div><div class="beam b2"></div><div class="beam b3"></div>
<div class="grid"></div><div class="dust"></div>
<div class="top"><span class="brand">SEVENCRUSH</span><span class="live"><i></i>Nuevo lanzamiento</span></div>
<h1>Modo<br>silencio</h1>
<div class="sub">Cancelación activa de ruido. El mundo se apaga. Tu partida, no.</div>
<div class="ring"></div>
<div class="prod">{product("ng", shell=("#3B3F4A", "#23262E", "#101217"), glow="#2F6BFF")}</div>
<div class="stats">
  <div class="stat"><div class="k">Stat 01</div><div class="v">Cancelación de ruido</div><div class="bar"><i style="width:96%"></i></div></div>
  <div class="stat"><div class="k">Stat 02</div><div class="v">Audio espacial</div><div class="bar"><i style="width:90%"></i></div></div>
  <div class="stat"><div class="k">Stat 03</div><div class="v">Localizador</div><div class="bar"><i style="width:100%"></i></div></div>
</div>
<div class="p2"><span class="tag">MULTIJUGADOR</span><div class="t">Player 2<br>sale más barato</div><div class="s">Descuento al llevar más de un par.</div></div>
<div class="foot">
  <div class="price"><small>Precio de lanzamiento</small>$69</div>
  <div class="press"><span class="btn"><b></b></span><span><small>Pulsa para</small>Comprar ahora</span></div>
</div>'''

# ---------------------------------------------------------------- 2. PORTÁTIL
PORT_CSS = '''
.ad{background:#E60023;color:#fff;font-family:Rubik,Inter,sans-serif}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.22) 3px,transparent 3.5px);background-size:30px 30px;
  -webkit-mask-image:linear-gradient(135deg,#000 0%,transparent 45%,transparent 60%,#000 100%)}
.burst{position:absolute;left:50%;top:735px;width:1500px;height:1500px;margin:-750px 0 0 -750px;
  background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.10) 0 7deg,transparent 7deg 15deg);border-radius:50%;
  -webkit-mask-image:radial-gradient(circle,#000 25%,transparent 65%)}
.top{position:absolute;left:56px;right:56px;top:50px;display:flex;justify-content:space-between;align-items:center}
.logo{font:900 30px/1 Rubik;letter-spacing:-.01em;background:#fff;color:#E60023;padding:12px 22px;border-radius:999px}
.lvl{font:700 20px/1 Rubik;letter-spacing:.08em;border:3px solid #fff;padding:10px 18px;border-radius:999px}
h1{position:absolute;left:0;right:0;top:132px;text-align:center;font-family:"Lilita One",Rubik,sans-serif;font-weight:400;font-size:118px;line-height:.94;
  letter-spacing:.005em;color:#fff;text-shadow:0 8px 0 #9E0018,0 9px 0 #9E0018,0 14px 26px rgba(0,0,0,.25)}
h1 span{color:#FFD400}
.card{position:absolute;left:180px;top:540px;width:720px;height:500px;background:#fff;border-radius:56px;
  box-shadow:0 14px 0 #9E0018,0 30px 60px rgba(0,0,0,.25)}
.card .screen{position:absolute;left:34px;right:34px;top:34px;bottom:110px;border-radius:30px;overflow:hidden;
  background:radial-gradient(circle at 50% 45%,#FFFFFF 0%,#F2F0EC 55%,#E2DED6 100%)}
.card .screen .px{position:absolute;inset:0;background-image:linear-gradient(rgba(0,0,0,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.04) 1px,transparent 1px);background-size:24px 24px}
.card .prod{position:absolute;left:136px;top:-6px;width:380px;height:366px}
.card .ctrl{position:absolute;left:44px;right:44px;bottom:30px;display:flex;justify-content:space-between;align-items:center}
.dpad{position:relative;width:62px;height:62px}
.dpad:before,.dpad:after{content:"";position:absolute;background:#2B2B2B;border-radius:6px}
.dpad:before{left:21px;top:0;width:20px;height:62px}.dpad:after{top:21px;left:0;width:62px;height:20px}
.label{font:900 22px/1 Rubik;letter-spacing:.12em;color:#2B2B2B}
.btns{display:flex;gap:14px}.btns i{width:44px;height:44px;border-radius:50%;background:#2B2B2B;box-shadow:inset 0 -4px 0 rgba(0,0,0,.4)}
.btns i:last-child{background:#E60023}
.sticker{position:absolute;display:grid;place-items:center;text-align:center;font:900 26px/1.05 Rubik;text-transform:uppercase}
.s1{right:70px;top:500px;width:190px;height:190px;color:#E60023;background:#FFD400;transform:rotate(12deg);
  clip-path:polygon(50% 0,61% 13%,77% 6%,80% 23%,96% 26%,89% 41%,100% 54%,86% 63%,90% 80%,73% 80%,65% 96%,50% 87%,35% 96%,27% 80%,10% 80%,14% 63%,0 54%,11% 41%,4% 26%,20% 23%,23% 6%,39% 13%)}
.s2{left:40px;top:640px;width:250px;padding:22px 20px;background:#fff;color:#2B2B2B;border-radius:28px;transform:rotate(-6deg);font-size:24px;box-shadow:0 8px 0 #9E0018}
.s2:after{content:"";position:absolute;right:-22px;top:40px;border-left:30px solid #fff;border-top:16px solid transparent;border-bottom:16px solid transparent}
.s2 b{color:#E60023}
.star{position:absolute;width:34px;height:34px;background:#FFD400;clip-path:polygon(50% 0,62% 38%,100% 38%,69% 61%,80% 100%,50% 76%,20% 100%,31% 61%,0 38%,38% 38%)}
.feats{position:absolute;left:56px;right:56px;top:1086px;display:flex;gap:14px;justify-content:center}
.feats span{background:rgba(255,255,255,.16);border:3px solid #fff;border-radius:999px;padding:12px 20px;font:700 22px/1 Rubik}
.foot{position:absolute;left:56px;right:56px;bottom:52px;display:flex;justify-content:space-between;align-items:center}
.price{font-family:"Lilita One",sans-serif;font-size:118px;line-height:.85;color:#FFD400;text-shadow:0 7px 0 #9E0018}
.price small{display:block;font:700 20px/1 Rubik;color:#fff;text-shadow:none;letter-spacing:.06em;margin-bottom:8px}
.play{display:flex;align-items:center;gap:16px;background:#fff;color:#E60023;border-radius:999px;padding:16px 34px 16px 16px;
  font:900 32px/1 Rubik;text-transform:uppercase;box-shadow:0 10px 0 #9E0018}
.play .b{width:58px;height:58px;border-radius:50%;background:#E60023;display:grid;place-items:center}
.play .b i{width:0;height:0;border-left:20px solid #fff;border-top:12px solid transparent;border-bottom:12px solid transparent;margin-left:6px}
'''

PORT_BODY = f'''
<div class="burst"></div><div class="dots"></div>
<div class="top"><span class="logo">sevencrush</span><span class="lvl">NIVEL: SILENCIO</span></div>
<h1>¡Sube la<br>partida, <span>no</span><br>el volumen!</h1>
<div class="card">
  <div class="screen"><div class="px"></div><div class="prod">{product("pt")}</div></div>
  <div class="ctrl"><div class="dpad"></div><div class="label">SEVENCRUSH</div><div class="btns"><i></i><i></i></div></div>
</div>
<div class="sticker s1">¡Nuevo!<br>ANC</div>
<div class="sticker s2">¿Los perdiste?<br><b>¡Encuéntralos!</b></div>
<div class="star" style="left:110px;top:500px"></div>
<div class="star" style="right:110px;top:990px;transform:scale(.7)"></div>
<div class="star" style="left:860px;top:150px;transform:scale(.6)"></div>
<div class="feats"><span>Cancela el ruido</span><span>Audio espacial</span><span>Más pares, más descuento</span></div>
<div class="foot">
  <div class="price"><small>SOLO</small>$69</div>
  <div class="play"><span class="b"><i></i></span>¡Lo quiero!</div>
</div>'''

for name, title, css, body in [
    ("nextgen", "Sevencrush — Modo silencio", NEXTGEN_CSS, NEXTGEN_BODY),
    ("portatil", "Sevencrush — Sube la partida", PORT_CSS, PORT_BODY),
]:
    (HERE / f"{name}.html").write_text(HEAD.format(title=title, css=css, body=body), encoding="utf-8")
    print("wrote", name)
