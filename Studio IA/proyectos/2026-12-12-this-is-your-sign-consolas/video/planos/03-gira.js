// «Today, the Nintendo Switch 2 is 25% off.»
// Corte en «Today»: la Switch 2 da una vuelta entera en 3D (enseña la espalda) y se para de frente en «Switch 2»;
// en «25%» la etiqueta «-25%» llega de lejos dando media vuelta y se clava delante; luego reposa.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { consola, juego, estudio, sombraB, reflejoB, destello, etiqueta, SUELO_B } from "../mundo.js";

const f2 = v.frase(2);
export const desde = f2.t("today"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tsw = f2.t("switch"), T25 = f2.t("25"), FIN = v.frase(3).inicio;
export const golpes = [T25];

export function dibuja(g, t) {
  estudio(g, t, 1);
  const gira = entra(tramo(t, desde, Tsw + 0.3));
  const yaw = (1 - gira) * 5.4;
  const esc = mez(0.7, 0.92, entra(tramo(t, desde, Tsw + 0.3))), piso = 1330, x = 540;
  const dib = (gg) => consola(gg, x, piso - 215 * esc, esc, 0, { yaw, pantalla: (g, w, h) => juego(g, w, h, t) });
  reflejoB(g, piso, 360, dib); sombraB(g, x, piso, 950 * esc * Math.max(0.4, Math.abs(Math.cos(yaw)))); dib(g);
  const q = entra(tramo(t, T25 - 0.12, T25 + 0.2));
  if (q > 0) {
    const gy = (1 - q) * Math.PI, z = mez(0.2, 1, q) * (1 + 0.05 * pulso(t, T25 + 0.45, 0.15));
    g.save(); g.translate(540, 1560); g.scale(Math.max(0.03, Math.abs(Math.cos(gy))), 1); g.translate(-540, -1560);
    etiqueta(g, 540, 1560, z, "-25%"); g.restore();
    const o = tramo(t, T25 + 0.12, T25 + 0.8);
    if (o > 0 && o < 1) { g.save(); g.strokeStyle = `rgba(255,59,48,${0.7 * (1 - o)})`; g.lineWidth = 14 * (1 - o) + 2; g.beginPath(); g.ellipse(540, 1560, 320 + o * 520, 140 + o * 230, 0, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  }
  sombraSubtitulos(g, t);
}
