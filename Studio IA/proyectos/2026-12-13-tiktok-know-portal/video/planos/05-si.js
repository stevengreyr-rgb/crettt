// «Yes. Yes, you can, straight from your PS5.»
// Corte en «Yes»: las dos tarjetas siguen ahí y se vuelven verdes; el visto 3D cae en medio y en el segundo «Yes»
// sale «YES» grande. En «straight» todo se aparta: a la izquierda el PS5, a la derecha el Portal, y la señal viaja del
// uno al otro.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estudio, portal3d, juegoPS, reflejo, sombra, velo, vineta, tarjeta, visto3d, rotulo, ps5, senal, flash, SUELO, PORTAL_BAJO } from "../mundo.js";

const f = v.frase(5);
export const desde = f.t("yes"), entrada = "corte";
const { tramo, mez, entra, suave } = k;
const Ty2 = f.t("yes", 2), Tst = f.t("straight"), Tps = f.t("ps5");
export const golpes = [desde, Ty2, Tst];

export function dibuja(g, t) {
  const sale = suave(tramo(t, Tst - 0.2, Tst + 0.3)), llega = entra(tramo(t, Tst - 0.05, Tst + 0.5));
  estudio(g, t, mez(0, 1, sale) > 0.5 ? "40,110,255" : "40,200,110", 1);
  // fase 1: las tarjetas en verde y el visto
  if (sale < 1) {
    g.save(); g.globalAlpha *= 1 - sale;
    const ok = tramo(t, desde, desde + 0.25);
    tarjeta(g, "FORTNITE?", 540 + sale * 600, 700, 112, 0.06 * Math.sin(t * 1.3), "60,140,255", ok, 1);
    tarjeta(g, "ROBLOX?", 540 - sale * 600, 930, 112, -0.06 * Math.sin(t * 1.2), "255,70,90", ok, 1);
    visto3d(g, 540, 1180, 130, tramo(t, desde, desde + 0.5), 0.15 * Math.sin(t * 2));
    rotulo(g, "YES", 540, 1420, 150, "verde", tramo(t, Ty2, Ty2 + 0.3));
    g.restore();
    flash(g, tramo(t, desde, desde + 0.3), "60,255,140", 0.3);
  }
  // fase 2: PS5 → Portal
  if (llega > 0) {
    const px = mez(-300, 290, llega), qx = mez(1400, 790, llega), w = 520;
    const qy = SUELO - PORTAL_BAJO(w) - 20 + 8 * Math.sin(t * 1.7);
    const dib = (gg, dy = 0) => { ps5(gg, px, SUELO + dy, 440); portal3d(gg, qx, qy + dy, w, -0.25, { pantalla: (g2, pw, ph) => juegoPS(g2, pw, ph, t) }); };
    reflejo(g, SUELO, 280, (gg) => dib(gg, 0));
    sombra(g, px, SUELO, 380); sombra(g, qx, SUELO, 480);
    dib(g);
    senal(g, px + 90, SUELO - 300, qx - 200, qy, t, tramo(t, Tst + 0.2, Tps), "90,160,255");
    rotulo(g, "STRAIGHT FROM YOUR PS5", 540, 1410, 68, "azul", tramo(t, Tps, Tps + 0.3));
  }
  vineta(g); velo(g, 0.6);
  sombraSubtitulos(g, t);
}
