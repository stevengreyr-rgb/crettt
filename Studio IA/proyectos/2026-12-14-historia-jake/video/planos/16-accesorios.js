// HE HAD ENOUGH... AND GOT 15% MORE OFF WITH 2 ACCESSORIES!  Azul: Jake salta de alegría junto a la Switch 2 y los
// accesorios entran volando.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, linea, foto3d, IMG, sombra, SUELO, latigo, flash } from "../mundo.js";
import { jake } from "../jake.js";
const f = v.frase(12);
export const desde = f.t("he") - 0.1;
export const entrada = "corte";
const { tramo, entra, mez } = k;
const T15 = f.t("15"), Twith = f.t("with"), T2 = f.t("2"), Tacc = f.t("accessories"), Tand = f.t("and");
export const golpes = [f.t("enough"), T15, T2];
const back = (u) => { const c1 = 1.7, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };
const ACC = [["pro", 300, 1500, 400, -400, 1800, -0.25, Twith - 0.1], ["joycons", 790, 1520, 340, 1500, 1800, 0.18, T2 - 0.1], ["volantes", 860, 1050, 230, 1400, 500, 0.2, Tacc]];
export function dibuja(g, t) {
  fondo(g, t, "azul");
  sombra(g, 540, SUELO + 10, 680, 0.6);
  const hop = Math.abs(Math.sin(t * 7)) * 70;
  jake(g, 250, 1330, 0.75, { cara: "feliz", ojosCerrados: true, brazoI: 2.7, brazoD: 2.7, salta: hop });
  prod(g, "switch", 640, 1180 - 10 * Math.sin(t * 2.3), 640, 0.06 * Math.sin(t * 1.5));
  for (const [n, x, y, aw, x0, y0, giro, ta] of ACC) {
    const u = tramo(t, ta, ta + 0.45); if (u <= 0) continue;
    const e = back(u);
    foto3d(g, IMG[n], mez(x0, x, e), mez(y0, y, e) - 8 * Math.sin(t * 2.5 + x), aw, mez(1.4, 0, entra(u)) + 0.08 * Math.sin(t * 2 + x), giro * mez(2.5, 1, entra(u)));
  }
  const B = { borde: "#0a1f6e" };
  const sal = tramo(t, Tand - 0.15, Tand);
  linea(g, [["HE", f.t("he")], ["HAD", f.t("had")]], 540, 330, 130, t, { ...B, sale: sal });
  linea(g, [["ENOUGH!", f.t("enough"), "#ffd23f"]], 540, 500, 170, t, { ...B, sale: sal });
  linea(g, [["+", f.t("got")], ["15%", T15, "#ffd23f"], ["MORE", f.t("more"), "#ffd23f"], ["OFF", f.t("off"), "#ffd23f"]], 540, 330, 115, t, B);
  linea(g, [["WITH", Twith], ["2", T2, "#ffd23f"], ["ACCESSORIES", Tacc]], 540, 500, 80, t, B);
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  flash(g, tramo(t, T15, T15 + 0.2), "255,255,255", 0.3);
  vineta(g, 0.8);
}
