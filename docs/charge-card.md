# PowerLoop Charge Card (Beta)

Die Karte ist in PowerLoop Extra integriert. Es wird keine zusätzliche JavaScript-Ressource benötigt.

### Konfiguration

Die Auswahl einer einzigen Ladeleistungs-, Ladezustands- oder Wallbox-Statusentität genügt. Weitere Entitäten sind optional. Nicht konfigurierte Abschnitte werden ausgeblendet; konfigurierte, aber nicht verfügbare Werte erscheinen als „–“. Ist keine Entität konfiguriert, erscheint eine Einrichtungshilfe. Die Kartenansicht erzeugt keine Testdaten.

Der visuelle Editor bietet die Feldgruppen Laden/Wallbox, Fahrzeug, Ladevorgang, Stromquelle und technische Messwerte. Wenn HA die Geräte- und Entitätsregistrierung im Frontend bereitstellt, kann ein Wallbox- und Fahrzeuggerät ausgewählt werden. Die Schaltfläche übernimmt nur eindeutige Vorschläge in noch leere Felder; die Vorschläge sind anschließend zu überprüfen. Bei fehlender Gerätezuordnung funktioniert die manuelle Entitätsauswahl.

Beispiel (Sensor-IDs müssen auf die tatsächlichen IDs der eigenen Installation angepasst werden):

```yaml
type: custom:powerloop-charge-card
title: Elektromobilität
vehicle_name: Mein E-Auto
wallbox_name: Garage
vehicle_style: compact # compact, suv, sedan, sport
entities:
  power: sensor.wallbox_charging_power
  status: sensor.wallbox_status
  plug: binary_sensor.wallbox_connected
  soc: sensor.vehicle_battery_level
  target_soc: number.vehicle_charge_limit
  range: sensor.vehicle_electric_range
  remaining: sensor.vehicle_charge_time_remaining
  session_energy: sensor.wallbox_session_energy
  duration: sensor.wallbox_session_duration
  session_cost: sensor.evcc_session_cost
  session_solar_share: sensor.evcc_session_solar_share
  pv_power: sensor.ev_pv_power
  grid_power: sensor.ev_grid_power
  battery_power: sensor.ev_home_battery_power
  current: sensor.wallbox_current
  max_current: number.wallbox_limit
  max_power: sensor.wallbox_max_power
  current_l1: sensor.wallbox_current_l1
  current_l2: sensor.wallbox_current_l2
  current_l3: sensor.wallbox_current_l3
```

- **Leistung**: Wallboxmessung hat Vorrang; ein zusätzlich ausgewählter Fahrzeugleistungssensor wird separat bezeichnet. Die an der Batterie ankommende Leistung kann wegen Ladeverlusten geringer sein.
- **Status**: Textstatus gängiger Charger und IEC A/B/C sowie Binärsensoren; für numerischen go-e API-v1-Status ist eine explizite Auswahl des Statusprofils nötig. Positive Leistung mit gleichzeitig getrenntem Stecker wird als widersprüchlich ausgewiesen. Das reine Ein-/Aus-Signal für Ladefreigabe darf nicht als „Lädt“-Sensor zugeordnet werden.
- **Quellen**: Die drei optionalen Sensoren müssen Leistungen *zum Fahrzeug* beschreiben, nicht die gesamte PV-Produktion, den gesamten Haus-Netzbezug oder die allgemeine Akkuleistung. Unbekannte Anteile werden nicht automatisch als Netzstrom bezeichnet; Übermeldungen werden angezeigt.
- **Session**: Nur sessionbezogene Entitäten verwenden, keine Lebensdauerzähler. Der Solaranteil der Session ist vom momentanen Energiemix getrennt; keine fiktiven Kosten oder SOC.
- **Zeit**: Dauer mit der HA-Einheit Sekunden/Minuten/Stunden oder ISO-8601-Zeitstempel mit Zeitzone. Bei aktiver Ladung wird eine ungefähre Ende-Uhrzeit aus dem vorhandenen Restzeitsensor angezeigt.
- **Einheiten**: W/kW/MW/mW, Wh/kWh/MWh, A, V, km/mi, °C/°F, Prozent. Bei Sensoren ohne Einheiten kann die passende Einheit optional im YAML explizit hinterlegt werden; Beispiel `units: {power: W}`. Bei Prozent wird ohne Einheit Prozent angenommen. Sessionkosten benötigen eine Währung, z. B. EUR, oder `currency: EUR` im YAML.
- **Datenschutz**: Keine API-Zugriffe der Karte außer den vom HA-Frontend bereits gelieferten Entitätswerten. Kein externer Bildhost.

## Welche Integrationen liefern welche Daten?

Nicht jeder Hersteller liefert jeden Messwert. SoC/Reichweite/Ladeziel kommen üblicherweise aus einer Fahrzeug-API oder EVCC und fehlen bei vielen AC-Wallboxen.

| Integration | Relevante Felder (je nach Gerät/Modell) |
|---|---|
| [Wallbox, offizielles HA-Handbuch](https://www.home-assistant.io/integrations/wallbox/) | Ladeleistung, Statusbeschreibung, geladene Energie, Stromlimit, ggf. EV-SOC |
| [Tesla Wall Connector](https://www.home-assistant.io/integrations/tesla_wall_connector/) | Ladestatus, Ladeleistung, elektrische Messwerte, Energie; keine allgemeine Annahme eines Fahrzeug-SOC |
| [Easee](https://github.com/nordicopen/easee_hass) | Status, Leistung, Sessionenergie, Strom, je nach Gerät Phasenattribute |
| [go-e API v1](https://github.com/mikrohard/hass-goecharger-v1) | Fahrzeugstatus, Leistung (gesamt/Phase), Spannungen/Ströme, Sessionenergie, Stromgrenzen |
| [Zaptec](https://github.com/custom-components/zaptec) | Status, Strom, Energie |
| [EVCC](https://docs.evcc.io/de/reference/state/) / [HA-Anbindung](https://docs.evcc.io/en/smarthome/home-assistant/) | Ladepunkt, Fahrzeug-SOC, Sessionenergie, Lademodus, zusätzliche Daten der PV-/Energieverwaltung |
| [Tesla Fleet](https://www.home-assistant.io/integrations/tesla_fleet/) | SOC, Reichweite, Ladelimit, Ladezustand, Fahrzeugleistung/Spannung nach Modell |
| [VW Connect (Community)](https://github.com/rafaelhutter/ha-volkswagen-connect) | SOC, Reichweite, Ziel, Ladeleistung/-status, Restladezeit und Stecker, abhängig von API/Verfügbarkeit |

Die Karte ist integrationsneutral; proprietäre Statuscodes müssen ggf. vorher per HA-Template in einen verständlichen Zustand umgesetzt oder im Editor passend gewählt werden.


## Tests

Siehe `npm test` im Hauptverzeichnis.
