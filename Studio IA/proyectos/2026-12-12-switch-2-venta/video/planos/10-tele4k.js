// «And on the TV... boom! Up to 4K.»
// La sala otra vez: la consola ya en su base; la tele, borrosa y pixelada; en «boom» estalla en color con un fogonazo
// y se vuelve nítida; «4K» aparece enorme sobre la tele.
import * as k from "#kit";
import { v } from "#voz";
import { consola, juegoPixelado, sala, base } from "../mundo.js";

const f = v.frase(9);
export const desde = f.t("and"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tb = f.t("boom"), T4 = f.t("4k");
export const momentos = { boom: Tb + 0.03, cuatro: T4 };

export function dibuja(g, t) {
  const nit = suave(tramo(t, Tb, Tb + 0.35));
  const acerca = suave(tramo(t, desde, v.frase(10).inicio));
  g.save(); const z = mez(1, 1.12, acerca); g.translate(540, 740); g.scale(z, z); g.translate(-540, -740);
  const { mueble } = sala(g, t, mez(0.45, 1.3, nit), (g, w, h) => { juegoPixelado(g, w, h, t, nit); if (nit > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,255,255,${0.6 * pulso(t, Tb + 0.05, 0.1)})`; g.fillRect(0, 0, w, h); g.restore(); } }, { x: 540, y: 740, w: 900 });
  const top = mueble - 300 * 0.62;
  consola(g, 540, top + 34, 0.38, 0, { neon: 0.6, pantalla: (g, w, h) => { g.fillStyle = "#06070a"; g.fillRect(0, 0, w, h); } });
  base(g, 540, mueble, 300);
  g.restore();
  if (t > Tb) k.fogonazo(g, 540, 740, (t - Tb) * 1.2, 1600, "255,200,255");
  const q = entra(tramo(t, T4 - 0.1, T4 + 0.25));
  if (q > 0) { g.save(); g.translate(540, 740); g.scale(mez(2, 1, q), mez(2, 1, q)); g.globalAlpha *= q; g.font = "800 300px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "rgba(0,0,0,0.75)"; g.shadowBlur = 50; g.shadowOffsetY = 16; const gr = g.createLinearGradient(0, -150, 0, 150); gr.addColorStop(0, "#fff"); gr.addColorStop(1, "#b9bcc3"); g.fillStyle = gr; g.fillText("4K", 0, 0); g.restore(); }
}
