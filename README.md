# WORDSPAN v3 — Every Word Is a Plank

[![Competition](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/fouroneadoa/wordspan-v3/rank.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/fouroneadoa/wordspan-v3/reward.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game people want to play: every word you type is a plank across a 120-foot
chasm in a storm. Longer words span further; stronger words hold against the gusts.

## How it plays

- **Type a word** (3–5 letters, from the book of 460+ words), **Enter** lays it as a plank.
- A plank spans **3 feet per letter** and its **strength is the sum of its letters**
  (A=1 … Z=26).
- **Three gusts — 15, 30, 45 — test the newest plank.** Weaker than the gust, the
  plank cracks and is lost, with a nail. **R** (or clicking the newest plank)
  reinforces it: strength ×2 for 1 nail.
- **Win** by spanning exactly 120 feet. Overshoot and the word is refused.

## The proven run (seed 45)

CAT FOX JAM WIND ROCK ZEST QUAY JUMPS BRAVE STORM —
9+9+9+12+12+12+12+15+15+15 = **120 FT**.

Gusts: 15 vs WIND 50 (**+35**), 30 vs QUAY 64 (**+34**), 45 vs BRAVE 48 (**+3**).
Final: 120×10 = 1,200 + 12×25 = 300 + 3×100 = 300 = **1,800**.

The rules are proven on screen, not just claimed: BEE (12) cracks under gust 15,
reinforced to 24 it holds; WIZARD would overshoot to 123 FT and is refused;
ZZZZ is not a word and is refused.

## The drama

The cover is the most breathless moment: the cart mid-chasm on BRAVE, the plank
under its rear wheel cracking and bending, rain slanting, lightning striking,
**GUST 45 IN 0:07**. Then the priced decision — **REINFORCE BRAVE, or RISK IT?**
— the gust itself, and the payoff: the cart rolling over ten words as the storm breaks.

## Run it

Serve `game/` with any static server and open `index.html` — no install, no network.
Screenshots are real renders of this code in a browser (`?shot=cover|decision|gust|payoff`).
`node sim.mjs` re-checks every number on the frames (30 checks).
