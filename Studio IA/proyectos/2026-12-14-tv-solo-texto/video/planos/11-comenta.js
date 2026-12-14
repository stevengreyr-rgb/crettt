// WHICH ONE? / COMMENT YOUR NUMBER  La cuadrícula vuelve; cada número salta y se enciende cuando sale en el
// texto, y la consola de ese número se ilumina.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, linea, rejilla, latigo } from "../mundo.js";
const f = v.frase(11);
export const desde = f.t("which") - 0.12;
export const entrada = "corte";
const { tramo, pulso } = k;
const TN = [0, 1, 2, 3].map((i) => f.t("number") + 0.15 + i * 0.16);
export const golpes = [f.t("which"), f.t("comment")];
export function dibuja(g, t) {
  fondo(g, t, "morado", 540, 1100);
  rejilla(g, t, (i) => tramo(t, desde + i * 0.06, desde + 0.35 + i * 0.06), (i) => Math.max(pulso(t, TN[i] + 0.08, 0.14), i === 3 ? tramo(t, TN[3], TN[3] + 0.1) * 0 : 0), 0);
  linea(g, [["WHICH", f.t("which")], ["ONE?", f.t("one"), "#ffd23f"]], 540, 380, 150, t);
  linea(g, [["COMMENT", f.t("comment")], ["YOUR", f.t("your")], ["NUMBER", f.t("number"), "#ffd23f"]], 540, 570, 74, t, { prof: 5 });
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  vineta(g, 0.8);
}
