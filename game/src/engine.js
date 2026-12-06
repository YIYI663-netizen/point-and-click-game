// Gullrock Light — the loop, input, walking, hotspot picking and the cursor.
import { drawHotspotHints, drawScene } from './art.js';
import { activate, misoHint } from './script.js';
import { exitAt, hotspotAt, sceneDef } from './scenes.js';
import { ITEM_NAMES } from './state.js';
import { ensureAudio, playClick, playHorn, startMusicBox, startWind } from './audio.js';

const W = 1280;
const H = 720;

export function createEngine(canvas, dialogueEl, inventoryEl, state, onWin) {
  const ctx = canvas.getContext('2d');
  let hover = null;
  let audioStarted = false;
  let hornPlayed = false;

  function toSceneCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * W,
      y: ((event.clientY - rect.top) / rect.height) * H,
    };
  }

  function startAudioOnce() {
    if (audioStarted) return;
    audioStarted = true;
    ensureAudio();
    if (state.soundOn) {
      startWind();
      startMusicBox();
    }
  }

  function renderInventory() {
    inventoryEl.innerHTML = '';
    if (state.inventory.length === 0) {
      const span = document.createElement('span');
      span.className = 'inv-empty';
      span.textContent = 'Inventory — empty. Click things to pick them up.';
      inventoryEl.appendChild(span);
      return;
    }
    state.inventory.forEach((id, i) => {
      const button = document.createElement('button');
      button.className = 'inv-item' + (state.selected === id ? ' selected' : '');
      button.textContent = `${i + 1} · ${ITEM_NAMES[id] ?? id}`;
      button.addEventListener('click', () => {
        state.selected = state.selected === id ? null : id;
        playClick();
        renderInventory();
      });
      inventoryEl.appendChild(button);
    });
  }

  function renderDialogue() {
    dialogueEl.textContent = state.dialogue;
  }

  function render() {
    renderInventory();
    renderDialogue();
  }

  function useHotspot(hotspot) {
    startAudioOnce();
    playClick();
    if (hotspot.to) {
      state.scene = hotspot.to;
      state.player.x = hotspot.to === 'lamp-room' ? 200 : hotspot.to === 'workshop' ? 640 : hotspot.to === 'cottage' ? 640 : 200;
      state.player.y = sceneDef(state.scene).groundY;
      state.target = null;
      state.dialogue = sceneDef(state.scene).caption;
      render();
      return;
    }
    activate(state, hotspot.id);
    if (state.flags.won && !hornPlayed) {
      hornPlayed = true;
      playHorn();
      if (onWin) onWin();
    }
    render();
  }

  canvas.addEventListener('mousemove', (event) => {
    const p = toSceneCoords(event);
    hover = hotspotAt(state.scene, p.x, p.y);
    const ground = !hover && p.y > sceneDef(state.scene).groundY - 60;
    canvas.style.cursor = hover ? 'pointer' : ground ? 'crosshair' : 'default';
    canvas.title = hover ? hover.label : '';
  });

  canvas.addEventListener('click', (event) => {
    const p = toSceneCoords(event);
    const hotspot = hotspotAt(state.scene, p.x, p.y);
    if (hotspot) {
      // Walk to the hotspot first, then use it — walking answers at once.
      state.target = { x: hotspot.px ?? p.x, y: sceneDef(state.scene).groundY };
      const pending = hotspot;
      const check = setInterval(() => {
        if (!state.target) {
          clearInterval(check);
          useHotspot(pending);
        }
      }, 60);
      setTimeout(() => { clearInterval(check); if (state.target) { state.target = null; useHotspot(pending); } }, 2500);
      return;
    }
    // Clicking the ground walks Wren there.
    startAudioOnce();
    if (p.y > sceneDef(state.scene).groundY - 80) {
      state.target = { x: Math.max(40, Math.min(1240, p.x)), y: sceneDef(state.scene).groundY };
    }
  });

  window.addEventListener('keydown', (event) => {
    const scene = sceneDef(state.scene);
    if (event.key === 'ArrowLeft') state.target = { x: Math.max(40, state.player.x - 90), y: scene.groundY };
    else if (event.key === 'ArrowRight') state.target = { x: Math.min(1240, state.player.x + 90), y: scene.groundY };
    else if (event.key === ' ') {
      event.preventDefault();
      startAudioOnce();
      const near = [...scene.hotspots, ...scene.exits].find((h) => Math.abs((h.px ?? h.x + h.w / 2) - state.player.x) < 220);
      if (near) useHotspot(near);
      else state.dialogue = misoHint(state);
      render();
    } else if (event.key >= '1' && event.key <= '9') {
      const idx = Number(event.key) - 1;
      const id = state.inventory[idx];
      if (id) {
        state.selected = state.selected === id ? null : id;
        playClick();
        render();
      }
    } else if (event.key === 'm' || event.key === 'M') {
      state.soundOn = !state.soundOn;
      state.dialogue = state.soundOn ? 'Sound on.' : 'Sound off. (M toggles it back.)';
      render();
    }
  });

  let last = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    state.time = now / 1000;
    // Walking: ease toward the target, then stop.
    if (state.target) {
      const dx = state.target.x - state.player.x;
      const step = 260 * dt;
      if (Math.abs(dx) <= step) {
        state.player.x = state.target.x;
        state.target = null;
      } else {
        state.player.x += Math.sign(dx) * step;
      }
    }
    drawScene(ctx, state, state.time);
    drawHotspotHints(ctx, state, hover);
    requestAnimationFrame(frame);
  }

  render();
  requestAnimationFrame(frame);
  return { render, renderInventory, renderDialogue };
}
