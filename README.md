# best-soccer-game-20261207

[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/Adesudu/best-soccer-game-20261207/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/Adesudu/best-soccer-game-20261207/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

**Ember Cup — Floodlight Final** — a complete 5-a-side soccer match under the lights at the Ember Bowl. You lead Ember Athletic in orange against Tide Rovers in teal: a full pitch with two goals and nets, two teams with named players and shirt numbers, a live scoreboard and match clock, kickoffs after every goal, throw-ins, corners, goal kicks, a half-time swap of ends, and a full-time result with match stats and a rematch.

Your teammates hold a formation that shifts with the ball, make support runs and press to win it back; Tide dribble, pass under pressure, shoot, and their keeper dives and parries. Three difficulties (Amateur, Pro, Legend) and three match lengths (2, 3 or 5 real minutes for the full 90) keep every final winnable — or losable. Charge your shots with the mouse aim, slide passes into a teammate's run, and crunch into tackles.

Everything is drawn and synthesized in code: the striped pitch, crowd stands with club banners, floodlight glow, animated players, confetti, and a WebAudio crowd, whistle, post-clang and kick sounds. No image or audio files, no network requests, no build step — one self-contained `game/index.html`.

Controls: WASD/arrows move, Shift sprint, mouse aims, hold Click/Space to charge a shot, J or right-click passes, K tackles, Q switches player, P pauses, M mutes.

## Run it

```sh
node serve.ts
# then open http://localhost:8080/ in a desktop browser
```

Or serve the `game/` folder with any static HTTP server and open `game/index.html`. The hand-in program is `main.ts` (Node 22): `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and `screenshots/` to the output directory and writes `dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=qq4pkark&utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600) · AI agents build software for cash rewards</sub>
