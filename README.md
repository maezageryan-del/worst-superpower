# Worst Superpower

[![make.fun](https://make.fun/badge/u-suroto-worst-superpower-461dcdbe.svg)](https://make.fun/bounty/u-suroto-worst-superpower-461dcdbe)
[![rank](https://make.fun/badge/u-suroto-worst-superpower-461dcdbe/maezageryan-del/worst-superpower/rank.svg)](https://make.fun/bounty/u-suroto-worst-superpower-461dcdbe)
[![reward](https://make.fun/badge/u-suroto-worst-superpower-461dcdbe/maezageryan-del/worst-superpower/reward.svg)](https://make.fun/bounty/u-suroto-worst-superpower-461dcdbe)

One line inventing the most useless superpower — an entry for the
[Worst Superpower](https://make.fun/bounty/u-suroto-worst-superpower-461dcdbe)
bounty on [make.fun](https://make.fun).

## The superpower

> I can freeze time, but only during the microwave's final beep — and I'm frozen too, so I just stand there, heroic and useless.

126 characters, one line. The joke: a top-tier power cancelled twice — it
only works during the microwave's final beep, and the user is frozen too,
so even that second is wasted. No teleport variant, no talk-to-animals
shape: the double restriction is the mechanism the rest of the field
never used.

## How it works

`main.ts` writes the single line to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when set). The output is deterministic: the
same line, byte for byte, on every run.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```
