// Pure helpers for choosing game answers.

const shuffled = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** n unique options (target included), in random order. */
export function pickOptions(target, pool, n) {
  const others = shuffled([...new Set(pool)].filter(x => x !== target)).slice(0, n - 1);
  return shuffled([target, ...others]);
}

/** Targets for "catch the sound": every new letter at least once, new letters
 *  weighted double, never the same letter twice in a row. */
export function catchTargets(newLetters, known, rounds) {
  const weighted = [...known, ...newLetters];
  const out = [];
  const must = shuffled(newLetters);
  for (let i = 0; i < rounds; i++) {
    let next = must.length && i % 2 === 0 ? must.pop() : weighted[Math.floor(Math.random() * weighted.length)];
    let guard = 0;
    while (next === out.at(-1) && guard++ < 20) next = weighted[Math.floor(Math.random() * weighted.length)];
    out.push(next);
  }
  return out;
}
