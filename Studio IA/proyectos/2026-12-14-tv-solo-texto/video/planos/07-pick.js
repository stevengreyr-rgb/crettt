// PICK YOURS. / ALL ON SALE.  Las cuatro caen a sus podios escalonados (como el creativo 1).
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, podio, linea, sombra, latigo, flash } from "../mundo.js";
const f = v.frase(7);
export const desde = f.t("pick") - 0.12;
export const entrada = "corte";
const { tramo, entra, mez } = k;
const Tsale = f.t("sale");
export const golpes = [f.t("pick"), f.t("all"), Tsale];
const P = [["portal", 750, 1080, 470, 330, 600, 0.0], ["switch", 290, 1190, 480, 300, 560, 0.08], ["ally", 790, 1400, 480, 380, 540, 0.16], ["deck", 320, 1520, 560, 380, 600, 0.24]];
const back = (u) => { const c1 = 1.7, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };
export function dibuja(g, t) {
  fondo(g, t, "morado", 540, 700);
  for (const [n, cx, ytop, pw, ph, w, d] of P) {
    const u = tramo(t, desde + d, desde + d + 0.4), cae = back(u);
    podio(g, cx, ytop + 500 * (1 - entra(tramo(t, desde + d - 0.1, desde + d + 0.25))), pw, ph, 170, "morado");
    const h = w / (n === "portal" ? 2.83 : 2.2), cy = ytop - 50 - h / 2 - mez(700, 0, cae) - 8 * Math.sin(t * 2 + cx);
    if (u > 0) { sombra(g, cx, ytop - 45, w * 0.7, 0.5 * u); prod(g, n, cx, cy, w, mez(0.8, 0, entra(u)) + 0.06 * Math.sin(t * 1.5 + cx)); }
  }
  linea(g, [["PICK", f.t("pick")], ["YOURS.", f.t("yours")]], 540, 420, 150, t);
  linea(g, [["ALL", f.t("all"), "#ffd23f"], ["ON", f.t("on"), "#ffd23f"], ["SALE.", Tsale, "#ffd23f"]], 540, 600, 150, t);
  flash(g, tramo(t, Tsale, Tsale + 0.25), "255,240,180", 0.3);
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  vineta(g);
}
