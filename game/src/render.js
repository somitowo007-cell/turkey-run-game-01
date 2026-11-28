// Canvas rendering: parallax farm, the turkey, the farmer, obstacles,
// corn and the HUD. All art is drawn with shapes — no image files.

import { COLORS as C, RUN, VIEW } from './config.js';
import { metres } from './world.js';

function sky(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  g.addColorStop(0, C.sky);
  g.addColorStop(1, C.skyLow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.fillStyle = '#fff3b0';
  ctx.beginPath(); ctx.arc(850, 74, 34, 0, Math.PI * 2); ctx.fill();
}

function hills(ctx, world) {
  ctx.fillStyle = C.hillFar;
  for (let i = -1; i < 5; i++) {
    const x = i * 280 - (world.distancePx * 0.25 % 280);
    ctx.beginPath(); ctx.ellipse(x + 140, VIEW.groundY + 30, 190, 90, 0, Math.PI, 0); ctx.fill();
  }
  ctx.fillStyle = C.hill;
  for (let i = -1; i < 5; i++) {
    const x = i * 240 - (world.distancePx * 0.5 % 240);
    ctx.beginPath(); ctx.ellipse(x + 120, VIEW.groundY + 44, 160, 64, 0, Math.PI, 0); ctx.fill();
  }
  // barn silhouette drifting by
  const bx = 700 - (world.distancePx * 0.35 % 1400);
  ctx.fillStyle = '#a63d2a';
  ctx.fillRect(bx, VIEW.groundY - 120, 110, 120);
  ctx.beginPath();
  ctx.moveTo(bx - 10, VIEW.groundY - 120); ctx.lineTo(bx + 55, VIEW.groundY - 168); ctx.lineTo(bx + 120, VIEW.groundY - 120);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7e2c1d';
  ctx.fillRect(bx + 38, VIEW.groundY - 62, 34, 62);
}

function ground(ctx, world) {
  ctx.fillStyle = C.ground;
  ctx.fillRect(0, VIEW.groundY, VIEW.width, VIEW.height - VIEW.groundY);
  ctx.fillStyle = C.groundDark;
  const off = world.distancePx % 46;
  for (let x = -off; x < VIEW.width; x += 46) ctx.fillRect(x, VIEW.groundY + 16, 22, 5);
  ctx.fillRect(0, VIEW.groundY, VIEW.width, 6);
}

function drawTurkey(ctx, world) {
  const t = world.turkey;
  if (t.invincible > 0 && Math.floor(world.time * 12) % 2 === 0) ctx.globalAlpha = 0.45;
  const duck = t.ducking;
  const bodyY = t.y - (duck ? 20 : 36);
  // tail feathers
  ctx.fillStyle = C.turkeyDark;
  for (let i = 0; i < 5; i++) {
    const a = -0.9 + i * 0.32 + (duck ? 0.5 : 0);
    ctx.save();
    ctx.translate(t.x - 16, bodyY + 4);
    ctx.rotate(a);
    ctx.beginPath(); ctx.ellipse(-16, 0, 20, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // body
  ctx.fillStyle = C.turkeyBody;
  ctx.beginPath(); ctx.ellipse(t.x, bodyY, 30, duck ? 15 : 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = C.turkeyBelly;
  ctx.beginPath(); ctx.ellipse(t.x + 6, bodyY + 5, 18, 11, 0, 0, Math.PI * 2); ctx.fill();
  // head + neck
  const hx = t.x + 26, hy = bodyY - (duck ? 10 : 24);
  ctx.strokeStyle = C.turkeyBody; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(t.x + 16, bodyY - 6); ctx.lineTo(hx, hy + 6); ctx.stroke();
  ctx.fillStyle = '#7a9cc4';
  ctx.beginPath(); ctx.arc(hx, hy, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = C.beak;
  ctx.beginPath(); ctx.moveTo(hx + 8, hy - 2); ctx.lineTo(hx + 20, hy + 1); ctx.lineTo(hx + 8, hy + 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.wattle;
  ctx.beginPath(); ctx.ellipse(hx + 6, hy + 9, 4, 7, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = C.ink;
  ctx.beginPath(); ctx.arc(hx + 3, hy - 2, 2, 0, Math.PI * 2); ctx.fill();
  // legs
  ctx.strokeStyle = C.beak; ctx.lineWidth = 3;
  const sw = Math.sin(t.legPhase) * 8;
  ctx.beginPath(); ctx.moveTo(t.x - 4, bodyY + 16); ctx.lineTo(t.x - 4 + sw, t.y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(t.x + 8, bodyY + 16); ctx.lineTo(t.x + 8 - sw, t.y); ctx.stroke();
  ctx.globalAlpha = 1;
}

function drawFarmer(ctx, world) {
  const t = world.turkey;
  const fx = t.x - world.farmerGap;
  if (fx < -80) return;
  const fy = VIEW.groundY;
  const run = Math.sin(world.time * 11) * 7;
  ctx.strokeStyle = C.farmerPants; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(fx, fy - 38); ctx.lineTo(fx - 6 + run, fy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(fx, fy - 38); ctx.lineTo(fx + 6 - run, fy); ctx.stroke();
  ctx.fillStyle = C.farmerShirt;
  ctx.fillRect(fx - 11, fy - 78, 22, 42);
  ctx.strokeStyle = C.farmerShirt; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(fx + 8, fy - 70); ctx.lineTo(fx + 26, fy - 58 + run * 0.4); ctx.stroke();
  // carving knife in hand
  ctx.fillStyle = C.knife;
  ctx.beginPath();
  ctx.moveTo(fx + 26, fy - 62 + run * 0.4); ctx.lineTo(fx + 46, fy - 58 + run * 0.4); ctx.lineTo(fx + 26, fy - 54 + run * 0.4);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.farmerSkin;
  ctx.beginPath(); ctx.arc(fx, fy - 90, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = C.hat;
  ctx.fillRect(fx - 16, fy - 100, 32, 5);
  ctx.fillRect(fx - 9, fy - 112, 18, 13);
  if (world.farmerGap < 110) {
    ctx.fillStyle = C.cream;
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText('Come back here!', fx - 30, fy - 128);
  }
}

function drawObstacle(ctx, o) {
  if (o.kind === 'oven') {
    ctx.fillStyle = C.oven;
    ctx.fillRect(o.x, o.y, o.w, o.h);
    ctx.fillStyle = C.ovenDoor;
    ctx.fillRect(o.x + 8, o.y + 22, o.w - 16, o.h - 34);
    ctx.fillStyle = '#ff7b33';
    ctx.fillRect(o.x + 12, o.y + 30, o.w - 24, 8);
    ctx.fillStyle = '#9aa5b8';
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(o.x + 14 + i * 17, o.y + 12, 4, 0, Math.PI * 2); ctx.fill(); }
  } else if (o.kind === 'knife') {
    ctx.fillStyle = '#5d3a17';
    ctx.fillRect(o.x, o.y + 4, 16, 8);
    ctx.fillStyle = C.knife;
    ctx.beginPath();
    ctx.moveTo(o.x + 16, o.y); ctx.lineTo(o.x + o.w, o.y + 8); ctx.lineTo(o.x + 16, o.y + 16);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(36,23,8,0.5)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(o.x, o.y - 26); ctx.lineTo(o.x, o.y + 4); ctx.stroke();
  } else {
    ctx.fillStyle = '#e3b341';
    ctx.beginPath(); ctx.ellipse(o.x + o.w / 2, o.y + o.h, o.w / 2, o.h, 0, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = '#c2922a'; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(o.x + 6 + i * 12, o.y + o.h - 4); ctx.lineTo(o.x + 10 + i * 12, o.y + 8); ctx.stroke();
    }
  }
}

function drawCorn(ctx, c) {
  ctx.save();
  ctx.translate(c.x, c.y);
  ctx.rotate(Math.sin(c.spin) * 0.4);
  ctx.fillStyle = C.corn;
  ctx.beginPath(); ctx.ellipse(0, 0, 7, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d9a41f';
  for (let r = -2; r <= 2; r++) for (let col = -1; col <= 1; col++) ctx.fillRect(col * 4 - 1, r * 5 - 1, 2, 2);
  ctx.fillStyle = '#5f9e46';
  ctx.beginPath(); ctx.ellipse(-6, 10, 5, 9, 0.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(6, 10, 5, 9, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function panel(ctx, title, lines, hint) {
  ctx.fillStyle = C.panel;
  const w = 560, h = 250, x = (VIEW.width - w) / 2, y = (VIEW.height - h) / 2 - 30;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill();
  ctx.fillStyle = C.cream;
  ctx.textAlign = 'center';
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText(title, VIEW.width / 2, y + 66);
  ctx.font = '19px sans-serif';
  lines.forEach((line, i) => ctx.fillText(line, VIEW.width / 2, y + 108 + i * 27));
  ctx.font = 'bold 21px sans-serif';
  ctx.fillStyle = '#ffb02e';
  ctx.fillText(hint, VIEW.width / 2, y + h - 26);
  ctx.textAlign = 'left';
}

function hud(ctx, world) {
  ctx.fillStyle = C.panel;
  ctx.beginPath(); ctx.roundRect(12, 12, 330, 86, 12); ctx.fill();
  ctx.fillStyle = C.cream;
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText(`Score ${world.score}`, 26, 42);
  ctx.font = '17px sans-serif';
  ctx.fillText(`Distance ${metres(world)} m / ${RUN.escapeMetres} m`, 26, 66);
  ctx.fillText(`Feathers ${'🪶'.repeat(Math.max(0, world.lives))}`, 26, 88);
  // progress to the forest
  const p = Math.min(1, metres(world) / RUN.escapeMetres);
  ctx.fillStyle = 'rgba(246,232,212,0.25)';
  ctx.fillRect(360, 20, 580, 14);
  ctx.fillStyle = '#2fbf71';
  ctx.fillRect(360, 20, 580 * p, 14);
  ctx.fillStyle = C.ink;
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('🌲 FOREST', 872, 52);
  ctx.fillText('🏠 FARM', 362, 52);
  if (world.flash > 0) {
    ctx.fillStyle = `rgba(214,69,65,${world.flash * 0.28})`;
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  }
}

export function render(ctx, world) {
  sky(ctx);
  hills(ctx, world);
  ground(ctx, world);
  for (const c of world.corns) drawCorn(ctx, c);
  for (const o of world.obstacles) drawObstacle(ctx, o);
  drawFarmer(ctx, world);
  drawTurkey(ctx, world);

  if (world.mode === 'play' || world.mode === 'paused') hud(ctx, world);
  if (world.mode === 'title') {
    panel(ctx, '🦃 GOBBLE RUN', [
      'The farmer is coming with a carving knife.',
      'Jump the ovens, duck the knives, eat corn,',
      `and reach the forest ${RUN.escapeMetres} m away.`,
      'Space / W / click = jump · S / ↓ = duck',
    ], 'Press SPACE or click to run!');
  } else if (world.mode === 'paused') {
    panel(ctx, 'Paused', ['The farmer waits. For now.'], 'Press P to keep running');
  } else if (world.mode === 'caught') {
    panel(ctx, '🍽️ CAUGHT!', [
      `You made it ${metres(world)} m before dinner.`,
      `Final score: ${world.score}`,
    ], 'Press R to run again');
  } else if (world.mode === 'escaped') {
    panel(ctx, '🌲 ESCAPED!', [
      'You reached the forest. Thanksgiving is cancelled.',
      `Final score: ${world.score}`,
    ], 'Press R to run again');
  }
}
