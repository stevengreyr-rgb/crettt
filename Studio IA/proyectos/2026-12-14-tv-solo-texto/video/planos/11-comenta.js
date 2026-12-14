// SO... WHICH ONE? / COMMENT 1, 2, 3 OR 4  La cuadrícula vuelve; cada número salta y se enciende cuando sale en el
// texto, y la consola de ese número se ilumina.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, linea, rejilla, latigo } from "../mundo.js";
const f = v.frase(11);
export const desde = f.t("so") - 0.12;
export const entrada = "corte";
const { tramo, pulso } = k;
const TN = [f.t("1"), f.t("2"), f.t("3"), f.t("4")];
export const golpes = [f.t("which"), f.t("comment"), ...TN];
export function dibuja(g, t) {
  fondo(g, t, "morado", 540, 1100);
  rejilla(g, t, (i) => tramo(t, desde + i * 0.06, desde + 0.35 + i * 0.06), (i) => Math.max(pulso(t, TN[i] + 0.08, 0.14), i === 3 ? tramo(t, TN[3], TN[3] + 0.1) * 0 : 0), 0);
  linea(g, [["SO...", f.t("so")], ["WHICH", f.t("which"), "#ffd23f"], ["ONE?", f.t("one"), "#ffd23f"]], 540, 380, 120, t);
  linea(g, [["COMMENT", f.t("comment")], ["1,", TN[0]], ["2,", TN[1]], ["3", TN[2]], ["OR", f.t("or")], ["4", TN[3]]], 540, 560, 76, t, { prof: 5 });
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  vineta(g, 0.8);
}
