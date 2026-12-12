// «Bottom of the list: waiting for the PC version.»
// La misma tabla (corte a un encuadre más cerca de abajo): en «bottom» la fila F se ilumina; en «PC» la tarjeta del
// monitor con la rueda de carga cae desde el centro a su hueco en F.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { atardecer, tablaCompleta } from "../mundo.js";

const f = v.frase(2);
export const desde = f.t("bottom"), entrada = "corte";
const { suave, tramo, mez } = k;
export const golpes = [f.t("pc") + 0.3];

export function dibuja(g, t) {
  atardecer(g, t, 0.55);
  const z = mez(1.25, 1.12, suave(tramo(t, desde, desde + 2.5)));
  g.save(); g.translate(540, 1300); g.scale(z, z); g.translate(-540, -1300);
  tablaCompleta(g, t, { foco: "F" });
  g.restore();
  sombraSubtitulos(g, t);
}
