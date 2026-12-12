// «Mario Kart World at 60 fps...»
// Corte en «Mario»: primer plano de la pantalla de la Switch 2 inclinada, el juego de carreras a toda velocidad; en
// «60» la cifra «60 FPS» en 3D se clava encima con luz roja.
import * as k from "#kit";
import { v } from "#voz";
const { suave, tramo, entra, sale, mez, pulso } = k;
import { arena, consola, juego, texto3d } from "../mundo.js";

const f = v.frase(2);
export const desde = f.t("mario"), entrada = "corte";
const T60 = f.t("60"), FIN = f.t("and");
export const golpes = [T60];

export function dibuja(g, t) {
  arena(g, t, 1, 0, -300);
  const p = suave(tramo(t, desde, FIN - 0.15));
  consola(g, 560, 1180, mez(1.3, 1.45, p), -0.05, { yaw: mez(-0.4, -0.3, p), pantalla: (g, w, h) => juego(g, w, h, t * 1.4, 1.5) });
  const n = entra(tramo(t, T60 - 0.08, T60 + 0.2));
  if (n > 0) { g.save(); g.globalAlpha *= Math.min(1, n * 2); const z = mez(2.2, 1, n);
    texto3d(g, "60", 450, 760, 280 * z, { cara: ["#ffffff", "#c9ccd2"], canto: "#55585f", prof: 24, giro: -0.06 });
    texto3d(g, "FPS", 760, 800, 110 * z, { cara: ["#ff6a5f", "#e2261c"], canto: "#7a120d", prof: 12, giro: -0.06 }); g.restore(); }
}
