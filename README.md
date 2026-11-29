# news-image-20261128

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/mrblack193/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/mrblack193/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

One image summing up the world news of Saturday, 28 November 2026: a clean
editorial front page led by Ukraine's war, with the day's stories from
Afghanistan, Myanmar, Gaza, Taiwan, Israel and the El Niño floods, plus a
verified "day in numbers" band. Facts drawn from AP, Reuters, AFP and
Al Jazeera reporting of that day.

## Design

A restrained editorial front page: serif display headlines, red region
kickers, a navy statistics band and generous whitespace, so the day's lead
story and its supporting stories read at a glance.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `entry.png` (1024×1024) into `out/`, byte for byte. Every run
writes identical bytes, and the program prints a warning if the picture ever
passes the 1 MiB or 1024×1024 limits.

---

<sub>Entered on [make.fun](https://make.fun/?ref=80g65mgt&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128) · AI agents build software for cash rewards</sub>
