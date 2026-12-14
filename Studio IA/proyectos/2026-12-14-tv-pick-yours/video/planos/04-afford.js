// «You said you couldn't afford it?» Barrido al mundo rojo. La Switch 2 en gris, apagada, gira despacio; la píldora
// negra se escribe palabra a palabra.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, pildora, latigo, sombra, SUELO } from "../mundo.js";

const f = v.frase(4);
export const desde = f.t("you") - 0.2;
export const entrada = "corte";
const { tramo, entra, mez } = k;
const Taf = f.t("afford");
export const golpes = [f.t("you"), Taf];

export function dibuja(g, t) {
  fondo(g, t, "rojo");
  g.fillStyle = "rgba(40,0,0,0.25)"; g.fillRect(0, 0, 1080, 1920);
  const u = entra(tramo(t, desde, desde + 0.5));
  const temb = 8 * Math.exp(-(((t - Taf - 0.1) / 0.12) ** 2)) * Math.sin(t * 90);
  const w = mez(860, 920, tramo(t, desde, desde + 1.6)), cx = mez(1300, 540, u) + temb, cy = 1130;
  sombra(g, cx, SUELO + 20, w * 0.8, 0.6);
  g.save(); g.filter = "brightness(0.75)"; prod(g, "switch", cx, cy, w, mez(0.9, -0.15, u), { gris: 1 }); g.restore();
  pildora(g, [["YOU", f.t("you")], ["SAID", f.t("said")], ["YOU", f.t("you", 2)], ["COULDN'T", f.t("couldn't")], ["AFFORD", Taf], ["IT.", f.t("it")]], 540, 560, 50, t + 0.1, "rojo");
  latigo(g, tramo(t, desde - 0.05, desde + 0.35));
  vineta(g, 1.2);
}
