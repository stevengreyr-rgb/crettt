// «The house is silent. Just you, the glow, and one more mission.»
// Corte a la casa por fuera, de noche, con nieve que cae despacio. Todas las ventanas a oscuras con «z»; en «you»
// solo la tuya brilla azul y late con la pantalla («glow»). En «mission» la cámara entra por tu ventana: la pantalla
// del Portal con «MISSION 7» que se marca.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { noche, casa, zzz, portal, juegoPS, jefe } from "../mundo.js";

const f = v.frase(6);
export const desde = f.t("the"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tsil = f.t("silent"), Tyou = f.t("you"), Tglow = f.t("glow"), Tone = f.t("one"), Tmis = f.t("mission");
export const golpes = [Tglow, Tmis];
const NV = k.azar(3), COPOS = Array.from({ length: 90 }, () => [NV() * 1080, NV() * 1920, 2 + NV() * 4, 20 + NV() * 40]);
// la ventana azul en pantalla (casa de 820 de ancho, base en 1560): ventana 5
const VX = 540 - 410 + 0.42 * 820 + 0.17 * 820 / 2, VY = 1560 - 820 * 0.85 + 0.7 * 820 * 0.85 + 0.17 * 820 * 0.85 / 2;

export function dibuja(g, t) {
  const entraV = suave(tramo(t, Tone - 0.2, Tmis + 0.3));
  const z = mez(1 + 0.03 * (t - desde), 9, entraV * entraV);
  g.save(); g.translate(VX, VY); g.scale(z, z); g.translate(-VX, -VY);
  noche(g, t, 1);
  const mia = suave(tramo(t, Tyou - 0.1, Tyou + 0.3)) * (0.8 + 0.2 * pulso(t, Tglow + 0.1, 0.3));
  casa(g, 540, 1560, 820, [0, 0, 0, 0, 0, mia], t);
  zzz(g, 260, 1080, t, 1, 46); zzz(g, 780, 1080, t + 0.6, 1, 46); zzz(g, 780, 1290, t + 1.2, 1, 40);
  g.restore();
  g.fillStyle = "#fff";
  for (const [x, y0, r, vel] of COPOS) { const y = (y0 + t * vel) % 1920; g.globalAlpha = 0.6 * (1 - entraV); g.beginPath(); g.arc(x + Math.sin(t + y0) * 15, y, r, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  // la pantalla al entrar
  const p = suave(tramo(t, Tmis - 0.25, Tmis + 0.2));
  if (p > 0) {
    g.save(); g.globalAlpha *= p; g.fillStyle = "#04050c"; g.fillRect(0, 0, 1080, 1920);
    portal(g, 540, 1060, 1020, { pantalla: (gg, ww, hh) => { jefe(gg, ww, hh, t); const m = entra(tramo(t, Tmis, Tmis + 0.3)); gg.save(); gg.globalAlpha *= m; gg.fillStyle = "rgba(0,0,0,0.45)"; gg.fillRect(0, hh * 0.32, ww, hh * 0.36); gg.fillStyle = "#fff"; gg.font = `900 ${hh * 0.16}px Figtree`; gg.textAlign = "center"; gg.textBaseline = "middle"; gg.fillText("MISSION 7", ww / 2, hh / 2); gg.restore(); } });
    g.restore();
  }
  sombraSubtitulos(g, t);
}
