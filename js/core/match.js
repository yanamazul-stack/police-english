// Lenient matching of speech-recognition output against the expected text.
// Used only to choose praise words; never affects progress.

export const normalize = s =>
  s.toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

function distance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

export function matches(transcripts, target, alternates = []) {
  const targets = [target, ...alternates].map(normalize).filter(Boolean);
  return transcripts.map(normalize).some(said =>
    targets.some(t => {
      if (said === t || ` ${said} `.includes(` ${t} `)) return true;
      if (!t.includes(' ')) return said.split(' ').some(w => distance(w, t) <= 1);
      return false;
    }));
}
