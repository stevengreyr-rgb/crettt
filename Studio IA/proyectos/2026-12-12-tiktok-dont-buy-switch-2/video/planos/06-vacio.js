// «That's when the deals end... and the shelves are empty.»
// Corte. El estante de una tienda lleno de cajas de Switch 2. En «deals» cae el cartel «SALE» y en «end» se tacha;
// desde «and» las cajas desaparecen una tras otra (suben y se van) y en «empty» cae el sello «SOLD OUT».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estante, sello, etiqueta } from "../mundo.js";

const f = v.frase(6);
export const desde = f.t("thats"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tdeals = f.t("deals"), Tend = f.t("end"), Tand = f.t("and"), Tempty = f.t("empty");
export const golpes = [Tdeals, Tend, Tempty + 0.05];
const ORDEN = [4, 0, 7, 2, 5, 8, 1, 6, 3];

export function dibuja(g, t) {
  const z = 1 + 0.04 * (t - desde);
  g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000);
  estante(g, 1150, (i) => { const n = ORDEN.indexOf(i), t0 = mez(Tand, Tempty - 0.1, n / 9); return 1 - tramo(t, t0, t0 + 0.18); });
  g.restore();
  const vg = g.createLinearGradient(0, 250, 0, 560); vg.addColorStop(0, "rgba(10,12,16,0.55)"); vg.addColorStop(1, "rgba(10,12,16,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 560); g.fillStyle = "rgba(10,12,16,0.55)"; g.fillRect(0, 0, 1080, 250);
  const s = entra(tramo(t, Tdeals - 0.1, Tdeals + 0.2));
  if (s > 0) {
    etiqueta(g, 540, mez(0, 620, s), 0.8, "SALE", -0.08 + 0.03 * Math.sin(t * 4), "#ff3b30");
    const x = suave(tramo(t, Tend, Tend + 0.25));
    if (x > 0) { g.save(); g.strokeStyle = "#111"; g.lineWidth = 22; g.lineCap = "round"; g.beginPath(); g.moveTo(330, 700); g.lineTo(mez(330, 750, x), mez(700, 540, x)); g.stroke(); g.restore(); }
  }
  const so = entra(tramo(t, Tempty, Tempty + 0.12));
  if (so > 0) sello(g, "SOLD OUT", 540, 1150, mez(2.4, 1.05, so), -0.12, "225,30,25", so);
  sombraSubtitulos(g, t);
}
