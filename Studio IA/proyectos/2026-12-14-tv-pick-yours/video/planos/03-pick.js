// «Pick yours. All on sale.» Las cuatro caen a sus podios escalonados (el creativo 1), sale el titular y en «sale»
// golpea la estrella UP TO 25% OFF.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, podio, linea, estrella, flash, sombra } from "../mundo.js";

const f = v.frase(3);
export const desde = f.t("pick") - 0.1;
export const entrada = "corte";
const { tramo, entra, mez } = k;
const Tsale = f.t("sale");
export const golpes = [f.t("pick"), f.t("all"), Tsale];
// [nombre, cx, ytop del podio, ancho podio, alto, ancho consola, retraso]
const P = [
  ["portal", 750, 1080, 470, 330, 600, 0.0],
  ["switch", 290, 1190, 480, 300, 560, 0.1],
  ["ally", 790, 1400, 480, 380, 540, 0.2],
  ["deck", 320, 1520, 560, 380, 600, 0.3],
];
const back = (u) => { const c1 = 1.7, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };

export function dibuja(g, t) {
  fondo(g, t, "morado", 540, 700);
  const t0 = desde;
  for (const [n, cx, ytop, pw, ph, w, d] of P) {
    const u = tramo(t, t0 + d, t0 + d + 0.45), cae = back(u);
    podio(g, cx, ytop + 500 * (1 - entra(tramo(t, t0 + d - 0.1, t0 + d + 0.3))), pw, ph, 170, "morado");
    const h = w / (n === "portal" ? 2.83 : 2.2), cy = ytop - 50 - h / 2 - mez(700, 0, cae) - 8 * Math.sin(t * 2 + cx);
    if (u > 0) { sombra(g, cx, ytop - 45, w * 0.7, 0.5 * u); prod(g, n, cx, cy, w, mez(0.8, 0, entra(u)) + 0.06 * Math.sin(t * 1.5 + cx)); }
  }
  linea(g, [["Pick", f.t("pick")], ["yours.", f.t("yours")]], 540, 420, 150, t);
  linea(g, [["All", f.t("all"), "#ffd23f"], ["on", f.t("on"), "#ffd23f"], ["sale.", Tsale, "#ffd23f"]], 540, 600, 150, t);
  estrella(g, 850, 790, 140, t, tramo(t, Tsale, Tsale + 0.35), [["UP TO", 40], ["25%", 82], ["OFF", 44]]);
  flash(g, tramo(t, Tsale, Tsale + 0.3), "255,240,180", 0.35);
  vineta(g);
}
