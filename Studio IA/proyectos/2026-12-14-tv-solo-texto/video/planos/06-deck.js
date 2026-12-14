// Escena de producto 4: deck sobre fondo azul, movimiento «lado», su nombre y para qué sirve.
import { v } from "#voz";
import { escenaProducto } from "../escena.js";
const f = v.frase(6);
export const desde = f.inicio - 0.12;
export const entrada = "corte";
export const golpes = [f.inicio];
export function dibuja(g, t) {
  escenaProducto(g, t, { n: "deck", tema: "azul", mov: "lado", t0: f.inicio, desde, w: 900, num: 4, nombre: [["STEAM", f.t("steam")], ["DECK", f.t("deck"), "#ffd23f"]], sub: [["YOUR", f.t("your")], ["PC", f.t("pc")], ["GAMES", f.t("games")], ["ANYWHERE", f.t("anywhere")]] });
}
