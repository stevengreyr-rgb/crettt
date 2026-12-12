// «Headphones in. Brightness down. Nobody knows.» (susurrado)
// Bajo la manta, el Portal de cerca. En «Headphones» los auriculares bajan desde arriba y se posan; en «Brightness»
// aparece la barra de brillo y baja en «down» (la pantalla se atenúa un poco). En «Nobody knows» un dedo «shh» de
// luz: un «shh» pequeño sale y se desvanece, y todo queda quieto y suave.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { portal, juegoPS, dentroManta, auriculares, nieve } from "../mundo.js";

const f = v.frase(5);
export const desde = f.t("headphones") - 0.1, entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Th = f.t("headphones"), Tbr = f.t("brightness"), Tdown = f.t("down"), Tnob = f.t("nobody"), Tkn = f.t("knows");
export const golpes = [Th + 0.4, Tdown];

export function dibuja(g, t) {
  const dim = suave(tramo(t, Tdown - 0.1, Tdown + 0.5));
  dentroManta(g, t, 540, 1080, mez(1, 0.6, dim));
  const cy = 1080 + 6 * Math.sin(t * 1.8);
  portal(g, 540, cy, 1000, { pantalla: (gg, ww, hh) => { nieve(gg, ww, hh, t); gg.fillStyle = `rgba(0,0,0,${0.35 * dim})`; gg.fillRect(0, 0, ww, hh); } });
  const a = entra(tramo(t, Th - 0.05, Th + 0.45));
  if (a > 0) auriculares(g, 540, mez(200, 640, a), 260, 0.04 * Math.sin(t * 2));
  const b = entra(tramo(t, Tbr - 0.1, Tbr + 0.2)), bf = suave(tramo(t, Tnob, Tnob + 0.4));
  if (b > 0 && bf < 1) {
    g.save(); g.globalAlpha *= b * (1 - bf);
    g.fillStyle = "rgba(10,12,24,0.75)"; k.redondo(g, 220, 1290, 640, 90, 45); g.fill();
    g.fillStyle = "#fff"; g.beginPath(); g.arc(280, 1335, 20, 0, 7); g.fill();
    for (let i = 0; i < 8; i++) { const a2 = i * Math.PI / 4; g.fillRect(280 + Math.cos(a2) * 30 - 3, 1335 + Math.sin(a2) * 30 - 3, 6, 6); }
    g.fillStyle = "rgba(255,255,255,0.25)"; k.redondo(g, 340, 1325, 480, 20, 10); g.fill();
    g.fillStyle = "#fff"; k.redondo(g, 340, 1325, 480 * mez(0.85, 0.25, dim), 20, 10); g.fill();
    g.restore();
  }
  const s = tramo(t, Tnob, Tkn + 0.9);
  if (s > 0 && s < 1) { g.save(); g.globalAlpha *= Math.sin(Math.PI * s) * 0.8; g.fillStyle = "#cfd8ff"; g.font = "italic 700 90px Figtree"; g.textAlign = "center"; g.fillText("shh...", 540 + s * 40, 1460 - s * 60); g.restore(); }
  sombraSubtitulos(g, t);
}
