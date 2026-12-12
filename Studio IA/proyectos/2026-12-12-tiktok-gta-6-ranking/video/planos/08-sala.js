// «...in the living room. Amazing... until someone wants the TV.»
// Corte a la sala de noche: la tele grande con el juego, la cámara se acerca despacio («Amazing», con brillo). En
// «until» un mando a distancia entra por la derecha; en «TV» la tele cambia de canal (estática) a una telenovela rosa
// y sale «HEY!».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { sala, juegoPS, destello, corazon, texto3d, playa } from "../mundo.js";

const f = v.frase(6);
export const desde = f.t("in"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tam = f.t("amazing"), Tun = f.t("until"), Twants = f.t("wants"), Ttv = f.t("tv");
export const golpes = [Tam, Twants, Ttv + 0.05];

function novela(g, w, h, t) {
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#ffb3c7"); gr.addColorStop(1, "#d96a9b"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  corazon(g, w / 2, h / 2 + Math.sin(t * 3) * 8, h * 0.6, "rgba(255,255,255,0.75)", true);
}
function estatica(g, w, h, t) {
  const r = k.azar(Math.floor(t * 60));
  for (let i = 0; i < 400; i++) { const c = Math.floor(r() * 255); g.fillStyle = `rgb(${c},${c},${c})`; g.fillRect(r() * w, r() * h, w / 30, h / 40); }
}

export function dibuja(g, t) {
  const z = 1 + 0.08 * suave(tramo(t, desde, Tun));
  g.save(); g.translate(540, 820); g.scale(z, z); g.translate(-540, -820);
  const canal = (gg, w, h) => { if (t < Ttv - 0.05) playa(gg, w, h, t); else if (t < Ttv + 0.2) estatica(gg, w, h, t); else novela(gg, w, h, t); };
  sala(g, t, 1, canal, { x: 540, y: 820, w: 960 });
  g.restore();
  destello(g, 800, 620, 0.5 * pulso(t, Tam + 0.2, 0.25));
  // el mando
  const m = entra(tramo(t, Tun - 0.1, Twants + 0.1));
  if (m > 0) {
    g.save(); g.translate(mez(1350, 820, m), mez(1700, 1330, m)); g.rotate(-0.6);
    g.fillStyle = "#1a1a1f"; k.redondo(g, -55, -190, 110, 380, 40); g.fill();
    g.fillStyle = "#e33"; g.beginPath(); g.arc(0, -140, 18, 0, 7); g.fill();
    g.fillStyle = "#555"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(-25 + (i % 3) * 25, -60 + Math.floor(i / 3) * 40, 9, 0, 7); g.fill(); }
    if (t > Ttv - 0.1) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 0, -190, 120, "blanca", pulso(t, Ttv - 0.05, 0.08)); g.restore(); }
    g.restore();
  }
  const en = entra(tramo(t, Ttv + 0.15, Ttv + 0.4));
  if (en > 0) texto3d(g, "HEY!", 330, 1360, 150 * en, { cara: ["#ffffff", "#ffc2c2"], canto: "#8a1010", giro: -0.12 });
  sombraSubtitulos(g, t);
}
