// Frase 7: «And your old Switch games? They still work.» Una pila de cartuchos viejos (rojos, azules, verdes) cae
// alrededor; en «They» entran volando uno a uno en la consola y en «work» la pantalla se enciende con colores. #5.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { fondo, papel, consola, cartucho, numero, chispitas } from "../mundo.js";
const f = v.frase(7);
export const desde = f.t("and");
export const entrada = "corte";
const { tramo, suave, entra, sale, mez, pulso } = k;
const Tgames = f.t("games"), Tthey = f.t("they"), Twork = f.t("work");
export const golpes = [Tgames, Twork];
const COLS = [["#e83a3a", "#a01a1a"], ["#3a8ae8", "#1a4aa0"], ["#3ac85a", "#1a7a3a"], ["#ffd166", "#c9862a"], ["#b05aff", "#6a2aa8"], ["#ff7a3a", "#c83a1a"]];

export function dibuja(g, t) {
  fondo(g, t, "#8a4a2a", "#b06a3a", 11);
  const on = suave(tramo(t, Twork - 0.1, Twork + 0.2));
  consola(g, 540, 820, 0.9, 0, { pantalla: (gg, w, h) => {
    gg.fillStyle = "#0c0c12"; gg.fillRect(0, 0, w, h);
    if (on > 0) for (let i = 0; i < 6; i++) { gg.fillStyle = COLS[i][0]; gg.globalAlpha = on; k.redondo(gg, w * (0.05 + (i % 3) * 0.32), h * (0.1 + Math.floor(i / 3) * 0.45), w * 0.27, h * 0.38, 12); gg.fill(); }
    gg.globalAlpha = 1;
  } });
  if (on > 0) { k.brillo(g, 540, 820, 1300, "255,220,150", 0.5 * pulso(t, Twork + 0.1, 0.3)); chispitas(g, 140, 940, 1050, t, on, 30, 6); }
  for (let i = 0; i < 6; i++) {
    const cae = entra(tramo(t, desde - 0.1 + i * 0.08, Tgames + 0.1 + i * 0.08));
    const t0 = mez(Tthey - 0.1, Twork - 0.15, i / 5), vuela = suave(tramo(t, t0, t0 + 0.25));
    if (vuela >= 1) continue;
    const x0 = 180 + (i % 3) * 360, y0 = 1350 + Math.floor(i / 3) * 260;
    const x = mez(x0, 540, vuela), y = mez(mez(1950, y0, cae), 820, vuela);
    cartucho(g, x, y, 170 * (1 - 0.6 * vuela), (i - 2.5) * 0.15 * (1 - vuela) + vuela * 3, COLS[i]);
  }
  numero(g, 5, entra(tramo(t, desde, desde + 0.3)), 170, 640);
  papel(g);
  sombraSubtitulos(g, t);
}
