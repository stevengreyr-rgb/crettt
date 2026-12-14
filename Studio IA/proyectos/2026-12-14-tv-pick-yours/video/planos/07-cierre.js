// «SevenCrush.com» Vuelta al morado: las cuatro en fila sobre un podio largo, SEVENCRUSH.COM grande y la estrella.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, podio, linea, estrella, latigo, sombra, pega } from "../mundo.js";

const f = v.frase(7);
export const desde = f.t("sevencrushcom") - 0.15;
export const entrada = "corte";
const { tramo, entra, mez } = k;
const T7 = f.t("sevencrushcom");
export const golpes = [T7];
const back = (u) => { const c1 = 1.7, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };
const P = [["switch", 290, 1110, 480], ["portal", 785, 1100, 520], ["deck", 285, 1350, 510], ["ally", 790, 1355, 470]];

export function dibuja(g, t) {
  fondo(g, t, "morado", 540, 820);
  podio(g, 540, 1450, 1000, 300, 160, "morado");
  P.forEach(([n, x, y, w], i) => {
    const u = tramo(t, desde + i * 0.08, desde + i * 0.08 + 0.45); if (u <= 0) return;
    const e = back(u);
    prod(g, n, mez(i % 2 ? 1500 : -420, x, e), y - 8 * Math.sin(t * 2 + i), w, mez(1, 0, entra(u)) + 0.05 * Math.sin(t * 1.6 + i));
  });
  linea(g, [["Pick", desde + 0.25], ["yours.", desde + 0.35]], 540, 430, 110, t);
  const u = tramo(t, T7, T7 + 0.35);
  if (u > 0) pega(g, "SEVENCRUSH.COM", 540, 610, 96, { cara: "#ffd23f", s: back(u), al: Math.min(1, u * 3) });
  estrella(g, 860, 830, 115, t, tramo(t, T7 + 0.35, T7 + 0.7), [["UP TO", 32], ["25%", 66], ["OFF", 34]]);
  latigo(g, tramo(t, desde - 0.05, desde + 0.35));
  vineta(g);
}
