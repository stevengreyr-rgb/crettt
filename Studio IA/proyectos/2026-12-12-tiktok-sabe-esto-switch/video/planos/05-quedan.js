// Frase 5: «And the last one, the one nobody tells you: there are only 21 left at this price.»
// TIP 4/4 (la casilla dorada). La arena se apaga y vira a rojo despacio: suspenso. Una fila de cajas de la Switch 2
// sobre el suelo, al fondo. En «only» un contador gigante baja de 99 a 21 y se clava en «21» con golpe; las cajas de
// los lados se desvanecen y sale «LEFT AT THIS PRICE».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { arena, grande, aura, cartel, velo, flash, estallido, marcador, rayos, caja3d, ROJO, ORO } from "../mundo.js";
const f = v.frase(5);
export const desde = f.t("and");
export const entrada = "corte";
const { tramo, suave, entra, mez } = k;
const Tlast = f.t("last"), Tnobody = f.t("nobody"), Tonly = f.t("only"), T21 = f.t("21"), Tleft = f.t("left");
export const golpes = [desde, Tnobody, T21];

export function dibuja(g, t) {
  const rojo = suave(tramo(t, Tnobody - 0.3, Tonly));
  arena(g, t, { peligro: rojo, luz: mez(0.6, 1, rojo) });
  // las cajas al fondo, en dos filas; se van apagando desde los lados
  const vanish = tramo(t, T21 + 0.2, T21 + 2.0);
  for (let fila = 0; fila < 2; fila++) for (let i = 0; i < (fila ? 6 : 5); i++) {
    const n = fila ? 6 : 5, x = 540 + (i - (n - 1) / 2) * (fila ? 190 : 210), yb = 1330 + fila * 190, d = Math.abs(i - (n - 1) / 2) + fila * 0.5;
    const q = 1 - tramo(vanish, 1 - d / 5, 1 - d / 5 + 0.2);
    if (q <= 0) continue;
    g.save(); g.globalAlpha *= q; caja3d(g, x, yb - (1 - q) * 60, fila ? 190 : 170); g.restore();
  }
  // la cámara empuja despacio
  const z = mez(1, 1.08, tramo(t, desde, Tleft + 1));
  g.save(); g.translate(540, 850); g.scale(z, z); g.translate(-540, -850);
  rayos(g, 540, 850, 800, t, ROJO, tramo(t, T21, T21 + 0.3));
  aura(g, 540, 850, 520, rojo > 0.5 ? ROJO : ORO, 0.4 + 0.5 * tramo(t, T21, T21 + 0.3));
  // «THE LAST ONE»: un cartel dorado que late
  const ul = tramo(t, Tlast, Tlast + 0.3), sale = tramo(t, Tonly - 0.2, Tonly);
  if (sale < 1) { g.save(); g.globalAlpha *= 1 - sale; g.translate(540, 850); const p = 1 + 0.06 * Math.sin(t * 9) + 0.25 * tramo(t, Tlast, Tonly); g.scale(p, p); g.rotate(0.05 * Math.sin(t * 13) * tramo(t, Tnobody, Tonly)); cartel(g, "?", 0, 0, 200, ul, ORO); g.restore(); }
  // el contador
  const uc = tramo(t, Tonly, T21);
  if (uc > 0) {
    const n = uc < 1 ? Math.round(mez(99, 22, uc)) : 21, golpe = tramo(t, T21, T21 + 0.35);
    const s = 1 + 0.35 * Math.sin(Math.PI * golpe) * (golpe < 1 ? 1 : 0);
    g.save(); g.translate(540, 850); g.scale(s, s); grande(g, String(n), 0, 0, 380, 1, uc < 1 ? "blanco" : "rojo"); g.restore();
  }
  g.restore();
  estallido(g, 540, 850, tramo(t, T21, T21 + 1), ROJO, 34, 11, 520);
  cartel(g, "LEFT AT THIS PRICE", 540, 1100, 60, tramo(t, Tleft, Tleft + 0.3), ROJO);
  flash(g, tramo(t, T21, T21 + 0.3), "255,60,60", 0.5);
  velo(g, 0.5);
  marcador(g, 4, 4, 1, 600, "TIP", k.pulso(t, desde + 0.3, 0.25));
  sombraSubtitulos(g, t);
}
