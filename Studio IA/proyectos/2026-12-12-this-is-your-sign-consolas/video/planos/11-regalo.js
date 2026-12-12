// «And just for following us, we'll add a surprise gift.»
// Corte en «And»: una caja de regalo negra con lazo rojo gira en 3D en el estudio. En «following» aparece encima un
// botón «Follow» que se aprieta y pasa a «Following ✓». En «surprise» la caja tiembla; en «gift» la tapa sale volando
// con un fogonazo de luz y confeti.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estudio, regalo, destello } from "../mundo.js";

const f = v.frase(7);
export const desde = f.t("and"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tfol = f.t("following"), Tsur = f.t("surprise"), Tgift = f.t("gift"), FIN = v.frase(8).inicio;
export const golpes = [Tfol + 0.1, Tgift];
const az = k.azar(31);
const CONFETI = Array.from({ length: 70 }, () => ({ a: -Math.PI / 2 + (az() - 0.5) * 2.2, v: 700 + az() * 1100, r: 8 + az() * 10, giro: az() * 10, c: ["#e3262f", "#ffd84a", "#2f7cf6", "#1fb85a", "#ffffff"][Math.floor(az() * 5)] }));

export function dibuja(g, t) {
  estudio(g, t, 1);
  const e = 0.55 + 0.45 * entra(tramo(t, desde, desde + 0.35));
  const tiembla = tramo(t, Tsur - 0.05, Tgift) * (t < Tgift ? 1 : 0);
  const yaw = 0.6 + (t - desde) * 1.1, x = 540 + Math.sin(t * 60) * 10 * tiembla, ybase = 1450;
  const tapa = entra(tramo(t, Tgift - 0.02, Tgift + 0.4));
  g.save(); g.translate(540, ybase); g.scale(e, e); g.translate(-540, -ybase);
  const [bx, by] = regalo(g, x, ybase, 440, yaw, tapa);
  g.restore();
  // la luz que sale de dentro y el confeti
  const d = t - Tgift;
  if (d > 0) {
    g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, bx, by, 700, "blanca", 0.7 * Math.min(1, d * 6) * (0.6 + 0.4 * Math.exp(-d * 2))); g.restore();
    destello(g, bx, by, Math.exp(-d * 4));
    for (const c of CONFETI) {
      const px = bx + Math.cos(c.a) * c.v * d, py = by + Math.sin(c.a) * c.v * d + 1400 * d * d;
      const ca = 1 - tramo(d, 0.4, 0.7); if (py > 1900 || ca <= 0) continue;
      g.save(); g.globalAlpha *= ca; g.translate(px, py); g.rotate(c.giro * d); g.scale(1, Math.cos(c.giro * d * 2)); g.fillStyle = c.c; g.fillRect(-c.r, -c.r * 0.5, 2 * c.r, c.r); g.restore();
    }
  }
  // el botón Follow
  const b = entra(tramo(t, Tfol - 0.2, Tfol + 0.05));
  if (b > 0) {
    const on = t > Tfol + 0.12, ap = pulso(t, Tfol + 0.1, 0.06);
    g.save(); g.translate(540, 760); g.scale(b * (1 - 0.06 * ap), b * (1 - 0.06 * ap));
    g.shadowColor = "rgba(20,22,28,0.3)"; g.shadowBlur = 30; g.shadowOffsetY = 12;
    g.fillStyle = on ? "#efeff1" : "#2f7cf6"; k.redondo(g, -230, -62, 460, 124, 62); g.fill();
    g.shadowColor = "transparent"; if (on) { g.strokeStyle = "#c9ccd2"; g.lineWidth = 4; k.redondo(g, -230, -62, 460, 124, 62); g.stroke(); }
    g.fillStyle = on ? "#22252b" : "#fff"; g.font = "800 58px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(on ? "Following" : "+ Follow", on ? -24 : 0, 4);
    if (on) { g.strokeStyle = "#1fb85a"; g.lineWidth = 9; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(140, 2); g.lineTo(158, 20); g.lineTo(190, -16); g.stroke(); }
    g.restore();
  }
  sombraSubtitulos(g, t);
}
