import { test } from 'node:test';
import assert from 'node:assert/strict';

test('getSound gives up (null) when IndexedDB never answers, so a lesson cannot freeze', { timeout: 4000 }, async () => {
  globalThis.indexedDB = { open: () => ({}) }; // a request whose events never fire
  const { getSound } = await import('../js/audio/soundbank.js');
  const t0 = Date.now();
  assert.equal(await getSound('s'), null);
  assert.ok(Date.now() - t0 < 2500);
});
