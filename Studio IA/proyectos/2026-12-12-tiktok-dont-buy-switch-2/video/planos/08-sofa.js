// «Because the best part isn't playing alone... it's handing the second Joy-Con to someone on the couch.»
// «Your little brother. Your dad. That friend who swears he'll beat you.»
// Corte a la sala cálida de noche, la tele encendida con el juego. La Switch 2 en primer plano: en «handing» el Joy-Con
// derecho se separa y vuela hacia la derecha; en «couch» se ve el sofá con un hueco. Luego, en cada nombre, entra una
// cara (hermano, papá, el amigo) en el sofá; el amigo, en «beat», se ríe retando.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { sala, consola, control, MM, juego, cara, AMIGOS, futbol } from "../mundo.js";

const f = v.frase(8), f9 = v.frase(9);
export const desde = f.t("because"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tal = f.t("alone"), Thand = f.t("handing"), Tjoy = f.t("joycon"), Tcouch = f.t("couch");
const Tbro = f9.t("brother"), Tdad = f9.t("dad"), Tfr = f9.t("friend"), Tbeat = f9.t("beat");
export const golpes = [Thand + 0.1, Tcouch, Tbro, Tdad, Tfr, Tbeat];

function sofa(g, y) {
  g.fillStyle = "#6b3f2a"; k.redondo(g, -40, y, 1160, 420, 60); g.fill();
  g.fillStyle = "#7d4a31"; for (let i = 0; i < 3; i++) { k.redondo(g, 20 + i * 350, y - 150, 330, 260, 50); g.fill(); }
  const sh = g.createLinearGradient(0, y - 150, 0, y + 420); sh.addColorStop(0, "rgba(255,200,150,0.15)"); sh.addColorStop(1, "rgba(0,0,0,0.5)"); g.fillStyle = sh; g.fillRect(-40, y - 150, 1160, 570);
}

export function dibuja(g, t) {
  const sofaU = suave(tramo(t, Tjoy, Tcouch + 0.3));        // la cámara baja al sofá
  g.save(); g.translate(0, -sofaU * 300);
  sala(g, t, 1, (gg, w, h) => futbol(gg, w, h, t), { x: 540, y: 760, w: 900 });
  sofa(g, 1650);
  const caras = [[Tbro, 220, 0], [Tdad, 540, 1], [Tfr, 860, 2]];
  for (const [t0, x, i] of caras) {
    const e = entra(tramo(t, t0 - 0.1, t0 + 0.25));
    if (e <= 0) continue;
    const a = AMIGOS[i], rie = i === 2 ? suave(tramo(t, Tbeat - 0.1, Tbeat + 0.2)) : 0.3 * pulso(t, t0 + 0.6, 0.4);
    cara(g, x, 1560 + (1 - e) * 200 + 6 * Math.sin(t * 3 + i), 130 * e, a.tono, a.piel, a.pelo, 0.5 + 0.5 * Math.sin(t * 12 + i), rie);
  }
  g.restore();
  // la consola en primer plano: se separa el Joy-Con derecho y vuela al sofá
  const llega = entra(tramo(t, desde, desde + 0.5)), sep = entra(tramo(t, Thand - 0.05, Thand + 0.35)), vuela = suave(tramo(t, Tjoy, Tcouch + 0.2));
  const sale = suave(tramo(t, Tcouch, Tcouch + 0.5));
  if (sale < 1) {
    const yC = mez(1400, 1250, llega) + sale * 900;
    consola(g, 540 - sep * 60, yC, 0.85, -0.05, { sinR: vuela > 0.05, sep: 10 * sep, pantalla: (gg, w, h) => futbol(gg, w, h, t) });
    if (vuela > 0.05 || sep > 0) {
      const sx = mez(540 + 420, 860, vuela), sy = mez(yC, 1560 - 300, vuela) - 350 * Math.sin(Math.PI * vuela);
      g.save(); g.translate(sx, sy); g.rotate(vuela * Math.PI * 2); g.scale(MM * 0.85, MM * 0.85); g.translate(-19, 0); control(g, "R"); g.restore();
    }
  }
  sombraSubtitulos(g, t);
}
