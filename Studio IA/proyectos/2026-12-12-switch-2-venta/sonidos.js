// Los efectos de la Switch 2: cada uno en lo que hace la imagen, en su fotograma. Dopamina: un golpe en cada cosa que
// estalla, se pega o cae, un aire en cada movimiento grande, clics en lo que aparece, tics en las cifras que corren.
import { v } from "#voz";
import { golpes as G1 } from "./video/planos/01-hook.js";
import { momentos as M2 } from "./video/planos/02-reflejos.js";
import { caidas } from "./video/planos/03-memoria.js";
import { momentos as M4 } from "./video/planos/04-gira.js";
import { momentos as M5 } from "./video/planos/05-tele.js";
import { momentos as M6 } from "./video/planos/06-mesa.js";
import { momentos as M8 } from "./video/planos/08-imanes.js";
import { momentos as M9 } from "./video/planos/09-pantalla.js";
import { momentos as M10 } from "./video/planos/10-tele4k.js";
import { saltos, momentos as M11 } from "./video/planos/11-chat.js";
import { momentos as M12 } from "./video/planos/12-cartucho.js";
import { golpes as G13 } from "./video/planos/13-remate.js";
import { momentos as M14 } from "./video/planos/14-oferta.js";
import { momentos as M15 } from "./video/planos/15-amigo.js";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const [TEXP, Tten, Tev] = G1;

// el hook
pon("empujon", TEXP - 0.02, { db: -9, que: "la vieja se nos echa encima" });
pon("cruje", 0.55, { db: -15, vel: 1.1, que: "se agrieta" });
pon("cristal", 1.0, { db: -15, vel: 0.9 });
pon("estallido", TEXP + 0.04, { db: -7, lp: 2200, que: "revienta" });
pon("aire", TEXP + 0.3, { db: -12, vel: 0.8, que: "sale la Switch 2 girando" });
pon("golpe-hondo", Tten + 0.1, { db: -8, que: "cae el 10x" });
pon("clic", v.frase(1).t("original") + 0.02, { db: -13, que: "aparece la vieja con su 1x" });
pon("aire", v.frase(2).t("today"), { db: -14, vel: 0.9, que: "la consola se acerca" });
pon("golpe-hondo", Tev + 0.05, { db: -8, que: "cae el -25%" });
pon("cash", Tev + 0.2, { db: -11 });
pon("aire", Tev + 0.1, { db: -12, vel: 0.7, que: "la onda y la cámara se aleja" });
pon("clic", v.frase(2).t("off") + 0.05, { db: -12, que: "OFF" });

// reflejos
pon("aire", v.frase(3).inicio + 0.2, { db: -16, vel: 0.6, que: "la lluvia y la cámara baja" });
[0, 0.12, 0.24].forEach((d, i) => pon("toque", M2.luz + 0.3 + d, { db: -14, vel: [1, 1.1, 0.95][i], que: i ? "" : "cada haz toca el charco" }));
pon("aire", M2.reflejo + 0.1, { db: -14, vel: 1.1, que: "el filo de luz" });
pon("golpe", M2.cine + 0.2, { db: -12, vel: 0.8, que: "entran las franjas de cine" });

// memoria
pon("aire", v.frase(4).t("storage") + 0.1, { db: -12, vel: 0.9, que: "la tarjeta gira" });
pon("clic", v.frase(4).t("storage") + 0.45, { db: -13 });
[0.15, 0.4, 0.65, 0.95].forEach((d) => pon("tic", v.frase(4).t("256") + d, { db: -16, vel: 1.1 }));
pon("clic", v.frase(4).t("gigs") + 0.12, { db: -12, que: "256 GB" });
caidas.forEach((t, i) => pon(i % 2 ? "papel" : "enganche", t, { db: -13, vel: 1 + (i % 3) * 0.06 }));
pon("clic", v.frase(4).t("before") - 0.05, { db: -14, que: "la tarjeta gris" });
pon("aire", v.frase(4).t("2") - 0.2, { db: -12, que: "entra la microSD" });
pon("enganche", v.frase(4).t("2") + 0.06, { db: -11 });
pon("sube", v.frase(4).t("terabytes") + 0.1, { db: -10, que: "la lluvia de tarjetas sube" });
pon("cash", v.frase(4).t("terabytes") + 0.25, { db: -12 });

// dinámica
pon("aire", M4.salta, { db: -10, vel: 0.65, que: "la consola gira como moneda" });
pon("golpe", M4.para, { db: -10, que: "frena de frente" });
pon("aire", M5.encaja - 0.2, { db: -13, que: "baja hacia la base" });
pon("metal", M5.encaja, { db: -10, que: "entra en la base" });
pon("pitido", M5.enciende + 0.05, { db: -15, que: "la tele se enciende" });
pon("madera", M6.posa, { db: -11, que: "se posa en la mesa" });
pon("aire", M6.saltan + 0.05, { db: -13 });
pon("madera", M6.caen, { db: -13, vel: 1.15, que: "los controles caen en la mesa" });
pon("aire", v.frase(6).t("or") + 0.1, { db: -12, vel: 0.8, que: "las luces del tren" });
pon("aire", v.frase(6).t("anywhere"), { db: -13, vel: 1.1 });
pon("aire", v.frase(7).inicio + 0.1, { db: -12, vel: 0.9, que: "llegan los controles" });
pon("metal", M8.pega, { db: -8, que: "se pegan con imanes" });
pon("enganche", M8.click, { db: -9, que: "click" });
pon("desliza", M8.suelta + 0.1, { db: -13, que: "el control se suelta" });
pon("madera", M8.posa, { db: -12 });
pon("desliza", M8.derrapa + 0.15, { db: -12, que: "derrapa como mouse" });
pon("clic", M8.derrapa + 0.55, { db: -15 });

// calidad
pon("sube", M9.crece, { db: -11, que: "la pantalla crece" });
pon("clic", M9.cota + 0.3, { db: -13, que: "la cota" });
[0.1, 0.3, 0.5, 0.75].forEach((d) => pon("tic", M9.corre + d, { db: -16, vel: 1.15 }));
pon("aire", M9.corre + 0.2, { db: -14, vel: 1.3 });
pon("aire", v.frase(9).inicio + 0.15, { db: -15, vel: 0.6 });
pon("estallido", M10.boom, { db: -8, lp: 3000, que: "boom" });
pon("golpe-hondo", M10.cuatro + 0.08, { db: -10, que: "4K" });

// entretenimiento
pon("clic", M11.c, { db: -9, que: "el botón C" });
pon("aire", M11.c + 0.35, { db: -12, vel: 0.7, que: "la cámara se aleja" });
saltos.forEach((t, i) => pon("pelota", t + 0.2, { db: -13, vel: 1 + i * 0.08, que: i ? "" : "saltan los amigos" }));
pon("aviso", v.frase(10).t("talking") + 0.05, { db: -14 });
pon("aviso", v.frase(10).t("laughing") + 0.1, { db: -15, vel: 1.1 });
pon("clic", M11.cam + 0.2, { db: -12, que: "se vuelven ventanas de video" });
pon("aire", v.frase(11).inicio + 0.1, { db: -12, vel: 0.85, que: "cae el cartucho" });
pon("enganche", M12.entra, { db: -9, que: "entra en la ranura" });
pon("pitido", M12.enciende + 0.05, { db: -13, que: "se enciende" });

// remate y compra
G13.forEach((t, i) => pon(i === 3 ? "golpe-hondo" : "golpe", t + 0.05, { db: i === 3 ? -9 : -11, vel: [1, 1.08, 1.15, 0.9][i] }));
pon("aire", v.frase(12).t("its") + 0.1, { db: -12, vel: 0.8, que: "llega la consola" });
pon("aire", v.frase(13).inicio + 0.05, { db: -13, que: "llega el precio viejo" });
pon("desliza", M14.tacha, { db: -12, que: "la raya lo tacha" });
pon("golpe-hondo", M14.cae, { db: -9, que: "cae el precio nuevo" });
pon("cash", M14.cae + 0.15, { db: -10 });
pon("aire", M14.caja - 0.2, { db: -13, que: "cae la caja" });
pon("golpe", M14.caja, { db: -12 });
pon("estallido", M14.abre + 0.05, { db: -13, vel: 1.4, lp: 5000, que: "se abre el regalo" });
pon("sube", M14.abre + 0.1, { db: -12 });
pon("late", M14.corazon, { db: -12, que: "el corazón late" });
pon("late", M14.corazon + 0.45, { db: -14 });
pon("aire", v.frase(14).inicio + 0.05, { db: -13, que: "llega la cara" });
pon("clic", M15.pensar, { db: -13, que: "el globo con la consola" });
pon("aprieta", M15.triste + 0.1, { db: -15, que: "se pone triste" });
[0, 0.14, 0.28, 0.42].forEach((d, i) => pon("papel", M15.etiquetas + d, { db: -14, vel: 1 + i * 0.05, que: i ? "" : "etiquetas por todas partes" }));
pon("aire", M15.avion - 0.35, { db: -12, que: "llega el avión de papel" });
pon("cash", M15.avion + 0.05, { db: -9, que: "todo se vuelve verde" });
pon("sube", M15.feliz, { db: -13 });
export default e;
