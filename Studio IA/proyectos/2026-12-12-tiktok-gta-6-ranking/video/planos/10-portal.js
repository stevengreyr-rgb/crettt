// «The PS Portal. Your PS5, your GTA 6... in your hands. In bed, in the kitchen, anywhere in the house.»
// Corte al atardecer: el PS5 Portal entra girando en 3D y se para de frente, con el juego encendido, y el rótulo
// «S TIER» se clava encima. En «GTA» la pantalla se ilumina con el rótulo GTA 6; en «hands» se acerca. En «bed»,
// «kitchen» y «anywhere» el fondo cambia de cuarto (dormitorio, cocina, sala) con un barrido, el Portal sigue igual.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { atardecer, portal, juegoPS, rotuloGTA, cuartos, texto3d, ciudad } from "../mundo.js";

const f = v.frase(8);
export const desde = f.t("the"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tpo = f.t("portal"), Tgta = f.t("gta"), Thands = f.t("hands"), Tbed = f.t("bed"), Tkit = f.t("kitchen"), Tany = f.t("anywhere");
export const golpes = [Tpo + 0.35, Tgta, Thands, Tbed, Tkit, Tany];

export function dibuja(g, t) {
  atardecer(g, t, 1);
  const C = cuartos(), cambios = [[Tbed, 0], [Tkit, 2], [Tany, 1]];
  for (const [t0, i] of cambios) {
    const u = suave(tramo(t, t0 - 0.1, t0 + 0.2));
    if (u <= 0) continue;
    g.save(); g.beginPath(); g.rect(1080 * (1 - u), 0, 1080, 1920); g.clip(); g.drawImage(C[i], 0, 0); g.fillStyle = "rgba(20,8,30,0.25)"; g.fillRect(0, 0, 1080, 1920); g.restore();
  }
  { const vu = suave(tramo(t, Tbed - 0.1, Tbed + 0.2)); if (vu > 0) { const vg = g.createLinearGradient(0, 250, 0, 600); vg.addColorStop(0, `rgba(15,6,24,${0.6 * vu})`); vg.addColorStop(1, "rgba(15,6,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 600); g.fillStyle = `rgba(15,6,24,${0.6 * vu})`; g.fillRect(0, 0, 1080, 250); } }
  const e = entra(tramo(t, desde, Tpo + 0.35)), yaw = (1 - e) * Math.PI * 1.2;
  const w = mez(700, 980, e) * mez(1, 1.12, suave(tramo(t, Thands - 0.2, Thands + 0.3))), cy = 1060 + 12 * Math.sin((t - desde) * 2);
  const gta = suave(tramo(t, Tgta - 0.1, Tgta + 0.3));
  g.save(); g.translate(540, cy); g.scale(Math.max(0.04, Math.abs(Math.cos(yaw))), 1); g.translate(-540, -cy);
  portal(g, 540, cy, w, { pantalla: (gg, ww, hh) => { ciudad(gg, ww, hh, t, { paleta: "atardecer" }); if (gta > 0) { gg.save(); gg.globalAlpha *= gta; gg.fillStyle = "rgba(20,6,30,0.45)"; gg.fillRect(0, 0, ww, hh); rotuloGTA(gg, ww / 2, hh / 2 - hh * 0.05, hh / 900, 1); gg.restore(); } } });
  g.restore();
  const s = entra(tramo(t, Tpo + 0.2, Tpo + 0.45));
  if (s > 0) { g.save(); texto3d(g, "S TIER", 540, 660, 130 * mez(2, 1, s) * (1 + 0.05 * pulso(t, Tpo + 0.5, 0.1)), { cara: ["#fff6c9", "#ffb347"], canto: "#8a3a10", giro: -0.05 }); g.restore(); }
  sombraSubtitulos(g, t);
}
