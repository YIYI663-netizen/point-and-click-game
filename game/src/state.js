// Gullrock Light — game state: current scene, inventory, story flags, Miso's memory.
// Pure data, no DOM access, so the puzzle logic can be tested headlessly.
export const SCENE_IDS = ['lamp-room', 'workshop', 'cottage', 'jetty'];

export function createState() {
  return {
    scene: 'lamp-room',
    // Wren's position in scene coordinates (0..1280, 0..720).
    player: { x: 640, y: 560 },
    target: null,
    inventory: [],
    selected: null,
    dialogue: 'Storm night. The great lamp is dead, and the Marigold rounds the point at dawn.',
    flags: {
      readLogbook: false,
      sawPainting: false,
      toolboxOpen: false,
      drumOpen: false,
      lampFilled: false,
      lensClean: false,
      matchesDry: false,
      fedMiso: false,
      lampLit: false,
      won: false,
      hornHeard: false,
    },
    // Everything Miso has seen you do, in order — she remembers.
    misoMemory: [],
    soundOn: true,
    time: 0,
    rainSeed: 7,
  };
}

export const ITEM_NAMES = {
  sardines: 'Tin of sardines',
  matches: 'Box of matches',
  cloth: 'Lens cloth',
  wrench: 'Wrench',
  oilCan: 'Oil can',
};

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
  return state.inventory;
}

export function takeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
}

export function remember(state, deed) {
  if (!state.misoMemory.includes(deed)) state.misoMemory.push(deed);
}

export function say(state, line) {
  state.dialogue = line;
  return line;
}

// Progress as a number 0..1, for pacing and for Miso's hints.
export function progress(state) {
  const f = state.flags;
  const steps = [f.readLogbook, f.sawPainting, f.toolboxOpen, f.drumOpen, f.lampFilled, f.fedMiso, f.lensClean, f.matchesDry, f.lampLit];
  return steps.filter(Boolean).length / steps.length;
}
