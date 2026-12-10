import { h, wait, celebrate, clicked } from '../../ui/dom.js';
import * as art from '../../ui/art.js';
import { speak } from '../../audio/speech.js';
import { screen, say, sfx } from '../common.js';

/** Letters fly into the Case File, a badge is awarded, the cliffhanger plays. */
export async function run(stage, step, ctx) {
  const ep = ctx.episode;
  const letters = ep.newLetters.map((l, i) =>
    h('div', { class: 'fly-letter', style: `--i:${i}`, html: art.letterCard(l) }));
  const badge = h('div', { class: 'badge-award', html: art.picture(step.badge.pic) });
  const box = screen(stage,
    h('div', { class: 'big-title' }, '🎉 Дело раскрыто!'),
    h('div', { class: 'fly-row' }, ...letters),
    h('div', { class: 'casefile-icon' }, '📁'),
    badge,
    h('div', { class: 'badge-title' }, step.badge.titleRu));
  sfx('tada');
  celebrate(box);
  ctx.update(p => (p.badges.includes(step.badge.id) ? p : { ...p, badges: [...p.badges, step.badge.id] }));
  await speak(`Буквы в папке! Ты получаешь награду: ${step.badge.titleRu}!`, 'ru');
  await wait(500);

  // Cliffhanger
  const cast = [...new Set(step.teaser.map(l => l.who))];
  const actors = Object.fromEntries(cast.map(who =>
    [who, h('div', { class: `actor actor-${who}`, html: art.CHARACTERS[who]?.(who === 'giga' ? 'sneaky' : 'surprised') || '' })]));
  const bubble = h('div', { class: 'bubble' });
  screen(stage, h('div', { class: 'scene-box dark' }, h('div', { class: 'cast' }, ...Object.values(actors))), bubble);
  for (const line of step.teaser) {
    bubble.className = `bubble from-${line.who} lang-${line.lang}`;
    bubble.textContent = line.text.replaceAll('{name}', ctx.name);
    Object.entries(actors).forEach(([who, el]) => el.classList.toggle('talking', who === line.who));
    await say(line.who, line.lang, line.text, ctx.name);
    await wait(400);
  }
  Object.values(actors).forEach(el => el.classList.remove('talking'));
  const toMap = h('button', { class: 'big-btn primary', type: 'button' }, '🗺️ На карту');
  screen(stage, h('div', { class: 'big-title' }, 'Продолжение завтра!'),
    h('div', { class: 'tomorrow', html: art.sergeantBug('happy') }),
    h('div', { class: 'row' }, toMap));
  await speak(`Продолжение завтра! Пока, ${ctx.name}! Goodbye!`, 'ru');
  await clicked(toMap);
}
