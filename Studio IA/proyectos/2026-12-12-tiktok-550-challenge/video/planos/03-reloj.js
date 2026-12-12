// «Clock's running. First stop: the Switch 2.»
// Corte. Un cronómetro gigante se pone en marcha en «running» (la aguja da vueltas) y se encoge hacia su sitio arriba a
// la derecha. En «First stop» una flecha amarilla corre hacia la derecha y en «Switch» la caja de la Switch 2 entra
// derrapando desde la derecha y se para.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { plato, hud, consola, juego, texto3d, pelea } from "../mundo.js";

const f = v.frase(3);
export const desde = f.t("clocks"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Trun = f.t("running"), Tfirst = f.t("first"), Tsw = f.t("switch");
export const golpes = [Trun, Tfirst, Tsw + 0.25];

export function dibuja(g, t) {
  plato(g, t, 0.9);
  hud(g, t, 1);
  // el cronómetro gigante
  const enc = suave(tramo(t, Trun + 0.4, Tfirst));
  if (enc < 1) {
    const x = mez(540, 840, enc), y = mez(1080, 610, enc), r = mez(330, 40, enc);
    g.save(); g.globalAlpha *= 1 - enc;
    g.fillStyle = "#f4f4f6"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = "#ffd400"; g.lineWidth = r * 0.12; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 1.98); g.stroke();
    g.fillStyle = "#ffd400"; g.fillRect(x - r * 0.15, y - r * 1.25, r * 0.3, r * 0.2);
    const a = Math.max(0, t - Trun) * 8; g.strokeStyle = "#ff3b30"; g.lineWidth = r * 0.06; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8); g.stroke();
    g.fillStyle = "#111"; g.beginPath(); g.arc(x, y, r * 0.08, 0, 7); g.fill();
    g.restore();
  }
  // la flecha y la Switch
  const fl = entra(tramo(t, Tfirst - 0.1, Tfirst + 0.4));
  if (fl > 0) { g.save(); g.globalAlpha *= 1 - suave(tramo(t, Tsw, Tsw + 0.3)); texto3d(g, "FIRST STOP", mez(-300, 540, fl), 820, 100, { cara: ["#fff7c2", "#ffd400"], canto: "#7a5a00" }); g.restore(); }
  const s = entra(tramo(t, Tsw - 0.15, Tsw + 0.3));
  if (s > 0) consola(g, mez(1700, 540, s), 1120, 0.85, mez(0.25, -0.03, s) + 0.03 * pulso(t, Tsw + 0.3, 0.1), { yaw: mez(-0.8, 0, s), pantalla: (gg, w, h) => pelea(gg, w, h, t) });
  sombraSubtitulos(g, t);
}
