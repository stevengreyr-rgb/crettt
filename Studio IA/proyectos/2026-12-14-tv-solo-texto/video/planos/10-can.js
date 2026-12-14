// NOW YOU CAN.  En «CAN» la Switch 2 se enciende de color con fogonazo y chispas y salta hacia la cámara.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, linea, flash, chispas, sombra, SUELO } from "../mundo.js";
const f = v.frase(10);
export const desde = f.t("now") - 0.1;
export const entrada = "corte";
const { tramo, entra, suave, mez } = k;
const Tcan = f.t("can");
export const golpes = [f.t("now"), Tcan];
export function dibuja(g, t) {
  fondo(g, t * (1 + 2 * tramo(t, Tcan, Tcan + 0.5)), "rojo");
  const on = suave(tramo(t, Tcan - 0.05, Tcan + 0.2));
  const w = mez(880, 1020, entra(tramo(t, Tcan, Tcan + 0.6))) + 12 * Math.sin(t * 2);
  sombra(g, 540, SUELO + 20, w * 0.8, 0.6);
  g.save(); g.filter = `brightness(${mez(0.7, 1, on)})`;
  prod(g, "switch", 540, 1150 - 10 * Math.sin(t * 2.3), w, -0.15 * (1 - on) + 0.06 * Math.sin(t * 1.5), { gris: 1 - on, brillo: tramo(t, Tcan + 0.1, Tcan + 0.8) });
  g.restore();
  chispas(g, 540, 1150, w * 0.55, tramo(t, Tcan, Tcan + 0.7));
  linea(g, [["NOW", f.t("now")], ["YOU", f.t("you")]], 540, 440, 170, t, { borde: "#6a0008" });
  linea(g, [["CAN.", Tcan, "#ffd23f"]], 540, 660, 250, t, { borde: "#6a0008" });
  flash(g, tramo(t, Tcan, Tcan + 0.3), "255,255,255", 0.6);
  vineta(g, 0.8);
}
