// HE WASN'T EVEN CLOSE. HE ALMOST GAVE UP.  Calle de noche con lluvia, todo azul y gris: la barra del bote se queda
// lejos de la meta; luego Jake triste en primer plano, con una lágrima.
import * as k from "#kit";
import { v } from "#voz";
import { vineta, linea, pega } from "../mundo.js";
import { jake, bote } from "../jake.js";
import { calle, lluviaCae } from "../escenarios.js";
const f = v.frase(9);
export const desde = f.t("he") - 0.1;
export const entrada = "corte";
const { tramo, mez, suave, entra } = k;
const Th = f.t("he", 2);
export const golpes = [f.t("close"), f.t("gave")];
export function dibuja(g, t) {
  const z = mez(1, 1.45, suave(tramo(t, Th - 0.2, Th + 1.2)));
  g.save(); g.translate(540, 1150); g.scale(z, z); g.translate(-540, -1150);
  calle(g, t, 200);
  g.fillStyle = "rgba(40,60,110,0.45)"; g.fillRect(0, 0, 1080, 1920);
  jake(g, 540, 1800, 1.15, { cara: "triste", abraza: 1, lagrima: tramo(t, Th + 0.3, Th + 1.4), encima: (g2) => bote(g2, 0, -130, 190, 0.55, 0, t) });
  g.restore();
  lluviaCae(g, t, 1, 180);
  // barra: lejos de la meta
  const ub = tramo(t, desde, desde + 0.3), sb = tramo(t, Th - 0.2, Th);
  if (ub > 0 && sb < 1) {
    g.save(); g.globalAlpha = Math.min(1, ub * 3) * (1 - sb);
    const x0 = 140, w = 800, y = 640;
    g.fillStyle = "rgba(0,0,0,0.45)"; k.redondo(g, x0, y, w, 70, 35); g.fill();
    g.fillStyle = "#ff3b30"; k.redondo(g, x0 + 8, y + 8, (w - 16) * 0.55 * entra(tramo(t, desde + 0.1, desde + 0.7)), 54, 27); g.fill();
    g.fillStyle = "#ffd23f"; g.fillRect(x0 + w - 14, y - 30, 10, 130);
    g.restore();
    pega(g, "GOAL", 900, 590, 52, { borde: "#1a2440", cara: "#ffd23f", al: Math.min(1, ub * 3) * (1 - sb) });
  }
  linea(g, [["NOT", f.t("wasnt")], ["EVEN", f.t("even")], ["CLOSE.", f.t("close")]], 540, 300, 112, t, { borde: "#1a2440", sale: tramo(t, Th - 0.2, Th) });
  linea(g, [["HE", Th], ["ALMOST", f.t("almost")]], 540, 280, 120, t, { borde: "#1a2440" });
  linea(g, [["GAVE", f.t("gave")], ["UP.", f.t("up")]], 540, 450, 170, t, { borde: "#1a2440" });
  vineta(g, 1.4);
}
