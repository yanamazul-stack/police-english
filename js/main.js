import { loadProfile, saveProfile } from './core/storage.js';
import { EPISODES, PLAYABLE_IDS } from './content/season.js';
import { isUnlocked } from './core/progress.js';
import { runEpisode } from './engine/runner.js';
import * as welcome from './screens/welcome.js';
import * as map from './screens/map.js';
import * as casefile from './screens/casefile.js';
import * as parent from './screens/parent.js';
import * as studio from './screens/studio.js';

const app = document.getElementById('app');
let profile = loadProfile();
const store = {
  getProfile: () => profile,
  setProfile: p => { profile = p; saveProfile(p); },
};
const SCREENS = { welcome, map, casefile, parent, studio };

export async function nav(screen, params = {}) {
  window.scrollTo(0, 0);
  if (screen === 'episode') {
    const ep = EPISODES[params.id];
    if (!ep || !(profile.episodes[ep.id] || isUnlocked(profile, PLAYABLE_IDS, ep.id, new Date()))) return nav('map');
    const idx = PLAYABLE_IDS.indexOf(ep.id);
    const knownLettersBefore = PLAYABLE_IDS.slice(0, idx).flatMap(id => EPISODES[id].newLetters);
    const result = await runEpisode(app, ep, { ...store, name: profile.name, knownLettersBefore });
    if (result === 'done') nav('map');
    return;
  }
  (SCREENS[screen] || map).render(app, nav, store);
}

nav(profile.name ? 'map' : 'welcome');
