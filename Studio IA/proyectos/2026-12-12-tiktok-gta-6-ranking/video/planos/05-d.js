// «Pure pain.»
// Corte a la tabla en rojo: la tarjeta «WATCH FRIENDS» cae en D en «Pure» y toda la tabla tiembla en el segundo «pain».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { atardecer, tablaCompleta } from "../mundo.js";

const f = v.frase(4);
export const desde = f.t("pure") - 0.35, entrada = "corte";
const { pulso } = k;
const Tp2 = f.t("pain", 2);
export const golpes = [f.t("pure") + 0.1, Tp2];

export function dibuja(g, t) {
  atardecer(g, t, 0.5);
  const sac = 22 * pulso(t, Tp2 + 0.08, 0.14) * Math.sin(t * 75);
  g.save(); g.translate(sac, 0);
  tablaCompleta(g, t, { foco: "D" });
  g.restore();
  g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,30,60,${0.25 * pulso(t, Tp2 + 0.08, 0.15)})`; g.fillRect(0, 0, 1080, 1920); g.restore();
  sombraSubtitulos(g, t);
}
