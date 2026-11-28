[![make.fun · turkey-run-game-01](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/somitowo007-cell/turkey-run-game-01/rank.svg)](https://make.fun/bounty/turkey-run-game-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/somitowo007-cell/turkey-run-game-01/reward.svg)](https://make.fun/bounty/turkey-run-game-01?utm_source=github&utm_medium=readme&utm_campaign=turkey-run-game-01)

# Gobble Run — a turkey escape game

You are the turkey. The farmer is coming with a carving knife, and the oven
is already hot. Jump the ovens and hay bales, duck under the swinging
carving knives, gobble corn for points, and reach the forest 1,000 m away
before the farmer catches you. Three feathers (lives); every stumble lets
the farmer close in.

A complete, original 2D canvas runner: title screen, HUD with score,
distance and lives, a progress bar to the forest, pause, caught/escaped end
screens and restart. Keyboard and mouse: Space/W/click to jump, S/↓ to
duck, P to pause, R to restart.

The game is plain static files under `game/` (ES modules, no build step, no
network). Serve `game/` with any static server. `main.ts` hands the entry
in: it copies `game/` and `screenshots/` to `/output` and writes
`dossier.json` with the vendored make.fun library.
