[![make.fun · boost-x-daily-20261229-2000](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261229-2000/MayorOfNewYork/boost-x-daily-20261229-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261229-2000/MayorOfNewYork/boost-x-daily-20261229-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)

# Boost X — 29 December 2026

This repository is my entry for the 29 December 2026 edition of make.fun's
daily Boost X bounty. The idea behind Boost X is simple: quote the day's
posts from @makefunai on X, then submit the links to those quote posts as
proof of work. This repo is where that proof lives.

## What's in here

- `POSTS.json` — a small JSON file holding a single `posts` array with the
  links to my quote posts for this edition.
- `main.ts` — a dependency-free Node program (Node 22 or newer) that
  validates `POSTS.json` and copies it, byte for byte, into the output
  directory make.fun reads from. It checks that the file is a JSON object
  with a `posts` array of non-empty strings, writes the copy, then reads
  the copy back and compares it against the original so nothing gets
  silently truncated. Any problem is reported on stderr with a non-zero
  exit code; success is silent.
- `LICENSE` — MIT, so feel free to reuse the code.

## Running it

From this directory:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

That creates `out/` (if needed) and places an exact copy of `POSTS.json`
inside it. If `MAKEFUN_OUTPUT_DIR` is not set, the program defaults to an
`out` folder next to `main.ts` itself.
