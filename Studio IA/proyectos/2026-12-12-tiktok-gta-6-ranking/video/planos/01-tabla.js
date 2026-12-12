// «I ranked every way to play GTA 6... and number one is not what you think.»
// Atardecer de Miami. Desde el fotograma 0 el rótulo «GTA 6» enorme en el centro, latiendo; en «ranked» la tabla de
// niveles S–F se despliega fila a fila y el rótulo sube y se encoge arriba. En «number one» la fila S brilla con su «?».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { atardecer, rotuloGTA, tablaCompleta } from "../mundo.js";

export const desde = 0;
const { suave, tramo, entra, mez, pulso } = k;
const f = v.frase(1), Trank = f.t("ranked"), Tgta = f.t("gta"), Tnum = f.t("number"), Tnot = f.t("not");
export const golpes = [0.05, Tgta, Tnum + 0.2];

export function dibuja(g, t) {
  atardecer(g, t, 1);
  const sube = suave(tramo(t, Tgta + 0.3, Tnum));
  const tab = tramo(t, Tgta + 0.4, Tnum + 0.3);
  tablaCompleta(g, t, { u: tab, brillaS: suave(tramo(t, Tnum, Tnum + 0.4)) * (0.7 + 0.3 * Math.sin(t * 8)), foco: t > Tnot ? "S" : null });
  const z = mez(1.25, 0.32, sube) * (1 + 0.05 * pulso(t, Tgta + 0.05, 0.1) + 0.015 * Math.sin(t * 4));
  g.save(); g.globalAlpha *= mez(1, 0, suave(tramo(t, Tnum, Tnum + 0.3)));
  rotuloGTA(g, 540, mez(1000, 470, sube), z, entra(tramo(t, -0.1, 0.25)));
  g.restore();
  sombraSubtitulos(g, t);
}
