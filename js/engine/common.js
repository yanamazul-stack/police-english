// Shared building blocks for activities.
import { h, instruction, celebrate, wait, fill } from '../ui/dom.js';
import { speak, stopSpeaking } from '../audio/speech.js';
import { canListen, listen } from '../audio/listen.js';
import { startRecording, playBlob } from '../audio/recorder.js';
import { matches } from '../core/match.js';
import { EPISODES } from '../content/season.js';

// ---------- voices of characters ----------
const VOICE = {
  bug: { pitch: 1.15, rate: 0.95 },
  giga: { pitch: 0.5, rate: 0.8 },
  roach: { pitch: 1.4, rate: 1.05 },
  mosquito: { pitch: 1.9, rate: 1.0 },
  narrator: { pitch: 1, rate: 0.95 },
};

export function say(who, lang, text, name) {
  const v = VOICE[who] || VOICE.narrator;
  return speak(fill(text, name), lang, { rate: lang === 'en' ? v.rate * 0.9 : v.rate, pitch: v.pitch });
}

// ---------- simple sound effects (Web Audio) ----------
let audioCtx;
export function sfx(kind) {
  try {
    audioCtx ||= new (globalThis.AudioContext || globalThis.webkitAudioContext)();
    const t = audioCtx.currentTime;
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.connect(g).connect(audioCtx.destination);
    g.gain.setValueAtTime(0.12, t);
    const plans = {
      ding: () => { o.frequency.setValueAtTime(880, t); o.frequency.setValueAtTime(1320, t + 0.1); g.gain.exponentialRampToValueAtTime(0.001, t + 0.4); return 0.4; },
      boop: () => { o.type = 'triangle'; o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(200, t + 0.2); g.gain.exponentialRampToValueAtTime(0.001, t + 0.25); return 0.25; },
      siren: () => { o.type = 'sawtooth'; g.gain.setValueAtTime(0.05, t);
        for (let i = 0; i < 4; i++) { o.frequency.setValueAtTime(700, t + i * 0.35); o.frequency.linearRampToValueAtTime(1000, t + i * 0.35 + 0.3); }
        g.gain.setValueAtTime(0.05, t + 1.35); g.gain.exponentialRampToValueAtTime(0.001, t + 1.45); return 1.45; },
      pop: () => { o.frequency.setValueAtTime(600, t); o.frequency.exponentialRampToValueAtTime(120, t + 0.12); g.gain.exponentialRampToValueAtTime(0.001, t + 0.15); return 0.15; },
      tada: () => { [523, 659, 784, 1047].forEach((f, i) => o.frequency.setValueAtTime(f, t + i * 0.12)); g.gain.setValueAtTime(0.12, t + 0.5); g.gain.exponentialRampToValueAtTime(0.001, t + 0.8); return 0.8; },
    };
    const dur = (plans[kind] || plans.ding)();
    o.start(t);
    o.stop(t + dur);
  } catch { /* no audio: silent */ }
}

// ---------- layout ----------
export function screen(stage, ...children) {
  stage.innerHTML = '';
  const box = h('div', { class: 'activity' }, ...children);
  stage.append(box);
  return box;
}

export const PRAISE = ['Супер!', 'Отлично!', 'Молодец!', 'Здорово!', 'Ура!', 'Класс!'];
export const praise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];

/**
 * Show options; resolves with 'first' (right on first try), 'second' or 'shown'.
 * Never shows a failure screen: 1st miss → hint + replay, 2nd miss → reveal.
 * options: [{ key, el: HTMLElement }]
 */
export function choose({ options, correctKey, replay, container }) {
  return new Promise(resolve => {
    let misses = 0;
    let done = false;
    const grid = h('div', { class: 'choices' });
    for (const opt of options) {
      const btn = h('button', { class: 'choice', type: 'button' }, opt.el);
      btn.addEventListener('click', async () => {
        if (done) return;
        if (opt.key === correctKey) {
          done = true;
          btn.classList.add('right');
          sfx('ding');
          celebrate(btn);
          speak(praise(), 'ru');
          await wait(1100);
          resolve(misses === 0 ? 'first' : 'second');
          return;
        }
        misses++;
        sfx('boop');
        btn.classList.add('dim');
        if (misses === 1) {
          btn.classList.add('hint');
          await speak('Почти! Послушай ещё раз.', 'ru');
          replay?.();
        } else {
          done = true;
          const right = [...grid.children][options.findIndex(o => o.key === correctKey)];
          right.classList.add('right', 'reveal');
          await speak('Вот правильный ответ!', 'ru');
          await replay?.();
          await wait(900);
          resolve('shown');
        }
      });
      grid.append(btn);
    }
    (container || document.querySelector('.activity')).append(grid);
  });
}

/**
 * "Listen → say it → hear yourself": never grades, never blocks.
 * modelPlay: () => Promise (plays the example). target: text for lenient matching
 * (null for single sounds, which recognition can't handle).
 */
export function speakingMoment(container, { modelPlay, target = null, alternates = [] }) {
  return new Promise(resolve => {
    const status = h('div', { class: 'say-status' }, '');
    const model = h('button', { class: 'icon-btn big', type: 'button', 'aria-label': 'Послушать' }, '🔊');
    const mic = h('button', { class: 'mic-btn', type: 'button' }, '🎤');
    const ok = h('button', { class: 'big-btn green', type: 'button' }, '👍 Готово');
    const row = h('div', { class: 'say-row' }, model, mic, ok);
    const box = h('div', { class: 'speaking' }, instruction('Повтори!', { speakNow: false }), row, status);
    container.append(box);

    let busy = false;
    let closed = false; // after 👍 nothing from this moment may play over the next screen
    const live = fn => (...a) => (closed ? undefined : fn(...a));
    const playModel = live(modelPlay);
    model.addEventListener('click', () => !busy && playModel());
    ok.addEventListener('click', () => { closed = true; stopSpeaking(); box.remove(); resolve(); });

    mic.addEventListener('click', async () => {
      if (busy || closed) return;
      busy = true;
      mic.classList.add('recording');
      status.textContent = 'Говори! 🎙️';
      try {
        let recording = null;
        try { recording = await startRecording(); } catch { recording = null; }
        const timeoutMs = target && target.includes(' ') ? 6500 : 4000;
        const heard = target && canListen() ? listen({ timeoutMs }) : wait(2500).then(() => []);
        const transcripts = await heard;
        const blob = recording ? await recording.stop() : null;
        mic.classList.remove('recording');
        if (closed) return;
        const good = target && matches(transcripts, target, alternates);
        status.textContent = good ? `${praise()} Я тебя понял! ⭐` : (recording ? 'Послушаем, как ты сказал:' : 'Молодец! 👏');
        if (good) { sfx('ding'); celebrate(mic); }
        if (blob) {
          await playBlob(blob);
          if (closed) return;
          await wait(300);
          if (closed) return;
          status.textContent = 'А теперь пример:';
          await playModel();
          if (closed) return;
          status.textContent = good ? '⭐ Здорово!' : 'Хочешь ещё раз? Или жми 👍';
        }
        ok.classList.add('pulse');
      } finally {
        mic.classList.remove('recording');
        busy = false;
      }
    });

    speak('Послушай и повтори!', 'ru').then(playModel);
  });
}

// ---------- lookups across all episodes ----------
export function allWords() {
  const map = new Map();
  for (const ep of Object.values(EPISODES)) for (const w of ep.words) map.set(w.en, w);
  return [...map.values()];
}

export function readPicture(word) {
  for (const ep of Object.values(EPISODES)) if (ep.readPics?.[word]) return ep.readPics[word];
  return null;
}

export function allPictureKeys() {
  const keys = new Set(allWords().map(w => w.pic));
  for (const ep of Object.values(EPISODES)) Object.values(ep.readPics || {}).forEach(k => keys.add(k));
  return [...keys];
}
