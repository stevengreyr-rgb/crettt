// «Prices like this don't last.»
// Corte. Las dos etiquetas verdes ($374.99 y $169) en el centro, latiendo; el plató se pone rojo y en «last» las
// etiquetas parpadean, el cronómetro se vuelve rojo y tiembla.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { plato, hud, etiqueta } from "../mundo.js";

const f = v.frase(11);
export const desde = f.t("prices"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tlast = f.t("last");
export const golpes = [desde + 0.1, Tlast];

export function dibuja(g, t) {
  const r = suave(tramo(t, desde, Tlast));
  plato(g, t, 1, 540, 1000, k.mezRgb("31,184,90", "255,59,48", r));
  const sac = 14 * pulso(t, Tlast + 0.1, 0.15) * Math.sin(t * 70);
  g.save(); g.translate(sac, 0); hud(g, t, 1, { rojo: r }); g.restore();
  const e = entra(tramo(t, desde, desde + 0.3)), parp = t > Tlast ? (Math.sin(t * 30) > 0 ? 1 : 0.35) : 1;
  g.save(); g.globalAlpha *= parp;
  etiqueta(g, 540, mez(1600, 960, e), 0.85 * (1 + 0.04 * Math.sin(t * 8)), "$374.99", -0.05, "#1fb85a");
  etiqueta(g, 540, mez(1900, 1250, e), 0.85 * (1 + 0.04 * Math.sin(t * 8 + 1)), "$169", 0.04, "#1fb85a");
  g.restore();
  sombraSubtitulos(g, t);
}
