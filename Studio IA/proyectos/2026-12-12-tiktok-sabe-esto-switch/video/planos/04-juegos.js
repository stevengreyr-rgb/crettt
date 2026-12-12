// Frase 4: «Three: your old Switch games still work on it. Your games come with you.»
// TIP 3/4. La Switch 2 sobre su pedestal. En «old» llegan volando cuatro tarjetas de juego de antes, una tras otra,
// y cada una entra por arriba de la consola con un visto verde. En «come with you» las tarjetas giran en órbita
// alrededor de la consola y sale «YOUR LIBRARY: SAVED».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { arena, pedestal, consola, juego, aura, cartucho, visto, logro, velo, flash, estallido, marcador, cartel, CIAN, VERDE, ORO } from "../mundo.js";
const f = v.frase(4);
export const desde = f.t("three");
export const entrada = "corte";
const { tramo, suave, entra, mez } = k;
const Told = f.t("old"), Twork = f.t("work"), Tcome = f.t("come");
export const golpes = [desde, Told, Twork, Tcome];
const CARTAS = [["#e0303a", "KART"], ["#2a8aff", "QUEST"], ["#30c060", "PARTY"], ["#ff9a20", "SPORT"]];

export function dibuja(g, t) {
  arena(g, t, { col1: "60,255,140", col2: CIAN });
  pedestal(g, 540, 1320, 640, t, VERDE);
  aura(g, 540, 1160, 480, VERDE, 0.6);
  consola(g, 540, 1170 + 8 * Math.sin(t * 2), 0.6, 0, { yaw: 0.15 * Math.sin(t * 0.9), pantalla: (gg, w, h) => juego(gg, w, h, t, 1) });
  const orb = suave(tramo(t, Tcome - 0.2, Tcome + 0.6));
  CARTAS.forEach(([col, et], i) => {
    const t0 = Told + i * 0.32, u = tramo(t, t0, t0 + 0.55);
    if (u <= 0) return;
    // vuela desde un lado hasta su sitio en fila, arriba de la consola
    const lado = i % 2 ? 1 : -1, xf = 225 + i * 210, yf = 830;
    let x = mez(540 + lado * 700, xf, entra(u)), y = mez(700, yf, entra(u)), giro = (1 - entra(u)) * lado * 1.2, yaw = (1 - u) * 3;
    if (orb > 0) { const a = t * 1.6 + i * Math.PI / 2; x = mez(x, 540 + Math.cos(a) * 430, orb); y = mez(y, 1080 + Math.sin(a) * 150, orb); yaw = mez(yaw, Math.sin(a) * 0.9, orb); giro = mez(giro, 0, orb); }
    const atras = orb > 0.5 && Math.sin(t * 1.6 + i * Math.PI / 2) < 0;
    g.save(); if (atras) g.globalAlpha *= 0.55;
    cartucho(g, x, y, 170, col, et, yaw, giro);
    g.restore();
    visto(g, x + 60, y - 85, 34, tramo(t, t0 + 0.5, t0 + 0.75) * (1 - orb));
    estallido(g, xf, yf, tramo(t, t0 + 0.45, t0 + 1.0), VERDE, 12, i + 3, 180);
  });
  cartel(g, "WORKS ON SWITCH 2", 540, 1500, 56, tramo(t, Twork, Twork + 0.3) * (1 - orb), VERDE);
  logro(g, "YOUR LIBRARY: SAVED", tramo(t, Tcome, Tcome + 2.6), 1520, ORO);
  flash(g, tramo(t, Tcome, Tcome + 0.25), "120,255,180", 0.3);
  velo(g, 0.5);
  marcador(g, 3, 4, 1, 600, "TIP", k.pulso(t, desde + 0.3, 0.25));
  sombraSubtitulos(g, t);
}
