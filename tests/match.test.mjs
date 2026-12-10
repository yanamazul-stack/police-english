import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matches } from '../js/core/match.js';
import { pickVoice } from '../js/audio/speech.js';

test('partial phrase does not match', () => {
  assert.equal(matches(["I'm Max"], "Hello! I'm Max."), false);
});
test('whole phrase without punctuation matches', () => {
  assert.equal(matches(["hello I'm max"], "Hello! I'm Max."), true);
});
test('phrase contained in a longer transcript matches', () => {
  assert.equal(matches(['oh stop police now'], 'Stop! Police!'), true);
});
test('single word within distance 1 matches', () => {
  assert.equal(matches(['set'], 'sat'), true);
});
test('a different word does not match', () => {
  assert.equal(matches(['dog'], 'sat'), false);
});
test('no transcripts never match', () => {
  assert.equal(matches([], 'sat'), false);
});
test('punctuated phrase matches plain transcript', () => {
  assert.equal(matches(['stop police'], 'Stop! Police!'), true);
});
test('any of several alternatives may match', () => {
  assert.equal(matches(['dog', 'sad'], 'sat'), true);
});
test('alternates are accepted', () => {
  assert.equal(matches(['hi'], 'hello', ['hi']), true);
});

const v = (name, lang) => ({ name, lang });
test('pickVoice prefers en-GB Daniel', () => {
  const voices = [v('Samantha', 'en-US'), v('Kate', 'en-GB'), v('Daniel', 'en-GB')];
  assert.equal(pickVoice(voices, 'en').name, 'Daniel');
});
test('pickVoice falls back to any en-GB, then any English voice', () => {
  assert.equal(pickVoice([v('Samantha', 'en-US'), v('Kate', 'en-GB')], 'en').name, 'Kate');
  assert.equal(pickVoice([v('Milena', 'ru-RU'), v('Samantha', 'en-US')], 'en').name, 'Samantha');
});
test('pickVoice handles underscore lang tags', () => {
  assert.equal(pickVoice([v('Daniel', 'en_GB')], 'en').name, 'Daniel');
});
test('pickVoice picks a Russian voice for ru and null when none', () => {
  assert.equal(pickVoice([v('Samantha', 'en-US'), v('Milena', 'ru-RU')], 'ru').name, 'Milena');
  assert.equal(pickVoice([v('Samantha', 'en-US')], 'ru'), null);
});
