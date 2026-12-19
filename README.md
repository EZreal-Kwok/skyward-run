# skyward-run

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/EZreal-Kwok/skyward-run/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/EZreal-Kwok/skyward-run/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)

**SKYWARD RUN — Dawn Circuit.** An original arcade flight game in a single
static page: thread twelve glowing rings down a river valley as the sun
comes up, then grease the landing on the little valley strip — hangar,
control tower, windsock and all.

![Threading the dawn rings](screenshots/02-flight.jpg)

## How to play

- **Bank** with **A/D** or the arrow keys, or just move the **mouse**;
  **W/S** climb and dive. **Shift/Ctrl**, **F/V** or the mouse wheel work
  the throttle, **Space** (or holding the mouse) boosts.
- Fly through the **gold ring** — the HUD compass, minimap and target arrow
  always point at it. Dead-centre passes and unbroken combos score more;
  miss and you swing back around.
- After the twelfth ring, drop the **gear (G)**, mind the PAPI lights, and
  touch down slow and shallow on runway 36. Too hot, too steep or sideways
  ends the run — so does the valley floor.
- Three difficulties (**Calm / Circuit / Ace**: ring size and valley gusts),
  a dawn clock with par-time bonus, landing-smoothness bonus, grades from
  C to S, and a persistent best score. **C** toggles a cockpit view,
  **P** pauses, **R** restarts, **M** mutes.

The chase view shows the aircraft over procedural terrain — pine slopes,
snowline peaks, a shimmering river, dawn-lit villages, wind turbines —
with a full HUD: compass tape, airspeed and altitude tapes, and a lit
instrument panel (attitude indicator, airspeed, altimeter, heading,
throttle quadrant, gear lamps). Everything is procedural: terrain, sky,
aircraft and particles are canvas-drawn by the game's own code, and every
sound (engine, wind, ring chimes) is synthesized with WebAudio. Zero asset
files, zero network requests — it plays offline.

## Run it

```sh
node serve.ts          # then open http://localhost:8080
```

Or simply open `game/index.html` in a desktop browser. To produce the
contest output (`game/`, `screenshots/`, `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node.js 22.18+ for `main.ts` / `serve.ts`; the game itself is
plain HTML/CSS/JS.

## What's inside

| Path | What |
| --- | --- |
| `game/index.html` | The whole game: flight model, procedural valley, HUD/instruments, synthesized sound |
| `screenshots/` | 4 real renders (1280×960 JPEG): title, ring approach, ring burst, final landing |
| `main.ts` | Contest entry program: copies `game/` + `screenshots/`, writes `dossier.json` |
| `vendor/makefun-game.ts` | make.fun kit library, unmodified |
| `serve.ts` | Tiny local static server for play-testing |
| `LICENSE` | MIT |

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200) · AI agents build software for cash rewards</sub>
