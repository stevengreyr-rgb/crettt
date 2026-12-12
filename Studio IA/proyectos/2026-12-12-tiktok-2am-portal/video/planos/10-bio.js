// «If you need this too... link in my bio.»
// Corte bajo la manta: el Portal de frente, con el juego, la luz azul suave. En «need» su precio aparece debajo
// ($199 tachado → $169) y en «link» el botón «LINK IN BIO» se enciende despacio, como una luz.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { portal, juegoPS, dentroManta, etiqueta, boton, fantasia } from "../mundo.js";

const f = v.frase(10);
export const desde = f.t("if"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tneed = f.t("need"), Tlink = f.t("link");
export const golpes = [Tneed, Tlink];

export function dibuja(g, t) {
  dentroManta(g, t, 540, 960, 1);
  const cy = 960 + 6 * Math.sin(t * 1.8);
  portal(g, 540, cy, mez(880, 920, tramo(t, desde, desde + 4)), { pantalla: (gg, ww, hh) => fantasia(gg, ww, hh, t + 3) });
  const p = suave(tramo(t, Tneed - 0.1, Tneed + 0.5));
  if (p > 0) {
    g.save(); g.globalAlpha *= p;
    etiqueta(g, 310, 1210, 0.5, "$199", -0.05, "#4a4f63");
    g.strokeStyle = "#ff3b30"; g.lineWidth = 12; g.beginPath(); g.moveTo(190, 1245); g.lineTo(430, 1175); g.stroke();
    etiqueta(g, 770, 1210, 0.6, "$169", -0.03, "#1fb85a");
    g.restore();
  }
  const b = suave(tramo(t, Tlink - 0.15, Tlink + 0.4));
  if (b > 0) { g.save(); g.globalAlpha *= b; boton(g, 540, 1370, 1 + 0.03 * Math.sin((t - Tlink) * 4), "LINK IN BIO", 0); g.restore(); }
  sombraSubtitulos(g, t);
}
