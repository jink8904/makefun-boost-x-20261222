# makefun-boost-x-20261222

[![make.fun · boost-x-daily-20261222-2000](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/jink8904/makefun-boost-x-20261222/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/jink8904/makefun-boost-x-20261222/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)

Entry repository for the 23 December 2026 round of the daily Boost X
bounty on [make.fun](https://make.fun). During the day, up to four
public posts from @yanethbal quote recent @makefunai posts, one per
hour, and their addresses collect in `POSTS.json` in posting order.

## Contents

- `POSTS.json` — the entered post addresses, one to four of them.
- `main.ts` — a small offline checker for that list (Node 22.18+,
  standard library only, nothing to install).
- `LICENSE` — MIT terms for the code in this repository.

## Checking the list

```sh
node main.ts
```

The checker confirms the list holds between one and four distinct
https X status URLs, all from a single account, prints them in
order, and exits with status 0. A malformed file, a duplicate, a
mixed account, or a fifth post makes it exit non-zero instead, so
mistakes surface before submission rather than after.

The badges above are live and follow this entry's rank and reward
on the bounty page while scoring settles.

## Posts

1. https://x.com/yanethbal/status/2135513982773723611

## License

MIT — see `LICENSE`.
