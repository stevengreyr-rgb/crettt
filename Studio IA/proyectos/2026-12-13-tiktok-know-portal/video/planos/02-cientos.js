// «With PlayStation Plus Premium, you get hundreds of games you can stream right on it.»
// Corte en «With»: la cámara de frente al Portal. De su pantalla salen volando portadas de juegos en 3D hacia la
// cámara (un túnel que pasa a los lados). En «hundreds» el chorro se dispara y cae «HUNDREDS OF GAMES».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estudio, portal3d, juegoPS, reflejo, sombra, rotulo, velo, vineta, portada3d, PORTADAS, SUELO, PORTAL_BAJO } from "../mundo.js";

const f = v.frase(2);
export const desde = f.t("with"), entrada = "corte";
const { suave, tramo, mez } = k;
const Thu = f.t("hundreds"), Tst = f.t("stream");
export const golpes = [Thu];
const CAM = k.mira([0, 0, 0], [0, 0, 1]);
const N = 56, r = k.azar(5), TUBO = Array.from({ length: N }, (_, i) => ({ a: r() * Math.PI * 2, rad: 1.3 + r() * 1.6, f: r(), img: i % 24, giro: (r() - 0.5) * 0.6 }));

export function dibuja(g, t) {
  const s = t - desde, w = mez(780, 900, suave(tramo(t, desde, Tst)));
  const cx = 540, cy = 1010;
  estudio(g, t, "40,110,255", 1);
  const pant = (gg, pw, ph) => juegoPS(gg, pw, ph, t, 1.6);
  reflejo(g, SUELO, 300, (gg) => portal3d(gg, cx, cy + 30, w, 0.08 * Math.sin(s), { pantalla: pant }));
  sombra(g, cx, SUELO, w * 0.9);
  portal3d(g, cx, cy, w, 0.08 * Math.sin(s), { pantalla: pant });
  // el túnel de portadas: salen del centro de la pantalla y vienen hacia la cámara
  const fin = v.frase(3).t("look"), imgs = PORTADAS("moderno"), on = tramo(t, desde + 0.15, desde + 0.6) * (1 - suave(tramo(t, fin - 0.7, fin - 0.15)));
  const vel = 0.35 + 0.9 * suave(tramo(t, Thu - 0.1, Thu + 0.4));
  const sel = [];
  for (const p of TUBO) {
    const fase = (p.f + s * vel * 0.5) % 1;          // 0 lejos (en la pantalla) .. 1 pasando la cámara
    const z = mez(30, 1.2, fase), ex = mez(0.05, 1, fase ** 0.7);
    const C = [Math.cos(p.a) * p.rad * ex * 1.2, -0.25 + Math.sin(p.a) * p.rad * ex * 0.9, z];
    sel.push({ z, p, C, fase });
  }
  sel.sort((a, b) => b.z - a.z);
  for (const { z, p, C, fase } of sel) {
    if (s * vel * 0.5 + p.f < 1 && fase < p.f) continue;   // al principio solo salen las que ya han nacido
    const P = k.proyecta(CAM, C); const alto = P ? k.tramo(P.y - k.tamano(0.6, P.z), 440, 620) : 0;
    const al = alto * on * Math.min(1, fase * 6) * Math.min(1, (1 - fase) * 5);
    const c = Math.cos(p.giro), sn = Math.sin(p.giro);
    portada3d(g, CAM, imgs[p.img], C, [0.3 * c, 0.3 * sn, 0], [-0.4 * sn, 0.4 * c, 0], al);
  }
  rotulo(g, "HUNDREDS OF GAMES", 540, 1420, 88, "azul", tramo(t, Thu, Thu + 0.3));
  vineta(g); velo(g, 0.6);
  sombraSubtitulos(g, t);
}
