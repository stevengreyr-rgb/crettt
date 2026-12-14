// YOU SAID YOU COULDN'T AFFORD IT.  Rojo oscuro, la Switch 2 en gris entra despacio y tiembla en «afford».
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, linea, latigo, sombra, SUELO } from "../mundo.js";
const f = v.frase(9);
export const desde = f.t("you") - 0.12;
export const entrada = "corte";
const { tramo, entra, mez } = k;
const Taf = f.t("afford");
export const golpes = [f.t("you"), Taf];
export function dibuja(g, t) {
  fondo(g, t, "rojo");
  g.fillStyle = "rgba(30,0,0,0.35)"; g.fillRect(0, 0, 1080, 1920);
  const u = entra(tramo(t, desde, desde + 0.5));
  const temb = 10 * Math.exp(-(((t - Taf - 0.1) / 0.12) ** 2)) * Math.sin(t * 90);
  const w = mez(860, 920, tramo(t, desde, desde + 1.3)), cx = mez(1400, 540, u) + temb;
  sombra(g, cx, SUELO + 20, w * 0.8, 0.6);
  g.save(); g.filter = "brightness(0.7)"; prod(g, "switch", cx, 1150, w, mez(0.9, -0.15, u), { gris: 1 }); g.restore();
  const B = { borde: "#3a0004" };
  linea(g, [["YOU", f.t("you")], ["SAID", f.t("said")], ["YOU", f.t("you", 2)]], 540, 440, 110, t, B);
  linea(g, [["COULDN'T", f.t("couldnt")]], 540, 590, 130, t, B);
  linea(g, [["AFFORD", Taf, "#ffd23f"], ["IT.", f.t("it"), "#ffd23f"]], 540, 750, 140, t, B);
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  vineta(g, 1.3);
}
