// «One for the couch with friends... one for bed when everyone's asleep.»
// Corte. Pantalla partida en diagonal: arriba, el sofá cálido con la Switch 2 y dos amigos riéndose (en «couch» y
// «friends»); abajo, la cama a oscuras con el brillo azul del Portal bajo la manta (en «bed»), con «z» en «asleep».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { consola, juego, portal, juegoPS, cara, AMIGOS, futbol, fantasia } from "../mundo.js";

const f = v.frase(8);
export const desde = f.t("one"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tcouch = f.t("couch"), Tfr = f.t("friends"), Tbed = f.t("bed"), Tas = f.t("asleep");
export const golpes = [Tcouch, Tbed];

export function dibuja(g, t) {
  const div = 1080;   // la línea diagonal: de (0, div+120) a (1080, div-120)
  const ab = entra(tramo(t, Tbed - 0.2, Tbed + 0.3));
  // arriba: el sofá
  g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(1080, 0); g.lineTo(1080, div - 120); g.lineTo(0, div + 120); g.closePath(); g.clip();
  const fg = g.createLinearGradient(0, 0, 0, div); fg.addColorStop(0, "#5a3520"); fg.addColorStop(1, "#2a160c"); g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = "#8a4a2c"; k.redondo(g, -40, 860, 1160, 400, 60); g.fill(); g.fillStyle = "#9c5634"; for (let i = 0; i < 3; i++) { k.redondo(g, 20 + i * 350, 720, 330, 220, 50); g.fill(); }
  const e = entra(tramo(t, Tcouch - 0.1, Tcouch + 0.3)), fr = entra(tramo(t, Tfr - 0.1, Tfr + 0.3));
  if (fr > 0) { for (let i = 0; i < 2; i++) { const a = AMIGOS[i]; cara(g, i ? 820 : 260, 760 + (1 - fr) * 300, 120, a.tono, a.piel, a.pelo, 0.6, 1); } }
  consola(g, 540, mez(1200, 840, e), 0.5, -0.05, { pantalla: (gg, w, h) => futbol(gg, w, h, t) });
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 540, 700, 800, "blanca", 0.12); g.restore();
  g.restore();
  // abajo: la cama a oscuras
  g.save(); g.beginPath(); g.moveTo(0, div + 120); g.lineTo(1080, div - 120); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.closePath(); g.clip();
  g.fillStyle = "#05060d"; g.fillRect(0, 0, 1080, 1920);
  const lz = g.createRadialGradient(540, 1430, 30, 540, 1430, 600 * ab + 1); lz.addColorStop(0, "rgba(70,120,255,0.55)"); lz.addColorStop(1, "rgba(70,120,255,0)"); g.fillStyle = lz; g.fillRect(0, 900, 1080, 1020);
  g.fillStyle = "#1b244a"; g.beginPath(); g.moveTo(0, 1920); g.bezierCurveTo(150, 1350, 350, 1250, 540, 1260); g.bezierCurveTo(730, 1250, 930, 1350, 1080, 1920); g.closePath(); g.fill();
  if (ab > 0) portal(g, 540, 1430, 560 * ab, { pantalla: (gg, w, h) => fantasia(gg, w, h, t) });
  const z = suave(tramo(t, Tas - 0.3, Tas + 0.2));
  if (z > 0) { g.fillStyle = "#cfd8ff"; for (let i = 0; i < 3; i++) { const u = (t * 0.5 + i / 3) % 1; g.globalAlpha = z * Math.sin(Math.PI * u); g.font = `800 ${40 + 40 * u}px Figtree`; g.fillText("z", 860 + u * 60, 1250 - u * 140); } g.globalAlpha = 1; }
  g.restore();
  g.strokeStyle = "#ffd400"; g.lineWidth = 12; g.beginPath(); g.moveTo(0, div + 120); g.lineTo(1080, div - 120); g.stroke();
  sombraSubtitulos(g, t);
}
