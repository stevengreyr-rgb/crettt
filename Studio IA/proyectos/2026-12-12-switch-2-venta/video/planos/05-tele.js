// «On the TV...»
// La sala: la consola baja y entra en su base de un golpe en «TV»; la tele se enciende con el juego, con luz en la pared.
import * as k from "#kit";
import { v } from "#voz";
import { consola, juego, sala, base } from "../mundo.js";

export const desde = v.frase(5).fin + 0.12, entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Ttv = v.frase(6).t("tv");
export const momentos = { encaja: Ttv + 0.02, enciende: Ttv + 0.12 };

export function dibuja(g, t) {
  const enc = entra(tramo(t, Ttv + 0.1, Ttv + 0.4));
  const { mueble } = sala(g, t, enc, (g, w, h) => juego(g, w, h, t), { x: 540, y: 740, w: 900 });
  const u = tramo(t, desde, Ttv + 0.02);
  const yb = mueble, top = yb - 300 * 0.62;
  const cy = mez(top - 420, top + 34, u * u);
  g.save(); g.beginPath(); g.rect(0, 0, 1080, yb - 30); g.clip();
  consola(g, 540, cy, 0.38, 0, { neon: 0.6, pantalla: (g, w, h) => { g.fillStyle = "#06070a"; g.fillRect(0, 0, w, h); } });
  g.restore();
  base(g, 540, yb, 300);
  if (t > Ttv) k.brillo(g, 540, top, 300, "blanca", 0.5 * pulso(t, Ttv + 0.05, 0.12));
}
