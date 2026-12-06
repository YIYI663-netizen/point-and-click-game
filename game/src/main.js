// Gullrock Light — boot: create the state, stage any screenshot shot, wire the
// engine to the canvas, dialogue line and inventory strip, and expose a small
// handle for play-testing (window.__game).
import { createEngine } from './engine.js';
import { applyShot } from './shots.js';
import { createState } from './state.js';

const state = createState();
const canvas = document.getElementById('game');
const dialogueEl = document.getElementById('dialogue');
const inventoryEl = document.getElementById('inventory');

applyShot(state, window.location.search);

const engine = createEngine(canvas, dialogueEl, inventoryEl, state, () => {
  document.body.classList.add('won');
});

window.__game = {
  state,
  engine,
  version: 'gullrock-light-1.0',
};
