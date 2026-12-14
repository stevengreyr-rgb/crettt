// MONTH ONE... MONTH FOUR... MONTH EIGHT.  Azul: la hoja del calendario se arranca y vuela; abajo el bote se llena.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, linea, latigo, flash } from "../mundo.js";
import { bote } from "../jake.js";
import { hoja } from "../escenarios.js";
const f = v.frase(5);
export const desde = f.t("month") - 0.1;
export const entrada = "corte";
const { tramo, entra, mez, suave } = k;
const M1 = f.t("month"), M4 = f.t("month", 2), M8 = f.t("month", 3);
export const golpes = [M1, M4, M8 + 0.28];
const back = (u) => { const c1 = 1.8, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };
export function dibuja(g, t) {
  fondo(g, t * 1.5, "azul", 540, 800);
  const ent = back(tramo(t, desde, desde + 0.35));
  g.save(); g.translate(540, 820); g.scale(ent, ent); g.translate(-540, -820);
  hoja(g, 540, 820, 640, "MONTH", "8", "#ffb300", 0);
  hoja(g, 540, 820, 640, "MONTH", "4", "#2d8cff", tramo(t, M8 - 0.1, M8 + 0.5));
  hoja(g, 540, 820, 640, "MONTH", "1", "#ff3b30", tramo(t, M4 - 0.1, M4 + 0.5));
  g.restore();
  const lleno = M8 + 0.3 < t ? mez(0.55, 0.85, tramo(t, M8, M8 + 0.6)) : t > M4 ? mez(0.2, 0.55, tramo(t, M4, M4 + 0.6)) : mez(0.02, 0.2, tramo(t, M1, M1 + 0.6));
  bote(g, 540, 1700, 300, lleno, tramo(t, M8, M8 + 0.5) * 0.8, t);
  linea(g, [["SAVING...", desde]], 540, 230, 110, t, { borde: "#0a1f6e" });
  flash(g, tramo(t, M8 + 0.25, M8 + 0.45), "255,230,150", 0.35);
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  vineta(g, 0.8);
}
