// «We've only got a few left. Link in bio.»
// Corte en «We've»: dos estantes con seis cajas de la Switch 2. En «only» y «few» se van hasta quedar dos; sale
// «ONLY A FEW LEFT». En «Link» entra el botón «LINK IN BIO» y late hasta el final.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estudio, estante, velo, vineta, rotulo, boton, caja3d, ROJO_N } from "../mundo.js";

const f = v.frase(6);
export const desde = f.t("we've"), entrada = "corte";
const { tramo, entra, pulso, mez, suave } = k;
const Ton = f.t("only"), Tfe = f.t("few"), Tli = f.t("link");
export const golpes = [Tfe, Tli];

export function dibuja(g, t) {
  const s = t - desde;
  estudio(g, t, ROJO_N, 1);
  const ida = [Ton - 0.05, Ton + 0.12, Tfe - 0.12, Tfe + 0.05], orden = [0, 5, 2, 3];
  const q = (i) => { const j = orden.indexOf(i); return j < 0 ? 0 : tramo(t, ida[j], ida[j] + 0.35); };
  const z = mez(1.08, 1, suave(tramo(s, 0, 1.2)));
  g.save(); g.translate(540, 1100); g.scale(z, z); g.translate(-540, -1100);
  estante(g, 540, 960, 1040, 3, caja3d, 260, (i) => q(i));
  estante(g, 540, 1250, 1040, 3, caja3d, 260, (i) => q(i + 3));
  g.restore();
  rotulo(g, "ONLY A FEW LEFT", 540, 640, 92, "rojo", tramo(t, Tfe, Tfe + 0.3));
  const b = entra(tramo(t, Tli - 0.05, Tli + 0.3));
  if (b > 0) boton(g, 540, 1400, 0.95 * b * (1 + 0.04 * Math.sin((t - Tli) * 6) * tramo(t, Tli + 0.4, Tli + 0.6)), "LINK IN BIO", pulso(t, Tli + 0.5, 0.08));
  vineta(g); velo(g, 0.6);
  sombraSubtitulos(g, t);
}
