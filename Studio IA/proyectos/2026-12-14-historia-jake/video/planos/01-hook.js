// THIS KID SAVED FOR 8 MONTHS... AND ALMOST LOST EVERYTHING.
// Jake abraza su bote lleno, que brilla, en su cuarto de noche. En «lost» los billetes salen volando del bote,
// la luz se enfría, Jake se asusta y la pantalla tiembla.
import * as k from "#kit";
import { v } from "#voz";
import { linea, flash, vineta, ROJO } from "../mundo.js";
import { jake, bote, cuarto, billete } from "../jake.js";
export const desde = 0;
export const entrada = "corte";
const { tramo, suave, entra, mez, azar } = k;
const f = v.frase(1), Tand = f.t("and"), Tlost = f.t("lost"), Tev = f.t("everything");
export const golpes = [f.t("eight"), Tlost];
const tiembla = (t, t0) => 22 * Math.exp(-(((t - t0) / 0.12) ** 2)) * Math.sin(t * 90);
const R = azar(11), VUELAN = Array.from({ length: 26 }, () => [R() * 2 - 1, 0.6 + R() * 0.9, R() * 6, R() * 0.25]);
export function dibuja(g, t) {
  const frio = suave(tramo(t, Tlost - 0.1, Tlost + 0.4));
  const sh = tiembla(t, Tlost + 0.05);
  const zoom = mez(1.18, 1.0, suave(tramo(t, 0, 2.6))) + 0.12 * suave(tramo(t, Tlost, Tev + 0.9));
  g.save(); g.translate(540 + sh, 1250 + sh * 0.4); g.scale(zoom, zoom); g.translate(-540, -1250);
  cuarto(g, t, { calor: 1 - frio * 0.85 });
  const susto = t > Tlost - 0.05;
  const encima = (g2) => bote(g2, 0, -130, 200, mez(1, 0.35, suave(tramo(t, Tlost, Tev + 0.5))), (1 - frio) * (0.7 + 0.3 * Math.sin(t * 4)), t);
  jake(g, 540, 1850, 1.45, { cara: susto ? "susto" : "feliz", ojosCerrados: !susto, abraza: 1, encima, salta: susto ? 25 * entra(tramo(t, Tlost, Tlost + 0.15)) * (1 - tramo(t, Tlost + 0.15, Tlost + 0.5)) : 6 * Math.sin(t * 5) });
  // billetes que salen volando del bote
  for (const [vx, vy, giro, d] of VUELAN) {
    const u = tramo(t, Tlost + d, Tlost + d + 1.3); if (u <= 0) continue;
    const x = 540 + vx * 900 * u, y = 1340 - (vy * 1400 * u - 500 * u * u);
    billete(g, x, y, 120, giro + u * 6 * vx, 1 - tramo(u, 0.7, 1));
  }
  g.restore();
  // tinte rojo de alarma
  if (frio > 0) { g.fillStyle = `rgba(200,20,40,${0.18 * frio})`; g.fillRect(0, 0, 1080, 1920); }
  // textos
  const sale1 = tramo(t, Tand - 0.1, Tand + 0.1);
  linea(g, [["THIS", -0.2], ["KID", f.t("kid")], ["SAVED", f.t("saved")], ["FOR", f.t("for")]], 540, 300, 92, t, { sale: sale1 });
  linea(g, [["8", f.t("eight"), "#ffd23f"], ["MONTHS", f.t("months"), "#ffd23f"]], 540, 470, 185, t, { sale: sale1 });
  linea(g, [["...AND", Tand], ["ALMOST", f.t("almost")]], 540, 300, 110, t);
  linea(g, [["LOST", Tlost, ROJO]], 540, 470, 200, t);
  linea(g, [["EVERYTHING", Tev, ROJO]], 540, 650, 150, t);
  flash(g, tramo(t, Tlost, Tlost + 0.2), "255,80,80", 0.45);
  flash(g, tramo(t, f.t("eight"), f.t("eight") + 0.2), "255,230,150", 0.3);
  vineta(g, 0.9);
}
