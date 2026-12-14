// THE JAR WAS FINALLY FULL!  Primer plano del bote que se llena hasta arriba y brilla en dorado; Jake detrás salta
// con los brazos arriba; confeti en «full».
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, linea, flash, chispas } from "../mundo.js";
import { bote, jake } from "../jake.js";
import { confeti } from "../escenarios.js";
const f = v.frase(5);
export const desde = f.t("the") - 0.12;
export const entrada = "corte";
const { tramo, entra, mez, suave } = k;
const Tf = f.t("full");
export const golpes = [Tf];
export function dibuja(g, t) {
  fondo(g, t * 2, "amarillo", 540, 1100);
  const hop = Math.abs(Math.sin((t - Tf) * 7)) * 90 * tramo(t, Tf - 0.05, Tf + 0.1);
  jake(g, 540, 1500, 1.1, { cara: "feliz", ojosCerrados: t > Tf, brazoI: t > Tf ? 2.7 : 0.2, brazoD: t > Tf ? 2.7 : 0.2, salta: hop });
  const z = mez(1.15, 1, entra(tramo(t, desde, desde + 0.4)));
  g.save(); g.translate(540, 1820); g.scale(z, z); g.translate(-540, -1820);
  bote(g, 540, 1820, 440, mez(0.85, 1, tramo(t, desde, Tf)), 0.3 + 0.7 * tramo(t, Tf - 0.1, Tf + 0.2), t);
  g.restore();
  linea(g, [["THE", f.t("the")], ["JAR", f.t("jar")], ["WAS", f.t("was")]], 540, 260, 110, t, { borde: "#5a2a00" });
  linea(g, [["FINALLY", f.t("finally")], ["FULL!", Tf, "#ffffff"]], 540, 420, 140, t, { borde: "#5a2a00" });
  chispas(g, 540, 1300, 500, tramo(t, Tf, Tf + 0.7), "255,255,255");
  confeti(g, t, Tf);
  flash(g, tramo(t, Tf, Tf + 0.2), "255,255,255", 0.45);
  vineta(g, 0.5);
}
