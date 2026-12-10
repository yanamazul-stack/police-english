import { h, wait, celebrate, clicked } from '../../ui/dom.js';
import * as art from '../../ui/art.js';
import { speak } from '../../audio/speech.js';
import { playLetterSound } from '../../audio/soundbank.js';
import { letterInfo } from '../../content/letters.js';
import { screen, speakingMoment, say, sfx } from '../common.js';

/** New letter: story mnemonic → sound → name → say it → collect it ×3. */
export async function run(stage, step, ctx) {
  const L = step.letter;
  const info = letterInfo(L);
  const card = h('div', { class: 'letter-big pop-in', html: art.letterCard(L) });
  const mn = info.mnemonic;
  const box = screen(stage,
    h('div', { class: 'letter-intro' },
      mn ? h('div', { class: 'mnemonic', html: art.picture(mn.picture) }) : null,
      card));

  sfx('pop');
  if (mn) await say('bug', 'ru', mn.ru, ctx.name);
  await playLetterSound(L);
  await wait(300);
  await speak(`This is ${L.toUpperCase()}.`, 'en');
  await speak('Эта буква читается так:', 'ru');
  await playLetterSound(L);

  await speakingMoment(box, { modelPlay: () => playLetterSound(L) });

  // Collect the letter: it jumps around, click it 3 times.
  const field = h('div', { class: 'collect-field' });
  const target = h('button', { class: 'collect', type: 'button', html: art.letterCard(L) });
  const counter = h('div', { class: 'collect-count' }, '0 / 3');
  field.append(target);
  screen(stage, h('div', { class: 'big-title' }, `Поймай букву ${L}!`), field, counter);
  await speak(`Поймай букву! Нажми на неё три раза.`, 'ru');
  for (let i = 1; i <= 3; i++) {
    target.style.left = `${10 + Math.random() * 70}%`;
    target.style.top = `${5 + Math.random() * 55}%`;
    await clicked(target);
    counter.textContent = `${i} / 3`;
    celebrate(target);
    sfx('ding');
    playLetterSound(L);
    await wait(600);
  }
  await speak('Буква поймана!', 'ru');
}
