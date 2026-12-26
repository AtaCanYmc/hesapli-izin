<p align="center">
  <img src="public/logo-banner.jpg" alt="Hesaplı İzin" width="640">
</p>

<p align="center">
  Annual leave planner for Turkey. It finds the leave days that join public holidays and weekends into the longest breaks.
</p>

<p align="center">
  <a href="https://atacanymc.com.tr/hesapli-izin/"><strong>Open the app</strong></a> ·
  <a href="README_TR.md">Türkçe</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a> ·
  <a href="docs/DESIGN.md">Design</a> ·
  <a href="ROADMAP.md">Roadmap</a>
</p>

<p align="center">
  <a href="https://github.com/AtaCanYmc/hesapli-izin/actions/workflows/ci.yml"><img src="https://github.com/AtaCanYmc/hesapli-izin/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
  <a href="https://github.com/AtaCanYmc/hesapli-izin/releases"><img src="https://img.shields.io/github/v/release/AtaCanYmc/hesapli-izin" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/AtaCanYmc/hesapli-izin" alt="MIT license"></a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/screenshots/home-dark.png">
  <img src=".github/screenshots/home-light.png" alt="Year planner for 2027 with a selected break: 1.5 leave days for 9 days off, 6 to 14 March">
</picture>

## Contents

- [What It Does](#what-it-does)
- [Quick Start](#quick-start)
- [Planning Modes](#planning-modes)
- [Rules](#rules)
- [Exports](#exports)
- [Project Structure](#project-structure)
- [FAQ](#faq)
- [Contributing](#contributing)
- [License](#license)

## What It Does

Set a leave budget and a year from 2026 to 2050. The app lists the date ranges that return the most time off, using public holidays, religious holidays, and official half-days.

Sample results for 2027 with a 5-day budget:

| Dates | Leave used | Days off |
| :--- | :---: | :---: |
| 6 to 11 March | 0.5 | 6 |
| 6 to 14 March | 1.5 | 9 |
| 23 April to 2 May | 5 | 10 |

Add a break to your plan to lock its dates. The app then recalculates suggestions for the leave you have left.

<img src=".github/screenshots/plan-cart.png" alt="Plan panel holding the 6 to 14 March break with 3.5 leave days remaining" width="380">

Calculations run in the browser, and plans stay in `localStorage`. After the first visit the app works offline and can be installed as a PWA.

## Quick Start

Requires Node.js 18, 20, or 22.

```bash
git clone https://github.com/AtaCanYmc/hesapli-izin.git
cd hesapli-izin
npm ci
npm run dev
```

Open `http://localhost:3000`.

To create the static production build in `./out`:

```bash
npm run build
```

## Planning Modes

| Mode | Identifier | Ranks by | Tie-breaker |
| :--- | :--- | :--- | :--- |
| Maximum efficiency | `max-roi` | Days off per leave day | Total days off |
| Long blocks | `long-block` | Total days off | Days off per leave day |
| Half-day focus | `arefe-focused` | Number of half-days used | Days off per leave day |

See [Architecture](docs/ARCHITECTURE.md#calculation-engine) for how candidates are generated and filtered.

## Rules

All rules are optional and off by default.

| Rule | Setting | Effect |
| :--- | :--- | :--- |
| Friday counts as 2 days | `includeFridayPenalty` | Doubles the cost of Friday leave, for employers that also deduct Saturday. |
| Minimum block | `minBlockEnabled` | Shows only breaks of at least `minBlockDays` until the plan contains one. |
| Custom holidays | `customHolidays` | Adds company or administrative days off, as full or half days. |

## Exports

| Output | Scope | Notes |
| :--- | :--- | :--- |
| iCalendar (`.ics`) | One package | Imports as an all-day event. |
| Leave request | One package | Opens a printable page that can be saved as PDF. |
| CSV | All listed packages | UTF-8 with BOM and semicolons, for Turkish text in Excel. |
| Share | One package or the whole plan | WhatsApp for both. The system share sheet covers single packages. |

## Project Structure

```text
hesapli-izin/
├── .github/        # CI, Pages deployment, issue forms, screenshots
├── docs/           # Architecture and design notes
├── public/         # PWA manifest, icons, social card
├── src/
│   ├── app/        # Layout, page, global styles
│   ├── components/ # Result, year planner, options, control panel
│   ├── data/       # Holiday snapshot, not read by the engine
│   ├── lib/        # Optimizer, holiday table, exports
│   ├── store/      # Persisted Zustand store
│   └── types/      # Shared TypeScript types
├── next.config.js  # Static export, base path, PWA
└── tailwind.config.js
```

## FAQ

**Does a 10-day block satisfy Article 56 of Labor Law No. 4857?**
Not by itself. The app counts calendar days, while the law excludes weekly rest days and public holidays from annual leave. Confirm with your HR department.

**How reliable are the religious holiday dates?**
They come from a fixed table in `src/lib/turkeyHolidays.ts`. Check them against the Diyanet calendar and official announcements before booking.

**Does it support a six-day work week?**
Not yet. Saturday and Sunday are treated as days off. Support is listed in the [roadmap](ROADMAP.md).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) for setup, branch names, and commit format. Holiday corrections are welcome with a link to the official source. Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
