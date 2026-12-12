// «$6 left. Both consoles. One cart.»
// Corte. El marcador gigante en verde: $6.01 LEFT, con confeti en «$6». En «Both consoles» el carrito con las dos
// consolas sube al centro; en «One cart» un sello verde «DONE» y el cronómetro se para.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { plato, marcador, crono, segundos, carrito, confeti } from "../mundo.js";

const f = v.frase(7);
export const desde = f.t("6"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tleft = f.t("left"), Tboth = f.t("both"), Tone = f.t("one"), Tcart = f.t("cart");
export const golpes = [desde + 0.1, Tboth, Tcart + 0.05];

export function dibuja(g, t) {
  plato(g, t, 1, 540, 1000, "31,184,90");
  crono(g, 840, 610, 0.85 * (1 + 0.08 * pulso(t, Tcart + 0.1, 0.12)), segundos(t));
  const m = suave(tramo(t, Tboth - 0.2, Tboth + 0.3));
  marcador(g, mez(540, 330, m), mez(960, 610, m), mez(1.35, 0.72, m) * (1 + 0.06 * pulso(t, desde + 0.15, 0.12)), 6.01, "#1fb85a", "LEFT");
  confeti(g, 540, 960, tramo(t, desde + 0.05, desde + 1.8), 80, 3);
  const c = entra(tramo(t, Tboth - 0.1, Tboth + 0.4));
  if (c > 0) carrito(g, 540, mez(2200, 1420, c), 760 * (1 + 0.03 * Math.sin(t * 4)), ["sw", "po"], t);
  const s = entra(tramo(t, Tcart, Tcart + 0.12));
  if (s > 0) {
    g.save(); g.translate(780, 900); g.rotate(-0.18); g.scale(mez(2.4, 1, s), mez(2.4, 1, s)); g.globalAlpha *= s;
    g.strokeStyle = "#1fb85a"; g.lineWidth = 14; k.redondo(g, -190, -85, 380, 170, 24); g.stroke();
    g.fillStyle = "#1fb85a"; g.font = "900 110px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("DONE", 0, 6);
    g.restore();
  }
  sombraSubtitulos(g, t);
}
