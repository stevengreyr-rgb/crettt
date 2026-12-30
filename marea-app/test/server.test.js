// Prueba el servidor contra una imitación local de Stripe.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from '../server.js';

const calls = []; let stripe, app, demo, base, demoBase;
const next = Math.floor(Date.now() / 1000) + 20 * 86400;
const sub = { id: 'sub_1', status: 'active', current_period_end: next, items: { data: [{ id: 'si_1', quantity: 1, price: { product: 'marea_parche', recurring: { interval_count: 1 } } }] } };
const listen = s => new Promise(r => s.listen(0, '127.0.0.1', () => r(`http://127.0.0.1:${s.address().port}`)));
before(async () => {
  stripe = http.createServer(async (req, res) => {
    let b = ''; for await (const c of req) b += c;
    const url = new URL(req.url, 'http://x'), p = Object.fromEntries(new URLSearchParams(b)); calls.push({ m: req.method, path: url.pathname, p });
    const send = (o, s = 200) => res.writeHead(s, { 'Content-Type': 'application/json' }).end(JSON.stringify(o));
    if (url.pathname === '/v1/products') return p.id === 'marea_dia' ? send({ error: { code: 'resource_already_exists' } }, 400) : send({ id: p.id });
    if (url.pathname === '/v1/checkout/sessions') return send({ url: 'https://checkout.example/x' });
    if (url.pathname === '/v1/checkout/sessions/cs_open') return send({ status: 'open' });
    if (url.pathname === '/v1/checkout/sessions/cs_ok') return send({ status: 'complete', customer: 'cus_1', amount_total: 1607, mode: 'subscription' });
    if (url.pathname === '/v1/subscriptions') return send({ data: [sub] });
    if (url.pathname === '/v1/subscriptions/sub_1') return send(sub);
    send({ error: {} }, 404);
  });
  app = createApp({ stripeKey: 'sk_x', secret: 'x'.repeat(32), stripeBase: await listen(stripe), publicUrl: 'https://tienda.example' });
  demo = createApp(); base = await listen(app); demoBase = await listen(demo);
});
after(() => [stripe, app, demo].forEach(s => s.close()));
const post = (path, body, token) => fetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) }, body: JSON.stringify(body) });
const login = async () => (await (await fetch(`${base}/api/session?id=cs_ok`)).json()).token;

test('el precio lo pone el servidor y la caja es recurrente', async () => {
  const r = await post('/api/checkout', { box: { parche: 2, dia: 1 }, once: { copa: 1 }, cadence: 2, total: 1 });
  assert.equal(r.status, 200); const { p } = calls.findLast(c => c.path === '/v1/checkout/sessions');
  assert.equal(p.mode, 'subscription'); assert.equal(p['line_items[0][price_data][unit_amount]'], '1607'); assert.equal(p['line_items[0][quantity]'], '2');
  assert.equal(p['line_items[0][price_data][recurring][interval_count]'], '2'); assert.equal(p['line_items[2][price_data][recurring][interval]'], undefined); assert.equal(p['line_items[3][quantity]'], undefined);
});
test('compra única con envío', async () => {
  await post('/api/checkout', { once: { dia: 1 } }); const { p } = calls.findLast(c => c.path === '/v1/checkout/sessions');
  assert.equal(p.mode, 'payment'); assert.equal(p['line_items[1][price_data][unit_amount]'], '495');
});
test('rechaza cestas no válidas', async () => {
  for (const b of [{}, { box: { copa: 1 }, cadence: 1 }, { once: { dia: -1 } }, { once: { constructor: 1 } }, { box: { parche: 1 }, cadence: 9 }]) assert.equal((await post('/api/checkout', b)).status, 400);
});
test('sin sesión válida no se toca ninguna suscripción', async () => {
  assert.equal((await fetch(`${base}/api/session?id=cs_open`)).status, 409);
  assert.equal((await post('/api/subscription', { action: 'cancel' })).status, 401);
  const t = await login(); assert.equal((await post('/api/subscription', { action: 'cancel' }, t.replace('cus_1', 'cus_2'))).status, 401);
});
test('gestionar la suscripción', async () => {
  const t = await login(), last = () => calls.findLast(c => c.path === '/v1/subscriptions/sub_1').p;
  const v = await (await fetch(`${base}/api/subscription`, { headers: { Authorization: `Bearer ${t}` } })).json();
  assert.deepEqual(v.subscription, { status: 'active', next, cadence: 1, box: { parche: 1 } });
  await post('/api/subscription', { action: 'cancel' }, t); assert.equal(last().cancel_at_period_end, 'true');
  await post('/api/subscription', { action: 'resume' }, t); assert.equal(last().pause_collection, '');
  await post('/api/subscription', { action: 'skip' }, t); assert.ok(Number(last().trial_end) - next >= 27 * 86400); assert.equal(last().proration_behavior, 'none');
  assert.equal((await post('/api/subscription', { action: 'date', next: 1 }, t)).status, 400);
  await post('/api/subscription', { action: 'box', box: { dia: 2 }, cadence: 3 }, t);
  assert.equal(last()['items[0][deleted]'], 'true'); assert.equal(last()['items[1][quantity]'], '2'); assert.equal(last().trial_end, String(next));
});
test('demostración y archivos', async () => {
  assert.deepEqual(await (await fetch(`${demoBase}/api/config`)).json(), { live: false, ai: false });
  assert.equal((await fetch(`${demoBase}/api/checkout`, { method: 'POST' })).status, 503);
  assert.equal((await fetch(`${demoBase}/`)).status, 200); assert.equal((await fetch(`${demoBase}/%2e%2e%2fserver.js`)).status, 404);
  assert.throws(() => createApp({ stripeKey: 'sk_x', secret: 'corta' }));
});

test('IA: valida, transmite, limita y no revienta', async () => {
  const { createAI, validate, explain } = await import('../server-ai.js'); let sent;
  const client = { beta: { messages: { stream: p => { sent = p; return Object.assign((async function* () { for (const text of ['Ho', 'la']) yield { type: 'content_block_delta', delta: { type: 'text_delta', text } }; })(), { finalMessage: async () => ({ stop_reason: 'end_turn' }) }); } } } };
  const s = createApp({ ai: { ask: createAI(client), validate, explain }, aiDaily: 3 }), b = await listen(s);
  const go = body => fetch(`${b}/api/ai`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const good = { context: 'Día 3', messages: [{ role: 'user', content: 'hola' }] };
  try {
    for (const bad of [{}, { ...good, messages: [] }, { ...good, messages: [{ role: 'system', content: 'x' }] }, { ...good, context: 'x'.repeat(5000) }]) assert.equal((await go(bad)).status, 400);
    const r = await go({ ...good, system: 'otro' }); assert.deepEqual((await r.text()).trim().split('\n').map(JSON.parse), [{ text: 'Ho' }, { text: 'la' }, { done: true }]);
    assert.match(sent.system, /Eres Ola/); assert.match(sent.messages[0].content, /Día 3/);
    await go(good); await go(good); assert.equal((await go(good)).status, 429);
  } finally { s.close(); }
});
