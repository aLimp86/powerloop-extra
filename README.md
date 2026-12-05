# PowerLoop Extra Cards

**Die fünf optionalen Begleitkarten zu [PowerLoop Card](https://github.com/aLimp86/powerloop-card)** – Verlaufsgrafen, Kostenbilanz, Jahresvergleich, Anlagendaten und Verbraucherliste.

Der Star ist der Ring. Diese Karten sind für alle gedacht, die mehr sehen wollen: woher die Energie kam, was sie gekostet hat und wie das Jahr läuft.

![PowerLoop Extra Cards](docs/preview.png)

> Die Beschriftungen sind deutsch. `locale` steuert nur Zahlen- und Datumsformatierung.

---

## Enthalten

| Tag | `section` | Inhalt |
|---|---|---|
| `custom:powerloop-details-card` | `details` | Verlaufsgrafen für PV (Strings), Netz und Batterie |
| `custom:powerloop-money-card` | `money` | Kosten- und Vergütungsbilanz |
| `custom:powerloop-year-card` | `year` | Jahresvergleich mit Monatsbalken |
| `custom:powerloop-tech-card` | `tech` | Technische Anlagendaten inkl. Amortisation |
| `custom:powerloop-consumer-card` | `cons` | Geräteliste mit eigenem Verbrauchsgrafen |

Alle Karten teilen denselben visuellen Editor und dieselbe Konfigurationssprache wie der Ring.

## Installation

### HACS (empfohlen)

1. HACS → **Frontend** → Menü oben rechts → **Benutzerdefinierte Repositories**.
2. URL eintragen: `https://github.com/aLimp86/powerloop-extra`, Kategorie **Dashboard**.
3. „PowerLoop Extra Cards“ installieren und Home Assistant neu laden (Browser-Cache leeren).

### Manuell

1. `dist/powerloop-extra.js` nach `config/www/powerloop-extra.js` kopieren.
2. Einstellungen → Dashboards → **Ressourcen** → Ressource hinzufügen:
   - URL: `/local/powerloop-extra.js`
   - Typ: **JavaScript-Modul**
3. Seite neu laden.

> Die Extra-Karten funktionieren **ohne** das Haupt-Paket. Wer beides installiert, bekommt den Ring und die Zusatzkarten nebeneinander.

## Schnellstart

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

Im Dashboard-Editor auf **Bearbeiten** → jede Karte öffnet den passenden visuellen Editor.

![Editor](docs/editor.png)

### Aus dem Energie-Dashboard übernehmen

Der Button *„Aus Energie-Dashboard übernehmen“* im Editor füllt alles, was im offiziellen Energie-Dashboard hinterlegt ist:

| Feld | Quelle |
|---|---|
| `price` / `feed_in_price` | Netzbezug und Einspeisung → Preis-Entitäten |
| `pv_total_entities` | alle Solarquellen (Summe für die Anlagenkarte) |
| `year.pv` | alle Solarquellen |
| `year.buy` / `year.sell` | Netzbezug / Einspeisung |
| `year.charge` / `year.discharge` | Batterie laden / entladen |

Nur leere Felder werden gefüllt, nichts wird überschrieben. Der Editor listet danach auf, was gesetzt wurde – jede Zuweisung bleibt frei änderbar.

## Details

Braucht Langzeitstatistiken oder Recorder-Historie. Zeigt PV-Strings einzeln, Netzbezug, Einspeisung und Batteriefluss; ohne Statistik fällt die Karte auf die normalen Sensoren zurück.

## Kosten

Zwei Wege: eigene Kosten- und Vergütungs-Entitäten (`cost_saved_*`, `feed_in_*`) oder die Berechnung aus Verbrauch × Preis. Die Aufteilung der Last zeigt, welcher Anteil aus PV, Batterie und Netz kam.

## Jahresvergleich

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

Balken je Monat und Jahr, ausschließlich aus Langzeitstatistiken.

## Anlage

Technische Fakten als Kartenblöcke: Inbetriebnahme, Kosten, kWp, Speicher, Wechselrichter, Seriennummern, Versionen – und die Amortisation, sobald Kosten und Vergütung bekannt sind.

Braucht keine Live-Sensoren, nur die hinterlegten Werte und optional `pv_total_entities` für die Erzeugungssumme.

## Verbraucher

```yaml
type: custom:powerloop-consumer-card
devices:
  - name: Wärmepumpe
    entity: sensor.heatpump_power
    icon: mdi:heat-pump
  - name: Waschmaschine
    entity: sensor.washer_power
    icon: mdi:washing-machine
```

Geräteliste, sortiert nach aktueller Leistung, mit selbst gezeichnetem Verbrauchsgrafen über 24 Stunden oder 7 Tage.

## Voraussetzungen und Grenzen

- Home Assistant 2024.6 oder neuer (Sections-Ansicht).
- Details und Jahresvergleich brauchen Langzeitstatistiken; ohne sie bleiben sie leer.
- Werte werden nur gelesen, die Karten schreiben nichts.

## Lizenz

MIT – siehe [LICENSE](LICENSE).
