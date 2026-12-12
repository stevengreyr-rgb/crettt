// Frase 1: «If you're thinking about buying a Switch 2... you'd better know this before you do.»
// Fotograma 0: la Switch 2 de verdad baja girando sobre un pedestal de neón en la arena de juego, con su pantalla
// encendida. En «better» la cámara se acerca; en «before» todo vira a rojo de golpe, sale un triángulo de aviso con
// volumen y el cartel «BEFORE YOU BUY».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { arena, pedestal, consola, juego, aura, cartel, velo, flash, estallido, ROJO, CIAN } from "../mundo.js";
export const desde = 0;
const { tramo, suave, entra, mez } = k;
const f = v.frase(1);
const Tbetter = f.t("better"), Tbefore = f.t("before"), Tfin = v.frase(2).t("one");
export const golpes = [Tbefore];

function aviso(g, x, y, s, u) {
  if (u <= 0) return;
  const z = entra(Math.min(1, u)) * s;
  g.save(); g.translate(x, y); g.scale(z, z);
  const tri = (dy, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, -120 + dy); g.lineTo(130, 105 + dy); g.lineTo(-130, 105 + dy); g.closePath(); g.fill(); };
  g.lineJoin = "round"; g.shadowColor = "rgb(255,40,50)"; g.shadowBlur = 50;
  tri(18, "#6a0008"); g.shadowBlur = 0;
  const gr = g.createLinearGradient(0, -120, 0, 105); gr.addColorStop(0, "#ffd84a"); gr.addColorStop(1, "#ff9a00");
  tri(0, gr);
  g.fillStyle = "#1a0a00"; k.redondo(g, -14, -50, 28, 100, 12); g.fill(); g.beginPath(); g.arc(0, 78, 15, 0, Math.PI * 2); g.fill();
  g.restore();
}

export function dibuja(g, t) {
  const rojo = suave(tramo(t, Tbefore - 0.05, Tbefore + 0.15));
  const cam = suave(tramo(t, 0, Tfin));
  arena(g, t, { peligro: rojo, dx: -40 * cam });
  const z = mez(1.0, 1.12, cam) + 0.04 * suave(tramo(t, Tbetter, Tbefore));
  g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000);
  pedestal(g, 540, 1240, 760, t, rojo > 0.5 ? ROJO : CIAN);
  aura(g, 540, 930, 620, rojo > 0.5 ? ROJO : CIAN, 0.8);
  const llega = entra(tramo(t, 0, 1.4));
  const yaw = mez(-1.25, 0, llega) + 0.08 * Math.sin(t * 1.3) * llega;
  const cy = mez(800, 990, llega) + 10 * Math.sin(t * 2);
  consola(g, 540, cy, 0.82, mez(-0.12, 0, llega), { yaw, pantalla: (gg, w, h) => juego(gg, w, h, t, 1) });
  g.restore();
  estallido(g, 540, 1360, tramo(t, Tbefore, Tbefore + 0.9), ROJO, 30, 5);
  aviso(g, 540, 640, 1, tramo(t, Tbefore, Tbefore + 0.35));
  cartel(g, "BEFORE YOU BUY", 540, 1400, 74, tramo(t, Tbefore + 0.1, Tbefore + 0.45), ROJO);
  flash(g, tramo(t, Tbefore, Tbefore + 0.35), "255,60,60", 0.55);
  velo(g, 0.5);
  sombraSubtitulos(g, t);
}
