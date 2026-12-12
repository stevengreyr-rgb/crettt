// «Send this to that friend who wants one, but won't buy it because it's expensive everywhere.»
// La cara de un amigo, grande, con la consola en un globo de pensamiento («wants one»); «won't buy it»: se pone triste;
// «expensive everywhere»: le rodean etiquetas rojas de $499.99 por todas partes. Al acabar, llega volando un avión de
// papel con el -25%: las etiquetas se vuelven verdes ($374.99) y la cara sonríe (el envío de «Send this»).
import * as k from "#kit";
import { v } from "#voz";
import { consola, fondoNeon, juego, cara, AMIGOS } from "../mundo.js";

const f = v.frase(14);
export const desde = f.inicio - 0.04, entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T = { send: f.t("send"), fr: f.t("friend"), wants: f.t("wants"), wont: f.t("wont"), exp: f.t("expensive"), ev: f.t("everywhere"), fin: v.duracion };
const Tavion = Math.min(T.fin - 0.7, f.fin + 0.05);
export const momentos = { pensar: T.wants, triste: T.wont, etiquetas: T.exp, avion: Tavion, feliz: Tavion + 0.35 };
const az = k.azar(61);
const ETIQ = Array.from({ length: 9 }, (_, i) => ({ x: 120 + az() * 840, y: 560 + az() * 820, g: (az() - 0.5) * 0.5, d: i * 0.07 })).filter((e) => Math.hypot(e.x - 540, e.y - 1080) > 260);

export function dibuja(g, t) {
  fondoNeon(g, t, 0.8);
  const ent = entra(tramo(t, desde, desde + 0.35));
  const feliz = suave(tramo(t, Tavion + 0.25, Tavion + 0.5));
  const triste = suave(tramo(t, T.wont, T.wont + 0.3)) * (1 - feliz);
  // el globo de pensamiento con la consola
  const pe = entra(tramo(t, T.wants - 0.1, T.wants + 0.3));
  if (pe > 0) {
    g.save(); g.globalAlpha *= pe;
    g.fillStyle = "rgba(255,255,255,0.92)"; for (const [x, y, r] of [[640, 860, 22], [700, 790, 34]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
    k.redondo(g, 560, 520, 440, 250, 120); g.fill();
    consola(g, 780, 645, 0.36, 0, { neon: 0, pantalla: (g, w, h) => juego(g, w, h, t) });
    g.restore();
  }
  // la cara
  const am = AMIGOS[1];
  g.save(); g.translate(540, 1100); g.scale(ent, ent); g.translate(-540, -1100);
  cara(g, 540, 1100, 260, am.tono, am.piel, am.pelo, 0, feliz);
  // las cejas tristes y la boca hacia abajo
  if (triste > 0.05) { g.save(); g.strokeStyle = `rgba(26,18,32,${triste})`; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(470, 1022); g.lineTo(520, 1005); g.moveTo(610, 1022); g.lineTo(560, 1005); g.stroke(); g.beginPath(); g.arc(540, 1190, 40, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); g.restore(); }
  g.restore();
  // las etiquetas de precio por todas partes
  ETIQ.forEach((e, i) => {
    const a = entra(tramo(t, T.exp - 0.1 + e.d, T.exp + 0.15 + e.d));
    if (a <= 0) return;
    const verde = feliz;
    g.save(); g.translate(e.x, e.y); g.rotate(e.g); g.scale(a, a);
    g.fillStyle = verde > 0.5 ? "#2fd36a" : "#ff3b30"; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 14;
    g.beginPath(); g.moveTo(-120, -45); g.lineTo(90, -45); g.lineTo(130, 0); g.lineTo(90, 45); g.lineTo(-120, 45); g.closePath(); g.fill();
    g.shadowBlur = 0; g.fillStyle = "#fff"; g.beginPath(); g.arc(95, 0, 9, 0, Math.PI * 2); g.fill();
    g.font = "800 52px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(verde > 0.5 ? "$374.99" : "$499.99", -12, 2);
    g.restore();
  });
  // el avión de papel con el -25%
  const av = tramo(t, Tavion - 0.45, Tavion);
  if (av > 0) {
    const x = mez(-150, 540, entra(av)), y = mez(1500, 1100, entra(av)) - Math.sin(Math.PI * av) * 200;
    if (av < 1) { g.save(); g.translate(x, y); g.rotate(-0.4); g.fillStyle = "#fff"; g.beginPath(); g.moveTo(90, 0); g.lineTo(-70, -50); g.lineTo(-40, 0); g.lineTo(-70, 50); g.closePath(); g.fill(); g.fillStyle = "#d8dde6"; g.beginPath(); g.moveTo(90, 0); g.lineTo(-40, 0); g.lineTo(-70, 50); g.closePath(); g.fill(); g.restore(); }
    if (t > Tavion) { k.fogonazo(g, 540, 1100, (t - Tavion) * 1.5, 1200, "140,255,160"); k.etiqueta(g, 540, 1460, "-25% OFF", "255,216,74", suave(tramo(t, Tavion + 0.1, Tavion + 0.35)), 70); }
  }
}
