// «Nobody steals your TV. Nobody tells you to turn it off.»
// Corte a la sala: la tele la tiene otro (la telenovela); delante, en primer plano, tus manos con el Portal, que sigue
// con el juego. En «turn it off» la tele de la sala se apaga de golpe, el Portal sigue encendido y brilla.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { sala, portal, juegoPS, cara, AMIGOS, corazon, ciudad } from "../mundo.js";

const f = v.frase(9);
export const desde = f.t("nobody"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tn2 = f.t("nobody", 2), Toff = f.t("off");
export const golpes = [Toff];

function novela(g, w, h, t) { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#ffb3c7"); gr.addColorStop(1, "#d96a9b"); g.fillStyle = gr; g.fillRect(0, 0, w, h); corazon(g, w / 2, h / 2, h * 0.6, "rgba(255,255,255,0.75)", true); }

export function dibuja(g, t) {
  const apaga = t < Toff + 0.1 ? 1 : 0;
  sala(g, t, apaga, novela, { x: 540, y: 700, w: 820 });
  const a = AMIGOS[2]; cara(g, 300, 1250, 120, a.tono, a.piel, a.pelo, 0, 0.4);
  const e = entra(tramo(t, desde, desde + 0.4)), w = 1000 * mez(0.85, 1, e);
  const cy = mez(1900, 1420, e) + 8 * Math.sin(t * 2.5);
  g.save(); g.translate(540, cy); g.rotate(-0.04); g.translate(-540, -cy);
  portal(g, 540, cy, w, { pantalla: (gg, ww, hh) => ciudad(gg, ww, hh, t, { paleta: "lluvia" }) });
  g.restore();
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 540, cy, 700, "blanca", 0.15 + 0.35 * pulso(t, Toff + 0.25, 0.3)); g.restore();
  sombraSubtitulos(g, t);
}
