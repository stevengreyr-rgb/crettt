// Frase 4: «Have a PS5? The Portal puts your games on an 8-inch screen in any room. GTA 6 in bed.»
// El PS5 a la izquierda, el Portal flotando a la derecha, unidos por ondas de señal. En «8-inch» una regla de neón
// cruza la pantalla en diagonal con «8"». En «room» la arena se vuelve un cuarto de noche: luna en la ventana y una
// cama con manta. En «GTA» el Portal baja hasta la cama y sale «GTA 6 IN BED».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { arena, pedestal, portal, juegoPS, ps5, aura, senal, grande, cartel, logro, velo, flash, estallido, particulas, CIAN, ORO } from "../mundo.js";
const f = v.frase(4);
export const desde = f.t("have");
export const entrada = "corte";
const { tramo, suave, entra, mez } = k;
const Tps5 = f.t("ps5"), T8 = f.t("8inch"), Troom = f.t("room"), Tgta = f.t("gta"), Tbed = f.t("bed");
export const golpes = [Tps5, T8, Troom, Tgta];
const AZ = "60,120,255";

function cuarto(g, t, u) {
  if (u <= 0) return;
  g.save(); g.globalAlpha *= u;
  const fg = g.createLinearGradient(0, 0, 0, 1920); fg.addColorStop(0, "#0c1030"); fg.addColorStop(1, "#05060f"); g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  // la ventana con la luna
  g.fillStyle = "#1a2460"; k.redondo(g, 640, 640, 320, 380, 18); g.fill();
  g.save(); k.redondo(g, 640, 640, 320, 380, 18); g.clip(); k.brillo(g, 840, 740, 300, "200,220,255", 0.5);
  g.fillStyle = "#f4f0d8"; g.beginPath(); g.arc(840, 740, 52, 0, Math.PI * 2); g.fill(); g.fillStyle = "#1a2460"; g.beginPath(); g.arc(864, 724, 46, 0, Math.PI * 2); g.fill(); g.restore();
  g.strokeStyle = "#2a2440"; g.lineWidth = 14; k.redondo(g, 640, 640, 320, 380, 18); g.stroke(); g.beginPath(); g.moveTo(800, 640); g.lineTo(800, 1020); g.moveTo(640, 830); g.lineTo(960, 830); g.stroke();
  particulas(g, t, 0, 0);
  // la cama: cabecero, almohada y manta con volumen
  const cab = g.createLinearGradient(0, 1000, 0, 1260); cab.addColorStop(0, "#5a3a7a"); cab.addColorStop(1, "#2a1a40"); g.fillStyle = cab; k.redondo(g, 60, 1000, 960, 300, 40); g.fill();
  const alm = g.createLinearGradient(0, 1150, 0, 1290); alm.addColorStop(0, "#f0eefa"); alm.addColorStop(1, "#a8a4c8"); g.fillStyle = alm; k.redondo(g, 140, 1150, 420, 150, 70); g.fill();
  const man = g.createLinearGradient(0, 1260, 0, 1920); man.addColorStop(0, "#3a6ae0"); man.addColorStop(1, "#14286a"); g.fillStyle = man;
  g.beginPath(); g.moveTo(-20, 1320); g.bezierCurveTo(300, 1250, 700, 1300, 1100, 1260); g.lineTo(1100, 1920); g.lineTo(-20, 1920); g.closePath(); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.18)"; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-20, 1420 + i * 120); g.bezierCurveTo(300, 1380 + i * 120, 700, 1440 + i * 120, 1100, 1400 + i * 120); g.stroke(); }
  g.restore();
}

export function dibuja(g, t) {
  const noche = suave(tramo(t, Troom - 0.1, Troom + 0.4));
  arena(g, t, { col1: AZ, col2: CIAN });
  cuarto(g, t, noche);
  // el PS5 y la señal (se quedan en el cuarto, al fondo a la izquierda)
  const sube = entra(tramo(t, desde, desde + 0.5));
  g.save(); g.globalAlpha *= 1 - noche;
  aura(g, 230, 950, 380, AZ, 0.5); ps5(g, 230, mez(1500, 1240, sube) - 0 * noche, 470);
  g.restore();
  const cama = suave(tramo(t, Tgta - 0.2, Tgta + 0.5));
  const px = mez(700, 560, cama), py = mez(980, 1130, cama), w = mez(560, 700, cama);
  if (noche < 1) { g.save(); g.globalAlpha *= 1 - noche; pedestal(g, 700, 1240, 500, t, AZ); g.restore(); }
  senal(g, 340, 950, px - w * 0.35, py, t, sube * (1 - cama));
  aura(g, px, py, w * 0.7, AZ, 0.5 + 0.3 * noche);
  portal(g, px, py + 6 * Math.sin(t * 2) * (1 - cama), w, { giro: -0.05 * cama, pantalla: (gg, W, H) => {
    juegoPS(gg, W, H, t, 1);
    // la regla de 8 pulgadas, en diagonal
    const ur = tramo(t, T8, T8 + 0.4) * (1 - tramo(t, Troom, Troom + 0.3));
    if (ur > 0) {
      gg.save(); gg.strokeStyle = `rgba(80,230,255,${ur})`; gg.lineWidth = H * 0.025; gg.shadowColor = "#30d8ff"; gg.shadowBlur = 30; gg.lineCap = "round";
      gg.beginPath(); gg.moveTo(W * 0.05, H * 0.92); gg.lineTo(mez(W * 0.05, W * 0.95, ur), mez(H * 0.92, H * 0.08, ur)); gg.stroke();
      gg.fillStyle = `rgba(0,0,0,${0.5 * ur})`; gg.fillRect(0, 0, W, H);
      gg.fillStyle = `rgba(255,255,255,${ur})`; gg.font = `900 ${H * 0.36}px Figtree`; gg.textAlign = "center"; gg.textBaseline = "middle"; gg.fillText('8"', W / 2, H / 2); gg.restore();
    }
  } });
  cartel(g, "8-INCH SCREEN", 540, 1470, 54, tramo(t, T8, T8 + 0.3) * (1 - noche), CIAN);
  cartel(g, "ANY ROOM", 540, 560 + 0, 54, tramo(t, Troom, Troom + 0.3) * (1 - cama), CIAN);
  estallido(g, px, py, tramo(t, Tgta + 0.3, Tgta + 1.1), ORO, 24, 7, 420);
  logro(g, "GTA 6 IN BED", tramo(t, Tgta + 0.2, Tgta + 2.2), 1520, ORO);
  flash(g, tramo(t, Troom, Troom + 0.3), "120,140,255", 0.3);
  velo(g, 0.5);
  sombraSubtitulos(g, t);
}
