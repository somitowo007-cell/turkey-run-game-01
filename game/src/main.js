// Gobble Run bootstrap: wires input, world simulation and rendering into
// a requestAnimationFrame loop. `?demo=play` and `?demo=end` put the game
// into a screenshot-friendly state for the entry's screenshots.

import { createInput } from './input.js';
import { makeRng } from './random.js';
import { createWorld, step } from './world.js';
import { render } from './render.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const input = createInput(canvas);

let world = createWorld(makeRng(20261128));

function restart() {
  world = createWorld(makeRng((Math.random() * 1e9) >>> 0));
  world.mode = 'play';
}

const demo = new URLSearchParams(location.search).get('demo');
if (demo === 'play') {
  world.mode = 'play';
  // Warm the world up so the screenshot shows a run in full swing. The
  // turkey is uncatchable during the warm-up, then restored to a fair
  // mid-run state: 3 feathers, farmer a few strides behind.
  world.lives = 99;
  const warmInput = { duck: false, consume: () => false };
  for (let i = 0; i < 60 * 6; i++) step(world, 1 / 60, warmInput);
  world.lives = 3;
  world.farmerGap = 190;
  world.turkey.invincible = 0;
  world.flash = 0;
} else if (demo === 'end') {
  world.mode = 'play';
  const warmInput = { duck: false, consume: () => false };
  for (let i = 0; i < 60 * 20 && world.mode === 'play'; i++) step(world, 1 / 60, warmInput);
  if (world.mode === 'play') world.mode = 'caught';
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;

  if (world.mode === 'title' && input.consumeAny()) world.mode = 'play';
  else if ((world.mode === 'caught' || world.mode === 'escaped') && input.consume('restart')) restart();
  else if (world.mode === 'play' && input.consume('pause')) world.mode = 'paused';
  else if (world.mode === 'paused' && input.consume('pause')) world.mode = 'play';

  step(world, dt, input);
  render(ctx, world);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
