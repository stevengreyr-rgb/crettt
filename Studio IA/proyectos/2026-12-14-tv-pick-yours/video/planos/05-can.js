// «Now you can. Up to 25% off.» En «can» la Switch 2 se enciende de color (fogonazo y chispas) y se acerca; el
// titular «Now you / can.» y en «25%» golpea la estrella.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, linea, estrella, flash, chispas, sombra, SUELO } from "../mundo.js";

const f = v.frase(5);
export const desde = f.t("now") - 0.1;
export const entrada = "corte";
const { tramo, entra, suave, mez } = k;
const Tcan = f.t("can"), T25 = f.t("25");
export const golpes = [Tcan, T25];

export function dibuja(g, t) {
  fondo(g, t, "rojo");
  const on = suave(tramo(t, Tcan - 0.05, Tcan + 0.25));
  const w = mez(900, 1000, entra(tramo(t, Tcan, Tcan + 0.8))) + 12 * Math.sin(t * 2);
  const cx = 540, cy = mez(1130, 1120, on) - 10 * Math.sin(t * 2.3);
  sombra(g, cx, SUELO + 20, w * 0.8, 0.6);
  g.save(); g.filter = `brightness(${mez(0.75, 1, on)})`;
  prod(g, "switch", cx, cy, w, -0.15 * (1 - on) + 0.06 * Math.sin(t * 1.5), { gris: 1 - on, brillo: tramo(t, Tcan + 0.1, Tcan + 0.9) });
  g.restore();
  chispas(g, cx, cy, w * 0.55, tramo(t, Tcan, Tcan + 0.7));
  linea(g, [["Now", f.t("now")], ["you", f.t("you")]], 540, 420, 160, t, { borde: "#6a0008" });
  linea(g, [["can.", Tcan, "#ffd23f"]], 540, 630, 220, t, { borde: "#6a0008" });
  estrella(g, 820, 870, 150, t, tramo(t, T25, T25 + 0.35), [["UP TO", 42], ["25%", 88], ["OFF", 46]], 0.14);
  flash(g, tramo(t, Tcan, Tcan + 0.3), "255,255,255", 0.5);
  vineta(g, 0.8);
}
