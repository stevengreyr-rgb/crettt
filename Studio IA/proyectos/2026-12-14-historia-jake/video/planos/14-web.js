// SEVENCRUSH.COM  El mundo morado de la marca: la Switch 2 sube girando a su podio y la dirección golpea.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, podio, prod, sombra, pega, latigo, flash, chispas } from "../mundo.js";
const f = v.frase(11);
export const desde = f.t("sevencrushcom") - 0.12;
export const entrada = "corte";
const { tramo, entra, mez, suave } = k;
const T7 = f.t("sevencrushcom");
export const golpes = [T7];
const back = (u) => { const c1 = 1.8, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };
export function dibuja(g, t) {
  fondo(g, t, "morado", 540, 900);
  const lento = 1 + 0.06 * tramo(t, desde, desde + 1.6);
  g.save(); g.translate(540, 1100); g.scale(lento, lento); g.translate(-540, -1100);
  podio(g, 540, 1380, 780, 520, 240, "morado");
  const u = tramo(t, desde, desde + 0.6), e = entra(u);
  sombra(g, 540, 1320, 640, 0.6 * e);
  prod(g, "switch", 540, 1110 + mez(900, 0, e) - 12 * Math.sin(t * 2.2), 900, mez(2.4, 0, e) + 0.06 * Math.sin(t * 1.8), { brillo: tramo(t, T7 + 0.3, T7 + 1) });
  g.restore();
  const ut = tramo(t, T7, T7 + 0.35);
  if (ut > 0) pega(g, "SEVENCRUSH.COM", 540, 470, 98, { cara: "#ffd23f", s: back(ut), al: Math.min(1, ut * 3) });
  chispas(g, 540, 470, 500, tramo(t, T7 + 0.1, T7 + 0.8), "255,240,170");
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  flash(g, tramo(t, T7, T7 + 0.2), "255,255,255", 0.35);
  vineta(g, 0.8);
}
