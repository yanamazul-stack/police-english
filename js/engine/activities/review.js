import { h, instruction, wait } from '../../ui/dom.js';
import * as art from '../../ui/art.js';
import { speak } from '../../audio/speech.js';
import { playLetterSound } from '../../audio/soundbank.js';
import { recordAnswer } from '../../core/progress.js';
import { pickOptions } from '../pick.js';
import { screen, choose, speakingMoment, allWords, readPicture, allPictureKeys } from '../common.js';

/** Warm-up: up to 6 items from earlier episodes, weakest first. */
export async function run(stage, step, ctx) {
  const items = ctx.reviewItems || [];
  if (!items.length) return;
  const intro = screen(stage, h('div', { class: 'big-title' }, '🔁 Разминка!'));
  await speak('Разминка! Вспомним, что мы уже знаем.', 'ru');
  await wait(300);
  intro.remove?.();

  for (const id of items) {
    const [kind, value] = [id.slice(0, 1), id.slice(2)];
    let result = null;
    if (kind === 'L') {
      const box = screen(stage, instruction('Какая буква?', { speakNow: false }));
      await speak('Какая буква так звучит?', 'ru');
      const replay = () => playLetterSound(value);
      replay();
      const opts = pickOptions(value, ctx.knownLetters, 3);
      result = await choose({ container: box, correctKey: value, replay,
        options: opts.map(l => ({ key: l, el: h('div', { class: 'letter-opt', html: art.letterCard(l) }) })) });
    } else if (kind === 'W') {
      const box = screen(stage, instruction('Найди картинку!', { speakNow: false }));
      await speak('Найди картинку!', 'ru');
      const word = allWords().find(w => w.en === value);
      if (!word) continue;
      const replay = () => speak(word.en, 'en');
      replay();
      const pool = allWords().filter(w => ctx.profile().items[`W:${w.en}`]).map(w => w.en);
      const opts = pickOptions(word.en, pool, 3);
      result = await choose({ container: box, correctKey: word.en, replay,
        options: opts.map(en => ({ key: en, el: h('div', { html: art.picture(allWords().find(w => w.en === en).pic) }) })) });
    } else if (kind === 'R') {
      const box = screen(stage, instruction('Прочитай!', { speakNow: false }),
        h('div', { class: 'read-word' }, value));
      await speak('Прочитай слово!', 'ru');
      const pic = readPicture(value);
      const replay = () => speak(value, 'en', { rate: 0.7 });
      if (pic) {
        const others = pickOptions(pic, allPictureKeys(), 2);
        result = await choose({ container: box, correctKey: pic, replay,
          options: others.map(k => ({ key: k, el: h('div', { html: art.picture(k) }) })) });
      } else {
        await speakingMoment(box, { modelPlay: replay, target: value });
      }
    }
    if (result) ctx.update(p => recordAnswer(p, id, result === 'first', new Date()));
  }
}
