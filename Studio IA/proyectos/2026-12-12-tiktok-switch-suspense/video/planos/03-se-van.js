// Frase 9: «And when they're gone, they're gone.» Corte a un estante de tienda lleno de cajas de la Switch 2 (las fotos
// de la tienda). En el primer «gone» empiezan a desaparecer una a una, cada vez más rápido; en el segundo «gone» se va
// la última y la luz baja: el estante queda vacío.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estante } from "../mundo.js";

const f9 = v.frase(9);
export const desde = f9.t("and");
export const entrada = "corte";
const { suave, tramo, mez, pulso } = k;
const G1 = f9.t("gone"), G2 = f9.t("gone", 2);
export const golpes = [G1, G2];
const ORDEN = [4, 0, 8, 2, 6, 1, 7, 3, 5];

export function dibuja(g, t) {
  const z = mez(1.3, 1.42, tramo(t, desde, G2 + 0.5));
  g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000);
  estante(g, 1080, (i) => {
    const pos = ORDEN.indexOf(i), last = pos === ORDEN.length - 1;
    const t0 = last ? G2 : mez(G1, G2 - 0.2, Math.pow(pos / (ORDEN.length - 1), 0.8));
    return 1 - suave(tramo(t, t0, t0 + 0.18));
  });
  g.restore();
  // un velo oscuro arriba para que se lea el subtítulo
  const vl = g.createLinearGradient(0, 200, 0, 700); vl.addColorStop(0, "rgba(10,12,18,0.75)"); vl.addColorStop(1, "rgba(10,12,18,0)");
  g.fillStyle = vl; g.fillRect(0, 0, 1080, 700);
  // la luz baja al final
  const os = suave(tramo(t, G2 + 0.1, G2 + 0.5));
  g.fillStyle = `rgba(0,0,0,${0.55 * os})`; g.fillRect(0, 0, 1080, 1920);
  sombraSubtitulos(g, t);
}
