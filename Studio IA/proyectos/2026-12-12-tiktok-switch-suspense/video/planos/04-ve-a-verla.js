// Frase 10: «What's inside? Link in bio. Go see for yourself.» De vuelta a la caja junto al árbol. En «inside» la tapa
// se abre un poco y sube la silueta de la consola con la luz detrás (nunca entera); en «link» llega el botón «SEE
// INSIDE»; en «see» se aprieta. El último fotograma enlaza con el primero: la caja que brilla.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { sala, regalo, fuga, chispas, rendija, silueta, boton } from "../mundo.js";

const f = v.frase(10);
export const desde = f.t("whats");
export const entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tins = f.t("inside"), Tlink = f.t("link"), Tsee = f.t("see");
export const golpes = [Tins, Tlink, Tsee];

export function dibuja(g, t) {
  sala(g, t, { luces: 0.7, fiesta: 0.25, z: 1.05 });
  const abre = suave(tramo(t, Tins - 0.1, Tins + 0.5));
  const tp = 0.05 + 0.3 * abre + 0.02 * Math.sin(t * 6);
  const L = 560, X = 560, YB = 1500, top = [X, YB - 1.64 * L / 2];
  fuga(g, top[0], top[1] - 30, 0.6 + 1.2 * abre, t, 0.7 + abre, 320);
  // la silueta asoma por detrás de la tapa
  const sube = suave(tramo(t, Tins, Tins + 0.9));
  if (sube > 0) silueta(g, X, mez(top[1] + 40, top[1] - 300, sube), 560, 1.2, 0);
  regalo(g, X, YB, L, 0.68, tp);
  rendija(g, X, YB, L, 0.68, 0.8 + 1.2 * abre, Math.min(1, abre * 1.5));
  chispas(g, top[0], top[1] - 40, t, 0.5 + 0.5 * abre, 30);
  // el botón
  const bE = entra(tramo(t, Tlink - 0.1, Tlink + 0.2));
  if (bE > 0) {
    const ap = pulso(t, Tsee + 0.05, 0.1);
    g.save(); g.globalAlpha *= bE;
    boton(g, 540, 620, mez(0.5, 1.15, bE) * (1 + 0.03 * Math.sin(t * 6)), "SEE INSIDE", ap);
    g.restore();
    k.brillo(g, 540, 640, 900, "255,90,70", 0.25 * bE + 0.4 * ap);
  }
  sombraSubtitulos(g, t);
}
