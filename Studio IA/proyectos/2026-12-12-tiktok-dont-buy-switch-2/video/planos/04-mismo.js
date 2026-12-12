// «Same console. Same games. Same box... and some people pay way more for it.»
// Corte. Tres Switch 2 idénticas, una en cada «Same» (consola, juego en pantalla, caja), se apilan en columnas iguales
// con un «=» entre ellas. En «pay» sobre la del medio sube una etiqueta de precio que crece y crece en «more» mientras
// vuelan billetes.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { alerta, consola, juego, FOTOS, etiqueta, texto3d, billetes, menu } from "../mundo.js";

const f = v.frase(4);
export const desde = f.t("same"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T1 = f.t("same"), T2 = f.t("same", 2), T3 = f.t("same", 3), Tand = f.t("and"), Tpay = f.t("pay"), Tmore = f.t("more");
export const golpes = [T1 + 0.05, T2 + 0.05, T3 + 0.05, Tpay, Tmore];

export function dibuja(g, t) {
  alerta(g, t, 0.35);
  const sube = suave(tramo(t, Tand - 0.1, Tand + 0.4));
  const filas = [[T1, "CONSOLE"], [T2, "GAMES"], [T3, "BOX"]];
  filas.forEach(([t0, txt], i) => {
    const e = entra(tramo(t, t0 - 0.2, t0 + 0.2));
    if (e <= 0) return;
    const y = 700 + i * 300 - sube * 120;
    g.save(); g.globalAlpha *= Math.min(1, e * 1.5) * mez(1, 0.5, sube);
    for (let j = 0; j < 2; j++) {
      const x = j ? 790 : 290, dx = (1 - e) * (j ? 600 : -600);
      if (i === 2) { const w = 330, h = w * FOTOS.caja.height / FOTOS.caja.width; g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 30; g.drawImage(FOTOS.caja, x + dx - w / 2, y - h / 2, w, h); g.restore(); }
      else consola(g, x + dx, y, 0.36, 0, { pantalla: i === 1 ? (gg, w, h) => menu(gg, w, h, t) : undefined });
    }
    texto3d(g, "=", 540, y, 110 * e, { cara: ["#ffffff", "#ffd0cc"], canto: "#7a0d10" });
    g.restore();
  });
  // la etiqueta que crece
  const p = entra(tramo(t, Tpay - 0.1, Tpay + 0.25)), crece = suave(tramo(t, Tpay, Tmore + 0.4));
  if (p > 0) {
    const z = mez(0.4, 1.25, crece) * (1 + 0.06 * pulso(t, Tmore + 0.1, 0.12));
    etiqueta(g, 540, mez(1500, 1260, p), z, crece > 0.55 ? "$$$$" : "$499.99", -0.06 + 0.04 * Math.sin(t * 9) * crece, "#ff3b30");
  }
  billetes(g, 540, 1260, tramo(t, Tmore - 0.1, Tmore + 1.0), 16, 9);
  sombraSubtitulos(g, t);
}
