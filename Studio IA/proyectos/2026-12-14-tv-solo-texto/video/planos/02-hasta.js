// UNTIL YOU SEE THIS  La cámara se lanza por un túnel de rayos morados; siluetas de las consolas pasan volando.
import * as k from "#kit";
import { v } from "#voz";
import { vineta, prod, linea, latigo, flash } from "../mundo.js";
const f = v.frase(2);
export const desde = f.t("until") - 0.1;
export const entrada = "corte";
const { tramo, entra, mez } = k;
export const golpes = [f.t("until"), f.t("this")];
const N = ["portal", "ally", "deck", "switch", "portal", "deck"];

export function dibuja(g, t) {
  const s = t - desde;
  const bg = g.createRadialGradient(540, 900, 20, 540, 900, 1300); bg.addColorStop(0, "#b49bff"); bg.addColorStop(0.35, "#6a3df5"); bg.addColorStop(1, "#200a70");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  // anillos del túnel que vienen hacia la cámara
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 14; i++) {
    const z = ((i / 14 - s * 1.1) % 1 + 1) % 1, r = 40 / (z + 0.04);
    g.strokeStyle = `rgba(255,255,255,${0.25 * (1 - z)})`; g.lineWidth = 6 / (z + 0.2);
    g.beginPath(); g.ellipse(540, 900, r, r * 1.15, 0, 0, Math.PI * 2); g.stroke();
  }
  g.restore();
  // consolas que pasan rozando
  N.forEach((n, i) => {
    const z = 1 - ((s * 1.3 + i / N.length) % 1); if (z < 0.08) return;
    const a = i * 2.1, d = mez(30, 900, 1 - z), x = 540 + Math.cos(a) * d, y = 900 + Math.sin(a) * d * 1.2;
    g.save(); g.globalAlpha = Math.min(1, (1 - z) * 3) * Math.min(1, z * 4);
    prod(g, n, x, y, 1000 * (1 - z) ** 1.6 + 40, Math.sin(s * 6 + i) * 0.6, { giro: a * 0.2 });
    g.restore();
  });
  linea(g, [["UNTIL", f.t("until")], ["YOU", f.t("you")]], 540, 760, 160, t);
  linea(g, [["SEE", f.t("see")], ["THIS", f.t("this"), "#ffd23f"]], 540, 960, 190, t);
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  flash(g, tramo(t, f.t("this"), f.t("this") + 0.25), "255,255,255", 0.5);
  vineta(g, 1.1);
}
