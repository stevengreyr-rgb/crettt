// «Look, you can scroll and check every game it gives you.»
// Corte en «Look»: detrás, un carrusel 3D de portadas clásicas que gira; delante, la Switch 2 un poco girada con la
// lista de clásicos bajando en su pantalla. En «every» la lista acelera y el carrusel da un tirón.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estudio, switch3d, biblioteca, reflejo, sombra, velo, vineta, portada3d, PORTADAS, SUELO, ROJO_N } from "../mundo.js";

const f = v.frase(3);
export const desde = f.t("look"), entrada = "corte";
const { suave, tramo } = k;
const Tsc = f.t("scroll"), Tev = f.t("every");
export const golpes = [Tev];
const CAM = k.mira([0, 2.2, -1], [0, 0.9, 12]);

function carrusel(g, imgs, giro) {
  const n = 16, R = 9, c0 = [0, 0, 24], items = [];
  for (let i = 0; i < n; i++) {
    const a = giro + (i / n) * Math.PI * 2;
    if (Math.cos(a) < -0.2) continue;
    items.push({ z: c0[2] - Math.cos(a) * R, C: [Math.sin(a) * R, 2.6, c0[2] - Math.cos(a) * R], Rv: [Math.cos(a) * 1.05, 0, Math.sin(a) * 1.05], i, front: Math.cos(a) });
  }
  items.sort((a, b) => b.z - a.z);
  for (const it of items) portada3d(g, CAM, imgs[it.i % 24], it.C, it.Rv, [0, 1.4, 0], 0.35 + 0.65 * Math.max(0, it.front));
}

export function dibuja(g, t) {
  const s = t - desde;
  estudio(g, t, ROJO_N, 1);
  const tiron = suave(tramo(t, Tev, Tev + 0.7));
  carrusel(g, PORTADAS("retro"), -s * 0.35 - tiron * 1.2);
  const scroll = Math.max(0, s - 0.3) * 260 + 900 * suave(tramo(t, Tsc, Tsc + 0.9)) + 1400 * tiron;
  const esc = 0.95, cx = 540, cy = 1070 + 10 * Math.sin(s * 1.6), yaw = -0.2 + 0.05 * Math.sin(s * 0.8);
  const pant = (gg, pw, ph) => biblioteca(gg, pw, ph, t, scroll, "nin", 7 + Math.floor(scroll / 400));
  reflejo(g, SUELO + 60, 260, (gg) => switch3d(gg, cx, cy + 60, esc, yaw, pant, -0.04), 0.25);
  sombra(g, cx, SUELO + 60, 900 * esc);
  switch3d(g, cx, cy, esc, yaw, pant, -0.04);
  vineta(g); velo(g, 0.65);
  sombraSubtitulos(g, t);
}
