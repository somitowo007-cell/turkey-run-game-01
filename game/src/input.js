// Keyboard + mouse/touch input. The game polls `pressed` once per frame;
// `consume` clears one-shot actions so a held key cannot retrigger.

export function createInput(canvas) {
  const state = {
    jump: false,
    duck: false,
    pause: false,
    restart: false,
    any: false,
  };

  function press(action) {
    state[action] = true;
    state.any = true;
  }

  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const k = e.key.toLowerCase();
    if (k === ' ' || k === 'w' || k === 'arrowup') { press('jump'); e.preventDefault(); }
    else if (k === 's' || k === 'arrowdown') { state.duck = true; e.preventDefault(); }
    else if (k === 'p') press('pause');
    else if (k === 'r') press('restart');
    else if (k === 'enter') press('any');
  });
  window.addEventListener('keyup', (e) => {
    const k = e.key.toLowerCase();
    if (k === 's' || k === 'arrowdown') state.duck = false;
  });
  canvas.addEventListener('pointerdown', () => press('jump'));

  return {
    get duck() { return state.duck; },
    consume(action) {
      const was = state[action];
      state[action] = false;
      return was;
    },
    consumeAny() {
      const was = state.any || state.jump;
      state.any = false;
      return was;
    },
  };
}
