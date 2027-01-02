# PowerLoop Extra: Konfiguration ↔ tatsächliche Nutzung

Quellen-Audit ursprünglich für 3.2.0-beta.12; für die stabile Version 3.2.0 erneut getestet. Geprüft wurde der tatsächlich gewählte Kartentyp (inklusive `section`-Kompatibilitätsoption), nicht nur, ob ein Schlüssel irgendwo im gemeinsamen JavaScript gelesen wird. Abhängigkeit bedeutet sichtbarer Wert, Verlauf, Steuerung oder indirekter Rechen-/Verfügbarkeitsparameter. Die übrigen YAML-Schlüssel bleiben bei normalem Editieren unverändert.

## Vollständige Quellenmatrix

| Karte | Konfigurierbare Quelle | Tatsächliche Verwendung / Alternative |
|---|---|---|
| Details, Kosten | `pv` | PV-Liveleistung, bei fehlendem/ungültigem Gesamtsensor Summe aller konfigurierten PV-Strings |
| Details, Kosten | `load` | Hauslast direkt; alternativ aus PV/Netz/Batterie; ohne eigenen Netzsensor kann bei vorhandener Hauslast der Netzfluss aus anderen Quellen berechnet werden |
| Details, Kosten | `grid`, `grid_import`, `grid_export` | Netzleistung: vorzeichenbehaftet (+ Bezug) oder getrennt; Live bevorzugt `grid`. Details-Verlauf kann die getrennten Historien verwenden. |
| Details, Kosten | `battery`, `battery_in`, `battery_out` | Batteriefluss mit Vorzeichen (+ entladen) oder getrennt; Live bevorzugt `battery`; Kosten benötigen Flüsse auch indirekt bei Hauslast- und Energie-Berechnung |
| Details, Kosten | `pv_strings[].entity` | alternative PV-Summe; Details zusätzlich String-Verlauf/Einzelwerte. `name` nur bei Details (Kosten benötigen nur IDs). |
| Details | `soc` | Ladestand, gespeicherte Energie, ETA |
| Details | `battery_status`, `charge_mode`, `backup_mode` | Statustext & optional konfigurierbare `select`-Steuerungen, vorhandene Bestätigungslogik unverändert |
| Details | `winter_mode`, `winter_reserve` | ETA: Reserve reduziert nutzbare kWh nur bei Zustand `on`; Anteil 0–1, kein neuer Geräteeingriff |
| Details | `battery_capacity_entity`, `battery_capacity` | gespeicherte kWh und ETA; Kapazitätsentität/Wh-Festwert hat Vorrang, fester kWh-Wert als Alternative |
| Details, Kosten | `day.pv`, `.grid`, `.feed`, `.batt_charge`, `.batt_discharge` | Details: Ertrag, Bezug/Einspeisung in Energie & Euro, Laden/Entladen. Kosten: Tageswerte und berechnete Beträge. Entität, Summe oder kWh-Festwert. |
| Details, Kosten | `battery_charge`, `battery_discharge` | ältere alternative Tageszähler; neue `day.batt_charge` / `.batt_discharge` haben Vorrang. |
| Kosten | `day.load`, `month.pv`, `.load`, `.grid`, `.feed`, `.batt_charge`, `.batt_discharge` | Bezug, Einspeisung und vermiedener Netzbezug für Tag/Monat; Hauslast direkt oder berechnet. Entität, Summe oder fester kWh-Wert. |
| Details, Kosten, Anlage | `price`, `feed_in_price` | €/kWh-Festwert oder Preisentität (Einheitenkonvertierung); für Live/Tageskosten, Vergütung, Ersparnis, Amortisation. Historische Berechnung mit derzeitigen Tarifen ist eine Schätzung. |
| Details, Kosten, Jahresvergleich, Anlage | `year.pv` (eine/mehrere Statistik-IDs), `year.buy`, `.sell`, `.charge`, `.discharge` | Langzeit-Energiezähler; Details bezieht nötige Tageswerte daraus, Kosten zusätzlich Monats-/Jahres-/Gesamtwerte und Schätzverlauf, Jahresvergleich PV/Bezug/Einspeisung und daraus Hausverbrauch, Anlage Ersparnis/Einspeisung über Betriebslaufzeit. Laden/Entladen beeinflusst die berechnete Hauslast. |
| Kosten, Jahresvergleich, Anlage | `year.start_year` | Startjahr der Abfragen/Allzeit-Grafik; leer = aktuelles Jahr minus drei; Details fragt nur das aktuelle Jahr für Tageswerte ab und zeigt dieses Feld bewusst nicht. |
| Kosten | `cost_saved_now/day/month/year/total`, `feed_in_now/day/month/year/total` | direkt vorgegebene €/h- bzw. €-Werte ersetzen berechnete Beträge. Vergleich/Historie benötigt aufgezeichnete Entitäten, Festwerte werden nicht als Statistik-ID abgefragt. Bilanz bleibt Ersparnis + Vergütung − Netzpreis × Bezug. |
| Anlage | `commissioned`, `cost` | Datum + Investition, daraus Betriebsdauer, Jahresertrag, Restbetrag, Amortisationsschätzung. Numerische Investition ist kein Sensor. |
| Anlage | `pv_capacity_entity`, `battery_capacity_entity`, `inverter_power_entity` | Nameplate-Leistung/Kapazität/Wechselrichter als Entität oder Festwert (W, Wh, kW bei einheitslosen Werten). Kein Live-Limit. |
| Anlage | `strings` | tatsächliche Anzahl Strings. Historischer YAML-Fallback `pv_strings.length` liest keine Sensorwerte; der Editor soll hierfür keine unnötigen Leistungssensoren verlangen. |
| Anlage | `pv_total_entities` | Gesamt- und Jahresertrag (ein oder mehrere kumulative Erzeugungszähler, ggf. feste kWh-Werte); vollständige Summe nur wenn alle Werte gültig. |
| Anlage | `inverter_model_entity`, `inverter_serial_entity`, `battery_type_entity`, `feed_limit_entity`, `pms_version_entity`, `pms_build_entity`, `pcs_version_entity`, `bms_version_entity` | technische Geräteinformationen; Einspeisebegrenzung auch als fester Prozentwert. Nicht als Live-Leistungsgrenze verwendet. |
| Anlage | `cost_saved_total`, `feed_in_total` | explizite €-Gesamtwerte ersetzen Schätzung aus Langzeit-Energie und Tarifen; Amortisation setzt Inbetriebnahme und vollständige Kostenbilanz voraus. |
| Verbraucher | `devices[].entity`, `.name`, `.icon` | Leistung + Verlauf, Name optional (fallback auf friendly_name/ID); konfiguriertes Icon nun tatsächlich gerendert, Standard-SVG bleibt identisch. Ältere String-IDs werden gelesen, doppelte IDs nicht doppelt gezählt. Sortiert nach aktueller Leistung; bis zu fünf aktive Verbraucher, Geräteliste zählt weitere. |

## Darstellung / Meta / abgeleitete Werte

- Jede Karte: `title`, `subtitle`, `locale`, `language`, optionaler Kompatibilitäts-`section`-Schlüssel. Entfernen eines `section`-Overrides stellt die Standardkarte wieder her. `type` ist HA-Kartentyp, `grid_options` gehört zu HA Dashboard-Layout, `_auto` / `_energy_import` sind interne Setup-Metadaten und keine Entitäten. Undokumentierte YAML-Felder werden unverändert mitgeführt.
- Kosten und Anlage: `show_energy_values` beeinflusst die Darstellung neben Euro-Beträgen. Details, Jahresvergleich und Verbraucher haben diese Option nicht. `show_periods`, `bg_spiral`, `max_power`, `ref_day/month/year`, `sun`, `autarky`, `self_consumption`, `backup_soc`, `safety_soc` sind für diese fünf Karten keine zusätzlichen wirksamen Quellen (teilweise gemeinsame Altberechnung/Ring-Code ohne Ziel-DOM). Keine unnötigen Felder dafür.
- Details: `pv_capacity_entity` beeinflusste nur `_mp`/Ring-Skala, nicht die tatsächlichen Details-Werte; `day.load` wurde zwar generisch mitberechnet, hatte aber keine Wirkung auf angezeigte Details-Werte. Beide Felder nur aus dem Details-Editor entfernt, YAML erhalten. `year.start_year` für Details absichtlich nicht angeboten.
- Kosten: PV-String-Namen in der Kostenkarte haben keine Wirkung; vorhandene Namen bleiben als YAML-Metadaten erhalten, Editor zeigt nur die Sensor-ID.
- Statistik-Selektoren wählen Recorder-IDs (inkl. externe IDs). Bei externen IDs ohne Entity-Metadaten erwartet die bestehende Einheitenskalierung kWh. Tages-/Monats-Overrides werden per Sensor-Einheitenkonvertierung in kWh umgerechnet; Summe verlangt alle Werte. Rein numerische/feste Gesamtwerte haben keinen historischen Recorder-Verlauf. Alle Abfragen bleiben auf configured IDs beschränkt. Keine erfundenen Sensoren.
- Details: 24h-Verläufe verwenden Recorder-Mittelwerte in W derselben konfigurierten Live-Sensoren, nicht eine weitere unabhängige Entity. Verbraucher: 24h/7T werden bei Auswahl des Geräts aus Statistik bzw. History desselben Leistungssensors erstellt. Anzeige-Schwelle und Anzahl aktiver Geräte sind Layout-/Darstellungsentscheidungen, keine versteckten Entitäten.
- Kostenverläufe: aufgezeichnete Euro-Tagessensoren und entsprechende Netz-Zähler können einen exakten Verlauf liefern. Summen mehrerer Netz-Zähler werden mit ihren jeweiligen Einheiten gerechnet. Fehlen diese IDs/History, ist die Alternative eine klar als Schätzung markierte Berechnung aus `year`-Energie-Statistiken und aktuellen Preisen. Recorder-Abfragen bekommen keine Zahlen oder Array-Objekte als IDs.
- Energiedashboard-Import: übernimmt relevante leere Quellen (Tarife, Live-Leistungen, PV-Strings, Statistik-IDs, Anlage-Gesamterzeugung bzw. Verbraucher) nur auf Klick; respektiert bestehende Werte, alternative Split-Netz-/Batteriesensoren und vorhandene Kapazitätsentität. Geräteimport nutzt HA zugeordneten Leistungssensor oder eindeutige Registry-Quelle, keine erste beliebige Mehrfachauswahl. Interne Auto-Vorschau nur für die Karten, die Live-Leistungen brauchen, keine unnötigen Live-Quellen für Jahresvergleich/Anlage/Verbraucher.

## Prüfungen

Neue `extra-entity-audit.cjs`: exakte vollständige Pfad-Mengen pro Karte (inkl. Titel/Meta, 37 Details, 47 Kosten, 11 Jahresvergleich, 31 Anlage, 8 Verbraucher); Statistik-Selektoren; Scalar/Array/Festwert/Null- und Legacy-Editor-Roundtrip; Split-Import ohne Überschreibung; tatsächliche Winter-ETA; Alias-Vorrang; W/Wh/kWh- und ct/€-Konvertierung; Recorder-IDs bei Summen; Verbraucher-Icon/Legacy/duplikatfreie Summe; Anlagen-Gesamterzeugung und bearbeitbarer Null-Festwert. Bestehende Browser- und Modelltests laufen mit simulierten HA-Daten. Live-iPhone/echte native HA-Formen nicht im Test überprüfbar; keine Dashboard- oder Geräteschreibzugriffe.

Quelle für den HA-Statistik-Selektor: https://www.home-assistant.io/docs/blueprint/selectors/#statistic-selector
