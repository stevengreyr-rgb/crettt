// «If you've been looking for a Switch 2, or any console...»
// Estudio blanco. La cámara pasa disparada de lado por una fila de consolas encendidas (Portal, Switch 2), con estela;
// frena en seco en la Switch 2 en «Switch 2» y se enciende un foco. «or any console»: la cámara se aleja y se ve la
// fila. Antes del corte en «this», reposa.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { consola, portal, juego, juegoPS, estudio, sombraB, reflejoB, destello, SUELO_B } from "../mundo.js";

export const desde = 0;
const { suave, tramo, mez, pulso } = k;
const f1 = v.frase(1);
const Tsw = f1.t("switch"), Tor = f1.t("or"), Tcon = f1.t("console");
const TFRENO = Tsw + 0.25;
export const golpes = [TFRENO];

const HERO = 6, FILA = ["portal", "sw", "portal", "sw", "portal", "portal", "hero", "sw"];

function item(g, tipo, x, z, t, piso) {
  if (tipo === "portal") { const w = 860 * z; portal(g, x, piso - (1130 - 571) * w / 3198, w, { pantalla: (g, w, h) => juegoPS(g, w, h, t) }); }
  else { const e = 0.82 * z; consola(g, x, piso - 215 * e, e, 0, { pantalla: (g, w, h) => juego(g, w, h, tipo === "hero" ? t : t + 3) }); }
}

export function dibuja(g, t) {
  const u = tramo(t, 0, TFRENO), S0 = 1150;
  const camX = -4.2 * S0 * Math.pow(1 - u, 3);
  const vel = 3 * 4.2 * S0 * Math.pow(1 - u, 2) / TFRENO;
  const lejos = suave(tramo(t, Tor - 0.05, Tcon + 0.3));
  const z = mez(1, 0.55, lejos), S = mez(S0, 900, lejos);
  const piso = mez(SUELO_B, 1330, lejos);
  const foc = suave(tramo(t, TFRENO - 0.05, TFRENO + 0.25));
  estudio(g, t, 0.7 + 0.3 * foc);
  const visibles = [];
  for (let i = 0; i < FILA.length; i++) { const x = 540 + ((i - HERO) * S - camX) * z; if (x > -800 && x < 1880) visibles.push([i, x]); }
  const todos = (gg) => { for (const [i, x] of visibles) item(gg, FILA[i], x, z, t, piso); };
  reflejoB(g, piso, 320, todos);
  for (const [i, x] of visibles) {
    sombraB(g, x, piso, 900 * z);
    if (vel > 400) { const n = 4, paso = Math.min(170, vel / 30) / n; for (let j = n; j >= 1; j--) { g.save(); g.globalAlpha *= 0.1; item(g, FILA[i], x + j * paso, z, t, piso); g.restore(); } }
    item(g, FILA[i], x, z, t, piso);
  }
  destello(g, 540, piso - 10, 0.4 * pulso(t, TFRENO, 0.2));
  sombraSubtitulos(g, t);
}
