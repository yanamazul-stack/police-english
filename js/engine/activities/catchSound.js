import { h, instruction } from '../../ui/dom.js';
import * as art from '../../ui/art.js';
import { speak } from '../../audio/speech.js';
import { playLetterSound } from '../../audio/soundbank.js';
import { recordAnswer } from '../../core/progress.js';
import { pickOptions, catchTargets } from '../pick.js';
import { screen, choose } from '../common.js';

/** Getaway cars with letters drive in; catch the one that makes the sound. */
export async function run(stage, step, ctx) {
  const targets = catchTargets(ctx.episode.newLetters, step.letters, step.rounds);
  let first = true;
  for (const [i, L] of targets.entries()) {
    const box = screen(stage,
      instruction('Поймай машину с этим звуком!', { speakNow: false }),
      h('div', { class: 'round-count' }, `${i + 1} / ${targets.length}`));
    if (first) await speak('Бандиты убегают! Слушай звук и поймай нужную машину!', 'ru');
    first = false;
    const replay = () => playLetterSound(L);
    const opts = pickOptions(L, step.letters, 3);
    const p = choose({ container: box, correctKey: L, replay,
      options: opts.map((l, k) => ({ key: l, el: h('div', { class: 'getaway', style: `--d:${k * 0.15}s` },
        h('div', { class: 'getaway-car', html: art.car() }),
        h('div', { class: 'getaway-letter' }, l)) })) });
    box.querySelector('.choices').classList.add('cars');
    replay();
    const result = await p;
    ctx.update(pr => recordAnswer(pr, `L:${L}`, result === 'first', new Date()));
  }
}
