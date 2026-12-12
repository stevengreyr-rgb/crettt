// «...on the table, with its stand...»
// Una mesa de madera: la consola baja de pie sobre la mesa con su soporte y en «stand» los controles saltan y caen
// delante, sobre la madera.
import * as k from "#kit";
import { v } from "#voz";
import { consola, control, juego, mesa, MM } from "../mundo.js";

export const desde = v.t("on", 2) - 0.02, entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tst = v.frase(6).t("stand");
export const momentos = { posa: desde + 0.3, saltan: Tst, caen: Tst + 0.42 };

export function dibuja(g, t) {
  const fg = g.createLinearGradient(0, 0, 0, 1300); fg.addColorStop(0, "#140c26"); fg.addColorStop(1, "#2a1838");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1300);
  k.brillo(g, 540, 900, 1400, "blanca", 0.12);
  const yM = 1250; mesa(g, yM);
  const u = entra(tramo(t, desde, desde + 0.3));
  const esc = 0.78, alto = 116 * MM * esc;
  const cy = mez(yM - alto / 2 - 300, yM - alto / 2 - 18, u);
  // la sombra en la mesa
  g.save(); g.globalAlpha *= 0.5 * u; g.fillStyle = "#000"; g.beginPath(); g.ellipse(540, yM + 14, 400, 18, 0, 0, Math.PI * 2); g.fill(); g.restore();
  const sueltos = t > Tst;
  consola(g, 540, cy, esc, 0, { sinL: sueltos, sinR: sueltos, pantalla: (g, w, h) => juego(g, w, h, t) });
  // el soporte, asomando por detrás
  if (sueltos || true) { g.fillStyle = "#0a0b0e"; g.fillRect(470, yM - 8, 140, 10); }
  // los controles: saltan y caen tumbados delante
  if (sueltos) {
    const d = tramo(t, Tst, Tst + 0.42);
    for (const [lado, x1] of [["L", 300], ["R", 780]]) {
      const x0 = 540 + (lado === "L" ? -1 : 1) * (100 + 18) * MM * esc;
      const x = mez(x0, x1, d), y = mez(cy, yM + 100, d) - Math.sin(Math.PI * d) * 220;
      const giro = mez(0, lado === "L" ? -Math.PI / 2 : Math.PI / 2, suave(d));
      g.save(); g.translate(x, y); g.rotate(giro); g.scale(MM * esc, MM * esc); g.translate(-18, 0); control(g, lado, {}); g.restore();
    }
  }
}
