// Frase 1: «If you're thinking about buying a Switch 2 or a PS Portal... know this before you do.»
// Fotograma 0: las dos consolas de verdad, cada una sobre su pedestal (magenta la Switch 2, azul el Portal), entran
// desde los lados como luchadores; «VS» con volumen en medio. En «before» todo vira a rojo, el aviso y «BEFORE YOU BUY».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { arena, pedestal, consola, juego, portal, juegoPS, aura, grande, cartel, velo, flash, estallido, rotulo, ROJO, MAG, CIAN } from "../mundo.js";
export const desde = 0;
const { tramo, suave, entra, mez } = k;
const f = v.frase(1);
const Tswitch = f.t("switch"), Tportal = f.t("portal"), Tbefore = f.t("before");
export const golpes = [0.5, Tbefore];
const AZ = "60,120,255";

export function dibuja(g, t) {
  const rojo = suave(tramo(t, Tbefore - 0.05, Tbefore + 0.15));
  arena(g, t, { peligro: rojo, col1: MAG, col2: AZ, dx: 20 * Math.sin(t * 0.6) });
  const ul = mez(0.55, 1, entra(tramo(t, 0, 0.5))), ur = mez(0.55, 1, entra(tramo(t, 0.1, 0.6)));
  const z = 1 + 0.06 * suave(tramo(t, 0, Tbefore + 0.5));
  g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000);
  // izquierda: la Switch 2
  g.save(); g.translate(-600 * (1 - ul), 0);
  pedestal(g, 290, 1250, 440, t, rojo > 0.5 ? ROJO : MAG);
  aura(g, 290, 1060, 360, MAG, 0.7 + 0.5 * tramo(t, Tswitch, Tswitch + 0.3) * (1 - tramo(t, Tswitch + 0.3, Tswitch + 1)));
  consola(g, 290, 1060 + 8 * Math.sin(t * 2), 0.54, -0.06, { yaw: 0.35, pantalla: (gg, w, h) => juego(gg, w, h, t, 1) });
  g.restore();
  // derecha: el Portal
  g.save(); g.translate(600 * (1 - ur), 0);
  pedestal(g, 790, 1250, 440, t, rojo > 0.5 ? ROJO : AZ);
  aura(g, 790, 1060, 360, AZ, 0.7 + 0.5 * tramo(t, Tportal, Tportal + 0.3) * (1 - tramo(t, Tportal + 0.3, Tportal + 1)));
  portal(g, 790, 1050 + 8 * Math.sin(t * 2 + 1), 450, { giro: 0.06, pantalla: (gg, w, h) => juegoPS(gg, w, h, t, 1) });
  g.restore();
  g.restore();
  const fuera = 1 - tramo(t, Tbefore, Tbefore + 0.2);
  g.save(); g.globalAlpha *= fuera;
  rotulo(g, "SWITCH 2", 290, 1420, 46, "255,60,200", tramo(t, Tswitch, Tswitch + 0.3));
  rotulo(g, "PS PORTAL", 790, 1420, 46, AZ, tramo(t, Tportal, Tportal + 0.3));
  g.restore();
  // VS
  const uv = tramo(t, 0.5, 0.8);
  grande(g, "VS", 540, 820, 200, uv * (1 - tramo(t, Tbefore, Tbefore + 0.2)), "dorado");
  estallido(g, 540, 820, tramo(t, 0.5, 1.3), "255,200,60", 24, 3, 360);
  // el aviso
  estallido(g, 540, 820, tramo(t, Tbefore, Tbefore + 0.9), ROJO, 30, 5);
  const ua = tramo(t, Tbefore, Tbefore + 0.3);
  if (ua > 0) { g.save(); g.translate(540, 800); const s = entra(Math.min(1, ua)); g.scale(s, s);
    g.shadowColor = "rgb(255,40,50)"; g.shadowBlur = 50; g.fillStyle = "#6a0008"; g.beginPath(); g.moveTo(0, -102); g.lineTo(130, 123); g.lineTo(-130, 123); g.closePath(); g.fill(); g.shadowBlur = 0;
    const gr = g.createLinearGradient(0, -120, 0, 105); gr.addColorStop(0, "#ffd84a"); gr.addColorStop(1, "#ff9a00"); g.fillStyle = gr; g.beginPath(); g.moveTo(0, -120); g.lineTo(130, 105); g.lineTo(-130, 105); g.closePath(); g.fill();
    g.fillStyle = "#1a0a00"; k.redondo(g, -14, -50, 28, 100, 12); g.fill(); g.beginPath(); g.arc(0, 78, 15, 0, Math.PI * 2); g.fill(); g.restore(); }
  cartel(g, "BEFORE YOU BUY", 540, 1420, 70, tramo(t, Tbefore + 0.1, Tbefore + 0.45), ROJO);
  flash(g, tramo(t, Tbefore, Tbefore + 0.35), "255,60,60", 0.55);
  flash(g, tramo(t, 0.5, 0.75), "255,220,150", 0.3);
  velo(g, 0.5);
  sombraSubtitulos(g, t);
}
