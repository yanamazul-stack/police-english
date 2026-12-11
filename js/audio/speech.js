// Text-to-speech with the built-in system voices.

const norm = lang => String(lang || '').replace('_', '-').toLowerCase();

/** Pure: choose the best voice for "en" (British preferred) or "ru". */
export function pickVoice(voices, lang) {
  if (lang === 'ru') return voices.find(v => norm(v.lang).startsWith('ru')) || null;
  const gb = voices.filter(v => norm(v.lang) === 'en-gb');
  return gb.find(v => /^daniel/i.test(v.name)) || gb[0] ||
    voices.find(v => norm(v.lang).startsWith('en')) || null;
}

/** Pure: remove characters voices read aloud by name (quote marks, emoji). */
export function speakable(text) {
  return String(text)
    .replace(/[«»"“”„]/g, '')
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

let voicesReady = null;
function loadVoices() {
  const synth = globalThis.speechSynthesis;
  if (!synth) return Promise.resolve([]);
  const now = synth.getVoices();
  if (now.length) return Promise.resolve(now);
  if (!voicesReady) {
    voicesReady = new Promise(resolve => {
      const done = () => resolve(synth.getVoices());
      synth.addEventListener('voiceschanged', done, { once: true });
      setTimeout(done, 1500);
    });
  }
  return voicesReady;
}

export function stopSpeaking() {
  globalThis.speechSynthesis?.cancel();
}

/** Speak text; resolves when finished (or after a safety timeout). Never rejects. */
export async function speak(text, lang, { rate = 0.9, pitch = 1 } = {}) {
  const synth = globalThis.speechSynthesis;
  text = speakable(text || '');
  if (!synth || !text) return;
  const voices = await loadVoices();
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(voices, lang);
  if (voice) u.voice = voice;
  u.lang = voice?.lang || (lang === 'ru' ? 'ru-RU' : 'en-GB');
  u.rate = rate;
  u.pitch = pitch;
  await new Promise(resolve => {
    const safety = setTimeout(resolve, 2500 + text.length * 150);
    const end = () => { clearTimeout(safety); resolve(); };
    u.onend = end;
    u.onerror = end;
    synth.speak(u);
  });
}
