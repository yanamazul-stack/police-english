import { h, fill, clicked } from '../../ui/dom.js';
import * as art from '../../ui/art.js';
import { say, screen, sfx } from '../common.js';

/** Story scene: one line at a time, the speaker bounces, «Дальше» advances. */
export async function run(stage, step, ctx) {
  const cast = [...new Set(step.lines.map(l => l.who))];
  const actors = Object.fromEntries(cast.map(who =>
    [who, h('div', { class: `actor actor-${who}`, html: art.CHARACTERS[who]?.(who === 'giga' ? 'sneaky' : 'happy') || '' })]));
  const bubble = h('div', { class: 'bubble' });
  const next = h('button', { class: 'big-btn primary next', type: 'button' }, 'Дальше ▶');
  const repeat = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Повторить' }, '🔊');
  const sceneEl = h('div', { class: 'scene-box', html: art.scene(step.scene) },
    h('div', { class: 'cast' }, ...Object.values(actors)),
    h('div', { class: 'scene-car', html: art.car() }));
  screen(stage, sceneEl, bubble, h('div', { class: 'row' }, repeat, next));

  if (step.scene === 'museum') sfx('siren');
  for (const line of step.lines) {
    const text = fill(line.text, ctx.name);
    bubble.className = `bubble from-${line.who} lang-${line.lang}`;
    bubble.textContent = text;
    Object.entries(actors).forEach(([who, el]) => el.classList.toggle('talking', who === line.who));
    const play = () => say(line.who, line.lang, line.text, ctx.name);
    repeat.onclick = play;
    next.disabled = true;
    await play();
    next.disabled = false;
    Object.values(actors).forEach(el => el.classList.remove('talking'));
    await clicked(next);
  }
}
