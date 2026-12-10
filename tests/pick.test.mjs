import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickOptions, catchTargets } from '../js/engine/pick.js';

test('pickOptions returns n unique options including the target', () => {
  for (let i = 0; i < 50; i++) {
    const o = pickOptions('s', ['s', 'a', 't', 'p', 'i'], 3);
    assert.equal(o.length, 3);
    assert.equal(new Set(o).size, 3);
    assert.ok(o.includes('s'));
  }
});
test('pickOptions with a small pool returns what is available', () => {
  assert.deepEqual(pickOptions('s', ['s', 'a'], 3).sort(), ['a', 's']);
});
test('pickOptions includes the target even if missing from the pool', () => {
  assert.ok(pickOptions('z', ['s', 'a', 't'], 3).includes('z'));
});
test('catchTargets covers every new letter and has the requested length', () => {
  const t = catchTargets(['p', 'i'], ['s', 'a', 't', 'p', 'i'], 6);
  assert.equal(t.length, 6);
  assert.ok(t.includes('p') && t.includes('i'));
  assert.ok(t.every(x => ['s', 'a', 't', 'p', 'i'].includes(x)));
});
test('catchTargets never repeats the same letter twice in a row', () => {
  for (let i = 0; i < 50; i++) {
    const t = catchTargets(['n'], ['s', 'a', 't', 'p', 'i', 'n'], 6);
    for (let j = 1; j < t.length; j++) assert.notEqual(t[j], t[j - 1]);
  }
});
