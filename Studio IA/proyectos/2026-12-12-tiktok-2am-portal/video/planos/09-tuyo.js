// «This isn't about graphics or specs. It's about having one place that's just yours.»
// Corte al juego a pantalla completa que se aleja: sobre él flotan palabras técnicas («4K», «TFLOPS», «GRAPHICS»,
// «SPECS») que en «specs» se apagan y caen. En «having» la cámara sale hasta ver la cama de noche con la manta como
// una tienda iluminada por dentro de azul; en «yours» la palabra «YOURS» se escribe suave encima, como luz.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { juegoPS, noche, texto3d, fantasia } from "../mundo.js";

const f = v.frase(9);
export const desde = f.t("this"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tgr = f.t("graphics"), Tsp = f.t("specs"), Thav = f.t("having"), Tpl = f.t("place"), Tyours = f.t("yours");
export const golpes = [Tgr, Tsp + 0.1, Tyours];
const PAL = [["4K", 260, 760], ["TFLOPS", 760, 900], ["GRAPHICS", 380, 1180], ["SPECS", 740, 1330], ["120 FPS", 300, 1420]];

export function dibuja(g, t) {
  const sale = suave(tramo(t, Thav - 0.2, Tpl + 0.3));
  // el juego, que se aleja y se apaga
  if (sale < 1) {
    g.save(); g.globalAlpha *= 1 - sale;
    const s = 1920 / 800 * mez(1, 0.7, suave(tramo(t, desde, Thav))), W = 800 * 16 / 9;
    g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
    g.save(); g.translate(540, 960); g.scale(s, s); g.translate(-W / 2, -400); fantasia(g, W, 800, t); g.restore();
    g.fillStyle = "rgba(4,6,16,0.55)"; g.fillRect(0, 0, 1080, 1920);
    PAL.forEach(([txt, x, y], i) => {
      const e = entra(tramo(t, desde + 0.2 + i * 0.22, desde + 0.6 + i * 0.22)), c = tramo(t, Tsp + 0.1 + i * 0.05, Tsp + 0.8 + i * 0.05);
      if (e <= 0) return;
      g.save(); g.globalAlpha *= e * (1 - c); g.translate(0, c * c * 500);
      g.fillStyle = "#cfe0ff"; g.font = "800 84px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, x, y + 10 * Math.sin(t * 2 + i));
      g.restore();
    });
    g.restore();
  }
  // la cama con la manta-tienda iluminada
  if (sale > 0) {
    g.save(); g.globalAlpha *= sale;
    noche(g, t, 0.7, false);
    g.fillStyle = "#05060d"; g.fillRect(0, 1250, 1080, 670);
    g.fillStyle = "#1a1410"; k.redondo(g, 80, 900, 920, 380, 30); g.fill();   // el cabecero
    // la manta como una tienda, con luz azul dentro
    g.beginPath(); g.moveTo(60, 1500); g.bezierCurveTo(200, 1000, 420, 820, 560, 840); g.bezierCurveTo(720, 860, 900, 1050, 1020, 1500); g.closePath();
    const mg = g.createRadialGradient(540, 1250, 50, 540, 1250, 600); mg.addColorStop(0, "#5b86ff"); mg.addColorStop(0.5, "#2c3f8f"); mg.addColorStop(1, "#141b3a");
    g.fillStyle = mg; g.fill();
    g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 540, 1250, 700, "blanca", 0.25 + 0.05 * Math.sin(t * 6)); g.restore();
    g.fillStyle = "#0c0f22"; g.fillRect(0, 1500, 1080, 420);
    const y = entra(tramo(t, Tyours - 0.25, Tyours + 0.3));
    if (y > 0) { g.save(); g.globalAlpha *= y; g.shadowColor = "#8fb0ff"; g.shadowBlur = 40; g.fillStyle = "#eef2ff"; g.font = "italic 800 150px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("yours.", 540, 700 - 20 * (1 - y)); g.restore(); }
    g.restore();
  }
  sombraSubtitulos(g, t);
}
