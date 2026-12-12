// «Your PS5 games, on an 8-inch screen,»
// Corte en «Your»: primer plano del Portal inclinado, que se acerca; el juego corre en su pantalla. En «8-inch» una
// cota cruza la pantalla en diagonal (con flechas en las puntas) y el «8"» en 3D se clava al lado.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { portal, juegoPS, estudio, texto3d } from "../mundo.js";

const f = v.frase(6);
export const desde = f.t("your"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T8 = f.t("8inch"), FIN = f.t("from");
export const golpes = [T8];

export function dibuja(g, t) {
  estudio(g, t, 1);
  const p = suave(tramo(t, desde, FIN - 0.15));
  const w = mez(1250, 1380, p), cx = 540, cy = 1120, giro = mez(-0.1, -0.06, p);
  portal(g, cx, cy, w, { giro, pantalla: (g, ww, hh) => juegoPS(g, ww, hh, t, 1.3) });
  // la cota en diagonal sobre la pantalla (8")
  const c = entra(tramo(t, T8 - 0.1, T8 + 0.25));
  if (c > 0) {
    const sw = 1880 * w / 3198, sh = 1050 * w / 3198;
    g.save(); g.translate(cx, cy); g.rotate(giro);
    const x0 = -sw / 2 + 20, y0 = sh / 2 - 20, x1 = sw / 2 - 20, y1 = -sh / 2 + 20;
    const xe = mez(x0, x1, c), ye = mez(y0, y1, c);
    g.strokeStyle = "#ffd84a"; g.lineWidth = 9; g.lineCap = "round"; g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 10;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(xe, ye); g.stroke();
    const ang = Math.atan2(y1 - y0, x1 - x0);
    const flecha = (x, y, a) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x - 36 * Math.cos(a - 0.45), y - 36 * Math.sin(a - 0.45)); g.moveTo(x, y); g.lineTo(x - 36 * Math.cos(a + 0.45), y - 36 * Math.sin(a + 0.45)); g.stroke(); };
    flecha(x0, y0, ang + Math.PI); if (c > 0.95) flecha(x1, y1, ang);
    g.restore();
    const z = mez(2, 1, c) * (1 + 0.05 * pulso(t, T8 + 0.4, 0.14));
    g.save(); g.globalAlpha *= Math.min(1, c * 2);
    texto3d(g, "8\"", 540, 720, 240 * z, { cara: ["#ffe36b", "#f2b80f"], canto: "#7a5a00", prof: 20, giro: -0.06 });
    g.restore();
  }
  sombraSubtitulos(g, t);
}
