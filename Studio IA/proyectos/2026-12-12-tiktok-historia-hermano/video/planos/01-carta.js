// Prueba del estilo: la carta arrugada cae al bote junto al árbol; el pequeño, sentado de espaldas, triste.
import * as k from "#kit";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { sala, papel, peque, carta, bote } from "../mundo.js";
export const desde = 0;
export function dibuja(g, t) {
  sala(g, t, { luces: 0.55 });
  bote(g, 820, 1520, 1.1);
  const u = k.tramo(t, 0, 0.9);
  carta(g, k.mez(640, 820, u), k.mez(700, 1250, u * u), 300, { arrugada: 1, giro: t * 4 });
  peque(g, 470, 1560, 1.3, { triste: 1 });
  papel(g);
  sombraSubtitulos(g, t);
}
