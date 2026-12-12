// «I have $550. Can I get a Switch 2 AND a PS Portal?»
// El plató amarillo. Desde el fotograma 0 caen billetes de 100 en lluvia sobre el centro; en «$550» el marcador cuenta
// hasta $550.00 y late. En «Switch» la Switch 2 salta a la izquierda; en «AND» un «+» enorme se clava en medio; en
// «Portal» el PS5 Portal salta a la derecha, y encima de los dos aparece un «?» amarillo.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { plato, billete, hud, consola, juego, portal, juegoPS, texto3d, arranque, ciudad } from "../mundo.js";

export const desde = 0;
const { suave, tramo, entra, mez, pulso } = k;
const f = v.frase(1), T550 = f.t("550"), Tsw = f.t("switch"), Tand = f.t("and"), Tpo = f.t("portal");
export const golpes = [T550, Tsw, Tand, Tpo];
const R = k.azar(21), BIL = Array.from({ length: 22 }, () => [R() * 1000 + 40, R() * 1.6, R() * 6, 0.6 + R() * 0.5]);

export function dibuja(g, t) {
  plato(g, t, 0.8 + 0.2 * pulso(t, T550 + 0.2, 0.3));
  const fuera = suave(tramo(t, Tsw - 0.3, Tsw + 0.3));
  for (const [x, t0, gi, z] of BIL) {
    const u = (t - t0 * 0.9 + 0.3) / 1.4;
    if (u <= 0) continue;
    const y = mez(-200, 1300, Math.min(1, u)) ;
    g.save(); g.globalAlpha *= 1 - fuera; billete(g, x, y, gi + u * 3, z, Math.cos(u * 6 + gi)); g.restore();
  }
  hud(g, t, entra(tramo(t, 0, 0.4)), { late: pulso(t, T550 + 0.6, 0.12) });
  const s = entra(tramo(t, Tsw - 0.05, Tsw + 0.3)), p = entra(tramo(t, Tpo - 0.1, Tpo + 0.25)), a = entra(tramo(t, Tand - 0.05, Tand + 0.15));
  if (s > 0) consola(g, mez(-400, 270, s), 1100 + 8 * Math.sin(t * 3), 0.5, -0.08, { yaw: 0.2, pantalla: (gg, w, h) => arranque(gg, w, h, t) });
  if (p > 0) portal(g, mez(1500, 810, p), 1105 + 8 * Math.sin(t * 3 + 1), 520, { giro: 0.08, pantalla: (gg, w, h) => ciudad(gg, w, h, t, { paleta: "neon" }) });
  if (a > 0) texto3d(g, "+", 540, 1100, 200 * mez(2.2, 1, a) * (1 + 0.05 * Math.sin(t * 6)), { cara: ["#fff7c2", "#ffd400"], canto: "#7a5a00" });
  const q = entra(tramo(t, Tpo + 0.2, Tpo + 0.5));
  if (q > 0) texto3d(g, "?", 540, 850, 220 * q, { cara: ["#fff7c2", "#ffd400"], canto: "#7a5a00", giro: 0.1 * Math.sin(t * 4) });
  sombraSubtitulos(g, t);
}
