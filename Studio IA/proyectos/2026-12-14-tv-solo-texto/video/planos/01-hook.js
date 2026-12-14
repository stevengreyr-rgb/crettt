// DON'T BUY / A CONSOLE...  Primer fotograma: «DON'T» golpea a pantalla completa sobre rojo, la pantalla tiembla, una
// Switch 2 sale disparada hacia la cámara girando y frena en seco; «A CONSOLE...» debajo.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, linea, flash, sombra, SUELO } from "../mundo.js";
export const desde = 0;
export const entrada = "corte";
const { tramo, entra, mez } = k;
const f = v.frase(1), T1 = f.t("don't"), T2 = f.t("buy"), T3 = f.t("a"), T4 = f.t("console");
export const golpes = [T1, T2, T4];
const tiembla = (t, t0) => 22 * Math.exp(-(((t - t0) / 0.1) ** 2)) * Math.sin(t * 95);

export function dibuja(g, t) {
  const sh = tiembla(t, T2 + 0.05) + tiembla(t, T4 + 0.1);
  g.save(); g.translate(sh, sh * 0.6);
  fondo(g, t, "rojo", 540, 1050);
  const u = tramo(t, 0, 0.75), e = entra(u);
  const w = mez(420, 980, e), yaw = mez(9, 0, e) + 0.05 * Math.sin(t * 2);
  sombra(g, 540, SUELO + 10, w * 0.8, e);
  prod(g, "switch", 540, mez(900, 1110, e), w, yaw, { giro: mez(-0.6, -0.05, e) });
  linea(g, [["DON'T", -0.12], ["BUY", T2]], 540, 420, 190, t, { borde: "#6a0008" });
  linea(g, [["A", T3], ["CONSOLE...", T4, "#ffd23f"]], 540, 620, 150, t, { borde: "#6a0008" });
  g.restore();
  flash(g, tramo(t, 0, 0.2), "255,255,255", 0.8);
  flash(g, tramo(t, T2, T2 + 0.2), "255,220,120", 0.3);
  vineta(g, 0.9);
}
