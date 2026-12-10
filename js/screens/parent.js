import { h } from '../ui/dom.js';
import { itemStatus, setOverride, isUnlocked } from '../core/progress.js';
import { freshProfile } from '../core/storage.js';
import { EPISODES, PLAYABLE_IDS } from '../content/season.js';
import { episodeItems } from '../engine/runner.js';

const LABEL = { new: 'не начато', learning: 'учит', mastered: 'знает ✓', weak: 'повторить' };
const KIND = { L: 'Звук буквы', R: 'Читает слово', W: 'Понимает слово' };

export function render(app, nav, { getProfile, setProfile }) {
  const draw = () => {
    const p = getProfile();
    const now = new Date();
    const rows = PLAYABLE_IDS.flatMap(id => episodeItems(EPISODES[id]).map(item => {
      const st = itemStatus(p, item);
      return h('tr', { class: `st-${st}` }, h('td', {}, EPISODES[id].titleRu), h('td', {}, KIND[item[0]]),
        h('td', { class: 'item' }, item.slice(2)), h('td', {}, LABEL[st]));
    }));
    const eps = PLAYABLE_IDS.map(id => {
      const ep = EPISODES[id];
      const done = p.episodes[id];
      const open = isUnlocked(p, PLAYABLE_IDS, id, now);
      return h('div', { class: 'parent-ep' },
        h('b', {}, `${ep.titleRu} (${ep.titleEn})`),
        h('span', {}, done ? ` — пройден ${done.completedOn}` : open ? ' — открыт' : ' — закрыт до завтра'),
        !open ? h('button', { class: 'small-btn', type: 'button', onclick: () => { setProfile(setOverride(getProfile(), id)); draw(); } }, 'Открыть сейчас') : null,
        h('p', { class: 'tip-text' }, '💡 ', ep.parentTipRu));
    });
    const nameInput = h('input', { class: 'small-input', value: p.name });
    app.innerHTML = '';
    app.append(h('div', { class: 'parent' },
      h('header', { class: 'map-top' },
        h('button', { class: 'big-btn ghost', type: 'button', onclick: () => nav('map') }, '◀ Карта'),
        h('h1', {}, 'Для родителей')),
      h('section', {}, h('h2', {}, '🎙️ Звуки букв'),
        h('p', {}, 'Запишите чистые звуки букв своим голосом — так ребёнок услышит правильное звучание.'),
        h('button', { class: 'big-btn blue', type: 'button', onclick: () => nav('studio') }, 'Открыть студию звуков')),
      h('section', {}, h('h2', {}, 'Эпизоды'), ...eps),
      h('section', {}, h('h2', {}, 'Прогресс'),
        h('p', { class: 'note' }, 'Оценка только по заданиям «нажми/выбери». Произношение не оценивается — это тренировка.'),
        h('table', { class: 'progress' }, h('tr', {}, h('th', {}, 'Эпизод'), h('th', {}, 'Что'), h('th', {}, ''), h('th', {}, 'Статус')), ...rows)),
      h('section', {}, h('h2', {}, 'Настройки'),
        h('label', {}, 'Имя ребёнка: ', nameInput),
        h('button', { class: 'small-btn', type: 'button', onclick: () => { setProfile({ ...getProfile(), name: nameInput.value.trim() || getProfile().name }); draw(); } }, 'Сохранить'),
        h('div', { class: 'danger' },
          h('button', { class: 'small-btn danger-btn', type: 'button', onclick: () => {
            if (confirm('Удалить весь прогресс? Записанные звуки останутся.')) { setProfile(freshProfile()); nav('welcome'); }
          } }, 'Сбросить прогресс')))));
  };
  draw();
}
