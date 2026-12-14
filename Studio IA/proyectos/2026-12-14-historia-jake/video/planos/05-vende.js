// SOLD HIS OLD GAMES. HIS BIKE. EVEN HIS BIRTHDAY MONEY.  Fondo amarillo: cada cosa cae al centro, le cae el sello
// SOLD y sale volando convertida en billetes hacia el bote.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, linea, latigo, ROJO } from "../mundo.js";
import { billete } from "../jake.js";
import { juego, bici, tarjeta, sello } from "../escenarios.js";
const f = v.frase(4);
export const desde = f.t("he") - 0.1;
export const entrada = "corte";
const { tramo, entra, mez, suave, azar } = k;
const T1 = f.t("games"), T2 = f.t("bike"), T3 = f.t("birthday");
const fin = v.frase(5).inicio - 0.1;
export const golpes = [T1 + 0.25, T2 + 0.25, T3 + 0.35];
const back = (u) => { const c1 = 1.8, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };
const COSAS = [
  [T1 - 0.35, T2 - 0.1, (g, s, r) => { juego(g, 430, 1080, 260 * s, -0.12 + r, "#e60012"); juego(g, 650, 1100, 260 * s, 0.14 + r, "#2d8cff"); }],
  [T2 - 0.15, T3 - 0.25, (g, s, r, t) => bici(g, 540, 1180, 1.25 * s, r, t)],
  [T3 - 0.3, fin, (g, s, r) => tarjeta(g, 540, 1080, 560 * s, -0.08 + r)],
];
export function dibuja(g, t) {
  fondo(g, t * 2, "amarillo", 540, 1080);
  COSAS.forEach(([t0, t1, dib], i) => {
    if (t < t0 || t > t1 + 0.5) return;
    const u = tramo(t, t0, t0 + 0.35), sale = tramo(t, t1 - 0.05, t1 + 0.3), st = t0 + 0.55;
    g.save(); g.translate(sale * -1400, -sale * 300);
    dib(g, back(u), 0.4 * (1 - entra(u)) + 0.03 * Math.sin(t * 3), t);
    sello(g, "SOLD", 560, 1060, 130, tramo(t, st, st + 0.25), -0.22);
    g.restore();
    // billetes que salen
    const ub = tramo(t, st + 0.1, st + 1); if (ub > 0 && ub < 1) { const r = azar(i + 3); for (let j = 0; j < 9; j++) billete(g, 540 + (r() - 0.5) * 1100 * ub, 1060 - r() * 900 * ub + ub * ub * 500, 110, r() * 6 + ub * 4, 1 - ub); }
  });
  const B = { borde: "#5a2a00" };
  const h2 = f.t("his", 2), ev = f.t("even"), s1 = tramo(t, h2 - 0.2, h2 - 0.02), s2 = tramo(t, ev - 0.2, ev - 0.02);
  linea(g, [["SOLD", f.t("sold"), ROJO], ["HIS", f.t("his")], ["OLD", f.t("old")]], 540, 300, 110, t, { ...B, sale: s1 });
  linea(g, [["GAMES", T1]], 540, 450, 150, t, { ...B, sale: s1 });
  linea(g, [["HIS", f.t("his", 2)], ["BIKE.", T2]], 540, 380, 160, t, { ...B, sale: s2 });
  linea(g, [["EVEN", f.t("even")], ["HIS", f.t("his", 3)]], 540, 300, 110, t, B);
  linea(g, [["BIRTHDAY", T3], ["MONEY", f.t("money")]], 540, 450, 120, t, B);
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  vineta(g, 0.5);
}
