// «The screen got bigger: almost eight inches, at 120 frames per second.»
// El vacío de neón: la consola de frente; en «bigger» la pantalla de antes (un contorno pequeño) crece hasta la nueva,
// que se enciende; «eight inches»: una cota en diagonal, 7,9"; «120»: el juego corre a toda velocidad y la cifra sube
// de 60 a 120 fps. La cámara se acerca a la pantalla.
import * as k from "#kit";
import { v } from "#voz";
import { consola, fondoNeon, juego, suelo, bokeh, MM } from "../mundo.js";

const f = v.frase(8);
export const desde = f.t("the"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T = { big: f.t("bigger"), eight: f.t("eight"), inch: f.t("inches"), n: f.t("120"), frames: f.t("frames"), fin: v.frase(9).inicio };
export const momentos = { crece: T.big, cota: T.eight, corre: T.n };

export function dibuja(g, t) {
  fondoNeon(g, t, 1); suelo(g, 1400, t); bokeh(g, t, 0, -t * 30, 0);
  const acerca = suave(tramo(t, desde, T.fin));
  const esc = mez(0.95, 1.08, acerca), cx = 540, cy = 1000, s = esc * MM;
  const crece = entra(tramo(t, T.big - 0.1, T.big + 0.45));
  // vel del juego: normal, y desde «120» a tope (fase acumulada sin memoria)
  const fase = t + Math.max(0, t - T.n) * 2.5;
  const pw = 175 * s, ph = 98.4 * s;
  consola(g, cx, cy, esc, 0, { suelo: 1400, pantalla: (g, w, h) => {
    // la pantalla de antes (6,2") en el centro, y la nueva que crece desde ella
    const f0 = 0.785, fr = mez(f0, 1, crece);
    g.fillStyle = "#050608"; g.fillRect(0, 0, w, h);
    g.save(); g.translate(w / 2, h / 2); g.scale(fr, fr); g.translate(-w / 2, -h / 2);
    g.save(); g.globalAlpha *= mez(0.55, 1, crece); juego(g, w, h, fase); g.restore();
    g.restore();
    if (crece < 1) { g.strokeStyle = `rgba(255,255,255,${0.8 * (1 - crece)})`; g.lineWidth = h * 0.012; g.setLineDash([h * 0.04, h * 0.03]); g.strokeRect(w * (1 - f0) / 2, h * (1 - f0) / 2, w * f0, h * f0); g.setLineDash([]); }
    // las líneas de velocidad sobre el juego a 120
    const r = tramo(t, T.n, T.n + 0.3);
    if (r > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha *= 0.35 * r; g.strokeStyle = "#cfefff"; g.lineWidth = h * 0.006; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, q = ((t * 3 + i * 0.37) % 1); g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * (0.15 + 0.4 * q), h / 2 + Math.sin(a) * h * (0.15 + 0.4 * q)); g.lineTo(w / 2 + Math.cos(a) * w * (0.22 + 0.45 * q), h / 2 + Math.sin(a) * h * (0.22 + 0.45 * q)); g.stroke(); } g.restore(); }
  } });
  // la cota en diagonal: 7,9"
  const co = entra(tramo(t, T.eight - 0.1, T.inch + 0.2));
  if (co > 0) {
    const x0 = cx - pw / 2 + 10, y0 = cy + ph / 2 - 10, x1 = cx + pw / 2 - 10, y1 = cy - ph / 2 + 10;
    const xe = mez(x0, x1, co), ye = mez(y0, y1, co);
    g.save(); g.strokeStyle = "#ffd84a"; g.fillStyle = "#ffd84a"; g.lineWidth = 7; g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 10;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(xe, ye); g.stroke();
    for (const [x, y, d] of [[x0, y0, 1], [xe, ye, -1]]) { const a = Math.atan2(y1 - y0, x1 - x0) + (d < 0 ? Math.PI : 0); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a + 0.4) * 34, y + Math.sin(a + 0.4) * 34); g.lineTo(x + Math.cos(a - 0.4) * 34, y + Math.sin(a - 0.4) * 34); g.closePath(); g.fill(); }
    g.restore();
    if (co > 0.6) k.pastilla(g, cx, cy - ph / 2 - 120, "7.9", "INCHES", "255,216,74", tramo(co, 0.6, 1), 120);
  }
  // la cifra de fps
  if (t > T.n - 0.1) { const u = tramo(t, T.n - 0.1, T.frames + 0.2); k.pastilla(g, cx, cy + ph / 2 + 170, String(Math.round(mez(60, 120, suave(u)))), "FPS", "120,230,255", Math.min(1, u * 4), 130); }
}
