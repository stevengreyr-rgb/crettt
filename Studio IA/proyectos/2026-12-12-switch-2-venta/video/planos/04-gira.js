// «So how do you play? However you want.»
// El vacío de neón con su suelo: la consola gira como una moneda lanzada (dos vueltas), con anillos de velocidad, y en
// «want» frena de golpe de frente, con un destello. Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { consola, fondoNeon, juego, suelo, bokeh, destello } from "../mundo.js";

const f = v.frase(5);
export const desde = f.t("so"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tw = f.t("want"), Tplay = f.t("play");
export const momentos = { para: Tw + 0.05, salta: desde + 0.1 };

export function dibuja(g, t) {
  fondoNeon(g, t, 1); suelo(g, 1380, t); bokeh(g, t, 0, -t * 20, 0);
  const u = tramo(t, desde, Tw + 0.05);
  const yaw = Math.PI * 4 * (1 - Math.pow(1 - u, 2.2));       // dos vueltas, frenando
  const salto = Math.sin(Math.PI * Math.min(1, u * 1.05)) * 160;
  const y = 1020 - salto, esc = 0.92;
  // anillos de velocidad
  const vel = 1 - u;
  if (vel > 0.05) { g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 3; i++) { const a = ((t * 3 + i / 3) % 1); g.strokeStyle = `rgba(${i % 2 ? "255,236,214" : "255,236,214"},${0.5 * vel * (1 - a)})`; g.lineWidth = 6; g.beginPath(); g.ellipse(540, y, 300 + a * 300, 60 + a * 60, 0, 0, Math.PI * 1.98); g.stroke(); } g.restore(); }
  const c = Math.cos(yaw);
  const yawVis = Math.atan2(Math.sin(yaw), Math.abs(c)) * 0.9;   // de espaldas, enseñamos su cara (sin espejo raro)
  const ancho = Math.max(0.06, Math.abs(c));
  g.save(); g.translate(540, y); g.scale(ancho / Math.max(0.06, Math.cos(yawVis)), 1); g.translate(-540, -y);
  consola(g, 540, y, esc, 0, { yaw: yawVis, suelo: 1380, pantalla: (g, w, h) => c > 0 ? juego(g, w, h, t) : (g.fillStyle = "#08090c", g.fillRect(0, 0, w, h)) });
  g.restore();
  destello(g, 540, y, 0.8 * pulso(t, Tw + 0.08, 0.15));
}
