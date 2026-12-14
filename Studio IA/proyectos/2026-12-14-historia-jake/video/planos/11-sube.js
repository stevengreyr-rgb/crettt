// THE PRICE WENT UP.  Fondo rojo oscuro: la flecha roja se dibuja hacia arriba y golpea en «UP»; tiembla.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, linea, flash, ROJO } from "../mundo.js";
import { caja, flechaSube } from "../escenarios.js";
const f = v.frase(8);
export const desde = f.t("the") - 0.1;
export const entrada = "corte";
const { tramo, suave } = k;
const Tup = f.t("up");
export const golpes = [f.t("price"), Tup];
const tiembla = (t, t0) => 22 * Math.exp(-(((t - t0) / 0.12) ** 2)) * Math.sin(t * 90);
export function dibuja(g, t) {
  const sh = tiembla(t, Tup + 0.05);
  g.save(); g.translate(sh, sh * 0.4);
  fondo(g, t, "negro", 540, 1100);
  g.fillStyle = "rgba(160,0,20,0.35)"; g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = "rgba(255,255,255,0.07)"; g.lineWidth = 2;
  for (let y = 700; y < 1700; y += 100) { g.beginPath(); g.moveTo(80, y); g.lineTo(1000, y); g.stroke(); }
  caja(g, 220, 1720, 200);
  flechaSube(g, suave(tramo(t, f.t("price") - 0.1, Tup + 0.1)), 300, 1520, 920, 760);
  g.restore();
  linea(g, [["THE", f.t("the")], ["PRICE", f.t("price")]], 540, 300, 140, t, { borde: "#3a0008" });
  linea(g, [["WENT", f.t("went")], ["UP.", Tup, ROJO]], 540, 490, 190, t, { borde: "#3a0008" });
  flash(g, tramo(t, Tup, Tup + 0.2), "255,60,60", 0.45);
  vineta(g, 1.2);
}
