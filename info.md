# PowerLoop Extra Cards

**One click, done** – the five companion cards to the [PowerLoop Card](https://github.com/aLimp86/powerloop-card): history charts, cost balance, year comparison, plant data and the consumer list.

Add a card and it picks up PV, grid and battery from your Home Assistant Energy dashboard immediately. One more click adds prices, year statistics and all consumers that have a power sensor. Costs, savings, self-sufficiency and payback are calculated by the cards.

The editor only asks for what the current card really uses – and shows what is already set.

![PowerLoop Extra Cards](docs/preview.png)

```yaml
type: custom:powerloop-details-card
pv: sensor.pv_power
load: sensor.house_power
grid: sensor.grid_power
battery: sensor.battery_power
```

Included: `powerloop-details-card`, `powerloop-money-card`, `powerloop-year-card`, `powerloop-tech-card`, `powerloop-consumer-card`.

Full documentation in the [README](README.md).
