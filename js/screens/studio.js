import { h } from '../ui/dom.js';
import { speak } from '../audio/speech.js';
import { startRecording, playBlob } from '../audio/recorder.js';
import { saveSound, getSound, listSounds, deleteSound, exportSounds, importSounds } from '../audio/soundbank.js';
import { LETTERS } from '../content/letters.js';
import { EPISODES, PLAYABLE_IDS } from '../content/season.js';

const NEEDED = PLAYABLE_IDS.flatMap(id => EPISODES[id].newLetters);

export async function render(app, nav) {
  let saved = new Set(await listSounds());
  const counter = h('div', { class: 'studio-count' });
  const msg = h('div', { class: 'note' });
  const updateCount = () => {
    const n = NEEDED.filter(l => saved.has(l)).length;
    counter.textContent = `Записано для эпизодов 1–3: ${n} из ${NEEDED.length}`;
    counter.classList.toggle('ok', n === NEEDED.length);
  };

  const row = info => {
    const L = info.letter;
    let draft = null;
    const state = h('span', { class: 'rec-state' });
    const refresh = () => { state.textContent = saved.has(L) ? '✔ сохранено' : (draft ? 'черновик' : '—'); };
    const rec = h('button', { class: 'small-btn', type: 'button' }, '● Записать');
    const play = h('button', { class: 'small-btn', type: 'button' }, '▶ Слушать');
    const keep = h('button', { class: 'small-btn green-btn', type: 'button' }, '✔ Оставить');
    const del = h('button', { class: 'small-btn', type: 'button', title: 'Удалить' }, '🗑');
    let stopNow = null; // set while recording
    rec.onclick = async () => {
      if (stopNow) { stopNow(); return; }
      let r;
      try { r = await startRecording(); } catch {
        msg.textContent = 'Нет доступа к микрофону. Разрешите микрофон в настройках браузера.';
        return;
      }
      rec.textContent = '■ Стоп'; rec.classList.add('recording');
      await new Promise(res => { stopNow = res; setTimeout(res, 4000); });
      stopNow = null;
      draft = await r.stop();
      rec.textContent = '● Записать'; rec.classList.remove('recording');
      refresh();
      await playBlob(draft);
    };
    play.onclick = async () => { const b = draft || await getSound(L); if (b) playBlob(b); };
    keep.onclick = async () => { if (!draft) return; await saveSound(L, draft); saved.add(L); draft = null; refresh(); updateCount(); };
    del.onclick = async () => { await deleteSound(L); saved.delete(L); refresh(); updateCount(); };
    refresh();
    const needed = NEEDED.includes(L);
    return h('tr', { class: needed ? 'needed' : info.later ? 'later' : '' },
      h('td', { class: 'st-letter' }, L), h('td', {}, info.sound),
      h('td', {}, info.guideRu, needed ? h('div', { class: 'need-tag' }, 'Нужно для эпизодов 1–3') : info.later ? h('div', { class: 'later-tag' }, 'позже') : null),
      h('td', {}, h('button', { class: 'small-btn', type: 'button', onclick: () => speak(info.exampleWord, 'en') }, `🔊 ${info.exampleWord}`)),
      h('td', { class: 'rec-btns' }, rec, play, keep, del, state));
  };

  const fileIn = h('input', { type: 'file', accept: 'application/json', class: 'hidden' });
  fileIn.onchange = async () => {
    try {
      const n = await importSounds(fileIn.files[0]);
      saved = new Set(await listSounds());
      msg.textContent = `Загружено звуков: ${n}`;
      render(app, nav);
    } catch { msg.textContent = 'Это не файл со звуками.'; }
  };
  const exportBtn = h('button', { class: 'small-btn', type: 'button', onclick: async () => {
    const a = h('a', { href: URL.createObjectURL(await exportSounds()), download: 'police-english-sounds.json' });
    a.click();
  } }, '⬇ Сохранить копию звуков');
  const importBtn = h('button', { class: 'small-btn', type: 'button', onclick: () => fileIn.click() }, '⬆ Загрузить звуки');

  const ordered = [...LETTERS].sort((a, b) => NEEDED.includes(b.letter) - NEEDED.includes(a.letter));
  app.innerHTML = '';
  app.append(h('div', { class: 'parent studio' },
    h('header', { class: 'map-top' },
      h('button', { class: 'big-btn ghost', type: 'button', onclick: () => nav('parent') }, '◀ Назад'),
      h('h1', {}, '🎙️ Студия звуков')),
    h('p', {}, 'Нажмите «Записать», произнесите ', h('b', {}, 'только звук'), ' (не название буквы!), нажмите «Стоп». Послушайте и нажмите «Оставить». ',
      'Пример: буква s — это длинное «ссс», а не «эс». Короткие звуки (t, p) — без «э» после: «т», а не «тэ».'),
    counter, msg, h('div', { class: 'row left' }, exportBtn, importBtn, fileIn),
    h('table', { class: 'progress studio-table' }, ...ordered.map(row))));
  updateCount();
}
