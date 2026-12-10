// Runs an episode's steps in order. Resolves 'done' or 'exit'.
import { h } from '../ui/dom.js';
import { stopSpeaking } from '../audio/speech.js';
import { introduce, reviewQueue, completeEpisode } from '../core/progress.js';
import * as story from './activities/story.js';
import * as review from './activities/review.js';
import * as letterIntro from './activities/letterIntro.js';
import * as catchSound from './activities/catchSound.js';
import * as blend from './activities/blend.js';
import * as words from './activities/words.js';
import * as phrase from './activities/phrase.js';
import * as finale from './activities/finale.js';

const ACTIVITIES = { story, review, letterIntro, catchSound, blend, words, phrase, finale };

export function episodeItems(ep) {
  return [
    ...ep.newLetters.map(l => `L:${l}`),
    ...ep.readWords.map(w => `R:${w}`),
    ...ep.words.map(w => `W:${w.en}`),
  ];
}

/**
 * ctxBase: { name, knownLettersBefore, getProfile(), setProfile(p) }
 */
export function runEpisode(app, episode, ctxBase) {
  const stage = h('section', { class: 'stage' });
  const dots = h('div', { class: 'dots' }, ...episode.steps.map(() => h('span')));
  const close = h('button', { class: 'icon-btn close', type: 'button', 'aria-label': 'Выйти' }, '✕');
  const tip = h('div', { class: 'tip hidden' }, episode.parentTipRu);
  const tipBtn = h('button', { class: 'tip-toggle', type: 'button', onclick: () => tip.classList.toggle('hidden') }, '💡 Для родителя');
  app.innerHTML = '';
  app.append(h('div', { class: 'episode' },
    h('header', { class: 'ep-top' }, close, h('div', { class: 'ep-title' }, episode.titleRu), dots),
    stage,
    h('footer', { class: 'ep-bottom' }, tipBtn, tip)));

  const exit = new Promise(resolve => {
    close.addEventListener('click', () => {
      const yes = h('button', { class: 'big-btn primary', type: 'button' }, 'Да');
      const no = h('button', { class: 'big-btn ghost', type: 'button' }, 'Нет');
      const modal = h('div', { class: 'modal' }, h('div', { class: 'modal-box' },
        h('div', { class: 'big-title' }, 'Выйти?'), h('div', { class: 'row' }, yes, no)));
      // Reload kills every pending sound/timer of the episode; progress is already saved.
      yes.onclick = () => { stopSpeaking(); resolve('exit'); location.reload(); };
      no.onclick = () => modal.remove();
      document.body.append(modal);
    });
  });

  const update = fn => ctxBase.setProfile(fn(ctxBase.getProfile()));
  // Never quiz this episode's own items in its warm-up (they may not be taught yet,
  // e.g. after the child left the episode with ✕ and started it again).
  const reviewItems = reviewQueue(ctxBase.getProfile(), 6, episodeItems(episode));
  update(p => introduce(p, episodeItems(episode), new Date()));

  const ctx = {
    episode,
    name: ctxBase.name,
    knownLetters: [...ctxBase.knownLettersBefore, ...episode.newLetters],
    reviewItems,
    profile: ctxBase.getProfile,
    update,
  };

  const play = (async () => {
    for (const [i, step] of episode.steps.entries()) {
      [...dots.children].forEach((d, k) => d.className = k < i ? 'done' : k === i ? 'now' : '');
      // Completing at the start of the finale: closing the tab on the last screen still counts.
      if (step.type === 'finale') update(p => completeEpisode(p, episode.id, new Date()));
      await ACTIVITIES[step.type].run(stage, step, ctx);
    }
    return 'done';
  })();

  return Promise.race([play, exit]).finally(() => {
    stopSpeaking();
    document.querySelectorAll('.modal, .burst').forEach(el => el.remove());
  });
}
