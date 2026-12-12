// Frase 8: «Then he ran upstairs to wake up Dad.» Una escalera pintada en diagonal; el pequeño sube corriendo; arriba se
// abre la puerta y en «Dad» asoma el papá: despeinado, ojos de sueño, sombra de barba.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { papel, bloque, pinceladas, peque, cara, torso, velo } from "../mundo.js";
const f = v.frase(8);
export const desde = f.t("then");
export const entrada = "corte";
const { tramo, suave, entra, mez, pulso } = k;
const Tran = f.t("ran"), Twake = f.t("wake"), Tdad = f.t("dad");
export const golpes = [Tran, Tdad];

export function dibuja(g, t) {
  g.fillStyle = "#c98a5a"; g.fillRect(0, 0, 1080, 1920);
  pinceladas(g, -100, -100, 1300, 2100, "#e0a874", 60, 500, -0.6, 0.16);
  // la puerta de arriba (con luz de pasillo cuando se abre)
  const abre = suave(tramo(t, Twake - 0.2, Tdad - 0.1));
  bloque(g, 620, 560, 330, 560, ["#3a2414", "#1a0a04"], { sem: 501, borde: 0.4 });
  g.save(); g.translate(620, 560); g.transform(1 - 0.7 * abre, 0.1 * abre, 0, 1, 0, 0);
  bloque(g, 0, 0, 330, 560, ["#f0e2c8", "#c9b08a"], { sem: 502, borde: 0.7 });
  g.restore();
  // el papá asoma
  const p = entra(tramo(t, Tdad - 0.25, Tdad + 0.1));
  if (p > 0) {
    const x = mez(900, 800, p), y = 800;
    torso(g, x, y, 110, ["#6b8fc9", "#3a5a8a"], 0, 520);
    cara(g, x, y, 110, { pelo: "#4a3020", piel: ["#f0c09a", "#c08058"], boca: -0.2, ojos: 0.3 + 0.2 * Math.sin(t * 2), despeinado: 1, barba: 1, sem: 510 });
  }
  // la escalera: peldaños de abajo a la izquierda a arriba a la derecha
  for (let i = 0; i < 9; i++) {
    const x = -60 + i * 85, y = 1900 - i * 95;
    bloque(g, x, y - 40, 900, 60, ["#8a5a36", "#5a3a20"], { sem: 530 + i, borde: 0.6 });
    bloque(g, x, y + 20, 900, 90, ["#6a4024", "#3a2414"], { sem: 540 + i, borde: 0.3 });
  }
  // el pequeño sube (de espaldas)
  const u = suave(tramo(t, Tran - 0.1, Tdad - 0.15)), paso = Math.abs(Math.sin(t * 14)) * (u > 0 && u < 1 ? 1 : 0);
  peque(g, mez(260, 620, u), mez(1880, 1160, u) - paso * 20, mez(0.95, 0.72, u), { salta: 0 });
  velo(g, 0.9);
  papel(g);
  sombraSubtitulos(g, t);
}
