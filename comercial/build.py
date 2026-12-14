"""Comercial TV 9:16 para TikTok: 6 escenas 3D + titulos animados + voz + musica.

Uso: python3 build.py   (necesita escenas/s0..s5.png, voz/v0..v5.wav, musica.mp3)
Salida: comercial_consolas.mp4
"""
import json, subprocess, pathlib

R = pathlib.Path(__file__).parent
TMP = R / "tmp"; TMP.mkdir(exist_ok=True)
W, H, FPS, T = 1080, 1920, 30, 0.4   # T = duracion de cada transicion

# --- Textos por escena (sin marca de tienda, sin botones) ---
SCENES = [
    dict(bg="#000", top=('<div class="h1 neon">YOUR NEXT<br>CONSOLE</div>'
                         '<div class="sub">is closer than you think.</div>'), bot=""),
    dict(bg="#E4002B", top='<div class="eye">01 &nbsp;·&nbsp; NINTENDO</div><div class="h1">SWITCH 2</div>',
         bot='<div class="line">Bigger screen.<br>Your Nintendo world, anywhere.</div>'),
    dict(bg="#0A3DFF", top='<div class="eye">02 &nbsp;·&nbsp; PLAYSTATION</div><div class="h1">PS5 PORTAL</div>',
         bot='<div class="line">Your PS5,<br>from any room in the house.</div>'),
    dict(bg="#000", top='<div class="eye g">03 &nbsp;·&nbsp; ROG XBOX</div><div class="h1">ALLY X</div>',
         bot='<div class="line">Your Xbox games,<br>right in your hands.</div>'),
    dict(bg="#2B0A5C", top='<div class="eye c">04 &nbsp;·&nbsp; VALVE</div><div class="h1">STEAM DECK</div>',
         bot='<div class="line">Your entire Steam library,<br>ready to play.</div>'),
    dict(bg="#FFD400", top=('<div class="eye k">LIMITED-TIME SALE</div>'
                            '<div class="h1 k big">UP TO<br>25% OFF</div>'
                            '<div class="chip">+ EXTRA SAVINGS WHEN YOU ADD ACCESSORIES</div>'),
         bot='<div class="line k2">Pick yours today.</div>'),
]

CSS = """
@import url('https://fonts.googleapis.com/css2?family=Lilita+One&family=Rubik:wght@600;800;900&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;background:transparent}
.layer{position:absolute;left:0;right:0;text-align:center;color:#fff;font-family:Rubik,sans-serif}
.top{top:190px}.bot{top:1430px}
.eye{display:inline-block;font:900 34px/1 Rubik;letter-spacing:.14em;background:#fff;color:#111;
     padding:14px 26px;border-radius:12px;transform:rotate(-2deg);margin-bottom:22px;box-shadow:0 8px 24px rgba(0,0,0,.35)}
.eye.g{background:#39FF14}.eye.c{background:#5EF2FF}.eye.k{background:#111;color:#FFD400}
.h1{font:400 150px/.92 "Lilita One";letter-spacing:.01em;text-shadow:0 10px 0 rgba(0,0,0,.28),0 18px 40px rgba(0,0,0,.45)}
.h1.big{font-size:200px}
.h1.k{color:#111;text-shadow:0 10px 0 rgba(255,255,255,.45)}
.h1.neon{font-size:132px;text-shadow:0 0 18px #7a5cff,0 0 46px #3b8bff,0 10px 0 rgba(0,0,0,.4)}
.sub{font:800 52px/1.15 Rubik;margin-top:26px;text-shadow:0 3px 0 #000,0 0 14px #000,0 4px 30px rgba(0,0,0,.95)}
.chip{display:inline-block;margin-top:30px;font:900 30px/1.1 Rubik;letter-spacing:.04em;background:#E4002B;color:#fff;
      padding:16px 24px;border-radius:14px;transform:rotate(1.5deg)}
.line{font:800 50px/1.18 Rubik;padding:0 90px;text-shadow:0 4px 0 rgba(0,0,0,.35),0 6px 26px rgba(0,0,0,.75)}
.line.k2{color:#111;font-size:66px;text-shadow:none;margin-top:90px}
"""


def html(inner, cls):
    return f"<html><head><style>{CSS}</style></head><body><div class='layer {cls}'>{inner}</div></body></html>"


def render_overlays():
    jobs = []
    for i, s in enumerate(SCENES):
        for part in ("top", "bot"):
            f = TMP / f"o{i}_{part}.html"
            f.write_text(html(s[part], part))
            jobs.append([str(f), str(TMP / f"o{i}_{part}.png")])
    js = TMP / "shot.js"
    js.write_text("""const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1080,height:1920}});const jobs=%s;
for(const [h,o] of jobs){await p.goto('file://'+h);await p.evaluate(()=>document.fonts.ready);
await p.waitForTimeout(250);await p.screenshot({path:o,omitBackground:true});}await b.close();})();""" % json.dumps(jobs))
    subprocess.run(["node", str(js)], check=True)


def run(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def dur(f):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)],
                         capture_output=True, text=True).stdout
    return float(out)


def trim_voices():
    lens = []
    for i in range(6):
        o = TMP / f"t{i}.wav"
        trim = ("silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,"
                "areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,"
                "silenceremove=stop_periods=-1:stop_duration=0.3:stop_threshold=-45dB:stop_silence=0.22,atempo=1.07,"
                "aresample=48000,highpass=f=70,acompressor=threshold=-18dB:ratio=3:attack=5:release=80")
        run(["ffmpeg", "-y", "-i", str(R / f"voz/v{i}.wav"), "-af", trim, "-ac", "2", str(o)])
        lens.append(dur(o))
    return lens


def scene_clip(i, d):
    frames = round(d * FPS)
    zoom = "1+0.12*on/{n}".format(n=frames) if i % 2 == 0 else "1.12-0.10*on/{n}".format(n=frames)
    ease_top = "-70*(1-min(1,max(0,(t-0.18)/0.35)))"
    ease_bot = "70*(1-min(1,max(0,(t-0.55)/0.35)))"
    fc = (f"[0:v]scale=2160:-2,crop=2160:3840,zoompan=z='{zoom}':d={frames}:s={W}x{H}:fps={FPS}"
          f":x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)',format=yuv420p[bg];"
          f"[1:v]format=rgba,fade=in:st=0.18:d=0.35:alpha=1[ot];"
          f"[2:v]format=rgba,fade=in:st=0.55:d=0.35:alpha=1[ob];"
          f"[bg][ot]overlay=x=0:y='{ease_top}':shortest=1[v1];"
          f"[v1][ob]overlay=x=0:y='{ease_bot}':shortest=1,format=yuv420p[v]")
    run(["ffmpeg", "-y", "-i", str(R / f"escenas/s{i}.png"),
         "-loop", "1", "-t", f"{d}", "-i", str(TMP / f"o{i}_top.png"),
         "-loop", "1", "-t", f"{d}", "-i", str(TMP / f"o{i}_bot.png"),
         "-filter_complex", fc, "-map", "[v]", "-t", f"{d}", "-r", str(FPS),
         "-c:v", "libx264", "-crf", "16", "-preset", "medium", str(TMP / f"c{i}.mp4")])


def main():
    render_overlays()
    vl = trim_voices()
    lead = [0.35, 0.3, 0.3, 0.3, 0.3, 0.3]
    tail = [0.45, 0.4, 0.4, 0.4, 0.4, 1.2]
    d = [round(lead[i] + vl[i] + tail[i] + (T if i else 0), 2) for i in range(6)]
    starts, acc = [], 0.0
    for i in range(6):
        starts.append(acc); acc += d[i] - T
    total = round(acc + T, 2)
    print("voz", [round(x, 2) for x in vl], "escenas", d, "total", total)

    for i in range(6):
        scene_clip(i, d[i])

    # --- Video: cadena de transiciones ---
    trans = ["circleopen", "slideleft", "smoothup", "wiperight", "zoomin"]
    inputs = sum([["-i", str(TMP / f"c{i}.mp4")] for i in range(6)], [])
    fc, prev = [], "[0:v]"
    for i in range(1, 6):
        out = f"[x{i}]"
        fc.append(f"{prev}[{i}:v]xfade=transition={trans[i-1]}:duration={T}:offset={starts[i]:.3f}{out}")
        prev = out
    run(["ffmpeg", "-y", *inputs, "-filter_complex", ";".join(fc), "-map", prev,
         "-c:v", "libx264", "-crf", "16", "-preset", "medium", "-pix_fmt", "yuv420p", str(TMP / "video.mp4")])

    # --- Audio: voz + musica (con ducking) + whooshes en cada transicion ---
    ain = []
    afc = []
    for i in range(6):
        ain += ["-i", str(TMP / f"t{i}.wav")]
        ms = int((starts[i] + lead[i] + (T if i else 0)) * 1000)
        afc.append(f"[{i}:a]adelay={ms}|{ms}[v{i}]")
    afc.append("".join(f"[v{i}]" for i in range(6)) + f"amix=inputs=6:normalize=0,volume=1.6,apad=whole_dur={total},asplit=2[vo][sc]")
    ain += ["-i", str(R / "musica.mp3")]
    afc.append(f"[6:a]aresample=48000,atrim=0:{total},afade=t=in:d=0.3,afade=t=out:st={total-0.9}:d=0.9,volume=0.55[mu]")
    afc.append("[mu][sc]sidechaincompress=threshold=0.04:ratio=6:attack=15:release=300[mud]")
    # whoosh sintetico
    wh = []
    for i in range(1, 6):
        t0 = int((starts[i] - 0.15) * 1000)
        afc.append(f"anoisesrc=d=0.6:c=pink:a=0.5,highpass=f=900,lowpass=f=7000,"
                   f"afade=t=in:d=0.35:curve=exp,afade=t=out:st=0.35:d=0.25,volume=0.35,"
                   f"aformat=channel_layouts=stereo:sample_rates=48000,adelay={t0}|{t0}[w{i}]")
        wh.append(f"[w{i}]")
    afc.append(f"[vo][mud]{''.join(wh)}amix=inputs={2+len(wh)}:normalize=0,"
               f"loudnorm=I=-14:TP=-1.5:LRA=9,atrim=0:{total}[a]")
    run(["ffmpeg", "-y", *ain, "-filter_complex", ";".join(afc), "-map", "[a]",
         "-c:a", "pcm_s16le", "-ar", "48000", str(TMP / "audio.wav")])

    run(["ffmpeg", "-y", "-i", str(TMP / "video.mp4"), "-i", str(TMP / "audio.wav"),
         "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-crf", "18", "-preset", "slow", "-pix_fmt", "yuv420p",
         "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-shortest", str(R / "comercial_consolas.mp4")])
    json.dump(dict(starts=starts, durs=d, total=total), open(TMP / "timeline.json", "w"), indent=1)
    print("OK", R / "comercial_consolas.mp4")


if __name__ == "__main__":
    main()
