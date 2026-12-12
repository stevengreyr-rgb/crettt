// «There are only a few left... so if I were you, I'd check it out fast.»
// Corte en «There»: una baliza roja de aviso gira arriba; debajo, dos barras de existencias (roja, Switch 2; azul,
// Portal) que bajan hasta casi vacías en «few left». En «check it out fast» el botón «CHECK IT OUT» se aprieta en
// «fast», con onda; reposa hasta el final.
import * as k from "#kit";
import { v } from "#voz";
const { suave, tramo, entra, sale, mez, pulso } = k;
import { arena, consola, portal, juego, juegoPS, boton, rotulo, ROJO, AZUL } from "../mundo.js";

const f = v.frase(6);
export const desde = f.t("there"), entrada = "corte";
const Tfew = f.t("few"), Tleft = f.t("left"), Tcheck = f.t("check"), Tfast = f.t("fast");
export const golpes = [Tleft, Tfast];

export function dibuja(g, t) {
  const bal = 0.5 + 0.5 * Math.sin((t - desde) * 9);
  arena(g, t, 0.6 + 0.4 * bal, 0.6, 0);
  // la baliza
  g.save(); g.globalCompositeOperation = "lighter"; const ang = (t - desde) * 9;
  for (const s of [-1, 1]) { const a = ang + (s > 0 ? 0 : Math.PI); const gr = g.createRadialGradient(540, 620, 0, 540, 620, 700); gr.addColorStop(0, "rgba(255,40,40,0.28)"); gr.addColorStop(1, "rgba(255,40,40,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(540, 620); g.arc(540, 620, 700, a - 0.3, a + 0.3); g.closePath(); g.fill(); }
  g.restore();
  g.fillStyle = "#2a0d0d"; k.redondo(g, 480, 640, 120, 30, 8); g.fill();
  const bg = g.createRadialGradient(540, 600, 5, 540, 610, 70); bg.addColorStop(0, "#ffd0c8"); bg.addColorStop(0.4, "#ff3b30"); bg.addColorStop(1, "#7a0d08");
  g.fillStyle = bg; g.beginPath(); g.ellipse(540, 610, 56, 46, 0, Math.PI, 0); g.lineTo(596, 640); g.lineTo(484, 640); g.closePath(); g.fill();
  rotulo(g, "LOW STOCK", 540, 760, 70, ROJO, entra(tramo(t, desde + 0.05, desde + 0.3)));
  // las dos consolas y sus barras
  const baja = suave(tramo(t, Tfew - 0.3, Tleft + 0.15));
  const items = [[300, ROJO, (gg) => consola(gg, 300, 1130, 0.42, 0, { pantalla: (g, w, h) => juego(g, w, h, t) })], [790, AZUL, (gg) => portal(gg, 790, 1130, 440, { pantalla: (g, w, h) => juegoPS(g, w, h, t) })]];
  for (const [x, col, dib] of items) {
    dib(g);
    const nivel = mez(0.9, 0.12, baja), W = 340, Hh = 46, bx = x - W / 2, by = 1290;
    g.fillStyle = "rgba(255,255,255,0.12)"; k.redondo(g, bx, by, W, Hh, 23); g.fill();
    g.save(); g.shadowColor = `rgba(${col},0.9)`; g.shadowBlur = 20; g.fillStyle = `rgb(${col})`; k.redondo(g, bx, by, Math.max(Hh, W * nivel), Hh, 23); g.fill(); g.restore();
  }
  const b = entra(tramo(t, Tcheck - 0.25, Tcheck + 0.05));
  if (b > 0) {
    boton(g, 540, 1620, b * (1 + 0.06 * pulso(t, Tfast + 0.3, 0.15)), "CHECK IT OUT", pulso(t, Tfast + 0.03, 0.07));
    const o = tramo(t, Tfast + 0.03, Tfast + 0.6);
    if (o > 0 && o < 1) { g.save(); g.strokeStyle = `rgba(255,59,48,${0.7 * (1 - o)})`; g.lineWidth = 10 * (1 - o) + 2; g.beginPath(); g.arc(560, 1630, 40 + o * 300, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  }
}
