// Frase 2: «The Portal doesn't work on its own. It needs a PS5.»
// El Portal solo, grande, sobre su pedestal azul con el juego en pantalla. En «own» la pantalla se apaga con
// interferencia y sale «NO SIGNAL» con una cruz roja. En «PS5» sube un PS5 detrás, a la izquierda; salen ondas de
// señal hacia el Portal, su pantalla vuelve y aparece «REQUIRES PS5».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { arena, pedestal, portal, juegoPS, aura, ps5, senal, cruz, cartel, velo, flash, estallido, CIAN, ROJO } from "../mundo.js";
const f = v.frase(2);
export const desde = f.t("the");
export const entrada = "corte";
const { tramo, suave, entra, mez } = k;
const Town = f.t("own"), Tps5 = f.t("ps5");
export const golpes = [Town, Tps5];
const AZ = "60,120,255";

export function dibuja(g, t) {
  const muerta = tramo(t, Town - 0.1, Town + 0.1) * (1 - tramo(t, Tps5 + 0.3, Tps5 + 0.6));
  const sube = entra(tramo(t, Tps5 - 0.15, Tps5 + 0.4));
  arena(g, t, { col1: AZ, col2: CIAN, peligro: 0.4 * muerta * (1 - sube) });
  // el PS5 detrás
  if (sube > 0) { aura(g, 215, 900, 420, AZ, 0.6 * sube); ps5(g, 215, mez(1500, 1230, sube), 500); }
  const px = mez(540, 650, sube), py = mez(1000, 1060, sube), w = mez(820, 640, sube);
  pedestal(g, px, py + 250, w * 0.9, t, AZ);
  aura(g, px, py, w * 0.7, AZ, 0.6);
  senal(g, 330, 900, px - w * 0.3, py, t, sube * tramo(t, Tps5 + 0.2, Tps5 + 0.4));
  portal(g, px, py + 6 * Math.sin(t * 2), w, { pantalla: (gg, W, H) => {
    if (muerta < 1) juegoPS(gg, W, H, t, 1);
    if (muerta > 0) {
      gg.fillStyle = `rgba(10,10,14,${muerta})`; gg.fillRect(0, 0, W, H);
      const a = k.azar(Math.floor(t * 24));
      for (let i = 0; i < 70; i++) { gg.fillStyle = `rgba(255,255,255,${0.25 * muerta * a()})`; gg.fillRect(a() * W, a() * H, a() * W * 0.3, 3); }
      gg.fillStyle = `rgba(255,255,255,${muerta})`; gg.font = `900 ${H * 0.14}px Figtree`; gg.textAlign = "center"; gg.textBaseline = "middle"; gg.fillText("NO SIGNAL", W / 2, H / 2);
    }
  } });
  cruz(g, px + w * 0.3, py - w * 0.22, 54, tramo(t, Town + 0.1, Town + 0.35) * (1 - sube));
  estallido(g, 270, 1000, tramo(t, Tps5, Tps5 + 0.9), CIAN, 24, 6, 380);
  cartel(g, "REQUIRES PS5", 540, 1470, 60, tramo(t, Tps5 + 0.3, Tps5 + 0.6), CIAN);
  flash(g, tramo(t, Town, Town + 0.25), "255,80,80", 0.3);
  velo(g, 0.5);
  sombraSubtitulos(g, t);
}
