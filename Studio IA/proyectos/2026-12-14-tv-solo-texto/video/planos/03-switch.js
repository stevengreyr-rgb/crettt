// Escena de producto 1: switch sobre fondo morado, movimiento «sube», su nombre y para qué sirve.
import { v } from "#voz";
import { escenaProducto } from "../escena.js";
const f = v.frase(3);
export const desde = f.inicio - 0.12;
export const entrada = "corte";
export const golpes = [f.inicio];
export function dibuja(g, t) {
  escenaProducto(g, t, { n: "switch", tema: "morado", mov: "sube", t0: f.inicio, desde, w: 900, num: 1, nombre: [["SWITCH", f.t("switch")], ["2", f.t("2"), "#ffd23f"]], sub: [["PLAY", f.t("play")], ["ANYWHERE", f.t("anywhere")]] });
}
