// PLOT TWIST...  Corte a negro: el texto tiembla con separación de color (rojo/cian) como una señal que falla.
import * as k from "#kit";
import { v } from "#voz";
import { vineta, pega, flash } from "../mundo.js";
const f = v.frase(7);
export const desde = f.t("plot") - 0.12;
export const entrada = "corte";
const { tramo } = k;
const Tw = f.t("twist");
export const golpes = [f.t("plot"), Tw];
export function dibuja(g, t) {
  g.fillStyle = "#050409"; g.fillRect(0, 0, 1080, 1920);
  const r = k.azar(Math.floor(t * 24)), fallo = Math.exp(-(((t - Tw - 0.05) / 0.12) ** 2)) + 0.25 * Math.exp(-(((t - f.t("plot")) / 0.1) ** 2));
  const dx = (r() - 0.5) * 60 * fallo, sep = 6 + 22 * fallo;
  const pinta = (txt, y, px, t0, cara) => {
    const u = tramo(t, t0, t0 + 0.12); if (u <= 0) return;
    g.save(); g.globalCompositeOperation = "lighter";
    for (const [c, ox] of [["#ff2040", -sep], ["#20e0ff", sep]]) { g.font = `800 ${px}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = c; g.globalAlpha = 0.7 * u; g.fillText(txt, 540 + dx + ox, y); }
    g.restore();
    pega(g, txt, 540 + dx, y, px, { cara, borde: "#000000", prof: 0, al: u });
  };
  pinta("PLOT", 820, 220, f.t("plot"), "#ffffff");
  pinta("TWIST...", 1060, 220, Tw, "#ffd23f");
  // franjas de fallo
  if (fallo > 0.2) for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(255,255,255,${0.08 * fallo})`; g.fillRect(0, r() * 1920, 1080, 4 + r() * 30); }
  flash(g, tramo(t, Tw, Tw + 0.15), "255,255,255", 0.3);
  vineta(g, 1.2);
}
