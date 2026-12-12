// «You can't turn on the TV. The light, the noise... someone's going to wake up.»
// Corte a la sala a oscuras, la tele apagada. En «TV» la tele se enciende de golpe: un fogonazo blanco llena la sala
// («light»); en «noise» salen ondas de sonido de la tele. En «someone's» la imagen se congela y se apaga: al fondo,
// la puerta del pasillo se abre una rendija de luz cálida en «wake».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { sala, juegoPS, espacio } from "../mundo.js";

const f = v.frase(2);
export const desde = f.t("you"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Ttv = f.t("tv"), Tlight = f.t("light"), Tnoise = f.t("noise"), Tsome = f.t("someones"), Twake = f.t("wake");
export const golpes = [Ttv + 0.1, Tnoise, Twake];

export function dibuja(g, t) {
  const on = t > Ttv + 0.05 && t < Tsome + 0.1 ? 1 : 0;
  sala(g, t, on, (gg, w, h) => espacio(gg, w, h, t), { x: 540, y: 850, w: 900 });
  // la puerta del pasillo, a la izquierda
  const ab = suave(tramo(t, Twake - 0.3, Twake + 0.4));
  g.fillStyle = "#0b0907"; g.fillRect(40, 760, 170, 450);
  if (ab > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,190,120,${0.7 * ab})`; g.fillRect(190 - 60 * ab, 760, 60 * ab, 450); k.brillo(g, 190, 1000, 400, "blanca", 0.2 * ab); g.restore(); }
  // el fogonazo de la luz
  const fl = pulso(t, Tlight + 0.1, 0.35) * on;
  if (fl > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(200,215,255,${0.45 * fl})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  // las ondas del ruido
  const nz = tramo(t, Tnoise - 0.1, Tsome);
  if (nz > 0 && nz < 1 && on) {
    g.save(); g.strokeStyle = "rgba(255,255,255,0.6)"; g.lineWidth = 8;
    for (let i = 0; i < 4; i++) { const u = (nz * 3 + i / 4) % 1; g.globalAlpha = 1 - u; g.beginPath(); g.arc(540, 850, 300 + u * 500, -0.5, 0.5); g.stroke(); g.beginPath(); g.arc(540, 850, 300 + u * 500, Math.PI - 0.5, Math.PI + 0.5); g.stroke(); }
    g.restore();
  }
  // el «!» en la puerta
  const ex = entra(tramo(t, Twake, Twake + 0.2));
  if (ex > 0) { g.fillStyle = "#ffcf8a"; g.font = `900 ${150 * ex}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("!", 125, 680); }
  sombraSubtitulos(g, t);
}
