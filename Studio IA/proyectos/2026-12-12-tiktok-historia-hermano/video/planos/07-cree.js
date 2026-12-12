// Frase 10: «He believes again.» De vuelta a la sala de noche (como el principio), ahora con el árbol encendido entero:
// el pequeño, de frente, con los brazos arriba y una sonrisa enorme; en «again» la estrella del árbol estalla de luz.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { sala, papel, cara, torso } from "../mundo.js";
const f = v.frase(10);
export const desde = f.t("he");
export const entrada = "corte";
const { tramo, suave, entra, mez, pulso } = k;
const Tagain = f.t("again");
export const golpes = [Tagain];

export function dibuja(g, t) {
  const z = mez(1.08, 1, entra(tramo(t, desde, desde + 1.2)));
  sala(g, t, { luces: 1 + 0.6 * pulso(t, Tagain + 0.1, 0.3), z, calor: 0.4 });
  // la estrella estalla
  const st = pulso(t, Tagain + 0.08, 0.25);
  k.brillo(g, 220 + (1 - z) * 0, 400, 900, "amarilla", 0.6 * st);
  const brazos = entra(tramo(t, desde - 0.05, desde + 0.4));
  const salto = 30 * Math.abs(Math.sin(t * 6)) * brazos;
  torso(g, 640, 1150 - salto, 140, ["#e85a4a", "#9a2a24"], brazos, 700);
  cara(g, 640, 1150 - salto, 140, { boca: 1, sem: 710 });
  papel(g);
  sombraSubtitulos(g, t);
}
