// Frases 1-2. «Most people buy a Switch 2 and never find this.» Fotograma 0: la Switch 2 de verdad entra girando hacia
// la cámara; en su pantalla, un candado pintado que tiembla y en «never» revienta (chispas, «SECRET»). «Number three
// blew my mind.»: cinco cartas con «?» en abanico; en «three» la #3 se levanta y en «blew» estalla en luz dorada.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { fondo, papel, consola, sello, chispitas, bloque, ovalo } from "../mundo.js";
export const desde = 0;
const { tramo, suave, entra, sale, mez, pulso } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tnever = f1.t("never"), Tnum = f2.t("number"), Tthree = f2.t("three"), Tblew = f2.t("blew");
export const golpes = [Tnever, Tthree, Tblew];

function candado(g, w, h, t, abre) {
  g.fillStyle = "#14141c"; g.fillRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2 + 20, s = h * 0.32, tiembla = (1 - abre) * 6 * Math.sin(t * 40) * tramo(t, 0.6, Tnever);
  g.save(); g.translate(cx + tiembla, cy);
  // el arco: sube y gira al abrirse
  g.save(); g.translate(s * 0.32, -s * 0.35 - abre * s * 0.5); g.rotate(-abre * 0.8); g.translate(-s * 0.32, 0);
  g.strokeStyle = "#c9ccd6"; g.lineWidth = s * 0.16; g.beginPath(); g.arc(0, 0, s * 0.32, Math.PI, 0); g.lineTo(s * 0.32, s * 0.2); g.moveTo(-s * 0.32, 0); g.lineTo(-s * 0.32, s * 0.2); g.stroke();
  g.restore();
  bloque(g, -s * 0.55, -s * 0.3, s * 1.1, s * 0.85, ["#ffd166", "#c9862a"], { sem: 11, borde: 0.8 });
  ovalo(g, 0, s * 0.08, s * 0.09, s * 0.12, ["#5a3a0a", "#2a1a04"], { sem: 12, borde: 0 });
  g.restore();
  if (abre > 0) k.brillo(g, cx, cy, h * 1.6, "255,214,120", 0.8 * abre * (1 - 0.5 * tramo(t, Tnever + 0.3, Tnum)));
}

export function dibuja(g, t) {
  fondo(g, t, "#1f5a7a", "#3f8ab0", 3);
  // la consola: llega girando desde lejos y se queda; en «Number» sube y se hace pequeña
  const llega = entra(tramo(t, 0, 0.7)), sube = suave(tramo(t, Tnum - 0.4, Tnum + 0.2));
  const esc = mez(0.25, 0.98, llega) * mez(1, 0.62, sube), giro = mez(-1.4, -0.03, llega) + 0.02 * Math.sin(t * 2);
  const abre = entra(tramo(t, Tnever, Tnever + 0.3));
  const cy = mez(1080, 760, sube);
  consola(g, 540, cy, esc, giro, { pantalla: (gg, w, h) => candado(gg, w, h, t, abre) });
  chispitas(g, 200, 880, cy + 160, t, abre * (1 - sube), 30);
  if (abre > 0 && sube < 1) sello(g, "SECRET", 540, cy + 380, mez(1.8, 0.95, entra(tramo(t, Tnever + 0.05, Tnever + 0.25))), -0.1, "255,59,48", (1 - sube) * Math.min(1, abre * 2));
  // las cinco cartas con «?»: entran en abanico en «Number»; la #3 se levanta en «three» y estalla en «blew»
  const cE = entra(tramo(t, Tnum - 0.2, Tnum + 0.3));
  if (cE > 0) {
    for (let i = 0; i < 5; i++) {
      const tres = i === 2, lev = tres ? suave(tramo(t, Tthree - 0.1, Tthree + 0.25)) : 0, boom = tres ? entra(tramo(t, Tblew, Tblew + 0.3)) : 0;
      const a = (i - 2) * 0.16, x = 540 + (i - 2) * 175, y = mez(1900, 1380, cE) + Math.abs(i - 2) * 30 - lev * 160;
      g.save(); g.translate(x, y); g.rotate(a * (1 - lev)); g.scale(1 + 0.25 * lev, 1 + 0.25 * lev);
      bloque(g, -85, -120, 170, 240, tres ? ["#ff5a4a", "#b02a20"] : ["#fffaf0", "#d8c8a8"], { sem: 30 + i, borde: 0.8 });
      g.fillStyle = tres ? "#fff" : "#3a5a9a"; g.font = "900 110px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(boom > 0.5 ? "#3" : "?", 0, 8);
      g.restore();
      if (tres && boom > 0) { k.brillo(g, x, y, 900 * boom, "255,214,120", 0.9 * (1 - 0.6 * boom)); chispitas(g, x - 200, x + 200, y + 80, t, 1, 30, 7); }
    }
  }
  papel(g);
  sombraSubtitulos(g, t);
}
