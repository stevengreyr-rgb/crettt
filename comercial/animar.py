"""Comercial animado 9:16 (TikTok): productos entran volando, textos palabra por palabra
sincronizados con la voz, transiciones whip, musica estable bajo la voz.

Necesita: fondos/p1..p5.png, cut/{switch,procon,joycons,portal,ally,deck}.png,
voz/v0..v5.wav, musica.mp3, fonts/. Salida: comercial_animado.mp4
"""
import json, math, subprocess, pathlib, sys
from multiprocessing import Pool
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy.io import wavfile

R = pathlib.Path(__file__).parent
TMP = R / "tmp"; TMP.mkdir(exist_ok=True)
W, H, FPS = 1080, 1920, 30
F_TITLE = str(R / "fonts/Lilita_One.ttf")
F_BLACK = str(R / "fonts/Rubik_wght_900.ttf")

# ---------------- guion: palabras habladas por clip + peso (como suena) ----------------
SPOKEN = [
    "Your next console is closer than you think",
    "Nintendo Switch two A bigger screen and your whole Nintendo world anywhere you go",
    "P-S-five Portal Your PlayStation from any room in the house",
    "Rog Xbox Ally Ex Your Xbox games right in your hands",
    "Steam Deck Your entire Steam library ready to play",
    "Up to twenty-five percent off And save even more when you add accessories Pick yours today",
]
DISPLAY = [  # texto que se ve para cada palabra hablada
    "YOUR NEXT CONSOLE is closer than you think.",
    "Nintendo Switch 2 A bigger screen, and your whole Nintendo world, anywhere you go.",
    "PS5 Portal Your PlayStation, from any room in the house.",
    "ROG Xbox Ally X Your Xbox games, right in your hands.",
    "Steam Deck Your entire Steam library, ready to play.",
    "Up to 25% _ off And save even more when you add accessories. Pick yours today.",
]
CHUNKS = [  # grupos de subtitulos (indices de palabras)
    [],
    [[3, 4, 5], [6, 7, 8], [9, 10], [11, 12, 13]],
    [[2, 3], [4, 5, 6], [7, 8, 9]],
    [[4, 5, 6], [7, 8, 9, 10]],
    [[2, 3], [4, 5], [6, 7, 8]],
    [[5, 6, 7, 8], [9, 10, 11, 12]],
]
LEAD = [0.3, 0.25, 0.25, 0.25, 0.25, 0.25]
TAIL = [0.35, 0.35, 0.35, 0.35, 0.35, 1.5]
TW = 0.34  # duracion del whip


def run(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def trim_voices():
    for i in range(6):
        af = ("silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,"
              "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,"
              "silenceremove=stop_periods=-1:stop_duration=0.3:stop_threshold=-45dB:stop_silence=0.2,"
              "atempo=1.07,aresample=48000,highpass=f=70,acompressor=threshold=-18dB:ratio=3:attack=5:release=80")
        run(["ffmpeg", "-y", "-i", str(R / f"voz/v{i}.wav"), "-af", af, "-ac", "1", str(TMP / f"t{i}.wav")])


def word_times(i):
    sr, x = wavfile.read(TMP / f"t{i}.wav")
    x = x.astype(np.float32); x /= (np.abs(x).max() + 1e-9)
    hop = int(sr * 0.01)
    e = np.array([np.sqrt(np.mean(x[k:k + hop] ** 2)) for k in range(0, len(x) - hop, hop)])
    db = 20 * np.log10(e + 1e-9); on = db > db.max() - 32
    segs, k = [], 0
    while k < len(on):
        if on[k]:
            j = k
            while j < len(on) and on[j]: j += 1
            segs.append([k * 0.01, j * 0.01]); k = j
        else: k += 1
    merged = []
    for s in segs:
        if merged and s[0] - merged[-1][1] < 0.09: merged[-1][1] = s[1]
        else: merged.append(s)
    words = SPOKEN[i].split()
    wts = np.array([len(w.replace("-", "")) + 1.5 for w in words], float)
    total_speech = sum(b - a for a, b in merged)
    cum = np.concatenate([[0], np.cumsum(wts)]) / wts.sum() * total_speech

    def to_real(s):
        acc = 0
        for a, b in merged:
            if s <= acc + (b - a): return a + (s - acc)
            acc += b - a
        return merged[-1][1]
    starts = [to_real(c) for c in cum[:-1]]
    return starts, len(x) / sr


# ---------------- utilidades graficas ----------------
def ease_out_back(p, s=1.6):
    p = min(max(p, 0), 1) - 1
    return 1 + p * p * ((s + 1) * p + s)


def ease_out(p): p = min(max(p, 0), 1); return 1 - (1 - p) ** 3


def ease_io(p): p = min(max(p, 0), 1); return p * p * (3 - 2 * p)


def load_rgba(path, width=None):
    im = Image.open(path).convert("RGBA")
    if width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32) / 255
    a[..., :3] *= a[..., 3:4]  # premultiplicado
    return a


def blend(canvas, img, cx, cy, scale=1.0, angle=0.0, alpha=1.0, blur=0):
    """Compone una imagen RGBA premultiplicada centrada en (cx,cy) con escala/rotacion."""
    if alpha <= 0.003 or scale <= 0.01: return
    h, w = img.shape[:2]
    M = cv2.getRotationMatrix2D((w / 2, h / 2), angle, scale)
    cos, sin = abs(M[0, 0]), abs(M[0, 1])
    nw, nh = int(h * sin + w * cos) + 4, int(h * cos + w * sin) + 4
    M[0, 2] += nw / 2 - w / 2; M[1, 2] += nh / 2 - h / 2
    out = cv2.warpAffine(img, M, (nw, nh), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)
    if blur > 1:
        k = int(blur) | 1; out = cv2.blur(out, (k, 1))
    x0, y0 = int(round(cx - nw / 2)), int(round(cy - nh / 2))
    X0, Y0, X1, Y1 = max(x0, 0), max(y0, 0), min(x0 + nw, W), min(y0 + nh, H)
    if X1 <= X0 or Y1 <= Y0: return
    src = out[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0] * alpha
    dst = canvas[Y0:Y1, X0:X1]
    dst *= (1 - src[..., 3:4]); dst += src[..., :3]


def text_img(txt, font, size, fill=(255, 255, 255), stroke=0, stroke_fill=(0, 0, 0), shadow=True):
    f = ImageFont.truetype(font, size)
    bb = f.getbbox(txt, stroke_width=stroke)
    asc, desc = f.getmetrics()
    pad = 40
    im = Image.new("RGBA", (bb[2] - bb[0] + pad * 2, asc + desc + stroke * 2 + pad * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    pos = (pad - bb[0], pad + stroke)
    if shadow:
        sh = Image.new("RGBA", im.size, (0, 0, 0, 0))
        ImageDraw.Draw(sh).text((pos[0], pos[1] + size * 0.08), txt, font=f, fill=(0, 0, 0, 170),
                                stroke_width=stroke, stroke_fill=(0, 0, 0, 170))
        im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(size * 0.07)))
        d = ImageDraw.Draw(im)
    d.text(pos, txt, font=f, fill=fill, stroke_width=stroke, stroke_fill=stroke_fill)
    a = np.asarray(im).astype(np.float32) / 255; a[..., :3] *= a[..., 3:4]
    return a


def pill_img(txt, size, bg, fg, padx=28, pady=16, radius=14):
    f = ImageFont.truetype(F_BLACK, size)
    bb = f.getbbox(txt)
    w, h = bb[2] - bb[0] + padx * 2, bb[3] - bb[1] + pady * 2
    im = Image.new("RGBA", (w + 30, h + 30), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((15, 21, 15 + w, 21 + h), radius, fill=(0, 0, 0, 90))
    d.rounded_rectangle((15, 15, 15 + w, 15 + h), radius, fill=bg)
    d.text((15 + padx - bb[0], 15 + pady - bb[1]), txt, font=f, fill=fg)
    a = np.asarray(im).astype(np.float32) / 255; a[..., :3] *= a[..., 3:4]
    return a


def cover(path, extra=1.10):
    im = Image.open(path).convert("RGB")
    s = max(W / im.width, H / im.height) * extra
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    return np.asarray(im).astype(np.float32) / 255


def plate_frame(pl, t, dur, drift=(0, 0)):
    """Fondo con push-in lento y deriva."""
    z = 1.0 + 0.06 * (t / max(dur, 0.1))
    h, w = pl.shape[:2]
    cw, ch = W * (w / W / 1.10) / z, H * (h / H / 1.10) / z
    cx = w / 2 + drift[0] * t; cy = h / 2 + drift[1] * t
    M = np.array([[W / cw, 0, -(cx - cw / 2) * W / cw], [0, H / ch, -(cy - ch / 2) * H / ch]], np.float32)
    return cv2.warpAffine(pl, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)


RNG = np.random.default_rng(7)
PART = RNG.random((90, 5))  # x, y, size, speed, phase


def particles(canvas, t, color, n=70, rise=True, strength=0.8):
    lay = np.zeros((H // 2, W // 2, 3), np.float32)
    for k in range(n):
        x, y, s, v, ph = PART[k]
        yy = (y * H - (t * (40 + 120 * v)) * (1 if rise else -1)) % H
        xx = x * W + 25 * math.sin(t * (0.6 + v) + ph * 6)
        tw = 0.5 + 0.5 * math.sin(t * 3 * (0.5 + v) + ph * 9)
        cv2.circle(lay, (int(xx / 2), int(yy / 2)), max(1, int(1 + s * 2.5)), [c * tw for c in color], -1, cv2.LINE_AA)
    lay = cv2.GaussianBlur(lay, (0, 0), 2.2) * 2.2 + lay
    lay = cv2.resize(lay, (W, H))
    canvas += lay * strength


def shine(img, p):
    """Barrido de brillo diagonal sobre el producto (p 0..1)."""
    if p <= 0 or p >= 1: return img
    h, w = img.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    c = -0.3 * w + p * 1.6 * (w + h * 0.5)
    band = np.exp(-((xx + yy * 0.5 - c) / (w * 0.06)) ** 2) * 0.55
    out = img.copy(); out[..., :3] += band[..., None] * img[..., 3:4]
    return out


def reflect(canvas, img, cx, cy, scale, angle, alpha, floor_y, strength=0.28):
    h, w = img.shape[:2]
    fl = img[::-1].copy()
    g = np.linspace(1, 0, h, dtype=np.float32) ** 1.6
    fl *= g[:, None, None]
    ry = floor_y + (floor_y - cy)
    blend(canvas, fl, cx, ry, scale, -angle, alpha * strength)


def shadow(canvas, cx, y, w, alpha):
    lay = np.zeros((H, W), np.float32)
    cv2.ellipse(lay, (int(cx), int(y)), (int(w * 0.42), int(w * 0.05)), 0, 0, 360, 1, -1, cv2.LINE_AA)
    lay = cv2.GaussianBlur(lay, (0, 0), 18) * 0.55 * alpha
    canvas *= (1 - lay[..., None])


# ---------------- assets ----------------
A = {}


def assets():
    if A: return A
    A["plates"] = {i: cover(R / f"fondos/p{i}.png") for i in range(1, 6)}
    A["prod"] = {
        "switch": load_rgba(R / "cut/switch.png", 900), "procon": load_rgba(R / "cut/procon.png", 330),
        "joycons": load_rgba(R / "cut/joycons.png", 290), "portal": load_rgba(R / "cut/portal.png", 960),
        "ally": load_rgba(R / "cut/ally.png", 930), "deck": load_rgba(R / "cut/deck.png", 960),
    }
    A["small"] = {k: load_rgba(R / f"cut/{k}.png", wd) for k, wd in
                  [("switch", 560), ("portal", 600), ("ally", 590), ("deck", 600)]}
    A["end"] = {k: load_rgba(R / f"cut/{k}.png", wd) for k, wd in
                [("switch", 470), ("portal", 480), ("ally", 470), ("deck", 480)]}
    tl = json.load(open(TMP / "timeline.json"))
    A["tl"] = tl
    A["txt"] = {}
    for i in range(6):
        disp = DISPLAY[i].split()
        A["txt"][i] = {
            "w": [text_img(w, F_BLACK, 66, (255, 255, 255), 5) for w in disp],
            "y": [text_img(w, F_BLACK, 66, (255, 214, 0), 5) for w in disp],
        }
    A["title"] = {
        1: text_img("SWITCH 2", F_TITLE, 168), 2: text_img("PS5 PORTAL", F_TITLE, 150),
        3: text_img("ALLY X", F_TITLE, 176), 4: text_img("STEAM DECK", F_TITLE, 150),
    }
    A["eye"] = {
        1: pill_img("NINTENDO", 36, (255, 255, 255), (17, 17, 17)),
        2: pill_img("PLAYSTATION", 36, (255, 255, 255), (17, 17, 17)),
        3: pill_img("ROG XBOX", 36, (57, 255, 20), (17, 17, 17)),
        4: pill_img("VALVE", 36, (94, 242, 255), (17, 17, 17)),
        5: pill_img("LIMITED-TIME SALE", 36, (17, 17, 17), (255, 212, 0)),
    }
    A["intro"] = [text_img(w, F_TITLE, 150) for w in ["YOUR", "NEXT", "CONSOLE"]]
    A["upto"] = text_img("UP TO", F_TITLE, 190, (17, 17, 17), shadow=False)
    A["off"] = text_img("25% OFF", F_TITLE, 230, (17, 17, 17), shadow=False)
    A["chip"] = pill_img("+ EXTRA SAVINGS WITH ACCESSORIES", 34, (228, 0, 43), (255, 255, 255))
    A["pick"] = text_img("Pick yours today.", F_BLACK, 74, (17, 17, 17), shadow=False)
    return A


# ---------------- textos sincronizados ----------------
def wt(i, k):
    tl = A["tl"]; return tl["starts"][i] + LEAD[i] + tl["words"][i][k]


def captions(canvas, i, T, y=1560):
    chunks = CHUNKS[i]
    if not chunks: return
    tl = A["tl"]; end = tl["starts"][i] + tl["durs"][i]
    for c, ch in enumerate(chunks):
        t0 = wt(i, ch[0]) - 0.05
        t1 = wt(i, chunks[c + 1][0]) - 0.05 if c + 1 < len(chunks) else (wt(5, 13) - 0.08 if i == 5 else end - 0.1)
        if not (t0 <= T < t1): continue
        imgs = A["txt"][i]
        ws = [imgs["w"][k].shape[1] - 80 for k in ch]
        gap = 18; total = sum(ws) + gap * (len(ch) - 1)
        x = W / 2 - total / 2
        out_p = ease_io((T - (t1 - 0.12)) / 0.12) if c + 1 < len(chunks) else 0
        for k, wdt in zip(ch, ws):
            ts = wt(i, k) - 0.04
            if T >= ts:
                p = (T - ts) / 0.16
                sc = 0.55 + 0.45 * ease_out_back(p, 2.2)
                nxt = ch.index(k) + 1 < len(ch) and T >= wt(i, ch[ch.index(k) + 1]) - 0.04
                active = not nxt and (c + 1 >= len(chunks) or T < t1)
                im = imgs["y"][k] if active else imgs["w"][k]
                blend(canvas, im, x + wdt / 2, y - 18 * (1 - ease_out(p)) - 40 * out_p, sc,
                      alpha=min(1, p * 3) * (1 - out_p))
            x += wdt + gap


def title_slam(canvas, i, T, y=330):
    t0 = wt(i, 0) - 0.05
    if T < t0: return 0
    p = (T - t0) / 0.28
    sc = 1.6 - 0.6 * ease_out(p)
    blend(canvas, A["eye"][i], W / 2, y - 140 + 30 * (1 - ease_out(p * 1.3)), 1, -2, min(1, p * 2))
    blend(canvas, A["title"][i], W / 2, y, sc, 0, min(1, p * 2.5))
    return max(0, 1 - (T - t0) / 0.22)  # intensidad de sacudida


# ---------------- escenas ----------------
def fly(t, t0, side, dur=0.6):
    """Devuelve (dx, rot, blur, p) para un producto que entra desde un lado."""
    p = (t - t0) / dur
    if p <= 0: return None
    e = ease_out_back(p, 1.4)
    dx = side * 1300 * (1 - e)
    rot = side * -22 * (1 - ease_out(p))
    v = abs(side * 1300 * (1 - ease_out_back(min(p + 0.05, 1), 1.4))) - abs(dx)
    blur = min(60, abs(v) * 0.9) if p < 0.8 else 0
    return dx, rot, blur, p


def product(canvas, img, t, t0, side, cx, cy, ang=0.0, floor=None, bob=12, shine_t=0.9, refl=0.28):
    f = fly(t, t0, side)
    if not f: return
    dx, rot, blur, p = f
    tt = t - t0
    by = bob * math.sin(tt * 2.6) * ease_out(p)
    ra = 1.4 * math.sin(tt * 1.9) * ease_out(p)
    im = shine(img, (tt - shine_t) / 0.7)
    if floor:
        shadow(canvas, cx + dx, floor + 10, img.shape[1] * (0.9 - 0.1 * math.sin(tt * 2.6)), min(1, p))
        reflect(canvas, im, cx + dx, cy + by, 1, ang + rot + ra, 1, floor, refl)
    blend(canvas, im, cx + dx, cy + by, 1, ang + rot + ra, 1, blur)


def neon_bg(t):
    c = np.zeros((H, W, 3), np.float32)
    yy = np.linspace(0, 1, H, dtype=np.float32)[:, None, None]
    c += np.array([0.02, 0.01, 0.06], np.float32) * (1 - yy) + np.array([0.06, 0.0, 0.10], np.float32) * yy
    lay = np.zeros((H // 2, W // 2, 3), np.float32)
    cols = [(0.2, 0.5, 1.0), (1.0, 0.2, 0.9), (0.6, 0.3, 1.0), (1, 1, 1)]
    for k, col in enumerate(cols):
        pts = []
        for x in range(-20, W // 2 + 40, 12):
            y = (420 + k * 110) / 2 + 90 * math.sin(x / 95 + t * (1.1 + 0.3 * k) + k * 1.7) / 2 \
                + 40 * math.sin(x / 41 - t * 1.7 + k) / 2
            pts.append((x, int(y)))
        cv2.polylines(lay, [np.array(pts, np.int32)], False, col, 2, cv2.LINE_AA)
    glow = cv2.GaussianBlur(lay, (0, 0), 9) * 3.0
    lay = cv2.resize(lay + glow, (W, H))
    return np.clip(c + lay * 0.9, 0, 1.5)


def scene(i, t, T):
    """Renderiza la escena i en tiempo local t (T = tiempo global)."""
    tl = A["tl"]; dur = tl["durs"][i]; P = A["prod"]
    shake = 0
    if i == 0:
        c = neon_bg(t)
        particles(c, t, (0.6, 0.7, 1.0), 50)
        s = A["small"]
        prods = [("switch", 650, -1, 4), ("portal", 880, 1, -6), ("ally", 1115, -1, 5), ("deck", 1360, 1, -4)]
        for k, (nm, y, side, ang) in enumerate(prods):
            product(c, s[nm], t, 0.05 + k * 0.22, side, 540, y, ang, bob=10, shine_t=1.0 + k * 0.15)
        for k in range(3):
            ts = wt(0, k) - tl["starts"][0] - 0.05
            if t >= ts:
                p = (t - ts) / 0.25
                y = 200 + k * 0  # una linea por palabra, apiladas
                pos = [(300, 230), (750, 230), (540, 390)][k]
                blend(c, A["intro"][k], pos[0], pos[1] + 30 * (1 - ease_out(p)), 0.6 + 0.4 * ease_out_back(p, 2),
                      0, min(1, p * 2.5))
                if p < 1: shake = max(shake, 0.6 * (1 - p))
        # "is closer than you think."
        imgs = A["txt"][0]; ks = list(range(3, 8))
        ws = [imgs["w"][k].shape[1] - 80 for k in ks]; tot = sum(ws) + 18 * 4; x = W / 2 - tot / 2
        for k, wd in zip(ks, ws):
            ts = wt(0, k) - 0.04
            if T >= ts:
                p = (T - ts) / 0.16
                blend(c, imgs["w"][k], x + wd / 2, 1600 - 18 * (1 - ease_out(p)), 0.55 + 0.45 * ease_out_back(p, 2.2),
                      alpha=min(1, p * 3))
            x += wd + 18
    elif i == 1:
        c = plate_frame(A["plates"][1], t, dur).copy()
        particles(c, t, (1, 0.8, 0.8), 40, strength=0.5)
        product(c, P["procon"], t, 0.35, -1, 300, 1330, 0, floor=1480, bob=8, refl=0.2)
        product(c, P["joycons"], t, 0.48, 1, 790, 1320, 0, floor=1480, bob=9, refl=0.2)
        product(c, P["switch"], t, 0.0, 1, 540, 1000, 0, floor=1480, shine_t=0.8, refl=0.18)
        shake = title_slam(c, 1, T); captions(c, 1, T)
    elif i == 2:
        c = plate_frame(A["plates"][2], t, dur).copy()
        shapes_bg(c, t)
        product(c, P["portal"], t, 0.0, -1, 540, 1010, 0, floor=1500, refl=0.3)
        shake = title_slam(c, 2, T); captions(c, 2, T)
    elif i == 3:
        c = plate_frame(A["plates"][3], t, dur).copy()
        pulse = 0.12 * (0.5 + 0.5 * math.sin(t * 6))
        c *= (1 + pulse * np.array([0.3, 1.0, 0.3], np.float32))
        particles(c, t, (0.4, 1.0, 0.3), 70, strength=0.9)
        product(c, P["ally"], t, 0.0, 1, 540, 1010, 0, floor=1460, refl=0.3)
        shake = title_slam(c, 3, T); captions(c, 3, T)
    elif i == 4:
        c = plate_frame(A["plates"][4], t, dur).copy()
        particles(c, t, (0.6, 0.9, 1.0), 80, strength=0.9)
        product(c, P["deck"], t, 0.0, -1, 540, 1010, 0, floor=1440, refl=0.3)
        shake = title_slam(c, 4, T); captions(c, 4, T)
    else:
        c = plate_frame(A["plates"][5], t, dur).copy()
        particles(c, t, (1, 1, 0.8), 40, strength=0.6)
        e = A["end"]
        lineup = [("ally", 300, 1030, 4, -1, 0.0), ("deck", 785, 1035, -4, 1, 0.15),
                  ("portal", 300, 1300, -3, -1, 0.3), ("switch", 785, 1305, 3, 1, 0.45)]
        for nm, x, y, ang, side, d0 in lineup:
            product(c, e[nm], t, d0, side, x, y, ang, bob=6, shine_t=1.4 + d0)
        # UP TO / 25% OFF sincronizado con la voz
        for img, k, y in [(A["upto"], 0, 300), (A["off"], 2, 500)]:
            ts = wt(5, k) - 0.05
            if T >= ts:
                p = (T - ts) / 0.3
                blend(c, img, W / 2, y, 1.7 - 0.7 * ease_out_back(p, 1.8), -3 * (1 - ease_out(p)), min(1, p * 3))
                if p < 1: shake = max(shake, 1 - p)
        ts = wt(5, 0) - 0.3
        if T >= ts:
            p = (T - ts) / 0.3
            blend(c, A["eye"][5], W / 2, 150 - 40 * (1 - ease_out(p)), 1, -2, min(1, p * 2))
        ts = wt(5, 6) - 0.05
        if T >= ts:
            p = (T - ts) / 0.3
            blend(c, A["chip"], W / 2, 690, 0.6 + 0.4 * ease_out_back(p, 2), 1.5, min(1, p * 3))
        captions(c, 5, T, y=1680)
        ts = wt(5, 13) - 0.05
        if T >= ts:
            p = (T - ts) / 0.25
            blend(c, A["pick"], W / 2, 1680, 0.6 + 0.4 * ease_out_back(p, 2), 0, min(1, p * 3))
    if shake > 0:
        dx = int(14 * shake * math.sin(T * 90)); dy = int(10 * shake * math.cos(T * 77))
        c = np.roll(c, (dy, dx), axis=(0, 1))
    return c


SH = RNG.random((14, 5))


def shapes_bg(c, t):
    lay = np.zeros((H, W, 3), np.float32)
    for k in range(14):
        x, y, s, v, ph = SH[k]
        cx = int(x * W + 40 * math.sin(t * 0.7 + ph * 6))
        cy = int((y * 1300 + 120 - t * (30 + 50 * v)) % 1400 + 80)
        r = int(28 + s * 30); a = t * (20 + 30 * v) + ph * 360
        kind = k % 4
        if kind == 0: cv2.circle(lay, (cx, cy), r, (1, 1, 1), 7, cv2.LINE_AA)
        elif kind == 1:
            pts = [(cx + r * math.cos(math.radians(a + q * 120)), cy + r * math.sin(math.radians(a + q * 120))) for q in range(3)]
            cv2.polylines(lay, [np.array(pts, np.int32)], True, (1, 1, 1), 7, cv2.LINE_AA)
        elif kind == 2:
            pts = [(cx + r * math.cos(math.radians(a + 45 + q * 90)), cy + r * math.sin(math.radians(a + 45 + q * 90))) for q in range(4)]
            cv2.polylines(lay, [np.array(pts, np.int32)], True, (1, 1, 1), 7, cv2.LINE_AA)
        else:
            for q in (45, 135):
                dx, dy = r * math.cos(math.radians(a + q)), r * math.sin(math.radians(a + q))
                cv2.line(lay, (int(cx - dx), int(cy - dy)), (int(cx + dx), int(cy + dy)), (1, 1, 1), 7, cv2.LINE_AA)
    lay = cv2.GaussianBlur(lay, (0, 0), 1.2)
    c += lay * 0.35


def frame(n):
    T = n / FPS
    tl = A["tl"]; st, du = tl["starts"], tl["durs"]
    i = max(k for k in range(6) if st[k] <= T + 1e-6)
    img = scene(i, T - st[i], T)
    # whip con la siguiente/anterior escena
    for j, sign in ((i + 1, 1), (i, 0)):
        if sign and j < 6 and T > st[j] - TW / 2:
            a, b, jj = i, j, j
        elif not sign and i > 0 and T < st[i] + TW / 2:
            a, b, jj = i - 1, i, i
        else: continue
        p = ease_io((T - (st[jj] - TW / 2)) / TW)
        d = 1 if jj % 2 else -1
        A_ = scene(a, T - st[a], T) if a != i else img
        B_ = scene(b, T - st[b], T) if b != i else img
        off = int(p * W) * d
        out = np.empty_like(img)
        sa = np.roll(A_, -off, axis=1); sb = np.roll(B_, W * d - off, axis=1)
        split = W - int(p * W) if d == 1 else int(p * W)
        if d == 1: out[:, :split] = sa[:, :split]; out[:, split:] = sb[:, split:]
        else: out[:, split:] = sa[:, split:]; out[:, :split] = sb[:, :split]
        k = int(1 + 120 * math.sin(math.pi * p)) | 1
        img = cv2.blur(out, (k, 1))
        break
    return (np.clip(img, 0, 1) * 255).astype(np.uint8)


def render_range(args):
    a, b, path = args
    assets()
    p = subprocess.Popen(["ffmpeg", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
                          "-i", "-", "-c:v", "libx264", "-crf", "16", "-preset", "medium", "-pix_fmt", "yuv420p", path],
                         stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for n in range(a, b):
        p.stdin.write(frame(n).tobytes())
    p.stdin.close(); p.wait()
    return path


def build_audio(tl):
    st, total = tl["starts"], tl["total"]
    ins, fc, speech = [], [], []
    for i in range(6):
        ins += ["-i", str(TMP / f"t{i}.wav")]
        ms = int((st[i] + LEAD[i]) * 1000)
        fc.append(f"[{i}:a]aresample=48000,adelay={ms}|{ms}[v{i}]")
        speech.append((st[i] + LEAD[i] - 0.1, st[i] + LEAD[i] + tl["vlen"][i] + 0.15))
    fc.append("".join(f"[v{i}]" for i in range(6)) +
              f"amix=inputs=6:normalize=0,volume=1.5,apad=whole_dur={total}[vo]")
    # musica: nivel fijo bajo durante la voz, sube suave en los huecos (sin bombeo)
    expr = "0.30"
    for a, b in speech:
        expr = f"if(between(t,{a:.2f},{b:.2f}),0.16,{expr})"
    ins += ["-i", str(R / "musica.mp3")]
    fc.append(f"[6:a]aresample=48000,atrim=0:{total},volume='{expr}':eval=frame,"
              f"lowpass=f=12000,afade=t=in:d=0.2,afade=t=out:st={total - 1.0}:d=1.0[mu0]")
    fc.append("[mu0]firequalizer=gain_entry='entry(250,0);entry(1500,-4);entry(3500,-5);entry(6000,0)'[mu]")
    extra = []
    for i in range(1, 6):  # whoosh en cada transicion
        t0 = int((st[i] - TW / 2 - 0.12) * 1000)
        fc.append(f"anoisesrc=d=0.55:c=pink:a=0.6,highpass=f=700,lowpass=f=6500,afade=t=in:d=0.3:curve=exp,"
                  f"afade=t=out:st=0.3:d=0.25,volume=0.3,aformat=sample_rates=48000:channel_layouts=mono,adelay={t0}[w{i}]")
        extra.append(f"[w{i}]")
    for i in range(1, 6):  # golpe grave al aterrizar el producto
        t0 = int((st[i] + 0.42) * 1000)
        fc.append(f"sine=f=55:d=0.3,volume='0.9*exp(-12*t)':eval=frame,aformat=sample_rates=48000:channel_layouts=mono,"
                  f"adelay={t0}[k{i}]")
        extra.append(f"[k{i}]")
    fc.append(f"[vo][mu]{''.join(extra)}amix=inputs={2 + len(extra)}:normalize=0,"
              f"loudnorm=I=-14:TP=-1.5:LRA=11,atrim=0:{total}[a]")
    run(["ffmpeg", "-y", *ins, "-filter_complex", ";".join(fc), "-map", "[a]", "-ac", "2", "-ar", "48000",
         str(TMP / "audio_anim.wav")])


def main():
    trim_voices()
    words, vlen = [], []
    for i in range(6):
        w, L = word_times(i); words.append(w); vlen.append(L)
    durs = [round(LEAD[i] + vlen[i] + TAIL[i], 3) for i in range(6)]
    starts = list(np.concatenate([[0], np.cumsum(durs)[:-1]]).round(3))
    total = round(sum(durs), 3)
    tl = dict(starts=[float(s) for s in starts], durs=durs, total=total, words=words, vlen=vlen)
    json.dump(tl, open(TMP / "timeline.json", "w"), indent=1)
    print("escenas", durs, "total", total)
    N = int(total * FPS)
    if len(sys.argv) > 1:  # previsualizar fotogramas: python3 animar.py 1.2 5.0 ...
        assets()
        for s in sys.argv[1:]:
            Image.fromarray(frame(int(float(s) * FPS))).save(TMP / f"prev_{s}.png")
        return
    cuts = np.linspace(0, N, 9).astype(int)
    jobs = [(int(cuts[k]), int(cuts[k + 1]), str(TMP / f"seg{k}.mp4")) for k in range(8)]
    with Pool(4) as pool:
        segs = pool.map(render_range, jobs)
    (TMP / "segs.txt").write_text("".join(f"file '{s}'\n" for s in segs))
    run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(TMP / "segs.txt"), "-c", "copy", str(TMP / "video_anim.mp4")])
    build_audio(tl)
    run(["ffmpeg", "-y", "-i", str(TMP / "video_anim.mp4"), "-i", str(TMP / "audio_anim.wav"), "-map", "0:v", "-map", "1:a",
         "-c:v", "libx264", "-crf", "18", "-preset", "slow", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
         "-movflags", "+faststart", "-shortest", str(R / "comercial_animado.mp4")])
    print("OK", R / "comercial_animado.mp4")


if __name__ == "__main__":
    main()
