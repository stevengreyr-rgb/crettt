// YOU CAN ONLY / PICK ONE.  Primer fotograma: «YOU CAN ONLY» ya está entrando; las cuatro consolas caen una tras
// otra en una cuadrícula con su número; en «ONE» golpe y la pantalla tiembla.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, linea, flash, rejilla } from "../mundo.js";
export const desde = 0;
export const entrada = "corte";
const { tramo } = k;
const f = v.frase(1), Tone = f.t("one");
export const golpes = [f.t("pick"), Tone];
const tiembla = (t, t0) => 20 * Math.exp(-(((t - t0) / 0.1) ** 2)) * Math.sin(t * 95);
export function dibuja(g, t) {
  const sh = tiembla(t, Tone + 0.05);
  g.save(); g.translate(sh, sh * 0.5);
  fondo(g, t, "morado", 540, 1100);
  rejilla(g, t, (i) => tramo(t, -0.3 + i * 0.13, 0.1 + i * 0.13));
  linea(g, [["YOU", f.t("you")], ["CAN", f.t("can")], ["ONLY", f.t("only")]], 540, 380, 120, t);
  linea(g, [["PICK", f.t("pick"), "#ffd23f"], ["ONE.", Tone, "#ffd23f"]], 540, 560, 190, t);
  g.restore();
  flash(g, tramo(t, Tone, Tone + 0.2), "255,255,255", 0.45);
  vineta(g, 0.8);
}
