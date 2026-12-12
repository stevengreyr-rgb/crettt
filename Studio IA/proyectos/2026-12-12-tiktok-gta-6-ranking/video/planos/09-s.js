// «And that's exactly why number one exists.»
// Corte a la tabla llena menos la S, que brilla con su «?». En «exactly» la cámara se lanza hacia la S; en «one» la
// tarjeta «?» late con un destello.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { atardecer, tablaCompleta, hueco, destello } from "../mundo.js";

const f = v.frase(7);
export const desde = f.t("and"), entrada = "corte";
const { suave, tramo, mez, pulso } = k;
const Tex = f.t("exactly"), Tone = f.t("one");
export const golpes = [Tex, Tone + 0.1];

export function dibuja(g, t) {
  atardecer(g, t, 0.8);
  const h = hueco("S"), u = suave(tramo(t, Tex - 0.1, Tone + 0.1)), z = mez(1, 2.3, u);
  g.save(); g.translate(mez(540, h.x, u), mez(1000, h.y, u)); g.scale(z, z); g.translate(-mez(540, h.x, u), -mez(1000, h.y, u));
  g.translate(0, mez(0, 1000 - h.y, u) / z);
  tablaCompleta(g, t, { foco: "S", brillaS: 0.6 + 0.4 * Math.sin(t * 9) });
  g.restore();
  destello(g, 540, 1000, 0.8 * pulso(t, Tone + 0.15, 0.2));
  sombraSubtitulos(g, t);
}
