// ONE DREAM: A SWITCH 2.  Jake de espaldas, pequeño, en su cuarto a oscuras; encima, la burbuja de su sueño con la
// Switch 2 que gira y brilla, y estrellitas.
import * as k from "#kit";
import { v } from "#voz";
import { vineta, prod, linea, chispas } from "../mundo.js";
import { jake, cuarto } from "../jake.js";
const f = v.frase(2);
export const desde = f.t("one") - 0.1;
export const entrada = "corte";
const { tramo, entra, mez, suave, azar } = k;
const Tsw = f.t("switch");
export const golpes = [f.t("dream"), Tsw];
const back = (u) => { const c1 = 1.8, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };
export function dibuja(g, t) {
  const z = 1 + 0.08 * tramo(t, desde, desde + 2.5);
  g.save(); g.translate(540, 1500); g.scale(z, z); g.translate(-540, -1500);
  cuarto(g, t, { calor: 0.6 });
  g.fillStyle = "rgba(20,10,50,0.45)"; g.fillRect(0, 0, 1080, 1920);
  jake(g, 540, 1880, 1.0, { vista: "espalda" });
  g.restore();
  // burbujitas y la burbuja
  const u = tramo(t, f.t("dream") - 0.1, f.t("dream") + 0.5);
  [[600, 1080, 26, 0], [660, 990, 40, 0.12], [720, 880, 58, 0.24]].forEach(([x, y, r, d]) => {
    const s = back(tramo(u, d, d + 0.4)); if (s <= 0) return; g.fillStyle = "rgba(255,255,255,0.92)"; g.beginPath(); g.arc(x, y, r * s, 0, Math.PI * 2); g.fill();
  });
  const ub = tramo(u, 0.3, 1);
  if (ub > 0) {
    const s = back(ub);
    g.save(); g.translate(540, 560); g.scale(s, s);
    k.brillo(g, 0, 0, 1100, "160,120,255", 0.5);
    g.fillStyle = "#ffffff"; g.beginPath();
    const r = azar(2);
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, rr = 400 + 30 * Math.sin(i * 2.3); g.arc(Math.cos(a) * rr * 1.05, Math.sin(a) * rr * 0.68, 120, 0, Math.PI * 2); }
    g.fill();
    const bg = g.createRadialGradient(0, 0, 50, 0, 0, 480); bg.addColorStop(0, "#c8b4ff"); bg.addColorStop(1, "#ffffff");
    g.fillStyle = bg; g.beginPath(); g.ellipse(0, 0, 440, 300, 0, 0, Math.PI * 2); g.fill();
    g.restore();
    const us = tramo(t, Tsw - 0.15, Tsw + 0.4);
    if (us > 0) prod(g, "switch", 540, 570 + 8 * Math.sin(t * 3), 780 * back(us), mez(Math.PI * 2, 0, suave(us)) + 0.08 * Math.sin(t * 2), { brillo: tramo(t, Tsw + 0.3, Tsw + 1) });
    chispas(g, 540, 570, 420, tramo(t, Tsw, Tsw + 0.8), "255,240,170");
  }
  linea(g, [["ONE", f.t("one")], ["DREAM:", f.t("dream"), "#ffd23f"]], 540, 160, 120, t);
  vineta(g, 1);
}
