// «Two consoles for barely more than one at full price.»
// Corte. Dos columnas que crecen desde abajo: a la izquierda «1 console, full price» ($499.99, gris, con la Switch
// encima); a la derecha «2 consoles» ($543.99, amarillo, con la Switch y el Portal). En «barely» las dos casi a la
// misma altura, y en «full price» una llave marca la diferencia: «+$44».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { plato, consola, juego, portal, juegoPS, texto3d, nieve, titulo, ciudad } from "../mundo.js";

const f = v.frase(9);
export const desde = f.t("two"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tbar = f.t("barely"), Tfull = f.t("full");
export const golpes = [desde + 0.3, Tbar, Tfull];

export function dibuja(g, t) {
  plato(g, t, 0.7);
  const base = 1420, esc = 1.25;    // px por dólar ×
  const crece = entra(tramo(t, desde, Tbar + 0.3));
  const cols = [[300, 499.99, "#6b7079", "1 CONSOLE", "FULL PRICE"], [780, 543.99, "#ffd400", "2 CONSOLES", "HERE"]];
  for (const [x, val, col, l1, l2] of cols) {
    const h = val * esc * crece, top = base - h;
    const gr = g.createLinearGradient(0, top, 0, base); gr.addColorStop(0, col); gr.addColorStop(1, k.mezColor(col, "#000000", 0.5));
    g.fillStyle = gr; k.redondo(g, x - 150, top, 300, h, 24); g.fill();
    g.fillStyle = col === "#ffd400" ? "#111" : "#fff"; g.font = "900 56px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
    if (crece > 0.5) { g.fillText("$" + (val * Math.min(1, (crece - 0.5) * 2)).toFixed(2), x, top + 60); g.font = "800 36px Figtree"; g.fillText(l1, x, base - 90); g.fillText(l2, x, base - 45); }
    if (x < 540) consola(g, x, top - 110, 0.3, 0, { pantalla: (gg, w, h2) => nieve(gg, w, h2, t) });
    else { consola(g, x - 30, top - 160, 0.26, -0.08, { pantalla: (gg, w, h2) => titulo(gg, w, h2, t) }); portal(g, x + 40, top - 70, 300, { giro: 0.08, pantalla: (gg, w, h2) => ciudad(gg, w, h2, t, { paleta: "atardecer" }) }); }
  }
  const d = entra(tramo(t, Tfull - 0.1, Tfull + 0.25));
  if (d > 0) {
    const y1 = base - 499.99 * esc, y2 = base - 543.99 * esc;
    g.strokeStyle = "#fff"; g.lineWidth = 6; g.beginPath(); g.moveTo(470, y1); g.lineTo(610, y1); g.moveTo(540, y1); g.lineTo(540, y2); g.moveTo(470, y2 + 0); g.lineTo(610, y2); g.stroke();
    texto3d(g, "+$44", 540, y2 - 70, 80 * d, { cara: ["#ffffff", "#d0ffe0"], canto: "#0f5a2a" });
  }
  sombraSubtitulos(g, t);
}
