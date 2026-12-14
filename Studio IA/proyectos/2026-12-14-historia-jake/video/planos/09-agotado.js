// SOLD OUT.  La tienda con la estantería vacía; el sello SOLD OUT golpea, todo se pone rojo y tiembla.
import * as k from "#kit";
import { v } from "#voz";
import { vineta, flash } from "../mundo.js";
import { jake } from "../jake.js";
import { tienda, sello } from "../escenarios.js";
const f = v.frase(7);
export const desde = f.t("sold") - 0.15;
export const entrada = "corte";
const { tramo, mez } = k;
const Ts = f.t("sold"), To = f.t("out");
export const golpes = [Ts, To];
const tiembla = (t, t0) => 26 * Math.exp(-(((t - t0) / 0.12) ** 2)) * Math.sin(t * 90);
export function dibuja(g, t) {
  const sh = tiembla(t, Ts + 0.05) + tiembla(t, To + 0.05);
  const rojo = tramo(t, Ts, Ts + 0.2);
  g.save(); g.translate(sh, sh * 0.5);
  tienda(g, t, 0, rojo);
  jake(g, 300, 1900, 0.95, { vista: "espalda" });
  sello(g, "SOLD OUT", 540, 900, 170, tramo(t, Ts, Ts + 0.3), -0.15);
  g.restore();
  g.fillStyle = `rgba(220,20,40,${0.22 * rojo})`; g.fillRect(0, 0, 1080, 1920);
  flash(g, tramo(t, Ts, Ts + 0.2), "255,60,60", 0.55);
  vineta(g, 1.2);
}
