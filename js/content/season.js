import c1e1 from './episodes/c1e1.js';
import c1e2 from './episodes/c1e2.js';
import c1e3 from './episodes/c1e3.js';

export const EPISODES = { c1e1, c1e2, c1e3 };
export const PLAYABLE_IDS = Object.keys(EPISODES);

const placeholders = (caseNo, count, from = 1) =>
  Array.from({ length: count - from + 1 }, (_, i) => ({
    id: `c${caseNo}e${from + i}`,
    titleRu: 'Скоро',
    playable: false,
  }));

const playable = ep => ({ id: ep.id, titleRu: ep.titleRu, playable: true });

// ~120 lessons over ~6 months (spec §8).
export const SEASON = [
  { case: 1, titleRu: 'Украденные буквы', titleEn: 'The Stolen Letters',
    episodes: [playable(c1e1), playable(c1e2), playable(c1e3), ...placeholders(1, 25, 4)] },
  { case: 2, titleRu: 'Секретный код', titleEn: 'The Secret Code', episodes: placeholders(2, 25) },
  { case: 3, titleRu: 'Великий побег', titleEn: 'The Great Escape', episodes: placeholders(3, 40) },
  { case: 4, titleRu: 'Последний план Гиги', titleEn: "Giga's Last Plan", episodes: placeholders(4, 30) },
];
