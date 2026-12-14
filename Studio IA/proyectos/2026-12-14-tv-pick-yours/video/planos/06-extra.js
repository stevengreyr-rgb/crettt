// «Plus 15% off when you add two accessories.» La Switch 2 sube; en «add» entran volando el mando Pro, los Joy-Con
// y los volantes alrededor; el titular +15% EXTRA y la línea de abajo, palabra a palabra.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, linea, foto3d, IMG, estrella, sombra, SUELO, pega } from "../mundo.js";

const f = v.frase(6);
export const desde = f.t("plus") - 0.1;
export const entrada = "corte";
const { tramo, entra, suave, mez } = k;
const T15 = f.t("15"), Tadd = f.t("add"), Ttwo = f.t("two"), Tacc = f.t("accessories");
export const golpes = [T15, Tadd, Ttwo];
const back = (u) => { const c1 = 1.7, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };
// [img, x final, y final, ancho, desde x, desde y, giro, t]
const ACC = [
  ["pro", 300, 1420, 440, -400, 1700, -0.25, Tadd - 0.15],
  ["joycons", 770, 1440, 380, 1500, 1700, 0.18, Ttwo - 0.1],
  ["volantes", 170, 900, 260, -300, 700, -0.2, Tacc],
];

export function dibuja(g, t) {
  fondo(g, t, "rojo");
  const sube = suave(tramo(t, desde, desde + 0.5));
  const w = mez(1000, 820, sube), cy = mez(1120, 1110, sube) - 10 * Math.sin(t * 2.3);
  sombra(g, 560, SUELO + 10, w * 0.8, 0.6);
  prod(g, "switch", 560, cy, w, 0.06 * Math.sin(t * 1.5));
  for (const [n, x, y, aw, x0, y0, giro, ta] of ACC) {
    const u = tramo(t, ta, ta + 0.5); if (u <= 0) continue;
    const e = back(u);
    foto3d(g, IMG[n], mez(x0, x, e), mez(y0, y, e) - 8 * Math.sin(t * 2.5 + x), aw, mez(1.2, 0, entra(u)) + 0.08 * Math.sin(t * 2 + x), giro * mez(2, 1, entra(u)));
  }
  linea(g, [["+", f.t("plus")], ["EXTRA", f.t("plus") + 0.15], ["15%", T15, "#ffd23f"], ["OFF", f.t("off"), "#ffd23f"]], 540, 420, 104, t, { borde: "#6a0008" });
  linea(g, [["when", f.t("when")], ["you", f.t("you")], ["add", Tadd]], 540, 570, 84, t, { borde: "#6a0008", prof: 5 });
  linea(g, [["2", Ttwo, "#ffd23f"], ["accessories", Tacc]], 540, 680, 84, t, { borde: "#6a0008", prof: 5 });
  estrella(g, 880, 860, 110, t, 1, [["UP TO", 30], ["25%", 62], ["OFF", 32]], 0.14);
  vineta(g, 0.8);
}
