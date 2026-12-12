// «Full price: $500. Here? $375.»
// Corte. La Switch 2 de frente; debajo su etiqueta gris $499.99 en «$500». En «Here?» la etiqueta da media vuelta en
// 3D y en «$375» enseña $374.99 en verde; la consola salta al carrito de abajo y el marcador baja a $175.01.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { plato, hud, consola, juego, etiqueta, carrito, menu } from "../mundo.js";

const f = v.frase(4);
export const desde = f.t("full"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T500 = f.t("500"), There = f.t("here"), T375 = f.t("375");
export const golpes = [T500, T375, T375 + 0.7];

export function dibuja(g, t) {
  plato(g, t, 0.9);
  hud(g, t, 1, { late: pulso(t, T375 + 0.4, 0.15) });
  const cae = suave(tramo(t, T375 + 0.35, T375 + 0.85));
  // el carrito, que sube desde abajo
  const c = entra(tramo(t, T375 + 0.1, T375 + 0.45));
  if (c > 0) carrito(g, 540, mez(2100, 1460, c), 560, cae > 0.6 ? ["sw"] : [], t, [1, 1]);
  if (cae < 0.6) {
    const y = mez(1000, 1250, cae / 0.6), z = mez(0.82, 0.3, cae / 0.6);
    consola(g, 540, y + 6 * Math.sin(t * 3), z, 0, { pantalla: (gg, w, h) => menu(gg, w, h, t) });
  }
  const e = entra(tramo(t, T500 - 0.1, T500 + 0.2)), gira = entra(tramo(t, There, T375 + 0.05)), fu = suave(tramo(t, T375 + 0.3, T375 + 0.6));
  if (e > 0 && fu < 1) {
    const cs = Math.cos(gira * Math.PI), z = 0.85 * (1 + 0.06 * pulso(t, T375 + 0.1, 0.12));
    g.save(); g.globalAlpha *= 1 - fu; g.translate(540, 1330); g.scale(Math.max(0.03, Math.abs(cs)), 1); g.translate(-540, -1330);
    if (cs >= 0) etiqueta(g, 540, mez(1700, 1330, e), z, "$499.99", -0.04, "#6b7079"); else etiqueta(g, 540, 1330, z, "$374.99", -0.04, "#1fb85a");
    g.restore();
  }
  sombraSubtitulos(g, t);
}
