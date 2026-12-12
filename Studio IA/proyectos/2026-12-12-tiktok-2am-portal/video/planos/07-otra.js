// «Then another one.»
// Corte al Portal de cerca bajo la manta: «MISSION 7 DONE» y en «another» salta a «MISSION 8»; arriba, el
// reloj pequeño corre de 2:47 a 3:12.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { portal, juegoPS, dentroManta, plataformas, jefe } from "../mundo.js";

const f = v.frase(7);
export const desde = f.t("then"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tan = f.t("another");
export const golpes = [Tan];

export function dibuja(g, t) {
  dentroManta(g, t, 540, 1060, 1);
  const z = 1 + 0.04 * (t - desde);
  portal(g, 540, 1060, 1020 * z, { pantalla: (gg, ww, hh) => {
    const ya = t > Tan + 0.05;
    if (ya) plataformas(gg, ww, hh, t, { noche: true }); else jefe(gg, ww, hh, t, { vida: 0.05, vencido: tramo(t, desde, Tan) });
    gg.fillStyle = "rgba(0,0,0,0.45)"; gg.fillRect(0, hh * 0.32, ww, hh * 0.36);
    gg.fillStyle = ya ? "#fff" : "#6fe39a"; gg.font = `900 ${hh * 0.14}px Figtree`; gg.textAlign = "center"; gg.textBaseline = "middle";
    gg.fillText(ya ? "MISSION 8" : "MISSION 7 DONE", ww / 2, hh / 2);
  } });
  const m = Math.round(mez(47, 72, tramo(t, desde, Tan + 0.6)));
  const hh = m >= 60 ? 3 : 2, mm = m % 60;
  g.save(); g.fillStyle = "rgba(10,12,24,0.7)"; k.redondo(g, 380, 560, 320, 110, 55); g.fill();
  g.fillStyle = "#ff5a48"; g.shadowColor = "#ff3b30"; g.shadowBlur = 20; g.font = "700 70px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(`${hh}:${String(mm).padStart(2, "0")}`, 540, 617); g.restore();
  sombraSubtitulos(g, t);
}
