// Gullrock Light — all sound is synthesised with WebAudio: sea wind from
// filtered noise, a small music-box arpeggio, the ship's horn as a low swell,
// soft clicks. No audio files, no network requests.
let ctx = null;
let windNodes = null;
let musicTimer = null;

function ensureCtx() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  return ctx;
}

export function ensureAudio() {
  const c = ensureCtx();
  if (c && c.state === 'suspended') c.resume();
  return c;
}

// Sea wind: looped white noise through a low-pass filter, slowly breathing.
export function startWind() {
  const c = ensureCtx();
  if (!c || windNodes) return;
  const len = c.sampleRate * 2;
  const buffer = c.createBuffer(1, len, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = c.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  const gain = c.createGain();
  gain.gain.value = 0.05;
  const lfo = c.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoGain = c.createGain();
  lfoGain.gain.value = 0.025;
  lfo.connect(lfoGain);
  lfoGain.connect(gain.gain);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(c.destination);
  src.start();
  lfo.start();
  windNodes = { src, lfo };
}

export function stopWind() {
  if (!windNodes) return;
  try { windNodes.src.stop(); windNodes.lfo.stop(); } catch { /* already stopped */ }
  windNodes = null;
}

// A soft click for picking things up and pressing dials.
export function playClick() {
  const c = ensureCtx();
  if (!c) return;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(880, c.currentTime);
  osc.frequency.exponentialRampToValueAtTime(440, c.currentTime + 0.07);
  gain.gain.setValueAtTime(0.12, c.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.09);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start();
  osc.stop(c.currentTime + 0.1);
}

// The Marigold's horn: two low tones swelling together.
export function playHorn() {
  const c = ensureCtx();
  if (!c) return;
  for (const freq of [110, 165]) {
    const osc = c.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = freq;
    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 500;
    const gain = c.createGain();
    gain.gain.setValueAtTime(0.0001, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.16, c.currentTime + 0.6);
    gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 2.4);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    osc.start();
    osc.stop(c.currentTime + 2.5);
  }
}

// A music-box arpeggio: a few bright sine notes, gentle and a little lonely.
const ARPEGGIO = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25];

export function playNote(freq, when, duration = 0.5) {
  const c = ensureCtx();
  if (!c) return;
  const osc = c.createOscillator();
  osc.type = 'sine';
  osc.frequency.value = freq;
  const gain = c.createGain();
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(0.1, when + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(when);
  osc.stop(when + duration + 0.05);
}

export function startMusicBox() {
  const c = ensureCtx();
  if (!c || musicTimer) return;
  let step = 0;
  const tick = () => {
    const now = c.currentTime + 0.05;
    playNote(ARPEGGIO[step % ARPEGGIO.length], now, 0.9);
    step++;
  };
  tick();
  musicTimer = setInterval(tick, 950);
}

export function stopMusicBox() {
  if (musicTimer) clearInterval(musicTimer);
  musicTimer = null;
}
