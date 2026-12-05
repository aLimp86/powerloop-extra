# PowerLoop Extra Cards

**The five optional companion cards to [PowerLoop Card](https://github.com/aLimp86/powerloop-card)** – history charts, cost balance, year comparison, plant data and the consumer list.

The ring is the star. These cards are for everyone who wants more: where the energy came from, what it cost, and how the year is going.

![PowerLoop Extra Cards](docs/preview.png)

German and English are built in; every card follows your Home Assistant language or its own `language: de | en`.

---

## Included

| Tag | `section` | Content |
|---|---|---|
| `custom:powerloop-details-card` | `details` | history charts for PV (strings), grid and battery |
| `custom:powerloop-money-card` | `money` | cost and feed-in balance |
| `custom:powerloop-year-card` | `year` | year comparison with monthly bars |
| `custom:powerloop-tech-card` | `tech` | technical plant data incl. payback |
| `custom:powerloop-consumer-card` | `cons` | device list with its own consumption chart |

All cards share the same visual editor and configuration language as the ring.

## Installation

### HACS (recommended)

1. HACS → **Frontend** → top-right menu → **Custom repositories**.
2. URL: `https://github.com/aLimp86/powerloop-extra`, category **Dashboard**.
3. Install “PowerLoop Extra Cards” and reload Home Assistant (clear the browser cache).

### Manual

1. Copy `dist/powerloop-extra.js` to `config/www/powerloop-extra.js`.
2. Settings → Dashboards → **Resources** → add a resource:
   - URL: `/local/powerloop-extra.js`
   - Type: **JavaScript module**
3. Reload the page.

> The extra cards work **without** the main package. Install both and you get the ring and the extra cards side by side.

## Quick start

```yaml
type: custom:powerloop-details-card
pv: sensor.pv_power
load: sensor.house_power
grid_import: sensor.grid_import
grid_export: sensor.grid_export
battery: sensor.battery_power
pv_strings:
  - name: String 1
    entity: sensor.pv_string_1_power
  - name: String 2
    entity: sensor.pv_string_2_power
```

In the dashboard editor → **Edit**: every card opens its matching visual editor, which only shows the fields that card actually reads.

![Editor](docs/editor.png)

### Import from the Energy dashboard

The *“Import from Energy dashboard”* button fills in everything the official Energy dashboard knows:

| Field | Source |
|---|---|
| `price` / `feed_in_price` | grid import and export → price entities |
| `pv_total_entities` | all solar sources (sum for the plant card) |
| `year.pv` | all solar sources |
| `year.buy` / `year.sell` | grid import / export |
| `year.charge` / `year.discharge` | battery charge / discharge |

Only empty fields are filled, nothing is overwritten. The editor then lists what was set – and every assignment stays editable.

## Details

Needs long-term statistics or recorder history. Shows PV strings individually, grid import, export and battery flow; without statistics the card falls back to the plain sensors.

## Cost

Two ways: your own cost and feed-in entities (`cost_saved_*`, `feed_in_*`) or the calculation from consumption × price. The load breakdown shows which share came from PV, battery and grid.

## Year comparison

```yaml
type: custom:powerloop-year-card
year:
  pv: [sensor.pv_string_1_total, sensor.pv_string_2_total]
  buy: sensor.grid_import_total
  sell: sensor.grid_export_total
  charge: sensor.battery_charge_total
  discharge: sensor.battery_discharge_total
  start_year: 2023
```

Bars per month and year, built purely from long-term statistics.

## Plant

Technical facts as blocks: commissioning, cost, kWp, storage, inverter, serial numbers, versions – and the payback once cost and yield are known.

It needs no live sensors, only the stored values and optionally `pv_total_entities` for the total yield.

## Consumers

```yaml
type: custom:powerloop-consumer-card
devices:
  - name: Heat pump
    entity: sensor.heatpump_power
    icon: mdi:heat-pump
  - name: Washing machine
    entity: sensor.washer_power
    icon: mdi:washing-machine
```

Device list sorted by current power, with its own consumption chart over 24 hours or 7 days.

## Requirements and limits

- Home Assistant 2024.6 or newer (sections view).
- Details and year comparison need long-term statistics; without them they stay empty.
- Values are read only, the cards never write.

## License

MIT – see [LICENSE](LICENSE).
