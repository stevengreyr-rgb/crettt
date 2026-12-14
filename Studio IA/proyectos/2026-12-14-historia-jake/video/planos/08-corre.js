// HE RAN TO THE STORE...  Calle de noche que pasa rápido; Jake corre hacia la cámara con su bote; líneas de velocidad.
import * as k from "#kit";
import { v } from "#voz";
import { vineta, linea, latigo } from "../mundo.js";
import { jake, bote } from "../jake.js";
import { calle, velocidad } from "../escenarios.js";
const f = v.frase(6);
export const desde = f.t("he") - 0.1;
export const entrada = "corte";
const { tramo, mez } = k;
export const golpes = [f.t("ran"), f.t("store")];
export function dibuja(g, t) {
  calle(g, t, t * 900);
  const z = mez(0.9, 1.25, tramo(t, desde, desde + 1.6));
  g.save(); g.translate(540, 1800); g.scale(z, z); g.translate(-540, -1800);
  jake(g, 540, 1800 - Math.abs(Math.sin(t * 13)) * 30, 1.15, { corre: t * 13, cara: "susto", gira: 0.06 * Math.sin(t * 13) });
  g.restore();
  velocidad(g, t, 1);
  linea(g, [["HE", f.t("he")], ["RAN", f.t("ran"), "#ffd23f"]], 540, 280, 150, t, { borde: "#0a0a2e" });
  linea(g, [["TO", f.t("to")], ["THE", f.t("the")], ["STORE...", f.t("store")]], 540, 450, 120, t, { borde: "#0a0a2e" });
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  vineta(g, 1);
}
