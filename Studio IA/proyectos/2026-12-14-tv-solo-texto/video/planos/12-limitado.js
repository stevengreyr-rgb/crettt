// LIMITED TIME ONLY  Negro, un reloj de neón rojo que se vacía alrededor del texto y late.
import * as k from "#kit";
import { v } from "#voz";
import { vineta, linea, latigo, flash } from "../mundo.js";
const f = v.frase(12);
export const desde = f.t("limited") - 0.12;
export const entrada = "corte";
const { tramo, entra, mez } = k;
export const golpes = [f.t("limited"), f.t("only")];
export function dibuja(g, t) {
  g.fillStyle = "#07060a"; g.fillRect(0, 0, 1080, 1920);
  const late = 1 + 0.04 * k.pulso((t * 2) % 1, 0.1, 0.12);
  const R = 400 * late, falta = 1 - tramo(t, desde, desde + 1.4);
  g.save(); g.translate(540, 900);
  const hg = g.createRadialGradient(0, 0, 50, 0, 0, 700); hg.addColorStop(0, "rgba(255,30,50,0.35)"); hg.addColorStop(1, "rgba(255,30,50,0)");
  g.fillStyle = hg; g.fillRect(-700, -700, 1400, 1400);
  g.lineCap = "round"; g.lineWidth = 34; g.strokeStyle = "rgba(255,60,70,0.18)"; g.beginPath(); g.arc(0, 0, R, 0, Math.PI * 2); g.stroke();
  g.shadowColor = "#ff2a3a"; g.shadowBlur = 40; g.strokeStyle = "#ff3b48";
  g.beginPath(); g.arc(0, 0, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * falta * entra(tramo(t, desde, desde + 0.3))); g.stroke();
  g.restore();
  linea(g, [["LIMITED", f.t("limited")]], 540, 770, 150, t, { borde: "#5a0008" });
  linea(g, [["TIME", f.t("time")]], 540, 920, 150, t, { borde: "#5a0008" });
  linea(g, [["ONLY", f.t("only"), "#ffd23f"]], 540, 1070, 170, t, { borde: "#5a0008" });
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  flash(g, tramo(t, f.t("only"), f.t("only") + 0.2), "255,60,70", 0.35);
  vineta(g, 1.2);
}
