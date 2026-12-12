// «...this is your sign.»
// Corte en «this» a un contrapicado en 3D: la Switch 2 de tres cuartos (girada), la cámara orbita despacio; el letrero
// baja colgando desde arriba y en «sign» se enciende su neón con un destello.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { consola, juego, estudio, sombraB, reflejoB, destello, letrero, SUELO_B } from "../mundo.js";

const f1 = v.frase(1);
export const desde = f1.t("this"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tsign = f1.t("sign"), FIN = v.frase(2).inicio;
export const golpes = [desde + 0.3, Tsign];

export function dibuja(g, t) {
  const d = t - desde, fin = suave(tramo(t, FIN - 0.4, FIN - 0.1));
  estudio(g, t, 0.9);
  const yaw = mez(0.5, 0.28, suave(tramo(t, desde, FIN - 0.15)));
  const esc = mez(0.9, 0.95, suave(tramo(t, desde, FIN - 0.15))), piso = 1500, x = 600;
  const dib = (gg) => consola(gg, x, piso - 215 * esc, esc, 0, { yaw, pantalla: (g, w, h) => juego(g, w, h, t) });
  reflejoB(g, piso, 360, dib); sombraB(g, x, piso, 1000 * esc); dib(g);
  const b = entra(tramo(t, desde + 0.02, desde + 0.36));
  const dd = Math.max(0, d - 0.34), giro = 0.07 * Math.exp(-2.8 * dd) * Math.sin(dd * 7) * (d > 0.34 ? 1 : 0) * (1 - fin);
  const on = suave(tramo(t, Tsign - 0.02, Tsign + 0.14));
  letrero(g, 540, mez(-420, 600, b), 1.0, on, giro);
  destello(g, 540, 760, 0.9 * pulso(t, Tsign + 0.06, 0.18));
  sombraSubtitulos(g, t);
}
