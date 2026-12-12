// Frase 6: «Press the C button, and you're talking with your friends mid-game.» La Switch 2 con una carrera en pantalla;
// en «C» un botón C gigante pintado se aprieta; en «talking» salen tres burbujas con caras de amigos alrededor, cada
// una con sus ondas al hablar, todos riendo. #4.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { fondo, papel, consola, numero, cara, ovalo, ondas } from "../mundo.js";
const f = v.frase(6);
export const desde = f.t("press");
export const entrada = "corte";
const { tramo, suave, entra, sale, mez, pulso } = k;
const Tc = f.t("c"), Ttalk = f.t("talking"), Tfr = f.t("friends");
export const golpes = [Tc + 0.1, Ttalk];

function carrera(gg, w, h, t) {
  const sk = gg.createLinearGradient(0, 0, 0, h * 0.45); sk.addColorStop(0, "#7ac8ff"); sk.addColorStop(1, "#d8f0ff"); gg.fillStyle = sk; gg.fillRect(0, 0, w, h);
  gg.fillStyle = "#e8a83a"; gg.fillRect(0, h * 0.45, w, h * 0.55);
  const c = Math.sin(t * 1.4) * w * 0.1;
  gg.fillStyle = "#5a5a68"; gg.beginPath(); gg.moveTo(w * 0.46 + c, h * 0.45); gg.lineTo(w * 0.54 + c, h * 0.45); gg.lineTo(w * 0.98, h); gg.lineTo(w * 0.02, h); gg.closePath(); gg.fill();
  for (const [col, fx, fz] of [["#e83a3a", -0.15, 0.85], ["#3a8ae8", 0.12, 0.72], ["#ffd166", 0, 0.58]]) { gg.fillStyle = col; gg.beginPath(); gg.ellipse(w * (0.5 + fx + 0.03 * Math.sin(t * 3 + fx * 9)), h * fz, w * 0.05 * fz, h * 0.04 * fz, 0, 0, Math.PI * 2); gg.fill(); }
}

const AMIGOS = [
  { x: 230, y: 1340, pelo: "#2a1a10", piel: ["#c9906a", "#8a5a3a"], tono: "#ff7a5a" },
  { x: 540, y: 1520, pelo: "#d8a24a", piel: ["#f6caa0", "#c98a60"], tono: "#5ad0ff" },
  { x: 840, y: 1340, pelo: "#5a2a1a", piel: ["#e8b490", "#b8785a"], tono: "#b05aff" },
];

export function dibuja(g, t) {
  fondo(g, t, "#1a6a5a", "#3a9a80", 9);
  consola(g, 540, 870, 0.96, 0, { pantalla: (gg, w, h) => carrera(gg, w, h, t) });
  // el botón C
  const cE = entra(tramo(t, desde, desde + 0.3)), ap = pulso(t, Tc + 0.12, 0.09), cS = suave(tramo(t, Ttalk - 0.2, Ttalk + 0.1));
  if (cS < 1) {
    g.save(); g.globalAlpha *= cE * (1 - cS); g.translate(540, 1450); const z = mez(0.6, 1, cE) * (1 - 0.12 * ap); g.scale(z, z);
    ovalo(g, 0, 10, 150, 150, ["#2a2a33", "#0a0a0e"], { sem: 501, borde: 0 });
    ovalo(g, 0, -10 + 20 * ap, 140, 140, ["#4a4a58", "#22222a"], { sem: 502, borde: 0.8 });
    g.fillStyle = "#fff"; g.font = "900 150px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("C", 0, 0 + 20 * ap);
    g.restore();
  }
  // los amigos
  AMIGOS.forEach((a, i) => {
    const e = entra(tramo(t, Ttalk - 0.1 + i * 0.12, Ttalk + 0.2 + i * 0.12));
    if (e <= 0) return;
    const habla = 0.5 + 0.5 * Math.sin(t * 12 + i * 2), y = a.y - 8 * Math.abs(Math.sin(t * 6 + i));
    ondas(g, a.x, y, t + i * 0.3, e * 0.8, "255,255,255", 120);
    g.save(); g.translate(a.x, y); g.scale(e, e);
    ovalo(g, 0, 0, 135, 135, [a.tono, k.mezColor(a.tono, "#000000", 0.4)], { sem: 510 + i, borde: 0.8 });
    g.beginPath(); g.arc(0, 0, 125, 0, Math.PI * 2); g.clip();
    cara(g, 0, 10, 92, { pelo: a.pelo, piel: a.piel, boca: Math.sin(t * 7 + i) > 0 ? 1 : 1.7 + 0.5 * habla, sem: 520 + i * 10 });
    g.restore();
  });
  numero(g, 4, entra(tramo(t, desde, desde + 0.3)), 170, 640);
  papel(g);
  sombraSubtitulos(g, t);
}
