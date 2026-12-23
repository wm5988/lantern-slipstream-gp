# LANTERN SLIPSTREAM GP

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/wm5988/lantern-slipstream-gp/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/wm5988/lantern-slipstream-gp/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

An original pseudo-3D kart racer that runs offline in a desktop browser.
Open `game/index.html` and race — no build step, no network, no assets.

## What's inside

- **6 tracks** — Lantern Coast (sunset), Bamboo Mist, Aurora Peak (snow night),
  Dune Noon, Neon Harbor (rain), Maple Hollow — each with its own palette,
  roadside scenery, weather particles and bend/hill layout.
- **8-kart starting grid** — you start 8th against 7 named AI rivals with
  rubber-banding and 3 difficulty tiers (Casual / Standard / Master).
- **6 items** from ? boxes — Turbo Mushroom, Banana Peel, Ink Splat,
  Lantern Shield, Coin Magnet, Storm Bolt — position-weighted drops.
- **3-tier drift boost** (hold SHIFT while steering) and a **slipstream**
  system: sit in a rival's wake to charge a surge.
- **Championship mode** — 6 rounds, F1-style points (10-8-6-5-4-3-2-1),
  podium ceremony at the end.
- **Ghost best lap** — your best lap per track is recorded and replayed as a
  translucent ghost kart; best laps, trophies and settings persist in
  localStorage.
- Lap counter, live position, minimap with all 8 karts, speedometer,
  lap/best timing, coin collecting, countdown start, pause/restart/mute.
- **Synthesized sound** — engine, pickups, drift, hits and fanfare via
  WebAudio; zero audio files.

## Controls

| Key | Action |
|---|---|
| Arrows / WASD | steer, accelerate, brake |
| SHIFT | drift (charge, release for boost) |
| SPACE | use item |
| P / R / M | pause / restart / mute |
| ENTER | start / confirm |
| C (menu) | toggle championship |

## Entry layout (make.fun)

- `main.ts` — Node 22 hand-in program: copies `game/` + `screenshots/` to
  `/output` and writes `dossier.json` via `vendor/makefun-game.ts`.
- `vendor/makefun-game.ts` — kit file, copied unchanged.
- `game/index.html` — the whole game, one static file.
- `screenshots/` — real renders of the game running.

MIT licensed. All art, names and sounds are original, drawn and synthesized
in code.
