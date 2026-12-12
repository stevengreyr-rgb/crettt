// «Mistake number two is worse: waiting until "after the holidays."»
// Corte. «MISTAKE #2» en 3D. Un calendario de diciembre: en «waiting» los días se van tachando uno a uno (rápido); en
// «after» la hoja de DECEMBER se levanta y aparece JANUARY en «holidays».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { alerta, calendario, tituloError } from "../mundo.js";

const f = v.frase(5);
export const desde = f.t("mistake"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tworse = f.t("worse"), Twait = f.t("waiting"), Tafter = f.t("after"), Thol = f.t("holidays");
export const golpes = [Tworse, Thol];

export function dibuja(g, t) {
  const sac = 14 * pulso(t, Tworse + 0.1, 0.1) * Math.sin(t * 80);
  g.save(); g.translate(sac, 0);
  alerta(g, t, mez(0.45, 0.7, pulso(t, Tworse + 0.1, 0.3)));
  tituloError(g, 2, entra(tramo(t, desde, desde + 0.4)), 640);
  const e = entra(tramo(t, desde + 0.1, desde + 0.6));
  const marcas = Math.floor(31 * tramo(t, Twait, Tafter + 0.1));
  const pasa = suave(tramo(t, Tafter, Thol + 0.2));
  calendario(g, 540, mez(1600, 1170, e), 0.95 + 0.02 * (t - desde), "DECEMBER", "JANUARY", pasa, marcas);
  g.restore();
  sombraSubtitulos(g, t);
}
