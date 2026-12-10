import { h, wait, clicked } from '../../ui/dom.js';
import * as art from '../../ui/art.js';
import { speak } from '../../audio/speech.js';
import { playLetterSound } from '../../audio/soundbank.js';
import { recordAnswer } from '../../core/progress.js';
import { pickOptions } from '../pick.js';
import { screen, choose, speakingMoment, readPicture, allPictureKeys } from '../common.js';

/** Blend sounds into a word: the police car drives over the letters. */
export async function run(stage, step, ctx) {
  let first = true;
  for (const word of step.words) {
    const tiles = [...word].map(ch => h('button', { class: 'tile', type: 'button', onclick: () => playLetterSound(ch) }, ch));
    const carEl = h('div', { class: 'blend-car', html: art.car() });
    const go = h('button', { class: 'big-btn blue', type: 'button' }, '🚓 Поехали!');
    const box = screen(stage,
      h('div', { class: 'big-title' }, 'Читаем!'),
      h('div', { class: 'blend-road' }, carEl, h('div', { class: 'tiles' }, ...tiles)),
      h('div', { class: 'row' }, go));
    if (first) await speak('Нажимай на буквы, чтобы услышать звуки. Потом жми «Поехали» — машина прочитает слово!', 'ru');
    else await speak('Новое слово! Жми «Поехали»!', 'ru');
    first = false;

    const drive = async () => {
      for (const [k, t] of tiles.entries()) {
        carEl.style.left = `${(k / tiles.length) * 100}%`;
        t.classList.add('lit');
        await playLetterSound(word[k]);
        await wait(250);
      }
      carEl.style.left = '100%';
      tiles.forEach(t => t.classList.add('joined'));
      await wait(300);
      await speak(word, 'en', { rate: 0.75 });
      tiles.forEach(t => t.classList.remove('lit', 'joined'));
      carEl.style.left = '0%';
    };
    await clicked(go);
    go.remove();
    await drive();

    const pic = readPicture(word);
    if (pic) {
      await speak('Какая картинка подходит?', 'ru');
      const opts = pickOptions(pic, allPictureKeys(), 3);
      const result = await choose({ container: box, correctKey: pic, replay: () => speak(word, 'en', { rate: 0.75 }),
        options: opts.map(k => ({ key: k, el: h('div', { html: art.picture(k) }) })) });
      ctx.update(p => recordAnswer(p, `R:${word}`, result === 'first', new Date()));
    } else {
      await speakingMoment(box, { modelPlay: () => speak(word, 'en', { rate: 0.75 }), target: word });
    }
  }
}
