import { h } from '../ui/dom.js';
import * as art from '../ui/art.js';
import { speak } from '../audio/speech.js';
import { isUnlocked } from '../core/progress.js';
import { SEASON, PLAYABLE_IDS } from '../content/season.js';

export function render(app, nav, { getProfile }) {
  const p = getProfile();
  const now = new Date();
  let pulseSet = false;

  const stop = ep => {
    const done = !!p.episodes[ep.id];
    const open = ep.playable && isUnlocked(p, PLAYABLE_IDS, ep.id, now);
    const n = ep.id.split('e')[1];
    let cls = 'stop locked', label = '🔒';
    if (done) { cls = 'stop done'; label = '✅'; }
    else if (open) { cls = `stop open${pulseSet ? '' : ' pulse'}`; label = '▶'; pulseSet = true; }
    else if (ep.playable && p.episodes[PLAYABLE_IDS[PLAYABLE_IDS.indexOf(ep.id) - 1]]) label = '🌙';
    const btn = h('button', { class: cls, type: 'button', title: ep.titleRu },
      h('span', { class: 'stop-n' }, n), h('span', { class: 'stop-icon' }, label),
      ep.playable ? h('span', { class: 'stop-title' }, ep.titleRu) : null);
    btn.onclick = () => {
      if (done || open) nav('episode', { id: ep.id });
      else if (label === '🌙') speak('Этот эпизод откроется завтра!', 'ru');
      else speak('Скоро!', 'ru');
    };
    return btn;
  };

  const cases = SEASON.map(c => h('section', { class: `case case-${c.case}${c.case === 1 ? ' current' : ''}` },
    h('h2', {}, `Дело ${c.case}: ${c.titleRu}`, h('small', {}, c.titleEn)),
    c.case === 1 ? h('div', { class: 'road' }, ...c.episodes.map(stop))
      : h('div', { class: 'case-locked' }, `🔒 ${c.episodes.length} эпизодов — скоро`)));

  const secret = h('button', { class: 'secret', type: 'button', 'aria-label': 'Для родителей', html: art.picture('badge') });
  let timer;
  const startPress = () => { timer = setTimeout(() => nav('parent'), 2000); };
  const endPress = () => clearTimeout(timer);
  secret.addEventListener('pointerdown', startPress);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(e => secret.addEventListener(e, endPress));

  app.innerHTML = '';
  app.append(h('div', { class: 'map' },
    h('header', { class: 'map-top' },
      h('div', { class: 'hello' }, h('div', { class: 'mini-bug', html: art.sergeantBug('happy') }), `Офицер ${p.name}`),
      h('button', { class: 'big-btn primary', type: 'button', onclick: () => nav('casefile') }, '📁 Моя папка'),
      secret),
    ...cases));
}
