// SAVING FOR ONE TOO? IT'S ON SALE RIGHT NOW.  Morado: Jake señala a la cámara; las cuatro consolas caen detrás.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, linea, rejilla, latigo } from "../mundo.js";
import { jake } from "../jake.js";
const f = v.frase(14);
export const desde = f.t("saving") - 0.1;
export const entrada = "corte";
const { tramo, mez, entra } = k;
const Tit = f.t("its");
export const golpes = [f.t("too"), f.t("sale")];
export function dibuja(g, t) {
  fondo(g, t, "morado", 540, 1000);
  g.save(); g.translate(0, 120);
  rejilla(g, t, (i) => tramo(t, Tit + i * 0.1, Tit + 0.4 + i * 0.1));
  g.restore();
  const u = entra(tramo(t, desde, desde + 0.35)), sale = entra(tramo(t, Tit - 0.1, Tit + 0.3));
  jake(g, 540, mez(2600, 1900, u) + sale * 1600, mez(1.6, 1.6, u), { cara: "feliz", brazoD: 1.6 + 0.1 * Math.sin(t * 8), mira: 0 });
  linea(g, [["SAVING", f.t("saving")], ["FOR", f.t("for")]], 540, 280, 125, t, { sale: tramo(t, Tit - 0.15, Tit) });
  linea(g, [["ONE", f.t("one"), "#ffd23f"], ["TOO?", f.t("too"), "#ffd23f"]], 540, 450, 170, t, { sale: tramo(t, Tit - 0.15, Tit) });
  linea(g, [["IT'S", Tit], ["ON", f.t("on")], ["SALE", f.t("sale"), "#ffd23f"]], 540, 300, 140, t);
  linea(g, [["RIGHT", f.t("right")], ["NOW!", f.t("now"), "#ffd23f"]], 540, 470, 140, t);
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  vineta(g, 0.8);
}
