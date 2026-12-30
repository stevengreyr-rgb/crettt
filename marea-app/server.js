// Servidor de Marea: sirve la app, habla con Stripe y da voz a Ola con Claude.
// Stripe es la única fuente de verdad de clientas, suscripciones y cobros.
// El ciclo solo pasa por aquí, resumido y sin guardarse, cuando la usuaria consulta a la IA.
import http from 'node:http';
import crypto from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { byId, CURRENCY, CADENCES, subPrice, totals } from './public/js/catalog.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8' };
const DAY = 86400;

class Fail extends Error { constructor(status, message) { super(message); this.status = status; } }

export function createApp({ stripeKey = '', secret = '', publicUrl = 'http://localhost:3000', countries = ['US'], stripeBase = 'https://api.stripe.com', ai = null, aiDaily = 500 } = {}) {
  if (stripeKey && secret.length < 32) throw new Error('APP_SECRET debe tener al menos 32 caracteres cuando hay STRIPE_SECRET_KEY.');

  // ---------- Stripe ----------
  const form = (obj, prefix = '', out = new URLSearchParams()) => {
    for (const [k, v] of Object.entries(obj)) {
      if (v === undefined || v === null) continue;
      const key = prefix ? `${prefix}[${k}]` : k;
      if (typeof v === 'object') form(v, key, out); else out.append(key, String(v));
    }
    return out;
  };
  async function stripe(method, url, body, idempotency) {
    const qs = method === 'GET' && body ? '?' + form(body) : '';
    const res = await fetch(`${stripeBase}/v1/${url}${qs}`, {
      method,
      headers: {
        Authorization: `Bearer ${stripeKey}`, 'Stripe-Version': '2024-06-20',
        ...(method === 'POST' && { 'Content-Type': 'application/x-www-form-urlencoded' }),
        ...(idempotency && { 'Idempotency-Key': idempotency }),
      },
      body: method === 'POST' ? form(body || {}) : undefined,
      signal: AbortSignal.timeout(15000),
    });
    const data = await res.json();
    if (!res.ok) { const e = new Fail(502, 'No hemos podido hablar con la pasarela de pago. Inténtalo de nuevo.'); e.stripe = data.error; throw e; }
    return data;
  }
  const productId = id => `marea_${id}`;
  const known = new Set();
  async function ensureProducts(ids) {
    for (const id of ids) {
      if (known.has(id)) continue;
      try { await stripe('POST', 'products', { id: productId(id), name: byId[id].name, description: byId[id].pack }); }
      catch (e) { if (e.stripe?.code !== 'resource_already_exists') throw e; }
      known.add(id);
    }
  }

  // ---------- Validación ----------
  function cleanItems(raw, subOnly) {
    const out = {};
    for (const [id, q] of Object.entries(raw && typeof raw === 'object' ? raw : {})) {
      if (!Object.hasOwn(byId, id) || !Number.isInteger(q) || q < 1 || q > 10) throw new Fail(400, 'La cesta contiene un producto no válido.');
      if (subOnly && !byId[id].sub) throw new Fail(400, `${byId[id].name} no está disponible por suscripción.`);
      out[id] = q;
    }
    return out;
  }
  const cleanCadence = n => { if (!CADENCES.some(c => c.n === n)) throw new Fail(400, 'Frecuencia no válida.'); return n; };
  const recurring = n => ({ interval: 'month', interval_count: n });

  // ---------- Sesión de clienta: identificador firmado ----------
  const sign = v => crypto.createHmac('sha256', secret).update(v).digest('base64url');
  const token = customer => { const body = `${customer}.${Math.floor(Date.now() / 1000) + 400 * DAY}`; return `${body}.${sign(body)}`; };
  function customerOf(req) {
    const [id, exp, mac] = (req.headers.authorization || '').replace(/^Bearer /, '').split('.');
    const good = Buffer.from(sign(`${id}.${exp}`)), got = Buffer.from(mac || '');
    if (good.length !== got.length || !crypto.timingSafeEqual(good, got) || exp * 1000 < Date.now()) throw new Fail(401, 'Tu sesión ha caducado. Vuelve a entrar desde el correo de tu pedido.');
    return id;
  }

  // ---------- Suscripción ----------
  const view = s => ({
    status: s.pause_collection ? 'paused' : s.cancel_at_period_end ? 'cancelling' : s.status === 'trialing' ? 'active' : s.status,
    next: s.current_period_end,
    cadence: s.items.data[0].price.recurring.interval_count,
    box: Object.fromEntries(s.items.data.filter(i => i.price.product.startsWith('marea_')).map(i => [i.price.product.slice(6), i.quantity])),
  });
  async function currentSub(customer) {
    const list = await stripe('GET', 'subscriptions', { customer, status: 'all', limit: 10 });
    return list.data.find(s => ['active', 'trialing', 'past_due', 'unpaid'].includes(s.status)) || null;
  }

  async function checkout(body) {
    const box = cleanItems(body.box, true), once = cleanItems(body.once);
    const boxIds = Object.keys(box), onceIds = Object.keys(once);
    if (!boxIds.length && !onceIds.length) throw new Fail(400, 'La cesta está vacía.');
    const cadence = boxIds.length ? cleanCadence(body.cadence) : 1;
    await ensureProducts([...new Set([...boxIds, ...onceIds])]);
    const { shipping } = totals({ box, once });
    const line = (id, quantity, unit_amount, rec) => ({ quantity, price_data: { currency: CURRENCY, unit_amount, product: productId(id), ...(rec && { recurring: rec }) } });
    const items = [
      ...boxIds.map(id => line(id, box[id], subPrice(byId[id]), recurring(cadence))),
      ...onceIds.map(id => line(id, once[id], byId[id].price)),
      ...(shipping ? [{ quantity: 1, price_data: { currency: CURRENCY, unit_amount: shipping, product_data: { name: 'Envío' } } }] : []),
    ];
    const sub = boxIds.length > 0;
    const session = await stripe('POST', 'checkout/sessions', {
      mode: sub ? 'subscription' : 'payment', locale: 'es',
      line_items: { ...items },
      shipping_address_collection: { allowed_countries: { ...countries } },
      phone_number_collection: { enabled: true },
      ...(!sub && { customer_creation: 'always' }),
      success_url: `${publicUrl}/?pedido={CHECKOUT_SESSION_ID}`,
      cancel_url: `${publicUrl}/#cesta`,
    });
    return { url: session.url };
  }

  async function act(customer, body) {
    const s = await currentSub(customer);
    if (!s) throw new Fail(404, 'No encontramos una suscripción activa.');
    const update = data => stripe('POST', `subscriptions/${s.id}`, data);
    const moveTo = ts => update({ trial_end: ts, proration_behavior: 'none' });
    const count = s.items.data[0].price.recurring.interval_count;
    switch (body.action) {
      case 'pause': return update({ pause_collection: { behavior: 'void' } });
      case 'resume': return update({ pause_collection: '' });
      case 'cancel': return update({ cancel_at_period_end: true });
      case 'keep': return update({ cancel_at_period_end: false });
      case 'skip': { const d = new Date(s.current_period_end * 1000); const day = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + count); d.setUTCDate(Math.min(day, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate())); return moveTo(d / 1000); }
      case 'date': {
        const ts = body.next, now = Date.now() / 1000;
        if (!Number.isInteger(ts) || ts < now + DAY || ts > now + 200 * DAY) throw new Fail(400, 'Elige una fecha entre mañana y los próximos seis meses.');
        return moveTo(ts);
      }
      case 'box': {
        const box = cleanItems(body.box, true), cadence = cleanCadence(body.cadence);
        if (!Object.keys(box).length) throw new Fail(400, 'La caja necesita al menos un producto.');
        await ensureProducts(Object.keys(box));
        const items = [
          ...s.items.data.map(i => ({ id: i.id, deleted: true })),
          ...Object.entries(box).map(([id, quantity]) => ({ quantity, price_data: { currency: CURRENCY, unit_amount: subPrice(byId[id]), product: productId(id), recurring: recurring(cadence) } })),
        ];
        // trial_end conserva la fecha del próximo cobro aunque cambie la frecuencia.
        return update({ items: { ...items }, trial_end: s.current_period_end, proration_behavior: 'none' });
      }
      default: throw new Fail(400, 'Acción no válida.');
    }
  }

  // ---------- IA: límites para que nadie dispare el gasto ----------
  const uses = new Map(); let day = '', total = 0;
  function meter(ip) {
    const now = Date.now(), d = new Date().toISOString().slice(0, 10);
    if (d !== day) { day = d; total = 0; uses.clear(); }
    const list = (uses.get(ip) || []).filter(t => now - t < 60000);
    if (total >= aiDaily) throw new Fail(429, 'Ola ha llegado a su límite de hoy. Vuelve mañana.');
    if (list.length >= 12) throw new Fail(429, 'Vas muy rápido. Espera un minuto.');
    uses.set(ip, [...list, now]); total++;
  }
  async function chat(req, res) {
    if (!ai) throw new Fail(503, 'La IA no está activada.');
    const input = ai.validate(await readBody(req));
    if (!input) throw new Fail(400, 'Mensaje no válido.');
    meter(req.socket.remoteAddress);
    const stop = new AbortController(); res.on('close', () => stop.abort());
    res.writeHead(200, { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no' });
    const send = o => res.write(JSON.stringify(o) + '\n');
    try { for await (const part of ai.ask(input, stop.signal)) send(part); send({ done: true }); }
    catch (e) { if (!stop.signal.aborted) { console.error('IA:', e.status || '', e.name); send({ error: ai.explain(e) }); } }
    res.end();
  }

  // ---------- Rutas ----------
  async function readBody(req) {
    if (!/^application\/json/.test(req.headers['content-type'] || '')) throw new Fail(415, 'Formato no admitido.');
    let raw = '';
    for await (const c of req) { raw += c; if (raw.length > 80000) throw new Fail(413, 'Petición demasiado grande.'); }
    try { const v = JSON.parse(raw); if (v && typeof v === 'object') return v; } catch {}
    throw new Fail(400, 'Petición no válida.');
  }
  async function api(req, url) {
    const route = `${req.method} ${url.pathname}`;
    if (route === 'GET /api/config') return { live: Boolean(stripeKey), ai: Boolean(ai) };
    if (!stripeKey) throw new Fail(503, 'La tienda está en modo demostración.');
    switch (route) {
      case 'POST /api/checkout': return checkout(await readBody(req));
      case 'GET /api/session': {
        const id = url.searchParams.get('id') || '';
        if (!/^cs_[A-Za-z0-9_]+$/.test(id)) throw new Fail(400, 'Pedido no válido.');
        const s = await stripe('GET', `checkout/sessions/${id}`);
        if (s.status !== 'complete' || !s.customer) throw new Fail(409, 'El pago todavía no se ha completado.');
        return { token: token(s.customer), total: s.amount_total, subscription: s.mode === 'subscription' };
      }
      case 'GET /api/subscription': { const s = await currentSub(customerOf(req)); return { subscription: s && view(s) }; }
      case 'POST /api/subscription': return { subscription: view(await act(customerOf(req), await readBody(req))) };
      case 'POST /api/portal': return { url: (await stripe('POST', 'billing_portal/sessions', { customer: customerOf(req), locale: 'es', return_url: `${publicUrl}/#caja` })).url };
      default: throw new Fail(404, 'No existe.');
    }
  }

  async function serve(url, res) {
    let rel;
    try { rel = decodeURIComponent(url.pathname); } catch { rel = '/404'; }
    const file = path.join(ROOT, rel === '/' ? 'index.html' : rel);
    if (!file.startsWith(ROOT + path.sep)) { res.writeHead(404).end(); return; }
    try {
      const data = await readFile(file);
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': file.endsWith('.woff2') ? 'public, max-age=31536000' : 'no-cache' }).end(data);
    } catch { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('No encontrado'); }
  }

  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Content-Security-Policy', "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
    if (!url.pathname.startsWith('/api/')) return serve(url, res);
    let status = 200, out;
    try { if (req.method === 'POST' && url.pathname === '/api/ai') return await chat(req, res); out = await api(req, url); }
    catch (e) {
      status = e.status || 500;
      if (status >= 500 && status !== 503) console.error(e.stripe || e);
      out = { error: e instanceof Fail ? e.message : 'Algo ha fallado. Inténtalo de nuevo.' };
    }
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }).end(JSON.stringify(out));
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try { process.loadEnvFile(path.join(ROOT, '..', '.env')); } catch {}
  const env = process.env, port = Number(env.PORT) || 3000;
  let ai = null;
  if (env.ANTHROPIC_API_KEY) { const { createAI, validate, explain } = await import('./server-ai.js'); ai = { ask: createAI(), validate, explain }; }
  createApp({
    ai, aiDaily: Number(env.AI_DAILY_LIMIT) || 500,
    stripeKey: env.STRIPE_SECRET_KEY, secret: env.APP_SECRET, stripeBase: env.STRIPE_API_BASE,
    publicUrl: (env.PUBLIC_URL || `http://localhost:${port}`).replace(/\/$/, ''),
    countries: (env.SHIP_COUNTRIES || 'US').split(',').map(s => s.trim()).filter(Boolean),
  }).listen(port, () => console.log(`Marea en http://localhost:${port} · ${env.STRIPE_SECRET_KEY ? 'pagos con Stripe' : 'modo demostración'} · ${ai ? 'IA activada' : 'IA en respuestas guiadas'}`));
}
