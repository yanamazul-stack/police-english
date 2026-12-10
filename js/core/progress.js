// Pure progress logic. Every function returns a new profile or a value and
// never changes its input.
import { localDayKey } from './dates.js';

const HISTORY = 5;

function withItem(profile, itemId, change) {
  const old = profile.items[itemId] || { history: [], seen: null, introduced: true };
  return { ...profile, items: { ...profile.items, [itemId]: change(old) } };
}

export function recordAnswer(profile, itemId, correct, now) {
  return withItem(profile, itemId, old => ({
    history: [...old.history, !!correct].slice(-HISTORY),
    seen: localDayKey(now),
    introduced: true,
  }));
}

export function introduce(profile, itemIds, now) {
  return itemIds.reduce(
    (p, id) => (p.items[id] ? p : withItem(p, id, () => ({ history: [], seen: localDayKey(now), introduced: true }))),
    profile,
  );
}

export function itemStatus(profile, itemId) {
  const item = profile.items[itemId];
  if (!item) return 'new';
  const h = item.history;
  if (h.length >= 3 && h.slice(-3).every(Boolean)) return 'mastered';
  if (h.filter(x => !x).length >= 2) return 'weak';
  return 'learning';
}

const RANK = { weak: 0, learning: 1, mastered: 2 };

export function reviewQueue(profile, n, exclude = []) {
  return Object.keys(profile.items)
    .filter(id => profile.items[id].introduced && !exclude.includes(id))
    .sort((a, b) =>
      RANK[itemStatus(profile, a)] - RANK[itemStatus(profile, b)] ||
      String(profile.items[a].seen).localeCompare(String(profile.items[b].seen)) ||
      a.localeCompare(b))
    .slice(0, n);
}

export function completeEpisode(profile, episodeId, now) {
  if (profile.episodes[episodeId]) return profile; // keep the first completion day
  return { ...profile, episodes: { ...profile.episodes, [episodeId]: { completedOn: localDayKey(now) } } };
}

export function setOverride(profile, episodeId) {
  return { ...profile, overrides: { ...profile.overrides, [episodeId]: true } };
}

export function isUnlocked(profile, episodeIds, episodeId, now) {
  const i = episodeIds.indexOf(episodeId);
  if (i < 0) return false;
  if (i === 0 || profile.episodes[episodeId] || profile.overrides[episodeId]) return true;
  const prev = profile.episodes[episodeIds[i - 1]];
  return !!prev && prev.completedOn < localDayKey(now);
}
