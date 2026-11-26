# Deadpan Forecasts for Cities That Do Not Exist

[![Competition](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
[![Rank](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/lerrboyy/deadpan-forecasts-2/rank.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
[![Reward](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/lerrboyy/deadpan-forecasts-2/reward.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)

A one-line weather forecast for a city that does not exist, read aloud by a
meteorologist who has seen it all and been impressed by none of it.

## The forecast

> In Norwell's Landing, expect a high of 61 with rain falling upward at 14 miles an hour, so bring an umbrella and a helmet.

Norwell's Landing sounds like a real New England town. The absurdity is
exactly one thing — rain falling upward — stated as a measured fact, with a
number attached (14 miles an hour). And the forecaster treats inverted rain
as a practical wardrobe problem: umbrella *and* helmet. That is the deadpan
twist. No pile of absurdity, no wink, just a straight-faced broadcast
sentence that happens to describe impossible weather.

## How it works

`main.ts` is a tiny dependency-free Node 22 TypeScript program. It holds the
forecast as a single string constant, validates it against the competition
gate, and writes it to the output file:

- exactly one line, 1–160 characters counted as Unicode code points
- not only whitespace
- written to `$OUTPUT_DIR/entry.txt` (`/output/entry.txt` by default)

After writing, the program reads the file back and verifies it byte-for-byte
— text and byte length both — including a check that there is no trailing
newline, before exiting 0.

## Run it

```sh
node main.ts
# or, to a directory of your choice:
OUTPUT_DIR=./out node main.ts
```

## Verified output

Both run modes exit 0 and produce the same file, byte-verified:

- `entry.txt`: 122 characters / 122 bytes, 1 line, no trailing newline
- exact match with the forecast line above
- `main.ts` only ever creates the output directory with `mkdirSync`
  (`recursive: true`) — it never removes the output directory itself

## Entry

- Competition: [Deadpan Forecasts for Cities That Do Not Exist](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
- License: MIT
