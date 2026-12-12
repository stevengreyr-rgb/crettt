// «In the middle: Xbox. It works... but it's not where the hype lives.»
// Corte a la tabla: en «Xbox» la tarjeta verde cae en B. En «works» un «MEH» tibio sale a su lado; en «hype» el
// rótulo «HYPE» en neón pasa volando por encima de B hacia la fila S, que se enciende.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { atardecer, tablaCompleta, hueco, texto3d } from "../mundo.js";

const f = v.frase(5);
export const desde = f.t("in"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tworks = f.t("works"), Thype = f.t("hype"), Tlives = f.t("lives");
export const golpes = [f.t("xbox") + 0.3, Tworks, Thype];

export function dibuja(g, t) {
  atardecer(g, t, 0.6);
  const hacia = suave(tramo(t, Thype - 0.1, Tlives + 0.4));
  tablaCompleta(g, t, { foco: hacia > 0.5 ? "S" : "B", brillaS: hacia });
  const h = hueco("B");
  const p = entra(tramo(t, Tworks - 0.05, Tworks + 0.25)), pf = suave(tramo(t, Thype - 0.2, Thype + 0.2));
  if (p > 0 && pf < 1) { g.save(); g.globalAlpha *= 1 - pf; g.translate(h.x + 260, h.y); g.rotate(-0.08 + 0.1 * Math.sin(t * 6)); g.scale(p, p); g.fillStyle = "#e9e4f2"; k.redondo(g, -110, -50, 220, 100, 50); g.fill(); g.fillStyle = "#3a2350"; g.font = "900 62px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MEH", 0, 4); g.restore(); }
  const hy = tramo(t, Thype - 0.3, Tlives + 0.2);
  if (hy > 0 && hy < 1) {
    const x = mez(1300, 600, entra(hy)), y = mez(h.y, hueco("S").y, suave(hy));
    g.save(); texto3d(g, "HYPE", x, y, 120, { cara: ["#ffffff", "#ff9bea"], canto: "#7a1a6b", giro: -0.1 }); g.restore();
  }
  sombraSubtitulos(g, t);
}
