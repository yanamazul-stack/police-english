import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadProfile, saveProfile, freshProfile } from '../js/core/storage.js';

const KEY = 'policeEnglish.profile';
function fakeStore(initial) {
  const m = new Map(initial === undefined ? [] : [[KEY, initial]]);
  return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
}

test('empty store loads a fresh profile', () => {
  assert.deepEqual(loadProfile(fakeStore()), freshProfile());
});
test('fresh profile has the agreed shape', () => {
  assert.deepEqual(freshProfile(), { version: 1, name: '', items: {}, episodes: {}, overrides: {}, badges: [] });
});
test('save then load round-trips the name', () => {
  const s = fakeStore();
  saveProfile({ ...freshProfile(), name: 'Max' }, s);
  assert.equal(loadProfile(s).name, 'Max');
});
test('corrupt JSON loads a fresh profile', () => {
  assert.deepEqual(loadProfile(fakeStore('{not json')), freshProfile());
});
test('old version loads a fresh profile', () => {
  assert.deepEqual(loadProfile(fakeStore('{"version":0}')), freshProfile());
});
test('non-object JSON loads a fresh profile', () => {
  assert.deepEqual(loadProfile(fakeStore('"garbage"')), freshProfile());
  assert.deepEqual(loadProfile(fakeStore('null')), freshProfile());
});
test('missing keys are filled from the fresh profile', () => {
  const p = loadProfile(fakeStore(JSON.stringify({ version: 1, name: 'A', items: {}, episodes: {}, overrides: {} })));
  assert.deepEqual(p.badges, []);
  assert.equal(p.name, 'A');
});
