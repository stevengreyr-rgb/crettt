import { PRODUCTS, CATEGORIES, PLANS, CADENCES, CURRENCY, FREE_SHIPPING, SHIPPING, SUB_DISCOUNT, byId, subPrice, boxTotal, listTotal, totals } from './catalog.js';
import { today, toKey, toDay, model, syncDate, addMonths, LEAD } from './cycle.js';
import { PHASES, FLOWS, PAINS, MOODS, SYMPTOMS, SEEK, FAQ } from './content.js';
import { art, hero, icon } from './art.js';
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
let ui = { month: 0, cat: 'todo', q: '', mode: {}, tip: null, draft: null, intro: null, welcome: true, box: null };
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

// Rueda del ciclo en curso
function wheel(m) {
  const now = m.info(m.now), len = Math.max(now.length, 1), R = 138, c = 170;
  const pt = (d, r) => { const a = (d / len) * 2 * Math.PI - Math.PI / 2; return [c + r * Math.cos(a), c + r * Math.sin(a)]; };
  let out = '';
  const gap = Math.min(.12, len / 300);
  for (let i = 0; i < len; i++) {
    const f = m.info(now.start + i), [x1, y1] = pt(i + gap, R), [x2, y2] = pt(i + 1 - gap, R);
    out += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" class="w ${f.phase}${i >= now.n ? ' ahead' : ''}"/>`;
  }
  const [x, y] = pt(now.n - .5, R);
  const big = m.late ? days(m.late) : now.phase === 'menstrual' ? `Día ${now.n}` : m.next === m.now ? 'Hoy' : days(m.next - m.now);
  const top = m.late ? 'Retraso de' : now.phase === 'menstrual' ? 'Tu periodo' : m.next === m.now ? 'Tu periodo' : 'Tu periodo llega en';
  const sub = m.late ? `Lo esperábamos el ${short(m.last.start + m.cycle)}` : now.phase === 'menstrual' ? (now.logged ? `Suele durar ${days(m.period)}` : 'Previsto, sin registrar') : m.next === m.now ? 'Podría empezar en cualquier momento' : `Previsto el ${short(m.next)}`;
  return `<div class="wheel"><svg viewBox="0 0 340 340" role="img" aria-label="Día ${now.n} de un ciclo de ${len}. ${PHASES[now.phase].name}.">${out}<circle cx="${x}" cy="${y}" r="19" class="dot"/><text x="${x}" y="${y + 6}" text-anchor="middle" class="dotn">${now.n}</text></svg><div><span>${top}</span><strong>${big}</strong><small>${sub}</small></div></div>`;
}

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
  const f = m.info(m.now), P = PHASES[f.phase], log = S.logs[toKey(m.now)], u = S.sub;
  const mine = PRODUCTS.filter(p => p.phases.includes(f.phase)).slice(0, 4);
  const week = Array.from({ length: 7 }, (_, i) => m.now - 3 + i);
  return `<section class="top ${f.phase}"><div class="in">
    <div class="hello"><h1>${S.settings.name ? `Hola, ${esc(S.settings.name)}` : 'Hola'}</h1><p>${cap(long(m.now))}</p>
      <h2>${P.name}</h2><p class="lead">${P.intro}</p>
      <div class="row">${btn('day', log ? 'Editar el registro de hoy' : 'Registrar cómo estoy', 'light', m.now)}${f.logged ? '' : btn('started', 'Me ha venido hoy', 'ghost')}</div></div>
    ${wheel(m)}</div>
    <div class="in week">${week.map(d => { const i = m.info(d); return `<button data-act="day" data-v="${d}" class="${d === m.now ? 'now' : ''}" ${d > m.now ? 'disabled' : ''} aria-label="${long(d)}"><small>${fmt(d, { weekday: 'short' }).slice(0, 3)}</small><b class="${i.phase || ''}">${fmt(d, { day: 'numeric' })}</b></button>`; }).join('')}</div>
  </section>
  <div class="in body">${notices(m)}
    <section class="split">
      <div><h2>Para hoy</h2><ul class="tips">${P.tips.slice(0, 3).map(([k, t, x]) => `<li><small>${k}</small><b>${t}</b><p>${x}</p></li>`).join('')}</ul><a class="more" href="#consejos">Ver todas las recomendaciones${icon('der')}</a></div>
      <div class="boxcard">${u ? `<h2>${u.status === 'paused' ? 'Tu caja está en pausa' : u.status === 'cancelling' ? 'Suscripción cancelada' : `Tu caja sale el ${short(u.next)}`}</h2><p>${u.status === 'active' ? `${cap(cadenceName(u.cadence))} · ${money(boxTotal(u.box))}` : u.status === 'paused' ? 'Reactívala cuando quieras.' : `No habrá más cobros.`}</p><div class="pics">${Object.keys(u.box).slice(0, 4).map(id => pic(byId[id])).join('')}</div><a class="btn" href="#caja">Gestionar mi caja</a>` : `<h2>Que no te pille sin nada</h2><p>Tu compresa térmica y tus básicos, en casa antes de cada periodo.</p><div class="pics">${['parche', 'dia', 'noche'].map(id => pic(byId[id])).join('')}</div><a class="btn" href="#caja">Crear mi caja desde ${money(boxTotal(PLANS[0].box))}</a>`}</div>
    </section>
    <section><div class="hd"><h2>Te puede venir bien estos días</h2><a class="more" href="#tienda">Ir a la tienda${icon('der')}</a></div><div class="grid">${mine.map(p => card(p.id)).join('')}</div></section>
  </div>`;
};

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

V.tienda = () => `<div class="in body"><section class="shophero"><div><h1>Tu compresa térmica, siempre a mano</h1><p>${byId.parche.line} ${byId.parche.pack}.</p><div class="row"><a class="btn light" href="#p-parche">Ver por ${money(byId.parche.price)}</a><a class="btn ghost" href="#caja">Recibirla cada mes por ${money(subPrice(byId.parche))}</a></div></div>${art(byId.parche)}</section>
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
  return `<div class="in body"><a class="back" href="#tienda">${icon('izq')}Tienda</a><section class="detail"><div class="big ${p.tone}">${art(p)}</div>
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
  return `<div class="in body"><h1>Crea tu caja mensual</h1><p class="lead">Elige un punto de partida y ajústalo a tu gusto. ${SUB_DISCOUNT * 100} % menos que comprando suelto, con envío gratis.</p>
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
  <section class="priv"><h2>Tus datos son tuyos</h2><p>El calendario, los síntomas y las notas se guardan solo en este dispositivo. No tenemos copia: si borras los datos del navegador o cambias de teléfono, necesitarás tu copia de seguridad.</p><div class="row">${btn('backup', 'Hacer copia de seguridad')}${btn('restore', 'Recuperar una copia', 'line')}${btn('wipe', 'Borrar todo', 'text')}</div></section></div>`;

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
function open(html, onOk) { sheetAct = onOk; sheet.innerHTML = `<div class="sh">${html}</div>`; if (!sheet.open) sheet.showModal(); }
const shHead = t => `<header><h2 id="sheet-title">${t}</h2><button class="x" data-act="close" aria-label="Cerrar">${icon('cerrar')}</button></header>`;
const ask = (title, text, ok, fn, no = 'Volver') => open(`${shHead(title)}<p>${text}</p><div class="row end">${btn('close', no, 'line')}${btn('ok', ok)}</div>`, fn);

function daySheet() {
  const d = ui.draft, m = M(), i = m.info(d.day);
  const pick = (key, list) => `<div class="chips">${list.map((t, v) => `<button data-act="d-${key}" data-v="${v}" aria-pressed="${d[key] === v}">${t}</button>`).join('')}</div>`;
  if (d.day > m.now) return open(`${shHead(cap(long(d.day)))}<p>${i.phase === 'menstrual' ? 'Periodo previsto.' : i.phase ? `${PHASES[i.phase].name}${i.ovulation ? ', con ovulación estimada este día' : ''}.` : ''} Podrás registrar cómo estás cuando llegue.</p><p class="fine">Es una estimación y puede cambiar con tus próximos registros.</p>`);
  open(`${shHead(cap(long(d.day)))}<h3>Sangrado</h3>${pick('flow', FLOWS)}<h3>Dolor</h3>${pick('pain', PAINS)}<h3>Ánimo</h3>${pick('mood', MOODS)}<h3>Síntomas</h3><div class="chips">${Object.entries(SYMPTOMS).map(([k, s]) => `<button data-act="d-sym" data-v="${k}" aria-pressed="${d.symptoms.includes(k)}">${s.name}</button>`).join('')}</div>
    <label class="field" for="note">Nota<textarea id="note" rows="2" maxlength="500">${esc(d.note)}</textarea></label><div class="row end">${S.logs[toKey(d.day)] ? btn('d-del', 'Borrar registro', 'text') : ''}${btn('d-save', 'Guardar')}</div>`);
}
function toast(t) { const e = $('#toast'); e.textContent = t; e.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => { e.className = ''; }, 4200); }

// ---------- Render ----------
const NAV = [['hoy', 'Hoy'], ['calendario', 'Calendario'], ['consejos', 'Consejos'], ['tienda', 'Tienda'], ['caja', 'Mi caja']];
function route() {
  const h = location.hash.slice(1);
  if (h.startsWith('p-') && Object.hasOwn(byId, h.slice(2))) return ['producto', h.slice(2)];
  return [Object.hasOwn(V, h) && h !== 'producto' ? h : 'hoy'];
}
function render() {
  const a = document.activeElement, key = a?.id ? `#${a.id}` : a?.dataset?.act ? `[data-act="${a.dataset.act}"][data-v="${a.dataset.v ?? ''}"]` : null, inSheet = sheet.contains(a);
  if (!S.ready) { $('#app').innerHTML = intro(); }
  else {
    const [name, id] = route(), m = M(), n = count(S.cart.box) + count(S.cart.once), tab = name === 'producto' || name === 'cesta' ? 'tienda' : name;
    $('#app').innerHTML = `<header class="bar"><a class="brand" href="#hoy" aria-label="Marea, inicio">marea</a><nav aria-label="Principal">${NAV.map(([k, t]) => `<a href="#${k}" ${k === tab ? 'aria-current="page"' : ''}>${icon(k)}<span>${t}</span></a>`).join('')}</nav><div class="acts"><a href="#cesta" aria-label="Cesta, ${n} ${n === 1 ? 'producto' : 'productos'}" ${name === 'cesta' ? 'aria-current="page"' : ''}>${icon('cesta')}${n ? `<b>${n}</b>` : ''}</a><a href="#perfil" aria-label="Perfil" ${name === 'perfil' ? 'aria-current="page"' : ''}>${icon('perfil')}</a></div></header>
      <main id="main" tabindex="-1">${S.sample ? `<div class="sample"><span>Estás viendo datos de ejemplo.</span><button data-act="mine">Usar mis datos</button></div>` : ''}${V[name](m, id)}</main>`;
    const now = name + (id || '');
    if (view && view !== now) { scrollTo(0, 0); if (!inSheet) $('#main').focus({ preventScroll: true }); view = now; return; }
    view = now;
  }
  if (key && !inSheet) document.querySelector(`#app ${key}`)?.focus({ preventScroll: true });
}

// ---------- Acciones ----------
const bump = (o, id, d) => { const q = Math.min(10, Math.max(0, (o[id] || 0) + d)); if (q) o[id] = q; else delete o[id]; };
const split = v => { const [id, d] = v.split(':'); return [id, Number(d)]; };
const range = { cycle: [18, 60], period: [1, 12] };
const A = {
  close: () => sheet.close(),
  ok: async () => { const f = sheetAct; sheet.close(); await f?.(); },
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
    toast('Pedido de demostración confirmado. No se ha cobrado nada.');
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
  A[b.dataset.act]?.(b.dataset.v);
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.type === 'radio' && t.dataset.act) A[t.dataset.act](t.dataset.v);
  if (t.dataset.set) { S.settings[t.dataset.set] = t.value.trim(); save(S); toast('Guardado.'); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') { ui.q = t.value; $('#results').innerHTML = results(); }
  if (t.id === 'note') ui.draft.note = t.value;
  if (t.dataset.intro) ui.intro[t.dataset.intro] = t.value;
});
document.addEventListener('submit', e => {
  e.preventDefault(); if (e.target.id !== 'setup') return;
  const f = ui.intro, start = toDay(f.last);
  S.ready = true; S.settings = { ...S.settings, name: f.name.trim(), cycle: f.cycle, period: f.period };
  for (let d = start; d < start + f.period && d <= today(); d++) S.logs[toKey(d)] = { flow: 3, pain: 0, mood: null, symptoms: [], note: '' };
  view = ''; commit(); scrollTo(0, 0);
});
addEventListener('hashchange', () => { if (location.hash === '#main') return; ui.box = null; render(); });
// Al volver a la app otro día, las previsiones se recalculan.
let seen = today();
document.addEventListener('visibilitychange', () => { if (!document.hidden && today() !== seen && !sheet.open) { seen = today(); render(); } });

// ---------- Arranque ----------
async function boot() {
  try { live = (await api('config')).live === true; } catch {}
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
const start = d => { if (d?.ui) ui = { ...ui, ...d.ui, busy: false }; render(); if (ui.draft && d?.open) daySheet(); boot(); };
self.claude?.hot?.snapshot?.(() => ({ ui, open: sheet.open && Boolean($('#note')) }));
if (self.claude?.hot?.ready) self.claude.hot.ready(start); else start(self.claude?.hot?.data);
if ('serviceWorker' in navigator && !self.claude) navigator.serviceWorker.register('sw.js').catch(() => {});
