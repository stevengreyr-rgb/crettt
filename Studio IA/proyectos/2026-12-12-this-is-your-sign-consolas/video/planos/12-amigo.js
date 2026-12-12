// «Send this to that friend who keeps saying they'll buy one... and never does.»
// Corte en «Send»: un celular entra girando en 3D y se planta; dentro, un chat. Sale nuestro mensaje con el video de
// la Switch 2 («Switch 2 is 25% off!!»). «friend»: se ilumina su nombre arriba. «keeps saying they'll buy one»: llegan
// sus respuestas una tras otra. «and never does»: «3 months later…» y su último mensaje, «still thinking about it…».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { telefono, SW, SH } from "#piezas/celular.js";
import { consola, juego, estudio, sombraB } from "../mundo.js";

const f = v.frase(8);
export const desde = f.t("send"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tfr = f.t("friend"), Tkeeps = f.t("keeps"), Tsay = f.t("saying"), Tbuy = f.t("buy"), Tand = f.t("and"), Tnever = f.t("never"), FIN = v.frase(9).inicio;
export const golpes = [desde + 0.3, Tkeeps, Tsay, Tbuy, Tnever];

const MSGS = [
  { t: Tkeeps, txt: "omg I NEED it" },
  { t: Tsay, txt: "next payday for sure" },
  { t: Tbuy, txt: "ok ok I'll buy one" },
];

function burbuja(g, x, y, txt, mia, al, w = null) {
  g.save(); g.globalAlpha *= al;
  g.font = "600 34px Figtree"; const tw = w ?? g.measureText(txt).width + 56, h = 76;
  const bx = mia ? x - tw : x;
  g.fillStyle = mia ? "#2f7cf6" : "#e9e9ec"; k.redondo(g, bx, y, tw, h, 34); g.fill();
  g.fillStyle = mia ? "#fff" : "#1d1f24"; g.textBaseline = "middle"; g.textAlign = "left"; g.fillText(txt, bx + 28, y + h / 2 + 2);
  g.restore();
  return h;
}

function chat(g, t) {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, SW, SH);
  // la cabecera
  g.fillStyle = "#f6f6f8"; g.fillRect(0, 0, SW, 190); g.fillStyle = "#e2e2e6"; g.fillRect(0, 190, SW, 2);
  g.fillStyle = "#c46a3a"; g.beginPath(); g.arc(110, 125, 42, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#fff"; g.font = "800 40px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("J", 110, 128);
  const brilla = suave(tramo(t, Tfr - 0.05, Tfr + 0.2));
  if (brilla > 0) { g.fillStyle = `rgba(255,216,74,${0.55 * brilla})`; k.redondo(g, 168, 92, 170 + 30 * brilla, 64, 18); g.fill(); }
  g.fillStyle = "#1d1f24"; g.font = "800 40px Figtree"; g.textAlign = "left"; g.fillText("Jake", 182, 116);
  g.fillStyle = "#8a8f98"; g.font = "600 26px Figtree"; g.fillText("online", 182, 156);
  // nuestro mensaje: el video de la Switch 2
  const s = entra(tramo(t, desde + 0.15, desde + 0.45));
  let y = 230;
  if (s > 0) {
    g.save(); g.translate(0, (1 - s) * 200); g.globalAlpha *= s;
    const bw = 420, bh = 300, bx = SW - 30 - bw;
    g.fillStyle = "#2f7cf6"; k.redondo(g, bx, y, bw, bh + 80, 34); g.fill();
    g.save(); k.redondo(g, bx + 12, y + 12, bw - 24, bh - 12, 24); g.clip(); g.fillStyle = "#e9eaee"; g.fillRect(bx, y, bw, bh);
    consola(g, bx + bw / 2, y + 150, 0.36, 0, { pantalla: (g, w, h) => juego(g, w, h, t) }); g.restore();
    g.fillStyle = "#fff"; g.font = "700 32px Figtree"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("Switch 2 is 25% off!!", bx + 26, y + bh + 40);
    g.restore();
  }
  y += 410;
  for (const m of MSGS) { const a = entra(tramo(t, m.t - 0.05, m.t + 0.15)); if (a > 0) { g.save(); g.translate(-(1 - a) * 80, 0); burbuja(g, 30, y, m.txt, false, a); g.restore(); } y += 96; }
  // «3 months later…» y su último mensaje
  const l = entra(tramo(t, Tand - 0.05, Tand + 0.2));
  if (l > 0) { g.save(); g.globalAlpha *= l; g.fillStyle = "#8a8f98"; g.font = "700 28px Figtree"; g.textAlign = "center"; g.fillText("— 3 months later… —", SW / 2, y + 30); g.restore(); }
  const n = entra(tramo(t, Tnever - 0.05, Tnever + 0.15));
  if (n > 0) { g.save(); g.translate(-(1 - n) * 80, 0); burbuja(g, 30, y + 80, "still thinking about it…", false, n); g.restore(); }
}

export function dibuja(g, t) {
  estudio(g, t, 1);
  const e = 0.45 + 0.55 * entra(tramo(t, desde, desde + 0.4));
  const giro = mez(0.5, -0.04, e) + 0.015 * Math.sin((t - desde) * 1.5), esc = mez(0.5, 0.95, e);
  const sx = Math.max(0.05, Math.abs(Math.cos((1 - e) * 1.2)));
  sombraB(g, 540, 1800, 560 * esc);
  g.save(); g.translate(540, 1080); g.scale(sx, 1); g.translate(-540, -1080);
  const vib = 6 * pulso(t, Tnever + 0.05, 0.08) * Math.sin(t * 90);
  telefono(g, 540 + vib, 1080, esc, giro, (gg) => chat(gg, t));
  g.restore();
  sombraSubtitulos(g, t);
}
