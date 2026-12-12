// «a 120 fps screen,»
// Corte en «a»: primer plano de la pantalla, la consola inclinada en 3D y acercándose; el juego corre a toda velocidad
// con líneas de velocidad; en «120» la cifra «120 FPS» en 3D se clava encima.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { consola, juego, estudio, texto3d } from "../mundo.js";

const f = v.frase(4);
export const desde = f.t("a"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T120 = f.t("120"), Tfps = f.t("fps"), FIN = f.t("and");
export const golpes = [T120];

export function dibuja(g, t) {
  estudio(g, t, 1);
  const p = suave(tramo(t, desde, FIN - 0.15));
  const esc = mez(1.25, 1.45, p), yaw = mez(0.42, 0.3, p), giro = -0.05;
  const a = FIN - 0.55, b = FIN - 0.2, uu = tramo(t, a, b), tf = t < a ? t : a + (b - a) * (uu - uu * uu / 2);
  const fase = tf + 2.5 * Math.max(0, tf - T120);
  consola(g, 560, 1180, esc, giro, { yaw, pantalla: (g, w, h) => juego(g, w, h, fase, t > T120 ? 3 * (1 - uu) + 1 : 1.4) });
  const n = entra(tramo(t, T120 - 0.08, T120 + 0.2));
  if (n > 0) {
    const z = mez(2.2, 1, n) * (1 + 0.05 * pulso(t, Tfps + 0.05, 0.12));
    g.save(); g.globalAlpha *= Math.min(1, n * 2);
    texto3d(g, "120", 470, 760, 260 * z, { cara: ["#4a4f58", "#1c1f24"], canto: "#30343a", prof: 24, giro: -0.05 });
    texto3d(g, "FPS", 800, 800, 110 * z, { cara: ["#ff6a5f", "#e2261c"], canto: "#7a120d", prof: 12, giro: -0.05 });
    g.restore();
  }
  sombraSubtitulos(g, t);
}
