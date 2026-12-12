// «Because almost everyone makes the same three mistakes... and the last one hurts the most.»
// Corte. Tres tarjetas «MISTAKE» caen de canto y se dan la vuelta en 3D una tras otra en «three»/«mistakes». En «last»
// la cámara se va a la tercera, que se pone roja y tiembla en «hurts».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { alerta, placa } from "../mundo.js";

const f = v.frase(2);
export const desde = f.t("because"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T3 = f.t("three"), Tm = f.t("mistakes"), Tlast = f.t("last"), Thurt = f.t("hurts");
export const golpes = [T3, T3 + 0.25, T3 + 0.5, Thurt];

export function dibuja(g, t) {
  alerta(g, t, 0.6);
  const foco = suave(tramo(t, Tlast - 0.1, Tlast + 0.5));
  const z = mez(0.48, 0.95, foco), camX = mez(0, 330, foco);
  for (let i = 0; i < 3; i++) {
    const t0 = desde + 0.1 + i * 0.2, cae = entra(tramo(t, t0, t0 + 0.4)), gira = entra(tramo(t, T3 + i * 0.25, T3 + i * 0.25 + 0.45));
    if (cae <= 0) continue;
    const roja = i === 2 ? suave(tramo(t, Tlast, Thurt)) : 0;
    const tiembla = i === 2 ? 14 * pulso(t, Thurt + 0.2, 0.35) * Math.sin(t * 70) : 0;
    const y = mez(-600, 1080, cae) + 10 * Math.sin(t * 2 + i);
    g.save(); g.globalAlpha *= i === 2 ? 1 : mez(1, 0.35, foco);
    placa(g, i + 1, mez(540 + (i - 1) * 330, 540 + (i - 2) * 700, foco) + tiembla, y, i === 2 ? z : mez(0.48, 0.7, foco), (1 - gira) * Math.PI * 0.9, roja);
    g.restore();
  }
  sombraSubtitulos(g, t);
}
