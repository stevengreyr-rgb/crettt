// «A lot of you keep asking me: does it play my old Switch games? Can you play Fortnite?»
// Corte en «A»: la Switch 2 más lejos, abajo, con interrogaciones 3D flotando. En «old» entra girando la tarjeta
// «OLD GAMES?»; en «Fortnite», «FORTNITE?» debajo.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estudio, switch3d, juego, reflejo, sombra, velo, vineta, tarjeta, interroga, SUELO, SW_BAJO, ROJO_N } from "../mundo.js";

const f = v.frase(4);
export const desde = f.t("a"), entrada = "corte";
const { tramo, mez, entra, suave } = k;
const Tol = f.t("old"), Tfo = f.t("fortnite");
export const golpes = [Tol, Tfo];
const r = k.azar(23), MARCAS = Array.from({ length: 9 }, () => ({ x: 80 + r() * 920, y: 560 + r() * 760, px: 70 + r() * 110, ph: r() * 6, z: r() }));

export function dibuja(g, t) {
  const s = t - desde;
  estudio(g, t, ROJO_N, 0.9);
  for (const m of MARCAS) interroga(g, m.x + 20 * Math.sin(t * 0.7 + m.ph), m.y + 25 * Math.sin(t + m.ph), m.px * (0.6 + 0.4 * m.z), t * 0.8 + m.ph, 0.25 + 0.35 * m.z * tramo(s, 0, 0.6), "#ff6a78");
  const esc = 0.66, cx = 540, cy = SUELO - SW_BAJO(esc) - 40 + 8 * Math.sin(s * 1.8), yaw = 0.12 * Math.sin(s * 0.9);
  const pant = (gg, pw, ph) => juego(gg, pw, ph, t);
  reflejo(g, SUELO, 260, (gg) => switch3d(gg, cx, cy + 40, esc, yaw, pant));
  sombra(g, cx, SUELO, 900 * esc);
  switch3d(g, cx, cy + mez(80, 0, suave(tramo(s, 0, 0.5))), esc, yaw, pant);
  const a = entra(tramo(t, Tol - 0.05, Tol + 0.35)), b = entra(tramo(t, Tfo - 0.05, Tfo + 0.35));
  tarjeta(g, "OLD GAMES?", mez(1300, 540, a), 700, 112, mez(1.3, 0, a) + 0.08 * Math.sin(t * 1.3), "255,70,90", 0, a * 1.5);
  tarjeta(g, "FORTNITE?", mez(-260, 540, b), 930, 112, mez(-1.3, 0, b) - 0.08 * Math.sin(t * 1.2), "60,140,255", 0, b * 1.5);
  vineta(g); velo(g, 0.6);
  sombraSubtitulos(g, t);
}
