// MEET JAKE. / 12 YEARS OLD.  Fondo morado con rayos; Jake sube de un salto al podio y saluda; la estrella del 12.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, podio, linea, estrella, latigo, flash } from "../mundo.js";
import { jake } from "../jake.js";
const f = v.frase(2);
export const desde = f.t("meet") - 0.1;
export const entrada = "corte";
const { tramo, entra, mez } = k;
export const golpes = [f.t("jake"), f.t("twelve")];
const back = (u) => { const c1 = 1.8, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };
export function dibuja(g, t) {
  fondo(g, t, "morado", 540, 1000);
  const u = tramo(t, desde, desde + 0.5);
  podio(g, 540, 1500 + 500 * (1 - entra(tramo(t, desde - 0.1, desde + 0.25))), 700, 420, 200, "morado");
  const salto = 260 * Math.sin(Math.PI * Math.min(1, u)) ;
  jake(g, 540, 1460 + mez(700, 0, entra(u)), 1.2, { salta: u < 1 ? salto * 0.4 : 4 * Math.sin(t * 5), brazoD: u >= 1 ? 2.5 + 0.35 * Math.sin(t * 12) : 0.3, cara: "feliz" });
  linea(g, [["MEET", f.t("meet")], ["JAKE.", f.t("jake"), "#ffd23f"]], 540, 330, 150, t);
  estrella(g, 830, 640, 125, t, tramo(t, f.t("twelve"), f.t("twelve") + 0.35), [["12", 80], ["YEARS OLD", 26]]);
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  flash(g, tramo(t, desde, desde + 0.15), "255,255,255", 0.25);
  vineta(g, 0.8);
}
