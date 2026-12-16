# 🔦 Lantern Lane — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Net396/lantern-lane-spot/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Net396/lantern-lane-spot/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Two harbour pictures sit side by side — and a handful of sneaky details
don't match. A moved sun, a missing gull, a cat that vanishes at dusk…
Find every difference before the lantern burns out!

![Gameplay](screenshots/01-gameplay.png)

## How to play

- **Mouse / touch:** click a difference on *either* picture. Found spots get
  a green ring on both sides.
- **Keyboard:** arrow keys move the orange ring (mirrored on both pictures),
  `Enter` guesses, `H` hint, `R` restart, `M` mute.
- Wrong clicks cost **20 points**; hints cost **50** and ring one hidden
  difference in gold. Each find is worth **100**, plus a time bonus.
- Keyboard-only play is fully supported, so you never need a mouse to finish a level.

## Levels

| Level | Name | Differences | Time |
|------:|------|------------:|-----:|
| 1 | Dawn Patrol | 5 | 2:00 |
| 2 | Morning Tide | 7 | 2:30 |
| 3 | Dusk Lanterns | 9 | 3:00 |

The harbour is repainted for every level — dawn peach, morning blue, then a
purple dusk with the lighthouse beam lit. Sixteen possible differences are
shuffled across the three scenes: sun, clouds, gulls, lighthouse lamp and
stripes, chimney smoke, a lit cottage window, sail and pennant colours, hull
stripe, buoy, a jumping fish, crates, the pier lantern, the harbour cat and
a barrel.

## Running it

The game is a single self-contained `game/index.html` — no build step, no
network. Just open it in a desktop browser:

```sh
open game/index.html        # or double-click the file
```

Everything (scene, markers, sounds) is drawn and synthesised in code with
Canvas + WebAudio; there are no image or audio assets.

## Packaging (make.fun)

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` (Node 22+, type-stripping) copies `game/` and `screenshots/` into
the output directory and writes `dossier.json` using the vendored
`vendor/makefun-game.ts` helper.

## Screenshots

| Title | Dusk Lanterns (level 3) | Level clear |
|---|---|---|
| ![Title](screenshots/02-title.png) | ![Level 3](screenshots/03-level3.png) | ![Win](screenshots/04-win.png) |

## License

MIT — see [LICENSE](LICENSE).
