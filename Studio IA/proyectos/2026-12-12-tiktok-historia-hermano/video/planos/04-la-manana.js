// Frase 7: «Christmas morning, he tore the paper... and froze.» La sala en la mañana de Navidad (cálida, el árbol
// encendido). El pequeño, de frente, delante de la caja de regalo azul; en «tore» rompe el papel y vuelan los trozos; en
// «froze» todo se queda quieto: la tapa salta, la luz dorada le ilumina la cara, ojos enormes y boca abierta.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { sala, papel, cara, torso, cajaRegalo, bloque } from "../mundo.js";
const f = v.frase(7);
export const desde = f.t("christmas");
export const entrada = "corte";
const { tramo, suave, entra, mez, pulso } = k;
const Ttore = f.t("tore"), Tfroze = f.t("froze");
export const golpes = [Ttore, Tfroze];

export function dibuja(g, t) {
  const tf = Math.min(t, Tfroze + 0.05);              // el tiempo se para en «froze»
  const z = mez(1, 1.05, tramo(t, desde, Tfroze)) * mez(1, 1.12, suave(tramo(t, Tfroze, Tfroze + 0.6)));
  sala(g, tf, { luces: 1, calor: 1, z, dy: 40 });
  g.save(); g.translate(540, 1100); g.scale(z, z); g.translate(-540, -1100);
  const salto = Math.abs(Math.sin(tf * 7)) * 14 * tramo(tf, desde, Ttore);
  torso(g, 540, 900 - salto, 150, ["#e85a4a", "#9a2a24"], 0.15 + 0.25 * tramo(tf, Ttore - 0.2, Ttore));
  const luz = suave(tramo(t, Tfroze - 0.05, Tfroze + 0.25));
  cara(g, 540, 900 - salto, 150, { boca: luz > 0.3 ? 2 + luz * 0.5 : 1, asombro: luz, sem: 400 });
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 540, 1150, 600, "255,200,110", 0.25 * luz); g.restore(); }
  const tapa = suave(tramo(tf, Tfroze - 0.15, Tfroze + 0.05));
  cajaRegalo(g, 540, 1560, 460, 0, luz * 0.6);
  // los trozos de papel azul
  const u = tramo(tf, Ttore, Ttore + 1.4);
  if (u > 0) {
    const r = k.azar(410);
    for (let i = 0; i < 14; i++) {
      const vx = (r() - 0.5) * 1400, vy = -500 - r() * 700, gr = 1400;
      const x = 540 + vx * u * 0.8, y = 1300 + vy * u + gr * u * u * 0.5;
      g.save(); g.translate(x, y); g.rotate(r() * 6 + u * (r() - 0.5) * 14);
      bloque(g, -40, -26, 80 + r() * 40, 52, ["#5aa8ec", "#2a64a8"], { sem: 420 + i, borde: 0.7, temblor: 16 });
      g.restore();
    }
  }
  g.restore();
  // el parón: un brillo blanco breve
  const fl = pulso(t, Tfroze + 0.03, 0.06);
  if (fl > 0.01) { g.fillStyle = `rgba(255,250,235,${0.35 * fl})`; g.fillRect(0, 0, 1080, 1920); }
  papel(g);
  sombraSubtitulos(g, t);
}
