// Frase 4: «Lost a controller in the couch? Press one button, and it rings.» Un sofá pintado de frente, con sus
// cojines; en «Press» un dedo aprieta un botón en la consola (abajo); en «rings» salen ondas de entre los cojines, el del
// medio salta y aparece el Joy-Con rojo vibrando. #2.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { fondo, papel, joycon, numero, bloque, ovalo, ondas } from "../mundo.js";
const f = v.frase(4);
export const desde = f.t("lost");
export const entrada = "corte";
const { tramo, suave, entra, sale, mez, pulso } = k;
const Tcouch = f.t("couch"), Tpress = f.t("press"), Tbutton = f.t("button"), Trings = f.t("rings");
export const golpes = [Tbutton, Trings];

export function dibuja(g, t) {
  fondo(g, t, "#6a3a5a", "#8a5a7a", 5);
  const z = mez(1, 1.08, tramo(t, desde, Trings + 0.6));
  g.save(); g.translate(540, 1150); g.scale(z, z); g.translate(-540, -1150);
  // el sofá
  bloque(g, 40, 820, 1000, 330, ["#3ab08a", "#1a6a50"], { sem: 301, borde: 0.8 });
  const salta = entra(tramo(t, Trings, Trings + 0.25)) * (1 - 0.3 * tramo(t, Trings + 0.4, Trings + 1));
  // el Joy-Con, debajo del cojín del medio
  if (salta > 0) joycon(g, 540, mez(1150, 900, salta), 300, 0.4 * Math.sin(t * 3), "rojo", 1, t);
  for (const [i, x] of [[0, 210], [1, 540], [2, 870]].map((a) => a)) {
    const dy = i === 1 ? -salta * 260 : 0, gi = i === 1 ? salta * 0.35 : 0;
    g.save(); g.translate(x, 1160 + dy); g.rotate(gi);
    ovalo(g, 0, 0, 170, 110, ["#5ad0a8", "#2a8a68"], { sem: 310 + i, borde: 0.9 });
    g.restore();
  }
  bloque(g, 0, 1230, 1080, 300, ["#2a9a78", "#145a44"], { sem: 302, borde: 0.8 });
  for (const sg of [-1, 1]) bloque(g, 540 + sg * 520 - 70, 920, 140, 520, ["#2a9a78", "#145a44"], { sem: 303 + sg, borde: 0.8 });
  // las ondas
  ondas(g, 540, 1130, t, salta > 0 ? 1 : 0.5 * pulso(t, Tcouch + 0.2, 0.3));
  g.restore();
  // el botón que se aprieta (abajo)
  const bE = entra(tramo(t, Tpress - 0.2, Tpress + 0.1)), ap = pulso(t, Tbutton + 0.15, 0.1);
  if (bE > 0 && t < Trings + 0.3) {
    g.save(); g.globalAlpha *= bE * (1 - tramo(t, Trings, Trings + 0.3));
    ovalo(g, 760, 640, 110 * (1 - 0.1 * ap), 110 * (1 - 0.1 * ap), ["#ffd166", "#c9862a"], { sem: 320, borde: 0.9 });
    g.fillStyle = "#5a2a0a"; g.font = "900 46px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("FIND", 760, 644);
    ovalo(g, 830, 700 - 30 * (1 - ap) + 20, 40, 55, ["#f6caa0", "#c98a60"], { sem: 321, borde: 0.7 });
    g.restore();
  }
  numero(g, 2, entra(tramo(t, desde, desde + 0.3)), 170, 640);
  papel(g);
  sombraSubtitulos(g, t);
}
