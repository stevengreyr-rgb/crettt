// Frase 11: «Switch 2 is 25% off right now. Link in bio.» La Switch 2 de verdad (la foto de la tienda) en un marco
// dorado pintado, sobre papel crema; en «25%» llega la etiqueta «25% OFF»; en «link» sale «LINK IN BIO».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { papel, bloque, pinceladas, velo, chispitas, nieve } from "../mundo.js";
import { FOTOS } from "../../../2026-12-12-switch-2-venta/video/mundo.js";
import { etiqueta } from "../../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";
const f = v.frase(11);
export const desde = f.t("switch");
export const entrada = "corte";
const { tramo, suave, entra, mez, pulso } = k;
const T25 = f.t("25"), Tlink = f.t("link");
export const golpes = [T25 + 0.1, Tlink];

export function dibuja(g, t) {
  g.fillStyle = "#f1dfbd"; g.fillRect(0, 0, 1080, 1920);
  pinceladas(g, -100, -100, 1300, 2100, "#e2c08a", 60, 800, 0.3, 0.2);
  const z = mez(0.92, 1.06, suave(tramo(t, desde, 35.6))) * (1 + 0.015 * Math.sin(t * 2));
  g.save(); g.translate(540, 980); g.scale(z, z); g.translate(-540, -980);
  bloque(g, 90, 700, 900, 560, ["#ffd166", "#b8862a"], { sem: 801, borde: 0.8 });
  bloque(g, 130, 740, 820, 480, ["#fffaf0", "#eadbc0"], { sem: 802, borde: 0.4 });
  const img = FOTOS.frente, w = 760, h = w * img.height / img.width;
  g.save(); g.shadowColor = "rgba(60,30,10,0.4)"; g.shadowBlur = 40; g.shadowOffsetY = 18;
  g.drawImage(img, 540 - w / 2, 980 - h / 2, w, h); g.restore();
  chispitas(g, 140, 940, 1240, t, 0.8, 30);
  g.restore();
  const eE = entra(tramo(t, T25, T25 + 0.25));
  if (eE > 0) etiqueta(g, 560, 1400, mez(1.6, 0.7, eE) * (1 + 0.04 * pulso(t, T25 + 0.3, 0.1)), "25% OFF", -0.08);
  const lE = entra(tramo(t, Tlink - 0.05, Tlink + 0.25));
  if (lE > 0) {
    g.save(); g.globalAlpha *= lE; g.translate(540, 620); const lz = mez(0.6, 1, lE) * (1 + 0.05 * Math.sin(t * 5)); g.scale(lz, lz);
    g.font = "900 88px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
    g.lineWidth = 14; g.strokeStyle = "#7a2a1a"; g.strokeText("LINK IN BIO", 0, 0);
    g.fillStyle = "#ff3b30"; g.fillText("LINK IN BIO", 0, 0);
    g.restore();
  }
  nieve(g, t, 0.5, 40);
  velo(g, 0.9);
  papel(g, 0.8);
  sombraSubtitulos(g, t);
}
