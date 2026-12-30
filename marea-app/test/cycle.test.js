import test from 'node:test';
import assert from 'node:assert/strict';
import { toDay, toKey, periods, model, syncDate, addMonths, LEAD } from '../public/js/cycle.js';
import { totals, subPrice, byId, SHIPPING } from '../public/js/catalog.js';
import { sanitize } from '../public/js/state.js';

const settings = { cycle: 28, period: 5 };
const logs = (...starts) => Object.fromEntries(starts.flatMap(s => [0, 1, 2, 3, 4].map(i => [toKey(toDay(s) + i), { flow: 3 }])));

test('agrupa días en periodos, ignora manchado y tolera un hueco', () => {
  const l = logs('2026-01-01', '2026-01-29');
  delete l['2026-01-03']; l['2026-01-15'] = { flow: 1 };
  assert.deepEqual(periods(l).map(p => [toKey(p.start), toKey(p.end)]), [['2026-01-01', '2026-01-05'], ['2026-01-29', '2026-02-02']]);
});
test('predice con la media de los ciclos registrados', () => {
  const m = model(logs('2026-01-01', '2026-01-31', '2026-03-02'), settings, toDay('2026-03-12'));
  assert.equal(m.cycle, 30); assert.equal(m.period, 5); assert.equal(toKey(m.next), '2026-04-01');
});
test('fases del ciclo en curso', () => {
  const m = model(logs('2026-03-01'), settings, toDay('2026-03-10')), at = k => m.info(toDay(k));
  assert.equal(at('2026-02-20').phase, null);
  assert.equal(at('2026-03-05').phase, 'menstrual'); assert.equal(at('2026-03-06').phase, 'folicular');
  assert.equal(at('2026-03-10').phase, 'fertil'); assert.equal(at('2026-03-15').ovulation, true);
  assert.equal(at('2026-03-16').phase, 'lutea'); assert.equal(at('2026-03-29').predicted, true); assert.equal(at('2026-04-03').phase, 'folicular');
});
test('un periodo recién empezado se completa con días previstos', () => {
  const m = model({ '2026-03-01': { flow: 3 } }, settings, toDay('2026-03-01'));
  assert.equal(m.info(toDay('2026-03-04')).predicted, true); assert.equal(m.info(toDay('2026-03-06')).phase, 'folicular');
});
test('retraso: hoy no se pinta como periodo y la ovulación no se mueve', () => {
  const m = model(logs('2026-03-01'), settings, toDay('2026-04-02'));
  assert.equal(m.late, 4); assert.equal(m.info(m.now).phase, 'lutea'); assert.equal(m.info(toDay('2026-03-15')).ovulation, true); assert.equal(m.next, m.now + 1);
});
test('la renovación cae antes de un periodo previsto', () => {
  const m = model(logs('2026-03-01'), settings, toDay('2026-03-10'));
  for (const n of [1, 2, 3]) { const d = syncDate(m, n); assert.ok(m.starts.includes(d + LEAD)); assert.ok(d >= m.now + 20 + 30 * (n - 1)); }
});
test('sumar meses respeta fin de mes', () => assert.equal(toKey(addMonths(toDay('2026-01-31'), 1)), '2026-02-28'));
test('totales y envío', () => {
  assert.equal(totals({ once: { dia: 1 } }).shipping, SHIPPING);
  assert.equal(totals({ once: { dia: 1 }, box: { parche: 1 } }).total, 690 + subPrice(byId.parche));
  assert.equal(totals({ once: { braga: 2 } }).shipping, 0);
});
test('sanitize descarta datos con mala forma', () => {
  const s = sanitize({ logs: { 'x"<b>': { flow: 3 }, '2026-02-31': { flow: 3 }, '2026-02-03': { flow: 99, symptoms: ['ok', '<b>'] } }, cart: { box: { copa: 1, parche: 1, constructor: 1 } } });
  assert.deepEqual(Object.keys(s.logs), ['2026-02-03']); assert.equal(s.logs['2026-02-03'].flow, 0); assert.deepEqual(s.logs['2026-02-03'].symptoms, ['ok']); assert.deepEqual(s.cart.box, { parche: 1 });
});
