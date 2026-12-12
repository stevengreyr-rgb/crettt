// «Everything I picked is in my bio.»
// Corte. El carrito con las dos consolas en el plató amarillo, girando un poco; en «picked» sus precios verdes al lado y
// en «bio» el botón «LINK IN BIO» se clava y late.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { plato, carrito, etiqueta, boton } from "../mundo.js";

const f = v.frase(12);
export const desde = f.t("everything"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tpick = f.t("picked"), Tbio = f.t("bio");
export const golpes = [Tpick, Tbio];

export function dibuja(g, t) {
  plato(g, t, 1);
  const e = entra(tramo(t, desde, desde + 0.4));
  carrito(g, 540, mez(1700, 1130, e), 780, ["sw", "po"], t);
  const p = entra(tramo(t, Tpick - 0.1, Tpick + 0.25));
  if (p > 0) { etiqueta(g, 270, 640, 0.48 * p, "$374.99", -0.08, "#1fb85a"); etiqueta(g, 820, 640, 0.48 * p, "$169", 0.06, "#1fb85a"); }
  const b = entra(tramo(t, Tbio - 0.1, Tbio + 0.15));
  if (b > 0) boton(g, 540, 1340, mez(1.8, 1, b) * (1 + 0.05 * Math.sin((t - Tbio) * 8) * (t > Tbio + 0.2 ? 1 : 0)), "LINK IN BIO", 0);
  sombraSubtitulos(g, t);
}
