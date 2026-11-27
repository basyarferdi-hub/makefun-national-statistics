[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/basyarferdi-hub/makefun-national-statistics/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/basyarferdi-hub/makefun-national-statistics/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# NusaData — Indonesia in numbers (make.fun entry)

A national statistics site for Indonesia: the pages, charts and sections a
visitor exploring a country's statistics needs, each reached from the
navigation, with real figures in place and every figure carrying its source
and year.

- Bounty: https://make.fun/bounty/best-national-statistics-site-20261126-0539
- Run it: `node serve.ts` in this repository, then open
  http://localhost:8080 — or serve `app/` with any static server, `app/` at
  its root. No build step and no network: every script, style and figure is
  a file in this repository, and the layout works on a phone as well.
- Pages: **Overview** (eight headline indicators, population growth since
  1971, largest provinces, the country at a glance) · **Population** (age
  pyramid, growth, people facts) · **Economy** (a working indicator
  switcher — GDP growth, inflation, poverty, unemployment — plus GDP by
  sector and trade facts) · **Society** (health, schooling, living
  standards, religions) · **Provinces** (an explorer for all 38 provinces
  with island filter, and the full table, sortable by every column) ·
  **Sources** (every figure listed with its publisher and year).
- Figures are the published releases of BPS (Badan Pusat Statistik), the
  World Bank, Bank Indonesia and APJII, held in `app/data.js`; densities and
  shares are worked out by the site itself so its pages cannot disagree.
- Layout: `main.ts` hands the site in (copies `app/` + `screenshots/` to
  the output and writes `dossier.json` via the kit's
  `vendor/makefun-frontend.ts`); the site's own source is split by job
  under `app/` — `data.js` (the figures), `charts.js` (hand-drawn SVG
  charts, no library), `views.js` (one renderer per page), `format.js`,
  `main.js` (the router), `style.css`.
- Screenshots in `screenshots/` are real captures of this site running in
  a browser, desktop and phone. MIT licensed.
