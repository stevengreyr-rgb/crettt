# Marea

App web instalable (PWA) en español: calendario menstrual, recomendaciones por fase, tienda y
caja por suscripción cuyo producto base es una compresa térmica abdominal.

## Arrancar

    npm start        # http://localhost:3000, Node 20.6 o superior, sin dependencias
    npm test

Sin claves arranca en **modo demostración**: todo el recorrido funciona y no se cobra nada.

## Cobrar de verdad

1. Copia `.env.example` como `.env` y rellena `STRIPE_SECRET_KEY` (empieza con una `sk_test_`),
   `APP_SECRET`, `PUBLIC_URL` y `SHIP_COUNTRIES`.
2. En Stripe, activa el portal de clientes (Configuración, Facturación). No permitas que cambien de
   plan ahí: la caja se edita en la app.
3. Haz una compra completa en modo de prueba antes de pasar a la clave real.
4. Publica en un servidor con Node y HTTPS. Un alojamiento solo de archivos deja la app en demostración.

Los productos se crean solos en Stripe. Cada pago aparece en su panel con la dirección. **Cada factura
pagada es una caja que hay que enviar**: conecta ahí tu almacén o revísalo a mano.

La renovación ajustada al ciclo, saltar un envío y cambiar la fecha mueven el fin de prueba
(`trial_end`), así que esas suscripciones salen como «en prueba» en Stripe. Es lo esperado.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `public/js/catalog.js` | Productos, precios, cajas, envío y moneda. Lo usan la app y el servidor. |
| `public/js/content.js` | Recomendaciones, síntomas y preguntas frecuentes. |
| `public/js/cycle.js` | Predicciones, fases y fecha de renovación. |
| `public/js/art.js` | Ilustraciones de producto e iconos. |
| `public/js/app.js` | Pantallas y acciones. |
| `server.js` | Archivos estáticos y Stripe. |

## Privacidad

El calendario, los síntomas y las notas se guardan solo en el navegador. El servidor recibe la cesta y la
fecha de renovación. Esa fecha se deduce del ciclo cuando la clienta activa el ajuste: menciónalo en tu
política de privacidad.

## Antes de vender

- Sustituye precios, contenidos, instrucciones y advertencias por los de tu fabricante.
- Comprueba que el nombre «Marea» está libre como marca.
- Añade condiciones de venta, devoluciones, política de privacidad y datos de la empresa.
- Revisa los requisitos de las compresas térmicas, tampones y copas en cada país: suelen ser productos sanitarios.
- Pide a una profesional sanitaria que revise `content.js`.
