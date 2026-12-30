import { PRODUCTS, CATEGORIES, PLANS, CADENCES, CURRENCY, FREE_SHIPPING, SHIPPING, SUB_DISCOUNT, byId, subPrice, boxTotal, listTotal, totals } from './catalog.js';
import { today, toKey, toDay, model, syncDate, addMonths, LEAD } from './cycle.js';
import { PHASES, FLOWS, PAINS, MOODS, SYMPTOMS, SEEK, FAQ } from './content.js';
import { art, hero, icon } from './art.js';
import { scene, TONES } from './gl.js';
import { SYSTEM, QUIZ, context, parse, urgent, local, recommend } from './assistant.js';
import { SCENES, curves, face, giftbox } from './scenes.js';
import { load, save, wipe, sample, sanitize } from './state.js';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const money = c => new Intl.NumberFormat('es-US', { style: 'currency', currency: CURRENCY }).format(c / 100);
const fmt = (day, o) => new Intl.DateTimeFormat('es', { timeZone: 'UTC', ...o }).format(new Date(day * 864e5));
const short = d => fmt(d, { day: 'numeric', month: 'short' }).replace('.', '');
const long = d => fmt(d, { weekday: 'long', day: 'numeric', month: 'long' });
const cap = s => s[0].toUpperCase() + s.slice(1);
const days = n => `${n} ${n === 1 ? 'día' : 'días'}`;
const count = o => Object.values(o).reduce((a, b) => a + b, 0);
const cadenceName = n => CADENCES.find(c => c.n === n).label.toLowerCase();

let S = load(), live = false, view = '';
let ui = { month: 0, cat: 'todo', q: '', mode: {}, tip: null, draft: null, intro: null, welcome: true, box: null, chat: [], quiz: null, thermal: false };
const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const M = () => model(S.logs, S.settings, today());
const commit = () => { if (!save(S) && !ui.warned) { ui.warned = true; toast('Este navegador no permite guardar. Tus datos se perderán al cerrar.'); } render(); };

// ---------- API ----------
async function api(path, body) {
  const res = await fetch(`/api/${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { ...(body && { 'Content-Type': 'application/json' }), ...(S.token && { Authorization: `Bearer ${S.token}` }) },
    body: body && JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) { const e = new Error(data.error); e.status = res.status; throw e; }
  return data;
}
const fromServer = s => s && sanitize({ sub: { ...s, next: Math.floor(s.next / 86400) } }).sub;

// Modifica la suscripción: en Stripe si hay pagos reales, o aquí mismo en modo demostración.
async function changeSub(action, extra = {}, message) {
  try {
    if (live) S.sub = fromServer((await api('subscription', { action, ...extra, ...(extra.next && { next: extra.next * 86400 + 12 * 3600 }) })).subscription);
    else {
      const u = S.sub;
      if (action === 'pause') u.status = 'paused';
      if (action === 'resume' || action === 'keep') u.status = 'active';
      if (action === 'cancel') u.status = 'cancelling';
      if (action === 'skip') u.next = addMonths(u.next, u.cadence);
      if (action === 'date') u.next = extra.next;
      if (action === 'box') { u.box = extra.box; u.cadence = extra.cadence; }
    }
    if (message) toast(message);
    return true;
  } catch (e) { toast(e.message || 'No hay conexión. Inténtalo de nuevo.'); return false; }
  finally { commit(); }
}

// ---------- Piezas ----------
const btn = (act, text, cls = '', v = '', attrs = '') => `<button class="btn ${cls}" data-act="${act}" data-v="${v}" ${attrs}>${text}</button>`;
const stepper = (act, id, q, name, min = 0) => `<span class="step"><button data-act="${act}" data-v="${id}:-1" aria-label="Quitar uno de ${name}" ${q <= min ? 'disabled' : ''}>−</button><b aria-live="polite">${q}</b><button data-act="${act}" data-v="${id}:1" aria-label="Añadir uno de ${name}" ${q >= 10 ? 'disabled' : ''}>+</button></span>`;
const pic = p => `<span class="pic ${p.tone}">${art(p)}</span>`;
const card = id => { const p = byId[id]; return `<a class="prod" href="#p-${id}">${pic(p)}<b>${p.name}</b><small>${p.pack}</small><span class="price">${money(p.price)}${p.sub ? ` <em>${money(subPrice(p))} en tu caja</em>` : ''}</span></a>`; };
const boxLines = box => Object.entries(box).map(([id, q]) => `<li>${pic(byId[id])}<span><b>${byId[id].name}</b><small>${byId[id].pack}</small></span><span class="q">× ${q}</span></li>`).join('');

// Rueda del ciclo: se arrastra para recorrer los días.
const RING = 150, MID = 170;
const spot = (d, len) => { const a = (d / len) * 2 * Math.PI - Math.PI / 2; return [MID + RING * Math.cos(a), MID + RING * Math.sin(a)]; };
function ring(m) {
  const now = m.info(m.now), len = now.length, gap = Math.min(.12, len / 300); let out = '';
  for (let i = 0; i < len; i++) {
    const [x1, y1] = spot(i + gap, len), [x2, y2] = spot(i + 1 - gap, len);
    out += `<path style="--n:${i}" d="M${x1.toFixed(1)} ${y1.toFixed(1)}A${RING} ${RING} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" class="w ${m.info(now.start + i).phase}${i >= now.n ? ' ahead' : ''}"/>`;
  }
  return `<svg class="ring" id="ring" viewBox="0 0 340 340" aria-hidden="true"><circle cx="170" cy="170" r="150" fill="none" stroke="transparent" stroke-width="40"/>${out}<g id="knob"><circle r="19" class="dot"/><text y="6" text-anchor="middle" class="dotn"></text></g></svg>`;
}
// Qué contar de cada día del ciclo.
function story(i) {
  if (i.phase === 'menstrual') return i.n <= 2 ? 'Los días más intensos. Calor en el vientre y agenda ligera.' : 'Lo peor suele ir quedando atrás. La energía empieza a volver.';
  if (i.phase === 'folicular') return 'Suben los estrógenos. Cabeza despejada y ganas de moverte.';
  if (i.phase === 'fertil') return i.ovulation ? 'Ovulación estimada. Algunas notan un pinchazo leve en un lado.' : 'Te acercas a la ovulación. Muchas se sienten más sociables.';
  return i.length - i.n < 5 ? 'Tu periodo se acerca. Baja el ritmo y prepara tu compresa.' : 'Sube la progesterona. El cuerpo pide calma y buen descanso.';
}
// Estimación propia a partir de la fase y de lo registrado; cinco niveles, sin falsa precisión.
function energy(m) {
  const i = m.info(m.now), l = S.logs[toKey(m.now)];
  let e = i.phase === 'menstrual' ? (i.n <= 2 ? 2 : 3) : i.phase === 'folicular' ? 4 : i.phase === 'fertil' ? 5 : i.length - i.n < 5 ? 2 : 3;
  if (l) { if (l.pain >= 2) e--; if (l.symptoms.includes('cansancio') || l.symptoms.includes('insomnio')) e--; if (l.mood === 1) e++; }
  return Math.min(5, Math.max(1, e));
}
const ENERGY = ['', 'Muy baja', 'Baja', 'Media', 'Alta', 'A tope'];
function streak(m) { let n = 0, d = S.logs[toKey(m.now)] ? m.now : m.now - 1; while (S.logs[toKey(d)]) { n++; d--; } return n; }

function notices(m) {
  const out = [], u = S.sub;
  if (m.late >= 7) out.push(['Llevas una semana o más de retraso', 'El estrés, un viaje o un cambio de peso pueden retrasarlo. Si hay posibilidad de embarazo, hazte una prueba.', '#consejos', 'Cuándo consultar']);
  if (m.measured >= 2 && (m.cycle < 21 || m.cycle > 35)) out.push(['Tus ciclos se salen de lo habitual', `Tu media es de ${m.cycle} días. Lo habitual en adultas es entre 21 y 35, así que vale la pena comentarlo en consulta.`, '#consejos', 'Cuándo consultar']);
  if (m.period > 7 && m.periods.length > 1) out.push(['Tus periodos duran más de 7 días', 'Coméntalo con tu ginecóloga. Tu registro puede ayudarle.', '#consejos', 'Cuándo consultar']);
  if (u?.status === 'past_due' || u?.status === 'unpaid') out.push(['No hemos podido cobrar tu caja', 'Actualiza tu forma de pago para recibirla.', '#caja', 'Ir a mi caja']);
  const d = m.next - m.now;
  if (!m.late && d > 0 && d <= 3) out.push([`Tu periodo podría llegar ${d === 1 ? 'mañana' : `en ${d} días`}`, 'Mete una compresa térmica en el bolso y ten tus básicos a mano.', '#p-parche', 'Ver compresa']);
  return out.map(([t, x, h, l]) => `<a class="note" href="${h}"><span><b>${t}</b>${x}</span><span class="go">${l}${icon('der')}</span></a>`).join('');
}

// ---------- Vistas ----------
const V = {};
V.hoy = m => {
  const f = m.info(m.now), P = PHASES[f.phase], log = S.logs[toKey(m.now)], u = S.sub, e = energy(m), st = streak(m);
  const mine = PRODUCTS.filter(p => p.phases.includes(f.phase)).slice(0, 4);
  const boxPhoto = u ? Object.keys(u.box) : ['parche', 'dia', 'noche'];
  return `<section class="now ${f.phase}" id="now"><div class="in">
    <div class="orbwrap"><div class="gl orb" data-gl="orb"></div>${ring(m)}<div class="mid"><span id="o-top"></span><strong id="o-big"></strong><small id="o-sub"></small></div></div>
    <div class="tell"><h1>${S.settings.name ? `Hola, ${esc(S.settings.name)}` : 'Hola'}</h1><p class="date" id="o-date"></p><h2 id="o-phase"></h2><p class="lead" id="o-line"></p>
      <div class="wave">${curves(f.length, (m.last.start + m.cycle - 14) - f.start + 1, 'draw')}<i id="o-mark"></i><input type="range" id="scrub" min="1" max="${f.length}" value="${f.n}" aria-label="Recorrer los días del ciclo"></div>
      <p class="keys"><span>Estrógenos</span><span class="two">Progesterona</span><small>Curva típica, no es una medición</small></p>
      <div class="row">${btn('day', log ? 'Editar mi registro' : 'Registrar cómo estoy', 'light', m.now)}${f.logged ? '' : btn('started', 'Me ha venido hoy', 'ghost')}<button class="btn ghost" id="o-today" data-act="today" hidden>Volver a hoy</button></div></div>
  </div></section>
  <div class="over"><div class="in body">
    <section class="tales"><button class="tale big ${f.phase}" data-act="story" data-v="0"><b>Tu día en un minuto</b><span>5 historias</span></button>${STORIES.slice(1).map(([k, t], i) => `<button class="tale ${k}" data-act="story" data-v="${i + 1}"><span class="mini">${SCENES[k]()}</span><b>${t}</b></button>`).join('')}</section>
    ${notices(m)}
    <section class="duo"><div class="mood"><h2>¿Cómo te sientes?</h2><div class="faces">${MOODS.map((t, i) => `<button data-act="mood" data-v="${i}" aria-pressed="${log?.mood === i}">${face(i)}<span>${t}</span></button>`).join('')}</div>${st > 1 ? `<p class="fine">Llevas ${st} días seguidos registrando. Cuanto más anotas, mejores previsiones.</p>` : ''}</div>
      <div class="energy"><h2>Energía estimada</h2><strong>${ENERGY[e]}</strong><div class="cells" role="img" aria-label="Nivel ${e} de 5">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= e ? 'on' : ''}" style="--n:${k}"></i>`).join('')}</div><p>Según tu fase${log ? ' y lo que has registrado hoy' : '. Registra tu día para afinarla'}.</p></div></section>
    <a class="askola" href="#ola"><span class="blob"></span><span><b>Pregúntale a Ola</b>${f.phase === 'lutea' ? '¿Por qué estoy más sensible estos días?' : f.phase === 'menstrual' ? '¿Qué puedo hacer para que me duela menos?' : '¿Cómo aprovecho esta fase?'}</span>${icon('der')}</a>
    <section class="boxcard live"><div><h2>${u ? (u.status === 'active' ? `Tu caja sale el ${short(u.next)}` : u.status === 'paused' ? 'Tu caja está en pausa' : 'Tu suscripción') : 'Que no te pille sin nada'}</h2><p>${u ? (u.status === 'active' ? `${cap(cadenceName(u.cadence))}, por ${money(boxTotal(u.box))}.` : 'Puedes recuperarla cuando quieras.') : 'Cuatro preguntas y te preparo una caja a tu medida, con tu compresa térmica, antes de cada periodo.'}</p><div class="row">${u ? '<a class="btn" href="#caja">Gestionar mi caja</a>' : `<a class="btn" href="#test">Crear mi caja</a><a class="btn text" href="#caja">Ver las cajas</a>`}</div></div><div class="fan">${boxPhoto.slice(0, 3).map(id => art(byId[id])).join('')}</div></section>
    <section><div class="hd"><h2>Te puede venir bien estos días</h2><a class="more" href="#consejos">Más consejos${icon('der')}</a></div><div class="grid">${mine.map(p => card(p.id)).join('')}</div></section>
  </div></div>`;
};
const STORIES = [['body', 'Tu cuerpo hoy'], ['heat', 'Calor'], ['food', 'Qué comer'], ['move', 'Moverte'], ['sleep', 'Descanso']];
function tale(k, m) {
  const i = m.info(m.now), P = PHASES[i.phase], tip = n => P.tips.find(t => t[0] === n);
  if (k === 'body') return [`${P.name}, día ${i.n}`, P.intro];
  if (k === 'heat') return ['El calor relaja la musculatura', i.phase === 'menstrual' ? 'Aplícalo en el bajo vientre, sobre la ropa interior. Es una de las medidas caseras con mejor respaldo para los cólicos.' : 'Es una de las medidas caseras con mejor respaldo para los cólicos. Deja una compresa a mano para cuando llegue tu periodo.', ['p-parche', 'Ver la compresa']];
  if (k === 'food') return tip('Alimentación').slice(1);
  if (k === 'move') { const t = tip('Movimiento'); return [t[1], t[2]]; }
  const t = tip('Descanso'); return t ? [t[1], t[2]] : ['Mantén tus horas de sueño', 'Acostarte y levantarte a la misma hora ayuda en cualquier fase.'];
}

V.ola = m => `<section class="olapage"><header class="olahd"><div class="gl orb" data-gl="orb"></div><div><h1>Hola, soy Ola</h1><p id="ai-state"></p></div></header>
  <div id="log" role="log" aria-live="polite"></div>
  <form id="ask"><div class="chips scroller" id="ideas">${['¿Cuándo me viene?', 'Me duele la barriga y estoy cansada', 'Analiza mis últimos ciclos', '¿Qué como esta semana?', 'Ayúdame con mi caja'].map(t => `<button type="button" data-act="idea" data-v="${t}">${t}</button>`).join('')}</div>
  <div class="askrow"><textarea id="say" rows="1" maxlength="1000" placeholder="Cuéntame cómo estás" aria-label="Mensaje para Ola">${esc(ui.say || '')}</textarea><button type="button" class="mic" data-act="mic" id="mic" aria-label="Dictar" hidden>${icon('mic')}</button><button class="send" id="send" aria-label="Enviar">${icon('enviar')}</button></div>
  <p class="fine">Información general. No sustituye a una profesional sanitaria.</p></form></section>`;

V.test = () => {
  const q = ui.quiz ||= { i: 0, a: {} };
  if (q.i >= QUIZ.length) {
    const { box, why } = recommend(q.a);
    return `<div class="in body result"><div class="center"><h1>Tu caja, a tu medida</h1><p class="lead">Elegida por tus respuestas. Cambia lo que quieras antes de pagar.</p></div>${giftbox(Object.keys(box))}
      <ul class="lines">${Object.entries(box).map(([id, n]) => `<li>${pic(byId[id])}<span><b>${byId[id].name}</b><small>${why[id]}</small></span><span class="q">× ${n}</span></li>`).join('')}</ul>
      <div class="center"><p class="total">${money(boxTotal(box))}<small> por caja, envío incluido</small></p><div class="row">${btn('quiz-take', 'Quedarme con esta caja')}${btn('quiz-again', 'Repetir el test', 'text')}</div>${q.a.type === 'cup' ? '<p class="fine">Si aún no tienes copa, está en la tienda y se compra una sola vez.</p>' : ''}</div></div>`;
  }
  const [key, title, opts] = QUIZ[q.i];
  return `<div class="quiz"><div class="in"><div class="bar4" role="progressbar" aria-valuenow="${q.i + 1}" aria-valuemin="1" aria-valuemax="${QUIZ.length}" aria-label="Pregunta">${QUIZ.map((_, i) => `<i class="${i <= q.i ? 'on' : ''}"></i>`).join('')}</div>
    <button class="back" data-act="quiz-back">${icon('izq')}${q.i ? 'Anterior' : 'Salir'}</button><h1>${title}</h1><div class="opts">${opts.map(([v, t, x]) => `<button data-act="quiz" data-v="${key}:${v}" aria-pressed="${q.a[key] === v}"><span class="oa">${quizArt(key, v)}</span><b>${t}</b><small>${x}</small></button>`).join('')}</div></div></div>`;
};
const drops = n => `<svg viewBox="0 0 90 60" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<path class="drip" style="animation-delay:${i * .2}s" transform="translate(${45 - (n - 1) * 13 + i * 26} 30)" d="M0-18C9-5 12 2 12 8a12 12 0 0 1-24 0C-12 2-9-5 0-18Z" fill="#d9284f"/>`).join('')}</svg>`;
const quizArt = (k, v) => k === 'flow' ? drops(+v) : k === 'pain' ? face([0, 2, 4][v - 1]) : art(byId[{ pad: 'dia', tampon: 'tampon', mix: 'noche', cup: 'copa', '': 'parche' }[v] || v]);

V.calendario = m => {
  const base = new Date(m.now * 864e5), y = base.getUTCFullYear(), mo = base.getUTCMonth() + ui.month;
  const first = Date.UTC(y, mo, 1) / 864e5, last = Date.UTC(y, mo + 1, 0) / 864e5, lead = (new Date(first * 864e5).getUTCDay() + 6) % 7;
  let cells = '<span></span>'.repeat(lead);
  for (let d = first; d <= last; d++) {
    const i = m.info(d), l = S.logs[toKey(d)], ship = S.sub?.status === 'active' && S.sub.next === d;
    const extra = l && (l.pain || l.symptoms.length || l.note || l.mood !== null);
    const what = [i.phase && (i.phase === 'menstrual' ? (i.predicted ? 'periodo previsto' : 'periodo') : PHASES[i.phase].name), i.ovulation && 'ovulación estimada', extra && 'con registro', ship && 'renovación de tu caja'].filter(Boolean).join(', ');
    cells += `<button data-act="day" data-v="${d}" class="${i.phase || ''} ${i.predicted ? 'pred' : ''} ${i.ovulation && !i.bleeding ? 'ovu' : ''} ${d === m.now ? 'now' : ''}" aria-label="${long(d)}${what ? `: ${what}` : ''}"><b>${fmt(d, { day: 'numeric' })}</b>${extra ? '<i></i>' : ''}${ship ? icon('caja') : ''}</button>`;
  }
  const hist = [...m.cycles.slice(-6).map(c => ({ ...c, p: m.periods.find(p => p.start === c.start) }))].reverse();
  const cur = m.last && { start: m.last.start, length: m.now - m.last.start + 1, p: m.last, cur: true };
  const rows = cur ? [cur, ...hist] : hist, max = Math.max(...rows.map(r => r.length), 28);
  return `<div class="in body">
    <div class="hd"><h1>Calendario</h1>${btn('started', 'Me ha venido hoy', '', '', m.info(m.now).logged ? 'disabled' : '')}</div>
    <section class="split wide"><div class="cal"><div class="calhd"><button data-act="month" data-v="-1" aria-label="Mes anterior">${icon('izq')}</button><h2 aria-live="polite">${cap(fmt(first, { month: 'long' }))} ${fmt(first, { year: 'numeric' })}</h2><button data-act="month" data-v="1" aria-label="Mes siguiente">${icon('der')}</button></div>
      <div class="dow">${['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'].map(d => `<span>${d}</span>`).join('')}</div><div class="days">${cells}</div>
      <div class="key"><span class="menstrual">Periodo</span><span class="menstrual pred">Previsto</span><span class="fertil">Ventana fértil</span><span class="fertil ovu">Ovulación estimada</span>${ui.month ? btn('month', 'Volver a hoy', 'text', '0') : ''}</div></div>
      <div class="side"><h2>${m.measured > 1 ? 'Tu patrón' : 'Tu punto de partida'}</h2>
        <dl class="nums"><div><dt>Ciclo medio</dt><dd>${m.cycle}<small> días</small></dd></div><div><dt>Periodo medio</dt><dd>${m.period}<small> días</small></dd></div>${m.spread !== null ? `<div><dt>Variación</dt><dd>${m.spread}<small> días</small></dd></div>` : ''}</dl>
        <h3>Próximos periodos</h3><ul class="next">${m.starts.slice(0, 3).map(d => `<li><b>${cap(long(d))}</b><span>${d === m.now ? 'hoy' : `en ${days(d - m.now)}`}</span></li>`).join('')}</ul>
        <p class="fine">${m.measured > 1 ? `Calculado con tus últimos ${m.measured} ciclos.` : 'Con dos o más ciclos registrados, las previsiones se ajustan a ti.'} Son estimaciones: no las uses como método anticonceptivo.</p></div></section>
    <section><h2>Tus últimos ciclos</h2><div class="bars">${rows.map(r => `<div><span>${short(r.start)}</span><div><i class="${r.cur ? 'cur' : ''}" style="width:${r.length / max * 100}%"><u style="width:${Math.min(100, (r.p.end - r.p.start + 1) / r.length * 100)}%"></u></i></div><b>${days(r.length)}${r.cur ? '<small> hasta hoy</small>' : ''}</b></div>`).join('')}</div></section></div>`;
};

V.consejos = m => {
  const now = m.info(m.now).phase, sel = ui.tip || now, P = PHASES[sel], log = S.logs[toKey(m.now)] || S.logs[toKey(m.now - 1)];
  const sy = ui.symptom || log?.symptoms.find(k => SYMPTOMS[k]) || 'colicos', Y = SYMPTOMS[sy];
  const mine = PRODUCTS.filter(p => p.phases.includes(sel)).slice(0, 4);
  return `<section class="top ${sel} advice"><div class="in"><div><div class="tabs" role="group" aria-label="Fases">${Object.entries(PHASES).map(([k, p]) => `<button data-act="tip" data-v="${k}" aria-pressed="${k === sel}">${p.name}${k === now ? ' · ahora' : ''}</button>`).join('')}</div><h1>${P.head}</h1><p class="lead">${P.intro}</p></div></div></section>
  <div class="in body"><section><ul class="tips four">${P.tips.map(([k, t, x]) => `<li><small>${k}</small><b>${t}</b><p>${x}</p></li>`).join('')}</ul></section>
    <section class="relief"><h2>¿Qué notas hoy?</h2><div class="chips">${Object.entries(SYMPTOMS).map(([k, s]) => `<button data-act="symptom" data-v="${k}" aria-pressed="${k === sy}">${s.name}</button>`).join('')}</div>
      <div class="split"><ul class="list">${Y.tips.map(t => `<li>${icon('ok')}<span>${t}</span></li>`).join('')}</ul>${Y.products.length ? `<div class="grid two">${Y.products.map(card).join('')}</div>` : ''}</div></section>
    <section><h2>Productos para esta fase</h2><div class="grid">${mine.map(p => card(p.id)).join('')}</div></section>
    <section class="seek"><h2>Pide cita si te pasa algo de esto</h2><ul>${SEEK.map(t => `<li>${t}</li>`).join('')}</ul><p><b>Es urgente</b> si tienes un dolor muy fuerte y repentino, te desmayas, tienes fiebre alta, o hay sangrado o dolor abdominal y puedes estar embarazada. Llama al número de emergencias de tu país.</p><p class="fine">Información general. No sustituye el consejo de una profesional sanitaria.</p></section></div>`;
};

const three = () => `<div class="three"><div class="gl patch" data-gl="patch" data-alt="parche"></div><button class="therm" data-act="thermal" aria-pressed="${ui.thermal}">Vista térmica</button></div>`;
V.tienda = () => `<div class="in body"><section class="shophero"><div><h1>Calor que se queda contigo</h1><p>${byId.parche.line} Gírala y mira dónde calienta.</p><div class="row"><a class="btn light" href="#p-parche">Ver por ${money(byId.parche.price)}</a><a class="btn ghost" href="#test">Crear mi caja</a></div></div>${three()}</section>
  <div class="filters"><div class="chips"><button data-act="cat" data-v="todo" aria-pressed="${ui.cat === 'todo'}">Todo</button>${CATEGORIES.map(c => `<button data-act="cat" data-v="${c.id}" aria-pressed="${ui.cat === c.id}">${c.label}</button>`).join('')}</div><input id="q" type="search" placeholder="Buscar producto" aria-label="Buscar producto" value="${esc(ui.q)}"></div>
  <div id="results">${results()}</div>
  <p class="fine">Envío ${money(SHIPPING)}, gratis desde ${money(FREE_SHIPPING)} y en todas las cajas de suscripción.</p></div>`;
function results() {
  const n = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), q = n(ui.q.trim());
  const list = PRODUCTS.filter(p => (ui.cat === 'todo' || p.cat === ui.cat) && (!q || n(p.name + p.line + p.pack).includes(q)));
  return list.length ? `<div class="grid">${list.map(p => card(p.id)).join('')}</div>` : `<div class="empty"><h2>No hay resultados</h2><p>Prueba con otra palabra o quita los filtros.</p>${btn('clear', 'Ver todos los productos')}</div>`;
}

V.producto = (m, id) => {
  const p = byId[id], mode = p.sub ? ui.mode[id] || 'box' : 'once', q = ui.qty?.[id] || 1, u = S.sub?.status !== 'cancelling' && S.sub;
  const opt = (v, t, x, price) => `<label class="opt"><input type="radio" name="mode" id="mode-${v}" data-act="mode" data-v="${id}:${v}" ${mode === v ? 'checked' : ''}><span><b>${t}</b><small>${x}</small></span><strong>${price}</strong></label>`;
  return `<div class="in body"><a class="back" href="#tienda">${icon('izq')}Tienda</a><section class="detail"><div class="big ${p.tone}">${p.base ? three() : art(p)}</div>
    <div><h1>${p.name}</h1><p class="pack">${p.pack}</p><p class="lead">${p.line}</p><p>${p.text}</p>
      ${p.sub ? `<fieldset><legend class="sr">Forma de compra</legend>${opt('box', u ? 'Añadir a mi caja' : 'En mi caja', `${SUB_DISCOUNT * 100} % menos y envío gratis. Cancela cuando quieras.`, money(subPrice(p)))}${opt('once', 'Solo esta vez', 'Un único envío.', money(p.price))}</fieldset>` : `<p class="one">${money(p.price)}</p>`}
      <div class="buy">${stepper('qty', id, q, p.short, 1)}${btn('add', mode === 'box' ? (u ? 'Añadir a mi caja' : 'Añadir y suscribirme') : 'Añadir a la cesta', '', id)}</div>
      ${mode === 'box' ? `<p class="fine">${u ? `Se sumará a tu próxima renovación, el ${short(u.next)}.` : `Se renueva automáticamente ${cadenceName(S.settings.cadence)}. Eliges la frecuencia antes de pagar.`}</p>` : ''}</div></section>
    <section class="split"><div><h2>Cómo se usa</h2><ol class="how">${p.use.map(t => `<li>${t}</li>`).join('')}</ol></div><div><h2>Ten en cuenta</h2><ul class="care">${p.care.map(t => `<li>${t}</li>`).join('')}</ul></div></section>
    <section><h2>Combina bien con</h2><div class="grid">${PRODUCTS.filter(x => x.id !== id && x.phases.some(f => p.phases.includes(f))).sort((a, b) => (b.cat !== p.cat) - (a.cat !== p.cat)).slice(0, 4).map(x => card(x.id)).join('')}</div></section></div>`;
};

const cadencePick = n => `<div class="seg" role="group" aria-label="Frecuencia">${CADENCES.map(c => `<button data-act="cadence" data-v="${c.n}" aria-pressed="${c.n === n}">${c.label}</button>`).join('')}</div>`;
const editor = box => `<div class="editor">${PRODUCTS.filter(p => p.sub).map(p => `<div class="${box[p.id] ? 'on' : ''}">${pic(p)}<span><b>${p.short}</b><small>${money(subPrice(p))}</small></span>${stepper('box', p.id, box[p.id] || 0, p.short)}</div>`).join('')}</div>`;

V.caja = m => {
  const u = S.sub;
  if (u) {
    const e = ui.box, target = S.settings.sync ? syncDate(m, u.cadence, Math.max(m.now, u.next - 30 * u.cadence)) : null;
    const drift = u.status === 'active' && target && target > m.now + 1 && Math.abs(target - u.next) >= 2;
    if (e) return `<div class="in body"><button class="back" data-act="edit-cancel">${icon('izq')}Mi caja</button><h1>Cambiar mi caja</h1><section class="split wide"><div>${editor(e.box)}</div><aside class="sum"><h2>Tu nueva caja</h2><h3>Frecuencia</h3>${cadencePick(e.cadence)}<dl><div><dt>${count(e.box)} ${count(e.box) === 1 ? 'producto' : 'productos'}</dt><dd>${money(boxTotal(e.box))}</dd></div><div><dt>Envío</dt><dd>Gratis</dd></div></dl><p class="fine">Se aplica desde el próximo cobro, el ${short(u.next)}. Hoy no pagas nada.</p>${btn('edit-save', 'Guardar cambios', 'full', '', count(e.box) ? '' : 'disabled')}</aside></section></div>`;
    const head = { active: `Tu próxima caja sale el ${fmt(u.next, { day: 'numeric', month: 'long' })}`, paused: 'Tu caja está en pausa', cancelling: 'Has cancelado tu suscripción' }[u.status] || 'Hay un problema con el pago';
    const per = m.starts.find(d => d >= u.next);
    const line = u.status === 'active' ? `${per !== undefined ? `Faltan ${days(per - u.next)} desde esa fecha hasta tu periodo previsto del ${short(per)}. ` : ''}Se cobrarán ${money(boxTotal(u.box))} ese mismo día.` : u.status === 'paused' ? 'No se cobra ni se envía nada hasta que la reactives.' : u.status === 'cancelling' ? 'No habrá más cobros. Puedes recuperarla cuando quieras.' : 'Actualiza tu forma de pago para no quedarte sin tu próxima caja.';
    return `<section class="top wine"><div class="in"><div class="hello"><h1>${head}</h1><p class="lead">${line}</p><div class="row">${u.status === 'active' ? btn('skip', 'Saltar este envío', 'light') + btn('date', 'Cambiar fecha', 'ghost') : u.status === 'paused' ? btn('resume', 'Reactivar mi caja', 'light') : u.status === 'cancelling' ? btn('keep', 'Recuperar mi suscripción', 'light') : btn('portal', 'Actualizar forma de pago', 'light')}</div></div><div class="stack3">${Object.keys(u.box).slice(0, 3).map(id => art(byId[id])).join('')}</div></div></section>
      <div class="in body">${drift ? `<div class="note"><span><b>Tu previsión ha cambiado</b>Si movemos la renovación al ${short(target)}, tu caja saldrá ${LEAD} días antes de tu periodo.</span>${btn('realign', 'Mover fecha', '', target)}</div>` : ''}
      <section class="split"><div><div class="hd"><h2>Qué lleva</h2>${u.status === 'active' ? btn('edit', 'Cambiar productos', 'text') : ''}</div><ul class="lines">${boxLines(u.box)}</ul></div>
        <div><h2>Tu suscripción</h2><dl class="rows"><div><dt>Frecuencia</dt><dd>${cap(cadenceName(u.cadence))}</dd></div><div><dt>Precio por caja</dt><dd>${money(boxTotal(u.box))}, envío incluido</dd></div><div><dt>Ajustada a tu ciclo</dt><dd><button class="switch" role="switch" aria-checked="${S.settings.sync}" data-act="sync" aria-label="Ajustar a mi ciclo"></button></dd></div></dl>
        <div class="row">${live ? btn('portal', 'Pagos y facturas', 'line') : ''}${u.status === 'active' ? btn('pause', 'Poner en pausa', 'line') : ''}${u.status !== 'cancelling' ? btn('cancel', 'Cancelar suscripción', 'text') : ''}</div></div></section>${faq()}</div>`;
  }
  const box = S.cart.box, n = count(box), save$ = listTotal(box) - boxTotal(box);
  const same = p => JSON.stringify(Object.entries(p.box).sort()) === JSON.stringify(Object.entries(box).sort());
  return `<div class="in body"><h1>Crea tu caja mensual</h1><p class="lead">Haz el test o elige un punto de partida. ${SUB_DISCOUNT * 100} % menos que comprando suelto, con envío gratis.</p>
    <a class="askola" href="#test"><span class="blob"></span><span><b>Que la caja se adapte a ti</b>Cuatro preguntas, menos de un minuto.</span>${icon('der')}</a>
    <section class="plans">${PLANS.map(p => `<button data-act="plan" data-v="${p.id}" aria-pressed="${same(p)}"><span class="pics">${Object.keys(p.box).slice(0, 5).map(id => pic(byId[id])).join('')}</span><b>${p.name}${p.popular ? ' <em>Recomendada</em>' : ''}</b><span>${p.line}</span><strong>${money(boxTotal(p.box))}<small> por caja</small></strong></button>`).join('')}</section>
    <section class="split wide"><div><h2>Ajusta el contenido</h2>${editor(box)}</div>
      <aside class="sum"><h2>Tu caja</h2><h3>Frecuencia</h3>${cadencePick(S.settings.cadence)}
        <div class="sync"><span><b>Ajustar a mi ciclo</b><small>Renovamos unos ${LEAD} días antes de tu periodo previsto.</small></span><button class="switch" role="switch" aria-checked="${S.settings.sync}" data-act="sync" aria-label="Ajustar a mi ciclo"></button></div>
        ${n ? `<dl><div><dt>${n} ${n === 1 ? 'producto' : 'productos'}</dt><dd>${money(boxTotal(box))}</dd></div><div><dt>Envío</dt><dd>Gratis</dd></div><div><dt>Ahorras por caja</dt><dd>${money(save$)}</dd></div></dl>` : '<p>Elige una caja o añade productos para ver el precio.</p>'}
        <a class="btn full ${n ? '' : 'off'}" ${n ? 'href="#cesta"' : 'aria-disabled="true"'}>Continuar</a></aside></section>${faq()}</div>`;
};
const faq = () => `<section class="faq"><h2>Preguntas frecuentes</h2>${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`;
const firstRenewal = m => (S.settings.sync && syncDate(m, S.settings.cadence)) || addMonths(m.now, S.settings.cadence);

V.cesta = m => {
  const { box, once } = S.cart, t = totals(S.cart), hasBox = count(box) > 0;
  if (!count(box) && !count(once)) return `<div class="in body"><h1>Tu cesta</h1><div class="empty">${art(byId.parche)}<h2>Todavía está vacía</h2><p>Empieza por la compresa térmica o crea una caja que llegue sola cada mes.</p><div class="row"><a class="btn" href="#caja">Crear mi caja</a><a class="btn line" href="#tienda">Ver la tienda</a></div></div></div>`;
  const line = (id, q, kind, price) => `<li>${pic(byId[id])}<span><a href="#p-${id}"><b>${byId[id].name}</b></a><small>${byId[id].pack}</small>${stepper(kind, id, q, byId[id].short)}</span><strong>${money(price * q)}</strong></li>`;
  return `<div class="in body"><h1>Tu cesta</h1><section class="split wide"><div>
    ${hasBox ? `<h2>Caja ${cadenceName(S.settings.cadence)}</h2><ul class="lines edit">${Object.entries(box).map(([id, q]) => line(id, q, 'box', subPrice(byId[id]))).join('')}</ul>` : ''}
    ${count(once) ? `<h2>Solo esta vez</h2><ul class="lines edit">${Object.entries(once).map(([id, q]) => line(id, q, 'once', byId[id].price)).join('')}</ul>` : ''}</div>
    <aside class="sum"><h2>Resumen</h2><dl>${hasBox ? `<div><dt>Tu caja</dt><dd>${money(t.boxSum)}</dd></div>` : ''}${count(once) ? `<div><dt>Compra única</dt><dd>${money(t.onceSum)}</dd></div>` : ''}<div><dt>Envío</dt><dd>${t.shipping ? money(t.shipping) : 'Gratis'}</dd></div><div class="tot"><dt>Hoy pagas</dt><dd>${money(t.total)}</dd></div></dl>
      ${hasBox ? `<p class="renew"><b>Después, ${money(t.boxSum)} ${cadenceName(S.settings.cadence)}.</b> Se renueva automáticamente. Próximo cobro: ${fmt(firstRenewal(m), { day: 'numeric', month: 'long', year: 'numeric' })}. Puedes cambiarla, saltarla o cancelarla cuando quieras.</p>` : t.shipping ? `<p class="fine">Te faltan ${money(FREE_SHIPPING - t.onceSum)} para el envío gratis.</p>` : ''}
      ${btn('pay', ui.busy ? 'Un momento…' : live ? 'Pagar de forma segura' : hasBox ? 'Confirmar y suscribirme' : 'Confirmar pedido', 'full', '', ui.busy ? 'disabled' : '')}
      <p class="fine">${live ? 'Introducirás tu dirección y tu tarjeta en la página segura de Stripe.' : 'Modo demostración: no se cobra ni se envía nada.'}</p></aside></section></div>`;
};

V.perfil = m => `<div class="in body"><h1>Tu perfil</h1><section class="split"><div><h2>Tu ciclo</h2>
    <label class="field" for="name">Nombre<input id="name" data-set="name" maxlength="40" autocomplete="given-name" value="${esc(S.settings.name)}"></label>
    <div class="field">Duración habitual del ciclo${stepper('len', 'cycle', S.settings.cycle, 'días de ciclo', 18).replace('disabled>+', '>+')}</div>
    <div class="field">Duración habitual del periodo${stepper('len', 'period', S.settings.period, 'días de periodo', 1)}</div>
    <p class="fine">${m.measured ? `Ahora usamos tu media real, ${m.cycle} días, en lugar de estos valores.` : 'Usaremos estos valores hasta tener ciclos completos registrados.'}</p></div>
    <div><h2>Tus pedidos</h2>${S.orders.length ? `<ul class="orders">${S.orders.map(o => `<li><span><b>${cap(fmt(o.day, { day: 'numeric', month: 'long', year: 'numeric' }))}</b><small>${Object.entries(o.items).map(([id, q]) => `${byId[id].short} × ${q}`).join(', ')}${o.demo ? ' · demostración' : ''}</small></span><strong>${money(o.total)}</strong></li>`).join('')}</ul>` : '<p>Cuando hagas un pedido, lo verás aquí.</p><a class="btn line" href="#tienda">Ver la tienda</a>'}</div></section>
  <section class="priv"><h2>Tus datos son tuyos</h2><p>El calendario, los síntomas y las notas se guardan solo en este dispositivo. Si hablas con Ola usando la IA, se envían tu mensaje y un resumen de tu ciclo, sin tu nombre ni tus notas. No tenemos copia: si borras los datos del navegador o cambias de teléfono, necesitarás tu copia de seguridad.</p><div class="row">${btn('backup', 'Hacer copia de seguridad')}${btn('restore', 'Recuperar una copia', 'line')}${btn('wipe', 'Borrar todo', 'text')}</div></section></div>`;

// ---------- Bienvenida ----------
function intro() {
  if (ui.welcome) return `<main id="main" class="welcome" tabindex="-1"><div class="art">${hero()}</div><div class="txt"><p class="brand">marea</p><h1>Tu ciclo previsto. Tu alivio, ya en casa.</h1><p>Un calendario que aprende de ti y una caja con tu compresa térmica abdominal que llega antes de cada periodo.</p>${btn('begin', 'Empezar', 'light full')}${btn('sample', 'Explorar con datos de ejemplo', 'ghost full')}</div></main>`;
  const f = ui.intro ||= { name: '', last: toKey(today() - 14), cycle: 28, period: 5 };
  return `<main id="main" class="setup" tabindex="-1"><form id="setup"><button type="button" class="back" data-act="back">${icon('izq')}Volver</button><h1>Cuéntanos lo básico</h1><p>Con esto calculamos tu primera previsión. Podrás cambiarlo después.</p>
    <label class="field" for="i-name">¿Cómo te llamas? (opcional)<input id="i-name" data-intro="name" maxlength="40" autocomplete="given-name" value="${esc(f.name)}"></label>
    <label class="field" for="i-last">¿Qué día empezó tu último periodo?<input id="i-last" data-intro="last" type="date" required min="${toKey(today() - 90)}" max="${toKey(today())}" value="${esc(f.last)}"></label>
    <div class="field">¿Cada cuántos días suele venirte?${stepper('intro', 'cycle', f.cycle, 'días de ciclo', 18).replace('disabled>+', '>+')}</div>
    <div class="field">¿Cuántos días te dura?${stepper('intro', 'period', f.period, 'días de periodo', 1)}</div>
    <p class="fine">Si no lo sabes con exactitud, déjalo como está. Tus datos se guardan solo en este dispositivo.</p><button class="btn full">Ver mi calendario</button></form></main>`;
}

// ---------- Hojas ----------
const sheet = $('#sheet');
let sheetAct = null;
function open(html, onOk) { if (sheet.classList.contains('story') && !html.startsWith('<div class="segs')) { clearTimeout(tl); sheet.className = ''; } sheetAct = onOk; sheet.innerHTML = `<div class="sh">${html}</div>`; if (!sheet.open) sheet.showModal(); }
const shHead = t => `<header><h2 id="sheet-title">${t}</h2><button class="x" data-act="close" aria-label="Cerrar">${icon('cerrar')}</button></header>`;
const ask = (title, text, ok, fn, no = 'Volver') => open(`${shHead(title)}<p>${text}</p><div class="row end">${btn('close', no, 'line')}${btn('ok', ok)}</div>`, fn);

function daySheet() {
  const d = ui.draft, m = M(), i = m.info(d.day);
  const pick = (key, list) => `<div class="chips">${list.map((t, v) => `<button data-act="d-${key}" data-v="${v}" aria-pressed="${d[key] === v}">${t}</button>`).join('')}</div>`;
  if (d.day > m.now) return open(`${shHead(cap(long(d.day)))}<p>${i.phase === 'menstrual' ? 'Periodo previsto.' : i.phase ? `${PHASES[i.phase].name}${i.ovulation ? ', con ovulación estimada este día' : ''}.` : ''} Podrás registrar cómo estás cuando llegue.</p><p class="fine">Es una estimación y puede cambiar con tus próximos registros.</p>`);
  open(`${shHead(cap(long(d.day)))}<h3>Sangrado</h3>${pick('flow', FLOWS)}<h3>Dolor</h3>${pick('pain', PAINS)}<h3>Ánimo</h3><div class="faces">${MOODS.map((t, v) => `<button data-act="d-mood" data-v="${v}" aria-pressed="${d.mood === v}">${face(v)}<span>${t}</span></button>`).join('')}</div><h3>Síntomas</h3><div class="chips">${Object.entries(SYMPTOMS).map(([k, s]) => `<button data-act="d-sym" data-v="${k}" aria-pressed="${d.symptoms.includes(k)}">${s.name}</button>`).join('')}</div>
    <label class="field" for="note">Nota<textarea id="note" rows="2" maxlength="500">${esc(d.note)}</textarea></label><div class="row end">${S.logs[toKey(d.day)] ? btn('d-del', 'Borrar registro', 'text') : ''}${btn('d-save', 'Guardar')}</div>`);
}
function toast(t) { const e = $('#toast'); e.textContent = t; e.className = `on${route()[0] === 'ola' ? ' up' : ''}`; clearTimeout(toast.t); toast.t = setTimeout(() => { e.className = ''; }, 4200); }

// ---------- Render ----------
const NAV = [['hoy', 'Hoy'], ['calendario', 'Calendario'], ['ola', 'Ola'], ['consejos', 'Consejos'], ['tienda', 'Tienda'], ['caja', 'Mi caja']];
function route() {
  const h = location.hash.slice(1);
  if (h.startsWith('p-') && Object.hasOwn(byId, h.slice(2))) return ['producto', h.slice(2)];
  return [Object.hasOwn(V, h) && h !== 'producto' ? h : 'hoy'];
}
function render() {
  const [n, i] = route(), going = S.ready && view && view !== n + (i || '');
  if (going && document.startViewTransition && !still() && !document.hidden) document.startViewTransition(() => paint(true)); else paint(going);
}
function paint(fresh) {
  const a = document.activeElement, key = a?.id ? `#${a.id}` : a?.dataset?.act ? `[data-act="${a.dataset.act}"][data-v="${a.dataset.v ?? ''}"]` : null, inSheet = sheet.contains(a);
  if (!S.ready) { $('#app').innerHTML = intro(); mount('intro'); }
  else {
    const [name, id] = route(), m = M(), n = count(S.cart.box) + count(S.cart.once), tab = name === 'producto' || name === 'cesta' ? 'tienda' : name === 'test' ? 'caja' : name;
    $('#app').innerHTML = `<header class="bar"><a class="brand" href="#hoy" aria-label="Marea, inicio">marea</a><nav aria-label="Principal">${NAV.map(([k, t]) => `<a href="#${k}" class="n-${k}" ${k === tab ? 'aria-current="page"' : ''}>${k === 'ola' ? '<i class="blob"></i>' : icon(k)}<span>${t}</span></a>`).join('')}</nav><div class="acts"><a href="#cesta" aria-label="Cesta, ${n} ${n === 1 ? 'producto' : 'productos'}" ${name === 'cesta' ? 'aria-current="page"' : ''}>${icon('cesta')}${n ? `<b>${n}</b>` : ''}</a><a href="#perfil" aria-label="Perfil" ${name === 'perfil' ? 'aria-current="page"' : ''}>${icon('perfil')}</a></div></header>
      <main id="main" tabindex="-1" class="${fresh || !view ? 'enter' : ''}">${S.sample ? `<div class="sample"><span>Estás viendo datos de ejemplo.</span><button data-act="mine">Usar mis datos</button></div>` : ''}${V[name](m, id)}</main>`;
    const now = name + (id || '');
    mount(name, m);
    if (view && view !== now) { scrollTo(0, 0); if (!inSheet) $('#main').focus({ preventScroll: true }); view = now; return; }
    view = now;
  }
  if (key && !inSheet) document.querySelector(`#app ${key}`)?.focus({ preventScroll: true });
}

// ---------- Vida: 3D, rueda, celebraciones ----------
let day = null;
function mount(name, m) {
  document.querySelectorAll('[data-gl]').forEach(box => {
    const g = scene(box.dataset.gl);
    if (!g) { box.classList.add('flat'); if (box.dataset.alt) box.innerHTML = art(byId[box.dataset.alt]); return; }
    box.append(g.cv);
    if (box.dataset.gl === 'patch') g.set({ ...TONES.heat, e: ui.thermal ? 1 : 0 });
    else g.set({ ...TONES[m ? m.info(m.now).phase : 'menstrual'], e: name === 'ola' && ui.busyAI ? 1 : .15 });
    g.wake();
  });
  if (name === 'hoy') setDay(m.now, m);
  if (name === 'ola') { drawChat(); aiState(); }
}
function setDay(d, m = M()) {
  day = d; const i = m.info(d), t = d === m.now, [x, y] = spot(i.n - .5, i.length), P = PHASES[i.phase], left = m.next - d;
  $('#knob').setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); $('#knob text').textContent = i.n;
  $('#now').className = `now ${i.phase}`; scene('orb')?.set(TONES[i.phase]);
  const late = t && m.late, bleed = i.phase === 'menstrual';
  $('#o-top').textContent = late ? 'Retraso de' : bleed ? 'Tu periodo' : left > 0 ? (t ? 'Tu periodo llega en' : 'Faltarían') : 'Tu periodo';
  $('#o-big').textContent = late ? days(m.late) : bleed ? `Día ${i.n}` : left > 0 ? days(left) : 'Hoy';
  $('#o-sub').textContent = late ? `Lo esperábamos el ${short(m.last.start + m.cycle)}` : bleed ? (i.logged ? `Suele durar ${days(m.period)}` : 'Previsto') : `Previsto el ${short(m.next)}`;
  $('#o-date').textContent = `${t ? 'Hoy, ' : ''}${long(d)}`; $('#o-phase').textContent = P.name; $('#o-line').textContent = story(i);
  $('#scrub').value = i.n; $('#scrub').setAttribute('aria-valuetext', `Día ${i.n}, ${P.name}`); $('#o-mark').style.left = `${(i.n - 1) / (i.length - 1) * 100}%`; $('#o-today').hidden = t;
}
document.addEventListener('pointerdown', e => {
  const r = e.target.closest?.('#ring');
  if (r) {
    const m = M(), i = m.info(m.now), move = v => {
      const b = r.getBoundingClientRect(), a = Math.atan2(v.clientY - b.top - b.height / 2, v.clientX - b.left - b.width / 2) + Math.PI / 2;
      const n = Math.min(i.length - 1, Math.floor(((a / (2 * Math.PI) + 1) % 1) * i.length)), d = i.start + n;
      if (d !== day) { setDay(d, m); navigator.vibrate?.(4); }
    };
    r.setPointerCapture(e.pointerId); move(e); r.onpointermove = move; r.onpointerup = r.onpointercancel = () => { r.onpointermove = null; };
  }
  const c = e.target.closest?.('[data-gl=patch]'), g = c && scene('patch');
  if (g) {
    const [x, y] = [e.clientX, e.clientY], [px, py] = g.to.p; c.setPointerCapture(e.pointerId);
    c.onpointermove = v => g.set({ p: [Math.max(-1.1, Math.min(1.1, px + (v.clientX - x) / 130)), Math.max(-.9, Math.min(.7, py + (v.clientY - y) / 160))] });
    c.onpointerup = c.onpointercancel = () => { c.onpointermove = null; };
  }
});
// Las fichas se inclinan con el ratón.
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || still()) return;
  const p = e.target.closest?.('.prod'), q = p?.querySelector('.pic');
  if (tiltOn && tiltOn !== q) tiltOn.style.transform = '';
  tiltOn = q; if (!q) return;
  const b = q.getBoundingClientRect(); q.style.transform = `perspective(600px) rotateY(${((e.clientX - b.left) / b.width - .5) * 16}deg) rotateX(${(.5 - Math.min(1, (e.clientY - b.top) / b.height)) * 14}deg) scale(1.03)`;
});
let tiltOn = null;
function petals(x = innerWidth / 2, y = innerHeight / 3, n = 26) {
  if (still()) return;
  const host = document.createElement('div'); host.className = 'petals'; (sheet.open ? sheet : document.body).append(host);
  const col = ['#ff8f6b', '#ffd3da', '#d9284f', '#ffc46b', '#ffffff'];
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i'), a = Math.random() * 6.28, r = 70 + Math.random() * 190; p.style.cssText = `left:${x}px;top:${y}px;background:${col[i % 5]}`; host.append(p);
    p.animate([{ transform: 'translate(0,0) scale(.2)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r - 60}px) rotate(${r * 2}deg) scale(1)`, opacity: 1, offset: .5 }, { transform: `translate(${Math.cos(a) * r * 1.2}px,${Math.sin(a) * r + 160}px) rotate(${r * 4}deg) scale(.7)`, opacity: 0 }], { duration: 1100 + Math.random() * 700, easing: 'cubic-bezier(.15,.7,.4,1)', fill: 'forwards' });
  }
  setTimeout(() => host.remove(), 1900);
}

// ---------- Historias ----------
let tl = null;
function showTale(i) {
  clearTimeout(tl); const m = M(); ui.tale = i; ui.held = ui.held || still();
  const [k] = STORIES[i], [t, x, go] = tale(k, m);
  sheet.className = `story ${k} ${m.info(m.now).phase}`;
  open(`<div class="segs">${STORIES.map((_, j) => `<i class="${j < i ? 'done' : j === i ? 'cur' : ''}"></i>`).join('')}</div><div class="tools"><button class="x" data-act="hold" aria-label="${ui.held ? 'Reanudar' : 'Pausar'}">${icon(ui.held ? 'play' : 'pausa')}</button><button class="x" data-act="close" aria-label="Cerrar">${icon('cerrar')}</button></div>
    <div class="scene">${SCENES[k]()}</div><div class="cap"><h2 id="sheet-title">${t}</h2><p>${x}</p>${go ? `<button class="btn light" data-act="leave" data-v="${go[0]}">${go[1]}</button>` : ''}</div>
    <div class="stepper"><button data-act="tale" data-v="-1" ${i ? '' : 'disabled'}>${icon('izq')}Anterior</button><button data-act="tale" data-v="1">${i < STORIES.length - 1 ? 'Siguiente' : 'Terminar'}${icon('der')}</button></div>`);
  sheet.classList.toggle('held', ui.held);
  if (!ui.held) tl = setTimeout(() => A.tale(1), 9000);
}

// ---------- Ola ----------
let sampler = null, dict = null, serverAI = false, ctl = null;
const hasAI = () => Boolean(sampler || serverAI);
function aiState() {
  const e = $('#ai-state'); if (e) e.textContent = ui.busyAI ? 'Pensando en lo que me cuentas' : hasAI() ? 'Conozco tu ciclo. Pregúntame o cuéntame cómo estás.' : 'Respondo con guías guardadas en tu dispositivo.';
  const b = $('#mic'); if (b) b.hidden = !dict;
}
function drawChat(quiet = false) {
  const box = $('#log'); if (!box) return;
  box.classList.toggle('quiet', quiet); box.setAttribute('aria-busy', ui.busyAI === true);
  box.innerHTML = ui.chat.map((c, i) => c.role === 'user' ? `<div class="me">${esc(c.content)}</div>` : `<div class="ola">${c.urgent ? `<div class="sos"><b>Esto necesita atención ahora</b>Llama al número de emergencias de tu país o ve a urgencias. Si puedes, avisa a alguien cercano.</div>` : ''}${c.text ? `<p>${esc(c.text).replace(/\n+/g, '</p><p>')}</p>` : c.wait ? '<span class="dots" aria-label="Escribiendo"><i></i><i></i><i></i></span>' : ''}${c.log && !c.wait ? `<div class="prop"><b>Para tu registro de hoy</b><div class="tags">${logTags(c.log).map(t => `<span>${t}</span>`).join('')}</div>${c.saved ? `<span class="okd">${icon('ok')}Guardado</span>` : btn('ola-log', 'Guardar', '', i)}</div>` : ''}${c.products?.length && !c.wait ? `<div class="grid two">${c.products.map(card).join('')}</div>` : ''}${c.go && !c.wait ? `<a class="more" href="#${c.go}">${{ calendario: 'Abrir mi calendario', consejos: 'Ver consejos', tienda: 'Ir a la tienda', caja: 'Ir a mi caja', test: 'Hacer el test' }[c.go]}${icon('der')}</a>` : ''}</div>`).join('');
  const last = box.lastElementChild; if (last) last.scrollIntoView({ block: 'end', behavior: quiet || still() ? 'auto' : 'smooth' });
  $('#send').innerHTML = icon(ui.busyAI ? 'parar' : 'enviar'); $('#send').setAttribute('aria-label', ui.busyAI ? 'Detener' : 'Enviar');
}
const logTags = l => [l.flow !== undefined && `Sangrado: ${FLOWS[l.flow].toLowerCase()}`, l.pain !== undefined && (l.pain ? `Dolor ${PAINS[l.pain].toLowerCase()}` : PAINS[0]), l.mood !== undefined && MOODS[l.mood], ...(l.symptoms || []).map(k => SYMPTOMS[k].name)].filter(Boolean);
async function* viaServer(body, signal) {
  const res = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal });
  if (!res.ok) throw new Error((await res.json()).error);
  const rd = res.body.pipeThrough(new TextDecoderStream()).getReader(); let buf = '', all = '', done = false;
  for (;;) {
    const { value, done: end } = await rd.read(); if (end) break;
    const lines = (buf + value).split('\n'); buf = lines.pop();
    for (const l of lines) if (l) { const o = JSON.parse(l); if (o.error) throw new Error(o.error); if (o.done) done = true; if (o.text) { all += o.text; yield all; } }
  }
  if (!done) throw new Error('La respuesta se ha cortado. Inténtalo de nuevo.');
}
const AI_ERR = { rate_limited: 'Has llegado al límite de uso por ahora. Prueba más tarde.', session_expired: 'Vuelve a iniciar sesión para usar la IA.', refused: 'No puedo ayudarte con eso. Prueba a preguntarlo de otra forma.' };
async function say(text) {
  text = text.trim(); if (!text || ui.busyAI) return;
  const m = M(), hot = urgent(text);
  if (hasAI() && !S.ai) { ui.pending = text; return ask('Antes de hablar con Ola', 'Para responderte, se envían a Claude, la IA de Anthropic, tu mensaje y un resumen de tu ciclo: fechas, fase, síntomas y tu caja. Nunca tu nombre ni tus notas.', 'De acuerdo', () => { S.ai = 'yes'; save(S); say(ui.pending); }, 'Ahora no'); }
  ui.say = ''; const box = $('#say'); if (box) { box.value = ''; box.style.height = ''; }
  const me = { role: 'user', content: text }, a = { role: 'assistant', text: '', wait: true, urgent: hot };
  const past = ui.chat.filter(c => c.role === 'user' || c.raw); ui.chat.push(me, a); ui.busyAI = true; scene('orb')?.set({ e: 1 }); aiState(); drawChat();
  if (hasAI()) {
    ctl = new AbortController(); const mine = ctl; let msgs = [];
    // Turnos alternos: se descartan los que quedaron sin respuesta.
    for (const c of [...past, me]) { const r = { role: c.role, content: c.role === 'user' ? c.content : c.raw.slice(0, 3000) }; if (msgs.at(-1)?.role === r.role) msgs.pop(); msgs.push(r); }
    msgs = msgs.slice(-21); if (msgs[0].role !== 'user') msgs.shift();
    const show = raw => { a.raw = raw; a.text = parse(raw).text; drawChat(true); };
    try {
      if (sampler) { const r = await sampler([{ role: 'user', content: `${SYSTEM}\n\n<resumen>\n${context(m, S)}\n</resumen>` }, ...msgs], { cache: false, signal: ctl.signal, onText: ({ text: t }) => show(t) }); a.raw = r.text; }
      else for await (const all of viaServer({ context: context(m, S), messages: msgs }, ctl.signal)) show(all);
      Object.assign(a, parse(a.raw || '')); if (!a.text) a.text = a.log ? '¿Lo guardo en tu registro de hoy?' : 'No he sabido qué responder. ¿Me lo cuentas de otra forma?';
    } catch (e) {
      a.raw = null; a.log = a.products = a.go = undefined;
      if (mine.signal.aborted) a.text = a.text || 'Detenido.';
      else if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'].includes(e.code)) { sampler = null; Object.assign(a, hot ? { text: '' } : local(text, m)); }
      else a.text = AI_ERR[e.code] || (e.code || !e.message ? 'La IA no ha podido responder. Inténtalo de nuevo.' : e.message);
    }
  } else { await new Promise(r => setTimeout(r, still() ? 0 : 700)); Object.assign(a, hot ? { text: '' } : local(text, m)); }
  a.wait = false; ui.busyAI = false; ctl = null; scene('orb')?.set({ e: .15 }); aiState(); drawChat(true);
}
async function wireAI() {
  if (!self.claude?.use) return;
  claude.use('dictation').then(d => {
    dict = d; if (!d) return aiState();
    d.onFinal(({ text }) => { const b = $('#say'); if (b) { b.value = `${b.value} ${text}`.trim(); ui.say = b.value; } });
    d.onState(({ state }) => { const b = $('#mic'); if (b) { b.classList.toggle('on', state === 'listening'); b.setAttribute('aria-label', state === 'listening' ? 'Dejar de dictar' : 'Dictar'); } ui.mic = state === 'listening'; });
    aiState();
  }).catch(() => {});
  sampler = await claude.use('sample').catch(() => null); aiState();
}

// ---------- Acciones ----------
const step = () => { paint(true); scrollTo(0, 0); };
const bump = (o, id, d) => { const q = Math.min(10, Math.max(0, (o[id] || 0) + d)); if (q) o[id] = q; else delete o[id]; };
const split = v => { const [id, d] = v.split(':'); return [id, Number(d)]; };
const range = { cycle: [18, 60], period: [1, 12] };
const A = {
  close: () => sheet.close(),
  ok: async () => { const f = sheetAct; sheet.close(); await f?.(); },
  today: () => setDay(today()),
  thermal: () => { ui.thermal = !ui.thermal; scene('patch')?.set({ e: ui.thermal ? 1 : 0 }); document.querySelectorAll('.therm').forEach(b => b.setAttribute('aria-pressed', ui.thermal)); },
  mood: (v, b) => { const k = toKey(today()), on = S.logs[k]?.mood === +v; S.logs[k] = { flow: 0, pain: 0, symptoms: [], note: '', ...S.logs[k], mood: on ? null : +v }; const l = S.logs[k]; if (!l.flow && !l.pain && l.mood === null && !l.symptoms.length && !l.note) delete S.logs[k]; const q = b.getBoundingClientRect(); commit(); if (!on) { petals(q.left + q.width / 2, q.top + 20, 14); navigator.vibrate?.(12); toast(`Anotado: ${MOODS[v].toLowerCase()}.`); } },
  story: v => { ui.held = false; showTale(+v); }, tale: v => { const n = ui.tale + Number(v); if (n >= STORIES.length) { sheet.close(); return; } if (n >= 0) showTale(n); },
  hold: () => { ui.held = !ui.held; showTale(ui.tale); sheet.querySelector('[data-act=hold]').focus(); }, leave: v => { sheet.close(); location.hash = v; },
  idea: v => say(v), mic: () => { if (ui.mic) dict.stop(); else dict.start().catch(e => { if (e?.code === 'not_granted') { dict = null; aiState(); } }); },
  'ola-log': (i, b) => { const c = ui.chat[i], k = toKey(today()), old = S.logs[k] || { flow: 0, pain: 0, mood: null, symptoms: [], note: '' }; S.logs[k] = { ...old, ...c.log, symptoms: [...new Set([...old.symptoms, ...(c.log.symptoms || [])])] }; c.saved = true; const q = b.getBoundingClientRect(); save(S); drawChat(); petals(q.left + 40, q.top, 16); toast('Guardado en tu registro de hoy.'); },
  quiz: v => { const [k, x] = v.split(':'); ui.quiz.a[k] = x; ui.quiz.i++; navigator.vibrate?.(8); step(); if (ui.quiz.i === QUIZ.length) setTimeout(() => petals(innerWidth / 2, innerHeight / 2.4, 34), still() ? 0 : 650); },
  'quiz-back': () => { if (ui.quiz.i) { ui.quiz.i--; step(); } else location.hash = 'caja'; }, 'quiz-again': () => { ui.quiz = null; step(); },
  'quiz-take': async () => { const { box } = recommend(ui.quiz.a); if (S.sub) { if (S.sub.status !== 'active') { toast('Reactiva tu suscripción para cambiar la caja.'); location.hash = 'caja'; return; } if (await changeSub('box', { box, cadence: S.sub.cadence }, 'Tu próxima caja llevará esto.')) location.hash = 'caja'; } else { S.cart.box = box; save(S); location.hash = 'cesta'; } ui.quiz = null; },
  begin: () => { ui.welcome = false; render(); scrollTo(0, 0); }, back: () => { ui.welcome = true; render(); },
  sample: () => { S = sample(); view = ''; commit(); scrollTo(0, 0); },
  mine: () => { S = wipe(); ui.welcome = false; ui.intro = null; render(); scrollTo(0, 0); },
  intro: v => { const [k, d] = split(v), [a, b] = range[k]; ui.intro[k] = Math.min(b, Math.max(a, ui.intro[k] + d)); render(); },
  len: v => { const [k, d] = split(v), [a, b] = range[k]; S.settings[k] = Math.min(b, Math.max(a, S.settings[k] + d)); commit(); },
  month: v => { ui.month = v === '0' ? 0 : ui.month + Number(v); render(); },
  day: v => { const l = S.logs[toKey(Number(v))]; ui.draft = { day: Number(v), flow: 0, pain: 0, mood: null, note: '', ...structuredClone(l || {}), symptoms: [...(l?.symptoms || [])] }; daySheet(); },
  started: () => { const k = toKey(today()); S.logs[k] = { pain: 0, mood: null, symptoms: [], note: '', ...S.logs[k], flow: 3 }; commit(); toast('Anotado. Hemos actualizado tus previsiones.'); },
  'd-flow': v => dset('flow', +v), 'd-pain': v => dset('pain', +v), 'd-mood': v => dset('mood', ui.draft.mood === +v ? null : +v),
  'd-sym': v => { const s = ui.draft.symptoms; dset('symptoms', s.includes(v) ? s.filter(x => x !== v) : [...s, v]); },
  'd-save': () => { const { day, ...l } = ui.draft; l.note = l.note.trim(); if (l.flow || l.pain || l.mood !== null || l.symptoms.length || l.note) S.logs[toKey(day)] = l; else delete S.logs[toKey(day)]; sheet.close(); commit(); toast('Registro guardado.'); },
  'd-del': () => { const k = toKey(ui.draft.day); delete S.logs[k]; sheet.close(); commit(); toast('Registro borrado.'); },
  tip: v => { ui.tip = v; render(); }, symptom: v => { ui.symptom = v; render(); },
  cat: v => { ui.cat = v; render(); }, clear: () => { ui.cat = 'todo'; ui.q = ''; render(); },
  mode: v => { const [id, x] = v.split(':'); ui.mode[id] = x; render(); },
  qty: v => { const [id, d] = split(v); (ui.qty ||= {})[id] = Math.min(10, Math.max(1, (ui.qty[id] || 1) + d)); render(); },
  add: async id => {
    const p = byId[id], q = ui.qty?.[id] || 1, box = p.sub && ui.mode[id] !== 'once', u = S.sub?.status !== 'cancelling' && S.sub;
    if (box && u) { const b = { ...u.box }; bump(b, id, q); if (await changeSub('box', { box: b, cadence: u.cadence }, 'Añadido a tu próxima caja.')) location.hash = 'caja'; return; }
    if (box && S.sub) { toast('Recupera tu suscripción para añadir productos a la caja.'); location.hash = 'caja'; return; }
    bump(box ? S.cart.box : S.cart.once, id, q); commit(); location.hash = 'cesta';
  },
  plan: id => { S.cart.box = { ...PLANS.find(p => p.id === id).box }; commit(); },
  box: v => { const [id, d] = split(v); if (ui.box) { bump(ui.box.box, id, d); render(); } else { bump(S.cart.box, id, d); commit(); } },
  once: v => { const [id, d] = split(v); bump(S.cart.once, id, d); commit(); },
  cadence: v => { if (ui.box) { ui.box.cadence = +v; render(); } else { S.settings.cadence = +v; commit(); } },
  sync: () => { S.settings.sync = !S.settings.sync; commit(); },
  edit: () => { ui.box = { box: { ...S.sub.box }, cadence: S.sub.cadence }; render(); scrollTo(0, 0); },
  'edit-cancel': () => { ui.box = null; render(); },
  'edit-save': async () => { const e = ui.box; if (await changeSub('box', e, 'Tu caja está actualizada.')) { ui.box = null; render(); scrollTo(0, 0); } },
  date: () => { const u = S.sub, n = today(); open(`${shHead('Cambiar la fecha de renovación')}<p>Ese día se cobra y se prepara tu caja.</p><label class="field" for="newdate">Nueva fecha<input id="newdate" type="date" min="${toKey(n + 2)}" max="${toKey(n + 180)}" value="${toKey(u.next)}"></label><div class="row end">${btn('date-ok', 'Guardar fecha')}</div>`); },
  'date-ok': async () => { const i = $('#newdate'); if (!i.value || !i.reportValidity()) return; const d = toDay(i.value); sheet.close(); await changeSub('date', { next: d }, `Tu caja saldrá el ${short(d)}.`); },
  realign: v => changeSub('date', { next: Number(v) }, `Tu caja saldrá el ${short(Number(v))}.`),
  pause: () => ask('¿Poner tu caja en pausa?', 'No se cobrará ni se enviará nada hasta que la reactives.', 'Poner en pausa', () => changeSub('pause', {}, 'Tu caja está en pausa.')),
  resume: () => changeSub('resume', {}, 'Tu caja vuelve a estar activa.'),
  keep: () => changeSub('keep', {}, 'Tu suscripción sigue activa.'),
  cancel: () => ask('¿Cancelar tu suscripción?', 'No habrá más cobros ni envíos. Tu calendario y tus registros se quedan igual.', 'Cancelar suscripción', () => changeSub('cancel', {}, 'Suscripción cancelada.'), 'Mantenerla'),
  portal: async () => { try { location.href = (await api('portal', {})).url; } catch (e) { toast(e.message); } },
  pay: async () => {
    const { box, once } = S.cart, cadence = S.settings.cadence;
    if (live) {
      ui.busy = true; render();
      try { location.href = (await api('checkout', { box, once, cadence })).url; }
      catch (e) { toast(e.message || 'No hay conexión. Inténtalo de nuevo.'); ui.busy = false; render(); }
      return;
    }
    const next = firstRenewal(M()); finish(totals(S.cart).total, true);
    if (count(box)) S.sub = { box, cadence, next, status: 'active' };
    commit(); location.hash = count(box) ? 'caja' : 'perfil';
    open(`<div class="center party">${giftbox(Object.keys(S.orders[0].items))}<h2 id="sheet-title">${count(box) ? 'Tu caja está en marcha' : 'Pedido confirmado'}</h2><p>${count(box) ? `La siguiente sale el ${short(next)}.` : 'Gracias por tu compra.'}</p><p class="fine">Pedido de demostración. No se ha cobrado nada.</p>${btn('close', 'Perfecto')}</div>`);
    setTimeout(() => petals(innerWidth / 2, innerHeight / 2, 40), still() ? 0 : 700);
  },
  backup: async () => {
    const text = JSON.stringify({ settings: S.settings, logs: S.logs });
    open(`${shHead('Copia de seguridad')}<p>Copia este texto y guárdalo en un sitio privado. Incluye tu calendario, síntomas y notas.</p><textarea id="backup" rows="5" readonly>${esc(text)}</textarea><div class="row end">${btn('copy', 'Copiar')}</div>`);
  },
  copy: async () => { const t = $('#backup'); try { await navigator.clipboard.writeText(t.value); toast('Copiado.'); } catch { t.select(); toast('Selecciona el texto y cópialo.'); } },
  restore: () => open(`${shHead('Recuperar una copia')}<p>Pega el texto de tu copia. Sustituirá el calendario de este dispositivo.</p><textarea id="paste" rows="5" aria-label="Texto de la copia"></textarea><div class="row end">${btn('restore-ok', 'Recuperar')}</div>`),
  'restore-ok': () => { let r; try { r = sanitize(JSON.parse($('#paste').value)); } catch {} if (!r || !Object.keys(r.logs).length) return toast('Ese texto no es una copia válida. Pégalo completo.'); S.logs = r.logs; S.settings = r.settings; S.sample = false; sheet.close(); commit(); toast('Calendario recuperado.'); },
  wipe: () => ask('¿Borrar todos tus datos?', `Se eliminan de este dispositivo tu calendario, tus notas y tu cesta, y no se pueden recuperar.${live && S.sub ? ' Tu suscripción seguirá activa y se seguirá cobrando: cancélala antes si no la quieres.' : ''}`, 'Borrar todo', () => { S = wipe(); ui.welcome = true; ui.intro = null; view = ''; history.replaceState(null, '', location.pathname); render(); scrollTo(0, 0); }),
};
A.skip = () => ask('¿Saltar este envío?', `La siguiente renovación será el ${short(addMonths(S.sub.next, S.sub.cadence))}. Hoy no se cobra nada.`, 'Saltar envío', () => changeSub('skip', {}, 'Envío saltado.'));
function dset(k, v) { const n = $('#note'); if (n) ui.draft.note = n.value; ui.draft[k] = v; const y = sheet.firstElementChild.scrollTop, f = document.activeElement?.dataset; daySheet(); sheet.firstElementChild.scrollTop = y; if (f?.act) sheet.querySelector(`[data-act="${f.act}"][data-v="${f.v}"]`)?.focus({ preventScroll: true }); }
function finish(total, demo) {
  const items = { ...S.cart.once }; for (const [id, q] of Object.entries(S.cart.box)) items[id] = (items[id] || 0) + q;
  S.orders.unshift({ day: today(), total, items, demo }); S.cart = { box: {}, once: {} };
}

document.addEventListener('click', e => {
  if (e.target === sheet) return sheet.close();
  const s = e.target.closest('.skip'); if (s) { e.preventDefault(); return $('#main').focus(); }
  const b = e.target.closest('[data-act]'); if (!b || b.type === 'radio') return;
  A[b.dataset.act]?.(b.dataset.v, b);
});
sheet.addEventListener('close', () => { clearTimeout(tl); sheet.className = ''; });
document.addEventListener('change', e => {
  const t = e.target;
  if (t.type === 'radio' && t.dataset.act) A[t.dataset.act](t.dataset.v);
  if (t.dataset.set) { S.settings[t.dataset.set] = t.value.trim(); save(S); toast('Guardado.'); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') { ui.q = t.value; $('#results').innerHTML = results(); }
  if (t.id === 'scrub') { const m = M(); setDay(m.info(m.now).start + Number(t.value) - 1, m); }
  if (t.id === 'say') { ui.say = t.value; t.style.height = ''; t.style.height = `${Math.min(140, t.scrollHeight)}px`; }
  if (t.id === 'note') ui.draft.note = t.value;
  if (t.dataset.intro) ui.intro[t.dataset.intro] = t.value;
});
document.addEventListener('submit', e => {
  e.preventDefault(); if (e.target.id === 'ask') { if (ui.busyAI) ctl?.abort(); else say($('#say').value); return; }
  if (e.target.id !== 'setup') return;
  const f = ui.intro, start = toDay(f.last);
  S.ready = true; S.settings = { ...S.settings, name: f.name.trim(), cycle: f.cycle, period: f.period };
  for (let d = start; d < start + f.period && d <= today(); d++) S.logs[toKey(d)] = { flow: 3, pain: 0, mood: null, symptoms: [], note: '' };
  view = ''; commit(); scrollTo(0, 0);
});
document.addEventListener('keydown', e => {
  if (e.target.id === 'say' && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!ui.busyAI) say(e.target.value); }
  if (sheet.classList.contains('story') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) A.tale(e.key === 'ArrowRight' ? 1 : -1);
});
addEventListener('hashchange', () => { if (location.hash === '#main') return; ui.box = null; render(); });
// Al volver a la app otro día, las previsiones se recalculan.
let seen = today();
document.addEventListener('visibilitychange', () => { if (!document.hidden && today() !== seen && !sheet.open) { seen = today(); render(); } });

// ---------- Arranque ----------
async function boot() {
  try { const c = await api('config'); live = c.live === true; serverAI = c.ai === true; aiState(); } catch {}
  const order = new URLSearchParams(location.search).get('pedido');
  if (!live) {
    while (S.sub?.status === 'active' && S.sub.next < today()) S.sub.next = addMonths(S.sub.next, S.sub.cadence);
    if (S.sub) save(S);
  } else {
    if (order) try {
      const r = await api(`session?id=${encodeURIComponent(order)}`);
      S.token = r.token; const next = firstRenewal(M()), fresh = count(S.cart.box) + count(S.cart.once) > 0;
      if (fresh) finish(r.total, false);
      save(S); history.replaceState(null, '', r.subscription ? '/#caja' : '/#perfil');
      if (r.subscription && fresh && S.settings.sync) await changeSub('date', { next });
      toast('Pedido confirmado. Gracias.');
    } catch (e) { toast(e.message); }
    try { S.sub = S.token ? fromServer((await api('subscription')).subscription) : null; }
    catch (e) { if (e.status === 401) S.token = S.sub = null; }
    save(S);
  }
  render();
}
const start = d => { if (d?.ui) ui = { ...ui, ...d.ui, busy: false, busyAI: false, mic: false, chat: (d.ui.chat || []).filter(c => !c.wait) }; render(); if (ui.draft && d?.open) daySheet(); boot(); wireAI(); };
self.claude?.hot?.snapshot?.(() => ({ ui, open: sheet.open && Boolean($('#note')) }));
if (self.claude?.hot?.ready) self.claude.hot.ready(start); else start(self.claude?.hot?.data);
if ('serviceWorker' in navigator && !self.claude) navigator.serviceWorker.register('sw.js').catch(() => {});
