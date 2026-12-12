// «Outside, it's cold and dark. In here, you're in another world.»
// Corte a la ventana desde dentro: fuera, nieve y viento azul, el cristal con escarcha. En «cold» la escarcha crece
// por los bordes; en «dark» la luna se tapa. En «In here» la cámara se gira hacia la manta y entra en la pantalla del
// Portal, que en «world» llena todo: el juego a pantalla completa, cálido y brillante.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { noche, portal, juegoPS, dentroManta, fantasia } from "../mundo.js";

const f = v.frase(8);
export const desde = f.t("outside"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tcold = f.t("cold"), Tdark = f.t("dark"), Tin = f.t("in"), Tworld = f.t("world");
export const golpes = [Tcold, Tin, Tworld];
const NV = k.azar(8), COPOS = Array.from({ length: 140 }, () => [NV() * 1080, NV() * 1920, 2 + NV() * 5, 200 + NV() * 300]);

export function dibuja(g, t) {
  const dentro = suave(tramo(t, Tin - 0.15, Tin + 0.45));
  if (dentro < 1) {
    g.save(); g.globalAlpha *= 1 - dentro;
    noche(g, t, mez(1, 0.35, suave(tramo(t, Tdark - 0.1, Tdark + 0.4))), t < Tdark + 0.2);
    g.fillStyle = "#fff";
    for (const [x, y0, r, vel] of COPOS) { const y = (y0 + t * vel) % 1920; g.globalAlpha = (1 - dentro) * 0.8; g.beginPath(); g.arc((x + t * 120) % 1080, y, r, 0, 7); g.fill(); }
    g.globalAlpha = 1 - dentro;
    // la escarcha
    const es = suave(tramo(t, Tcold - 0.3, Tdark + 0.4));
    const eg = g.createRadialGradient(540, 960, mez(900, 450, es), 540, 960, 1200); eg.addColorStop(0, "rgba(220,235,255,0)"); eg.addColorStop(1, `rgba(220,235,255,${0.55 * es})`);
    g.fillStyle = eg; g.fillRect(0, 0, 1080, 1920);
    // el marco
    g.fillStyle = "#0d0f1a"; g.fillRect(0, 0, 1080, 70); g.fillRect(0, 1850, 1080, 70); g.fillRect(0, 0, 70, 1920); g.fillRect(1010, 0, 70, 1920); g.fillRect(515, 0, 50, 1920); g.fillRect(0, 935, 1080, 50);
    g.restore();
  }
  if (dentro > 0) {
    g.save(); g.globalAlpha *= dentro;
    const llena = suave(tramo(t, Tworld - 0.6, Tworld + 0.1));
    if (llena < 1) { dentroManta(g, t, 540, 1060, 1); portal(g, 540, 1060, mez(1000, 6400, llena * llena), { pantalla: (gg, ww, hh) => fantasia(gg, ww, hh, t) }); }
    else {
      const s = 1920 / 800, W = 800 * 16 / 9;
      g.save(); g.scale(s, s); g.translate(-(W - 1080 / s) / 2, 0); fantasia(g, W, 800, t); g.restore();
      g.save(); g.globalCompositeOperation = "soft-light"; g.fillStyle = "rgba(255,170,90,0.35)"; g.fillRect(0, 0, 1080, 1920); g.restore();
      const vg = g.createLinearGradient(0, 200, 0, 620); vg.addColorStop(0, "rgba(6,8,20,0.6)"); vg.addColorStop(1, "rgba(6,8,20,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 620); g.fillStyle = "rgba(6,8,20,0.6)"; g.fillRect(0, 0, 1080, 200);
    }
    g.restore();
  }
  sombraSubtitulos(g, t);
}
