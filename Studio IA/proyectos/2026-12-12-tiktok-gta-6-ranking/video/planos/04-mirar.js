// «Next: watching your friends play it online. Pain.»
// Corte. Tú, en el sofá, mirando el celular: en él, el directo de tu amigo jugando (LIVE, corazones que suben). En
// «online» los comentarios de los demás suben rápido; en «Pain» la pantalla se raja.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { cara, AMIGOS, juegoPS, corazon, ciudad } from "../mundo.js";

const f = v.frase(4);
export const desde = f.t("next"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Twatch = f.t("watching"), Tfr = f.t("friends"), Ton = f.t("online"), Tpain = f.t("pain");
export const golpes = [Tfr, Tpain + 0.05];

export function dibuja(g, t) {
  const fg = g.createLinearGradient(0, 0, 0, 1920); fg.addColorStop(0, "#1a0f2a"); fg.addColorStop(1, "#08050d"); g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  const sac = 20 * pulso(t, Tpain + 0.08, 0.1) * Math.sin(t * 80);
  const e = entra(tramo(t, desde, desde + 0.4)), z = mez(0.8, 1, e) + 0.02 * (t - desde);
  g.save(); g.translate(540 + sac, 1000); g.scale(z, z); g.rotate(-0.04);
  // el celular
  const W = 560, H = 1000;
  g.save(); g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 80; g.fillStyle = "#0c0c10"; k.redondo(g, -W / 2, -H / 2, W, H, 70); g.fill(); g.restore();
  g.save(); k.redondo(g, -W / 2 + 20, -H / 2 + 20, W - 40, H - 40, 54); g.clip();
  g.translate(-W / 2 + 20, -H / 2 + 20); const sw = W - 40, sh = H - 40;
  g.save(); g.translate(0, sh * 0.12); ciudad(g, sw, sh * 0.5, t, { paleta: "neon" }); g.restore();
  g.fillStyle = "#120a1c"; g.fillRect(0, sh * 0.62, sw, sh * 0.38); g.fillStyle = "#120a1c"; g.fillRect(0, 0, sw, sh * 0.12);
  g.fillStyle = "#ff2d55"; k.redondo(g, 30, 40, 110, 46, 10); g.fill(); g.fillStyle = "#fff"; g.font = "900 30px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("LIVE", 85, 64);
  const a = AMIGOS[1]; cara(g, sw - 90, sh * 0.12 + 90, 60, a.tono, a.piel, a.pelo, 0.5 + 0.5 * Math.sin(t * 14), 0.6);
  // los comentarios que suben
  const vel = mez(30, 220, suave(tramo(t, Ton - 0.2, Ton + 0.4)));
  for (let i = 0; i < 9; i++) {
    const y = sh - ((t - desde) * vel + i * 70) % (sh * 0.38);
    if (y < sh * 0.62) continue;
    g.fillStyle = "rgba(255,255,255,0.12)"; k.redondo(g, 30, y, 200 + (i * 73) % 250, 40, 20); g.fill();
    g.fillStyle = ["#ff7f7f", "#7fbfff", "#ffdf7f"][i % 3]; g.beginPath(); g.arc(52, y + 20, 12, 0, 7); g.fill();
  }
  for (let i = 0; i < 6; i++) { const u = ((t - desde) * 0.8 + i / 6) % 1; g.save(); g.globalAlpha *= 1 - u; corazon(g, sw - 70 + Math.sin(u * 8 + i) * 20, sh * 0.6 - u * 300, 50); g.restore(); }
  g.restore();
  // la grieta
  const gr = entra(tramo(t, Tpain, Tpain + 0.08));
  if (gr > 0) {
    g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 4; const r = k.azar(4);
    for (let i = 0; i < 9; i++) { let x = 40, y = -80; g.beginPath(); g.moveTo(x, y); const a0 = i * 0.7; for (let j = 0; j < 5; j++) { x += Math.cos(a0 + (r() - 0.5)) * 90 * gr; y += Math.sin(a0 + (r() - 0.5)) * 90 * gr; g.lineTo(x, y); } g.stroke(); }
  }
  g.restore();
  sombraSubtitulos(g, t);
}
