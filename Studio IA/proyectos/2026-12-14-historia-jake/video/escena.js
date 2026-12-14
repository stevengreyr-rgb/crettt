// Plantilla de las escenas de producto: fondo de color, podio, la consola con su movimiento y su nombre.
import * as k from "#kit";
import { fondo, vineta, prod, podio, linea, latigo, sombra, flash, numero, TEMAS } from "./mundo.js";
const { tramo, entra, suave, mez } = k;

// mov: "sube" (sale de abajo girando), "gira" (vuelta entera), "zoom" (de lejos a cerca), "lado" (entra de lado).
export function escenaProducto(g, t, { n, tema, t0, desde, nombre, nombre2, sub, num, mov, w = 900 }) {
  const T = TEMAS[tema];
  fondo(g, t, tema, 540, 900);
  const u = tramo(t, desde, desde + 0.55), e = entra(u);
  let cx = 540, ytop = 1330, esc = 1, yaw = 0.06 * Math.sin(t * 1.8), dy = 0;
  if (mov === "sube") { dy = mez(900, 0, e); yaw += mez(2.2, 0, e); }
  if (mov === "gira") { yaw += mez(Math.PI * 2, 0, suave(u)); esc = mez(0.7, 1, e); }
  if (mov === "zoom") { esc = mez(0.25, 1, e); dy = mez(-200, 0, e); }
  if (mov === "lado") { cx = mez(1500, 540, e); yaw += mez(-1.1, 0, e); }
  const lento = 1 + 0.06 * tramo(t, desde, desde + 1.4);      // empuje lento de cámara
  g.save(); g.translate(540, 1100); g.scale(lento, lento); g.translate(-540, -1100);
  podio(g, 540, ytop, 760, 520, 240, tema);
  const ww = w * esc, h = ww / (n === "portal" ? 2.83 : 2.2), cy = ytop - 70 - h / 2 - 12 * Math.sin(t * 2.2) + dy;
  sombra(g, cx, ytop - 60, ww * 0.75, 0.6 * e);
  prod(g, n, cx, cy, ww, yaw, { brillo: tramo(t, t0 + 0.2, t0 + 0.9) });
  g.restore();
  if (nombre2) { linea(g, nombre, 540, 420, 130, t, { borde: T.borde }); linea(g, nombre2, 540, 570, 130, t, { borde: T.borde }); }
  else linea(g, nombre, 540, 500, 145, t, { borde: T.borde });
  if (sub) linea(g, sub, 540, nombre2 ? 730 : 680, 68, t, { borde: T.borde, prof: 5 });
  if (num) numero(g, 150, 300, 62, num, tramo(t, desde + 0.1, desde + 0.4));
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  flash(g, tramo(t, desde, desde + 0.15), "255,255,255", 0.2);
  vineta(g, 0.8);
}
