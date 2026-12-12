// «So don't overpay, don't wait, and don't play alone.»
// Corte al rojo. Tres reglas en 3D que se clavan una debajo de otra, cada una con su icono tachado: «DON'T OVERPAY»
// ($), «DON'T WAIT» (reloj), «DON'T PLAY ALONE» (una persona).
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { alerta, texto3d } from "../mundo.js";

const f = v.frase(11);
export const desde = f.t("so"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T = [f.t("overpay"), f.t("wait"), f.t("alone")];
export const golpes = T.map((x) => x + 0.05);
const TXT = ["DON'T OVERPAY", "DON'T WAIT", "DON'T PLAY ALONE"];

function icono(g, i, x, y, r) {
  g.save(); g.translate(x, y);
  g.fillStyle = "#fff"; g.strokeStyle = "#fff"; g.lineWidth = r * 0.12;
  if (i === 0) { g.font = `900 ${r * 1.3}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("$", 0, r * 0.05); }
  if (i === 1) { g.beginPath(); g.arc(0, 0, r * 0.7, 0, Math.PI * 1.98); g.stroke(); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r * 0.45); g.moveTo(0, 0); g.lineTo(r * 0.35, 0); g.stroke(); }
  if (i === 2) { g.beginPath(); g.arc(0, -r * 0.35, r * 0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(0, r * 0.45, r * 0.5, r * 0.4, 0, Math.PI, 0); g.fill(); }
  g.strokeStyle = "#ff3b30"; g.lineWidth = r * 0.16; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 1.98); g.stroke();
  g.beginPath(); g.moveTo(-r * 0.7, -r * 0.7); g.lineTo(r * 0.7, r * 0.7); g.stroke();
  g.restore();
}

export function dibuja(g, t) {
  alerta(g, t, 0.75);
  for (let i = 0; i < 3; i++) {
    const e = entra(tramo(t, T[i] - 0.25, T[i] + 0.1));
    if (e <= 0) continue;
    const y = 720 + i * 300, late = 1 + 0.06 * pulso(t, T[i] + 0.1, 0.1);
    g.save(); g.globalAlpha *= Math.min(1, e * 2);
    g.translate(540, y); g.scale(mez(2.5, 1, e) * late, mez(2.5, 1, e) * late); g.translate(-540, -y);
    icono(g, i, 170, y, 80);
    texto3d(g, TXT[i], 610, y, i === 2 ? 82 : 96, { cara: ["#ffffff", "#ffd3cf"], canto: "#6e0b0e" });
    g.restore();
  }
  sombraSubtitulos(g, t);
}
