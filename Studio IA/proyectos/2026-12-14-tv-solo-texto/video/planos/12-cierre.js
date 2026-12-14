// SEVENCRUSH.COM / LINK IN BIO  Morado: las cuatro en fila sobre un podio largo, la dirección y la estrella.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, podio, linea, estrella, latigo, pega } from "../mundo.js";
import { boton } from "../../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";
const f = v.frase(12);
export const desde = f.t("sevencrushcom") - 0.15;
export const entrada = "corte";
const { tramo, entra, mez } = k;
const T7 = f.t("sevencrushcom"), Tl = f.t("hurry");
export const golpes = [T7, Tl];
const back = (u) => { const c1 = 1.7, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };
const P = [["switch", 290, 1110, 480], ["portal", 785, 1100, 520], ["deck", 285, 1350, 510], ["ally", 790, 1355, 470]];
export function dibuja(g, t) {
  fondo(g, t, "morado", 540, 820);
  podio(g, 540, 1450, 1000, 300, 160, "morado");
  P.forEach(([n, x, y, w], i) => {
    const u = tramo(t, desde + i * 0.07, desde + i * 0.07 + 0.4); if (u <= 0) return;
    prod(g, n, mez(i % 2 ? 1500 : -420, x, back(u)), y - 8 * Math.sin(t * 2 + i), w, mez(1, 0, entra(u)) + 0.05 * Math.sin(t * 1.6 + i));
  });
  const u = tramo(t, T7, T7 + 0.35);
  if (u > 0) pega(g, "SEVENCRUSH.COM", 540, 470, 96, { cara: "#ffd23f", s: back(u), al: Math.min(1, u * 3) });
  linea(g, [["ALL", T7 + 0.35], ["ON", T7 + 0.45], ["SALE", T7 + 0.55]], 540, 640, 90, t);
  estrella(g, 860, 840, 110, t, tramo(t, T7 + 0.6, T7 + 0.95), [["UP TO", 30], ["25%", 62], ["OFF", 32]]);
  const ub = tramo(t, Tl - 0.1, Tl + 0.3);
  if (ub > 0) boton(g, 540, 1540, mez(0.4, 0.8, back(ub)) , "LINK IN BIO", 0.5 + 0.5 * Math.sin(t * 6) * tramo(t, f.t("hurry") + 0.3, f.t("hurry") + 0.5));
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  vineta(g);
}
