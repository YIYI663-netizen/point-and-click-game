// Gullrock Light — all the painting: backdrops, character, items, rain, lamp glow.
// Everything is drawn in code on a canvas: layered gradients, strong silhouettes,
// rain streaks, a flickering warm lamp glow against deep blues. No external images.
import { SCENES } from './scenes.js';

function gradient(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [t, c] of stops) g.addColorStop(t, c);
  return g;
}

function sky(ctx, lit) {
  ctx.fillStyle = gradient(ctx, 0, 0, 0, 720, lit
    ? [[0, '#f7c873'], [0.45, '#e08a4e'], [0.7, '#274b73'], [1, '#0d2138']]
    : [[0, '#060d1d'], [0.55, '#0d2138'], [1, '#16324f']]);
  ctx.fillRect(0, 0, 1280, 720);
}

function stars(ctx, t) {
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  for (let i = 0; i < 40; i++) {
    const x = (i * 173 + 41) % 1280;
    const y = (i * 97 + 23) % 260;
    const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * 0.7 + i));
    ctx.globalAlpha = tw * 0.8;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
}

function rain(ctx, t, seed) {
  ctx.strokeStyle = 'rgba(180,205,235,0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i < 90; i++) {
    const x = ((i * 137 + seed * 53 + t * 320) % 1400) - 60;
    const y = ((i * 89 + t * 520) % 760) - 20;
    ctx.moveTo(x, y);
    ctx.lineTo(x - 8, y + 22);
  }
  ctx.stroke();
}

// Wren, apprentice keeper: a small hooded silhouette with a lantern-red scarf.
export function drawWren(ctx, x, y, t, walking) {
  const bob = walking ? Math.sin(t * 10) * 3 : Math.sin(t * 2) * 1;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.fillStyle = '#1b2b45';
  ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-11, -58); ctx.lineTo(11, -58); ctx.lineTo(16, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#24385c';
  ctx.beginPath(); ctx.arc(0, -66, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1b2b45';
  ctx.beginPath(); ctx.moveTo(-14, -64); ctx.quadraticCurveTo(0, -86, 14, -64); ctx.lineTo(10, -56); ctx.lineTo(-10, -56); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(-12, -52, 24, 5);
  ctx.fillStyle = '#f4d35e';
  ctx.beginPath(); ctx.arc(16, -30, 4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// Miso, the lighthouse cat: a curled dark shape with two pale ears and one open eye.
export function drawMiso(ctx, x, y, t, following) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#20242e';
  ctx.beginPath(); ctx.ellipse(0, -8, 30, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(26, -16, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4d35e';
  ctx.beginPath(); ctx.moveTo(18, -24); ctx.lineTo(22, -32); ctx.lineTo(26, -24); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(28, -25); ctx.lineTo(32, -33); ctx.lineTo(35, -24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath(); ctx.arc(29, -16, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#20242e';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(-24, -6, 14, Math.PI * 0.6, Math.PI * 1.5); ctx.stroke();
  ctx.restore();
}

function lampGlow(ctx, cx, cy, t, lit) {
  const flicker = lit ? 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 3.7) : 0.12;
  const r = lit ? 320 : 120;
  const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
  g.addColorStop(0, `rgba(255,214,120,${0.85 * flicker})`);
  g.addColorStop(0.4, `rgba(255,170,60,${0.35 * flicker})`);
  g.addColorStop(1, 'rgba(255,170,60,0)');
  ctx.fillStyle = g;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  if (lit) {
    ctx.save();
    ctx.globalAlpha = 0.5 * flicker;
    ctx.fillStyle = '#ffe9a8';
    const ang = (t * 0.25) % (Math.PI * 2);
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(900, -46); ctx.lineTo(900, 46); ctx.closePath(); ctx.fill();
    ctx.rotate(Math.PI);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(900, -46); ctx.lineTo(900, 46); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}

function drawLampRoom(ctx, state, t) {
  sky(ctx, state.flags.won);
  stars(ctx, t);
  ctx.fillStyle = '#0a1526';
  ctx.fillRect(0, 470, 1280, 250);
  // Tower walls and window.
  ctx.fillStyle = '#12263f';
  ctx.fillRect(60, 60, 1160, 430);
  ctx.fillStyle = '#0d1d33';
  ctx.fillRect(90, 90, 1100, 380);
  // Painting on the wall: the lighthouse as the keeper painted her, year in the waves.
  ctx.fillStyle = '#6b4f2a';
  ctx.fillRect(180, 150, 170, 130);
  ctx.fillStyle = '#274b73';
  ctx.fillRect(190, 160, 150, 110);
  ctx.fillStyle = '#e8e0c8';
  ctx.beginPath(); ctx.moveTo(258, 260); ctx.lineTo(264, 180); ctx.lineTo(276, 180); ctx.lineTo(282, 260); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(260, 176, 20, 8);
  ctx.fillStyle = '#f4d35e';
  ctx.beginPath(); ctx.arc(270, 172, 9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(232,224,200,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(200, 262); ctx.quadraticCurveTo(230, 250, 260, 262); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(280, 262); ctx.quadraticCurveTo(310, 250, 330, 262); ctx.stroke();
  ctx.fillStyle = '#e8e0c8';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('1874', 228, 262);
  // The great lamp: brass frame, glass lens, warm heart, domed cap and base.
  lampGlow(ctx, 640, 235, t, state.flags.lampLit);
  ctx.fillStyle = '#5c4718';
  ctx.beginPath(); ctx.moveTo(560, 130); ctx.lineTo(640, 96); ctx.lineTo(720, 130); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a6d2f';
  ctx.fillRect(560, 130, 160, 200);
  ctx.fillRect(540, 330, 200, 18);
  ctx.fillStyle = state.flags.lensClean ? 'rgba(190,225,255,0.85)' : 'rgba(140,160,150,0.75)';
  ctx.fillRect(580, 150, 120, 160);
  ctx.strokeStyle = '#5c4718';
  ctx.lineWidth = 5;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(580 + i * 30, 150); ctx.lineTo(580 + i * 30, 310); ctx.stroke(); }
  if (state.flags.lampLit) {
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath(); ctx.arc(640, 230, 34, 0, Math.PI * 2); ctx.fill();
  }
  // Logbook on its lectern.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(880, 430, 150, 90);
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(895, 415, 120, 30);
  ctx.strokeStyle = '#4a3220';
  ctx.beginPath(); ctx.moveTo(955, 415); ctx.lineTo(955, 445); ctx.stroke();
  // Floor boards.
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  for (let y = 500; y < 720; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); }
  drawWren(ctx, state.player.x, state.player.y, t, !!state.target);
  if (state.flags.fedMiso) drawMiso(ctx, state.player.x - 70, state.player.y + 8, t, true);
}

function drawWorkshop(ctx, state, t) {
  sky(ctx, false);
  ctx.fillStyle = '#131a24';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#1d2836';
  ctx.fillRect(0, 380, 1280, 340);
  // Window with rain — the rain stays inside the window frame.
  ctx.fillStyle = '#0d2138';
  ctx.fillRect(980, 80, 220, 180);
  ctx.fillStyle = '#f4d35e';
  ctx.beginPath(); ctx.arc(1150, 120, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.fillRect(1010, 110, 2, 2);
  ctx.fillRect(1040, 200, 2, 2);
  ctx.fillRect(1100, 220, 2, 2);
  ctx.save();
  ctx.beginPath(); ctx.rect(980, 80, 220, 180); ctx.clip();
  rain(ctx, t, state.rainSeed);
  ctx.restore();
  // Workbench, clear of the toolbox.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(240, 430, 200, 26);
  ctx.fillRect(260, 456, 18, 90);
  ctx.fillRect(402, 456, 18, 90);
  ctx.fillStyle = '#8a6d2f';
  ctx.fillRect(300, 400, 90, 14);
  // Oil can hanging on the wall.
  if (!state.inventory.includes('oilCan') && !state.flags.lampFilled) {
    ctx.fillStyle = '#b08d2e';
    ctx.fillRect(180, 360, 60, 70);
    ctx.fillRect(225, 340, 30, 12);
  }
  // Locked toolbox with four dials; open, its lid stands up and the dials are gone.
  ctx.fillStyle = state.flags.toolboxOpen ? '#5c4718' : '#3a2c14';
  ctx.fillRect(480, 430, 200, 100);
  if (state.flags.toolboxOpen) {
    ctx.fillStyle = '#6e5220';
    ctx.fillRect(480, 380, 200, 50);
    ctx.fillStyle = '#1b2b45';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('OPEN', 552, 470);
  } else {
    ctx.fillStyle = '#d8c690';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.arc(520 + i * 40, 480, 13, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#1b2b45';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('1 8 7 4', 516, 484);
  }
  // Rusted oil drum.
  ctx.fillStyle = state.flags.drumOpen ? '#5e3a1e' : '#6e4526';
  ctx.beginPath(); ctx.ellipse(960, 530, 80, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(880, 380, 160, 150);
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(880, 420, 160, 10);
  ctx.fillRect(880, 470, 160, 10);
  if (state.flags.drumOpen) {
    ctx.fillStyle = '#120a04';
    ctx.beginPath(); ctx.ellipse(960, 382, 70, 14, 0, 0, Math.PI * 2); ctx.fill();
  }
  drawWren(ctx, state.player.x, state.player.y, t, !!state.target);
  if (state.flags.fedMiso) drawMiso(ctx, state.player.x - 70, state.player.y + 8, t, true);
}

function drawCottage(ctx, state, t) {
  ctx.fillStyle = gradient(ctx, 0, 0, 0, 720, [[0, '#2a1c10'], [0.6, '#3a2412'], [1, '#1c130a']]);
  ctx.fillRect(0, 0, 1280, 720);
  // Fireplace with a live fire.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(150, 300, 200, 230);
  ctx.fillStyle = '#120a04';
  ctx.fillRect(180, 380, 140, 150);
  const fl = 0.8 + 0.2 * Math.sin(t * 7);
  ctx.fillStyle = `rgba(255,${Math.floor(120 + 60 * fl)},30,0.9)`;
  ctx.beginPath(); ctx.moveTo(210, 520); ctx.quadraticCurveTo(230, 430 * fl + 40, 250, 520); ctx.quadraticCurveTo(270, 460, 290, 520); ctx.closePath(); ctx.fill();
  const fg = ctx.createRadialGradient(250, 460, 10, 250, 460, 260);
  fg.addColorStop(0, 'rgba(255,170,60,0.35)');
  fg.addColorStop(1, 'rgba(255,170,60,0)');
  ctx.fillStyle = fg;
  ctx.fillRect(0, 200, 1280, 520);
  // Table with sardines and matches.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(460, 470, 320, 22);
  ctx.fillRect(480, 492, 16, 70);
  ctx.fillRect(744, 492, 16, 70);
  if (!state.inventory.includes('sardines')) {
    ctx.fillStyle = '#b03a2e';
    ctx.fillRect(480, 440, 130, 30);
    ctx.fillStyle = '#e8dcc0';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('SARDINES', 492, 460);
  }
  if (!state.inventory.includes('matches')) {
    ctx.fillStyle = '#2e6b4f';
    ctx.fillRect(660, 440, 130, 30);
    ctx.fillStyle = '#e8dcc0';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('MATCHES', 678, 460);
  }
  // Rug, Miso and the lens cloth.
  ctx.fillStyle = '#5c2e2e';
  ctx.beginPath(); ctx.ellipse(970, 545, 150, 34, 0, 0, Math.PI * 2); ctx.fill();
  if (!state.inventory.includes('cloth')) {
    ctx.fillStyle = '#e8e0c8';
    ctx.fillRect(880, 520, 180, 44);
  }
  if (!state.flags.fedMiso) drawMiso(ctx, 970, 545, t, false);
  else drawMiso(ctx, state.player.x - 70, state.player.y + 8, t, true);
  drawWren(ctx, state.player.x, state.player.y, t, !!state.target);
}

function drawJetty(ctx, state, t) {
  sky(ctx, state.flags.won);
  stars(ctx, t);
  // The lighthouse on its rock, beam sweeping when lit.
  ctx.fillStyle = '#0a1526';
  ctx.fillRect(1020, 60, 180, 300);
  ctx.fillStyle = '#e8e0c8';
  ctx.fillRect(1060, 60, 100, 220);
  ctx.fillStyle = '#1b2b45';
  ctx.fillRect(1050, 40, 120, 30);
  if (state.flags.lampLit) lampGlow(ctx, 1110, 55, t, true);
  // The sea.
  ctx.fillStyle = gradient(ctx, 0, 360, 0, 720, [[0, '#16324f'], [1, '#060d1d']]);
  ctx.fillRect(0, 360, 1280, 360);
  ctx.strokeStyle = 'rgba(180,205,235,0.25)';
  for (let i = 0; i < 12; i++) {
    const y = 390 + i * 26;
    ctx.beginPath();
    for (let x = 0; x <= 1280; x += 40) ctx.lineTo(x, y + Math.sin(t * 1.5 + x * 0.01 + i) * 5);
    ctx.stroke();
  }
  // The Marigold, a small dark ship on the horizon.
  ctx.fillStyle = '#0a0f18';
  ctx.fillRect(430, 330, 180, 34);
  ctx.fillRect(500, 290, 14, 44);
  ctx.fillStyle = state.flags.won ? '#ffe9a8' : '#3a4a63';
  ctx.fillRect(470, 340, 18, 14);
  ctx.fillRect(540, 340, 18, 14);
  // Jetty planks.
  ctx.fillStyle = '#3a2c14';
  ctx.fillRect(0, 540, 1280, 180);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  for (let x = 0; x < 1280; x += 90) { ctx.beginPath(); ctx.moveTo(x, 540); ctx.lineTo(x, 720); ctx.stroke(); }
  // Mooring post.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(240, 430, 26, 120);
  ctx.beginPath(); ctx.arc(253, 428, 20, 0, Math.PI * 2); ctx.fill();
  rain(ctx, t, state.rainSeed);
  drawWren(ctx, state.player.x, state.player.y, t, !!state.target);
  if (state.flags.fedMiso) drawMiso(ctx, state.player.x - 70, state.player.y + 8, t, true);
}

export function drawScene(ctx, state, t) {
  const scene = SCENES[state.scene];
  ctx.clearRect(0, 0, 1280, 720);
  if (state.scene === 'lamp-room') drawLampRoom(ctx, state, t);
  else if (state.scene === 'workshop') drawWorkshop(ctx, state, t);
  else if (state.scene === 'cottage') drawCottage(ctx, state, t);
  else drawJetty(ctx, state, t);
  // Scene title.
  ctx.fillStyle = 'rgba(232,224,200,0.9)';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText(scene.name, 24, 40);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = 'rgba(232,224,200,0.65)';
  ctx.fillText(scene.caption, 24, 64);
}

// Draw a hotspot marker: a soft ring that says "this answers back".
export function drawHotspotHints(ctx, state, hover) {
  const scene = SCENES[state.scene];
  ctx.save();
  const taken = { 'oilcan-spot': 'oilCan', sardines: 'sardines', matches: 'matches', cloth: 'cloth' };
  for (const h of scene.hotspots) {
    if (taken[h.id] && state.inventory.includes(taken[h.id])) continue;
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    const active = hover && hover.id === h.id;
    ctx.strokeStyle = active ? 'rgba(255,233,168,0.95)' : 'rgba(255,233,168,0.45)';
    ctx.lineWidth = active ? 3 : 2;
    ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = active ? '#ffe9a8' : 'rgba(255,233,168,0.8)';
    ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
    if (active) {
      ctx.font = 'bold 15px sans-serif';
      ctx.fillStyle = '#ffe9a8';
      ctx.fillText(h.label, cx + 22, cy + 5);
    }
  }
  ctx.restore();
}
