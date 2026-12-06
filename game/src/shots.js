// Gullrock Light — screenshot staging: when the page loads with a shot query
// parameter naming one of cover, workshop, jetty or ending, jump straight into
// that staged scene. This exists only so screenshots can be taken deterministically.
import { giveItem, say } from './state.js';

export const SHOT_STAGES = ['cover', 'workshop', 'jetty', 'ending'];

export function applyShot(state, query) {
  const shot = new URLSearchParams(query).get('shot');
  if (!shot || !SHOT_STAGES.includes(shot)) return null;
  if (shot === 'cover') {
    state.scene = 'lamp-room';
    state.player.x = 560;
    state.player.y = 560;
    giveItem(state, 'oilCan');
    giveItem(state, 'cloth');
    state.flags.fedMiso = true;
    say(state, 'Storm night. The great lamp is dead, and the Marigold rounds the point at dawn. Miso: "Oil in her belly, a clean lens, a dry flame — the keeper\'s way."');
  } else if (shot === 'workshop') {
    state.scene = 'workshop';
    state.player.x = 620;
    state.player.y = 560;
    giveItem(state, 'wrench');
    giveItem(state, 'oilCan');
    state.flags.readLogbook = true;
    state.flags.sawPainting = true;
    state.flags.toolboxOpen = true;
    say(state, 'The dials click round to 1-8-7-4… and the toolbox springs open. Inside: the keeper\'s wrench.');
  } else if (shot === 'jetty') {
    state.scene = 'jetty';
    state.player.x = 700;
    state.player.y = 580;
    giveItem(state, 'matches');
    giveItem(state, 'oilCan');
    state.flags.fedMiso = true;
    say(state, 'Rain on black water. Far off, the Marigold\'s horn — low, patient, lost. She steers by a light that is not there.');
  } else if (shot === 'ending') {
    state.scene = 'lamp-room';
    state.player.x = 560;
    state.player.y = 560;
    giveItem(state, 'oilCan');
    giveItem(state, 'matches');
    state.flags.fedMiso = true;
    state.flags.lampFilled = true;
    state.flags.lensClean = true;
    state.flags.matchesDry = true;
    state.flags.lampLit = true;
    state.flags.won = true;
    say(state, 'The great lamp wakes, the beam sweeps out over the sea, and far off the Marigold answers with her horn. Dawn breaks over Gullrock.');
  }
  return shot;
}
