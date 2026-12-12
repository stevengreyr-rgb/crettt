# Notas

- Video de venta en inglés (voz Brian), 69 s, 9:16. Consola genérica dibujada (sin logos ni personajes).
- El creador pidió más realismo: perspectiva 3D (yaw), bordes de neón, cristal, suelo con reflejo, bokeh y destellos.
- Hook cambiado a «25% off» a petición del creador; se rechazó decir que corre GTA 6 (no anunciado: sería engañoso).
- «TODAY ONLY» quitado: el creador no dijo que la oferta sea solo hoy.
- Saltos del render (1.4, 5.9, 28.5, 39.1, 40.1, 41.7, 50.5, 51.9, 52.7 s): todos son golpes buscados (explosión, -25%, imanes, boom, 4K, C, encendido, 10×, 4K).
- Voz en la nube: NODE_USE_ENV_PROXY=1 (maquina.md).

## Versión realista (v2)
- Fotos de producto: de la tienda Shopify del propio creador (su tema), descargadas de cdn.shopify.com a `fotos/`.
  Recortadas sin fondo en `fotos/recorte/` (frente, ángulo, base, mesa, hero, caja; `dock.png` sale de `caja`).
- La consola dibujada se cambió por la foto real (`mundo.js`); el neón, por un estudio gris con luz cálida, pared de
  casa de noche, madera y calle mojada con farolas. Textos grandes en blanco/plata; regalo negro con lazo rojo.

## v3: juego de verdad en la pantalla
- La pantalla encendida ya no es una imagen quieta: `video/juego.js` es un juego de carreras original en 3D (pista con curvas y colinas, rivales, árboles, marcador), calculado a partir de t.
- La tienda no tiene videos de la Switch, y el gameplay oficial de Nintendo tiene copyright: por eso el juego es propio.
