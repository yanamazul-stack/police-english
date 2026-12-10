// Speech recognition (Web Speech API). Never rejects; [] means "nothing heard".

const Recognition = () => globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;

export const canListen = () => !!Recognition();

export function listen({ lang = 'en-GB', timeoutMs = 5000 } = {}) {
  const R = Recognition();
  if (!R) return Promise.resolve([]);
  return new Promise(resolve => {
    let finished = false;
    const finish = list => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      try { rec.abort(); } catch {}
      resolve(list);
    };
    let rec;
    try {
      rec = new R();
      rec.lang = lang;
      rec.maxAlternatives = 5;
      rec.interimResults = false;
      rec.onresult = e => finish(Array.from(e.results[0] || [], alt => alt.transcript));
      rec.onerror = () => finish([]);
      rec.onend = () => finish([]);
      rec.start();
    } catch {
      return resolve([]);
    }
    const timer = setTimeout(() => finish([]), timeoutMs);
  });
}
