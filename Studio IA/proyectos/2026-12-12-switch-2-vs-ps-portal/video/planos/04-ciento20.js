// «...and Metroid Prime 4 at 120.»
// Corte en «and»: la Switch 2 de frente al fondo, la cámara se lanza hacia su pantalla; el juego acelera y salen
// líneas de velocidad; en «120» la cifra «120 FPS» llega disparada y se clava. Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
const { suave, tramo, entra, sale, mez, pulso } = k;
import { arena, consola, juego, texto3d } from "../mundo.js";

const f = v.frase(2);
export const desde = f.t("and"), entrada = "corte";
const T120 = f.t("120"), FIN = v.frase(3).inicio;
export const golpes = [T120];

export function dibuja(g, t) {
  arena(g, t, 1, 0, -100);
  const p = entra(tramo(t, desde, T120 + 0.1));
  const vel = 1 + 2.5 * suave(tramo(t, desde, T120)) * (1 - suave(tramo(t, FIN - 0.5, FIN - 0.15)));
  consola(g, 540, 1200, mez(0.75, 1.1, p), 0, { pantalla: (g, w, h) => juego(g, w, h, t * 1.8, vel) });
  const n = entra(tramo(t, T120 - 0.1, T120 + 0.18));
  if (n > 0) { g.save(); g.globalAlpha *= Math.min(1, n * 2); const z = mez(0.2, 1, n) * (1 + 0.05 * pulso(t, T120 + 0.45, 0.14));
    texto3d(g, "120", 470, 780, 300 * z, { cara: ["#ffffff", "#c9ccd2"], canto: "#55585f", prof: 26, giro: -0.05, yaw: (1 - n) * 1.5 });
    texto3d(g, "FPS", 820, 820, 120 * z, { cara: ["#ff6a5f", "#e2261c"], canto: "#7a120d", prof: 12, giro: -0.05 }); g.restore(); }
}
