// Frase 3: «No PS5? Get the Switch 2: Mario Kart World, and Metroid Prime 4 at 120 frames per second, anywhere.»
// En «No PS5?» el PS5 aparece en el centro y una cruz roja lo tacha. En «Get» cae la Switch 2 sobre un pedestal
// magenta con estallido; su pantalla corre la carrera. En «120» un «120 FPS» dorado gigante con rayos. En «anywhere»
// la consola se separa de la base y sale «PLAY ANYWHERE».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { arena, pedestal, consola, juego, ps5, aura, grande, rayos, cartel, logro, velo, flash, estallido, MAG, ORO, ROJO } from "../mundo.js";
const f = v.frase(3);
export const desde = f.t("no");
export const entrada = "corte";
const { tramo, suave, entra, mez } = k;
const Tps5 = f.t("ps5"), Tget = f.t("get"), Tmario = f.t("mario"), T120 = f.t("120"), Tany = f.t("anywhere");
export const golpes = [Tps5 + 0.3, Tget + 0.3, T120, Tany];

export function dibuja(g, t) {
  const cae = tramo(t, Tget, Tget + 0.35);
  arena(g, t, { col1: MAG, col2: "255,120,60", peligro: 0.5 * tramo(t, Tps5, Tps5 + 0.3) * (1 - tramo(t, Tget, Tget + 0.2)) });
  // el PS5 tachado, que se va al caer la Switch
  if (cae < 1) {
    g.save(); g.globalAlpha *= 1 - cae; g.translate(0, cae * 300);
    aura(g, 540, 1000, 500, "60,120,255", 0.5); ps5(g, 540, 1300, 620, { tachado: tramo(t, Tps5 + 0.1, Tps5 + 0.6) });
    g.restore();
  }
  if (cae > 0) {
    const u = Math.min(1, cae), y = mez(300, 1080, u * u);
    rayos(g, 540, 820, 900, t, ORO, tramo(t, T120, T120 + 0.3));
    pedestal(g, 540, 1290, 720, t, MAG);
    aura(g, 540, 1080, 560, MAG, 0.8);
    const sep = suave(tramo(t, Tany, Tany + 0.5));
    consola(g, 540, y - 60 * sep + 8 * Math.sin(t * 2), 0.72, 0, { yaw: 0.2 * Math.sin(t * 0.8) * u, sep: 0, pantalla: (gg, w, h) => juego(gg, w, h, t, mez(1, 2.2, tramo(t, T120, T120 + 0.3))) });
    estallido(g, 540, 1200, tramo(t, Tget + 0.3, Tget + 1.1), MAG, 26, 4, 480);
  }
  cartel(g, "MARIO KART WORLD", 540, 1470, 52, tramo(t, Tmario, Tmario + 0.3) * (1 - tramo(t, T120 - 0.2, T120)), MAG);
  grande(g, "120 FPS", 540, 760, 170, tramo(t, T120, T120 + 0.35), "dorado");
  logro(g, "PLAY ANYWHERE", tramo(t, Tany, Tany + 1.8), 1480, ORO);
  flash(g, tramo(t, Tget + 0.3, Tget + 0.55), "255,150,230", 0.35);
  flash(g, tramo(t, T120, T120 + 0.3), "255,220,120", 0.35);
  velo(g, 0.5);
  sombraSubtitulos(g, t);
}
