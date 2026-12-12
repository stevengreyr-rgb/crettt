// «...or in your hands, anywhere.»
// En la mano, de noche, junto a la ventana de un tren: la consola grande, los dos pulgares en los sticks, jugando; por
// la ventana pasan las luces de la ciudad, cada vez más rápido en «anywhere».
import * as k from "#kit";
import { v } from "#voz";
import { consola, juego, MM } from "../mundo.js";
import { pulgar } from "#piezas/celular.js";

const f = v.frase(6);
export const desde = f.t("or") - 0.02, entrada = "corte";
const { suave, tramo, entra, mez } = k;
const Tany = f.t("anywhere"), FIN = v.frase(7).t("the");
const az = k.azar(77);
const LUCES = Array.from({ length: 40 }, () => ({ y: 200 + az() * 1500, f: az(), v: 0.6 + az(), r: 20 + az() * 70, c: ["255,180,90", "255,214,150", "255,240,215", "230,236,245"][Math.floor(az() * 4)] }));

export function dibuja(g, t) {
  const fg = g.createLinearGradient(0, 0, 0, 1920); fg.addColorStop(0, "#07080a"); fg.addColorStop(1, "#141210");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  // las luces de la ciudad, pasando por la ventana
  const vel = mez(900, 2600, suave(tramo(t, Tany - 0.3, Tany + 0.4)));
  const pos = (t - desde) * 900 + Math.max(0, t - Tany + 0.3) * 1300;
  g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha *= 1 - suave(tramo(t, FIN - 0.45, FIN - 0.12));
  for (const l of LUCES) { const x = 1200 - ((pos * l.v + l.f * 1600) % 1600); const lg = g.createLinearGradient(x - l.r * 3 * vel / 900, 0, x, 0); lg.addColorStop(0, `rgba(${l.c},0)`); lg.addColorStop(1, `rgba(${l.c},0.35)`); g.fillStyle = lg; g.fillRect(x - l.r * 3 * vel / 900, l.y - l.r * 0.3, l.r * 3 * vel / 900, l.r * 0.6); }
  g.restore();
  // el marco de la ventana
  g.fillStyle = "#121110"; g.fillRect(0, 0, 1080, 140); g.fillRect(0, 1640, 1080, 280); g.fillStyle = "rgba(255,230,200,0.08)"; g.fillRect(0, 136, 1080, 4); g.fillRect(0, 1640, 1080, 4);
  const u = entra(tramo(t, desde, desde + 0.35));
  const esc = mez(0.85, 1.0, u), cx = 540, cy = 1000;
  const s = esc * MM;
  consola(g, cx, cy, esc, -0.03, { inc: [Math.sin(t * 6) * 0.6, Math.cos(t * 5) * 0.4], pantalla: (g, w, h) => juego(g, w, h, t * 1.5) });
  // los pulgares, en los sticks (se mueven con el juego)
  const xl = cx - 118 * s, yl = cy - 24 * s, xr = cx + 118 * s, yr = cy + 14 * s;
  pulgar(g, xl + Math.sin(t * 6) * 8, yl + Math.cos(t * 5) * 6, 0.55, 0, 900);
  pulgar(g, xr + Math.sin(t * 5 + 1) * 8, yr + Math.cos(t * 6) * 6, -0.55, 0, 900);
}
