// JAKE DIDN'T LOSE EIGHT MONTHS. HE WON THEM.  Su cuarto, cálido otra vez: Jake en el sofá con su Switch 2 en las
// manos, feliz; en «won» confeti dorado.
import * as k from "#kit";
import { v } from "#voz";
import { vineta, linea, prod, chispas, flash } from "../mundo.js";
import { jake, cuarto } from "../jake.js";
import { sofa, confeti } from "../escenarios.js";
const f = v.frase(13);
export const desde = f.t("jake") - 0.1;
export const entrada = "corte";
const { tramo, mez, suave } = k;
const Tw = f.t("won");
export const golpes = [Tw];
export function dibuja(g, t) {
  const z = mez(1.12, 1, suave(tramo(t, desde, desde + 2.5)));
  g.save(); g.translate(540, 1500); g.scale(z, z); g.translate(-540, -1500);
  cuarto(g, t, { calor: 1 });
  sofa(g, 540, 1560, 900);
  jake(g, 540, 1640, 1.15, { cara: "feliz", ojosCerrados: t > Tw, abraza: 1, encima: (g2) => prod(g2, "switch", 0, -205, 360, 0.05 * Math.sin(t * 3)) });
  g.restore();
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 540, 1300, 900, "120,200,255", 0.3); g.restore();
  linea(g, [["HE", f.t("jake")], ["DIDN'T", f.t("didnt")], ["LOSE", f.t("lose")]], 540, 270, 115, t, { borde: "#5a2a00", sale: tramo(t, Tw - 0.45, Tw - 0.3) });
  linea(g, [["8", f.t("eight"), "#ffd23f"], ["MONTHS.", f.t("months")]], 540, 430, 150, t, { borde: "#5a2a00", sale: tramo(t, Tw - 0.45, Tw - 0.3) });
  linea(g, [["HE", f.t("he")], ["WON", Tw, "#ffd23f"]], 540, 300, 190, t, { borde: "#5a2a00" });
  linea(g, [["THEM.", f.t("them")]], 540, 480, 150, t, { borde: "#5a2a00" });
  confeti(g, t, Tw);
  chispas(g, 540, 1300, 500, tramo(t, Tw, Tw + 0.7), "255,230,140");
  flash(g, tramo(t, Tw, Tw + 0.2), "255,240,180", 0.35);
  vineta(g, 0.8);
}
