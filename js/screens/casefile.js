import { h } from '../ui/dom.js';
import * as art from '../ui/art.js';
import { speak } from '../audio/speech.js';
import { playLetterSound } from '../audio/soundbank.js';
import { EPISODES, PLAYABLE_IDS } from '../content/season.js';
import { wait } from '../ui/dom.js';

const BADGES = Object.fromEntries(Object.values(EPISODES).flatMap(ep =>
  ep.steps.filter(s => s.type === 'finale').map(s => [s.badge.id, s.badge])));

export function render(app, nav, { getProfile }) {
  const p = getProfile();
  const letters = PLAYABLE_IDS.filter(id => p.episodes[id]).flatMap(id => EPISODES[id].newLetters);
  const cards = letters.map(l => h('button', { class: 'cf-letter', type: 'button', html: art.letterCard(l),
    onclick: async () => { await playLetterSound(l); await wait(250); await speak(l.toUpperCase(), 'en'); } }));
  const badges = p.badges.filter(id => BADGES[id]).map(id =>
    h('div', { class: 'cf-badge' }, h('div', { html: art.picture(BADGES[id].pic) }), h('div', {}, BADGES[id].titleRu)));

  app.innerHTML = '';
  app.append(h('div', { class: 'casefile' },
    h('header', { class: 'map-top' },
      h('button', { class: 'big-btn ghost', type: 'button', onclick: () => nav('map') }, '◀ Карта'),
      h('h1', {}, '📁 Папка улик')),
    h('h2', {}, `Спасённые буквы: ${letters.length} из 26`),
    letters.length ? h('div', { class: 'cf-grid' }, ...cards) : h('p', {}, 'Пока пусто. Начни первое дело!'),
    h('h2', {}, 'Награды'),
    badges.length ? h('div', { class: 'cf-grid' }, ...badges) : h('p', {}, 'Награды появятся после первого дела.')));
  speak(letters.length ? 'Нажми на букву, чтобы её услышать.' : 'Папка пока пустая.', 'ru');
}
