// «Keep in mind: on the Switch 2 you can play»
// Corte en «Keep»: la esquina roja. La Switch 2 entra girando en 3D bajo su foco rojo y se para de frente; el rótulo
// «ROUND 1» cae arriba.
import * as k from "#kit";
import { v } from "#voz";
const { suave, tramo, entra, sale, mez, pulso } = k;
import { arena, consola, juego, rotulo, ROJO } from "../mundo.js";

const f = v.frase(2);
export const desde = f.t("keep"), entrada = "corte";
const Tsw = f.t("switch"), FIN = f.t("mario");
export const golpes = [desde + 0.15, Tsw];

export function dibuja(g, t) {
  arena(g, t, 1, 0.1, -200);
  const e = entra(tramo(t, desde, desde + 0.7));
  const yaw = (1 - e) * 1.3, esc = mez(0.7, 0.95, e) * (1 + 0.04 * suave(tramo(t, Tsw, FIN)));
  consola(g, 540, 1180, esc, 0, { yaw, pantalla: (g, w, h) => juego(g, w, h, t) });
  rotulo(g, "ROUND 1", 540, 760, 86, ROJO, entra(tramo(t, desde + 0.1, desde + 0.35)));
}
