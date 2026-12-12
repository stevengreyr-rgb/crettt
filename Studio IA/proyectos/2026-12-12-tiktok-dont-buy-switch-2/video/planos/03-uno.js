// «Mistake number one: paying full price.»
// Corte. «MISTAKE #1» en 3D arriba. La Switch 2 de frente en el estudio oscuro; en «full» cae una etiqueta $499.99 y
// en «price» un sello rojo «FULL PRICE» se estampa encima (sacudida).
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { alerta, consola, juego, etiqueta, sello, tituloError, plataformas } from "../mundo.js";

const f = v.frase(3);
export const desde = f.t("mistake"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tfull = f.t("full"), Tprice = f.t("price");
export const golpes = [Tfull, Tprice + 0.05];

export function dibuja(g, t) {
  const sac = 18 * pulso(t, Tprice + 0.1, 0.1) * Math.sin(t * 80);
  g.save(); g.translate(sac, 0);
  alerta(g, t, 0.45);
  tituloError(g, 1, entra(tramo(t, desde, desde + 0.4)), 640);
  const e = entra(tramo(t, desde, desde + 0.5));
  consola(g, 540, 1080, mez(0.7, 0.95, e) + 0.02 * (t - desde), 0, { yaw: 0.25 * Math.sin((t - desde) * 0.9) - 0.1, pantalla: (gg, w, h) => plataformas(gg, w, h, t) });
  const et = entra(tramo(t, Tfull - 0.05, Tfull + 0.25));
  if (et > 0) etiqueta(g, 540, mez(1900, 1420, et), 0.9, "$499.99", -0.05, "#6b7079");
  const s = entra(tramo(t, Tprice, Tprice + 0.12));
  if (s > 0) sello(g, "FULL PRICE", 540, 1180, mez(2.2, 1, s), -0.14, "255,59,48", s);
  g.restore();
  sombraSubtitulos(g, t);
}
