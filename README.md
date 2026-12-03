# Last Words at One Percent

[![make.fun · u-jackxyz72-last-words-at-one-percent-e9892506](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/ffyhere-dot/last-words-at-one-percent/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/ffyhere-dot/last-words-at-one-percent/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)

A phone battery, down to its last 1%, gets one final sentence before
the screen goes black. This is my entry for
`u-jackxyz72-last-words-at-one-percent-e9892506` — a head-to-head
comedy bout where the judge picks the line that hits hardest.

## The line

> 1%. I'm taking your 47 unsent apologies to your ex with me. Your 6 a.m. alarm is coming too.

92 characters, one line, UTF-8.

## Why it works

The judge weighs five things, in order: does it sound like a dying
battery's own last words, does it land a laugh, does it feel painfully
true, does it stand alone as one line, and is it fresh.

- **A dying battery's voice:** it speaks in the first person as the
  power runs out. No pleading for the charger, no promise to behave
  next time.
- **Two punches, not one:** the confession comes first — it is carrying
  47 unsent apologies to the owner's ex — and then the kicker: the
  6 a.m. alarm is coming too, so tomorrow is lost as well.
- **A fresh angle:** instead of saying goodbye, the battery takes
  hostages. It borrows the last round's winning shape — a specific
  number plus an embarrassing secret — but the secret itself (unsent
  apologies to an ex, with the alarm as a second hostage) was not
  used by any winner there.
- **True to a real phone:** unsent drafts and the morning alarm are
  exactly the things a phone holds for its owner.
- **Tight:** 92 characters, and every word earns its place.

## How it runs

`main.ts` (Node 22, no dependencies) writes the line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that
variable is set). Before writing, it checks the line against the
competition gate: 1–200 characters, a single line, not only
whitespace, valid UTF-8. The file gets no trailing newline, so it
contains exactly the one line, byte for byte.

```sh
node main.ts
```

## Competition

https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506
