// UP TO 25% OFF. IN STOCK.  Amarillo con la estrella morada; el número corre de 0 a 25; en «in stock» el sello verde.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, pega, flash, chispas } from "../mundo.js";
import { sello } from "../escenarios.js";
const f = v.frase(11);
export const desde = f.t("up") - 0.12;
export const entrada = "corte";
const { tramo, suave } = k;
const T25 = f.t("25"), Toff = f.t("off"), Tin = f.t("in");
export const golpes = [T25, Toff, Tin];
const back = (u) => { const c1 = 1.9, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };
export function dibuja(g, t) {
  fondo(g, t * 3, "amarillo", 540, 960);
  const u = tramo(t, desde, desde + 0.3);
  g.save(); g.translate(540, 1000); g.rotate(t * 0.8); const s = back(u); g.scale(s, s);
  g.beginPath(); for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, r = i % 2 ? 380 : 460; g[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); }
  g.closePath(); g.fillStyle = "#4a1fd0"; g.shadowColor = "rgba(60,20,0,0.35)"; g.shadowBlur = 50; g.fill(); g.restore();
  const uu = tramo(t, f.t("up"), f.t("up") + 0.25); if (uu > 0) pega(g, "UP TO", 540, 760, 110, { s: back(uu), borde: "#24106e" });
  const nc = tramo(t, f.t("to"), T25 + 0.05), num = Math.round(25 * suave(nc));
  if (nc > 0) pega(g, `${num}%`, 540, 1000, 300, { cara: "#ffd23f", borde: "#24106e", s: 0.85 + 0.25 * k.pulso(t, T25 + 0.08, 0.1) });
  const uo = tramo(t, Toff, Toff + 0.25); if (uo > 0) pega(g, "OFF", 540, 1250, 150, { s: back(uo), borde: "#24106e" });
  sello(g, "IN STOCK", 540, 1560, 110, tramo(t, Tin, Tin + 0.3), -0.1, "#1fa83a");
  chispas(g, 540, 1000, 420, tramo(t, T25, T25 + 0.7), "255,255,255");
  flash(g, tramo(t, T25, T25 + 0.25), "255,255,255", 0.5);
  vineta(g, 0.5);
}
