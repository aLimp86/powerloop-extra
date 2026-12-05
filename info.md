# PowerLoop Extra Cards

The five optional companion cards to the [PowerLoop Card](https://github.com/aLimp86/powerloop-card) ring: history charts, cost balance, year comparison, plant data and the consumer list.

Same editor, same configuration language, same look – just more depth. The ring stays the star.

German and English are built in.

![PowerLoop Extra Cards](docs/preview.png)

```yaml
type: custom:powerloop-details-card
pv: sensor.pv_power
load: sensor.house_power
grid_import: sensor.grid_import
grid_export: sensor.grid_export
battery: sensor.battery_power
```

Included: `powerloop-details-card`, `powerloop-money-card`, `powerloop-year-card`, `powerloop-tech-card`, `powerloop-consumer-card`.

Full documentation in the [README](README.md).
