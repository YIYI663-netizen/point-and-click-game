// Gullrock Light — story script, puzzle logic, dialogue lines and Miso's memory.
// Pure functions over the state object: no DOM, no audio, no canvas here.
import { giveItem, hasItem, remember, say } from './state.js';

export const PAINTING_DATE = '1874';

// Miso the lighthouse cat. Her hints change with what you have already done —
// she remembers everything, and she tells you so.
export function misoHint(state) {
  const f = state.flags;
  if (f.won) return 'Miso: Purr. The beam is out, the ship is safe. You did it the keeper\'s way, Wren.';
  if (f.lampLit) return 'Miso: The light is lit! Listen — the Marigold is answering.';
  if (!f.fedMiso) return 'Miso: Mrrp. I am sitting on the good cloth, and I am not moving for nothing. (She eyes the sardines.)';
  if (!f.readLogbook) return 'Miso: You read the keeper\'s logbook yet? He wrote everything down. He always did.';
  if (!f.sawPainting) return 'Miso: The painting over the bench — the keeper painted the year into it. Look properly.';
  if (!f.toolboxOpen) return 'Miso: Four wheels on the toolbox. The year you found opens it. I watched him do it a hundred times.';
  if (!f.drumOpen) return 'Miso: The drum is rusted shut. The wrench in the toolbox will persuade it.';
  if (!f.lampFilled) return 'Miso: Oil in her belly first. The can, the drum, the lamp — in that order.';
  if (!f.lensClean) return 'Miso: The lens is filthy. Wipe it with my cloth — gently, mind.';
  if (!f.matchesDry) return 'Miso: Those matches are soaked through. Dry them by the cottage fire first.';
  return 'Miso: Clean lens, full lamp, dry match. Strike it, Wren. Dawn is coming.';
}

// Examine a hotspot. Returns the dialogue line shown.
export function examine(state, hotspotId) {
  const f = state.flags;
  switch (hotspotId) {
    case 'logbook':
      f.readLogbook = true;
      remember(state, 'read the logbook');
      return say(state, 'Logbook, in the keeper\'s hand: "Oil in her belly, a clean lens, a dry flame. The year we raised her hides where she is painted."');
    case 'painting':
      f.sawPainting = true;
      remember(state, 'found the painted year');
      if (f.readLogbook) return say(state, 'The painting of the lighthouse — and worked into the waves, the year 1874. That must be the toolbox combination.');
      return say(state, 'A painting of the lighthouse, waves worked into the frame. Something about the year it was raised… the logbook may say more.');
    case 'lamp':
      if (f.won) return say(state, 'The great lamp burns steady, sweeping the sea. The Marigold is safe.');
      if (!f.lampFilled) return say(state, 'The great lamp, cold and dark. Her belly is empty — she needs oil first.');
      if (!f.lensClean) return say(state, 'Oil in her belly, but the lens is smeared with salt and soot. Clean it before you strike a light.');
      if (!f.matchesDry) return say(state, 'The lamp is oiled and the lens is clean. But your matches are damp — dry them at the cottage fire.');
      return say(state, 'Everything is ready: oil, clean lens, dry matches. Strike a match on the lamp.');
    case 'lens':
      if (f.lensClean) return say(state, 'The lens gleams. Every facet catches the lamplight.');
      return say(state, 'The lens is filmed with salt. It needs the lens cloth — and the cloth is under Miso.');
    case 'toolbox':
      if (f.toolboxOpen) return say(state, 'The toolbox stands open, empty now. The wrench did its work.');
      if (f.sawPainting) {
        f.toolboxOpen = true;
        remember(state, 'opened the toolbox with 1874');
        giveItem(state, 'wrench');
        return say(state, 'The dials click round to 1-8-7-4… and the toolbox springs open. Inside: the keeper\'s wrench. Taken.');
      }
      return say(state, 'A locked toolbox, four little wheels. A four-digit combination. The keeper must have written the number down somewhere.');
    case 'drum':
      if (f.drumOpen) return say(state, 'The oil drum stands open, dark oil inside. The can drinks from it.');
      return say(state, 'A rusted oil drum. The lid will not budge by hand — it needs the wrench.');
    case 'workbench':
      return say(state, 'The workbench: rags, a bent nail, the keeper\'s pencil stubs. He kept everything in its place.');
    case 'oilcan-spot':
      if (hasItem(state, 'oilCan')) return say(state, 'Your oil can, empty for now. Fill it at the drum.');
      giveItem(state, 'oilCan');
      return say(state, 'An oil can, hanging by the bench. Taken — the lamp will need it.');
    case 'fireplace':
      if (f.matchesDry) return say(state, 'The fire crackles, warm and dry. Your matches are dry now.');
      return say(state, 'The cottage fire, banked low but alive. Damp things dry here — like those matches.');
    case 'sardines':
      if (hasItem(state, 'sardines')) return say(state, 'You already have the sardines. Miso can smell them from here.');
      giveItem(state, 'sardines');
      return say(state, 'A tin of sardines, Miso\'s favourite. Taken. Somewhere nearby, a cat pretends not to notice.');
    case 'matches':
      if (hasItem(state, 'matches')) return say(state, 'You already have the matches. They are damp — the fireplace will dry them.');
      giveItem(state, 'matches');
      return say(state, 'A box of matches — but the cardboard is soft with damp. They will never strike like this. The fireplace, first.');
    case 'miso':
      if (f.fedMiso) return say(state, misoHint(state));
      return say(state, 'Miso, curled tight on the lens cloth. She opens one eye. "Mrrp." She is not moving. She is waiting for something fishy.');
    case 'cloth':
      if (hasItem(state, 'cloth')) return say(state, 'The lens cloth, soft and clean. The lens is waiting.');
      if (!f.fedMiso) return say(state, 'The lens cloth — under Miso. She will not move until she is fed. Sardines, Wren.');
      giveItem(state, 'cloth');
      remember(state, 'took the lens cloth');
      return say(state, 'Miso stretches, yawns, and steps aside with great dignity. The lens cloth is yours.');
    case 'sea':
      if (!f.hornHeard) {
        f.hornHeard = true;
        return say(state, 'Rain on black water. Far off, the Marigold\'s horn — low, patient, lost. She steers by a light that is not there.');
      }
      return say(state, 'The sea heaves under the rain. Dawn is not far off now.');
    case 'jetty-post':
      return say(state, 'A mooring post, slick with rain. The keeper tied the rowboat here on calm nights.');
    case 'stairs-down':
      return say(state, 'The winding stair down to the workshop. Mind the step that creaks.');
    case 'door-cottage':
      return say(state, 'The cottage door, salt-swollen in its frame. Warmth and Miso inside.');
    default:
      return say(state, 'Nothing more to see there.');
  }
}

// Use an inventory item on a hotspot. Returns the dialogue line shown.
export function useOn(state, itemId, hotspotId) {
  const f = state.flags;
  if (!hasItem(state, itemId)) return say(state, `You do not have that.`);
  switch (`${itemId}@${hotspotId}`) {
    case 'sardines@miso':
    case 'sardines@cloth':
      f.fedMiso = true;
      remember(state, 'fed Miso the sardines');
      state.inventory = state.inventory.filter((x) => x !== 'sardines');
      return say(state, 'You open the tin. Miso uncurls, eats daintily, then butts your hand. "Mrrp. Very well. I shall come with you — someone must supervise." She follows you now, and she remembers everything.');
    case 'wrench@drum':
      if (f.drumOpen) return say(state, 'The drum is already open.');
      f.drumOpen = true;
      remember(state, 'freed the oil drum with the wrench');
      return say(state, 'The wrench bites, the rust gives, and the drum lid groans open. Dark oil glints inside.');
    case 'oilCan@drum':
      if (!f.drumOpen) return say(state, 'The drum is rusted shut. Free it with the wrench first.');
      if (f.lampFilled) return say(state, 'The lamp is already full.');
      f.lampFilled = false;
      state.flags.oilInCan = true;
      remember(state, 'filled the oil can');
      return say(state, 'You dip the can and it fills, heavy and sweet-smelling. Oil for the lamp.');
    case 'oilCan@lamp':
      if (!state.flags.oilInCan) return say(state, 'The can is empty. Fill it at the oil drum first.');
      if (f.lampFilled) return say(state, 'The lamp is already full of oil.');
      f.lampFilled = true;
      state.flags.oilInCan = false;
      remember(state, 'filled the lamp with oil');
      return say(state, 'You pour, slow and steady. Oil in her belly — the keeper\'s first rule, done.');
    case 'cloth@lens':
    case 'cloth@lamp':
      if (f.lensClean) return say(state, 'The lens is already clean.');
      f.lensClean = true;
      remember(state, 'cleaned the lens');
      return say(state, 'You wipe, round and round, until the lens shines like still water. A clean lens — the keeper\'s second rule.');
    case 'matches@fireplace':
      if (f.matchesDry) return say(state, 'The matches are already dry.');
      f.matchesDry = true;
      remember(state, 'dried the matches at the fire');
      return say(state, 'You lay the matches by the fire until the cardboard stiffens and the heads are dry. They will strike now.');
    case 'matches@lamp':
      if (!f.lampFilled) return say(state, 'Strike a match now and it burns for nothing — the lamp has no oil. Fill her first.');
      if (!f.lensClean) return say(state, 'The lens is still filmed with salt. Light would scatter and die. Clean it first.');
      if (!f.matchesDry) return say(state, 'The match hisses and dies, damp through. Dry them at the cottage fireplace first.');
      f.lampLit = true;
      f.won = true;
      remember(state, 'lit the lamp');
      return say(state, 'The match catches — a dry flame, the keeper\'s third rule. The great lamp wakes, the beam sweeps out over the sea, and far off the Marigold answers with her horn. Dawn breaks over Gullrock. You did it.');
    default:
      return say(state, misoHint(state));
  }
}

// Clicking a hotspot with no item selected: examine it, or pick it up where that applies.
export function activate(state, hotspotId) {
  if (state.selected) {
    const item = state.selected;
    state.selected = null;
    return useOn(state, item, hotspotId);
  }
  return examine(state, hotspotId);
}

// The full puzzle chain, as a scripted playthrough — used by the maker's logic test.
export function playthrough(state) {
  const lines = [];
  lines.push(examine(state, 'logbook'));
  lines.push(examine(state, 'painting'));
  lines.push(examine(state, 'toolbox'));
  lines.push(examine(state, 'oilcan-spot'));
  lines.push(useOn(state, 'wrench', 'drum'));
  lines.push(useOn(state, 'oilCan', 'drum'));
  lines.push(examine(state, 'sardines'));
  lines.push(useOn(state, 'sardines', 'miso'));
  lines.push(examine(state, 'cloth'));
  lines.push(examine(state, 'matches'));
  lines.push(useOn(state, 'matches', 'fireplace'));
  lines.push(useOn(state, 'oilCan', 'lamp'));
  lines.push(useOn(state, 'cloth', 'lens'));
  lines.push(useOn(state, 'matches', 'lamp'));
  return lines;
}
