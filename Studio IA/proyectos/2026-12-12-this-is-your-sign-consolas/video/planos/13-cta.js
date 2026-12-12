// «Tap the link and get yours today.»
// Corte en «Tap»: la Switch 2 y el PS5 Portal juntos en el estudio, girando un poco en 3D, cada uno con su precio en
// verde. Abajo, el botón «SHOP NOW»: en «link» se aprieta con un toque (onda). En «today» los dos dan un salto y el
// botón late; reposa hasta el final.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { consola, portal, juego, juegoPS, estudio, sombraB, reflejoB, etiqueta, boton } from "../mundo.js";

const f = v.frase(9);
export const desde = f.t("tap"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tlink = f.t("link"), Ttoday = f.t("today");
export const golpes = [Tlink, Ttoday];

export function dibuja(g, t) {
  estudio(g, t, 1);
  const e = 0.55 + 0.45 * entra(tramo(t, desde, desde + 0.35));
  const salto = 40 * Math.max(0, Math.sin(Math.PI * tramo(t, Ttoday, Ttoday + 0.35)));
  const piso = 1270;
  const swE = 0.48 * mez(0.6, 1, e), yaw = 0.3 * Math.sin((t - desde) * 1.3);
  const pw = 500 * mez(0.6, 1, e);
  const dSw = (gg) => consola(gg, mez(-200, 285, e), piso - 215 * swE - salto, swE, 0, { yaw, pantalla: (g, w, h) => juego(g, w, h, t) });
  const dPo = (gg) => portal(gg, mez(1280, 805, e), piso - (1130 - 571) * pw / 3198 - salto, pw, { pantalla: (g, w, h) => juegoPS(g, w, h, t) });
  reflejoB(g, piso, 200, (gg) => { dSw(gg); dPo(gg); });
  sombraB(g, mez(-200, 285, e), piso, 520); sombraB(g, mez(1280, 805, e), piso, 520);
  dSw(g); dPo(g);
  const p = 0.5 + 0.5 * entra(tramo(t, desde, desde + 0.3));
  if (p > 0) { etiqueta(g, 290, 1410, 0.55 * p, "$374.99", -0.04, "#1fb85a"); etiqueta(g, 800, 1410, 0.55 * p, "$169", -0.04, "#1fb85a"); }
  const b = 0.6 + 0.4 * entra(tramo(t, desde, desde + 0.3));
  if (b > 0) {
    const ap = pulso(t, Tlink + 0.05, 0.07);
    boton(g, 540, 1640, b * (1 + 0.05 * pulso(t, Ttoday + 0.1, 0.14)), "SHOP NOW", ap);
    const o = tramo(t, Tlink + 0.05, Tlink + 0.6);
    if (o > 0 && o < 1) { g.save(); g.strokeStyle = `rgba(255,59,48,${0.6 * (1 - o)})`; g.lineWidth = 10 * (1 - o) + 2; g.beginPath(); g.arc(600, 1650, 40 + o * 260, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  }
  sombraSubtitulos(g, t);
}
