# PowerLoop charge card entity coverage (Extra 3.2.0)

Every row is present in `FIELD_GROUPS`, used by `evaluate()` and affects the visible card. Each tested independently with its own valid mock entity. A wallbox power measurement is added where necessary to exercise a conditional derived result (remaining time and split). `read()` resolves only configured IDs and coerces invalid/unknown/unavailable values to missing.

| Editor role | Card use / dependency |
|---|---|
| `power` | Wallbox charge kW hero; precedence over vehicle power; status inference; denominator and consistency check for source mix. |
| `status` | Wallbox/charging status classification; connection inference, state and conflict; raw status when unmapped. |
| `charging` | Charging binary-state inference. |
| `plug` | Explicit plug state and conflict with measured power, plug text when not evident from state. |
| `vehicle_power` | Vehicle-side power fallback hero or separate technical reading; not assumed to be wallbox total. |
| `vehicle_status` | Fallback status when wallbox status cannot be classified, not a simultaneous separate status field. |
| `mode` | Technical details row. |
| `max_power` | Wallbox limit and charge-power progress bar when positive. |
| `soc` | Vehicle battery level and progress; target reached classification. |
| `target_soc` | Target percentage and battery progress marker; target reached classification. |
| `range` | Electric range in km. |
| `remaining` | Numeric duration or timestamp -> remaining duration and approximate finish while charging. |
| `finish_at` | Explicit charging end timestamp -> takes precedence over remaining, calculates time and finish. |
| `session_energy` | Session energy in kWh. |
| `duration` | Session duration. |
| `session_cost` | Session cost and currency. |
| `session_solar_share` | Session-specific solar share bar. |
| `pv_power` | Current PV power dedicated to car, source mix segment and validity. |
| `grid_power` | Current grid power dedicated to car, source mix segment and validity. |
| `battery_power` | Current battery power dedicated to car, source mix segment and validity. |
| `current` | Measured wallbox current. |
| `voltage` | Measured wallbox voltage. |
| `phases` | Active phases with valid integer range. |
| `max_current` | Current limit, not a control action. |
| `current_l1` | L1 current. |
| `current_l2` | L2 current. |
| `current_l3` | L3 current. |
| `voltage_l1` | L1 voltage. |
| `voltage_l2` | L2 voltage. |
| `voltage_l3` | L3 voltage. |
| `wallbox_temp` | Wallbox temperature. |
| `battery_temp` | Vehicle battery temperature. |

Reverse coverage: runtime normalizes exactly these 32 roles, all state reads use the configured ID; no direct hardcoded HA entity IDs. `deviceSuggestions` reads state/registry metadata only for the chosen wallbox/vehicle device to fill vacant configured roles upon explicit user click. It does not silently select a runtime dependency. `ent.energy`, `ent.cost` and `ent.solar_share` are mapped to their editable canonical keys, not independent hidden requirements. `units`, `currency`, `locale`, `language`, `status_profile` and vehicle style/name/title are scalar YAML options, not entity lookups. No history WS calls, device writes or implicit HA entities.

Test: `charge-entity-audit.cjs` passed in Chromium with the stable 3.2.0 distribution. 32 independent model output and markup checks, exact set of native and fallback GUI fields, missing readings, explicit state-read isolation, status/vehicle-power precedence, alias mapping, and editor config-change flow for every role. Browser uses synthetic HA data and mocked HA native form. Top-level unknown options roundtrip. Unrecognized nested `entities` keys are not supported mappings and are dropped by existing normalization (not changed in this audit). No real Home Assistant login or device actions performed.
