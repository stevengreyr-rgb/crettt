// «Disagree? Drop your ranking in the comments.»
// Corte a la tabla entera (con el Portal en S). En «Disagree?» la tabla da una sacudida y salen signos «?»; en
// «comments» suben burbujas de comentario vacías desde abajo, con una flecha hacia abajo.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { atardecer, tablaCompleta, flechaAbajo } from "../mundo.js";

const f = v.frase(10);
export const desde = f.t("disagree"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tdrop = f.t("drop"), Tcom = f.t("comments");
export const golpes = [desde + 0.1, Tcom];

export function dibuja(g, t) {
  atardecer(g, t, 0.75);
  const sac = 16 * pulso(t, desde + 0.15, 0.12) * Math.sin(t * 70);
  g.save(); g.translate(sac, 0); tablaCompleta(g, t, {}); g.restore();
  for (let i = 0; i < 4; i++) {
    const u = tramo(t, desde + 0.1 + i * 0.1, desde + 0.8 + i * 0.1);
    if (u <= 0 || u >= 1) continue;
    g.save(); g.globalAlpha *= 1 - u; g.fillStyle = "#fff"; g.font = "900 120px Figtree"; g.textAlign = "center"; g.fillText("?", [220, 860, 380, 700][i], 1000 - u * 300); g.restore();
  }
  for (let i = 0; i < 6; i++) {
    const t0 = Tdrop + i * 0.18, u = tramo(t, t0, t0 + 1.4);
    if (u <= 0) continue;
    const x = [270, 760, 420, 650, 240, 820][i], y = mez(1500, 700, entra(u)) + i * 40;
    g.save(); g.globalAlpha *= Math.min(1, u * 4) * (u > 0.85 ? (1 - u) / 0.15 : 1);
    g.fillStyle = "#fff"; k.redondo(g, x - 150, y - 50, 300, 100, 40); g.fill();
    g.beginPath(); g.moveTo(x - 80, y + 45); g.lineTo(x - 110, y + 90); g.lineTo(x - 40, y + 45); g.fill();
    g.fillStyle = "#c9c2d6"; k.redondo(g, x - 110, y - 22, 220, 16, 8); g.fill(); k.redondo(g, x - 110, y + 8, 140, 16, 8); g.fill();
    g.restore();
  }
  const fl = entra(tramo(t, Tcom - 0.1, Tcom + 0.2));
  if (fl > 0) flechaAbajo(g, 540, 1300 + 20 * Math.sin(t * 10), 150 * fl);
  sombraSubtitulos(g, t);
}
