// Parent-recorded letter sounds, stored in IndexedDB on this computer.
import { letterInfo } from '../content/letters.js';
import { speak } from './speech.js';
import { playBlob } from './recorder.js';

const DB = 'policeEnglish.sounds';
const STORE = 'sounds';

// One shared connection. If IndexedDB never answers (seen in some WebKit
// builds) we give up after 1.5s so a lesson never freezes on a letter sound.
const TIMEOUT_MS = 1500;
let dbPromise = null;
function open() {
  dbPromise ||= new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('IndexedDB timeout')), TIMEOUT_MS);
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => { clearTimeout(timer); resolve(req.result); };
    req.onerror = () => { clearTimeout(timer); reject(req.error); };
  });
  dbPromise.catch(() => { dbPromise = null; });
  return dbPromise;
}

// Runs one request; resolves with the request's result (undefined when nothing found).
async function tx(mode, fn) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const req = fn(t.objectStore(STORE));
    t.oncomplete = () => resolve(req.result);
    t.onerror = () => reject(t.error);
  });
}

export const saveSound = (key, blob) => tx('readwrite', s => s.put(blob, key));
export const deleteSound = key => tx('readwrite', s => s.delete(key));

export async function getSound(key) {
  try {
    const v = await tx('readonly', s => s.get(key));
    return v instanceof Blob ? v : null;
  } catch { return null; }
}

export async function listSounds() {
  try { return (await tx('readonly', s => s.getAllKeys())) || []; } catch { return []; }
}

const toBase64 = blob => new Promise(resolve => {
  const r = new FileReader();
  r.onload = () => resolve(r.result);
  r.readAsDataURL(blob);
});

export async function exportSounds() {
  const out = {};
  for (const key of await listSounds()) out[key] = await toBase64(await getSound(key));
  return new Blob([JSON.stringify({ policeEnglishSounds: 1, sounds: out })], { type: 'application/json' });
}

/** Returns the number of sounds imported; throws on a wrong file. */
export async function importSounds(file) {
  const data = JSON.parse(await file.text());
  if (!data || data.policeEnglishSounds !== 1) throw new Error('not a sounds file');
  let n = 0;
  for (const [key, dataUrl] of Object.entries(data.sounds)) {
    await saveSound(key, await (await fetch(dataUrl)).blob());
    n++;
  }
  return n;
}

/** Pure letter sound: the parent's recording, or "s… as in sun" via TTS. */
export async function playLetterSound(letter) {
  const blob = await getSound(letter);
  if (blob) return playBlob(blob);
  const info = letterInfo(letter);
  return speak(info ? `${letter}... as in ${info.exampleWord}` : letter, 'en');
}

/** Letter name, e.g. "ess". */
export const playLetterName = letter => speak(letter.toUpperCase(), 'en');
