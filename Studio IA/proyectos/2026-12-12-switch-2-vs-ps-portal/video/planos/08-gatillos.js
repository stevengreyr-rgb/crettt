// «...and triggers that push back on every shot.»
// Corte en «and»: el Portal visto desde arriba, los gatillos al frente bajo la luz azul. En «push» y en «shot» los
// gatillos se hunden: la foto da un golpe hacia abajo, ondas azules salen de cada gatillo y un fogonazo de disparo.
import * as k from "#kit";
import { v } from "#voz";
const { suave, tramo, entra, sale, mez, pulso } = k;
import { arena, GATILLOS, destello, AZUL } from "../mundo.js";

const f = v.frase(4);
export const desde = f.t("and"), entrada = "corte";
const Tpush = f.t("push"), Tshot = f.t("shot"), FIN = v.frase(5).inicio;
export const golpes = [Tpush, Tshot];
const GW = 3200, GH = 996;

export function dibuja(g, t) {
  arena(g, t, 0.2, 1, 120);
  const p = suave(tramo(t, desde, FIN - 0.15));
  const golpe = pulso(t, Tpush + 0.02, 0.07) + pulso(t, Tshot + 0.02, 0.07);
  const w = mez(1050, 1150, p), h = w * GH / GW, x = 540 - w / 2, y = 1100 - h / 2 + 18 * golpe;
  g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 50; g.shadowOffsetY = 30; g.drawImage(GATILLOS, x, y, w, h); g.restore();
  for (const T of [Tpush, Tshot]) {
    const o = tramo(t, T, T + 0.6);
    if (o <= 0 || o >= 1) continue;
    for (const gx of [x + w * 0.13, x + w * 0.87]) {
      g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(${AZUL},${0.9 * (1 - o)})`; g.lineWidth = 14 * (1 - o) + 2;
      g.beginPath(); g.ellipse(gx, y + h * 0.3, 60 + o * 260, 30 + o * 130, 0, 0, Math.PI * 1.98); g.stroke(); g.restore();
    }
    destello(g, 540, y + h * 0.3, 0.8 * Math.exp(-(t - T) * 6), "170,205,255");
  }
}
