// Tiny DOM helpers shared by screens and activities.
import { speak } from '../audio/speech.js';

/** h('div', { class: 'x', onclick: fn, html: '<svg…>' }, child, 'text') */
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) if (c != null && c !== false) el.append(c);
  return el;
}

export function bigButton(label, onClick, { variant = 'primary' } = {}) {
  return h('button', { class: `big-btn ${variant}`, type: 'button', onclick: onClick }, label);
}

/** A short spoken instruction in Russian, shown big with a 🔊 repeat button. */
export function instruction(textRu, { speakNow = true } = {}) {
  const bar = h('div', { class: 'instruction' },
    h('button', { class: 'repeat', type: 'button', 'aria-label': 'Повторить', onclick: () => speak(textRu, 'ru') }, '🔊'),
    h('span', {}, textRu));
  if (speakNow) speak(textRu, 'ru');
  return bar;
}

/** Star burst over an element (CSS animation, removes itself). */
export function celebrate(el) {
  const burst = h('div', { class: 'burst' },
    ...Array.from({ length: 12 }, (_, i) => h('span', { style: `--a:${i * 30}deg` }, i % 2 ? '★' : '✦')));
  (el || document.body).append(burst);
  setTimeout(() => burst.remove(), 1200);
}

/** Replace {name} with the child's name. */
export const fill = (text, name) => String(text).replaceAll('{name}', name || '');

export const wait = ms => new Promise(r => setTimeout(r, ms));

/** Resolves when the given button is clicked. */
export const clicked = btn => new Promise(r => btn.addEventListener('click', r, { once: true }));

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
