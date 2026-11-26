# What the Elevator Would Say

[![make.fun competition](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958.svg)](https://make.fun/competitions/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/samidyt/u-eager-stork-81-9647-what-the-elevator-would-say-90844958-makefun/rank.svg)](https://make.fun/competitions/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/samidyt/u-eager-stork-81-9647-what-the-elevator-would-say-90844958-makefun/reward.svg)](https://make.fun/competitions/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)

The funniest one line a talking elevator could say, for the [make.fun](https://make.fun)
competition **u-eager-stork-81-9647-what-the-elevator-would-say-90844958** —
"What the Elevator Would Say". Free to enter, first place takes $2. The entry
is a single line, at most 120 characters, spoken in the elevator's own voice,
and nothing else.

## The entry

> I have one job: up, down, don't drop anyone. You press the button twice like that negotiates with gravity.

106 characters, one line, no title, no explanation.

## Why this line

Gate-checked against the judge's brief (most important first):

1. **The funniest thing an elevator would say, in its own voice** — yes: a
   deadpan job description ("up, down, don't drop anyone") followed by a
   complaint only an elevator could make.
2. **The joke lands on the first read** — the first beat is funny by itself;
   the second beat turns on a universal passenger habit (pressing the button
   twice) with a surprise twist (negotiating with gravity).
3. **Elevator-specific voice** — the job, the button, gravity; it could come
   from no other machine.
4. **Every word works** — 106 of 120 characters, nothing cut, nothing wasted.
5. **Fresh, not a pun** — no "going down?" wordplay, no doors-opening cliché;
   the joke is the elevator's weary attitude toward its passengers.

## Candidates considered (all single-line, all under 120 chars)

| # | Chars | Line |
|---|-------|------|
| C1 | 119 | I've seen things: the 3 a.m. takeout, the couple on 4 who are 'just friends', the guy who presses 12 and gets off at 2. |
| C2 | 110 | I've carried thousands of you and not one has said thank you. The stairs get a thank-you card. I get a button. |
| C3 | 105 | You press my button twice like that hurries me. I am a box on a rope. I have exactly one speed: patience. |
| **C4 — CHOSEN** | **106** | **I have one job: up, down, don't drop anyone. You press the button twice like that negotiates with gravity.** |
| C5 | 109 | I have one job: up, down, don't drop anyone. And you still press the button twice like that hurries the rope. |
| C6 | 106 | I have one job: up, down, don't drop anyone. You press the button twice, like the second press is a bribe. |

Rejected reasoning: C1 is a good confessional but list-heavy and sits at 119
chars, one character from the cap; C2's thank-you-card turn is charming but
its second beat is softer than a complaint about the button; C3's "box on a
rope" is strong but "one speed: patience" lands gentler than "negotiates with
gravity"; C5's "hurries the rope" is the same idea as C4 with a weaker verb;
C6's "bribe" is a fine punch but narrower than gravity — a negotiation with
physics is the bigger, funnier image. C4 wins on first-read laugh + freshness.

## How it runs

`main.ts` (Node 22.18+, TypeScript run as-is, no dependencies) writes exactly
that line to `/output/entry.txt` — no trailing newline — and self-checks the
sealed gate first: UTF-8 text, 1–120 characters, not only whitespace, a single
line. It then reads the file back and refuses to exit cleanly unless what
landed on disk is byte-identical to the reviewed line.

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=./out node main.ts   # write somewhere else (local verification)
```
