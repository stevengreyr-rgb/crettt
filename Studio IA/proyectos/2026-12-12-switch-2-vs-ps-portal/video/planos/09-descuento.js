// «Right now, they're up to 25% off here.»
// Corte en «Right»: las dos consolas frente a frente en el centro del ring, las dos luces a tope. En «25%» cae de golpe
// «UP TO 25% OFF» en 3D entre las dos, con un fogonazo; las consolas dan un salto.
import * as k from "#kit";
import { v } from "#voz";
const { suave, tramo, entra, sale, mez, pulso } = k;
import { arena, consola, portal, juego, juegoPS, texto3d, destello } from "../mundo.js";

const f = v.frase(5);
export const desde = f.t("right"), entrada = "corte";
const T25 = f.t("25"), Toff = f.t("off"), FIN = v.frase(6).inicio;
export const golpes = [T25];

export function dibuja(g, t) {
  arena(g, t, 1, 1, 0);
  const e = entra(tramo(t, desde, desde + 0.35)), salto = 50 * Math.max(0, Math.sin(Math.PI * tramo(t, T25, T25 + 0.35)));
  consola(g, mez(180, 290, e), 1290 - salto, 0.48, 0.05, { yaw: 0.35, pantalla: (g, w, h) => juego(g, w, h, t) });
  portal(g, mez(900, 800, e), 1290 - salto, 500, { giro: -0.05, pantalla: (g, w, h) => juegoPS(g, w, h, t) });
  const n = entra(tramo(t, T25 - 0.1, T25 + 0.18));
  if (n > 0) { g.save(); g.globalAlpha *= Math.min(1, n * 2); const z = mez(2.6, 1, n) * (1 + 0.05 * pulso(t, Toff + 0.05, 0.12));
    texto3d(g, "UP TO", 540, 640, 90 * z, { cara: ["#ffffff", "#c9ccd2"], canto: "#55585f", prof: 8, giro: -0.05 });
    texto3d(g, "25%", 540, 830, 300 * z, { cara: ["#ff6a5f", "#e2261c"], canto: "#6e0f0a", prof: 28, giro: -0.05 });
    texto3d(g, "OFF", 540, 1010, 130 * z, { cara: ["#9cc3ff", "#2f7cf6"], canto: "#153a7a", prof: 12, giro: -0.05 }); g.restore();
    destello(g, 540, 830, Math.exp(-Math.max(0, t - T25) * 4)); }
}
