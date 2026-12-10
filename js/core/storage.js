export const STORAGE_KEY = 'policeEnglish.profile';
const VERSION = 1;

export function freshProfile() {
  return { version: VERSION, name: '', items: {}, episodes: {}, overrides: {}, badges: [] };
}

/** Load the saved profile; anything unreadable or outdated gives a fresh one. */
export function loadProfile(store = globalThis.localStorage) {
  let data;
  try {
    data = JSON.parse(store.getItem(STORAGE_KEY));
  } catch {
    return freshProfile();
  }
  if (!data || typeof data !== 'object' || Array.isArray(data) || data.version !== VERSION) {
    return freshProfile();
  }
  const fresh = freshProfile();
  const out = { ...fresh };
  for (const key of Object.keys(fresh)) {
    if (key in data && typeof data[key] === typeof fresh[key] && Array.isArray(data[key]) === Array.isArray(fresh[key])) {
      out[key] = data[key];
    }
  }
  return out;
}

export function saveProfile(profile, store = globalThis.localStorage) {
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Storage full or blocked: keep playing, progress just isn't saved.
  }
}
