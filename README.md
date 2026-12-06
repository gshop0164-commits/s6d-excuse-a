# The Excuse You Blurt Out After Wiping Production — Variant A

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/gshop0164-commits/s6d-excuse-a/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/gshop0164-commits/s6d-excuse-a/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

One line, at most 140 characters: the excuse a developer gives the instant the production database is gone.

## The excuse (variant A — the wrong twin)

> In my defense, prod and staging were identical twins — I just picked the wrong twin to delete.

## How it works

`main.ts` (Node stdlib only) writes that single line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/excuse-a-out node main.ts
cat /tmp/excuse-a-out/entry.txt
```
