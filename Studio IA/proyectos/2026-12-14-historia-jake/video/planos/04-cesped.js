// MOWED LAWNS. EVERY WEEKEND. RAIN OR SHINE.  Jardín soleado: Jake empuja el cortacésped hacia la cámara y salta
// el césped; las etiquetas SAT / SUN; en «rain» el cielo se pone gris y llueve, y él sigue.
import * as k from "#kit";
import { v } from "#voz";
import { vineta, linea, latigo, flash, pega } from "../mundo.js";
import { jake } from "../jake.js";
import { jardin, cortacesped, cesped } from "../escenarios.js";
const f = v.frase(3);
export const desde = f.t("he") - 0.1;
export const entrada = "corte";
const { tramo, entra, mez, suave } = k;
const Train = f.t("rain"), Twk = f.t("every");
export const golpes = [f.t("lawns"), Train];
const back = (u) => { const c1 = 1.8, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };
export function dibuja(g, t) {
  const ll = suave(tramo(t, Train - 0.2, Train + 0.3));
  const avanza = tramo(t, desde, desde + 4);
  const dx = Math.sin(t * 1.1) * 60;
  jardin(g, t, 0, dx);
  if (ll > 0) { g.save(); g.globalAlpha = ll; jardin(g, t, 1, dx); g.restore(); }
  const s = mez(1.0, 1.25, avanza), y = mez(1650, 1800, avanza), x = 540 + dx * 0.6;
  jake(g, x, y - 170 * s, s, { brazoI: 0.25, brazoD: 0.25, corre: t * 9, cara: ll > 0.5 ? "normal" : "feliz", gira: 0.03 * Math.sin(t * 9) });
  // manillar del cortacésped hasta sus manos
  g.save(); g.strokeStyle = "#333"; g.lineWidth = 16 * s; g.lineCap = "round";
  g.beginPath(); g.moveTo(x - 100 * s, y - 330 * s); g.lineTo(x - 90 * s, y + 70 * s); g.moveTo(x + 100 * s, y - 330 * s); g.lineTo(x + 90 * s, y + 70 * s); g.moveTo(x - 110 * s, y - 330 * s); g.lineTo(x + 110 * s, y - 330 * s); g.stroke(); g.restore();
  cortacesped(g, x, y + 200 * s, s * 1.25, t);
  cesped(g, x, y + 80 * s, t, 1 - ll * 0.5);
  const B = { borde: "#0d4a1a" };
  linea(g, [["MOWED", f.t("mowed")], ["LAWNS", f.t("lawns"), "#ffd23f"]], 540, 250, 120, t, { ...B, sale: tramo(t, Twk - 0.1, Twk + 0.05) });
  const uw = tramo(t, Twk, Twk + 0.3), sw = tramo(t, Train - 0.1, Train + 0.05);
  if (uw > 0 && sw < 1) {
    pega(g, "EVERY WEEKEND", 540, 250, 110, { ...B, s: back(uw), al: 1 - sw });
    pega(g, "SAT", 300, 430, 80, { borde: "#7a1a10", cara: "#ffd23f", s: back(tramo(t, f.t("weekend"), f.t("weekend") + 0.3)), rot: -0.1, al: 1 - sw });
    pega(g, "SUN", 780, 430, 80, { borde: "#7a1a10", cara: "#ffd23f", s: back(tramo(t, f.t("weekend") + 0.15, f.t("weekend") + 0.45)), rot: 0.1, al: 1 - sw });
  }
  linea(g, [["RAIN", Train], ["OR", f.t("or")], ["SHINE.", f.t("shine"), "#ffd23f"]], 540, 250, 130, t, { borde: "#1a2440" });
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  flash(g, tramo(t, Train, Train + 0.15), "220,230,255", 0.5);
  vineta(g, 0.7);
}
