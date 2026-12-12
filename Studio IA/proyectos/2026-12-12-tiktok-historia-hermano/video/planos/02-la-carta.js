// Frases 3-5, la carta sobre la mesa, desde arriba. «So this year, I read his letter before anyone else did.» La bola
// de papel cae en la mesa y se desarruga sola en «letter». «One line. Underlined three times.» La cámara va a la última
// línea; aparece «Something we can all play together» y se subraya tres veces. «"Something we can all play together."»
// La línea brilla en dorado.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { mesa, papel, carta, velo, chispitas } from "../mundo.js";
const f3 = v.frase(3), f4 = v.frase(4), f5 = v.frase(5);
export const desde = f3.t("so");
export const entrada = "corte";
const { tramo, suave, entra, mez, pulso } = k;
const Tread = f3.t("read"), Tlet = f3.t("letter"), Tone = f4.t("one"), Tund = f4.t("underlined"), Ttimes = f4.t("times"), Tsom = f5.t("something");
export const golpes = [desde + 0.3, Tlet, Tund, Tsom];

export function dibuja(g, t) {
  mesa(g, t);
  const abre = suave(tramo(t, Tread - 0.1, Tlet + 0.4));
  const cae = entra(tramo(t, desde - 0.05, desde + 0.3));
  // la cámara: sube a la última línea en «One»
  const zoom = suave(tramo(t, Tone - 0.3, Tund));
  const W = 720, h = W * 1.3, cx = 540, cy = 1000;
  const lineaY = cy + h * 0.32;
  const z = mez(1, 1.75, zoom) * mez(1, 1.06, tramo(t, Tund, Tsom + 2));
  g.save(); g.translate(540, mez(cy, 900, zoom)); g.scale(z, z); g.translate(-540, -mez(cy, lineaY, zoom));
  // la sombra de la hoja
  g.save(); g.globalAlpha *= 0.3 * abre; g.fillStyle = "#1a0a04"; g.fillRect(cx - W / 2 + 20, cy - h / 2 + 30, W, h); g.restore();
  carta(g, cx, mez(700, cy, cae), W * mez(0.6, 1, abre), {
    arrugada: 1 - abre, giro: mez(2.5, -0.03, abre) + (1 - cae) * 2,
    linea: tramo(t, Tund - 0.2, Ttimes + 0.35), brillo: suave(tramo(t, Tsom - 0.1, Tsom + 0.4)) * (0.8 + 0.2 * Math.sin(t * 4)),
  });
  chispitas(g, cx - W * 0.4, cx + W * 0.4, lineaY + 40, t, suave(tramo(t, Tund, Tsom + 0.4)), 30);
  g.restore();
  velo(g, zoom);
  papel(g);
  sombraSubtitulos(g, t);
}
