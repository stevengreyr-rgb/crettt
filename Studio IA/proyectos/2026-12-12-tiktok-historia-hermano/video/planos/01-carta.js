// Frases 1-2, en la sala de noche. «Last Christmas, my little brother stopped believing in Santa.» Fotograma 0: la carta a
// Santa, hecha una bola, cae girando al bote; el pequeño, de espaldas junto al árbol, baja la cabeza; en «believing» las
// luces del árbol se apagan un poco. «He said Santa never brings what he actually asks for.»: sale un globo de
// pensamiento (el recuerdo): una caja de regalo se abre en «never» y salta un calcetín en «brings»; el pequeño, decepcionado.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { nieve, sala, papel, peque, carta, bote, nube, cajaRegalo, calcetin, cara } from "../mundo.js";
export const desde = 0;
const { tramo, suave, entra, mez, pulso } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tbel = f1.t("believing"), The = f2.t("he"), Tnever = f2.t("never"), Tbrings = f2.t("brings"), Tasks = f2.t("asks");
const FIN = v.frase(3).t("so");
export const golpes = [0.9, Tnever, Tbrings + 0.1];

export function dibuja(g, t) {
  const z = mez(1.45, 1.0, suave(tramo(t, 0, 3.2))) * mez(1, 1.08, suave(tramo(t, 3.2, FIN)));
  sala(g, t, { luces: mez(0.9, 0.4, suave(tramo(t, Tbel - 0.2, Tbel + 0.6))), z, dx: mez(-120, 0, suave(tramo(t, 0, 3.2))), dy: mez(-260, 0, suave(tramo(t, 0, 3.2))) });
  g.save(); g.translate(540 + mez(-120, 0, suave(tramo(t, 0, 3.2))), 1000 + mez(-260, 0, suave(tramo(t, 0, 3.2)))); g.scale(z, z); g.translate(-540, -1000);
  bote(g, 820, 1520, 1.1);
  // la bola de papel: cae en arco y entra al bote (rebota en el borde)
  const u = tramo(t, 0, 0.85);
  if (u < 1) carta(g, mez(560, 820, u), mez(620, 1260, u * u) - 60 * Math.sin(u * Math.PI), 300, { arrugada: 1, giro: t * 5 });
  peque(g, 470, 1560, 1.3, { triste: suave(tramo(t, 0.6, Tbel + 0.3)) });
  g.restore();
  // el recuerdo
  const nE = entra(tramo(t, The - 0.25, The + 0.15)), nS = suave(tramo(t, FIN - 0.55, FIN - 0.25));
  const al = nE * (1 - nS);
  if (al > 0) {
    const cx = 540, cy = 830, r = 330 * mez(0.6, 1, nE);
    nube(g, cx, cy, r, 470, 1250, al);
    g.save(); g.globalAlpha *= al; g.beginPath(); g.ellipse(cx, cy, r * 1.0, r * 0.75, 0, 0, Math.PI * 2); g.clip();
    const tapa = entra(tramo(t, Tnever - 0.05, Tnever + 0.3));
    cajaRegalo(g, cx + 70, cy + 190, 260, tapa, tapa);
    const cE = entra(tramo(t, Tbrings - 0.05, Tbrings + 0.35));
    if (cE > 0) calcetin(g, cx + 70 + 40 * cE, cy + 10 - 150 * cE, 1.2, 0.4 * cE + 0.1 * Math.sin(t * 6));
    cara(g, cx - 170, cy + 40, 95, { boca: mez(1, -1, suave(tramo(t, Tbrings + 0.2, Tasks))), asombro: 0.6 * (1 - tramo(t, Tbrings + 0.2, Tasks)), sem: 200 });
    g.restore();
  }
  nieve(g, t, 0.35, 30);
  papel(g);
  sombraSubtitulos(g, t);
}
