// «And the six bucks? Celebration gum.»
// Corte. El marcador «$6.01» en verde baja al centro; en «bucks» se convierte en un paquete de chicles rosa que cae y
// rebota. En «gum» un globo de chicle rosa crece y revienta con confeti.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { plato, marcador, confeti } from "../mundo.js";

const f = v.frase(10);
export const desde = f.t("and"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tbucks = f.t("bucks"), Tcel = f.t("celebration"), Tgum = f.t("gum");
export const golpes = [Tbucks + 0.3, Tgum + 0.25];

function paquete(g, x, y, z, giro) {
  g.save(); g.translate(x, y); g.rotate(giro); g.scale(z, z);
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 30; g.shadowOffsetY = 14;
  const gr = g.createLinearGradient(0, -120, 0, 120); gr.addColorStop(0, "#ff8fc4"); gr.addColorStop(1, "#e2468e");
  g.fillStyle = gr; k.redondo(g, -230, -110, 460, 220, 30); g.fill(); g.shadowColor = "transparent";
  g.fillStyle = "#fff"; k.redondo(g, -200, -40, 400, 80, 40); g.fill();
  g.fillStyle = "#e2468e"; g.font = "900 64px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("BUBBLE GUM", 0, 4);
  g.restore();
}

export function dibuja(g, t) {
  plato(g, t, 0.9, 540, 1000, "255,120,190");
  const cambia = suave(tramo(t, Tbucks, Tbucks + 0.35));
  if (cambia < 1) { g.save(); g.globalAlpha *= 1 - cambia; marcador(g, 540, mez(800, 1000, entra(tramo(t, desde, desde + 0.4))), 1.2 * (1 - cambia * 0.5), 6.01, "#1fb85a", "LEFT"); g.restore(); }
  const cae = tramo(t, Tbucks + 0.1, Tbucks + 0.7);
  if (cae > 0) { const reb = Math.abs(Math.sin(cae * Math.PI * 2.5)) * (1 - cae) * 200; paquete(g, 540, 1200 - reb, 1.15, 0.06 * Math.sin(t * 3)); }
  // el globo
  const gl = tramo(t, Tcel, Tgum + 0.25), rev = t > Tgum + 0.25;
  if (gl > 0 && !rev) {
    const r = mez(20, 330, gl * gl);
    const gr = g.createRadialGradient(540 - r * 0.3, 820 - r * 0.3, r * 0.1, 540, 820, r); gr.addColorStop(0, "#ffd1e6"); gr.addColorStop(1, "#ff6fb0");
    g.fillStyle = gr; g.beginPath(); g.arc(540, 820, r, 0, 7); g.fill();
    g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.ellipse(540 - r * 0.4, 820 - r * 0.45, r * 0.18, r * 0.1, -0.6, 0, 7); g.fill();
  }
  confeti(g, 540, 820, tramo(t, Tgum + 0.25, Tgum + 1.6), 90, 6);
  if (rev) { const p = tramo(t, Tgum + 0.25, Tgum + 0.6); if (p < 1) { g.save(); g.strokeStyle = `rgba(255,111,176,${1 - p})`; g.lineWidth = 20 * (1 - p); g.beginPath(); g.arc(540, 820, 330 + p * 300, 0, Math.PI * 1.98); g.stroke(); g.restore(); } }
  sombraSubtitulos(g, t);
}
