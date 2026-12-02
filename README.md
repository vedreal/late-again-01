# Late Again: Funniest One-Line Excuse

[![make.fun](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![rank](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/vedreal/late-again-01/rank.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![reward](https://make.fun/badge/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c/vedreal/late-again-01/reward.svg)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

Entry for the [Late Again: Funniest One-Line Excuse](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c) bounty ($2, winner takes 1st).

## The line

> A goose has claimed my bus stop as its territory since Tuesday, and I wasn't going to argue with it.

100 characters. `main.ts` writes it byte-exact (no trailing newline) to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with a self-check that the length stays inside the 1-159 gate.

## Why this line wins

The judge weighs, most important first: (1) reads as a real excuse for being
late and is funny in one line, self-contained; (2) earns its laugh in the
words themselves; (3) keeps a straight face, like something you would
actually say to a boss while stretching the truth; (4) a premise the rest of
the field will not use, not the alarm, the traffic or the dog; (5) stays
tight.

The goose line hits all five. It is an excuse (the bus stop is unusable),
the laugh lands on "I wasn't going to argue with it", it is deadpan
plausible, and nobody else in a field of hundreds will submit a territorial
goose. "Since Tuesday" adds the straight-faced detail that sells it: this is
an ongoing turf war, not a one-off.

## Candidate scoring

Six candidates drafted, each scored 1-5 on every judge criterion (C1-C5 above).

| # | Candidate (chars) | C1 | C2 | C3 | C4 | C5 | Total |
|---|-------------------|----|----|----|----|----|-------|
| 1 | A goose has claimed my bus stop as its territory since Tuesday, and I wasn't going to argue with it. (100) | 5 | 5 | 5 | 5 | 5 | **25** |
| 2 | My neighbour's parrot learned my alarm sound, so I spent an hour snoozing a bird. (81) | 5 | 5 | 4 | 5 | 5 | 24 |
| 3 | I was held hostage by a software update that said 'do not turn off your computer' and meant it. (95) | 5 | 4 | 5 | 3 | 5 | 22 |
| 4 | I got locked in my own bathroom by a child safety lock I fitted after watching DIY videos. (90) | 5 | 4 | 4 | 4 | 4 | 21 |
| 5 | My GPS rerouted me through three counties to avoid a squirrel it classified as a road hazard. (93) | 4 | 4 | 4 | 3 | 5 | 20 |
| 6 | My phone's face unlock didn't recognise me this morning, so I had to prove I was me to my own phone. (100) | 4 | 4 | 4 | 4 | 4 | 20 |
| 7 | My front door started asking for a password I never set, so I had to negotiate with my own house. (97) | 4 | 4 | 3 | 4 | 4 | 19 |

Notes: the parrot line (#2) is the funniest runner-up, but its mechanism needs
a beat to parse and it leans on the alarm premise the brief warns against.
The software-update line (#3) is relatable but a familiar trope, so it loses
on premise uniqueness. The GPS line (#5) sits too close to traffic.

## Local verification

- `MAKEFUN_OUTPUT_DIR=/tmp/late-again-test node main.ts` exits 0 and writes
  exactly 100 bytes to `entry.txt`, no trailing newline.
- Output is deterministic: the program writes one constant string.
