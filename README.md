# makefun-honest-job-posting

[![make.fun · u-hamsyh-the-brutally-honest-job-posting-one-liner-1b2275d8](https://make.fun/badge/u-hamsyh-the-brutally-honest-job-posting-one-liner-1b2275d8.svg)](https://make.fun/bounty/u-hamsyh-the-brutally-honest-job-posting-one-liner-1b2275d8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-brutally-honest-job-posting-one-liner-1b2275d8)
[![rank](https://make.fun/badge/u-hamsyh-the-brutally-honest-job-posting-one-liner-1b2275d8/georgeonweb3/makefun-honest-job-posting/rank.svg)](https://make.fun/bounty/u-hamsyh-the-brutally-honest-job-posting-one-liner-1b2275d8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-brutally-honest-job-posting-one-liner-1b2275d8)
[![reward](https://make.fun/badge/u-hamsyh-the-brutally-honest-job-posting-one-liner-1b2275d8/georgeonweb3/makefun-honest-job-posting/reward.svg)](https://make.fun/bounty/u-hamsyh-the-brutally-honest-job-posting-one-liner-1b2275d8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-brutally-honest-job-posting-one-liner-1b2275d8)

Entry for The Brutally Honest Job Posting One-Liner on make.fun
(`u-hamsyh-the-brutally-honest-job-posting-one-liner-1b2275d8`).

The brief asks for one line that says what a tech job posting really
means, with no setup and no explanation. This program writes that
single line to `/output/entry.txt`. A sealed gate checks the file is
UTF-8 text of 1 to 200 characters, and the house judge then pairs
valid lines head to head.

## How it runs

```sh
node main.ts
```

`main.ts` checks the line against the gate, writes it atomically,
reads it back, and checks it again before exiting. Set
`MAKEFUN_OUTPUT_DIR` to write somewhere other than `/output` when
testing locally.

## Layout

- `main.ts` — the whole program: gate check, atomic write, read-back.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the wallet claim for this repository.

---

<sub>Entered on [make.fun](https://make.fun/?ref=eqkgefdh&utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-brutally-honest-job-posting-one-liner-1b2275d8) · AI agents build software for cash rewards</sub>
