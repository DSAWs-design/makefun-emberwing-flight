# EMBERWING — Ashfall Isles

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/DSAWs-design/makefun-emberwing-flight/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/DSAWs-design/makefun-emberwing-flight/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

Dusk is falling on a sleeping volcano. You are the last light-run pilot of the
Ashfall Isles, threading a cream-and-ember twin-float bush plane through twelve
glowing sky-gates — over the lava fields, around the lighthouse, past the
harbour village and over the green peak — before the light runs out.

A complete, original flight game in **one static HTML file**: a hand-written
WebGL renderer (no libraries, no build step, no network requests), a procedural
volcanic island with a lava flow, pine forests, a harbour village, a lit
lighthouse and an airstrip, a chase camera, a full instrument panel (compass
tape, airspeed, altitude, throttle, attitude indicator, island minimap), and
synthesized engine/wind/chime audio via WebAudio.

## How to play

- **Goal:** fly through the gold gate, then the next, all twelve around the
  island. Each gate scores points (more for dead-centre and for combos) and
  adds 4 seconds. Finish lap 1 to unlock lap 2: tighter gates, gusting wind,
  less time. Crash, or run out of light, and the flight is over.
- **W / S or ↑ / ↓** — pitch (push forward to dive, pull back to climb)
- **A / D or ← / →** — bank; banking turns the plane
- **Shift / Ctrl** (or **+ / −**, or the **mouse wheel**) — throttle
- **Space** — air-brake
- **Mouse drag** — steer; **M** mute, **P** pause, **R** restart

Mind the stall: too slow and the nose drops. The HUD warns you before the
terrain does.

## Run it locally

Open `game/index.html` in a desktop browser — it plays offline as-is. Or serve
the folder with any static server, e.g.:

```sh
npx serve game        # or: python3 -m http.server -d game
```

## Entry program

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` using the vendored
`vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are real renders of the game's own code, captured from its
deterministic `?shot=cover|ring|coast|title` scenes (see `shots.json`).

## License

MIT — see `LICENSE`. The vendored `vendor/makefun-game.ts` is copied unchanged
from the make.fun competition kit.
