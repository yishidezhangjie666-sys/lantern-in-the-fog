# Lantern in the Fog

[![Make the best maze game](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/competitions/best-maze-game-20261212-1200)
[![Rank](https://make.fun/badge/best-maze-game-20261212-1200/yishidezhangjie666-sys/lantern-in-the-fog/rank.svg)](https://make.fun/competitions/best-maze-game-20261212-1200)
[![Reward](https://make.fun/badge/best-maze-game-20261212-1200/yishidezhangjie666-sys/lantern-in-the-fog/reward.svg)](https://make.fun/competitions/best-maze-game-20261212-1200)

Carry a lantern through five growing stone mazes. Step on all three shrines to light them, then reach the blue gate. Your map remembers explored passages. Gold diamonds mark burning lamps and hollow diamonds mark the ones still dark.

Oil drains as the clock runs. A flask in a dead end restores up to 38 percentage points. Even an empty lantern gives enough light to keep moving. Finish quickly, minimize steps and save oil to raise your score. The browser stores your fastest cumulative time through each level for each seed.

## Play locally

Use Node 24 or a recent Node 22 with TypeScript stripping enabled. Run `node serve.ts` and open http://127.0.0.1:8080 in Chrome. No install or build is needed. Use `?seed=42` to change the maze sequence. The default seed is 1.

| Control | Action |
| --- | --- |
| Click to begin or Enter | Start, resume or advance |
| WASD, arrows, swipe or click an adjacent cell | Move |
| C | Leave a chalk cross on the floor and map, five per level |
| Space | Trace the first six steps toward the nearest unlit lamp or open gate for four seconds, three uses per level |
| P / M / R | Pause or resume / toggle sound / restart the current level |

## Verify and package

Run `node tests/smoke.mjs`. The four frozen browser views are listed in `shots.json`. Capture them at 1280 × 800 as JPEGs of at most 256 KiB each in `screenshots/`. Then run `MAKEFUN_OUTPUT_DIR=out node main.ts` to package the static game, images and dossier.
