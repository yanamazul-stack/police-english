import { test } from 'node:test';
import assert from 'node:assert/strict';
import { speakable } from '../js/audio/speech.js';

test('speakable drops quote marks the voice would read aloud', () => {
  assert.equal(speakable('Потом жми «Поехали» — машина!'), 'Потом жми Поехали — машина!');
  assert.equal(speakable('Say "hello" and “bye” „да“'), 'Say hello and bye да');
});

test('speakable drops emoji', () => {
  assert.equal(speakable('Отлично! 🚓 👍'), 'Отлично!');
});
