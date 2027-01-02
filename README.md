# PowerLoop Extra Cards

**The six companion cards to [PowerLoop Card](https://github.com/aLimp86/powerloop-card)** – history charts, cost balance, year comparison, plant data, the consumer list and EV charging.

Each card has its own focused visual editor. For Details and Money, the initial preview can use compatible live power sources from your Energy dashboard. The **Quick setup** import fills other matching empty fields, while keeping existing choices intact.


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
| `custom:powerloop-charge-card` | read-only EV and wallbox charging |

## Quick setup

1. **Add a card.** Its editor shows only the fields that the chosen card uses.
2. Open **Quick setup** and click **Import from Energy dashboard** to fill supported empty fields. Details and Money can obtain live power sources, while statistics, tariffs and consumer sensors are imported where relevant. Existing values and signed/split alternatives are preserved.
3. Review the selected entities and provide any missing sources manually. Optional fields remain optional. Charge has its own vehicle/wallbox device suggestions.

The editor uses compact groups, configured-field counts and native Home Assistant selectors. Daily and monthly energy values may be individual sensors, sums or fixed kWh overrides. The [entity coverage matrix](docs/entity-audit.md) explains what each source does.


## Installation

### Home Assistant Marketplace (recommended)

The Marketplace is the built-in successor of HACS.

1. Open **Marketplace** in the Home Assistant sidebar.
2. **Browse** → **Add via link** (at the bottom) → paste `https://github.com/aLimp86/powerloop-extra` → **Add**.
3. Open the entry → **Install** → reload Home Assistant and clear the browser cache.

Or simply click the button above – it opens the repository directly in your Home Assistant.

### Manual

1. Download `powerloop-extra.js` from the [latest release](https://github.com/aLimp86/powerloop-extra/releases/latest) and copy it to `config/www/powerloop-extra.js` (or use `dist/powerloop-extra.js` from the repository).
2. Settings → Dashboards → **Resources** → add:
   - URL: `/local/powerloop-extra.js`
   - Type: **JavaScript module**
3. Reload the page.

> The extra cards work **without** the main package. Install both and you get the ring and the extra cards side by side.

## Details

Needs long-term statistics or recorder history. PV comes from one total sensor **or** the sum of the strings, grid from one signed sensor or two separate ones. “Yield today” and “grid today” are taken from the statistics when you have no daily counters.

### Optional battery settings

Battery capacity and state of charge enable stored-energy and approximate time estimates. Set `battery_capacity` in kWh or choose a `battery_capacity_entity` (entity unit is detected; a unitless fixed value is Wh). A `winter_mode` entity reporting `on` and a `winter_reserve` fraction optionally adjust the time estimate.

Configure `charge_mode` and `backup_mode` only if you want to expose Home Assistant `select` entities as controls. The currently reported mode remains authoritative until the selected entity confirms a change.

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

Bars per month and year from long-term energy statistics. The import can fill available matching statistics; `year.start_year` optionally sets the first year (otherwise current year minus three). Battery charge/discharge statistics affect the calculated household load when a battery is present.

## Plant

Technical facts as blocks: commissioning, cost, kWp, storage, inverter, serial numbers, versions – and the payback, calculated from the statistics and the purchase price. Sources are optional; unavailable values are shown as a dash instead of fabricated measurements.

## Consumers

```yaml
type: custom:powerloop-consumer-card
devices:
  - name: Heat pump
    entity: sensor.heatpump_power
    icon: mdi:heat-pump
```

The import uses a device’s configured power sensor or an unambiguous corresponding power sensor. Devices with only an energy counter, or ambiguous related sources, are skipped. The five largest active loads are sorted by power; the configured icon and name are optional.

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

- A current Home Assistant release is recommended for the native statistic and entity selectors; Sections dashboard layouts require Home Assistant 2024.6 or newer.
- History charts and the year comparison need long-term statistics; without them those views stay empty.
- All measurement views, including Charge, are read-only. Details only controls devices when you explicitly configure `charge_mode` or `backup_mode` and select a mode; these use Home Assistant’s own `select.select_option` service.

## License

MIT – see [LICENSE](LICENSE).

## Notes on data and testing

An unavailable reading is not a measured zero. With configured savings/feed-in amount sensors, the Money and Tech cards use those readings where applicable. Otherwise, monetary values derived from energy history use the current tariff and are estimates; net meters cannot identify the original energy source of every battery discharge.

For development on Linux with Node.js 22 or newer, run `npm install` and `npm test`. The tests mount the actual cards in headless Chromium with synthetic Home Assistant state and recorder responses. No Home Assistant instance is needed.


## Charge Card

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

See [Charge Card configuration and integrations](docs/charge-card.md) for all options and supported sensor types. The five existing cards retain their configuration. If you previously added a separate experimental Charge resource, remove the duplicate once this bundle is loaded. For development, run `npm run build` to regenerate the single JavaScript bundle, and `npm test` to run the regression suites.
