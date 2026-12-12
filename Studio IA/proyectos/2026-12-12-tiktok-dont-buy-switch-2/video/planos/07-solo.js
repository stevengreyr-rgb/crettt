// «And mistake number three? Buying it just for you.»
// Corte. «MISTAKE #3» en 3D. Un cuarto oscuro, una sola silla y la Switch 2 encendida bajo un foco frío; en «you» la
// cámara se aleja y el cuarto se ve enorme y vacío (soledad).
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { consola, juego, tituloError, espacio } from "../mundo.js";

const f = v.frase(7);
export const desde = f.t("and"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T3 = f.t("three"), Tbuy = f.t("buying"), Tyou = f.t("you");
export const golpes = [T3, Tyou];

export function dibuja(g, t) {
  const lejos = suave(tramo(t, Tbuy, Tyou + 0.5));
  const z = mez(1, 0.5, lejos);
  g.fillStyle = "#07080b"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 1250); g.scale(z, z); g.translate(-540, -1250);
  // el suelo y el cono de luz fría
  const sg = g.createLinearGradient(0, 1250, 0, 2600); sg.addColorStop(0, "#15171c"); sg.addColorStop(1, "#050607"); g.fillStyle = sg; g.fillRect(-1200, 1250, 3480, 2000);
  g.save(); g.globalCompositeOperation = "lighter";
  const cg = g.createLinearGradient(0, -400, 0, 1300); cg.addColorStop(0, "rgba(150,180,255,0.18)"); cg.addColorStop(1, "rgba(150,180,255,0.04)");
  g.fillStyle = cg; g.beginPath(); g.moveTo(470, -800); g.lineTo(610, -800); g.lineTo(1000, 1300); g.lineTo(80, 1300); g.closePath(); g.fill();
  g.translate(540, 1300); g.scale(1, 0.15); const pg = g.createRadialGradient(0, 0, 0, 0, 0, 520); pg.addColorStop(0, "rgba(150,180,255,0.35)"); pg.addColorStop(1, "rgba(150,180,255,0)"); g.fillStyle = pg; g.beginPath(); g.arc(0, 0, 520, 0, 7); g.fill();
  g.restore();
  // la silla, de espaldas
  g.fillStyle = "#1c1e24"; k.redondo(g, 360, 1140, 360, 200, 30); g.fill(); k.redondo(g, 380, 1000, 320, 180, 40); g.fill();
  g.fillStyle = "#0e0f12"; g.fillRect(400, 1300, 24, 120); g.fillRect(656, 1300, 24, 120);
  consola(g, 540, 900, 0.6, 0, { yaw: 0.15 * Math.sin((t - desde) * 0.6), pantalla: (gg, w, h) => espacio(gg, w, h, t) });
  g.restore();
  tituloError(g, 3, entra(tramo(t, T3 - 0.2, T3 + 0.2)), 640 - 40 * lejos);
  sombraSubtitulos(g, t);
}
