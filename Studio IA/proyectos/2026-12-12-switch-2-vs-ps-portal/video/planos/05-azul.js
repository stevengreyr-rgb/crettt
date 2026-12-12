// «And on the PS Portal?»
// Corte en «And»: la esquina azul. El Portal entra girando bajo su foco azul; el rótulo «ROUND 2» cae arriba.
import * as k from "#kit";
import { v } from "#voz";
const { suave, tramo, entra, sale, mez, pulso } = k;
import { arena, portal, juegoPS, rotulo, AZUL } from "../mundo.js";

const f = v.frase(3);
export const desde = f.t("and"), entrada = "corte";
const Tpo = f.t("portal");
export const golpes = [desde + 0.15, Tpo];

export function dibuja(g, t) {
  arena(g, t, 0.1, 1, 200);
  const e = entra(tramo(t, desde, desde + 0.6));
  const sx = Math.max(0.05, Math.abs(Math.cos((1 - e) * 1.3))), w = mez(700, 980, e);
  g.save(); g.translate(540, 1180); g.scale(sx, 1); g.translate(-540, -1180);
  portal(g, 540, 1180, w, { pantalla: (g, ww, hh) => juegoPS(g, ww, hh, t) }); g.restore();
  rotulo(g, "ROUND 2", 540, 760, 86, AZUL, entra(tramo(t, desde + 0.1, desde + 0.35)));
}
