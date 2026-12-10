import { h, fill, wait, celebrate } from '../../ui/dom.js';
import * as art from '../../ui/art.js';
import { speak } from '../../audio/speech.js';
import { screen, speakingMoment, say, sfx } from '../common.js';

/** Role-play: a character speaks, the child answers with the phrase. Never graded. */
export async function run(stage, step, ctx) {
  const { phrase } = ctx.episode;
  const who = phrase.answerTo.who;
  const actor = h('div', { class: 'actor big talking', html: art.CHARACTERS[who]?.('happy') || '' });
  const theirLine = h('div', { class: `bubble from-${who} lang-en` }, phrase.answerTo.en);
  const yours = h('div', { class: 'phrase-card' },
    h('div', { class: 'phrase-en' }, fill(phrase.en, ctx.name)),
    h('div', { class: 'phrase-ru' }, fill(phrase.ru, ctx.name)));
  const box = screen(stage, h('div', { class: 'big-title' }, '🎬 Твоя очередь говорить!'),
    h('div', { class: 'phrase-scene' }, actor, theirLine), yours);

  await speak('Теперь ты говоришь по-английски! Слушай:', 'ru');
  await say(who, 'en', phrase.answerTo.en, ctx.name);
  actor.classList.remove('talking');
  await speak('Ответь так:', 'ru');
  const model = () => speak(fill(phrase.en, ctx.name), 'en', { rate: 0.8 });
  await speakingMoment(box, { modelPlay: model, target: fill(phrase.en, ctx.name) });

  actor.innerHTML = art.CHARACTERS[who]?.('surprised') || '';
  sfx('tada');
  celebrate(actor);
  await say(who, 'en', who === 'roach' ? 'Oh no! Police!' : 'Great job!', ctx.name);
  await wait(400);
}
