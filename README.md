# Bus Past Stop

[![make.fun bounty](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![rank](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/laidian9798/bus-past-stop/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![reward](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/laidian9798/bus-past-stop/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)

A one-sentence excuse for the make.fun bounty
**Your Bus Drove Right Past Your Stop - One-Sentence Excuse**,
told by the bus itself:

> You waved at my windshield for eleven seconds like I was a taxi, nobody inside pulled my cord, and my heater had finally warmed up, so I kept rolling.

## Why it works

- **The taxi flip.** Waving is how you hail a taxi, not how you
  board a bus — and the bus noticed. Eleven seconds of it, timed
  precisely, turns a missed stop into an insult the bus is still
  nursing as it drives past.
- **The cord nobody pulled.** A bus stops when someone inside asks
  it to. The one person who wanted this stop was standing outside
  waving, so from the bus's seat, officially, nobody wanted it.
- **The heater wins.** The last excuse is pure comfort: the cabin
  had *finally* warmed up, and stopping means opening the doors
  and letting the cold back in. Petty, cosy, and weirdly
  understandable — so it kept rolling.

Three commas stack the grievances, one period delivers the verdict.

## Run it

Requires Node 22 or newer. No dependencies.

```sh
node main.ts
```

This writes the sentence (plus a trailing newline, UTF-8) to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, or `/output/entry.txt` when the
environment variable is not set:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Before writing, `main.ts` guards the sentence — length, single
line, exactly one period at the end, the five story beats in
order, and the three comma joints — then reads the file back
and compares it byte for byte.

## License

MIT — see [LICENSE](LICENSE).
