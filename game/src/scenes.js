// Gullrock Light — the four scenes: hotspots, exits and walkable ground.
// A hotspot is a rectangle in scene coordinates (1280 x 720) with a label.
export const SCENES = {
  'lamp-room': {
    name: 'The Lamp Room',
    caption: 'Top of the tower — the great lamp, cold and dark.',
    groundY: 560,
    exits: [
      { id: 'to-workshop', x: 40, y: 480, w: 120, h: 120, label: 'Down the stair', to: 'workshop' },
    ],
    hotspots: [
      { id: 'lamp', x: 520, y: 90, w: 240, h: 260, label: 'The great lamp', px: 640, py: 420 },
      { id: 'lens', x: 560, y: 170, w: 160, h: 130, label: 'The lens', px: 640, py: 380 },
      { id: 'logbook', x: 880, y: 430, w: 150, h: 90, label: "The keeper's logbook", px: 940, py: 520 },
      { id: 'painting', x: 180, y: 150, w: 170, h: 130, label: 'A painting', px: 265, py: 380 },
    ],
  },
  workshop: {
    name: 'The Workshop',
    caption: 'Oil, rust and the keeper\'s tools.',
    groundY: 560,
    exits: [
      { id: 'to-lamp', x: 40, y: 480, w: 120, h: 120, label: 'Up to the lamp room', to: 'lamp-room' },
      { id: 'to-cottage', x: 1120, y: 480, w: 120, h: 120, label: 'Out to the cottage', to: 'cottage' },
    ],
    hotspots: [
      { id: 'toolbox', x: 480, y: 420, w: 200, h: 110, label: 'Locked toolbox', px: 580, py: 500 },
      { id: 'drum', x: 880, y: 360, w: 160, h: 170, label: 'Rusted oil drum', px: 960, py: 520 },
      { id: 'workbench', x: 300, y: 400, w: 260, h: 130, label: 'Workbench', px: 430, py: 500 },
      { id: 'oilcan-spot', x: 180, y: 330, w: 110, h: 110, label: 'Oil can', px: 235, py: 480 },
    ],
  },
  cottage: {
    name: "The Keeper's Cottage",
    caption: 'Warmth, sardines, and a cat on the good cloth.',
    groundY: 560,
    exits: [
      { id: 'to-workshop', x: 40, y: 480, w: 120, h: 120, label: 'Back to the workshop', to: 'workshop' },
      { id: 'to-jetty', x: 1120, y: 480, w: 120, h: 120, label: 'Out to the jetty', to: 'jetty' },
    ],
    hotspots: [
      { id: 'fireplace', x: 150, y: 300, w: 200, h: 220, label: 'Fireplace', px: 250, py: 520 },
      { id: 'sardines', x: 480, y: 440, w: 130, h: 80, label: 'Tin of sardines', px: 545, py: 520 },
      { id: 'matches', x: 660, y: 440, w: 130, h: 80, label: 'Box of matches', px: 725, py: 520 },
      { id: 'miso', x: 880, y: 470, w: 180, h: 90, label: 'Miso the cat', px: 970, py: 540 },
      { id: 'cloth', x: 880, y: 500, w: 180, h: 60, label: 'Lens cloth', px: 970, py: 540 },
    ],
  },
  jetty: {
    name: 'The Jetty',
    caption: 'Rain, black water, and a ship steering by a light that is not there.',
    groundY: 580,
    exits: [
      { id: 'to-cottage', x: 40, y: 500, w: 120, h: 110, label: 'Back to the cottage', to: 'cottage' },
    ],
    hotspots: [
      { id: 'sea', x: 420, y: 300, w: 460, h: 200, label: 'The sea', px: 650, py: 480 },
      { id: 'jetty-post', x: 240, y: 420, w: 110, h: 120, label: 'Mooring post', px: 295, py: 540 },
      { id: 'lamp', x: 1020, y: 60, w: 180, h: 220, label: 'The lighthouse', px: 1100, py: 420 },
    ],
  },
};

export function sceneDef(id) {
  return SCENES[id];
}

export function hotspotAt(sceneId, x, y) {
  const scene = SCENES[sceneId];
  if (!scene) return null;
  for (const h of [...scene.hotspots, ...scene.exits]) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function exitAt(sceneId, x, y) {
  const scene = SCENES[sceneId];
  if (!scene) return null;
  return scene.exits.find((e) => x >= e.x && x <= e.x + e.w && y >= e.y && y <= e.y + e.h) ?? null;
}
