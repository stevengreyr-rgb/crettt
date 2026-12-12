// «And almost all your old Switch games still play here.»
// El vacío de neón: la consola un poco desde arriba; un cartucho viejo cae girando desde arriba y entra de golpe en su
// ranura (arriba a la izquierda) en «Switch»; en «play» la pantalla se enciende con un destello y el juego arranca.
import * as k from "#kit";
import { v } from "#voz";
import { consola, fondoNeon, juego, suelo, bokeh, tarjeta, destello, MM } from "../mundo.js";

const f = v.frase(11);
export const desde = f.t("and"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T = { old: f.t("old"), sw: f.t("switch"), play: f.t("play"), fin: v.frase(12).inicio };
export const momentos = { entra: T.sw + 0.05, enciende: T.play };

export function dibuja(g, t) {
  fondoNeon(g, t, 1); suelo(g, 1400, t); bokeh(g, t, 0, -t * 20, 0);
  const esc = 0.95, cx = 540, cy = 1060, s = esc * MM;
  const sx = cx - 60 * s, sy = cy - 58 * s;            // la ranura, en el canto de arriba
  const on = suave(tramo(t, T.play - 0.05, T.play + 0.25));
  // el cartucho: cae girando y entra hasta la mitad
  const d = tramo(t, desde, T.sw + 0.05);
  const y = mez(150, sy - 40, d * d), giro = mez(5.5, 0, entra(d));
  const w = mez(380, 170, entra(d));
  g.save(); g.beginPath(); g.rect(0, 0, 1080, sy + 2); g.clip();
  tarjeta(g, mez(cx + 200, sx, entra(d)), y, w, giro, "#c8102e", "", true);
  g.restore();
  consola(g, cx, cy, esc, 0, { suelo: 1400, pantalla: (g, w, h) => { if (on <= 0) { g.fillStyle = "#06070a"; g.fillRect(0, 0, w, h); return; } g.save(); g.globalAlpha *= on; juego(g, w, h, t); g.restore(); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,255,255,${0.7 * pulso(t, T.play + 0.03, 0.08)})`; g.fillRect(0, 0, w, h); g.restore(); } });
  // la ranura
  g.fillStyle = "#020203"; k.redondo(g, sx - 70, sy - 6, 140, 12, 4); g.fill();
  if (t > T.sw) k.brillo(g, sx, sy, 360, "blanca", 0.6 * pulso(t, T.sw + 0.07, 0.12));
  destello(g, cx, cy, 0.6 * pulso(t, T.play + 0.06, 0.15));
}
