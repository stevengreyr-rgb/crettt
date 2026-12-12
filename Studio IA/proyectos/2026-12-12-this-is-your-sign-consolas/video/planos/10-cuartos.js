// «from any room in the house.»
// Corte en «from»: el Portal en el centro, nítido; detrás, desenfocado, un cuarto (cama, lámpara). En «room» la
// cámara barre de golpe a la sala (sofá, tele) y en «house» a la cocina: barridos rápidos con estela. El Portal sigue
// en su sitio, encendido.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { portal, juegoPS, cuartos } from "../mundo.js";

const f = v.frase(6);
export const desde = f.t("from"), entrada = "corte";
const { suave, tramo, entra, mez } = k;
const Troom = f.t("room"), Thouse = f.t("house"), FIN = v.frase(7).inicio;
export const golpes = [Troom, Thouse];

export function dibuja(g, t) {
  const C = cuartos();
  // posición continua de la cámara entre los tres cuartos (0, 1, 2), con barridos de 0,16 s
  const b1 = entra(tramo(t, Troom - 0.08, Troom + 0.1)), b2 = entra(tramo(t, Thouse - 0.08, Thouse + 0.1));
  const pos = b1 + b2;
  const vel = Math.max(Math.sin(Math.PI * tramo(t, Troom - 0.08, Troom + 0.1)), Math.sin(Math.PI * tramo(t, Thouse - 0.08, Thouse + 0.1)));
  const dibFondo = (dx) => { for (let i = 0; i < 3; i++) { const x = (i - pos) * 1080 + dx; if (x > -1080 && x < 1080) g.drawImage(C[i], x, 0); } };
  dibFondo(0);
  if (vel > 0.05) { for (const d of [-90, -45, 45, 90]) { g.save(); g.globalAlpha *= 0.25 * vel; dibFondo(d * vel); g.restore(); } }
  // un velo suave arriba, para que se lean los subtítulos
  const ve = g.createLinearGradient(0, 0, 0, 700); ve.addColorStop(0, "rgba(30,30,34,0.55)"); ve.addColorStop(0.7, "rgba(30,30,34,0.25)"); ve.addColorStop(1, "rgba(30,30,34,0)");
  g.fillStyle = ve; g.fillRect(0, 0, 1080, 700);
  // el Portal, flotando un poco
  const w = 880, cy = 1180 + 12 * Math.sin((t - desde) * 2.2);
  const sg = g.createRadialGradient(540, 1520, 0, 540, 1520, 420); sg.addColorStop(0, "rgba(0,0,0,0.25)"); sg.addColorStop(1, "rgba(0,0,0,0)");
  g.save(); g.translate(540, 1520); g.scale(1, 0.12); g.translate(-540, -1520); g.fillStyle = sg; g.fillRect(100, 1100, 880, 840); g.restore();
  portal(g, 540, cy, w, { giro: -0.04 * vel, pantalla: (g, ww, hh) => juegoPS(g, ww, hh, t) });
  sombraSubtitulos(g, t);
}
