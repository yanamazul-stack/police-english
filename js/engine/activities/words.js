import { h, instruction, wait } from '../../ui/dom.js';
import * as art from '../../ui/art.js';
import { speak } from '../../audio/speech.js';
import { recordAnswer } from '../../core/progress.js';
import { pickOptions } from '../pick.js';
import { screen, choose, speakingMoment } from '../common.js';

/** New spoken words: picture + sound + repeat, then a listening game. */
export async function run(stage, step, ctx) {
  const words = ctx.episode.words;
  screen(stage, h('div', { class: 'big-title' }, '🗣️ Новые слова'));
  await speak('Новые английские слова! Слушай и повторяй.', 'ru');

  for (const w of words) {
    const box = screen(stage,
      h('div', { class: 'word-card' },
        h('div', { class: 'word-pic', html: art.picture(w.pic) }),
        h('div', { class: 'word-en' }, w.en),
        h('div', { class: 'word-ru' }, w.ru)));
    await speak(w.en, 'en');
    await speak(w.ru, 'ru');
    await speakingMoment(box, { modelPlay: () => speak(w.en, 'en'), target: w.en });
  }

  // Listening game: hear a word, pick the picture.
  await speak('А теперь игра! Слушай слово и найди картинку.', 'ru');
  const order = [...words].sort(() => Math.random() - 0.5);
  for (const w of order) {
    const box = screen(stage, instruction('Найди картинку!', { speakNow: false }));
    const replay = () => speak(w.en, 'en');
    const opts = pickOptions(w.en, words.map(x => x.en), 4);
    const p = choose({ container: box, correctKey: w.en, replay,
      options: opts.map(en => ({ key: en, el: h('div', { html: art.picture(words.find(x => x.en === en).pic) }) })) });
    await wait(200);
    replay();
    const result = await p;
    ctx.update(pr => recordAnswer(pr, `W:${w.en}`, result === 'first', new Date()));
  }
}
