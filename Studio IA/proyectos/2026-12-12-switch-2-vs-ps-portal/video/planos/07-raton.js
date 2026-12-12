// «Plus the extras: Joy-Con that work like a mouse...»
// Corte en «Plus»: «EXTRAS» cae arriba con las dos luces. Un Joy-Con de lado se desliza sobre una alfombrilla con luz
// roja; en «mouse» sale un puntero en el aire que sigue su camino, con estela.
import * as k from "#kit";
import { v } from "#voz";
const { suave, tramo, entra, sale, mez, pulso } = k;
import { arena, control, rotulo, MM } from "../mundo.js";

const f = v.frase(4);
export const desde = f.t("plus"), entrada = "corte";
const Tex = f.t("extras"), Tjoy = f.t("joycon"), Tmouse = f.t("mouse"), FIN = f.t("and");
export const golpes = [Tex, Tmouse];

const camino = (u) => [540 + 230 * Math.sin(u * 5.2), 1300 + 90 * Math.sin(u * 8.1 + 1)];

export function dibuja(g, t) {
  arena(g, t, 1, 0.6, 0);
  rotulo(g, "EXTRAS", 540, 700, 90, "130,70,255", entra(tramo(t, Tex - 0.05, Tex + 0.2)));
  // la alfombrilla en perspectiva
  g.save(); g.translate(540, 1320); g.scale(1, 0.42);
  const mg = g.createRadialGradient(0, 0, 50, 0, 0, 520); mg.addColorStop(0, "#26262e"); mg.addColorStop(1, "#141418");
  g.fillStyle = mg; k.redondo(g, -460, -420, 920, 840, 60); g.fill();
  g.strokeStyle = "rgba(255,40,50,0.8)"; g.lineWidth = 8; k.redondo(g, -460, -420, 920, 840, 60); g.stroke(); g.restore();
  // el Joy-Con, de lado, moviéndose como un ratón
  const mueve = suave(tramo(t, Tjoy, FIN - 0.25)), u = mueve * 1.1;
  const [x, y] = camino(u);
  const e = entra(tramo(t, desde, desde + 0.35));
  g.save(); g.translate(x, y - 60); g.rotate(Math.PI / 2 + 0.1 * Math.sin(u * 6)); g.scale(MM * 1.9 * e, MM * 1.9 * e); g.translate(-18, 0); control(g, "R"); g.restore();
  // el puntero que lo sigue en el aire, con estela
  const pu = entra(tramo(t, Tmouse - 0.1, Tmouse + 0.15));
  if (pu > 0) {
    for (let i = 8; i >= 0; i--) { const [px, py] = camino(Math.max(0, u - i * 0.02)); const yy = py - 470; g.fillStyle = `rgba(255,255,255,${0.08 * (8 - i) * pu / 8})`; g.beginPath(); g.arc(px + 10, yy + 20, 10, 0, Math.PI * 2); g.fill(); }
    const [px, py] = camino(u), yy = py - 470;
    g.save(); g.translate(px, yy); g.scale(pu * 2.4, pu * 2.4); g.fillStyle = "#fff"; g.strokeStyle = "#111"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 46); g.lineTo(12, 35); g.lineTo(21, 54); g.lineTo(29, 50); g.lineTo(20, 32); g.lineTo(36, 32); g.closePath(); g.fill(); g.stroke(); g.restore();
  }
}
