// Frase 6: «Only a few left. Link in bio.» Las dos consolas juntas en un pedestal dorado con rayos; la arena se
// enrojece un momento en «few» («ONLY A FEW LEFT») y el botón «LINK IN BIO» se aprieta en «bio».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { arena, pedestal, consola, juego, portal, juegoPS, aura, rayos, boton, cartel, velo, flash, estallido, ORO, ROJO } from "../mundo.js";
const f = v.frase(6);
export const desde = f.t("only");
export const entrada = "corte";
const { tramo, suave, entra, mez, pulso } = k;
const Tfew = f.t("few"), Tlink = f.t("link"), Tbio = f.t("bio");
export const golpes = [Tfew, Tbio];

export function dibuja(g, t) {
  const rojo = tramo(t, Tfew - 0.1, Tfew + 0.1) * (1 - tramo(t, Tlink - 0.2, Tlink + 0.2));
  arena(g, t, { col1: rojo > 0.5 ? ROJO : ORO, col2: "255,60,200", peligro: 0.6 * rojo });
  rayos(g, 540, 1000, 1000, t, rojo > 0.5 ? ROJO : ORO, 0.9);
  pedestal(g, 540, 1260, 860, t, rojo > 0.5 ? ROJO : ORO);
  aura(g, 540, 1040, 620, ORO, 0.7);
  const u = entra(tramo(t, desde, desde + 0.5));
  consola(g, mez(540, 320, u), 1050 + 8 * Math.sin(t * 2), 0.44, -0.05, { yaw: 0.25, pantalla: (gg, w, h) => juego(gg, w, h, t, 1) });
  portal(g, mez(540, 770, u), 1070 + 8 * Math.sin(t * 2 + 1), 380, { giro: 0.05, pantalla: (gg, w, h) => juegoPS(gg, w, h, t, 1) });
  cartel(g, "ONLY A FEW LEFT", 540, 1460, 60, tramo(t, Tfew, Tfew + 0.3), ROJO);
  const ub = tramo(t, Tlink - 0.1, Tlink + 0.2);
  if (ub > 0) { g.save(); g.globalAlpha *= Math.min(1, ub * 2); boton(g, 540, 680, 0.8 * entra(Math.min(1, ub)), "LINK IN BIO", pulso(t, Tbio, 0.25)); g.restore(); }
  estallido(g, 540, 680, tramo(t, Tbio, Tbio + 0.8), ORO, 22, 13, 380);
  flash(g, tramo(t, Tfew, Tfew + 0.25), "255,60,60", 0.35);
  velo(g, 0.45);
  sombraSubtitulos(g, t);
}
