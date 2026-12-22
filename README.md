# makefun-boost-x-20261222

[![make.fun · boost-x-daily-20261222-2000](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/jink8904/makefun-boost-x-20261222/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/jink8904/makefun-boost-x-20261222/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)

Entry repository for a daily Boost X bounty on make.fun. The submitted
posts live in `POSTS.json` as a short list of public X post URLs, and
`main.ts` sanity-checks that list before anything is handed in: it
expects one to four distinct, non-empty http(s) URLs and prints them
numbered, with a total at the end.

## Usage

Requires Node 22.18 or newer. No dependencies and no network access.

```sh
node main.ts
```

A healthy run lists each post on its own numbered line, finishes with
the total, and exits with status 0. A malformed list — empty, over
four entries, duplicated, or holding something that is not a URL —
prints the reason and exits non-zero. The badges above are live and
track this entry's rank and reward on make.fun.
