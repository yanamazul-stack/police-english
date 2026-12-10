import { LETTERS } from './letters.js';

const STEP_TYPES = ['story', 'review', 'letterIntro', 'catchSound', 'blend', 'words', 'phrase', 'finale'];

/** Returns a list of problems; [] means the episode is valid. */
export function validateEpisode(ep, knownLettersBefore, letters = LETTERS) {
  const errors = [];
  const known = new Set([...knownLettersBefore, ...ep.newLetters]);
  const exists = l => letters.some(x => x.letter === l);

  for (const w of ep.readWords) {
    const unknown = [...w].filter(ch => !known.has(ch));
    if (unknown.length) errors.push(`read word "${w}" uses letters not taught yet: ${unknown.join(', ')}`);
  }
  ep.steps.forEach((s, i) => {
    if (!STEP_TYPES.includes(s.type)) errors.push(`step ${i}: unknown type "${s.type}"`);
    if (s.type === 'letterIntro' && !exists(s.letter)) errors.push(`step ${i}: unknown letter "${s.letter}"`);
    if (s.type === 'catchSound') {
      const bad = s.letters.filter(l => !known.has(l));
      if (bad.length) errors.push(`step ${i}: catchSound uses letters not taught yet: ${bad.join(', ')}`);
    }
    if (s.type === 'blend') {
      const bad = s.words.filter(w => !ep.readWords.includes(w));
      if (bad.length) errors.push(`step ${i}: blend words not in readWords: ${bad.join(', ')}`);
    }
  });
  const finales = ep.steps.filter(s => s.type === 'finale');
  if (finales.length !== 1) errors.push(`expected exactly one finale, found ${finales.length}`);
  else if (ep.steps.at(-1).type !== 'finale') errors.push('finale must be the last step');
  return errors;
}
