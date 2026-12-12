// «and 4K on your TV.»
// Corte en «and»: una tele grande en la pared blanca del estudio, la consola en su base debajo. La imagen llega
// pixelada; en «4K» se vuelve nítida de golpe con un destello y el «4K» en 3D se clava delante. Reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { consola, juego, estudio, sombraB, base, texto3d, destello } from "../mundo.js";
import { juegoPixelado } from "../../../2026-12-12-switch-2-venta/video/mundo.js";

const f = v.frase(4);
export const desde = f.t("and"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T4k = f.t("4k"), Ttv = f.t("tv"), FIN = v.frase(5).inicio;
export const golpes = [T4k];

export function dibuja(g, t) {
  estudio(g, t, 1);
  const p = suave(tramo(t, desde, FIN - 0.2)), zz = mez(1, 1.06, p);
  g.save(); g.translate(540, 900); g.scale(zz, zz); g.translate(-540, -900);
  // la tele
  const TW = 980, TH = TW * 9 / 16, tx = 540 - TW / 2, ty = 640;
  g.save(); g.shadowColor = "rgba(20,22,28,0.35)"; g.shadowBlur = 60; g.shadowOffsetY = 30; g.fillStyle = "#0b0c0f"; k.redondo(g, tx - 14, ty - 14, TW + 28, TH + 28, 10); g.fill(); g.restore();
  const nit = suave(tramo(t, T4k - 0.04, T4k + 0.1));
  g.save(); g.beginPath(); g.rect(tx, ty, TW, TH); g.clip(); g.translate(tx, ty);
  juegoPixelado(g, TW, TH, t, nit);
  g.fillStyle = `rgba(255,255,255,${0.7 * pulso(t, T4k + 0.04, 0.08)})`; g.fillRect(0, 0, TW, TH);
  g.restore();
  const rf = g.createLinearGradient(tx, ty, tx + TW * 0.5, ty + TH); rf.addColorStop(0, "rgba(255,255,255,0.12)"); rf.addColorStop(0.4, "rgba(255,255,255,0)");
  g.fillStyle = rf; g.fillRect(tx, ty, TW, TH);
  // el mueble, la base y la consola dentro
  g.fillStyle = "#e9e9eb"; g.fillRect(140, 1420, 800, 30); g.fillStyle = "#d3d4d7"; g.fillRect(140, 1450, 800, 160);
  sombraB(g, 540, 1420, 520);
  consola(g, 540, 1300, 0.38, 0, { pantalla: (g, w, h) => { g.fillStyle = "#06070a"; g.fillRect(0, 0, w, h); } });
  base(g, 540, 1424, 380);
  g.restore();
  const n = entra(tramo(t, T4k - 0.06, T4k + 0.2));
  if (n > 0) {
    const z = mez(2.4, 1, n) * (1 + 0.05 * pulso(t, Ttv + 0.05, 0.12));
    g.save(); g.globalAlpha *= Math.min(1, n * 2);
    texto3d(g, "4K", 540, 900, 330 * z, { cara: ["#ffffff", "#c9ccd2"], canto: "#6f747d", prof: 28, yaw: 0.25 * Math.sin((t - T4k) * 2) * (1 - suave(tramo(t, FIN - 0.5, FIN - 0.2))) });
    g.restore();
  }
  sombraSubtitulos(g, t);
}
