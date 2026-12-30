// Catálogo compartido por la app y el servidor. El servidor siempre calcula los
// precios desde aquí: nunca se fía de los que envía el navegador.
// Precios en centavos. Precios y contenidos son de muestra: sustitúyelos por los tuyos.
export const CURRENCY = 'usd';
export const SUB_DISCOUNT = 0.15;
export const FREE_SHIPPING = 3500;
export const SHIPPING = 495;
export const CADENCES = [
  { n: 1, label: 'Cada mes' },
  { n: 2, label: 'Cada 2 meses' },
  { n: 3, label: 'Cada 3 meses' },
];
export const CATEGORIES = [
  { id: 'calor', label: 'Calor' },
  { id: 'proteccion', label: 'Protección' },
  { id: 'bienestar', label: 'Bienestar' },
];

export const PRODUCTS = [
  {
    id: 'parche', cat: 'calor', name: 'Compresa térmica abdominal', short: 'Compresa térmica',
    pack: '5 compresas de un solo uso', price: 1890, sub: true, base: true, tone: 'coral', art: 'patch',
    line: 'Calor suave y continuo sobre el vientre, sin cables ni agua.',
    text: 'Se adhiere por fuera de la ropa interior y se calienta sola al contacto con el aire. Es fina, no se nota bajo la ropa y te deja las manos libres para seguir con tu día.',
    phases: ['menstrual', 'lutea'],
    use: ['Abre el sobre y espera unos minutos a que tome temperatura.', 'Pégala sobre la ropa interior, a la altura del bajo vientre. Nunca directamente sobre la piel.', 'Retírala cuando se enfríe o antes si notas demasiado calor.'],
    care: ['No la uses mientras duermes ni junto a otra fuente de calor.', 'No la apliques sobre piel irritada, con heridas o con poca sensibilidad.', 'Consulta antes con tu médica si estás embarazada, tienes diabetes o problemas de circulación.'],
  },
  {
    id: 'gel', cat: 'calor', name: 'Compresa de gel reutilizable', short: 'Compresa de gel',
    pack: '1 compresa con funda de algodón', price: 2490, sub: false, tone: 'rose', art: 'gel',
    line: 'Calor o frío en casa, tantas veces como quieras.',
    text: 'Una compresa flexible que se amolda al abdomen o a la zona lumbar. La funda de algodón se quita y se lava.',
    phases: ['menstrual', 'lutea'],
    use: ['Caliéntala siguiendo los tiempos del envase, o enfríala en la nevera.', 'Colócala siempre dentro de su funda.', 'Comprueba la temperatura con la mano antes de apoyarla.'],
    care: ['No la calientes si está dañada o pierde gel.', 'No te duermas con ella puesta.'],
  },
  {
    id: 'dia', cat: 'proteccion', name: 'Toallas de día', short: 'Toallas de día',
    pack: '14 unidades con alas', price: 690, sub: true, tone: 'pink', art: 'padday',
    line: 'Finas y con cubierta de algodón para flujo ligero o medio.',
    text: 'Protección diaria con alas, envueltas una a una para llevarlas en el bolso.',
    phases: ['menstrual'],
    use: ['Pégala en el centro de la ropa interior y dobla las alas.', 'Cámbiala cada 4 a 6 horas, o antes si lo necesitas.'],
    care: ['No la tires por el inodoro.', 'Deja de usarla si notas irritación.'],
  },
  {
    id: 'noche', cat: 'proteccion', name: 'Toallas de noche', short: 'Toallas de noche',
    pack: '10 unidades extralargas', price: 750, sub: true, tone: 'wine', art: 'padnight',
    line: 'Más largas por detrás para dormir sin pensar en ello.',
    text: 'Zona trasera más ancha y mayor absorción para la noche o los días de flujo abundante.',
    phases: ['menstrual'],
    use: ['Coloca la parte más ancha hacia atrás.', 'Cámbiala al levantarte.'],
    care: ['No la tires por el inodoro.', 'Deja de usarla si notas irritación.'],
  },
  {
    id: 'diario', cat: 'proteccion', name: 'Protectores diarios', short: 'Protectores',
    pack: '30 unidades', price: 490, sub: true, tone: 'sky', art: 'liner',
    line: 'Para el manchado de antes y después.',
    text: 'Ultrafinos y transpirables, para los primeros y últimos días o como refuerzo de la copa.',
    phases: ['lutea', 'folicular', 'fertil'],
    use: ['Pégalo en el centro de la ropa interior.', 'Cámbialo varias veces al día.'],
    care: ['No lo tires por el inodoro.'],
  },
  {
    id: 'tampon', cat: 'proteccion', name: 'Tampones regulares', short: 'Tampones',
    pack: '16 unidades', price: 790, sub: true, tone: 'coral', art: 'tampon',
    line: 'Absorción media, para moverte o nadar.',
    text: 'Con cordón resistente y envoltorio individual. Elige siempre la absorción más baja que cubra tu flujo.',
    phases: ['menstrual'],
    use: ['Lávate las manos antes y después.', 'Cámbialo cada 4 a 8 horas. Nunca lo lleves más de 8.'],
    care: ['Riesgo de síndrome de shock tóxico: si tienes fiebre repentina, vómitos, mareo o erupción, retíralo y busca atención médica urgente.', 'Úsalo solo durante la menstruación.'],
  },
  {
    id: 'copa', cat: 'proteccion', name: 'Copa menstrual', short: 'Copa',
    pack: '1 copa con bolsa de algodón', price: 2690, sub: false, tone: 'rose', art: 'cup',
    line: 'Una sola compra para muchos ciclos.',
    text: 'Silicona flexible con anilla fácil de localizar. Incluye bolsa para guardarla entre periodos.',
    phases: ['menstrual'],
    use: ['Hiérvela antes del primer uso y entre un periodo y otro.', 'Vacíala según tu flujo, como máximo cada 8 a 12 horas.'],
    care: ['Si llevas DIU, consulta antes con tu ginecóloga.', 'Si tienes fiebre repentina o malestar intenso, retírala y busca atención médica.'],
  },
  {
    id: 'braga', cat: 'proteccion', name: 'Ropa interior menstrual', short: 'Ropa interior',
    pack: '1 prenda de tiro alto', price: 2990, sub: false, tone: 'pink', art: 'brief',
    line: 'Tiro alto y capas absorbentes que se lavan.',
    text: 'El tiro alto deja sitio para pegar tu compresa térmica por fuera. Lavable a máquina.',
    phases: ['menstrual', 'lutea'],
    use: ['Úsala sola con flujo ligero o como refuerzo.', 'Aclara en agua fría y lava a 30 °C.'],
    care: ['No uses suavizante ni secadora.'],
  },
  {
    id: 'infusion', cat: 'bienestar', name: 'Infusión de jengibre y manzanilla', short: 'Infusión',
    pack: '20 bolsitas', price: 890, sub: true, tone: 'gold', art: 'tea',
    line: 'Sin cafeína, para acompañar las tardes.',
    text: 'Jengibre, manzanilla y piel de naranja. Una taza caliente para bajar el ritmo.',
    phases: ['lutea', 'menstrual'],
    use: ['Infusiona una bolsita en agua caliente durante 5 minutos.'],
    care: ['No es un medicamento.', 'Consulta si estás embarazada o tomas anticoagulantes.'],
  },
  {
    id: 'choco', cat: 'bienestar', name: 'Chocolate negro 72 %', short: 'Chocolate',
    pack: '1 tableta de 80 g', price: 590, sub: true, tone: 'wine', art: 'choco',
    line: 'Porque también apetece.',
    text: 'Cacao intenso con una pizca de sal. Un capricho, sin más promesas.',
    phases: ['lutea', 'menstrual', 'folicular', 'fertil'],
    use: ['Una o dos onzas cuando te apetezca.'],
    care: ['Puede contener leche, soja y frutos secos.'],
  },
  {
    id: 'aceite', cat: 'bienestar', name: 'Aceite de masaje abdominal', short: 'Aceite de masaje',
    pack: 'Frasco de 50 ml', price: 1690, sub: true, tone: 'sky', art: 'oil',
    line: 'Almendra y lavanda para un masaje lento.',
    text: 'Textura ligera que se absorbe bien. Dedica unos minutos a masajear en círculos el bajo vientre.',
    phases: ['lutea', 'menstrual'],
    use: ['Calienta unas gotas entre las manos.', 'Masajea en círculos, en el sentido de las agujas del reloj.'],
    care: ['Solo uso externo.', 'Lávate y sécate bien la zona antes de ponerte una compresa térmica.', 'Contiene aceite de frutos secos.'],
  },
];
export const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));

export const PLANS = [
  { id: 'esencial', name: 'Esencial', line: 'La compresa térmica, lista cada mes.', box: { parche: 1 } },
  { id: 'completa', name: 'Completa', line: 'Calor y protección para todo el periodo.', box: { parche: 1, dia: 1, noche: 1 }, popular: true },
  { id: 'ritual', name: 'Ritual', line: 'Todo lo anterior y algo para ti.', box: { parche: 2, dia: 1, noche: 1, infusion: 1, choco: 1 } },
];

export const subPrice = p => Math.round(p.price * (1 - SUB_DISCOUNT));
export const boxTotal = box => Object.entries(box).reduce((s, [id, q]) => s + subPrice(byId[id]) * q, 0);
export const listTotal = box => Object.entries(box).reduce((s, [id, q]) => s + byId[id].price * q, 0);

// Totales de una cesta { box, once }. El envío es gratis si incluye una caja de suscripción.
export function totals({ box = {}, once = {} }) {
  const boxSum = boxTotal(box), onceSum = listTotal(once);
  const hasBox = Object.keys(box).length > 0, hasOnce = Object.keys(once).length > 0;
  const shipping = !hasOnce || hasBox || onceSum >= FREE_SHIPPING ? 0 : SHIPPING;
  return { boxSum, onceSum, shipping, total: boxSum + onceSum + shipping };
}
