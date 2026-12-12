// «From $499.99, down to $374.99.»
// Corte en «From»: el precio viejo en 3D, enorme e inclinado, gira despacio sobre la consola. «down»: una raya roja lo
// tacha y cae hacia abajo dando vueltas; en «$374.99» el precio nuevo, verde, entra de golpe desde el fondo, con onda.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { consola, juego, estudio, sombraB, reflejoB, texto3d, destello } from "../mundo.js";

const f = v.frase(3);
export const desde = f.t("from"), entrada = "corte";
const { suave, tramo, entra, sale, mez, pulso } = k;
const Tviejo = f.t("49999"), Tdown = f.t("down"), Tnuevo = f.t("37499"), FIN = v.frase(4).inicio;
export const golpes = [Tviejo, Tdown + 0.15, Tnuevo];

export function dibuja(g, t) {
  estudio(g, t, 1);
  const esc = 0.62, piso = 1520, yaw = 0.25 * Math.sin((t - desde) * 1.4);
  const dib = (gg) => consola(gg, 540, piso - 215 * esc, esc, 0, { yaw, pantalla: (g, w, h) => juego(g, w, h, t) });
  reflejoB(g, piso, 260, dib); sombraB(g, 540, piso, 700 * esc); dib(g);
  // el precio viejo
  const a = entra(tramo(t, desde, desde + 0.35)), cae = sale(tramo(t, Tdown + 0.1, Tdown + 0.7));
  if (cae < 1) {
    const y = 820 + cae * 900, giro = -0.08 + cae * 1.6, z = mez(0.5, 1, a) * (1 - 0.3 * cae);
    g.save(); g.globalAlpha *= a * (1 - cae);
    texto3d(g, "$499.99", 540, y, 210 * z, { yaw: 0.35 * Math.sin((t - desde) * 1.8), giro, cara: ["#4a4f58", "#22252b"], canto: "#30343a" });
    const raya = entra(tramo(t, Tdown - 0.1, Tdown + 0.1));
    if (raya > 0) { g.save(); g.translate(540, y); g.rotate(giro - 0.1); g.strokeStyle = "#ff3b30"; g.lineCap = "round"; g.lineWidth = 26 * z; g.beginPath(); g.moveTo(-430 * z, 0); g.lineTo(mez(-430, 430, raya) * z, 0); g.stroke(); g.restore(); }
    g.restore();
  }
  // el precio nuevo
  const n = entra(tramo(t, Tnuevo - 0.1, Tnuevo + 0.2));
  if (n > 0) {
    const z = mez(0.15, 1, n) * (1 + 0.05 * pulso(t, Tnuevo + 0.5, 0.15));
    texto3d(g, "$374.99", 540, 860, 230 * z, { yaw: (1 - n) * 1.2, cara: ["#5df28f", "#1fb85a"], canto: "#0d6b33", prof: 22 });
    const o = tramo(t, Tnuevo + 0.08, Tnuevo + 0.75);
    if (o > 0 && o < 1) { g.save(); g.strokeStyle = `rgba(40,200,100,${0.7 * (1 - o)})`; g.lineWidth = 14 * (1 - o) + 2; g.beginPath(); g.ellipse(540, 860, 420 + o * 400, 150 + o * 220, 0, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  }
  sombraSubtitulos(g, t);
}
