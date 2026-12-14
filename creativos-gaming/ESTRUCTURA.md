# Sevencrush — 3 creativos 9:16, uno por público

Formato: 1080×1920 (exportado a 2160×3840). Inglés. Mismo esqueleto en los tres para que en el test A/B solo cambie el hook.

## Estructura (de arriba a abajo)

| # | Bloque | Para qué sirve | Zona |
|---|---|---|---|
| 1 | Marca + etiqueta de "nivel" | Reconocimiento + tono gamer | Arriba (debajo de la barra de Stories) |
| 2 | **Eyebrow** (frase corta en caja negra) | Llama al público por su situación | ~270 px |
| 3 | **Headline** (2-3 líneas, palabra clave en color) | El hook: la promesa para ese público | ~350 px |
| 4 | Subtítulo | Traduce el hook a beneficio concreto | debajo del headline |
| 5 | Consola portátil con el producto en pantalla | Foco visual y contexto gaming | centro |
| 6 | Sticker **UP TO 25% OFF** | La oferta, visible en 1 segundo | esquina de la consola |
| 7 | 3 chips de funciones | Noise cancelling / Spatial audio / Find if lost | debajo de la consola |
| 8 | Tarjeta de precio + oferta | $69 · Up to 25% off · + extra off on 2+ pairs | |
| 9 | **SHOP NOW** | CTA | termina antes del 20 % inferior |
| — | 20 % inferior vacío | No lo tapa la interfaz de TikTok/Reels | |

## Los 3 hooks

| Creativo | Público | Eyebrow | Headline | Subtítulo | Color |
|---|---|---|---|---|---|
| 01_budget | Sin mucho dinero | LOW BUDGET? SAME. | Premium sound. **Not** premium price. | Noise cancelling earbuds that don't wipe out your wallet. | Rojo |
| 02_always_wanted | Siempre los ha querido | STILL IN YOUR CART? | You've wanted these **forever.** | This is your sign. Cancel the noise, keep the game. | Azul |
| 03_squad | Compra en pareja / regalo (bundle) | PLAYER 2 HAS JOINED | Grab one. Gift one. **Save more.** | The more pairs you get, the more you save. | Amarillo |

## Oferta (igual en todos)
- **Up to 25% off**
- **+ extra off on 2+ pairs**
- Precio base mostrado: **$69**

Antes de publicar, confirma que el descuento real en la tienda coincide con "up to 25%" y con el extra por 2 o más pares.

## Captions sugeridos
- 01: "Good sound shouldn't cost a paycheck. Up to 25% off right now 🎧"
- 02: "You've been thinking about these for months. Today's the day — up to 25% off."
- 03: "Bring your player 2. Extra savings when you grab 2+ pairs."

## Archivos
- `story_01_budget.png`, `story_02_always_wanted.png`, `story_03_squad.png`: finales.
- `build_stories.py`: cambia textos, colores u oferta en `VARIANTS` y ejecuta `python3 build_stories.py`.
- Para foto real del producto: sustituir el `<div class="prod">` por un `<img>` con fondo transparente (PNG).

## Ganchos v2 (creativos con productos reales, prod_01 a prod_03)

| Creativo | Público | Eyebrow | Headline | Subtítulo | Por qué funciona |
|---|---|---|---|---|---|
| prod_01_budget | Sin dinero | TOO BROKE FOR A SWITCH 2? | Not at **$374.99.** | That's $125 off. Same console. | Dice en voz alta la objeción y la rompe con el precio |
| prod_02_always_wanted | Siempre la ha querido | STILL WATCHING UNBOXING VIDEOS? | Unbox your **own.** | You've waited long enough. 25% off. | Nombra un hábito real de quien la desea |
| prod_03_squad | Co-op / accesorios | PLAYER 2 IS ON THE COUCH | Don't make them **watch.** | Add 2 accessories. Extra 15% off. | Culpa amable: el segundo jugador sin mando |

Sin botón de compra: el botón nativo de la plataforma hace de CTA.
