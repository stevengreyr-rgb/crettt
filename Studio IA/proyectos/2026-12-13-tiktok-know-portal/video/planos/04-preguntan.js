// «A lot of you keep asking me: can you play Fortnite? Can you play Roblox?»
// Corte en «A»: el Portal más lejos, abajo, y alrededor flotan interrogaciones 3D. En «Fortnite» entra girando la
// tarjeta «FORTNITE?»; en «Roblox», la tarjeta «ROBLOX?» debajo.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estudio, portal3d, juegoPS, reflejo, sombra, velo, vineta, tarjeta, interroga, SUELO, PORTAL_BAJO } from "../mundo.js";

const f = v.frase(4);
export const desde = f.t("a"), entrada = "corte";
const { tramo, mez, entra, suave } = k;
const Tfo = f.t("fortnite"), Tro = f.t("roblox");
export const golpes = [Tfo, Tro];
const r = k.azar(21), MARCAS = Array.from({ length: 9 }, () => ({ x: 80 + r() * 920, y: 560 + r() * 760, px: 70 + r() * 110, ph: r() * 6, z: r() }));

export function cartas(g, t, ok = 0) {
  const a = entra(tramo(t, Tfo - 0.05, Tfo + 0.35)), b = entra(tramo(t, Tro - 0.05, Tro + 0.35));
  tarjeta(g, "FORTNITE?", mez(1300, 540, a), 700, 112, mez(1.3, 0, a) + 0.08 * Math.sin(t * 1.3), "60,140,255", ok, a * 1.5);
  tarjeta(g, "ROBLOX?", mez(-260, 540, b), 930, 112, mez(-1.3, 0, b) - 0.08 * Math.sin(t * 1.2), "255,70,90", ok, b * 1.5);
}

export function dibuja(g, t) {
  const s = t - desde;
  estudio(g, t, "40,110,255", 0.9);
  for (const m of MARCAS) interroga(g, m.x + 20 * Math.sin(t * 0.7 + m.ph), m.y + 25 * Math.sin(t + m.ph), m.px * (0.6 + 0.4 * m.z), t * 0.8 + m.ph, 0.25 + 0.35 * m.z * tramo(s, 0, 0.6));
  const w = 640, cx = 540, cy = SUELO - PORTAL_BAJO(w) - 40 + 8 * Math.sin(s * 1.8), yaw = 0.12 * Math.sin(s * 0.9);
  const pant = (gg, pw, ph) => juegoPS(gg, pw, ph, t);
  reflejo(g, SUELO, 260, (gg) => portal3d(gg, cx, cy + 40, w, yaw, { pantalla: pant }));
  sombra(g, cx, SUELO, w * 0.9);
  portal3d(g, cx, cy + mez(80, 0, suave(tramo(s, 0, 0.5))), w, yaw, { pantalla: pant });
  cartas(g, t);
  vineta(g); velo(g, 0.6);
  sombraSubtitulos(g, t);
}
