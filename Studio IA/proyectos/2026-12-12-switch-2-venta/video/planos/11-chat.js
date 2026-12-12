// «Press C, and your friends jump into your game: talking, laughing, and with a camera, you can even see them.»
// Primer plano del botón C; en «C» se hunde con un brillo. La cámara se aleja hasta ver la consola entera y en
// «friends» saltan tres burbujas con caras de amigos desde la pantalla; «talking»: hablan (con ondas de voz);
// «laughing»: se ríen y botan; «camera»: las burbujas se vuelven ventanas de video, más grandes.
import * as k from "#kit";
import { v } from "#voz";
import { consola, fondoNeon, juego, suelo, bokeh, cara, AMIGOS, MM } from "../mundo.js";

const f = v.frase(10);
export const desde = f.t("press"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T = { c: f.t("c"), fr: f.t("friends"), jump: f.t("jump"), talk: f.t("talking"), laugh: f.t("laughing"), cam: f.t("camera"), see: f.t("see"), fin: v.frase(11).inicio };
export const saltos = [0, 1, 2].map((i) => T.jump - 0.05 + i * 0.14);
export const momentos = { c: T.c + 0.02, cam: T.cam };
const SITIOS = [[250, 660], [540, 600], [830, 660]];

export function dibuja(g, t) {
  fondoNeon(g, t, 1); suelo(g, 1440, t); bokeh(g, t, 0, -t * 20, 0);
  const u = suave(tramo(t, T.c + 0.25, T.fr + 0.2));
  const E = mez(3.0, 0.92, u), cyF = 1120;
  const Cx = mez(560, 540 + 123 * 0.92 * MM, u), Cy = mez(1000, cyF + 30 * 0.92 * MM, u);
  const cx0 = Cx - 123 * E * MM, cy0 = Cy - 30 * E * MM;
  const ap = pulso(t, T.c + 0.04, 0.09);
  consola(g, cx0, cy0, E, 0, { c: Math.max(ap, 0.6 * suave(tramo(t, T.c, T.c + 0.1)) * (1 - suave(tramo(t, T.c + 0.3, T.c + 0.6)))), suelo: 1440, pantalla: (g, w, h) => juego(g, w, h, t) });
  if (t > T.c) { k.brillo(g, Cx, Cy, 700 * E / 3, "blanca", 0.7 * pulso(t, T.c + 0.06, 0.14)); }
  // las caras que saltan desde la pantalla
  const ventana = entra(tramo(t, T.cam - 0.1, T.cam + 0.35));
  SITIOS.forEach(([x1, y1], i) => {
    const ts = saltos[i], d = tramo(t, ts, ts + 0.45);
    if (d <= 0) return;
    const x = mez(540, x1, entra(d)), yv = mez(cyF, y1, entra(d)) - Math.sin(Math.PI * d) * 120;
    const rie = t > T.laugh ? 1 - tramo(t, T.cam, T.cam + 0.2) * 0.6 : 0;
    const bote = t > T.laugh ? Math.abs(Math.sin((t - T.laugh) * 9 + i)) * 26 * (1 - ventana) : 0;
    const habla = t > T.talk ? 0.5 + 0.5 * Math.sin(t * 22 + i * 2) : 0;
    const r = mez(118, 150, ventana) * mez(0.4, 1, entra(d));
    const xx = mez(x, [200, 540, 880][i], ventana), yy = mez(yv - bote, [690, 640, 690][i] + (i === 1 ? -40 : 40), ventana);
    // las ondas de voz
    if (habla > 0 && ventana < 1) { g.save(); g.globalCompositeOperation = "lighter"; for (let j = 0; j < 2; j++) { const q = ((t * 2.2 + j * 0.5 + i * 0.3) % 1); g.strokeStyle = `rgba(255,255,255,${0.4 * (1 - q) * (1 - ventana)})`; g.lineWidth = 4; g.beginPath(); g.arc(xx, yy, r * (1.1 + q * 0.6), 0, Math.PI * 1.98); g.stroke(); } g.restore(); }
    const am = AMIGOS[i];
    cara(g, xx, yy, r, am.tono, am.piel, am.pelo, habla, rie, ventana > 0.5);
    // el puntito rojo de la cámara
    if (ventana > 0.5) { g.save(); g.fillStyle = "#ff3b30"; g.beginPath(); g.arc(xx + r * 0.75, yy - r * 0.6, r * 0.07, 0, Math.PI * 2); g.fill(); g.restore(); }
  });
}
