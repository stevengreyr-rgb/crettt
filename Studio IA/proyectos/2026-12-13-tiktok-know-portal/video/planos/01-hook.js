// «If you're thinking about buying a PS Portal... know this first.»
// Estudio oscuro con halo azul. El PS Portal entra girando en 3D desde un lado mientras la cámara se acerca; en
// «Portal» se para de frente (brillo que barre el cristal). En «first» cae el rótulo 3D «BEFORE YOU BUY» debajo.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estudio, portal3d, juegoPS, reflejo, sombra, rotulo, velo, vineta, flash, SUELO, PORTAL_BAJO } from "../mundo.js";

export const desde = 0;
const { suave, tramo, mez, entra } = k;
const f = v.frase(1), Tpo = f.t("portal"), Tfi = f.t("first");
export const golpes = [Tpo, Tfi];

export function dibuja(g, t) {
  const u = entra(tramo(t, 0, Tpo + 0.1));
  const yaw = mez(1.0, 0, u) + 0.06 * Math.sin(t * 1.4) * u;
  const w = mez(720, 860, suave(tramo(t, 0, Tfi + 0.6)));
  const cx = mez(700, 540, u), cy = SUELO - PORTAL_BAJO(w) - 30 - 14 * Math.sin(t * 2);
  estudio(g, t, "40,110,255", 0.6 + 0.4 * u, (cx - 540) * 0.5);
  const pant = (gg, pw, ph) => juegoPS(gg, pw, ph, t);
  reflejo(g, SUELO, 300, (gg) => portal3d(gg, cx, cy + 30, w, yaw, { pantalla: pant }));
  sombra(g, cx, SUELO, w * 0.9);
  portal3d(g, cx, cy, w, yaw, { pantalla: pant, brillo: tramo(t, Tpo - 0.1, Tpo + 0.7) });
  rotulo(g, "BEFORE YOU BUY", 540, 1390, 104, "azul", tramo(t, Tfi, Tfi + 0.3));
  flash(g, tramo(t, Tfi, Tfi + 0.25), "120,170,255", 0.35);
  vineta(g); velo(g);
  sombraSubtitulos(g, t);
}
