// Record from the microphone and play recordings back.

/** Throws if the microphone is unavailable or denied (callers fall back).
 *  The microphone is always released, even when recording can't start. */
export async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const release = () => stream.getTracks().forEach(t => t.stop());
  let rec;
  try {
    rec = new MediaRecorder(stream);
    rec.start();
  } catch (e) {
    release();
    throw e;
  }
  const chunks = [];
  rec.ondataavailable = e => e.data.size && chunks.push(e.data);
  const blob = () => new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
  return {
    stop: () => new Promise(resolve => {
      const finish = () => { release(); resolve(blob()); };
      if (rec.state === 'inactive') return finish(); // track ended on its own
      rec.onstop = finish;
      try { rec.stop(); } catch { finish(); }
    }),
  };
}

export function playBlob(blob) {
  return new Promise(resolve => {
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    const done = () => { URL.revokeObjectURL(url); resolve(); };
    audio.onended = done;
    audio.onerror = done;
    audio.play().catch(done);
  });
}
