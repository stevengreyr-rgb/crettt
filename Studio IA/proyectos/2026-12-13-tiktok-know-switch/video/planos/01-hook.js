// «If you're thinking about buying a Switch 2... know this first.»
// Estudio oscuro con halo rojo. La Switch 2 entra girando en 3D mientras la cámara se acerca; en «Switch» queda de
// frente. En «first» cae el rótulo 3D «BEFORE YOU BUY» debajo.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estudio, switch3d, juego, reflejo, sombra, rotulo, velo, vineta, flash, SUELO, SW_BAJO, ROJO_N } from "../mundo.js";

export const desde = 0;
const { suave, tramo, mez, entra } = k;
const f = v.frase(1), Tsw = f.t("switch"), Tfi = f.t("first");
export const golpes = [Tsw, Tfi];

export function dibuja(g, t) {
  const u = entra(tramo(t, 0, Tsw + 0.3));
  const yaw = mez(1.1, 0, u) + 0.07 * Math.sin(t * 1.4) * u;
  const esc = mez(0.72, 0.9, suave(tramo(t, 0, Tfi + 0.6)));
  const cx = mez(700, 540, u), cy = SUELO - SW_BAJO(esc) - 30 - 14 * Math.sin(t * 2);
  estudio(g, t, ROJO_N, 0.6 + 0.4 * u, (cx - 540) * 0.5);
  const pant = (gg, pw, ph) => juego(gg, pw, ph, t);
  reflejo(g, SUELO, 300, (gg) => switch3d(gg, cx, cy + 30, esc, yaw, pant));
  sombra(g, cx, SUELO, 900 * esc);
  switch3d(g, cx, cy, esc, yaw, pant);
  rotulo(g, "BEFORE YOU BUY", 540, 1390, 104, "rojo", tramo(t, Tfi, Tfi + 0.3));
  flash(g, tramo(t, Tfi, Tfi + 0.25), "255,120,120", 0.3);
  vineta(g); velo(g);
  sombraSubtitulos(g, t);
}
