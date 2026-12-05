# PowerLoop Extra Cards

Die fünf optionalen Begleitkarten zum [PowerLoop Card](https://github.com/aLimp86/powerloop-card) Ring: Verlaufsgrafen, Kostenbilanz, Jahresvergleich, Anlagendaten und Verbraucherliste.

Gleicher Editor, gleiche Konfigurationssprache, gleiche Optik – nur mehr Tiefe. Der Ring bleibt der Star.

![PowerLoop Extra Cards](docs/preview.png)

```yaml
type: custom:powerloop-details-card
pv: sensor.pv_power
load: sensor.house_power
grid_import: sensor.grid_import
grid_export: sensor.grid_export
battery: sensor.battery_power
```

Enthalten: `powerloop-details-card`, `powerloop-money-card`, `powerloop-year-card`, `powerloop-tech-card`, `powerloop-consumer-card`.

Vollständige Dokumentation im [README](README.md).
