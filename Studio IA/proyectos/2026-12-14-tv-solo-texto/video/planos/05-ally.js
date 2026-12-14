// Escena de producto: ally sobre fondo negro, movimiento «zoom», y su nombre palabra a palabra.
import { v } from "#voz";
import { escenaProducto } from "../escena.js";
const f = v.frase(5);
export const desde = f.inicio - 0.12;
export const entrada = "corte";
export const golpes = [f.inicio];
export function dibuja(g, t) {
  escenaProducto(g, t, { n: "ally", tema: "negro", mov: "zoom", t0: f.inicio, desde, w: 880, nombre: [["ROG", f.t("rog")], ["XBOX", f.t("xbox")]], nombre2: [["ALLY", f.t("ally"), "#ffd23f"], ["X", f.t("x"), "#ffd23f"]] });
}
