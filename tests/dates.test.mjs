import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localDayKey } from '../js/core/dates.js';

test('localDayKey uses local date even late at night', () => {
  assert.equal(localDayKey(new Date(2026, 11, 9, 23, 59)), '2026-12-09');
});
test('localDayKey pads month and day', () => {
  assert.equal(localDayKey(new Date(2026, 0, 5)), '2026-01-05');
});
