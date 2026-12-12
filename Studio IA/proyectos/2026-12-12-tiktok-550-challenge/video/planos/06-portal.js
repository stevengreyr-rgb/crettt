// «Full price: $200. Here? $169.»
// Corte. El Portal de frente, la etiqueta enseña $199 gris en «$200»; en «Here?» da la vuelta y en «$169» sale verde.
// El Portal salta al carrito, donde ya está la Switch 2, y el marcador baja hasta $6.01.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { plato, hud, portal, juegoPS, etiqueta, carrito, jefe } from "../mundo.js";

const f = v.frase(6);
export const desde = f.t("full"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T200 = f.t("200"), There = f.t("here"), T169 = f.t("169");
export const golpes = [T200, T169, T169 + 0.7];

export function dibuja(g, t) {
  plato(g, t, 0.9, 540, 1000, "40,140,255");
  hud(g, t, 1, { late: pulso(t, T169 + 0.4, 0.15) });
  const cae = suave(tramo(t, T169 + 0.35, T169 + 0.85));
  const c = entra(tramo(t, T169 + 0.1, T169 + 0.45));
  if (c > 0) carrito(g, 540, mez(2100, 1460, c), 560, cae > 0.6 ? ["sw", "po"] : ["sw"], t, [1, 1]);
  if (cae < 0.6) portal(g, 540, mez(1000, 1250, cae / 0.6) + 6 * Math.sin(t * 3), mez(900, 330, cae / 0.6), { pantalla: (gg, w, h) => jefe(gg, w, h, t) });
  const e = entra(tramo(t, T200 - 0.1, T200 + 0.2)), gira = entra(tramo(t, There, T169 + 0.05)), fu = suave(tramo(t, T169 + 0.3, T169 + 0.6));
  if (e > 0 && fu < 1) {
    const cs = Math.cos(gira * Math.PI), z = 0.85 * (1 + 0.06 * pulso(t, T169 + 0.1, 0.12));
    g.save(); g.globalAlpha *= 1 - fu; g.translate(540, 1330); g.scale(Math.max(0.03, Math.abs(cs)), 1); g.translate(-540, -1330);
    if (cs >= 0) etiqueta(g, 540, mez(1700, 1330, e), z, "$199", -0.04, "#6b7079"); else etiqueta(g, 540, 1330, z, "$169", -0.04, "#1fb85a");
    g.restore();
  }
  sombraSubtitulos(g, t);
}
