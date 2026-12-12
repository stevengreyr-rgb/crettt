// «At full price, together, that's almost $700. Impossible... right?»
// Corte. Dos etiquetas grises de precio completo caen ($499.99 y $199) y en «together» se juntan en una sola que
// suma hasta «$698.99» en «$700». Debajo, una barra: el presupuesto ($550) frente al total, que se pasa en rojo. En
// «Impossible» un sello rojo «IMPOSSIBLE?» se estampa; en «right?» todo se ladea, dudoso.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { plato, hud, etiqueta, texto3d } from "../mundo.js";

const f = v.frase(2);
export const desde = f.t("at"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tfull = f.t("full"), Ttog = f.t("together"), T700 = f.t("700"), Timp = f.t("impossible"), Tright = f.t("right");
export const golpes = [Tfull + 0.2, T700, Timp + 0.05];

export function dibuja(g, t) {
  plato(g, t, 0.5, 540, 1000, "255,80,60");
  hud(g, t, 1);
  const lad = 0.06 * suave(tramo(t, Tright - 0.1, Tright + 0.3));
  g.save(); g.translate(540, 1100); g.rotate(lad); g.translate(-540, -1100);
  const e = entra(tramo(t, desde, Tfull + 0.25)), junta = suave(tramo(t, Ttog, T700));
  if (junta < 1) {
    g.save(); g.globalAlpha *= 1 - junta;
    etiqueta(g, mez(300, 540, junta), mez(-200, 900, e), 0.62, "$499.99", -0.08, "#6b7079");
    etiqueta(g, mez(790, 540, junta), mez(-300, 920, e), 0.62, "$199", 0.06, "#6b7079");
    g.restore();
  }
  if (junta > 0) { const tot = mez(0, 698.99, junta); etiqueta(g, 540, 910, mez(0.6, 0.95, junta) * (1 + 0.05 * pulso(t, T700 + 0.1, 0.12)), "$" + tot.toFixed(2), -0.04, "#ff3b30"); }
  // la barra
  const b = entra(tramo(t, Ttog, Ttog + 0.4));
  if (b > 0) {
    g.save(); g.globalAlpha *= b;
    const X = 140, W = 800, Y = 1220;
    g.fillStyle = "rgba(255,255,255,0.12)"; k.redondo(g, X, Y, W, 50, 25); g.fill();
    const tot = mez(0, 698.99, junta), lleno = Math.min(tot, 550) / 698.99, pasa = Math.max(0, tot - 550) / 698.99;
    g.fillStyle = "#ffd400"; k.redondo(g, X, Y, W * lleno, 50, 25); g.fill();
    if (pasa > 0) { g.fillStyle = "#ff3b30"; g.fillRect(X + W * lleno, Y, W * pasa, 50); }
    g.fillStyle = "#fff"; g.fillRect(X + W * 550 / 698.99 - 3, Y - 20, 6, 90);
    g.font = "800 36px Figtree"; g.textAlign = "center"; g.fillText("$550", X + W * 550 / 698.99, Y + 115);
    g.restore();
  }
  const s = entra(tramo(t, Timp, Timp + 0.12));
  if (s > 0) {
    g.save(); g.translate(540, 1050); g.rotate(-0.15); g.scale(mez(2.4, 1, s), mez(2.4, 1, s)); g.globalAlpha *= s;
    g.font = "900 110px Figtree"; const w = g.measureText("IMPOSSIBLE?").width + 80;
    g.strokeStyle = "#ff3b30"; g.lineWidth = 14; k.redondo(g, -w / 2, -90, w, 180, 24); g.stroke();
    g.fillStyle = "#ff3b30"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("IMPOSSIBLE?", 0, 6);
    g.restore();
  }
  g.restore();
  sombraSubtitulos(g, t);
}
