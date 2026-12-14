// + EXTRA 15% OFF / WITH 2 ACCESSORIES  Fondo azul; el mando Pro, los Joy-Con y los volantes entran volando y se
// colocan alrededor de la Switch 2; el «2» late cuando llega el segundo.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, linea, foto3d, IMG, sombra, SUELO, latigo, flash } from "../mundo.js";
const f = v.frase(11);
export const desde = f.t("extra") - 0.12;
export const entrada = "corte";
const { tramo, entra, mez } = k;
const T15 = f.t("15"), Twith = f.t("with"), T2 = f.t("2"), Tacc = f.t("accessories");
export const golpes = [T15, T2];
const back = (u) => { const c1 = 1.7, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };
const ACC = [["pro", 300, 1440, 440, -400, 1800, -0.25, Twith - 0.1], ["joycons", 770, 1460, 380, 1500, 1800, 0.18, T2 - 0.1], ["volantes", 840, 880, 250, 1400, 500, 0.2, Tacc]];
export function dibuja(g, t) {
  fondo(g, t, "azul");
  sombra(g, 540, SUELO + 10, 680, 0.6);
  prod(g, "switch", 540, 1140 - 10 * Math.sin(t * 2.3), 820, 0.06 * Math.sin(t * 1.5));
  for (const [n, x, y, aw, x0, y0, giro, ta] of ACC) {
    const u = tramo(t, ta, ta + 0.45); if (u <= 0) continue;
    const e = back(u);
    foto3d(g, IMG[n], mez(x0, x, e), mez(y0, y, e) - 8 * Math.sin(t * 2.5 + x), aw, mez(1.4, 0, entra(u)) + 0.08 * Math.sin(t * 2 + x), giro * mez(2.5, 1, entra(u)));
  }
  const B = { borde: "#0a1f6e" };
  linea(g, [["+EXTRA", f.t("extra")], ["15%", T15, "#ffd23f"], ["OFF", f.t("off"), "#ffd23f"]], 540, 420, 112, t, B);
  linea(g, [["WITH", Twith], ["2", T2, "#ffd23f"]], 540, 580, 96, t, B);
  linea(g, [["ACCESSORIES", Tacc]], 540, 700, 96, t, B);
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  flash(g, tramo(t, T15, T15 + 0.2), "255,255,255", 0.3);
  vineta(g, 0.8);
}
