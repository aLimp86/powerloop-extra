# Changelog

## 2.0.0 – 2026-12-10

**Milestone: every card configures itself from your Home Assistant Energy dashboard.**

### One-click setup

- Add a card and it takes PV, grid and battery from the Energy dashboard right away.
- One button in the editor adds prices, year statistics and all consumers that have a power sensor.
- The status line shows what is set, what is calculated and what is missing – only for categories the card actually uses.
- **RESET** button next to the import button.

### Calculated instead of configured

- Costs, savings, feed-in and self-sufficiency from your energy values and prices.
- Payback of the plant from the statistics.
- No invented prices: without a price the card shows `–`.

### Fixed

- Details card: the chart is drawn from the strings and the signed grid sensor when no totals are configured; “yield today” and “grid today” come from the statistics.
- Import mapping: `grid` was assigned to the wrong group and skipped for details and cost cards.
- The details card now offers the year statistics in the editor and loads them for day/month values.
- Values below 10 kWh show one decimal.

## 1.8.0 – 2026-12-09

- Battery: one signed sensor or two split ones.
- Import only fills fields the current card shows.

## 1.7.0 – 2026-12-08

- Grid import/export derived when not configured.

## 1.6.1 – 2026-12-08

- Saved costs include the battery discharge.

## 1.6.0 – 2026-12-08

- Editor explains each group and marks optional ones.

## 1.5.1 – 2026-12-08

- Plain numbers are accepted for prices.

## 1.5.0 – 2026-12-08

- Costs, savings and day/month figures are calculated instead of configured.

## 1.4.0 – 2026-12-05

- Year data cached in the browser, statistics loaded only when visible.

## 1.3.0 – 2026-12-05

- Year view loads only the current year and prefetches in the background.

## 1.2.0 – 2026-12-05

- The editor only asks for the fields the selected card actually uses.

## 1.1.0 – 2026-12-05

- German/English language switch.

## 1.0.0 – 2026-12-05

- First release of the companion cards.
