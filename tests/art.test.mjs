import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as art from '../js/ui/art.js';
import { LETTERS } from '../js/content/letters.js';
import { EPISODES } from '../js/content/season.js';

function neededPictures() {
  const keys = new Set();
  for (const l of LETTERS) if (l.mnemonic) keys.add(l.mnemonic.picture);
  for (const ep of Object.values(EPISODES)) {
    ep.words.forEach(w => keys.add(w.pic));
    Object.values(ep.readPics || {}).forEach(k => keys.add(k));
    ep.steps.filter(s => s.type === 'finale').forEach(s => keys.add(s.badge.pic));
  }
  return [...keys];
}

test('every picture used by content exists', () => {
  const missing = neededPictures().filter(k => !art.hasPicture(k));
  assert.deepEqual(missing, []);
});
test('pictures and characters are SVG strings', () => {
  for (const k of neededPictures()) assert.match(art.picture(k), /^<svg[\s\S]*<\/svg>$/, k);
  for (const fn of [art.car, art.roach, art.mosquito]) assert.match(fn(), /^<svg/);
  for (const mood of ['happy', 'surprised', 'sneaky']) {
    assert.match(art.sergeantBug(mood), /^<svg/);
    assert.match(art.giga(mood), /^<svg/);
  }
});
test('every scene used by content exists', () => {
  for (const ep of Object.values(EPISODES)) {
    for (const s of ep.steps.filter(s => s.type === 'story')) assert.match(art.scene(s.scene), /^<svg/, s.scene);
  }
});
test('letterCard shows lowercase big and uppercase small', () => {
  const svg = art.letterCard('s');
  assert.match(svg, />s</);
  assert.match(svg, />S</);
});
test('unknown picture key gives a neutral placeholder, not a crash', () => {
  assert.equal(art.hasPicture('nope'), false);
  assert.match(art.picture('nope'), /^<svg/);
});
