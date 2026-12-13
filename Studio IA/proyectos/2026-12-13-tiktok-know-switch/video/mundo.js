// Lo mismo que el vídeo del PS Portal (estudio oscuro 3D, portadas, biblioteca, tarjetas, visto, estantería), importado
// sin copiarlo. Aquí, el color de Nintendo y la Switch 2 sobre el suelo.
import * as k from "#kit";
export * from "../../2026-12-13-tiktok-know-portal/video/mundo.js";
import { consola } from "../../2026-12-13-tiktok-know-portal/video/mundo.js";
export const ROJO_N = "230,30,50";
export const SW_BAJO = (esc) => 215 * esc;     // del centro de la Switch 2 a su base
// La Switch 2 en 3D (yaw), centro (cx, cy), con su pantalla.
export function switch3d(g, cx, cy, esc, yaw = 0, pantalla, giro = 0) { consola(g, cx, cy, esc, giro, { yaw, pantalla }); }
