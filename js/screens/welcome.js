import { h } from '../ui/dom.js';
import * as art from '../ui/art.js';
import { speak } from '../audio/speech.js';

export function render(app, nav, { getProfile, setProfile }) {
  const input = h('input', { class: 'name-input', type: 'text', maxlength: 20, placeholder: 'Имя', autocomplete: 'off' });
  const go = h('button', { class: 'big-btn primary', type: 'button' }, 'Готово ▶');
  const start = h('button', { class: 'big-btn blue huge', type: 'button' }, '🚓 Начать!');
  const form = h('div', { class: 'welcome-form hidden' }, h('div', { class: 'big-title' }, 'Как тебя зовут?'), input, go);
  app.innerHTML = '';
  app.append(h('div', { class: 'welcome' },
    h('div', { class: 'welcome-bug', html: art.sergeantBug('happy') }),
    h('div', { class: 'welcome-car', html: art.car() }),
    start, form));

  // First click also unlocks audio in the browser.
  start.onclick = async () => {
    start.remove();
    form.classList.remove('hidden');
    input.focus();
    await speak('Привет! Я сержант Жук из английской полиции. Как тебя зовут? Напиши своё имя.', 'ru');
  };
  const save = () => {
    const name = input.value.trim();
    if (!name) { input.focus(); speak('Напиши своё имя!', 'ru'); return; }
    setProfile({ ...getProfile(), name });
    nav('map');
  };
  go.onclick = save;
  input.addEventListener('keydown', e => e.key === 'Enter' && save());
}
