# PowerLoop Extra Cards

**Six focused companion cards** – the six companion cards to the [PowerLoop Card](https://github.com/aLimp86/powerloop-card): history charts, cost balance, year comparison, plant data, the consumer list and EV charging.

Add a card, open its Quick setup panel, and import matching empty fields from your Home Assistant Energy dashboard. Configure the remaining sources using native selectors. Existing values are preserved. Charge is a read-only EV and wallbox dashboard.

The editor only asks for what the current card really uses – and shows what is already set.


```yaml
type: custom:powerloop-details-card
pv: sensor.pv_power
load: sensor.house_power
grid: sensor.grid_power
battery: sensor.battery_power
```

Included: `powerloop-details-card`, `powerloop-money-card`, `powerloop-year-card`, `powerloop-tech-card`, `powerloop-consumer-card`, `powerloop-charge-card`.

Full documentation in the [README](README.md).
