import { test } from 'node:test';
import assert from 'node:assert/strict';
import { freshProfile } from '../js/core/storage.js';
import {
  recordAnswer, introduce, itemStatus, reviewQueue,
  completeEpisode, isUnlocked, setOverride,
} from '../js/core/progress.js';

const D = (d, h = 10, m = 0, s = 0) => new Date(2026, 11, d, h, m, s);
const IDS = ['c1e1', 'c1e2', 'c1e3'];
function deepFreeze(o) {
  Object.values(o).forEach(v => v && typeof v === 'object' && deepFreeze(v));
  return Object.freeze(o);
}
const answers = (p, id, list, day = 9) => list.reduce((acc, c) => recordAnswer(acc, id, c, D(day)), p);

test('three correct answers make an item mastered', () => {
  assert.equal(itemStatus(answers(freshProfile(), 'L:s', [true, true, true]), 'L:s'), 'mastered');
});
test('two misses in the last five make an item weak', () => {
  assert.equal(itemStatus(answers(freshProfile(), 'L:s', [true, false, true, false]), 'L:s'), 'weak');
});
test('a single correct answer is learning', () => {
  assert.equal(itemStatus(answers(freshProfile(), 'L:s', [true]), 'L:s'), 'learning');
});
test('introduced but unanswered item is learning', () => {
  assert.equal(itemStatus(introduce(freshProfile(), ['L:a'], D(9)), 'L:a'), 'learning');
});
test('unknown item is new', () => {
  assert.equal(itemStatus(freshProfile(), 'L:z'), 'new');
});
test('history keeps only the last five answers', () => {
  const p = answers(freshProfile(), 'L:s', [false, false, true, true, true, true, true]);
  assert.equal(p.items['L:s'].history.length, 5);
  assert.equal(itemStatus(p, 'L:s'), 'mastered');
});
test('mastered beats weak when last three are correct', () => {
  // last five: F,F,T,T,T → 2 misses but last 3 correct
  assert.equal(itemStatus(answers(freshProfile(), 'L:s', [false, false, true, true, true]), 'L:s'), 'mastered');
});
test('reviewQueue puts weak before learning before mastered and skips unseen', () => {
  let p = freshProfile();
  p = answers(p, 'L:s', [true, true, true]);
  p = answers(p, 'L:a', [false, false]);
  p = answers(p, 'L:t', [true]);
  assert.deepEqual(reviewQueue(p, 10), ['L:a', 'L:t', 'L:s']);
  assert.ok(!reviewQueue(p, 10).includes('L:p'));
});
test('reviewQueue prefers least recently seen within a group and respects n', () => {
  let p = freshProfile();
  p = recordAnswer(p, 'W:car', true, D(9));
  p = recordAnswer(p, 'W:go', true, D(8));
  assert.deepEqual(reviewQueue(p, 1), ['W:go']);
});
test('first episode is always unlocked', () => {
  assert.equal(isUnlocked(freshProfile(), IDS, 'c1e1', D(9)), true);
});
test('next episode is locked while previous is incomplete', () => {
  assert.equal(isUnlocked(freshProfile(), IDS, 'c1e2', D(9)), false);
});
test('next episode stays locked the same day, even at 23:59:30', () => {
  const p = completeEpisode(freshProfile(), 'c1e1', D(9, 23, 59));
  assert.equal(isUnlocked(p, IDS, 'c1e2', D(9, 23, 59, 30)), false);
});
test('next episode unlocks at local midnight', () => {
  const p = completeEpisode(freshProfile(), 'c1e1', D(9, 23, 59));
  assert.equal(isUnlocked(p, IDS, 'c1e2', D(10, 0, 0)), true);
});
test('parent override unlocks the same day', () => {
  const p = setOverride(completeEpisode(freshProfile(), 'c1e1', D(9)), 'c1e2');
  assert.equal(isUnlocked(p, IDS, 'c1e2', D(9)), true);
});
test('a completed episode is always unlocked for replay', () => {
  let p = completeEpisode(freshProfile(), 'c1e1', D(9));
  p = setOverride(p, 'c1e2');
  p = completeEpisode(p, 'c1e2', D(9));
  p = { ...p, overrides: {} };
  assert.equal(isUnlocked(p, IDS, 'c1e2', D(9)), true);
});
test('non-playable episode is never unlocked', () => {
  assert.equal(isUnlocked(freshProfile(), IDS, 'c1e9', D(20)), false);
});
test('replaying keeps the first completion day', () => {
  let p = completeEpisode(freshProfile(), 'c1e1', D(9));
  p = completeEpisode(p, 'c1e1', D(12));
  assert.equal(p.episodes.c1e1.completedOn, '2026-12-09');
});
test('answers mid-lesson are kept without completing the episode', () => {
  const p = answers(freshProfile(), 'L:s', [true, false]);
  assert.equal(p.episodes.c1e1, undefined);
  assert.deepEqual(p.items['L:s'].history, [true, false]);
});
test('functions never mutate their input', () => {
  const p = deepFreeze(answers(freshProfile(), 'L:s', [true]));
  assert.doesNotThrow(() => {
    recordAnswer(p, 'L:s', false, D(9));
    introduce(p, ['L:a'], D(9));
    completeEpisode(p, 'c1e1', D(9));
    setOverride(p, 'c1e2');
  });
});

test('reviewQueue can exclude the current episode items (re-run after exiting mid-episode)', () => {
  let p = freshProfile();
  p = recordAnswer(p, 'L:s', true, D(8));
  p = introduce(p, ['L:p', 'L:i'], D(9)); // episode 2 started, then the child pressed ✕
  assert.deepEqual(reviewQueue(p, 6, ['L:p', 'L:i']), ['L:s']);
});
