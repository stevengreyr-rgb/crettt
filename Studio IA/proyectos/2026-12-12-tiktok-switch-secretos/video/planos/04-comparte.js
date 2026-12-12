// Frase 5: «Your friend doesn't have the game? Share it to their console, right there.» Dos Switch una al lado de la
// otra (la de arriba, la tuya, con el juego; la de abajo, la del amigo, vacía); el amigo, triste. En «Share» la portada
// del juego vuela de una pantalla a la otra con chispas; en «right there» la del amigo se enciende y él grita. #3, el
// «wow».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { fondo, papel, consola, juegoCarta, numero, cara, chispitas } from "../mundo.js";
const f = v.frase(5);
export const desde = f.t("your");
export const entrada = "corte";
const { tramo, suave, entra, sale, mez, pulso } = k;
const Tgame = f.t("game"), Tshare = f.t("share"), Tright = f.t("right");
export const golpes = [Tshare, Tright];

function pantallaJuego(gg, w, h, t, on) {
  const sg = gg.createLinearGradient(0, 0, 0, h); sg.addColorStop(0, "#ffb05a"); sg.addColorStop(1, "#ff5a7a"); gg.fillStyle = sg; gg.fillRect(0, 0, w, h);
  gg.fillStyle = "#ffe08a"; gg.beginPath(); gg.arc(w * 0.75, h * 0.3, h * 0.16, 0, Math.PI * 2); gg.fill();
  gg.fillStyle = "#3a8a5a"; for (let i = 0; i < 5; i++) { const x = ((i * 0.27 + t * 0.15) % 1.2 - 0.1) * w; gg.beginPath(); gg.moveTo(x - w * 0.12, h); gg.lineTo(x, h * 0.55); gg.lineTo(x + w * 0.12, h); gg.fill(); }
  gg.fillStyle = "#fff"; gg.beginPath(); gg.arc(w * 0.3, h * (0.62 - 0.08 * Math.abs(Math.sin(t * 5))), h * 0.07, 0, Math.PI * 2); gg.fill();
  if (on < 1) { gg.fillStyle = `rgba(10,10,14,${1 - on})`; gg.fillRect(0, 0, w, h); }
}

export function dibuja(g, t) {
  fondo(g, t, "#5a3a8a", "#7a5ab0", 7);
  const on = suave(tramo(t, Tright - 0.2, Tright + 0.15));
  consola(g, 540, 760, 0.7, -0.04, { pantalla: (gg, w, h) => pantallaJuego(gg, w, h, t, 1) });
  consola(g, 540, 1300, 0.7, 0.04, { pantalla: (gg, w, h) => pantallaJuego(gg, w, h, t, on) });
  // la portada vuela de arriba abajo
  const u = suave(tramo(t, Tshare - 0.1, Tright - 0.1));
  if (u > 0 && u < 1) {
    const x = 540 + Math.sin(u * Math.PI) * 300, y = mez(760, 1300, u);
    juegoCarta(g, x, y, 190 * (1 + 0.4 * Math.sin(u * Math.PI)), u * 6.28);
    chispitas(g, x - 100, x + 100, y + 60, t, 1, 20, 3);
  }
  if (on > 0) { k.brillo(g, 540, 1300, 1200 * on, "255,200,120", 0.6 * pulso(t, Tright + 0.1, 0.3)); chispitas(g, 200, 880, 1500, t, on, 30, 5); }
  // el amigo (abajo a la izquierda): triste y luego grita
  cara(g, 830, 1030, 100, { pelo: "#2a1a10", piel: ["#c9906a", "#8a5a3a"], boca: on > 0.5 ? 2.2 : -1, asombro: on, sem: 400 });
  numero(g, 3, entra(tramo(t, desde, desde + 0.3)) * (1 + 0.3 * pulso(t, Tshare, 0.2)), 170, 640);
  papel(g);
  sombraSubtitulos(g, t);
}
