// Escena de producto 2: portal sobre fondo azul, movimiento «gira», su nombre y para qué sirve.
import { v } from "#voz";
import { escenaProducto } from "../escena.js";
const f = v.frase(4);
export const desde = f.inicio - 0.12;
export const entrada = "corte";
export const golpes = [f.inicio];
export function dibuja(g, t) {
  escenaProducto(g, t, { n: "portal", tema: "azul", mov: "gira", t0: f.inicio, desde, w: 980, num: 2, nombre: [["PS5", f.t("ps5")], ["PORTAL", f.t("portal"), "#ffd23f"]], sub: [["YOUR", f.t("your")], ["PS5", f.t("ps5", 2)], ["IN", f.t("in")], ["BED", f.t("bed")]] });
}
