// «Storage? 256 gigs: eight times more than before. And you can add up to 2 terabytes.»
// El vacío de neón. «Storage»: una tarjeta de juego gira y se para en el centro. «256»: la cifra corre hasta 256 GB.
// «eight»: caen siete tarjetas más, una a una, y forman una columna de ocho; al lado, una sola tarjeta gris, «32 GB»
// («before»). «2 terabytes»: entra una microSD y una lluvia de tarjetas sube hasta el techo; la cámara sube con ella.
import * as k from "#kit";
import { v } from "#voz";
import { fondoNeon, tarjeta, bokeh } from "../mundo.js";

const f = v.frase(4);
export const desde = f.t("storage"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T = { sto: f.t("storage"), n: f.t("256"), gigs: f.t("gigs"), eight: f.t("eight"), before: f.t("before"), and: f.t("and"), dos: f.t("2"), tb: f.t("terabytes"), fin: v.frase(5).inicio };
const COLORES = ["#ff3c5a", "#22c8ff", "#ffb020", "#7d5cff", "#2fe08a", "#ff6ad5", "#ffd84a", "#3ad1ff"];
export const caidas = Array.from({ length: 7 }, (_, i) => T.eight - 0.05 + i * 0.13 + 0.22);
const az = k.azar(5);
const LLUVIA = Array.from({ length: 60 }, (_, i) => ({ x: 80 + az() * 920, d: az() * 0.3, v: 2300 + az() * 1000, giro: (az() - 0.5) * 3, c: COLORES[i % 8], w: 110 + az() * 90 }));

export function dibuja(g, t) {
  const sube = suave(tramo(t, T.tb - 0.1, T.fin - 0.25));
  fondoNeon(g, t, 1);
  bokeh(g, t, 0, 0, sube * 600);
  g.save(); g.translate(0, sube * 520);
  // la columna de ocho (la primera ya está; las otras caen desde arriba)
  const W = 440, H = W * 1.15, gap = -62, x0 = 500, ybase = 1270;
  const ent = entra(tramo(t, T.sto - 0.02, T.sto + 0.5));
  for (let i = 7; i >= 0; i--) {
    let y = ybase + i * gap, giro = 0, al = 1;
    if (i === 0) { giro = mez(-2.6, -0.04, ent); y = mez(ybase + 300, ybase, ent); al = Math.min(1, ent * 3); }
    else { const tc = caidas[i - 1]; const u = tramo(t, tc - 0.22, tc); if (u <= 0) continue; y = mez(-200 - sube * 520, y, u * u); giro = mez(0.6 * (i % 2 ? 1 : -1), (i % 2 ? 0.03 : -0.03), u); }
    g.save(); g.globalAlpha *= al;
    // en perspectiva: tumbadas (achatadas en vertical)
    g.translate(x0, y); g.scale(1, 0.42); tarjeta(g, 0, 0, W, giro, COLORES[i], "", false); g.restore();
  }
  // la tarjeta gris de antes, sola, con 32 GB
  const ob = entra(tramo(t, T.before - 0.25, T.before + 0.2)) * (1 - suave(tramo(t, T.and, T.and + 0.3)));
  if (ob > 0.01) { g.save(); g.globalAlpha *= ob; g.translate(810, ybase); g.scale(1, 0.42); tarjeta(g, 0, 0, W * 0.38, 0.04, "#555", "", true); g.restore(); g.save(); g.globalAlpha *= ob; k.pastilla(g, 880, ybase + 95, "32", "GB", "170,176,188", 1, 70); g.restore(); }
  g.restore();
  // la cifra que corre: 0 → 256 GB, y luego «8×»
  const cu = tramo(t, T.n - 0.1, T.gigs + 0.1), late = 1 + 0.06 * pulso(t, T.gigs + 0.12, 0.12);
  if (t > T.n - 0.1) {
    g.save(); g.translate(540, 640 + sube * 520); g.scale(late, late);
    k.pastilla(g, 0, 0, String(Math.round(256 * suave(cu))), "GB", "120,230,255", Math.min(1, cu * 4) * (1 - suave(tramo(t, T.tb - 0.2, T.tb + 0.1))), 170);
    g.restore();
  }
  const ocho = entra(tramo(t, T.eight - 0.05, T.eight + 0.25)) * (1 - suave(tramo(t, T.and - 0.1, T.and + 0.2)));
  if (ocho > 0.01) { g.save(); g.translate(860, 860); g.scale(mez(1.8, 1, ocho), mez(1.8, 1, ocho)); g.globalAlpha *= ocho; g.font = "800 150px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "rgba(255,200,60,0.9)"; g.shadowBlur = 30; g.fillStyle = "#ffd84a"; g.fillText("8×", 0, 0); g.restore(); }
  // la microSD que entra en «2» y la lluvia de tarjetas que sube en «terabytes»
  const sd = entra(tramo(t, T.dos - 0.35, T.dos + 0.05));
  if (t > T.dos - 0.35) {
    const x = mez(1300, 540, sd), y = mez(1000, 760, suave(tramo(t, T.dos, T.tb + 0.4))) - sube * 200, s = 1.5 * (1 + 0.15 * pulso(t, T.dos + 0.08, 0.1));
    g.save(); g.translate(x, y); g.rotate(mez(1.2, 0, sd)); g.scale(s, s);
    g.shadowColor = "rgba(0,200,255,0.8)"; g.shadowBlur = 40;
    g.beginPath(); g.moveTo(-70, -95); g.lineTo(40, -95); g.lineTo(70, -65); g.lineTo(70, 95); g.lineTo(-70, 95); g.closePath();
    const sg = g.createLinearGradient(-70, -95, 70, 95); sg.addColorStop(0, "#2b2f3a"); sg.addColorStop(1, "#0c0e13"); g.fillStyle = sg; g.fill();
    g.shadowBlur = 0; g.fillStyle = "#e8b64a"; for (let i = 0; i < 7; i++) g.fillRect(-58 + i * 17, -88, 10, 30);
    g.fillStyle = "#22c8ff"; g.font = "800 44px Figtree"; g.textAlign = "center"; g.fillText("2 TB", 0, 40);
    g.restore();
  }
  const ll = t - T.tb + 0.05;
  if (ll > 0) for (const c of LLUVIA) {
    const u = ll - c.d; if (u <= 0) continue;
    const y = 2050 - u * c.v; if (y < -200) continue;
    g.save(); g.translate(c.x, y); g.scale(1, 0.6); tarjeta(g, 0, 0, c.w, c.giro * u, c.c); g.restore();
  }
  if (t > T.tb - 0.05) { const a = entra(tramo(t, T.tb, T.tb + 0.3)); k.pastilla(g, 540, 600, "+2", "TB", "255,216,74", a, 190); }
}
