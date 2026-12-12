// Frases 6-8, en un estudio negro. «And right now, it's twenty-five percent off. But there's a catch. Only twenty-one
// left.» La Switch 2 de la tienda, solo en silueta a contraluz dorado (nunca se ve entera). En «twenty-five» cae el sello
// «25% OFF»; en «off» llega la etiqueta con el precio ($499.99 tachado, $374.99). En «catch» todo vira a rojo y tiembla;
// el sello se va y un contador baja de 99 a 21, que se clava en «left».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { negro, silueta, sello, etiqueta, texto3d } from "../mundo.js";

const f6 = v.frase(6), f7 = v.frase(7), f8 = v.frase(8);
export const desde = f6.t("and");
export const entrada = "corte";
const { suave, tramo, entra, sale, mez, pulso } = k;
const T25 = f6.t("twentyfive"), Toff = f6.t("off"), Tcatch = f7.t("catch"), T21 = f8.t("twentyone"), Tleft = f8.t("left");
export const golpes = [T25 + 0.15, Toff + 0.1, Tcatch, Tleft];

export function dibuja(g, t) {
  const rojo = suave(tramo(t, Tcatch - 0.1, Tcatch + 0.15));
  const sac = 18 * (pulso(t, T25 + 0.17, 0.07) + pulso(t, Tcatch + 0.03, 0.1)) * Math.sin(t * 90);
  g.save(); g.translate(sac, sac * 0.4);
  negro(g, t, 1, rojo);
  // la silueta: se acerca despacio todo el rato
  const z = mez(0.92, 1.08, tramo(t, desde, Tleft + 0.5));
  const col = k.mezRgb("255,196,92", "255,59,48", rojo);
  silueta(g, 540, 1040, 880 * z, 1 + 0.4 * pulso(t, Tcatch, 0.3), 0, col);
  // el sello «25% OFF»: cae desde grande en «twenty-five» y se va en «catch»
  const sE = entra(tramo(t, T25, T25 + 0.17)), sF = sale(tramo(t, Tcatch - 0.05, Tcatch + 0.25));
  if (sE > 0 && sF < 1) sello(g, "25% OFF", 540, mez(720, 600, sF), mez(2.6, 1.05, sE) * (1 + 0.03 * Math.sin(t * 5)), -0.1, "255,59,48", sE * (1 - sF));
  // la etiqueta del precio, abajo: $499.99 tachado y $374.99
  const pE = entra(tramo(t, Toff - 0.05, Toff + 0.25));
  if (pE > 0) {
    const y = mez(1700, 1440, pE);
    g.save(); g.globalAlpha *= pE;
    g.font = "800 64px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "rgba(255,255,255,0.75)";
    g.fillText("$499.99", 540, y - 190);
    const tw = g.measureText("$499.99").width, cruza = tramo(t, Toff + 0.15, Toff + 0.4);
    g.strokeStyle = "#ff3b30"; g.lineWidth = 9; g.beginPath(); g.moveTo(540 - tw / 2 - 10, y - 185); g.lineTo(540 - tw / 2 - 10 + (tw + 20) * cruza, y - 195); g.stroke();
    etiqueta(g, 540, y, 0.82 * (1 + 0.05 * pulso(t, Toff + 0.3, 0.12)), "$374.99", -0.05);
    g.restore();
  }
  // el contador: corre de 99 a 21 entre «catch» y «left»
  const cE = entra(tramo(t, Tcatch + 0.1, Tcatch + 0.35));
  if (cE > 0) {
    const u = sale(tramo(t, Tcatch + 0.2, Tleft)), n = Math.round(mez(99, 21, 1 - Math.pow(1 - u, 2)));
    const zz = mez(0.6, 1, cE) * (1 + 0.12 * pulso(t, Tleft + 0.05, 0.1));
    g.save(); g.globalAlpha *= cE;
    texto3d(g, String(n), 540, 650, 230 * zz, { cara: ["#ffffff", "#ffc9c4"], canto: "#8e0f16" });
    texto3d(g, "LEFT", 540, 790, 90 * zz, { cara: ["#ff6a5f", "#ff3b30"], canto: "#5a0a0e" });
    g.restore();
  }
  g.restore();
  sombraSubtitulos(g, t);
}
