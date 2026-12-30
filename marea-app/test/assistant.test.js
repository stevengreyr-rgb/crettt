import test from 'node:test';
import assert from 'node:assert/strict';
import { parse, local, urgent, recommend, context, QUIZ } from '../public/js/assistant.js';
import { model } from '../public/js/cycle.js';
import { byId } from '../public/js/catalog.js';
import { sample } from '../public/js/state.js';
import { today } from '../public/js/cycle.js';

const S = sample(), m = model(S.logs, S.settings, today());
test('separa texto y acciones, y descarta lo no válido', () => {
  assert.deepEqual(parse('Hola.\n@@{"registro":{"flow":9,"pain":2,"symptoms":["colicos","constructor"]},"productos":["parche","x"],"ir":"admin"}'), { text: 'Hola.', log: { pain: 2, symptoms: ['colicos'] }, products: ['parche'] });
  assert.deepEqual(parse('Hola.\n@@{"reg'), { text: 'Hola.' }); assert.equal(parse('Hola\n@').text, 'Hola');
});
test('respuestas guiadas', () => {
  assert.deepEqual(local('Me duele mucho la barriga y estoy cansada', m).log, { symptoms: ['colicos', 'cansancio'], pain: 3 });
  assert.equal(local('hoy no me duele la barriga', m).log, undefined);
  assert.equal(local('¿Cuándo me viene la regla?', m).go, 'calendario'); assert.equal(local('Ayúdame con mi caja', m).go, 'test');
});
test('detecta urgencias', () => { assert.ok(urgent('me he desmayado')); assert.ok(urgent('estoy embarazada y tengo sangrado')); assert.ok(!urgent('me duele un poco')); });
test('el resumen no lleva nombre ni notas', () => { const c = context(m, S); assert.doesNotMatch(c, /Lucía|Dormí/); assert.match(c, /Ciclo medio: 28/); });
test('toda respuesta del test da una caja válida', () => {
  const all = QUIZ.reduce((acc, [k, , o]) => acc.flatMap(a => o.map(([v]) => ({ ...a, [k]: v }))), [{}]);
  for (const a of all) { const { box, why } = recommend(a); assert.ok(box.parche); for (const id in box) { assert.ok(byId[id].sub && box[id] <= 10); assert.ok(why[id]); } }
});
