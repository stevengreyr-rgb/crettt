// «Yes. Yes, you can. Your games come with you.»
// Corte en «Yes»: las dos tarjetas se vuelven verdes y cae el visto 3D; en el segundo «Yes», «YES» grande. En «Your»
// todo se aparta: la Switch 2 de frente y una tarjeta de juego de la Switch de antes que baja girando y entra en su
// ranura en «come». Sale «YOUR GAMES COME WITH YOU».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estudio, switch3d, juego, reflejo, sombra, velo, vineta, tarjeta, visto3d, rotulo, cartucho, flash, SUELO, SW_BAJO, ROJO_N } from "../mundo.js";

const f = v.frase(5);
export const desde = f.t("yes"), entrada = "corte";
const { tramo, mez, entra, suave } = k;
const Ty2 = f.t("yes", 2), Tyo = f.t("your"), Tco = f.t("come");
export const golpes = [desde, Ty2, Tco];

export function dibuja(g, t) {
  const sale = suave(tramo(t, Tyo - 0.3, Tyo + 0.1)), llega = entra(tramo(t, Tyo + 0.05, Tyo + 0.5));
  estudio(g, t, sale > 0.5 ? ROJO_N : "40,200,110", 1);
  if (sale < 1) {
    g.save(); g.globalAlpha *= 1 - sale;
    const ok = tramo(t, desde, desde + 0.25);
    tarjeta(g, "OLD GAMES?", 540 + sale * 600, 700, 112, 0.06 * Math.sin(t * 1.3), "255,70,90", ok, 1);
    tarjeta(g, "FORTNITE?", 540 - sale * 600, 930, 112, -0.06 * Math.sin(t * 1.2), "60,140,255", ok, 1);
    visto3d(g, 540, 1180, 130, tramo(t, desde, desde + 0.5), 0.15 * Math.sin(t * 2));
    rotulo(g, "YES", 540, 1420, 150, "verde", tramo(t, Ty2, Ty2 + 0.3));
    g.restore();
    flash(g, tramo(t, desde, desde + 0.3), "60,255,140", 0.3);
  }
  if (llega > 0) {
    const esc = 0.8, cx = 540, cy = SUELO - SW_BAJO(esc) - 30 + mez(300, 0, llega);
    const pant = (gg, pw, ph) => juego(gg, pw, ph, t);
    g.save(); g.globalAlpha *= llega;
    reflejo(g, SUELO, 280, (gg) => switch3d(gg, cx, cy + 30, esc, 0, pant));
    sombra(g, cx, SUELO, 900 * esc);
    // la tarjeta baja girando y entra por arriba (detrás del borde de la consola)
    const c = suave(tramo(t, Tyo + 0.1, Tco + 0.1)), topY = cy - 140 * esc;
    const ty = mez(560, topY + 20, c), yaw = mez(Math.PI * 3, 0, c);
    if (c < 1) cartucho(g, cx + 250, ty, 150, "#e60012", "OLD", yaw, 0);
    switch3d(g, cx, cy, esc, 0, pant);
    g.restore();
    rotulo(g, "YOUR GAMES COME WITH YOU", 540, 1400, 58, "rojo", tramo(t, Tco, Tco + 0.3));
  }
  vineta(g); velo(g, 0.6);
  sombraSubtitulos(g, t);
}
