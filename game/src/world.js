// World state and simulation: the turkey, the farmer, obstacles (ovens to
// jump, carving knives to duck) and corn pickups. Pure logic, no drawing.

import { RUN, SPAWN, VIEW } from './config.js';
import { between, pick } from './random.js';

export function createWorld(rng) {
  return {
    mode: 'title',           // title | play | paused | caught | escaped
    time: 0,
    distancePx: 0,
    score: 0,
    lives: RUN.lives,
    speed: RUN.startSpeed,
    turkey: { x: 170, y: VIEW.groundY, vy: 0, ducking: false, invincible: 0, legPhase: 0 },
    farmerGap: RUN.farmerGapStart,
    obstacles: [],
    corns: [],
    nextObstacleIn: 1.2,
    nextCornIn: 0.5,
    rng,
    flash: 0,
  };
}

export function metres(world) {
  return Math.floor(world.distancePx / RUN.pixelsPerMetre);
}

function spawnObstacle(world) {
  const kind = pick(world.rng, ['oven', 'oven', 'knife', 'knife', 'hay']);
  const base = { kind, x: VIEW.width + 60, passed: false };
  if (kind === 'oven') Object.assign(base, { w: 62, h: 74, y: VIEW.groundY - 74 });
  if (kind === 'knife') Object.assign(base, { w: 74, h: 16, y: VIEW.groundY - 96 });
  if (kind === 'hay') Object.assign(base, { w: 54, h: 44, y: VIEW.groundY - 44 });
  world.obstacles.push(base);
  world.nextObstacleIn = between(world.rng, SPAWN.obstacleEvery[0], SPAWN.obstacleEvery[1]);
}

function spawnCorn(world) {
  const high = world.rng() < 0.45;
  world.corns.push({
    x: VIEW.width + 40,
    y: high ? VIEW.groundY - 120 : VIEW.groundY - 34,
    taken: false,
    spin: world.rng() * Math.PI * 2,
  });
  world.nextCornIn = between(world.rng, SPAWN.cornEvery[0], SPAWN.cornEvery[1]);
}

function turkeyBox(world) {
  const t = world.turkey;
  const h = t.ducking ? 34 : 58;
  return { x: t.x - 22, y: t.y - h, w: 46, h };
}

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function step(world, dt, input) {
  if (world.mode !== 'play') return;
  world.time += dt;
  world.speed = Math.min(RUN.maxSpeed, world.speed + RUN.speedRamp * dt);
  world.distancePx += world.speed * dt;
  world.score += Math.floor(world.speed * dt / RUN.pixelsPerMetre) * SPAWN.metreScore;
  if (world.flash > 0) world.flash = Math.max(0, world.flash - dt * 2);

  const t = world.turkey;
  const grounded = t.y >= VIEW.groundY;
  if (input.consume('jump') && grounded) t.vy = RUN.jumpVelocity;
  t.ducking = input.duck && grounded;
  t.vy += RUN.gravity * dt;
  t.y = Math.min(VIEW.groundY, t.y + t.vy * dt);
  if (t.y >= VIEW.groundY) t.vy = 0;
  t.legPhase += dt * (grounded ? 14 : 3);
  if (t.invincible > 0) t.invincible -= dt;

  world.farmerGap = Math.max(0, world.farmerGap - RUN.farmerDrift * dt);
  if (world.farmerGap <= 0) { world.mode = 'caught'; return; }

  world.nextObstacleIn -= dt;
  if (world.nextObstacleIn <= 0) spawnObstacle(world);
  world.nextCornIn -= dt;
  if (world.nextCornIn <= 0) spawnCorn(world);

  const box = turkeyBox(world);
  for (const o of world.obstacles) {
    o.x -= world.speed * dt;
    if (!o.passed && o.x + o.w < box.x) { o.passed = true; world.score += 5; }
    if (t.invincible <= 0 && overlaps(box, o)) {
      world.lives -= 1;
      world.flash = 1;
      t.invincible = RUN.invincibleSeconds;
      world.farmerGap = Math.max(30, world.farmerGap - RUN.farmerGainOnHit);
      if (world.lives <= 0) { world.mode = 'caught'; return; }
    }
  }
  world.obstacles = world.obstacles.filter((o) => o.x > -120);

  for (const c of world.corns) {
    c.x -= world.speed * dt;
    c.spin += dt * 4;
    if (!c.taken && overlaps(box, { x: c.x - 12, y: c.y - 12, w: 24, h: 24 })) {
      c.taken = true;
      world.score += SPAWN.cornScore;
      world.farmerGap = Math.min(RUN.farmerGapStart + 60, world.farmerGap + 6);
    }
  }
  world.corns = world.corns.filter((c) => !c.taken && c.x > -60);

  if (metres(world) >= RUN.escapeMetres) world.mode = 'escaped';
}
