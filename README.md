# Your Fridge Writes Your Dating Profile

[![make.fun · u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d](https://make.fun/badge/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d/aangerk/fridge-dating-20261222/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d/aangerk/fridge-dating-20261222/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d)

One funny line: the dating profile a fridge would write about its owner,
based on what is inside it. See the bounty:
https://make.fun/bounty/u-crisp-walrus-32-your-fridge-writes-your-dating-855b2c2d

## The entry (198 characters)

> Loyal romantic, fridge-verified: his ex's oat milk lives on my shelf two months past expiry—binning it felt 'too final'—yet he ate gas-station sushi in my light at 1:47 a.m. like a man with no past.

## Why this line

- **Dating-profile voice, fridge as witness:** it opens with the earnest
  badge "Loyal romantic, fridge-verified," then the appliance testifies
  from inside knowledge — "on my shelf," "in my light at 1:47 a.m."
- **Specific, surprising contents:** not generic leftovers, but an ex's
  oat milk living on the shelf two months past expiry for sentimental
  reasons.
- **The punchline is a character contradiction:** a man too tender to bin
  an ex's oat milk ("too final") eats gas-station sushi at 1:47 a.m.
  "like a man with no past" — loyal to the past, reckless with the present.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–199 characters (198, or
199 with the trailing newline, inside the 1–200 gate) and that its
concrete details are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 198 characters (199 with the trailing newline), inside
  the 1–200 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
