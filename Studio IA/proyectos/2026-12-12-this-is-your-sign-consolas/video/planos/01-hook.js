// «If you've been looking for a Switch 2, or any console... this is your sign. Today, the Nintendo Switch 2 is 25% off.»
// El estudio, una sola cámara que corre de lado por una fila de consolas encendidas.
// - Fotograma 0: la cámara pasa disparada por consolas (Portal, Switch) con estela; frena en seco en la Switch 2
//   en «Switch 2», y se enciende un foco sobre ella.
// - «or any console»: la cámara se aleja y se ve la fila: un PS5 Portal a un lado, otra Switch al otro.
// - «this is your sign»: la cámara vuelve a la Switch 2 (las demás salen del cuadro); un letrero baja colgando y en
//   «sign» se enciende su neón.
// - «Today ... 25% off»: la cámara se acerca un poco; en «25%» la etiqueta roja «-25%» cae de golpe delante.
import * as k from "#kit";
import { v } from "#voz";
import { consola, portal, juego, juegoPS, fondoNeon, suelo, bokeh, destello, letrero, etiqueta, foco } from "../mundo.js";

export const desde = 0;
const { suave, tramo, entra, mez, pulso } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tsw = f1.t("switch"), Tor = f1.t("or"), Tcon = f1.t("console"), Tthis = f1.t("this"), Tsign = f1.t("sign");
const Ttoday = f2.t("today"), T25 = f2.t("25%"), FIN = v.frase(3).inicio;
const TFRENO = Tsw + 0.25;                 // cuando la cámara se para en la Switch 2
export const golpes = [TFRENO, Tsign, T25];

const SUELO = 1430, CY = 1225;
const HERO = 6;                             // índice de la Switch 2 en la fila
const FILA = ["portal", "vieja", "portal", "vieja", "portal", "portal", "hero", "vieja"];

function item(g, tipo, x, y, z, t) {
  if (tipo === "portal") portal(g, x, y, 860 * z, { suelo: SUELO, pantalla: (g, w, h) => juegoPS(g, w, h, t) });
  else if (tipo === "vieja") consola(g, x, y, 0.82 * z, 0, { suelo: SUELO, pantalla: (g, w, h) => juego(g, w, h, t + 3) });
  else consola(g, x, y, 0.82 * z, 0, { suelo: SUELO, pantalla: (g, w, h) => juego(g, w, h, t) });
}

export function dibuja(g, t) {
  // la cámara: corre de lado y frena; luego se aleja («or any console») y vuelve («this»)
  const u = tramo(t, 0, TFRENO), S0 = 1150;
  const camX = -4.2 * S0 * Math.pow(1 - u, 3);
  const vel = 3 * 4.2 * S0 * Math.pow(1 - u, 2) / TFRENO;          // px/s
  const lejos = suave(tramo(t, Tor - 0.05, Tcon + 0.3)) * (1 - suave(tramo(t, Tthis - 0.1, Tthis + 0.45)));
  const acerca = suave(tramo(t, Ttoday, T25 + 0.4)) * 0.08;
  const z = mez(1, 0.55, lejos) * (1 + acerca), S = mez(S0, 900, lejos);
  const foc = suave(tramo(t, TFRENO - 0.05, TFRENO + 0.25));

  fondoNeon(g, t, 0.55 + 0.45 * foc);
  suelo(g, SUELO, t);
  bokeh(g, t, 0, -camX * 0.25, 0);
  foco(g, 540, SUELO, foc);

  const cy = mez(CY, 1250, lejos), sueloY = SUELO;
  for (let i = 0; i < FILA.length; i++) {
    const wx = (i - HERO) * S - camX;
    const x = 540 + wx * z;
    if (x < -800 || x > 1880) continue;
    const otros = FILA[i] !== "hero" ? 1 - 0.35 * foc * (1 - lejos) : 1;
    g.save(); g.globalAlpha *= otros;
    // estela mientras la cámara corre
    if (vel > 400) {
      const n = 6, paso = Math.min(160, vel / 30) / n;
      for (let j = n; j >= 1; j--) { g.save(); g.globalAlpha *= 0.16; item(g, FILA[i], x + j * paso, cy, z, t); g.restore(); }
    }
    item(g, FILA[i], x, cy, z, t);
    g.restore();
  }
  // el polvo del frenazo
  destello(g, 540, sueloY - 10, 0.5 * pulso(t, TFRENO, 0.2));

  // el letrero: baja colgando en «this» y se enciende en «sign»
  if (t > Tthis - 0.1) {
    const b = entra(tramo(t, Tthis - 0.1, Tthis + 0.35));
    const d = Math.max(0, t - (Tthis + 0.3));
    const giro = 0.06 * Math.exp(-2.6 * d) * Math.sin(d * 7) * (t > Tthis + 0.3 ? 1 : 0);
    const on = suave(tramo(t, Tsign - 0.02, Tsign + 0.14));
    letrero(g, 540, mez(-420, 545, b), 0.9 * (1 + acerca * 0.5), on, giro);
    destello(g, 540, 700, 0.9 * pulso(t, Tsign + 0.06, 0.18));
  }
  bokeh(g, t, 1, -camX * 0.8, 0);

  // «25%»: la etiqueta cae de golpe delante de la consola
  const q = entra(tramo(t, T25 - 0.08, T25 + 0.18));
  if (q > 0) {
    g.save(); g.globalAlpha *= Math.min(1, q * 2);
    etiqueta(g, 540, 1560, mez(2.6, 1, q) * (1 + 0.05 * pulso(t, T25 + 0.5, 0.15)), "-25%");
    g.restore();
    const o = tramo(t, T25 + 0.1, T25 + 0.8);
    if (o > 0 && o < 1) { g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,90,70,${0.8 * (1 - o)})`; g.lineWidth = 16 * (1 - o) + 2; g.beginPath(); g.ellipse(540, 1560, 320 + o * 600, 140 + o * 260, 0, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  }
}
