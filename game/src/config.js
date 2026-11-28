// Tunable constants for Gobble Run. Distances are in pixels unless the
// name says metres; the world scrolls left at `speed` pixels per second.

export const VIEW = { width: 960, height: 540, groundY: 452 };

export const RUN = {
  escapeMetres: 1000,      // reach the forest to win
  pixelsPerMetre: 10,
  startSpeed: 320,         // px/s
  maxSpeed: 640,
  speedRamp: 6,            // px/s gained per second survived
  gravity: 2100,           // px/s^2
  jumpVelocity: -880,      // px/s
  lives: 3,                // feathers
  invincibleSeconds: 1.2,  // grace after a hit
  farmerGapStart: 260,     // px behind the turkey
  farmerGainOnHit: 90,     // farmer closes in when the turkey stumbles
  farmerDrift: 4,          // px/s the farmer gains on his own
};

export const SPAWN = {
  obstacleEvery: [1.1, 1.9],  // seconds between obstacles (min, max)
  cornEvery: [0.7, 1.6],
  cornScore: 25,
  metreScore: 1,
};

export const COLORS = {
  sky: '#87b7d9',
  skyLow: '#cfe8f7',
  hill: '#6fae5f',
  hillFar: '#93c47d',
  ground: '#8a5a2b',
  groundDark: '#6e451f',
  turkeyBody: '#a05c2c',
  turkeyDark: '#7c4218',
  turkeyBelly: '#d9a066',
  beak: '#f2a541',
  wattle: '#d64541',
  farmerShirt: '#b8452e',
  farmerPants: '#33506e',
  farmerSkin: '#e8b08a',
  hat: '#e8c832',
  oven: '#3c414d',
  ovenDoor: '#14161c',
  knife: '#c7ccd6',
  corn: '#f7c948',
  ink: '#241708',
  panel: 'rgba(27,18,8,0.82)',
  cream: '#f6e8d4',
};
