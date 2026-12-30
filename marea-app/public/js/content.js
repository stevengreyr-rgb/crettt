// Textos de las fases, recomendaciones y síntomas.
export const PHASES = {
  menstrual: {
    name: 'Menstruación', head: 'Calor, calma y a tu ritmo',
    intro: 'El útero se contrae para desprender su revestimiento, y de ahí vienen los cólicos. Es normal tener menos energía los dos primeros días.',
    tips: [
      ['Calor', 'Pon calor suave en el bajo vientre', 'El calor local relaja la musculatura y es una de las medidas caseras con mejor respaldo para el dolor menstrual.'],
      ['Movimiento', 'Camina o estira 15 minutos', 'El movimiento ligero puede aliviar los cólicos. Si hoy solo te apetece descansar, también está bien.'],
      ['Alimentación', 'Repón hierro', 'Lentejas, espinacas, carne magra o huevos. Acompáñalos con cítricos o pimiento para absorberlo mejor.'],
      ['Descanso', 'Duerme de lado, con las rodillas recogidas', 'Una almohada entre las piernas quita tensión a la zona lumbar.'],
    ],
  },
  folicular: {
    name: 'Fase folicular', head: 'La energía vuelve a subir',
    intro: 'Los estrógenos aumentan y muchas personas se sienten más despejadas y con más ganas de moverse.',
    tips: [
      ['Movimiento', 'Buen momento para la intensidad', 'Fuerza, carrera o esa clase que llevas tiempo queriendo probar.'],
      ['Alimentación', 'Proteína, fibra y color en el plato', 'Legumbres, cereales integrales y verduras para recuperar tras el periodo.'],
      ['Organización', 'Prepara el próximo periodo sin prisa', 'Revisa qué te ha faltado este mes y ajusta tu caja.'],
      ['Autocuidado', 'Anota qué te ha funcionado', 'Con dos o tres ciclos registrados, tus previsiones serán más tuyas.'],
    ],
  },
  fertil: {
    name: 'Ventana fértil', head: 'Alrededor de la ovulación',
    intro: 'El óvulo se libera hacia el final de estos días. Puedes notar un flujo más transparente o un pinchazo leve en un lado.',
    tips: [
      ['Tu cuerpo', 'Observa los cambios en el flujo', 'Más elástico y transparente es habitual cerca de la ovulación.'],
      ['Movimiento', 'Aprovecha si te sientes fuerte', 'Calienta bien antes de entrenar y escucha a tus articulaciones.'],
      ['Alimentación', 'Bebe agua a lo largo del día', 'Ten una botella a la vista. Es la forma más fácil de acordarte.'],
      ['Importante', 'Esto es una estimación', 'No sirve como método anticonceptivo ni para confirmar la ovulación.'],
    ],
  },
  lutea: {
    name: 'Fase lútea', head: 'Baja el ritmo antes del periodo',
    intro: 'Sube la progesterona. En los últimos días pueden aparecer hinchazón, sensibilidad en el pecho, antojos o cambios de ánimo.',
    tips: [
      ['Descanso', 'Protege tus horas de sueño', 'Cena antes, baja las luces y deja el móvil fuera de la cama.'],
      ['Alimentación', 'Menos sal, menos alcohol, menos cafeína', 'Reducirlos puede ayudarte con la hinchazón, el sueño y la irritabilidad.'],
      ['Movimiento', 'Yoga, natación o paseos largos', 'El ejercicio regular se asocia con menos molestias premenstruales.'],
      ['Preparación', 'Deja a mano tu compresa térmica', 'Una en el bolso y otra en casa, para no buscarla cuando ya duele.'],
    ],
  },
};

export const FLOWS = ['Nada', 'Manchado', 'Ligero', 'Medio', 'Abundante'];
export const PAINS = ['Sin dolor', 'Leve', 'Moderado', 'Intenso'];
export const MOODS = ['Tranquila', 'Alegre', 'Sensible', 'Irritable', 'Triste', 'Con ansiedad'];
export const SYMPTOMS = {
  colicos: { name: 'Cólicos', tips: ['Calor suave sobre el bajo vientre, siempre con la ropa interior de por medio.', 'Masajea en círculos lentos durante unos minutos.', 'Si sueles tomar un analgésico, consulta con tu farmacéutica cuál te conviene.'], products: ['parche', 'aceite'] },
  lumbar: { name: 'Dolor lumbar', tips: ['Lleva las rodillas al pecho, tumbada boca arriba, y respira hondo.', 'Alterna sentarte y caminar. Estar quieta mucho rato suele empeorarlo.'], products: ['gel', 'parche'] },
  hinchazon: { name: 'Hinchazón', tips: ['Reduce la sal y las bebidas con gas estos días.', 'Camina 10 minutos después de comer.', 'Ropa de tiro alto que no apriete.'], products: ['infusion', 'braga'] },
  cabeza: { name: 'Dolor de cabeza', tips: ['Bebe agua y no te saltes comidas.', 'Descansa en una habitación con poca luz.', 'Si aparece con visión borrosa u hormigueo, consúltalo.'], products: [] },
  cansancio: { name: 'Cansancio', tips: ['Quita una tarea de la lista de hoy.', 'Siesta corta, de 20 minutos.', 'Si te pasa cada mes con flujo abundante, pide que te revisen el hierro.'], products: ['choco', 'infusion'] },
  pecho: { name: 'Pecho sensible', tips: ['Sujetador sin aros y con buen soporte, también para dormir.', 'Prueba a reducir la cafeína.'], products: [] },
  antojos: { name: 'Antojos', tips: ['Come cada tres o cuatro horas para no llegar con mucha hambre.', 'Date el gusto sin culpa.'], products: ['choco'] },
  insomnio: { name: 'Mal sueño', tips: ['Habitación fresca y oscura.', 'Nada de cafeína después del mediodía.', 'Quítate la compresa térmica antes de dormir.'], products: ['infusion', 'noche'] },
};

export const SEEK = [
  'Empapas una toalla o un tampón cada hora durante varias horas seguidas.',
  'El periodo dura más de 7 días.',
  'Tus ciclos suelen durar menos de 21 días o más de 35.',
  'El dolor te impide hacer tu vida o no mejora con lo que sueles hacer.',
  'Sangras entre periodos o después de tener relaciones.',
  'Llevas tres meses sin periodo, o tienes un retraso y podrías estar embarazada.',
  'Los días previos te traen una tristeza o ansiedad que se te hace difícil de llevar.',
];

export const FAQ = [
  ['¿Cuándo se cobra?', 'La primera caja se cobra al suscribirte. Las siguientes, de forma automática en la fecha de renovación que ves en «Mi caja».'],
  ['¿Puedo cancelar cuando quiera?', 'Sí. Se cancela desde «Mi caja», sin llamadas ni permanencia. También puedes saltarte un envío o ponerla en pausa.'],
  ['¿Qué significa ajustarla a mi ciclo?', 'La renovación se fija unos 7 días antes de tu periodo previsto, para que la caja tenga tiempo de llegar. Si tu previsión cambia, te proponemos una fecha nueva y tú decides.'],
  ['¿Quién ve los datos de mi ciclo?', 'Se guardan solo en este dispositivo. A la tienda le llega la fecha de renovación. Si hablas con Ola usando la IA, se envían tu mensaje y un resumen de tu ciclo, sin tu nombre ni tus notas.'],
];
