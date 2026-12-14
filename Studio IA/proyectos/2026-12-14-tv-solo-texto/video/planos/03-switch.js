// Escena de producto: switch sobre fondo morado, movimiento «sube», y su nombre palabra a palabra.
import { v } from "#voz";
import { escenaProducto } from "../escena.js";
const f = v.frase(3);
export const desde = f.inicio - 0.12;
export const entrada = "corte";
export const golpes = [f.inicio];
export function dibuja(g, t) {
  escenaProducto(g, t, { n: "switch", tema: "morado", mov: "sube", t0: f.inicio, desde, w: 900, nombre: [["SWITCH", f.t("switch")], ["2", f.t("2"), "#ffd23f"]] });
}
