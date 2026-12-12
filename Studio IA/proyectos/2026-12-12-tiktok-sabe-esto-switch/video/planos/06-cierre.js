// Frase 6: «Link in bio, before they're gone.» La Switch 2 en su pedestal dorado con rayos, la etiqueta «25% OFF» y
// el botón «LINK IN BIO» que se aprieta en «bio». En «gone» las chispas y el último destello.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { arena, pedestal, consola, juego, aura, rayos, etiqueta, boton, grande, velo, flash, estallido, ORO } from "../mundo.js";
const f = v.frase(6);
export const desde = f.t("link");
export const entrada = "corte";
const { tramo, suave, entra, mez, pulso } = k;
const Tbio = f.t("bio"), Tgone = f.t("gone");
export const golpes = [desde, Tbio, Tgone];

export function dibuja(g, t) {
  arena(g, t, { col1: ORO, col2: "255,60,200" });
  rayos(g, 540, 980, 1000, t, ORO, 0.9);
  pedestal(g, 540, 1250, 720, t, ORO);
  aura(g, 540, 980, 600, ORO, 0.7);
  const u = entra(tramo(t, desde, desde + 0.5));
  consola(g, 540, mez(1100, 990, u) + 8 * Math.sin(t * 2), mez(0.6, 0.8, u), 0, { yaw: 0.2 * Math.sin(t * 0.9), pantalla: (gg, w, h) => juego(gg, w, h, t, 1) });
  const ue = entra(tramo(t, desde + 0.2, desde + 0.5));
  if (ue > 0) etiqueta(g, 270, 830, 0.42 * ue, "25% OFF", -0.12);
  grande(g, "$374.99", 540, 1440, 120, tramo(t, desde + 0.1, desde + 0.4), "dorado");
  const ub = tramo(t, desde + 0.3, desde + 0.6);
  if (ub > 0) { g.save(); g.globalAlpha *= Math.min(1, ub * 2); boton(g, 540, 640, 0.8 * entra(Math.min(1, ub)), "LINK IN BIO", pulso(t, Tbio, 0.25)); g.restore(); }
  estallido(g, 540, 640, tramo(t, Tbio, Tbio + 0.8), ORO, 22, 13, 380);
  estallido(g, 540, 1000, tramo(t, Tgone, Tgone + 1), ORO, 34, 17, 600);
  flash(g, tramo(t, Tgone, Tgone + 0.3), "255,230,150", 0.35);
  velo(g, 0.45);
  sombraSubtitulos(g, t);
}
