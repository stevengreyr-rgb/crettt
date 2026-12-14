// CHOOSE FAST! / THIS WON'T LAST  La misma cuadrícula, más cerca: un marco amarillo salta de consola en consola, cada vez más
// despacio, como una ruleta; las demás se apagan. Se para sin elegir ninguna del todo (lo eliges tú).
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, linea, rejilla } from "../mundo.js";
const f = v.frase(2);
export const desde = f.t("choose") - 0.15;
export const entrada = "corte";
const { tramo, mez, suave } = k;
// los saltos de la ruleta: cada vez más separados
const SALTOS = [0, 0.12, 0.26, 0.42, 0.6, 0.82, 1.08].map((d) => desde + 0.2 + d);
const ORDEN = [0, 1, 3, 2, 0, 1, 3];
export const golpes = [f.t("choose"), f.t("fast")];
export const saltos = SALTOS;
export function dibuja(g, t) {
  fondo(g, t, "morado", 540, 1100);
  const z = mez(1, 1.06, suave(tramo(t, desde, desde + 1.5)));
  let cual = -1; SALTOS.forEach((s, j) => { if (t >= s) cual = ORDEN[j]; });
  g.save(); g.translate(540, 1100); g.scale(z, z); g.translate(-540, -1100);
  rejilla(g, t, () => 1, (i) => (i === cual ? 1 : 0), cual >= 0 ? 1 : 0);
  g.restore();
  linea(g, [["CHOOSE", f.t("choose")], ["FAST!", f.t("fast"), "#ffd23f"]], 540, 400, 140, t);
  linea(g, [["THIS", f.t("this")], ["WON'T", f.t("won't")], ["LAST", f.t("last"), "#ffd23f"]], 540, 570, 96, t, { prof: 5 });
  vineta(g, 0.9);
}
