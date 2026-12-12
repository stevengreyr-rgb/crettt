// «If you had to choose between the Nintendo Switch 2 and the PS Portal... which one would you pick?»
// La arena. Fotograma 0: las dos consolas vuelan una contra otra desde los lados y chocan en el centro con un fogonazo;
// rebotan a su esquina (Switch 2 a la izquierda, roja; Portal a la derecha, azul). En «Switch 2» y en «Portal» cae
// su rótulo. En «which one would you pick?» la cámara se acerca y un «VS» en 3D se clava entre las dos en «pick».
import * as k from "#kit";
import { v } from "#voz";
const { suave, tramo, entra, sale, mez, pulso } = k;
import { arena, consola, portal, juego, juegoPS, destello, texto3d, rotulo, ROJO, AZUL } from "../mundo.js";

export const desde = 0;
const f = v.frase(1);
const Tsw = f.t("switch"), Tpo = f.t("portal"), Twh = f.t("which"), Tpick = f.t("pick");
const TCH = 0.32;
export const golpes = [TCH, Tsw + 0.1, Tpo + 0.1, Tpick];

export function dibuja(g, t) {
  const acerca = suave(tramo(t, Twh - 0.1, Tpick + 0.2)), z = mez(1, 1.12, acerca);
  arena(g, t, 0.5 + 0.5 * suave(tramo(t, TCH, TCH + 0.4)), 0.5 + 0.5 * suave(tramo(t, TCH, TCH + 0.4)));
  g.save(); g.translate(540, 1150); g.scale(z, z); g.translate(-540, -1150);
  // ida: chocan en TCH; vuelta: rebotan a su sitio
  const ida = tramo(t, 0, TCH), vuelta = entra(tramo(t, TCH, TCH + 0.55));
  const xs = t < TCH ? mez(-120, 470, ida * ida) : mez(470, 300, vuelta), xp = t < TCH ? mez(1200, 610, ida * ida) : mez(610, 790, vuelta);
  const sac = t < TCH + 0.35 ? Math.sin((t - TCH) * 60) * 14 * Math.max(0, 1 - (t - TCH) / 0.35) * (t > TCH ? 1 : 0) : 0;
  const giroS = t < TCH ? 0.2 : mez(-0.25, 0.06, vuelta), giroP = t < TCH ? -0.2 : mez(0.25, -0.06, vuelta);
  consola(g, xs + sac, 1150, 0.5, giroS, { yaw: 0.25, pantalla: (g, w, h) => juego(g, w, h, t) });
  portal(g, xp - sac, 1150, 520, { giro: giroP, pantalla: (g, w, h) => juegoPS(g, w, h, t) });
  g.restore();
  // el choque
  const d = t - TCH;
  if (d > 0 && d < 1) { k.fogonazo(g, 540, 1150, d, 1500, "255,240,230"); destello(g, 540, 1150, Math.exp(-d * 4)); }
  rotulo(g, "SWITCH 2", 300, 1470, 64, ROJO, entra(tramo(t, Tsw - 0.05, Tsw + 0.2)));
  rotulo(g, "PS PORTAL", 790, 1470, 64, AZUL, entra(tramo(t, Tpo - 0.05, Tpo + 0.2)));
  const q = entra(tramo(t, Tpick - 0.1, Tpick + 0.15));
  if (q > 0) { g.save(); g.globalAlpha *= Math.min(1, q * 2); texto3d(g, "VS", 540, 860, 300 * mez(2.4, 1, q) * (1 + 0.05 * pulso(t, Tpick + 0.4, 0.14)), { cara: ["#ffffff", "#c9ccd2"], canto: "#55585f", prof: 26, giro: -0.06 }); g.restore(); destello(g, 540, 860, 0.8 * pulso(t, Tpick + 0.05, 0.12)); }
}
