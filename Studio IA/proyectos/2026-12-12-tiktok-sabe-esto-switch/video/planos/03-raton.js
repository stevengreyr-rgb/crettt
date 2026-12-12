// Frase 3: «Two: flip the Joy-Con on its side. It works like a mouse. Most people never find out.»
// TIP 2/4. Un Joy-Con azul con volumen, de pie y girando sobre un pedestal. En «side» da la vuelta y se tumba; en
// «mouse» se desliza sobre una alfombrilla de neón y, en la pantalla flotante de arriba, un cursor recorre los iconos
// y hace clic. En «never» sale el aviso de logro «HIDDEN FEATURE FOUND».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { arena, pedestal, consola, joycon, cursor, aura, cartel, logro, velo, flash, estallido, marcador, CIAN, MAG, ORO } from "../mundo.js";
const f = v.frase(3);
export const desde = f.t("two");
export const entrada = "corte";
const { tramo, suave, entra, mez, pulso } = k;
const Tflip = f.t("flip"), Tside = f.t("side"), Tmouse = f.t("mouse"), Tnever = f.t("never");
export const golpes = [desde, Tside, Tmouse, Tnever];
const ICON = ["#ffd166", "#ff5a8a", "#7ae0a0", "#5ad0ff", "#b07aff", "#ff9a4a"];

function ruta(u) { return [540 + 230 * Math.sin(u * 5.2), 1330 + 60 * Math.sin(u * 8.1)]; }

export function dibuja(g, t) {
  const mov = tramo(t, Tmouse - 0.2, Tnever + 1.2);
  arena(g, t, { col1: CIAN, col2: MAG });
  // la pantalla flotante (la Switch 2) con su escritorio y el cursor
  const up = entra(tramo(t, Tside, Tside + 0.6));
  if (up > 0) {
    const [mx, my] = ruta(mov);
    consola(g, 540, mez(1100, 860, up), mez(0.3, 0.7, up), 0, { pantalla: (gg, w, h) => {
      const sg = gg.createLinearGradient(0, 0, w, h); sg.addColorStop(0, "#2a3aa8"); sg.addColorStop(1, "#7a2ab8"); gg.fillStyle = sg; gg.fillRect(0, 0, w, h);
      for (let i = 0; i < 6; i++) { const x = w * (0.1 + (i % 3) * 0.3), y = h * (0.18 + Math.floor(i / 3) * 0.42); const sel = mov > 0 && Math.hypot(w * 0.15 + (mx - 310) / 460 * w * 0.7 - (x + w * 0.1), h * 0.2 + (my - 1270) / 120 * h * 0.6 - (y + h * 0.15)) < w * 0.14;
        gg.fillStyle = ICON[i]; if (sel) { gg.shadowColor = "#fff"; gg.shadowBlur = 30; } k.redondo(gg, x, y, w * 0.2, h * 0.3, 16); gg.fill(); gg.shadowBlur = 0; }
      if (mov > 0) cursor(gg, w * 0.15 + (mx - 310) / 460 * w * 0.7, h * 0.2 + (my - 1270) / 120 * h * 0.6, 1.6, pulso(t, Tnever - 0.2, 0.15));
    } });
  }
  // la alfombrilla
  const ua = tramo(t, Tside, Tside + 0.4);
  if (ua > 0) { g.save(); g.globalAlpha *= ua; pedestal(g, 540, 1330, 900, t, CIAN, 1); g.restore(); }
  else pedestal(g, 540, 1380, 520, t, MAG);
  // el Joy-Con: de pie girando; en «flip» da la vuelta; en «side» se tumba; en «mouse» se desliza (con estela)
  const vuelta = suave(tramo(t, Tflip, Tside)), tumba = suave(tramo(t, Tside - 0.1, Tside + 0.35));
  const [jx, jy] = mov > 0 ? ruta(mov) : [540, mez(1080, 1300, tumba)];
  if (mov > 0) for (let i = 1; i <= 5; i++) { const [ex, ey] = ruta(Math.max(0, mov - i * 0.025)); g.save(); g.globalAlpha *= 0.12 * (6 - i) / 5; joycon(g, ex, ey - 10, 380, Math.PI / 2, "azul"); g.restore(); }
  aura(g, jx, jy, 300, CIAN, 0.5);
  g.save(); g.translate(jx, jy); g.scale(Math.cos(vuelta * Math.PI * 2) * 0.5 + 0.5 < 0.1 ? 0.1 : Math.abs(Math.cos(vuelta * Math.PI * 2)), 1); g.translate(-jx, -jy);
  joycon(g, jx, jy - 10, mez(440, 380, tumba), mez(0.12 * Math.sin(t * 2), Math.PI / 2, tumba), "azul");
  g.restore();
  estallido(g, 540, 1300, tramo(t, Tside, Tside + 0.7), CIAN, 22, 8, 300);
  cartel(g, "MOUSE MODE", 540, 1470, 60, tramo(t, Tmouse, Tmouse + 0.3), CIAN);
  logro(g, "HIDDEN FEATURE FOUND", tramo(t, Tnever, Tnever + 2.2), 1590, ORO);
  flash(g, tramo(t, Tmouse, Tmouse + 0.25), "120,230,255", 0.35);
  velo(g, 0.5);
  marcador(g, 2, 4, 1, 600, "TIP", k.pulso(t, desde + 0.3, 0.25));
  sombraSubtitulos(g, t);
}
