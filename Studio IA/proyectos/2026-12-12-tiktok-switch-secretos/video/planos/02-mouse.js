// Frase 3: «Turn the controller on its side... it's a mouse.» Una mesa de madera pintada; el Joy-Con azul está de pie y
// en «side» gira y se tumba; en «mouse» se desliza sobre la mesa y un cursor recorre la pantalla de la Switch 2 de
// arriba, con un clic. #1.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { fondo, papel, consola, joycon, cursor, numero, bloque, pinceladas } from "../mundo.js";
const f = v.frase(3);
export const desde = f.t("turn");
export const entrada = "corte";
const { tramo, suave, entra, sale, mez, pulso } = k;
const Tside = f.t("side"), Tmouse = f.t("mouse");
export const golpes = [Tside + 0.3, Tmouse];

function ruta(u) { return [mez(540, 760, Math.sin(u * 5) * 0.5 + 0.5) - 120 * Math.cos(u * 3), 1450 + 90 * Math.sin(u * 4)]; }

export function dibuja(g, t) {
  // la mesa
  g.fillStyle = "#7a4a2a"; g.fillRect(0, 0, 1080, 1920);
  pinceladas(g, -100, -100, 1300, 2100, "#a86a3a", 80, 200, 0.02, 0.16);
  bloque(g, -40, -40, 1160, 1130, ["#2a3a5a", "#1a2440"], { sem: 201, borde: 0.3 });
  // la consola en la base (arriba), con su pantalla: un escritorio y el cursor
  const mov = tramo(t, Tmouse - 0.1, Tmouse + 1.2);
  const [mx, my] = ruta(mov);
  consola(g, 540, 830, 0.92, 0, { pantalla: (gg, w, h) => {
    const sg = gg.createLinearGradient(0, 0, w, h); sg.addColorStop(0, "#4a8ae8"); sg.addColorStop(1, "#8a4ae8"); gg.fillStyle = sg; gg.fillRect(0, 0, w, h);
    for (let i = 0; i < 6; i++) { const x = w * (0.12 + (i % 3) * 0.3), y = h * (0.25 + Math.floor(i / 3) * 0.4); gg.fillStyle = ["#ffd166", "#ff7a5a", "#7ae0a0", "#fff", "#ff5a8a", "#5ad0ff"][i]; k.redondo(gg, x, y, w * 0.18, h * 0.25, 14); gg.fill(); }
    if (mov > 0) cursor(gg, w * 0.15 + (mx - 380) * 1.6, h * 0.2 + (my - 1360) * 1.4, 1.4, pulso(t, Tmouse + 0.8, 0.1));
  } });
  // el Joy-Con: de pie, gira y se tumba en «side», se desliza en «mouse»
  const tumba = suave(tramo(t, Tside - 0.25, Tside + 0.25));
  const [jx, jy] = mov > 0 ? ruta(mov) : [540, 1450];
  joycon(g, jx, jy, 420, mez(0, Math.PI / 2, tumba) + 0.1 * Math.sin(mov * 6), "azul");
  numero(g, 1, entra(tramo(t, desde, desde + 0.3)), 170, 640);
  papel(g);
  sombraSubtitulos(g, t);
}
