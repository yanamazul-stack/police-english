import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LETTERS } from '../js/content/letters.js';
import { SEASON, PLAYABLE_IDS, EPISODES } from '../js/content/season.js';
import { validateEpisode } from '../js/content/validate.js';
import c1e1 from '../js/content/episodes/c1e1.js';
import c1e2 from '../js/content/episodes/c1e2.js';
import c1e3 from '../js/content/episodes/c1e3.js';

test('LETTERS covers all 26 single letters', () => {
  const singles = new Set(LETTERS.filter(l => l.letter.length === 1).map(l => l.letter));
  assert.equal(singles.size, 26);
});
test('every letter has sound, name, Russian guide and example word', () => {
  for (const l of LETTERS) {
    assert.ok(l.sound && l.name && l.guideRu && l.exampleWord, l.letter);
  }
});
test('episodes 1–3 are valid in order', () => {
  assert.deepEqual(validateEpisode(c1e1, []), []);
  assert.deepEqual(validateEpisode(c1e2, ['s', 'a', 't']), []);
  assert.deepEqual(validateEpisode(c1e3, ['s', 'a', 't', 'p', 'i']), []);
});
test('a read word with unknown letters is reported', () => {
  const bad = { ...c1e1, readWords: ['dog'] };
  const errors = validateEpisode(bad, []);
  assert.ok(errors.some(e => e.includes('dog')), errors.join('; '));
});
test('a missing finale is reported', () => {
  const bad = { ...c1e1, steps: c1e1.steps.filter(s => s.type !== 'finale') };
  assert.ok(validateEpisode(bad, []).some(e => e.includes('finale')));
});
test('a finale that is not last is reported', () => {
  const fin = c1e1.steps.find(s => s.type === 'finale');
  const bad = { ...c1e1, steps: [fin, ...c1e1.steps.filter(s => s !== fin)] };
  assert.ok(validateEpisode(bad, []).some(e => e.includes('finale')));
});
test('an unknown step type is reported', () => {
  const bad = { ...c1e1, steps: [{ type: 'dance' }, ...c1e1.steps] };
  assert.ok(validateEpisode(bad, []).some(e => e.includes('dance')));
});
test('catchSound with a not-yet-introduced letter is reported', () => {
  const bad = { ...c1e1, steps: c1e1.steps.map(s => (s.type === 'catchSound' ? { ...s, letters: ['s', 'z'] } : s)) };
  assert.ok(validateEpisode(bad, []).some(e => e.includes('z')));
});
test('every playable id exists in the season and in EPISODES', () => {
  const all = SEASON.flatMap(c => c.episodes.map(e => e.id));
  for (const id of PLAYABLE_IDS) {
    assert.ok(all.includes(id), id);
    assert.equal(EPISODES[id].id, id);
  }
  assert.deepEqual(PLAYABLE_IDS, ['c1e1', 'c1e2', 'c1e3']);
});
test('season has the four cases', () => {
  assert.deepEqual(SEASON.map(c => c.titleEn),
    ['The Stolen Letters', 'The Secret Code', 'The Great Escape', "Giga's Last Plan"]);
});
