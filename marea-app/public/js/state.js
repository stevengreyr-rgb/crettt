// Estado de la app. Todo vive en este dispositivo.
import { today, toKey, toDay } from './cycle.js';
import { byId } from './catalog.js';
const KEY = 'marea.v1';
const blank = () => ({ ready: false, sample: false, settings: { name: '', cycle: 28, period: 5, sync: true, cadence: 1 }, logs: {}, cart: { box: {}, once: {} }, sub: null, orders: [], token: null, ai: null });

// Datos ajenos o antiguos: se queda solo lo que tiene la forma esperada.
export function sanitize(raw) {
  const s = blank();
  if (!raw || typeof raw !== 'object') return s;
  const num = (v, a, b, d) => Number.isInteger(v) && v >= a && v <= b ? v : d;
  s.ready = raw.ready === true; s.sample = raw.sample === true;
  s.token = typeof raw.token === 'string' ? raw.token : null;
  s.ai = raw.ai === 'yes' ? 'yes' : null;
  const o = raw.settings || {};
  s.settings = { name: String(o.name || '').slice(0, 40), cycle: num(o.cycle, 18, 60, 28), period: num(o.period, 1, 12, 5), sync: o.sync !== false, cadence: num(o.cadence, 1, 3, 1) };
  for (const [k, l] of Object.entries(raw.logs || {})) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !l || toKey(toDay(k)) !== k) continue;
    s.logs[k] = { flow: num(l.flow, 0, 4, 0), pain: num(l.pain, 0, 3, 0), mood: num(l.mood, 0, 5, null), symptoms: Array.isArray(l.symptoms) ? l.symptoms.filter(x => /^[a-z]+$/.test(x)) : [], note: String(l.note || '').slice(0, 500) };
  }
  const items = (b, subOnly) => Object.fromEntries(Object.entries(b || {}).filter(([id, q]) => Object.hasOwn(byId, id) && (!subOnly || byId[id].sub) && Number.isInteger(q) && q > 0 && q <= 10));
  s.cart = { box: items(raw.cart?.box, true), once: items(raw.cart?.once) };
  if (raw.sub && Number.isInteger(raw.sub.next)) s.sub = { box: items(raw.sub.box, true), cadence: num(raw.sub.cadence, 1, 3, 1), next: raw.sub.next, status: ['active', 'paused', 'cancelling', 'past_due', 'unpaid'].includes(raw.sub.status) ? raw.sub.status : 'active' };
  if (Array.isArray(raw.orders)) s.orders = raw.orders.filter(x => x && Number.isInteger(x.day) && Number.isInteger(x.total)).map(x => ({ day: x.day, total: x.total, items: items(x.items), demo: x.demo === true }));
  return s;
}
export function load() { try { return sanitize(JSON.parse(localStorage.getItem(KEY))); } catch { return blank(); } }
export function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; } }
export function wipe() { try { localStorage.removeItem(KEY); } catch {} return blank(); }

// Ciclos de ejemplo, relativos a hoy, para explorar la app.
export function sample() {
  const s = blank(), now = today();
  s.ready = s.sample = true;
  s.settings.name = 'Lucía';
  let start = now - 22;
  [0, 28, 29, 27, 28, 30, 28].forEach((gap, i) => {
    start -= gap;
    [3, 4, 3, 2, 2].slice(0, i % 3 === 2 ? 4 : 5).forEach((flow, d) => {
      s.logs[toKey(start + d)] = { flow, pain: [2, 2, 1, 0, 0][d], mood: d < 2 ? 2 : 0, symptoms: d < 2 ? ['colicos', 'cansancio'] : [], note: '' };
    });
  });
  s.logs[toKey(now - 1)] = { flow: 0, pain: 0, mood: 2, symptoms: ['hinchazon', 'antojos'], note: 'Dormí poco. Esta noche, infusión y a la cama.' };
  return s;
}
