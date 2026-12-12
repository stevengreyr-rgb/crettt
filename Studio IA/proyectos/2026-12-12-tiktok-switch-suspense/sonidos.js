// Los efectos: la tapa que salta y se cierra, el aire de lo que sale volando, los golpes del sello y la etiqueta, los
// tics del contador y lo que desaparece del estante. Nunca en el fotograma de un corte.
import { v } from "#voz";
const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const F = (n) => v.frase(n);

// 1-2: la caja
pon("estallido", 0.0, { db: -14, vel: 1.2, que: "la tapa salta con el fogonazo" });
pon("golpe-hondo", 0.34, { db: -6, que: "la tapa se cierra de golpe" });
pon("madera", 0.36, { db: -14 });
pon("cruje", F(1).t("open") + 0.08, { db: -14, que: "la tapa tiembla" });
pon("golpe", F(1).t("yet") + 0.08, { db: -10, que: "se cierra otra vez" });
pon("sube", F(2).t("inside") - 0.1, { db: -15, que: "la tapa se levanta, rayos" });
pon("aire", F(2).t("box"), { db: -17, vel: 0.8, que: "la cámara se acerca, la caja gira" });
pon("timbre", F(2).t("christmas") + 0.02, { db: -15, que: "las luces del árbol" });
// 3: lo que no es
pon("aire", F(3).t("phone") - 0.3, { db: -14, vel: 1.2, que: "sube el celular" });
pon("golpe", F(3).t("phone") + 0.3, { db: -11, que: "la X" });
pon("aire", F(3).t("phone") + 0.6, { db: -14, que: "sale volando" });
pon("aire", F(3).t("card") - 0.4, { db: -14, vel: 1.2, que: "sube la tarjeta" });
pon("golpe", F(3).t("card") + 0.2, { db: -11, que: "la X" });
pon("aire", F(3).t("card") + 0.5, { db: -14 });
// 4-5: los niños y el adulto
for (const d of [0, 0.12, 0.24]) pon("pelota", F(4).t("kid") - 0.1 + d, { db: -15, que: "llegan los niños" });
for (const d of [0, 0.06, 0.12]) pon("toque", F(4).t("begging") + d, { db: -12, que: "PLEASE" });
pon("desliza", F(5).t("grownups") - 0.1, { db: -14, que: "los niños se van, se asoma el adulto" });
pon("toque", F(5).t("too") + 0.05, { db: -16, que: "me too" });
pon("aire", F(5).t("admit") + 0.08, { db: -13, vel: 1.3, que: "se esconde" });
// 6-8: el precio
pon("late", F(6).t("right"), { db: -16, que: "el foco, la silueta" });
pon("golpe-hondo", F(6).t("twentyfive") + 0.17, { db: -7, que: "el sello 25% OFF" });
pon("cash", F(6).t("off") + 0.12, { db: -11, que: "la etiqueta" });
pon("desliza", F(6).t("off") + 0.25, { db: -15, que: "se tacha $499.99" });
pon("aviso", F(7).t("catch") + 0.02, { db: -12, que: "todo a rojo" });
for (let i = 0; i < 8; i++) pon("tic", F(7).t("catch") + 0.3 + i * 0.16, { db: -15, que: i ? "" : "el contador corre" });
pon("golpe", F(8).t("left") + 0.05, { db: -9, que: "se clava en 21" });
// 9: el estante
pon("aire", F(9).t("gone") + 0.02, { db: -14, vel: 1.4, que: "las cajas desaparecen" });
for (let i = 0; i < 6; i++) pon("clic", F(9).t("gone") + 0.12 + i * 0.13, { db: -16 });
pon("golpe-hondo", F(9).t("gone", 2) + 0.05, { db: -9, que: "la última, el estante vacío" });
// 10: el cierre
pon("sube", F(10).t("inside") - 0.05, { db: -13, que: "la tapa se abre y asoma" });
pon("aprieta", F(10).t("link") + 0.05, { db: -12, que: "llega el botón" });
pon("clic", F(10).t("see") + 0.05, { db: -10, que: "se aprieta" });
pon("timbre", F(10).t("yourself") + 0.2, { db: -16 });
export default e;
