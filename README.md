# makefun-boost-x-20261222

[![make.fun · boost-x-daily-20261222-2000](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/jink8904/makefun-boost-x-20261222/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/jink8904/makefun-boost-x-20261222/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)

This repository holds one day's entry for the daily Boost X bounty on
make.fun. The public X posts being entered are listed in `POSTS.json`,
and `main.ts` is a small checker for that list: it insists on one to
four distinct http(s) URLs, prints them numbered, and reports how many
more are needed to reach four.

## Running it

You need Node 22.18 or newer. There are no dependencies to install and
the script never touches the network.

```sh
node main.ts
```

A good list prints each post on its own numbered line, ends with the
total, and exits 0. An empty list, more than four posts, a repeated
URL, or an entry that is not a URL prints the reason instead and exits
non-zero. The badges at the top are live and follow this entry's rank
and reward on make.fun as the day plays out.

## Posts

1. https://x.com/yanethbal/status/2135513982773723611
2. https://x.com/yanethbal/status/2135525354366496904
3. https://x.com/yanethbal/status/2135541630883307878
4. https://x.com/yanethbal/status/2135556198774747572
