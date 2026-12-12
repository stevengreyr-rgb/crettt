// Frase 6: «I worked every single weekend in December.» Un calendario de diciembre pintado en la pared: los sábados y
// domingos se tachan uno a uno (cada vez más rápido) y un frasco de monedas se va llenando.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { papel, bloque, pinceladas, ovalo, velo } from "../mundo.js";
const f = v.frase(6);
export const desde = f.t("i");
export const entrada = "corte";
const { tramo, suave, entra, mez, pulso } = k;
const T0 = f.t("worked"), T1 = f.t("december");
export const golpes = [T0, T1];
// diciembre 2026 empieza en martes (columna 2, semana de domingo a sábado)
const FINDES = []; for (let d = 1; d <= 31; d++) { const c = (d + 1) % 7; if (c === 0 || c === 6) FINDES.push(d); }

export function dibuja(g, t) {
  g.fillStyle = "#e9c98f"; g.fillRect(0, 0, 1080, 1920);
  pinceladas(g, -100, -100, 1300, 2100, "#d6a866", 60, 300, 0.2, 0.18);
  const z = mez(1, 1.06, tramo(t, desde, T1 + 0.8));
  g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000);
  // la hoja del calendario
  bloque(g, 110, 560, 860, 900, ["#fffaf0", "#e7d8bb"], { sem: 301, borde: 0.6 });
  bloque(g, 110, 560, 860, 150, ["#d8453c", "#9a2a24"], { sem: 302, borde: 0.6 });
  g.fillStyle = "#fff"; g.font = "800 84px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("DECEMBER", 540, 640);
  const cw = 840 / 7, ch = 130, x0 = 120, y0 = 730;
  g.font = "700 30px Figtree"; g.fillStyle = "#9a7a5a";
  ["S", "M", "T", "W", "T", "F", "S"].forEach((d, i) => g.fillText(d, x0 + cw * (i + 0.5), y0 + 10));
  for (let d = 1; d <= 31; d++) {
    const pos = d + 1, c = pos % 7, r = Math.floor(pos / 7), x = x0 + cw * (c + 0.5), y = y0 + 70 + r * ch;
    const finde = c === 0 || c === 6;
    g.fillStyle = finde ? "#c2302a" : "#5a4a3a"; g.font = "700 44px Figtree"; g.fillText(String(d), x, y);
    if (finde) {
      const i = FINDES.indexOf(d), n = FINDES.length;
      const ta = mez(T0, T1 - 0.1, Math.pow(i / (n - 1), 0.85)), u = tramo(t, ta, ta + 0.14);
      if (u > 0) {
        g.save(); g.strokeStyle = "rgba(194,48,42,0.9)"; g.lineWidth = 10; g.lineCap = "round";
        const a = Math.min(1, u * 2), b = Math.max(0, u * 2 - 1), s = 40;
        g.beginPath(); g.moveTo(x - s, y - s); g.lineTo(x - s + 2 * s * a, y - s + 2 * s * a); g.stroke();
        if (b > 0) { g.beginPath(); g.moveTo(x + s, y - s); g.lineTo(x + s - 2 * s * b, y - s + 2 * s * b); g.stroke(); }
        g.restore();
      }
    }
  }
  g.restore();
  // el frasco de monedas (abajo, al centro)
  const lleno = suave(tramo(t, T0, T1 + 0.3));
  const fx = 540, fy = 1720, fw = 240, fh = 230;
  bloque(g, fx - fw / 2, fy - fh, fw, fh, ["rgba(220,240,255,0.55)", "rgba(150,180,210,0.55)"], { sem: 310, borde: 0.8 });
  const nivel = fh * 0.9 * lleno;
  if (nivel > 2) {
    g.save(); g.beginPath(); g.rect(fx - fw / 2 + 10, fy - nivel - 8, fw - 20, nivel); g.clip();
    for (let i = 0; i < 40; i++) ovalo(g, fx - fw / 2 + 30 + (i * 37) % (fw - 50), fy - 20 - Math.floor(i / 6) * 30, 24, 12, ["#ffd166", "#c9962a"], { sem: 320 + i, borde: 0.8 });
    g.restore();
  }
  bloque(g, fx - fw / 2 - 10, fy - fh - 30, fw + 20, 34, ["#c9a26a", "#8a6a3a"], { sem: 311, borde: 0.6 });
  // una moneda que cae en cada tachón
  for (let i = 0; i < FINDES.length; i += 2) {
    const ta = mez(T0, T1 - 0.1, Math.pow(i / (FINDES.length - 1), 0.85)), u = tramo(t, ta, ta + 0.35);
    if (u > 0 && u < 1) ovalo(g, fx + (i % 3 - 1) * 40, mez(fy - fh - 200, fy - 40 - nivel * 0.6, u * u), 26, 14, ["#ffd166", "#c9962a"], { sem: 340 + i, borde: 0.8 });
  }
  velo(g, 0.9);
  papel(g);
  sombraSubtitulos(g, t);
}
