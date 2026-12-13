// «With Nintendo Switch Online, you get a whole library of classic games included.»
// Corte en «With»: la Switch 2 de frente. De su pantalla salen volando portadas pixeladas de juegos clásicos en 3D
// hacia la cámara. En «classic» el chorro se dispara y cae «CLASSIC GAMES»; en «included», «INCLUDED» debajo.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estudio, switch3d, juego, reflejo, sombra, rotulo, velo, vineta, portada3d, PORTADAS, SUELO, SW_BAJO, ROJO_N } from "../mundo.js";

const f = v.frase(2);
export const desde = f.t("with"), entrada = "corte";
const { suave, tramo, mez } = k;
const Tcl = f.t("classic"), Tin = f.t("included"), Tli = f.t("library");
export const golpes = [Tcl, Tin];
const CAM = k.mira([0, 0, 0], [0, 0, 1]);
const N = 56, r = k.azar(7), TUBO = Array.from({ length: N }, (_, i) => ({ a: r() * Math.PI * 2, rad: 1.3 + r() * 1.6, f: r(), img: i % 24, giro: (r() - 0.5) * 0.6 }));

export function dibuja(g, t) {
  const s = t - desde, esc = mez(0.82, 0.92, suave(tramo(t, desde, Tin)));
  const cx = 540, cy = 1010;
  estudio(g, t, ROJO_N, 1);
  const pant = (gg, pw, ph) => juego(gg, pw, ph, t, 1.6);
  reflejo(g, SUELO, 300, (gg) => switch3d(gg, cx, cy + 30, esc, 0.08 * Math.sin(s), pant));
  sombra(g, cx, SUELO, 900 * esc);
  switch3d(g, cx, cy, esc, 0.08 * Math.sin(s), pant);
  const fin = v.frase(3).t("look"), imgs = PORTADAS("retro");
  const on = tramo(t, desde + 0.15, desde + 0.6) * (1 - suave(tramo(t, fin - 0.7, fin - 0.15)));
  const vel = 0.35 + 0.9 * suave(tramo(t, Tcl - 0.1, Tcl + 0.4));
  const sel = [];
  for (const p of TUBO) {
    const fase = (p.f + s * vel * 0.5) % 1, z = mez(30, 1.2, fase), ex = mez(0.05, 1, fase ** 0.7);
    sel.push({ z, p, fase, C: [Math.cos(p.a) * p.rad * ex * 1.2, -0.25 + Math.sin(p.a) * p.rad * ex * 0.9, z] });
  }
  sel.sort((a, b) => b.z - a.z);
  for (const { p, C, fase } of sel) {
    if (s * vel * 0.5 + p.f < 1 && fase < p.f) continue;
    const P = k.proyecta(CAM, C), alto = P ? tramo(P.y - k.tamano(0.6, P.z), 440, 620) : 0;
    const al = alto * on * Math.min(1, fase * 6) * Math.min(1, (1 - fase) * 5);
    const c = Math.cos(p.giro), sn = Math.sin(p.giro);
    portada3d(g, CAM, imgs[p.img], C, [0.3 * c, 0.3 * sn, 0], [-0.4 * sn, 0.4 * c, 0], al);
  }
  rotulo(g, "CLASSIC GAMES", 540, 1390, 100, "rojo", tramo(t, Tcl, Tcl + 0.3));
  rotulo(g, "INCLUDED", 540, 1510, 70, "blanco", tramo(t, Tin, Tin + 0.3));
  vineta(g); velo(g, 0.6);
  sombraSubtitulos(g, t);
}
