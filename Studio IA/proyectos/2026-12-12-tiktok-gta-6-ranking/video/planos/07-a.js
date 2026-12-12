// «Then the PS5...»
// Corte a la tabla: la tarjeta «PS5 + TV» cae en A.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { atardecer, tablaCompleta } from "../mundo.js";

const f = v.frase(6);
export const desde = f.t("then"), entrada = "corte";
export const golpes = [f.t("ps5") + 0.35];

export function dibuja(g, t) {
  atardecer(g, t, 0.7);
  const z = 1 + 0.06 * k.suave(k.tramo(t, desde, f.t("living")));
  g.save(); g.translate(540, 800); g.scale(z, z); g.translate(-540, -800);
  tablaCompleta(g, t, { foco: "A" });
  g.restore();
  sombraSubtitulos(g, t);
}
