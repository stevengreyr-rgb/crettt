// Frase 5: «One more thing: right now the Switch 2 is 25% off, and the Portal is $169.»
// Las dos consolas sobre pedestales dorados, cada una con su precio. En «thing» brillan los dos; en «25%» la etiqueta
// «25% OFF» y «$374.99» bajo la Switch 2, con monedas; en «$169» el precio dorado bajo el Portal, con monedas.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { arena, pedestal, consola, juego, portal, juegoPS, aura, grande, etiqueta, monedas, rayos, cartel, velo, flash, estallido, MAG, ORO } from "../mundo.js";
const f = v.frase(5);
export const desde = f.t("one");
export const entrada = "corte";
const { tramo, suave, entra, mez } = k;
const Tthing = f.t("thing"), Tsw = f.t("switch"), T25 = f.t("25"), Tportal = f.t("portal"), T169 = f.t("169");
export const golpes = [T25, T169];
const AZ = "60,120,255";

export function dibuja(g, t) {
  arena(g, t, { col1: ORO, col2: MAG });
  const a = tramo(t, T25, T25 + 0.4), b = tramo(t, T169, T169 + 0.4);
  rayos(g, 290, 1000, 600, t, ORO, suave(a)); rayos(g, 790, 1000, 600, t, ORO, suave(b));
  const ls = 1 + 0.12 * k.pulso(t, Tsw, 0.3), lp = 1 + 0.12 * k.pulso(t, Tportal, 0.3);
  pedestal(g, 290, 1230, 440, t, a > 0 ? ORO : MAG); pedestal(g, 790, 1230, 440, t, b > 0 ? ORO : AZ);
  aura(g, 290, 1050, 340, a > 0 ? ORO : MAG, 0.7); aura(g, 790, 1050, 340, b > 0 ? ORO : AZ, 0.7);
  g.save(); g.translate(290, 1040); g.scale(ls, ls); consola(g, 0, 8 * Math.sin(t * 2), 0.54, -0.05, { yaw: 0.3, pantalla: (gg, w, h) => juego(gg, w, h, t, 1) }); g.restore();
  g.save(); g.translate(790, 1040); g.scale(lp, lp); portal(g, 0, 8 * Math.sin(t * 2 + 1), 450, { giro: 0.05, pantalla: (gg, w, h) => juegoPS(gg, w, h, t, 1) }); g.restore();
  cartel(g, "ONE MORE THING", 540, 700, 60, tramo(t, Tthing, Tthing + 0.3) * (1 - tramo(t, T25 - 0.2, T25)), ORO);
  const ue = entra(a); if (ue > 0) etiqueta(g, 290, 760, 0.5 * ue, "25% OFF", -0.1);
  grande(g, "$374.99", 290, 1430, 92, tramo(t, T25 + 0.2, T25 + 0.5), "dorado");
  grande(g, "$169", 790, 1430, 110, b, "dorado");
  const ub = entra(b); if (ub > 0) etiqueta(g, 790, 760, 0.5 * ub, "SALE", 0.1);
  monedas(g, 290, 1200, tramo(t, T25, T25 + 1.6), 12, 3); monedas(g, 790, 1200, tramo(t, T169, T169 + 1.6), 12, 8);
  estallido(g, 290, 1000, tramo(t, T25, T25 + 0.9), ORO, 22, 5, 360); estallido(g, 790, 1000, tramo(t, T169, T169 + 0.9), ORO, 22, 9, 360);
  flash(g, tramo(t, T25, T25 + 0.25), "255,220,120", 0.3); flash(g, tramo(t, T169, T169 + 0.25), "255,220,120", 0.3);
  velo(g, 0.5);
  sombraSubtitulos(g, t);
}
