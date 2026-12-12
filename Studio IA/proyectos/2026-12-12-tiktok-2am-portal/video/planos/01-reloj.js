// «POV: it's 2 AM, everyone's asleep... and you're not.»
// Desde el fotograma 0, el reloj digital enorme y rojo en la oscuridad marca 1:59; en «2» salta a 2:00 y late. En
// «everyone's» la cámara se aleja hacia fuera: la casa de noche, con luna y estrellas, todas las ventanas apagadas y
// «z» que suben. En «not» se enciende una sola ventana, azul: la tuya.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { noche, casa, reloj, zzz } from "../mundo.js";

export const desde = 0;
const { suave, tramo, entra, mez, pulso } = k;
const f = v.frase(1), T2 = f.t("2"), Tev = f.t("everyones"), Tnot = f.t("not");
export const golpes = [T2, Tnot];

export function dibuja(g, t) {
  const fuera = suave(tramo(t, Tev - 0.3, Tev + 0.9));
  // la casa (detrás, aparece al alejarse)
  if (fuera > 0) {
    g.save(); g.globalAlpha *= fuera;
    noche(g, t, 1);
    const z = mez(2.2, 1, fuera);
    g.save(); g.translate(540, 1300); g.scale(z, z); g.translate(-540, -1300);
    const mia = suave(tramo(t, Tnot - 0.05, Tnot + 0.25));
    casa(g, 540, 1500, 760, [0, 0, 0, 0, 0, mia], t);
    zzz(g, 300, 1060, t, 1 - mia * 0.5, 50); zzz(g, 760, 1060, t + 0.7, 1 - mia * 0.5, 50); zzz(g, 300, 1260, t + 1.3, 1 - mia * 0.5, 44);
    g.restore(); g.restore();
  }
  // el reloj (delante, se aleja y se va)
  if (fuera < 1) {
    g.save(); g.globalAlpha *= 1 - fuera;
    g.fillStyle = "#020205"; g.fillRect(0, 0, 1080, 1920);
    const txt = t < T2 + 0.08 ? "1:59" : "2:00";
    const z = mez(1.15, 1, entra(tramo(t, 0, 0.6))) * (1 + 0.05 * pulso(t, T2 + 0.1, 0.1)) * mez(1, 0.4, fuera);
    reloj(g, 540, mez(1040, 700, fuera), z, txt, 0.85 + 0.15 * pulso(t, T2 + 0.1, 0.15));
    g.restore();
  }
  sombraSubtitulos(g, t);
}
