// «Can't decide which one you want?» Mundo morado. Las cuatro consolas giran en un carrusel 3D (no se decide);
// la píldora de arriba se escribe palabra a palabra y en «want» el carrusel acelera.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, pildora, reflejo, sombra, SUELO, linea } from "../mundo.js";

export const desde = 0;
export const entrada = "corte";
const { tramo, entra, mez } = k;
const f = v.frase(1), Twant = f.t("want");
export const golpes = [f.t("decide"), Twant];
const N = ["switch", "portal", "ally", "deck"];

export function dibuja(g, t) {
  fondo(g, t, "morado");
  // ángulo del carrusel: acelera en «want»
  const ang = t * 1.6 + 2.2 * k.suave(tramo(t, Twant - 0.2, Twant + 0.5)) + 0.4;
  const R = 300, cy = 1120, zoom = mez(0.82, 1, entra(tramo(t, 0, 0.6)));
  const items = N.map((n, i) => { const a = ang + i * Math.PI / 2; return { n, a, x: 540 + Math.sin(a) * R * zoom, z: Math.cos(a) }; }).sort((a, b) => a.z - b.z);
  for (const it of items) {
    const esc = (0.62 + 0.38 * (it.z + 1) / 2) * zoom, w = 700 * esc, y = cy - 40 * it.z;
    const yaw = -Math.sin(it.a) * 0.9;
    g.save(); g.filter = `brightness(${0.55 + 0.45 * (it.z + 1) / 2})`;
    sombra(g, it.x, SUELO + 40 - it.z * 30, w * 0.8, 0.5);
    prod(g, it.n, it.x, y, w, yaw);
    g.restore();
  }
  const T0 = f.t("can't");
  pildora(g, [["CAN'T", T0 + 0.02], ["DECIDE", f.t("decide")], ["WHICH", f.t("which")], ["ONE", f.t("one")], ["YOU", f.t("you")], ["WANT?", Twant]], 540, 470, 52, t + 0.12);
  linea(g, [["?", Twant + 0.05]], 540, 760, 240, t, { cara: "#ffd23f" });
  vineta(g);
}
