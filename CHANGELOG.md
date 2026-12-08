# Changelog

## 1.8.0 – 2026-12-09

- The live group offers a signed battery power sensor **or** two split ones (charge/discharge).
- The Energy dashboard import only fills fields the current card shows and reports the rest.
- The details card now shows the battery power from split sensors as well.

## 1.7.0 – 2026-12-08

- The grid values are derived from `load − pv − battery` when neither `grid_import` nor `grid_export` is configured, so the cards work with fewer entities.

## 1.6.1 – 2026-12-08

- The saved-cost calculation now also includes the energy discharged from the battery, not only the PV energy used directly.

## 1.6.0 – 2026-12-08

- Every editor group now has a one-line note; fully optional groups are marked “(optional)”.
- The top hint names the required fields and lists what the card calculates itself.
- German and English.

## 1.5.1 – 2026-12-08

- A plain number is now accepted everywhere a price is allowed (`price: 0.29`), also in the plant card.

## 1.5.0 – 2026-12-08

- **Costs, savings and feed-in revenue are calculated** by the card from your power/energy values and the two prices – the `cost_saved_*` and `feed_in_*` entities are gone.
- **Day and month figures come from the long-term statistics** when `year` is configured; `day.*` and `month.*` are optional.
- The consumer card only needs the device list, the plant card calculates its payback from the statistics.

## 1.4.0 – 2026-12-05

- **Browser cache:** year figures are kept in `sessionStorage` for 15 minutes, so reloads no longer re-run the statistics query.
- **Lazy loading:** cards only request statistics when they are almost visible; hidden or far-off cards wait until they are scrolled into view.

## 1.3.0 – 2026-12-05

- The shared year-data cache is now scope-aware: the ring loads only the current year, so the “Jahr” view opens much faster. The year card and the “Gesamt” view keep loading the full history.
- Background preload of the year figures after the ring is built.

## 1.2.0 – 2026-12-05

- **New:** the visual editor only offers the fields the selected card actually reads – the year card no longer asks for live sensors, the consumer card only for the device list, and so on.
- Switching the **card type** re-filters the field list immediately. Hidden values stay in your config – nothing is deleted.
- Removed the two fields that no card ever displayed (`backup_soc`, `safety_soc`).
- The details card now offers **plant figures** (PV and battery capacity) for its “von X kWp / kWh” hints.

## 1.1.0 – 2026-12-05

- **New:** language switch – German and English, following the Home Assistant language by default, overridable per card with `language: de | en`. Numbers and dates follow the language.
- **New:** the visual editor has a **Language** field and is fully translated.

## 1.0.0 – 2026-12-05

First release of the companion cards.

- Details view with history charts (statistics, fallback to recorder history)
- Cost and feed-in balance
- Year comparison with monthly bars
- Plant data incl. payback
- Consumer list with its own chart (24 h / 7 d)
- Visual editor including repeatable lists
- Import from the official Energy dashboard
