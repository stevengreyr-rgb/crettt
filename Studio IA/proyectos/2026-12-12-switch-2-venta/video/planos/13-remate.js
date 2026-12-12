// «More power, more quality, more fun... It's not a new Switch: it's a whole new console.»
// El vacío de neón. Repaso rápido, uno por palabra, cada uno grande: «power» el 10×; «quality» el 4K; «fun» las tres
// caras. «It's not a new Switch»: la consola llega de frente; «whole»: brilla entera, con sus bordes de neón al
// máximo y un destello; reposa antes del corte.
import * as k from "#kit";
import { v } from "#voz";
import { consola, fondoNeon, juego, suelo, bokeh, cara, AMIGOS, destello } from "../mundo.js";

const f = v.frase(12);
export const desde = f.t("more"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T = { pow: f.t("power"), q: f.t("quality"), fun: f.t("fun"), its: f.t("its"), whole: f.t("whole"), fin: v.frase(13).inicio };
export const golpes = [T.pow, T.q, T.fun, T.whole];

function grande(g, t, t0, t1, texto, color, sombra) {
  const u = entra(tramo(t, t0 - 0.08, t0 + 0.2)), sal = suave(tramo(t, t1 - 0.12, t1 + 0.05));
  if (u <= 0 || sal >= 1) return;
  g.save(); g.translate(540, 900); const z = mez(2.2, 1, u) * mez(1, 0.6, sal); g.scale(z, z); g.globalAlpha *= (1 - sal) * Math.min(1, u * 2);
  g.font = "800 380px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = sombra; g.shadowBlur = 50; g.shadowOffsetY = 18;
  const gr = g.createLinearGradient(0, -190, 0, 190); gr.addColorStop(0, "#fff"); gr.addColorStop(1, color); g.fillStyle = gr; g.fillText(texto, 0, 0);
  g.restore();
}

export function dibuja(g, t) {
  fondoNeon(g, t, 1); suelo(g, 1400, t); bokeh(g, t, 0, -t * 40, 0);
  grande(g, t, T.pow, T.q, "10×", "#b9bcc3", "rgba(0,0,0,0.7)");
  grande(g, t, T.q, T.fun, "4K", "#b9bcc3", "rgba(0,0,0,0.7)");
  // «fun»: las tres caras
  const fu = entra(tramo(t, T.fun - 0.08, T.fun + 0.25)), fs = suave(tramo(t, T.its - 0.15, T.its + 0.05));
  if (fu > 0 && fs < 1) [[250, 900], [540, 860], [830, 900]].forEach(([x, y], i) => { const am = AMIGOS[i]; g.save(); g.globalAlpha *= 1 - fs; cara(g, x, y - Math.abs(Math.sin(t * 9 + i)) * 30, 150 * fu, am.tono, am.piel, am.pelo, 0, 1); g.restore(); });
  // la consola entera
  const c = entra(tramo(t, T.its - 0.05, T.its + 0.45)), w = suave(tramo(t, T.whole - 0.1, T.whole + 0.3));
  if (c > 0) {
    const esc = mez(0.5, 0.98, c) * (1 + 0.04 * w);
    k.brillo(g, 540, 1020, 1300, "blanca", 0.25 * w);
    consola(g, 540, 1020, esc, 0, { yaw: mez(-0.9, 0, c), neon: 1 + w, suelo: 1400, pantalla: (g, ww, hh) => juego(g, ww, hh, t) });
    destello(g, 540, 1020, 0.9 * pulso(t, T.whole + 0.08, 0.18));
  }
}
