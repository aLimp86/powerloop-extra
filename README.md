# PowerLoop Extra Cards

**The six companion cards to [PowerLoop Card](https://github.com/aLimp86/powerloop-card)** – history charts, cost balance, year comparison, plant data, the consumer list and EV charging.

They follow the same idea as the ring: **one click, done.** Add a card and it picks up what your Home Assistant Energy dashboard already knows. One button in the editor fills the rest – prices, year statistics and the consumers that also expose a power sensor.

![PowerLoop Extra Cards – Details and Consumers](docs/preview.png)

[![Add to Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=aLimp86&repository=powerloop-extra)

---

## The cards

| Tag | What it shows |
|---|---|
| `custom:powerloop-details-card` | history charts for PV (strings), grid and battery |
| `custom:powerloop-money-card` | cost and feed-in balance |
| `custom:powerloop-year-card` | year comparison with monthly bars |
| `custom:powerloop-tech-card` | technical plant data incl. payback |
| `custom:powerloop-consumer-card` | device list with its own consumption chart |
| `custom:powerloop-charge-card` | EV and wallbox charging (beta) |

## One-click setup

1. **Add the card.** PV, grid and battery are taken from your Energy dashboard immediately – the charts and live values work without configuration.
2. **Optional: one more click.** *“Aus Energie-Dashboard übernehmen”* adds prices, the five year statistics and all consumers that have a power sensor.
3. **Done.** Costs, savings, self-sufficiency and the payback are calculated by the cards.

The editor shows a status line per card: what is set, what is calculated, what is still missing. It only marks categories the current card actually uses – the plant card, for example, only asks for prices.

![Editor](docs/editor.png)

## Installation

### Home Assistant Marketplace (recommended)

The Marketplace is the built-in successor of HACS.

1. Open **Marketplace** in the Home Assistant sidebar.
2. **Browse** → **Add via link** (at the bottom) → paste `https://github.com/aLimp86/powerloop-extra` → **Add**.
3. Open the entry → **Install** → reload Home Assistant and clear the browser cache.

Or simply click the button above – it opens the repository directly in your Home Assistant.

### Manual

1. Copy `dist/powerloop-extra.js` to `config/www/powerloop-extra.js`.
2. Settings → Dashboards → **Resources** → add:
   - URL: `/local/powerloop-extra.js`
   - Type: **JavaScript module**
3. Reload the page.

> The extra cards work **without** the main package. Install both and you get the ring and the extra cards side by side.

## Details

Needs long-term statistics or recorder history. PV comes from one total sensor **or** the sum of the strings, grid from one signed sensor or two separate ones. “Yield today” and “grid today” are taken from the statistics when you have no daily counters.

### Theoretical usable battery SOC (optional)

When the battery sensor sticks at `0 %` during winter although the storage still has usable energy above its reserve, the battery tab can show an additional **Theoretical** row:

```yaml
type: custom:powerloop-details-card
soc_theory:
  charge: sensor.battery_charge_total
  discharge: sensor.battery_discharge_total
  soc_base: 0.1          # last known real SOC > 0 (%)
  charge_base: 6843.62   # charge counter at that moment (kWh)
  discharge_base: 6027.01
```

It starts at `soc_base` and adds the charge/discharge counter difference scaled by the usable capacity (`battery_capacity × (1 − winter_reserve)`), clamped to 0–100 %. As soon as the real SOC reports above 0 %, that value is adopted as the new baseline (remembered per browser) and shown directly; when it drops back to 0 %, the calculation continues from that last real value. The row is hidden when `soc_theory` is not configured.

## Cost balance

Two ways: your own cost and feed-in entities (`cost_saved_*`, `feed_in_*`) or the calculation from the energy values and the two prices. Without a price the card shows `–` instead of made-up costs. The load breakdown shows which share came from PV, battery and grid.

## Year comparison

```yaml
type: custom:powerloop-year-card
year:
  pv: [sensor.pv_string_1_total, sensor.pv_string_2_total]
  buy: sensor.grid_import_total
  sell: sensor.grid_export_total
  charge: sensor.battery_charge_total
  discharge: sensor.battery_discharge_total
```

Bars per month and year from long-term statistics. The import button fills all five.

## Plant

Technical facts as blocks: commissioning, cost, kWp, storage, inverter, serial numbers, versions – and the payback, calculated from the statistics and the purchase price. Everything is optional; empty fields are hidden.

## Consumers

```yaml
type: custom:powerloop-consumer-card
devices:
  - name: Heat pump
    entity: sensor.heatpump_power
    icon: mdi:heat-pump
```

The import takes every device from the Energy dashboard that also has a power sensor. Devices with only an energy counter are skipped – the chart needs watts.

## Card height in sections view

The cards fill the height you assign with `grid_options.rows`. Give several cards the same value to line them up:

```yaml
type: custom:powerloop-details-card
grid_options:
  columns: full
  rows: 10
```

Without `rows` a card keeps its natural content height, so existing dashboards are unchanged.

On narrow screens (≤ 768 px) or when the system text size is enlarged, the cards use their natural content height instead, so no fixed empty space remains and nothing is clipped.

## Language

German and English are built in, following your Home Assistant language. Override per card with `language: de | en`.

## Requirements and limits

- Home Assistant 2024.6 or newer (sections view).
- History charts and the year comparison need long-term statistics; without them those views stay empty.
- Values are read only, the cards never write.

## License

MIT – see [LICENSE](LICENSE).

## Notes on data and testing

An unavailable reading is not a measured zero. With configured savings/feed-in amount sensors, the Money and Tech cards use those readings where applicable. Otherwise, monetary values derived from energy history use the current tariff and are estimates; net meters cannot identify the original energy source of every battery discharge.

For development on Linux with Node.js 22 or newer, run `npm install` and `npm test`. The tests mount the actual cards in headless Chromium with synthetic Home Assistant state and recorder responses. No Home Assistant instance is needed.


## Charge Card (beta)

![PowerLoop Charge Card](docs/charge-preview.png)

The all-new **PowerLoop Charge** card is included in the same JavaScript resource. It is read-only and uses actual Home Assistant sensor values, with no demo mode or external artwork requests. Choose from four anonymous EV silhouettes (compact, SUV, sedan, sport). The card can work with just a wallbox sensor; every other field is optional. Configure it using the visual editor or YAML:

```yaml
type: custom:powerloop-charge-card
title: Electric mobility
vehicle_style: compact
entities:
  power: sensor.wallbox_charging_power
  status: sensor.wallbox_status
  soc: sensor.vehicle_battery_level
  target_soc: number.vehicle_charge_limit
  session_energy: sensor.wallbox_session_energy
```

Replace the example IDs with your own entities. Choose explicitly vehicle-assigned power sensors for the optional solar/grid/battery source split, not household totals. Unconfigured sections are hidden and missing values are marked with a dash, not invented. The card does not control any devices.

See [Charge Card configuration and integrations](docs/charge-card.md) for all options and supported sensor types. The five existing cards retain their configuration. If you previously added the standalone beta resource, remove that duplicate resource once this bundle is loaded. For development, run `npm run build` to regenerate the single JavaScript bundle, and `npm test` to run the regression suites.
