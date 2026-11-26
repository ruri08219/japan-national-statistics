# japan-national-statistics

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ruri08219/japan-national-statistics/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ruri08219/japan-national-statistics/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Nippon Numbers — a working national statistics site for Japan, built for the
[make.fun bounty "Make the best national statistics site"](https://make.fun/bounty/best-national-statistics-site-20261126-0539).
Static files, no build step, no network request: every figure is a real
published number with its source and year, and every control works.

- **Overview** — `#/` — headline indicators (population, GDP, unemployment, inflation, life expectancy), the shrinking population, the age structure, and the five largest prefectures.
- **Population** — `#/population` — population by year 2015–2024 with a year selector, the age structure, births, deaths and life expectancy.
- **Economy** — `#/economy` — tabbed views for output (GDP and indicators), work (labour force, employment, unemployment) and prices (CPI 2019–2024).
- **Prefectures** — `#/prefectures` — all 47 prefectures in a searchable, sortable, filterable table, with CSV download and a top-10 chart.
- **Trade** — `#/trade` — exports, imports and balance for 2024, and where Japan's exports go.
- **Sources** — `#/sources` — where every number comes from, and the notes that keep the figures honest.

Figures come from the Statistics Bureau of Japan, the World Bank, the IMF,
the Ministry of Health, Labour and Welfare and the Ministry of Finance.
The site is an independent project, not affiliated with any of them.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — or open `app/index.html` directly.
To hand the entry in:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
