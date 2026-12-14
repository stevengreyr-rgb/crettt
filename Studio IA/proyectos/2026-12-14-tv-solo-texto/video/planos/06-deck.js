// Escena de producto: deck sobre fondo azul, movimiento «lado», y su nombre palabra a palabra.
import { v } from "#voz";
import { escenaProducto } from "../escena.js";
const f = v.frase(6);
export const desde = f.inicio - 0.12;
export const entrada = "corte";
export const golpes = [f.inicio];
export function dibuja(g, t) {
  escenaProducto(g, t, { n: "deck", tema: "azul", mov: "lado", t0: f.inicio, desde, w: 900, nombre: [["STEAM", f.t("steam")], ["DECK", f.t("deck"), "#ffd23f"]] });
}
