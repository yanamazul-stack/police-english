import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startRecording } from '../js/audio/recorder.js';

function fakeStream() {
  const track = { stopped: false, stop() { this.stopped = true; } };
  return { track, stream: { getTracks: () => [track] } };
}
function withMedia(stream, Recorder) {
  Object.defineProperty(globalThis, 'navigator', { configurable: true,
    value: { mediaDevices: { getUserMedia: async () => stream } } });
  globalThis.MediaRecorder = Recorder;
}

test('if MediaRecorder cannot start, the microphone is released and the call rejects', async () => {
  const { track, stream } = fakeStream();
  withMedia(stream, function () { throw new Error('unsupported'); });
  await assert.rejects(startRecording());
  assert.equal(track.stopped, true);
});

test('stop() resolves even if the recorder already became inactive (mic unplugged)', async () => {
  const { track, stream } = fakeStream();
  let created;
  withMedia(stream, class {
    constructor() { this.state = 'recording'; this.mimeType = 'audio/webm'; created = this; }
    start() {}
    stop() { if (this.state === 'inactive') throw new Error('InvalidStateError'); this.state = 'inactive'; this.onstop?.(); }
  });
  const rec = await startRecording();
  created.state = 'inactive'; // the track ended on its own
  const blob = await rec.stop();
  assert.ok(blob instanceof Blob);
  assert.equal(track.stopped, true);
});
