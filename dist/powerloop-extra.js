/*!
 * PowerLoop Extra Cards v3.2.0
 * Optional companion cards for PowerLoop (details, cost, year, plant, consumers, charge)
 * MIT License · https://github.com/aLimp86/powerloop-extra
 */
(() => {
const VERSION = '3.2.0';

let LANG = 'de';
const EN = {"PHOTOVOLTAIK": "PHOTOVOLTAIC", "HAUPTVERBRAUCHER": "MAIN CONSUMER", "HAUSVERBRAUCH": "HOUSE CONSUMPTION", "AUTARKIE": "SELF-SUFFICIENCY", "AUTARKIE HEUTE": "SELF-SUFFICIENCY TODAY", "AUTARKIE JETZT": "SELF-SUFFICIENCY NOW", "SELBSTVERBRAUCH": "SELF-CONSUMPTION", "SELBSTVERBRAUCH HEUTE": "SELF-CONSUMPTION TODAY", "SELBSTVERBRAUCH JETZT": "SELF-CONSUMPTION NOW", "GESPART": "SAVED", "NETZKOSTEN": "GRID COST", "BATTERIE": "BATTERY", "NETZ": "GRID", "ERZEUGUNG": "GENERATION", "VERBRAUCH": "CONSUMPTION", "\u00dcBERSCHUSS": "SURPLUS", "DEFIZIT": "DEFICIT", "BEZUG": "IMPORT", "EINSPEISUNG": "EXPORT", "ALLE": "ALL", "ALLE WERTE": "ALL VALUES", "JETZT": "NOW", "HEUTE": "TODAY", "GESTERN": "YESTERDAY", "TAG": "DAY", "MONAT": "MONTH", "JAHR": "YEAR", "JAHRE": "YEARS", "GESAMT": "TOTAL", "DETAILS": "DETAILS", "KOSTENBILANZ": "COST BALANCE", "JAHRESVERGLEICH": "YEAR COMPARISON", "ANLAGE": "PLANT", "VERBRAUCHER": "CONSUMERS", "GER\u00c4TE": "DEVICES", "TECHNIK": "TECH", "KENNDATEN": "KEY DATA", "INBETRIEBNAHME": "COMMISSIONED", "BETRIEBSDAUER": "OPERATING TIME", "LEISTUNGSDATEN": "POWER DATA", "PV-GR\u00d6SSE": "PV SIZE", "SPEICHER": "STORAGE", "WECHSELRICHTER": "INVERTER", "STRINGS": "STRINGS", "GESAMTERTRAG": "TOTAL YIELD", "ERTRAG": "YIELD", "ERTRAG HEUTE": "YIELD TODAY", "ERTRAG PRO JAHR": "YIELD PER YEAR", "MODELL": "MODEL", "SERIENNUMMER": "SERIAL NUMBER", "SPEICHERTYP": "BATTERY TYPE", "EINSPEISEBEGRENZUNG": "EXPORT LIMIT", "ANSCHAFFUNG": "ACQUISITION", "AMORTISATION": "PAYBACK", "INVESTITION UND TARIFE": "INVESTMENT AND TARIFFS", "STROMPREIS": "ELECTRICITY PRICE", "EINSPEISESATZ": "FEED-IN RATE", "EINSPEISEVERG\u00dcTUNG": "FEED-IN TARIFF", "ERTR\u00c4GE UND PROGNOSE": "YIELD AND FORECAST", "GESPEICHERT": "STORED", "GELADEN": "CHARGED", "ENTLADEN": "DISCHARGING", "LADEMODUS": "CHARGE MODE", "BACKUP-MODUS": "BACKUP MODE", "ERL\u00d6S": "REVENUE", "PROGNOSE": "FORECAST", "GESAMTJAHR": "FULL YEAR", "BIS HEUTE": "TO DATE", "ERWARTET": "EXPECTED", "GLEICHER ZEITRAUM": "SAME PERIOD", "RESTBETRAG": "REMAINING", "EINSPARUNG UND EINSPEISUNG": "SAVINGS AND EXPORT", "STROMKOSTEN GESPART": "ELECTRICITY COST SAVED", "KOSTEN": "COSTS", "JETZT \u00b7 AUFTEILUNG DER LAST": "NOW \u00b7 LOAD BREAKDOWN", "BEREIT": "READY", "RUHT": "IDLE", "L\u00c4DT": "CHARGING", "L\u00c4DT \u2026": "CHARGING\u2026", "ENTL\u00c4DT": "DISCHARGING", "KEINE VERBRAUCHER AKTIV": "NO CONSUMERS ACTIVE", "MOMENTAN KEINE LAST": "NO LOAD RIGHT NOW", "VERBRAUCHER W\u00c4HLEN": "SELECT CONSUMER", "DATEN WERDEN GELADEN \u2026": "LOADING DATA\u2026", "VERLAUF ANZEIGEN": "SHOW HISTORY", "ERST AB MONAT": "MONTHLY ONWARDS", "SONNENAUFGANG": "SUNRISE", "SONNENUNTERGANG": "SUNSET", "TECHNISCHE FAKTEN ZUR ANLAGE": "TECHNICAL FACTS ABOUT THE PLANT", "VORJAHR": "PREVIOUS YEAR", "LAUFEND": "CURRENT", "MWh/Jahr": "MWh/year", "\u20ac/Jahr": "\u20ac/year", "\u20ac/JAHR": "\u20ac/YEAR", "AUS": "OFF", "EIN": "ON", "JAHRESVERGLEICH (STATISTIKEN)": "YEAR COMPARISON (STATISTICS)", "Allgemein": "General", "Live-Leistung (W)": "Live power (W)", "Preise": "Prices", "Tageswerte (kWh)": "Daily values (kWh)", "Monatswerte (kWh)": "Monthly values (kWh)", "Batterie, Autarkie & Modi": "Battery, self-sufficiency & modes", "Kosten & Verg\u00fctung (\u20ac)": "Cost & feed-in (\u20ac)", "Jahresvergleich (Statistiken)": "Year comparison (statistics)", "Referenzwerte f\u00fcr Skalen": "Reference values for scales", "Anlage (Kartentyp \u201eAnlage\u201c)": "Plant (card type \"Plant\")", "PV-Strings": "PV strings", "Verbraucher (Kartentyp \u201eVerbraucher\u201c)": "Consumers (card type \"Consumers\")", "Hauptverbraucher (optional)": "Main consumers (optional)", "Anlagen-Kennzahlen": "Plant figures", "Batterieleistung (Vorzeichen, + = entladen)": "Battery power (signed, + = discharging)", "Batterie laden (W)": "Battery charging (W)", "Batterie entladen (W)": "Battery discharging (W)", "Batterieladung (kWh-Z\u00e4hler)": "Battery charge (kWh counter)", "Batterieentladung (kWh-Z\u00e4hler)": "Battery discharge (kWh counter)", "Netzleistung (Vorzeichen, + = Bezug)": "Grid power (signed, + = import)", "Netzbezug (W)": "Grid import (W)", "Netzeinspeisung (W)": "Grid export (W)", "Netzleistung": "Grid power", "Batterieleistung": "Battery power", "Batterie-Ladestand": "Battery level", "Batteriekapazit\u00e4t": "Battery capacity", "Pflicht: PV-Erzeugung und Hausverbrauch. Netz und Batterie: je <b>ein</b> Sensor mit Vorzeichen <b>oder zwei</b> getrennte. Ladezustand verbessert die Genauigkeit.": "Required: PV generation and house consumption. Grid and battery: <b>one</b> signed sensor <b>or two</b> separate ones. State of charge improves accuracy.", "Optional: je String ein Leistungssensor. Ohne eigenen PV-Gesamtsensor summiert die Karte die Strings.": "Optional: one power sensor per string. Without a total PV sensor the card adds the strings up.", "Pflicht: PV-Erzeugung und Hausverbrauch. Batterie: ein Sensor mit Vorzeichen <b>oder</b> zwei (laden/entladen). Netz und Ladezustand verbessern die Genauigkeit.": "Required: PV generation and house consumption. Battery: one signed sensor <b>or</b> two (charge/discharge). Grid and state of charge improve accuracy.", "Langzeitstatistiken (kWh-Z\u00e4hler). Daraus berechnet die Karte Tag, Monat, Jahr und die Amortisation. Ein Leistungssensor (W) allein liefert keine Tages- oder Jahreswerte.": "Long-term statistics (kWh counters). The card derives day, month, year and the payback from them. A power sensor (W) alone gives no daily or yearly values.", "Diese Karte nutzt keine der Werte aus dem Energie-Dashboard.": "This card does not use any of the Energy dashboard values.", "PV: <b>ein</b> Gesamtsensor <b>oder</b> die Strings unten. Hausverbrauch: eigener Sensor <b>oder</b> aus PV + Netz berechnet. Netz und Batterie: je <b>ein</b> Sensor mit Vorzeichen <b>oder zwei</b> getrennte.": "PV: <b>one</b> total sensor <b>or</b> the strings below. House consumption: its own sensor <b>or</b> derived from PV + grid. Grid and battery: <b>one</b> signed sensor <b>or two</b> separate ones.", "Pflicht ist die PV-Erzeugung. Hausverbrauch: eigener Sensor <b>oder</b> aus PV + Netz berechnet. PV: <b>ein</b> Gesamtsensor <b>oder</b> die Strings unten. Netz und Batterie: je <b>ein</b> Sensor mit Vorzeichen <b>oder zwei</b> getrennte.": "Only PV generation is required. House consumption: its own sensor <b>or</b> derived from PV + grid. PV: <b>one</b> total sensor <b>or</b> the strings below. Grid and battery: <b>one</b> signed sensor <b>or two</b> separate ones.", "Hausverbrauch steht nicht im Energie-Dashboard \u2013 die Karte berechnet ihn aus PV, Netz und Batterie. Du kannst ihn jederzeit selbst setzen.": "House consumption is not part of the Energy dashboard \u2013 the card derives it from PV, grid and battery. You can set it yourself at any time.", "Hausverbrauch steht nicht im Energie-Dashboard \u2013 bitte im Feld \u201eHausverbrauch\u201c selbst ausw\u00e4hlen.": "House consumption is not part of the Energy dashboard \u2013 please pick it in the \u201cHouse consumption\u201d field.", "PV wird aus den Strings summiert \u2013 ein eigener Gesamtsensor ist nicht n\u00f6tig.": "PV is summed from the strings \u2013 no separate total sensor needed.", "Tageswerte (kWh) (optional)": "Daily values (kWh) (optional)", "Monatswerte (kWh) (optional)": "Monthly values (kWh) (optional)", "Batterie & Modi (optional)": "Battery & modes (optional)", "Referenzwerte f\u00fcr Skalen (optional)": "Reference values for scales (optional)", "PV-Strings (optional)": "PV strings (optional)", "Nur Darstellung \u2013 Titel, Sprache, Zeitraum-Schalter, Design und Hintergrund.": "Display only \u2013 title, language, period switch, design and background.", "Pflicht: PV-Erzeugung und Hausverbrauch. Netz, Batterie und Ladezustand verbessern die Genauigkeit.": "Required: PV generation and house consumption. Grid, battery and state of charge improve accuracy.", "Wird f\u00fcr Kosten, Ersparnis und Verg\u00fctung gebraucht \u2013 Zahl oder Entit\u00e4t. Ohne Preis zeigt die Karte keine Kosten an.": "Used for cost, savings and feed-in \u2013 a number or an entity. Without a price the card shows no cost figures.", "Nur n\u00f6tig, wenn du eigene Tagesz\u00e4hler hast. Sonst kommen die Werte aus den Statistiken.": "Only needed if you have your own daily counters. Otherwise the statistics are used.", "Nur n\u00f6tig, wenn du eigene Monatsz\u00e4hler hast. Sonst kommen die Werte aus den Statistiken.": "Only needed if you have your own monthly counters. Otherwise the statistics are used.", "Kapazit\u00e4t f\u00fcr Ladezeit und Winter-Reserve. Status und Modi gelten nur f\u00fcr die Detailkarte.": "Capacity for charge time and winter reserve. Status and modes apply to the details card only.", "Langzeitstatistiken. Daraus berechnet die Karte Tag, Monat, Jahr und die Amortisation.": "Long-term statistics. The card derives day, month, year and the payback from them.", "Nur wenn die Balken anders skaliert werden sollen als aus deinen Werten.": "Only if the bars should be scaled differently than from your values.", "Alles optional \u2013 leere Felder werden ausgeblendet.": "Everything optional \u2013 empty fields are hidden.", "Optional: je String ein Leistungssensor.": "Optional: one power sensor per string.", "Optional \u2013 der Ring zeigt den gr\u00f6\u00dften Verbraucher, die Verbraucherkarte alle.": "Optional \u2013 the ring shows the largest consumer, the consumer card all of them.", "Kartentyp": "Card type", "Ring (Live-\u00dcbersicht)": "Ring (live overview)", "Details (Verlaufsgrafen)": "Details (history charts)", "Kosten- und Einspeisebilanz": "Cost and feed-in balance", "Anlage (technische Daten)": "Plant (technical data)", "Verbraucher (Ger\u00e4teliste + Grafik)": "Consumers (device list + chart)", "Titel": "Title", "Untertitel": "Subtitle", "Zahlenformat (Locale)": "Number format (locale)", "Zeitraum-Schalter anzeigen": "Show period switch", "Farbspirale im Hintergrund": "Color spiral in background", "PV-Erzeugung": "PV generation", "PV-Erzeugung (Gesamtleistung)": "PV generation (total power)", "Pflicht: PV-Erzeugung und Hausverbrauch. PV: <b>ein</b> Gesamtsensor <b>oder</b> die Strings unten. Netz und Batterie: je <b>ein</b> Sensor mit Vorzeichen <b>oder zwei</b> getrennte.": "Required: PV generation and house consumption. PV: <b>one</b> total sensor <b>or</b> the strings below. Grid and battery: <b>one</b> signed sensor <b>or two</b> separate ones.", "Hausverbrauch": "House consumption", "Netzbezug": "Grid import", "Netzeinspeisung": "Grid export", "Batterieleistung (vorzeichenbehaftet)": "Battery power (signed)", "Batterie-Ladestand (%)": "Battery level (%)", "Sonnenstand": "Sun position", "Skala Maximalleistung": "Scale maximum power", "Skala Maximalleistung (leer = automatisch)": "Scale maximum power (empty = automatic)", "Strompreis": "Electricity price", "Einspeiseverg\u00fctung": "Feed-in tariff", "PV-Erzeugung heute": "PV generation today", "Verbrauch heute": "Consumption today", "Netzbezug heute": "Grid import today", "Einspeisung heute": "Grid export today", "Batterie-Entladung heute": "Battery discharge today", "PV-Erzeugung Monat": "PV generation this month", "Verbrauch Monat": "Consumption this month", "Netzbezug Monat": "Grid import this month", "Einspeisung Monat": "Grid export this month", "Batterie-Ladung Monat": "Battery charge this month", "Batterie-Entladung Monat": "Battery discharge this month", "Autarkie heute": "Self-sufficiency today", "Selbstverbrauch heute": "Self-consumption today", "Batterie-Status": "Battery status", "Lademodus": "Charge mode", "Backup-Modus": "Backup mode", "Wintermodus": "Winter mode", "Backup-Reserve (%)": "Backup reserve (%)", "Sicherheits-SOC (%)": "Safety SOC (%)", "Winter-Reserve (0\u20131)": "Winter reserve (0\u20131)", "Gespart \u2013 aktuell": "Saved \u2013 current", "Gespart \u2013 heute": "Saved \u2013 today", "Gespart \u2013 Monat": "Saved \u2013 month", "Gespart \u2013 Jahr": "Saved \u2013 year", "Gespart \u2013 gesamt": "Saved \u2013 total", "Verg\u00fctung \u2013 aktuell": "Feed-in \u2013 current", "Verg\u00fctung \u2013 heute": "Feed-in \u2013 today", "Verg\u00fctung \u2013 Monat": "Feed-in \u2013 month", "Verg\u00fctung \u2013 Jahr": "Feed-in \u2013 year", "Verg\u00fctung \u2013 gesamt": "Feed-in \u2013 total", "PV-Erzeugung \u2013 mehrere Statistik-IDs": "PV generation \u2013 several statistic IDs", "Startjahr": "Start year", "Referenz Tag (kWh)": "Reference day (kWh)", "Referenz Monat (kWh)": "Reference month (kWh)", "Referenz Jahr (kWh)": "Reference year (kWh)", "Inbetriebnahme (JJJJ-MM-TT)": "Commissioned (YYYY-MM-DD)", "Anlagenkosten": "Plant cost", "PV-Leistung (kWp)": "PV capacity (kWp)", "Batteriekapazit\u00e4t (kWh)": "Battery capacity (kWh)", "Wechselrichter-Leistung": "Inverter power", "Anzahl Strings": "Number of strings", "PV-Gesamterzeugung \u2013 Summe mehrerer Sensoren": "PV total \u2013 sum of several sensors", "Wechselrichter-Modell": "Inverter model", "Wechselrichter-Seriennr.": "Inverter serial", "Batterietyp": "Battery type", "Einspeisebegrenzung (%)": "Export limit (%)", "PMS-Version": "PMS version", "PMS-Build": "PMS build", "PCS-Version": "PCS version", "BMS-Version": "BMS version", "AUT.": "SELF-SUFF.", "SV": "SELF-CONS.", "SELBSTVERBR.": "SELF-CONS.", "ERZEUGT": "PRODUCING", "AUSGEGLICHEN": "BALANCED", "PFLEGE": "CARE", "SCHNELL": "FAST", "EINFACH": "SIMPLE", "VORMONAT": "PREVIOUS MONTH", "VORHER": "PREVIOUS", "LETZTES JAHR": "LAST YEAR", "VOR 2 JAHREN": "2 YEARS AGO", "BILANZ": "BALANCE", "BILANZ · PRO STUNDE": "BALANCE · PER HOUR", "BILANZ · PRO TAG": "BALANCE · PER DAY", "BILANZ · PRO MONAT": "BALANCE · PER MONTH", "BILANZ · PRO JAHR": "BALANCE · PER YEAR", "ÜBERSICHT": "OVERVIEW", "Name": "Name", "Leistungssensor": "Power sensor", "Icon": "Icon", "Statistik-ID": "Statistic ID", "Sensor": "Sensor", "String": "String", "Ger\u00e4t": "Device", "Eintrag": "Entry", "Entit\u00e4t": "Entity", "Batterie-Ladung": "Battery charge", "Batterie-Entladung": "Battery discharge", "Sprache": "Language", "Automatisch (Home-Assistant-Sprache)": "Automatic (Home Assistant language)", "Deutsch": "German", "English": "English", "Noch keine Eintr\u00e4ge.": "No entries yet.", "Standardm\u00e4\u00dfig wird die Sprache von Home Assistant verwendet.": "Home Assistant\u2019s language is used by default.", "ZEITRAUM": "PERIOD", "BEREICH": "AREA", "ZEITRAUM KOSTENBILANZ": "COST PERIOD", "ANLAGENANSICHT": "PLANT VIEW", "KENNZAHL": "METRIC", "VERGLEICHSJAHR": "COMPARISON YEAR", "ZEITRAUM VERBRAUCH": "CONSUMPTION PERIOD", "LIVE": "LIVE", "WERT": "VALUE", "ZEIT": "TIME", "LEISTUNG": "POWER", "LEISTUNGSVERLAUF": "POWER HISTORY", "NETZBEZUG UND EINSPEISUNG": "GRID IMPORT AND EXPORT", "NETZLEISTUNG": "GRID POWER", "BATTERIELEISTUNG": "BATTERY POWER", "VERBRAUCHSVERLAUF": "CONSUMPTION HISTORY", "MIT DEN PFEILTASTEN WERTE ABFRAGEN.": "USE THE ARROW KEYS TO INSPECT VALUES.", "PFEILTASTEN: WERTE": "ARROW KEYS: VALUES", "LETZTE 24 STUNDEN": "LAST 24 HOURS", "LETZTE 7 TAGE": "LAST 7 DAYS", "MAXIMAL": "MAX", "MAXIMUM": "MAXIMUM", "MINIMUM": "MINIMUM", "ZULETZT": "LATEST", "UM": "AT", "BEI": "AT", "NOCH KEINE DATEN": "NO DATA YET", "NOCH KEINE MESSWERTE F\u00dcR DIE LETZTEN 24 STUNDEN": "NO READINGS FOR THE LAST 24 HOURS YET", "KEINE DATEN IN DEN LETZTEN 24 STUNDEN": "NO DATA IN THE LAST 24 HOURS", "KEINE DATEN VERF\u00dcGBAR": "NO DATA AVAILABLE", "KEINE MESSWERTE F\u00dcR DIE LETZTEN 24 STUNDEN": "NO READINGS FOR THE LAST 24 HOURS", "KEIN GER\u00c4T GEW\u00c4HLT": "NO DEVICE SELECTED", "UNBEKANNT": "UNKNOWN", "PRO STUNDE": "PER HOUR", "PRO TAG": "PER DAY", "PRO MONAT": "PER MONTH", "PRO JAHR": "PER YEAR", "MONATSVERGLEICH": "MONTHLY COMPARISON", "SKALA 0 BIS": "SCALE 0 TO", "DATEN ERST AB MONAT": "DATA ONLY FROM MONTH", "VOLLST\u00c4NDIG": "COMPLETE", "DATEN KONNTEN NICHT GELADEN WERDEN": "DATA COULD NOT BE LOADED", "ENTFERNEN": "REMOVE", "SALDO": "BALANCE", "AUFTEILUNG DER LAST": "LOAD BREAKDOWN", "TAG ": "DAY", "WOCHE": "WEEK", "PFEILTASTEN": "ARROW KEYS", "GEGEN": "VS", "DATEN": "DATA", "UND": "AND", "SKALA": "SCALE", "MONATSWERTE IN KWH": "MONTHLY VALUES IN kWh", "MOMENTAN KEINE VERBRAUCHER AKTIV": "NO CONSUMERS ACTIVE RIGHT NOW", "KEINE GER\u00c4TE KONFIGURIERT": "NO DEVICES CONFIGURED", "WEITERES GER\u00c4T": "MORE DEVICES", "WEITERE GER\u00c4TE": "MORE DEVICES", "Energiewerte unter Euro-Betr\u00e4gen anzeigen": "Show energy values next to euro amounts"};
const CICO_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2v6"/><path d="M15 2v6"/><path d="M6 8h12v3a6 6 0 0 1-12 0V8z"/><path d="M12 17v5"/></svg>';
EN["VERLAUF"] = "HISTORY";
const EN_LC = {};
Object.keys(EN).forEach(k => { EN_LC[k.toLowerCase()] = EN[k]; });
const RULES = [
  [/^(.+?)\s*\((\d+(?:[.,]\d+)?)\s*%\)$/, m => T(m[1]) + ' (' + m[2] + '%)'],
  [/^([A-Za-z\u00c0-\u017f .-]+?)\s+(\d+(?:[.,]\d+)?)\s*%$/, m => T(m[1]) + ' ' + m[2] + '%'],
  [/^von\s+([\d.,]+)\s*(kWp?|kWh|kW)$/i, m => 'of ' + m[1] + ' ' + m[2]],
  [/^(\d{4})\s+gegen\s+(\d{4})$/, m => m[1] + ' vs ' + m[2]],
  [/^(\d{4})\s*\u00b7\s*(laufend|vorjahr)$/i, m => m[1] + ' \u00b7 ' + (/laufend/i.test(m[2]) ? 'current' : 'previous year')],
  [/^GEGEN\u00dcBER\s+GESAMTJAHR\s+(\d{4})$/i, m => 'vs full year ' + m[1]],
  [/^GEGEN\u00dcBER\s+(\d{4})$/i, m => 'vs ' + m[1]],
  [/^(\d+)\s+JAHRE?$/i, m => m[1] + (m[1] === '1' ? ' year' : ' years')],
  [/^(\d+(?:,\d+)?)\s+Jahre?$/i, m => m[1] + (m[1] === '1' ? ' year' : ' years')],
  [/^(\d+)\s*T$/, m => m[1] + 'd'],
  [/^bis\s+(\d{1,2}:\d{2})$/i, m => 'until ' + m[1]],
];
function T(s, lang) {
if (s === null || s === undefined) return s;
if ((lang || LANG) !== 'en') return s;
const k = String(s).trim();
if (!k) return s;
if (EN[k]) return EN[k];
const lc = EN_LC[k.toLowerCase()];
if (lc) return lc;
for (let i = 0; i < RULES.length; i++) {
const m = k.match(RULES[i][0]);
if (m) return RULES[i][1](m);
}
return s;
}
function trText(v, lang) {
if (!v || !/[A-Za-z\u00c0-\u017f]/.test(v)) return v;
const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(v);
const t = T(m[2], lang);
return t === m[2] ? v : m[1] + t + m[3];
}
function trNode(n, lang) {
if (!n) return;
if (n.nodeType === 3) { const v = trText(n.nodeValue, lang); if (v !== n.nodeValue) n.nodeValue = v; return; }
if (n.nodeType !== 1) return;
const tag = n.tagName.toLowerCase();
if (tag === 'style' || tag === 'script') return;
const kids = n.childNodes;
for (let i = 0; i < kids.length; i++) trNode(kids[i], lang);
}
function trSchema(sel) {
if (!sel || LANG !== 'en' || !sel.select || !Array.isArray(sel.select.options)) return sel;
const out = Object.assign({}, sel);
out.select = Object.assign({}, sel.select, { options: sel.select.options.map(o => Object.assign({}, o, { label: T(o.label) })) });
return out;
}
function resolveLang(c, hass) {
const own = String((c && c.language) || '').toLowerCase();
if (own === 'de' || own === 'en') return own;
let hl = '';
try { hl = String((hass && hass.locale && hass.locale.language) || (hass && hass.language) || '').toLowerCase(); } catch (e) {}
if (hl) return hl.indexOf('de') === 0 ? 'de' : 'en';
return 'en';
}
function installTr(el) {
if (!el || !el.shadowRoot || el.__tr) return;
el.__tr = new MutationObserver(list => {
const lang = el.__lang || LANG;
if (lang !== 'en') return;
for (let i = 0; i < list.length; i++) {
const m = list[i];
if (m.type === 'characterData') trNode(m.target, lang);
else for (let j = 0; j < m.addedNodes.length; j++) trNode(m.addedNodes[j], lang);
}
});
el.__tr.observe(el.shadowRoot, { childList: true, subtree: true, characterData: true });
}

const SRC = [{ n: 'PV', c: [255, 167, 38] }, { n: 'Batt', c: [38, 198, 162] }, { n: 'Netz', c: [77, 141, 255] }];
let YC = null, YCP = null;
const ICON = {
pv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16.6h16l-2.4-8.6H6.4L4 16.6Z"/><path d="M9.6 8v8.6M14.4 8v8.6M4.9 12.3h14.2"/></svg>',
gr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2 7.6 20.8M12 3.2l4.4 17.6"/><path d="M8.4 9.5h7.2M6.9 14.7h10.2M4.4 20.8h15.2"/></svg>',
ba: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.6" y="7.4" width="17" height="9.2" rx="2.3"/><path d="M21.6 10.4v3.2"/><rect x="4.6" y="9.4" width="12.8" height="5.2" rx="1.1" fill="currentColor" stroke="none" opacity=".3"/><rect class="baf" x="4.6" y="9.4" width="12.8" height="5.2" rx="1.1" fill="currentColor" stroke="none"/></svg>',
bo: '<svg class="bolt" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M13.4 2 5.7 13.5h4.8L8.9 22 16.6 10.4h-4.9L13.4 2Z"/></svg>',
eu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16.9 5.6a6.6 6.6 0 1 0 0 12.8"/><path d="M4.2 10h8.6M4.2 13.6h8.6"/></svg>',
ch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 20.2V10.6M9.4 20.2V4.2M14.6 20.2v-6.8M19.8 20.2V7.4"/></svg>',
sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.4 5.4l1.7 1.7M16.9 16.9l1.7 1.7M18.6 5.4l-1.7 1.7M7.1 16.9l-1.7 1.7"/></svg>'
};
// Keep units, missing values, and energy allocation in one place.
const escapeHTML = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const finiteNumber = value => {
 const n = typeof value === 'number' ? value : (typeof value === 'string' && value.trim() !== '' ? Number(value) : NaN);
 return Number.isFinite(n) ? n : null;
};
const sum = values => values.reduce((a, b) => a + b, 0);
// Attribution is an estimate when only net meters are available. Every flow into
// the battery or out to the grid must be removed from the corresponding load share.
function allocateLoad(pv, bought, exported, charged, discharged, pvChargeHint) {
 const p = Math.max(0, pv || 0), b = Math.max(0, bought || 0), e = Math.max(0, exported || 0);
 const c = Math.max(0, charged || 0), d = Math.max(0, discharged || 0);
 const pvAfterExport = Math.max(0, p - e), battExport = Math.min(d, Math.max(0, e - p));
 // In the absence of time-resolved data, assume PV charges first. Bound a
 // time-resolved hint by the measured flows so that it cannot create energy.
 const pvCharge = Math.max(0, Math.min(c, pvAfterExport, Number.isFinite(pvChargeHint) ? pvChargeHint : c));
 const gridCharge = Math.min(b, Math.max(0, c - pvCharge));
 return { pv: Math.max(0, pvAfterExport - pvCharge), grid: Math.max(0, b - gridCharge), battery: Math.max(0, d - battExport), pvCharge, gridCharge };
}
const fr = x => x - Math.floor(x);
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const recordedRefs = value => {
 const a=Array.isArray(value)?value.flat(Infinity):[value];
 return a.length&&a.every(id=>typeof id==='string'&&/^[a-z_][a-z0-9_]*[.:][^\s]+$/i.test(id))?a:null;
};
const statisticStartYear = (year, now=new Date()) => {const y=Number(year?.start_year),current=now.getFullYear();return Number.isInteger(y)&&y>=2000&&y<=current?y:current-3;};
const MET = [
{ k: 'pv', n: 'Erzeugung', s: 'PV', c: '#ffa726', good: 1 },
{ k: 'load', n: 'Verbrauch', s: 'Verbrauch', c: '#42a5f5', good: 0 },
{ k: 'buy', n: 'Netzbezug', s: 'Bezug', c: '#4d8dff', good: -1 },
{ k: 'sell', n: 'Einspeisung', s: 'Einspeisung', c: '#66bb6a', good: 1 }
];
const CSS = `:host{display:block}:host{--pl-pv:var(--warning-color, var(--accent-color, var(--primary-color, #8a8f98)));--pl-pv-line:var(--pl-pv);--pl-pv-viv:var(--pl-pv);--pl-pv-ink:var(--pl-pv);--pl-nav:var(--primary-color, var(--accent-color, #8a8f98));--pl-nav-ink:var(--pl-nav);--pl-grid:var(--info-color, var(--primary-color, #8a8f98));--pl-grid-ink:var(--pl-grid);--pl-batt:var(--primary-color, var(--success-color, var(--accent-color, #8a8f98)));--pl-batt-ink:var(--pl-batt);--pl-load:var(--accent-color, var(--primary-color, #8a8f98));--pl-load-ink:var(--pl-load);--pl-cons:var(--disabled-text-color, var(--secondary-text-color, #8f9298));--pl-money:var(--accent-color, var(--primary-color, #8a8f98));--pl-money-ink:var(--pl-money);--pl-ok:var(--success-color, var(--accent-color, #8a8f98));--pl-ok-ink:var(--pl-ok);--pl-bad:var(--error-color, var(--accent-color, #8a8f98));--pl-focus:var(--accent-color, var(--primary-color, #8a8f98));--pl-bar:var(--primary-color, #8a8f98);--pl-s1:var(--warning-color, var(--accent-color, #8a8f98));--pl-s2:var(--accent-color, var(--primary-color, #8a8f98));--pl-s3:var(--primary-color, #8a8f98);--pl-track:var(--divider-color, rgba(128,128,128,.2));--pl-on-accent:#14151a;--pl-on-bright:#14151a;--pl-fs-xs:max(12px,.78rem);--pl-fs-sm:max(12.5px,.82rem);--pl-fs-md:max(13.5px,.88rem);--pl-ymonth:calc(var(--pl-fs-sm) * 1.2 + 6px);--pl-card-bg-solid:var(--ha-card-background, var(--card-background-color, #1f2027));--pl-scroll:rgba(255,255,255,.32);--pl-scroll-hover:rgba(255,255,255,.5);--pl-card-divider:var(--divider-color, rgba(255,255,255,.14))}:host([data-pl-theme="light"]){--pl-track:var(--divider-color, rgba(100,116,139,.22));--pl-on-accent:#ffffff;--pl-on-bright:#14151a;--pl-card-bg-solid:var(--ha-card-background, var(--card-background-color, #fefaf8));--pl-scroll:rgba(71,85,105,.35);--pl-scroll-hover:rgba(51,65,85,.55);--pl-card-divider:var(--divider-color, rgba(71,85,105,.18))}:host(:not(.ring)){height:100%}ha-card{background:var(--ha-card-background,var(--lumina-card-background,var(--card-background-color,var(--primary-background-color))))!important;border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,var(--divider-color,transparent))!important;border-radius:var(--ha-card-border-radius,var(--lumina-card-radius,var(--ha-border-radius-lg,12px)))!important;box-shadow:var(--ha-card-box-shadow,var(--lumina-card-shadow,none))!important;backdrop-filter:var(--ha-card-backdrop-filter,var(--lumina-card-blur,none))!important;-webkit-backdrop-filter:var(--ha-card-backdrop-filter,var(--lumina-card-blur,none))!important;padding:4px;color:var(--primary-text-color)}:host(:not(.ring)) ha-card{box-sizing:border-box;height:100%;display:flex;flex-direction:column}:host(.ring) ha-card{padding:0}:host(.ring) .hdr{padding:0 4px}.hdr{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;flex:0 0 auto}.ttl{display:flex;align-items:center;gap:8px;padding:4px 2px;min-width:0}.ttl .ic{display:flex;align-items:center;color:var(--pl-pv)}.ttl svg{width:15px;height:15px;flex:none;color:inherit}.ttl span{font-size:var(--pl-fs-xs);letter-spacing:.14em;color:var(--secondary-text-color);white-space:nowrap;text-transform:uppercase}.ttl b{font-size:max(11px,0.875rem);font-weight:600;color:var(--primary-text-color);white-space:nowrap}.r{margin-left:auto}.r{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:flex-end}.segwrap{display:flex;align-items:center;flex:0 0 auto;justify-content:flex-start;max-width:100%;overflow-x:auto;scrollbar-width:none;margin:14px 0 2px}.segwrap::-webkit-scrollbar{display:none}.seg{display:inline-flex;align-items:center;gap:2px;padding:4px;border-radius:999px;background:rgba(128,128,128,.12);border:1px solid rgba(128,128,128,.22);margin:0 auto;flex:0 0 auto}.seg button{all:unset;cursor:pointer;box-sizing:border-box;min-height:34px;min-width:44px;position:relative;display:inline-flex;align-items:center;justify-content:center;padding:0 14px;border-radius:999px;font-size:var(--pl-fs-sm);letter-spacing:.14em;text-transform:uppercase;color:var(--secondary-text-color);white-space:nowrap;touch-action:manipulation;transition:background .22s,color .22s,box-shadow .22s}.seg button::after{content:'';position:absolute;left:0;right:0;top:-5px;bottom:-5px}.seg button:hover{color:var(--primary-text-color)}.seg button.on{color:var(--pl-pv);font-weight:500;background:color-mix(in srgb, var(--pl-pv-viv) 18%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-pv-viv) 55%, transparent)}.sun{display:flex;align-items:center;gap:8px;padding:4px 2px}.sun svg{width:15px;height:15px;flex:none;color:var(--pl-pv)}.sun span{font-size:var(--pl-fs-xs);letter-spacing:.14em;color:var(--secondary-text-color);white-space:nowrap}.sun b{font-size:max(11px,0.875rem);font-weight:600;font-variant-numeric:tabular-nums;color:var(--primary-text-color)}.cnt{max-width:1400px;margin:0 auto;container-type:inline-size;container-name:card;overflow:hidden;display:flex;flex-direction:column;flex:1 1 auto;width:100%;min-height:0}.cnt small{margin-left:.26em}.rw{position:relative;margin:6px auto 4px;width:100%;aspect-ratio:1/.78;max-height:860px}canvas{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}.ctr{position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;text-align:center}.big{font-weight:500;line-height:1;font-variant-numeric:tabular-nums}.lbl{margin-top:.32em;letter-spacing:.2em;color:var(--secondary-text-color)}.ctr .big, .ctr .lbl{position:relative;z-index:1}.ov{position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;gap:1px;white-space:nowrap;font-variant-numeric:tabular-nums;pointer-events:none;will-change:transform;transition:opacity .38s ease;line-height:1}.ov .ic{display:flex;align-items:center;justify-content:center}.ov svg{display:block;width:18px;height:18px;flex:none}.ov b{display:block;font-weight:600;font-size:max(11px,0.9375rem);line-height:1.05;letter-spacing:.01em}.ov small{display:inline-block;font-size:var(--pl-fs-xs);font-weight:400;color:var(--secondary-text-color,#8d97ab);vertical-align:baseline}.ov.pv{color:var(--pl-pv)}.ov.gr{color:var(--pl-grid)}.ov.ba{color:var(--pl-batt)}.ov.fade{opacity:0;transition:opacity .42s ease}.ov.off, .ov.z{opacity:0}#bbt{position:absolute;left:100%;top:-1px;display:flex;opacity:0;pointer-events:none;transition:opacity .5s ease}#bbt svg{width:11px;height:11px}.ov .ic{position:relative}.hero{position:relative;box-sizing:border-box;padding:8px 14px 16px;border-radius:var(--ha-card-border-radius,var(--lumina-card-radius,var(--ha-border-radius-lg,12px)));box-shadow:inset 0 0 26px -16px var(--ring-glow,transparent)}.hero::before{content:'';position:absolute;inset:0;border-radius:inherit;background:var(--ring-bg,none);-webkit-mask-image:radial-gradient(circle at 50% var(--ring-cy,50%),rgba(0,0,0,.15) 0%,rgba(0,0,0,.10) 55%,rgba(0,0,0,.075) 100%);mask-image:radial-gradient(circle at 50% var(--ring-cy,50%),rgba(0,0,0,.15) 0%,rgba(0,0,0,.10) 55%,rgba(0,0,0,.075) 100%);pointer-events:none;z-index:0}.ktc{text-align:center}.ktc .kbs{margin:3px auto 0;font-size:var(--pl-fs-xs);color:var(--pl-money);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:22ch}.kbolt svg{width:1.15em;height:1.15em;color:var(--pl-batt);vertical-align:-.16em;margin-left:.35em}.kbv{margin-top:6px;font-size:max(11px,1.5rem);font-weight:600;line-height:1.15;font-variant-numeric:tabular-nums;white-space:nowrap}.kbv small{font-size:max(11px,0.875rem);font-weight:400;color:var(--secondary-text-color,#8d97ab)}@container card (max-width:520px){.ttl{flex-direction:column;align-items:flex-start;gap:1px}.ttl .ic{display:none}.ttl span{font-size:var(--pl-fs-xs);letter-spacing:.08em}.ttl b{font-size:max(11px,0.8125rem)}.hdr{gap:6px}.ktc .kbs{font-size:var(--pl-fs-xs)}.kbv{font-size:max(11px,1.1875rem)}.seg button{padding:0 11px;font-size:var(--pl-fs-xs);letter-spacing:.08em;min-height:34px}.segwrap{margin:10px 0 0}.sun span{font-size:var(--pl-fs-xs);letter-spacing:.06em}.sun b{font-size:max(11px,0.8125rem)}.ov b{font-size:max(11px,0.7812rem)}.ov small{font-size:var(--pl-fs-xs)}.ov svg{width:15px;height:15px}}.tl{font-size:var(--pl-fs-sm);letter-spacing:.16em;color:var(--secondary-text-color);min-height:2.9em}.yr{padding:16px 18px;border-radius:16px;background:rgba(128,128,128,.08);border:1px solid rgba(128,128,128,.2)}.st{min-width:0}.st .l{font-size:var(--pl-fs-sm);letter-spacing:.12em;color:var(--secondary-text-color)}.st .v{margin-top:4px;font-size:max(11px,1.5rem);font-weight:600;white-space:nowrap}.st .v small{font-size:max(11px,0.8125rem);font-weight:400;color:var(--secondary-text-color)}.st .d{margin-top:3px;font-size:max(11px,0.875rem);min-height:18px}.ybars{display:flex;gap:6px;height:clamp(96px,15vw,150px);margin-top:16px;align-items:stretch;border-bottom:1px solid var(--pl-track);position:relative}.ybrw{display:flex;align-items:stretch;gap:8px;margin-top:16px}.ybrw .ybars{margin-top:0;flex:1;min-width:0}.yax{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end;padding-bottom:var(--pl-ymonth);min-width:58px;font-size:var(--pl-fs-xs);line-height:1;color:var(--secondary-text-color);font-variant-numeric:tabular-nums;white-space:nowrap}.yax .sk{width:38px;height:10px}.mg{flex:1;display:flex;flex-direction:column;align-items:center;min-width:0;position:relative}.mg[data-tip]::after{content:attr(data-tip);position:absolute;left:50%;bottom:calc(100% + 4px);transform:translateX(-50%) translateY(4px);background:rgba(24,24,28,.94);color:#f2f2f4;font-size:var(--pl-fs-xs);font-weight:500;letter-spacing:0;line-height:1.35;padding:6px 10px;border-radius:9px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .12s,transform .12s;z-index:6;box-shadow:0 8px 20px rgba(0,0,0,.32);border:1px solid rgba(255,255,255,.12)}.mg[data-tip]:focus::after, .mg[data-tip].tipon::after{opacity:1;transform:translateX(-50%)}.mg:first-child[data-tip]::after{left:0;transform:translateY(4px)}.mg:first-child[data-tip]:focus::after, .mg:first-child[data-tip].tipon::after{transform:none}.mg:last-child[data-tip]::after{left:auto;right:0;transform:translateY(4px)}.mg:last-child[data-tip]:focus::after, .mg:last-child[data-tip].tipon::after{transform:none}@media (hover:hover) and (pointer:fine){.mg[data-tip]:hover::after{opacity:1;transform:translateX(-50%)}.mg:first-child[data-tip]:hover::after, .mg:last-child[data-tip]:hover::after{transform:none}}.mb{flex:1;width:100%;display:flex;align-items:flex-end;justify-content:center;gap:2px}.mb i{display:block;flex:1;max-width:14px;border-radius:4px 4px 0 0;transition:height .8s ease;height:0}.mb i.p{background:linear-gradient(180deg,color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 30%,transparent),color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 15%,transparent));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 42%,transparent)}.mg span{margin-top:6px;font-size:var(--pl-fs-sm);color:var(--secondary-text-color)}.mg.cur span{color:var(--primary-text-color);font-weight:700}.mg:focus-visible{outline:2px solid var(--pl-focus);outline-offset:2px;border-radius:4px}.ylg b.swp{background:linear-gradient(180deg,color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 34%,transparent),color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 18%,transparent));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 46%,transparent)}.ylg .yunit{margin-left:auto;font-variant-numeric:tabular-nums}.ylg{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:10px;font-size:var(--pl-fs-sm);letter-spacing:.02em;color:var(--secondary-text-color)}.ylg b{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:middle}.yr{border-radius:24px;padding:8px 19px 10px;border:1px solid transparent;transition:background .3s ease,border-color .3s ease}.yr.pv{--pl-ym:var(--pl-pv-viv);background:linear-gradient(160deg,color-mix(in srgb, var(--pl-pv-viv) 13%, transparent),color-mix(in srgb, var(--pl-pv-viv) 3%, transparent));border-color:color-mix(in srgb, var(--pl-pv-viv) 24%, transparent)}.yr.load{--pl-ym:var(--pl-load);background:linear-gradient(160deg,color-mix(in srgb, var(--pl-load) 13%, transparent),color-mix(in srgb, var(--pl-load) 3%, transparent));border-color:color-mix(in srgb, var(--pl-load) 24%, transparent)}.yr.buy{--pl-ym:var(--pl-grid);background:linear-gradient(160deg,color-mix(in srgb, var(--pl-grid) 13%, transparent),color-mix(in srgb, var(--pl-grid) 3%, transparent));border-color:color-mix(in srgb, var(--pl-grid) 24%, transparent)}.yr.sell{--pl-ym:var(--pl-ok);background:linear-gradient(160deg,color-mix(in srgb, var(--pl-ok) 13%, transparent),color-mix(in srgb, var(--pl-ok) 3%, transparent));border-color:color-mix(in srgb, var(--pl-ok) 24%, transparent)}#mp button.on[data-m="pv"]{color:var(--pl-pv);background:color-mix(in srgb, var(--pl-pv-viv) 18%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-pv-viv) 55%, transparent)}#mp button.on[data-m="load"]{color:var(--pl-load);background:color-mix(in srgb, var(--pl-load) 18%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-load) 55%, transparent)}#mp button.on[data-m="buy"]{color:var(--pl-grid);background:color-mix(in srgb, var(--pl-grid) 18%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-grid) 55%, transparent)}#mp button.on[data-m="sell"]{color:var(--pl-ok);background:color-mix(in srgb, var(--pl-ok) 18%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-ok) 55%, transparent)}.ycatseg{margin:12px 0 0}.segcats{max-width:100%}.segcats button{box-sizing:border-box;min-height:34px;min-width:52px;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:0 7px;font-size:var(--pl-fs-xs);letter-spacing:0;white-space:nowrap}.segcats button i{width:6px;height:6px;border-radius:2px;display:inline-block;flex:0 0 auto}.ycap{margin:0 0 11px;font-size:var(--pl-fs-xs);letter-spacing:.1em;text-transform:uppercase;color:var(--secondary-text-color)}.ygrp{margin-top:11px}.ygrp .kst{height:auto;min-height:44px}.ygrp .kst .krow{min-height:29px}.ygrp .kst .v{font-size:max(11px,1.5625rem);line-height:1.15}.ygrp .kst .v small{font-size:var(--pl-fs-sm)}.ygrp .kst .cmp{min-height:16px;margin-top:1px}.ydiv{height:1px;background:rgba(128,128,128,.2);margin:12px 0}.yr .ybars{height:clamp(82px,5.125rem,180px);margin-top:0}.yr .ybrw{margin-top:10px}.ybars::before{content:'';position:absolute;left:0;right:0;top:calc((100% - var(--pl-ymonth))/2);border-top:1px dashed var(--pl-track);pointer-events:none;z-index:0}.ybars::after{content:'';position:absolute;left:0;right:0;top:0;border-top:1px solid var(--pl-track);pointer-events:none;z-index:0}.ybars>.mg, .ybars>.ysk{position:relative;z-index:1}.yr .ylg{margin-top:8px}.ysegwrap{display:flex;justify-content:center;margin:10px 0 0}@container card (min-width:381px){.yr .ybars{height:clamp(102px,6.375rem,218px)}}.panels{display:grid;gap:12px;margin-top:0}.pan.money{min-width:0}.pan.money .kst, .pan.money .krow, .pan.money .cmp, .pan.money .kstats{min-width:0}.pan.money .krow .l{min-width:0;overflow:hidden;text-overflow:ellipsis}.pan.money .cmp>div{min-width:0;overflow:hidden}.pan.money .cmp .lb{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}@container card (max-width:400px){.pan.money .krow .l{font-size:var(--pl-fs-xs);letter-spacing:.03em}.pan.money .kst .v{font-size:max(11px,1.25rem)}.pan.money .kgt{font-size:var(--pl-fs-xs);letter-spacing:.08em}}@container card (max-width:340px){.pan.money .seg button{padding:0 7px;font-size:var(--pl-fs-xs);letter-spacing:.01em;min-height:34px}.pan.money .seg{gap:2px}.pan.money .segwrap{overflow-x:auto;scrollbar-width:none}.ptabwrap .seg button{padding:0 7px;font-size:var(--pl-fs-xs);letter-spacing:.01em;min-height:34px}.ptabwrap .seg{gap:2px}.ptabwrap .segwrap{overflow-x:auto;scrollbar-width:none}}.psegwrap{display:flex;justify-content:center;margin:10px 0 6px}.ptab{display:grid;min-height:466px}@container card (min-width:381px){.ptab{min-height:480px}}.ptab>.pan{grid-area:1/1;visibility:hidden;pointer-events:none}.ptab>.pan.act{visibility:visible;pointer-events:auto}.pan.ba .ctl{margin-top:auto}.tcard{border-radius:24px;padding:8px 15px 14px;border:1px solid rgba(128,128,128,.22);background:linear-gradient(160deg,rgba(128,128,128,.1),rgba(128,128,128,.03))}.tsegwrap{display:flex;justify-content:center;margin:10px 0 6px}.ttab{display:grid;min-height:466px}@container card (min-width:381px){.ttab{min-height:480px}}.ttab>.pan{grid-area:1/1;visibility:hidden;pointer-events:none;padding:4px 2px 0;background:transparent;border-color:transparent}.ttab>.pan.act{visibility:visible;pointer-events:auto}.tcard .kst{height:auto;min-height:44px}.tcard .kst .krow{min-height:28px}.tcard .kst .l{font-size:var(--pl-fs-xs);letter-spacing:.08em}.tcard .kst .v{font-size:max(11px,1.375rem);line-height:1.2}.tcard .kst .v small{font-size:var(--pl-fs-xs);margin-left:.22em}.tcard .kst .v.txt{font-size:var(--pl-fs-xs);font-weight:600;white-space:nowrap}.tcard .kgt{margin:0 0 11px}.tcard .kgt:first-child{margin-top:0}.tcard .kdiv{margin:12px 0}#pseg button.on[data-p="nz"]{color:var(--pl-grid);background:color-mix(in srgb, var(--pl-grid) 16%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-grid) 50%, transparent)}#pseg button.on[data-p="ba"]{color:var(--pl-batt);background:color-mix(in srgb, var(--pl-batt) 16%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-batt) 50%, transparent)}.pan{padding:16px 18px;border-radius:18px;border:1px solid rgba(128,128,128,.18);background:linear-gradient(160deg,rgba(128,128,128,.055),rgba(128,128,128,.055)),var(--ha-card-background,var(--card-background-color,#1c1c1c))}.pan.ba{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-batt) 13%, transparent),color-mix(in srgb, var(--pl-batt) 3%, transparent)),var(--ha-card-background,var(--card-background-color,#1c1c1c));border-color:color-mix(in srgb, var(--pl-batt) 26%, transparent)}.pan.money{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-money) 15%, transparent),color-mix(in srgb, var(--pl-money) 3%, transparent));border-color:color-mix(in srgb, var(--pl-money) 30%, transparent)}.ksegbot{display:flex;justify-content:center;margin:18px 0 0}.kstats{margin-top:14px}.kgt{margin:0 0 8px;font-size:var(--pl-fs-xs);letter-spacing:.1em;text-transform:uppercase;color:var(--secondary-text-color)}:host(.cons){height:100%}.ptabwrap, .panels, .yr, .tcard, .cpanel{flex:1 1 auto;min-height:0}.ptab, .ttab{flex:1 1 auto}.panels{display:flex;flex-direction:column}.pan.money{flex:1 1 auto;min-height:0}.cpanel{height:560px;box-sizing:border-box;border-radius:24px;padding:10px 16px 14px;border:1px solid color-mix(in srgb, var(--pl-cons) 30%, transparent);background:linear-gradient(160deg,color-mix(in srgb, var(--pl-cons) 15%, transparent),color-mix(in srgb, var(--pl-cons) 3%, transparent))}.clist{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:flex-start;overflow-y:auto;overflow-x:hidden;padding:0;min-width:0;scrollbar-width:thin;overscroll-behavior:contain}:host(.cons) .cnt{display:flex;flex-direction:column;height:100%}:host(.cons) .cpanel{display:flex;flex-direction:column;flex:1 1 auto;min-width:0;min-height:0}:host(.cons) .clist{flex:1 1 auto}.clist .crow{position:relative;display:flex;flex:0 0 auto;align-items:baseline;justify-content:space-between;gap:12px;min-height:44px;border-bottom:1px solid rgba(128,128,128,.12);cursor:pointer;border-radius:8px;padding:6px 8px;margin:0;touch-action:manipulation;transition:background .18s}.clist .crow:hover{background:rgba(128,128,128,.08)}.clist .crow.sel{background:color-mix(in srgb, var(--pl-cons) 12%, transparent)}.clist .crow.sel .l{color:var(--primary-text-color)}.clist .crow.sel .cb b{background:linear-gradient(90deg,var(--pl-cons),color-mix(in srgb, var(--pl-cons) 45%, transparent))}.clist .crow:last-child{border-bottom:none}.clist .crow .l{font-size:var(--pl-fs-xs);letter-spacing:.08em;color:var(--secondary-text-color);white-space:normal;overflow-wrap:anywhere}.clist .crow .v{font-size:max(11px,1.0625rem);font-weight:600;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums}.clist .crow .cb{position:absolute;left:0;right:0;bottom:0;height:3px;border-radius:2px;background:color-mix(in srgb, var(--pl-cons) 14%, transparent);overflow:hidden}.clist .crow .cb b{display:block;height:100%;border-radius:2px;background:linear-gradient(90deg,var(--pl-cons),color-mix(in srgb, var(--pl-cons) 50%, transparent))}.cpanel .kgt{color:var(--pl-cons)}.kdiv{height:1px;background:rgba(128,128,128,.2);margin:12px 0 12px}.kue{margin-top:1px;text-align:right;font-size:var(--pl-fs-xs);line-height:1.35;color:var(--secondary-text-color);font-variant-numeric:tabular-nums}.kue:empty{display:none}.kue small{font-size:var(--pl-fs-xs);font-weight:400;color:var(--secondary-text-color);margin-left:.22em}.kst{min-height:66px}.kst+.kst{margin-top:2px}.kst .krow{display:flex;align-items:baseline;justify-content:space-between;gap:12px;min-height:29px}.kst .l{font-size:var(--pl-fs-xs);letter-spacing:.12em;color:var(--secondary-text-color);white-space:normal;overflow-wrap:anywhere}.kst .v{font-size:max(11px,1.375rem);font-weight:600;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums}.kst .v small{font-size:var(--pl-fs-sm);font-weight:400;color:var(--secondary-text-color);margin-left:.26em}.kwrap{margin-top:22px;padding-top:14px;border-top:1px solid rgba(128,128,128,.2)}.khead{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:8px}.klab{font-size:var(--pl-fs-xs);letter-spacing:.14em;text-transform:uppercase;color:var(--secondary-text-color);white-space:nowrap}.kleg{display:flex;align-items:center;gap:5px;font-size:var(--pl-fs-xs);letter-spacing:.02em;color:var(--secondary-text-color);white-space:nowrap}.kleg i{width:7px;height:7px;border-radius:2px;display:inline-block}.kleg i.up{background:var(--pl-ok)}.kleg i.dn{background:var(--pl-bad);margin-left:8px}.kchart{position:relative;height:clamp(128px,8rem,248px)}.klv{display:none;flex-direction:column;justify-content:center;gap:13px;height:100%}.klvbar{display:flex;height:8px;border-radius:4px;overflow:hidden;background:rgba(128,128,128,.10);opacity:.38}.klvbar i{display:block;height:100%;transition:width .4s ease}.klvleg{display:flex;flex-wrap:wrap;gap:5px 18px;font-size:var(--pl-fs-xs);color:var(--secondary-text-color);font-variant-numeric:tabular-nums;opacity:.62}.klvleg span{white-space:nowrap}.klvleg b{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px}.klvemp{font-size:var(--pl-fs-xs);color:var(--secondary-text-color);letter-spacing:.04em;opacity:.62}.kchart canvas{display:block;width:100%;height:100%;cursor:crosshair;outline:none;touch-action:pan-y}.kchart canvas:focus-visible{outline:2px solid var(--pl-focus);outline-offset:-2px;border-radius:8px}@container card (max-width:380px){.kchart{height:clamp(118px,7.4rem,228px)}.kst .v{font-size:max(11px,1.3125rem)}.kst .l{font-size:var(--pl-fs-xs)}.ygrp .kst .v, .tcard .kst .v{font-size:max(11px,1.3125rem)}}#kseg button.on{color:var(--pl-money);background:color-mix(in srgb, var(--pl-money) 18%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-money) 55%, transparent)}#kseg button.on:hover{color:var(--pl-money)}.kbal{font-size:max(11px,1.25rem)}.cmp{margin-top:2px;font-size:var(--pl-fs-xs);line-height:1.5;color:var(--secondary-text-color);font-variant-numeric:tabular-nums;display:flex;flex-wrap:wrap;gap:1px 12px}.cmp>div{white-space:normal}.cmp b{font-weight:600;font-size:var(--pl-fs-xs)}.cmp b.up{color:var(--pl-ok)}.cmp b.dn{color:var(--pl-bad)}.cmp b.eq{color:var(--secondary-text-color)}.cmp small{font-size:var(--pl-fs-xs);margin-left:2px;font-weight:400;color:var(--secondary-text-color)}.cmp .lb{margin-left:5px;font-size:var(--pl-fs-xs);letter-spacing:.05em;text-transform:uppercase}.ylab{font-size:var(--pl-fs-sm);letter-spacing:.03em;color:var(--secondary-text-color);font-weight:700}.ptabwrap{border-radius:24px;padding:8px 14px 14px 13px;border:1px solid transparent;transition:background .3s ease,border-color .3s ease}.ptabwrap.pv{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-pv-viv) 14%, transparent),color-mix(in srgb, var(--pl-pv-viv) 3%, transparent));border-color:color-mix(in srgb, var(--pl-pv-viv) 26%, transparent)}.ptabwrap.nz{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-grid) 14%, transparent),color-mix(in srgb, var(--pl-grid) 3%, transparent));border-color:color-mix(in srgb, var(--pl-grid) 26%, transparent)}.ptabwrap.ba{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-batt) 13%, transparent),color-mix(in srgb, var(--pl-batt) 3%, transparent));border-color:color-mix(in srgb, var(--pl-batt) 26%, transparent)}.ptabwrap.all{background:linear-gradient(160deg,rgba(128,128,128,.16),rgba(128,128,128,.04));border-color:rgba(128,128,128,.30)}.chartbox{position:relative;width:100%;height:102px;margin-top:12px;pointer-events:none}.chartbox canvas{pointer-events:auto;cursor:crosshair;outline:none;touch-action:pan-y}.chartbox canvas:focus-visible{outline:2px solid var(--pl-focus);outline-offset:-2px;border-radius:4px}.chov{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}.chmsg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:var(--pl-fs-xs);color:var(--secondary-text-color);pointer-events:none;text-align:center;padding:0 12px}.chmsg[hidden]{display:none}.chtip, .ktip{position:absolute;min-width:104px;padding:7px 10px;border-radius:10px;background:rgba(24,24,28,.94);border:1px solid rgba(255,255,255,.12);box-shadow:0 10px 24px rgba(0,0,0,.35);font-size:var(--pl-fs-xs);color:#f2f2f4;opacity:0;transform:translateY(4px);transition:opacity .12s,transform .12s;pointer-events:none;z-index:6}.chtip.on, .ktip.on{opacity:1;transform:none}.chint{position:absolute;right:8px;top:6px;z-index:5;font-size:var(--pl-fs-xs);line-height:1.3;color:#f2f2f4;background:rgba(24,24,28,.92);border:1px solid rgba(255,255,255,.12);padding:3px 8px;border-radius:8px;opacity:0;pointer-events:none;transition:opacity .12s;white-space:nowrap}.chartbox:focus-within .chint, .kchart:focus-within .chint, .cplot:focus-within .chint, .chint.on{opacity:1!important}@media (hover:none){.chint{display:none!important}}.chtip .ctt, .ktip .ctt, .ctip .ctt{font-size:max(11px,0.6875rem);letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.78);margin-bottom:3px}.chtip .tr, .ktip .tr{display:flex;align-items:center;gap:8px;line-height:1.5;white-space:nowrap}.chtip .tr b, .ktip .tr b{margin-left:auto;font-weight:600;font-variant-numeric:tabular-nums}.allk{margin-top:14px}.cat{display:inline-block;width:6px;height:6px;border-radius:2px;margin-right:7px;vertical-align:1px}.cat.pv{background:var(--pl-pv-line)}.cat.nz{background:var(--pl-grid);border-radius:50%}.cat.ba{background:var(--pl-batt);width:7px;height:7px;border-radius:1px;transform:rotate(45deg)}.cat.nzi{background:var(--pl-grid)}.cat.nze{background:var(--pl-ok)}.cat.s1{background:var(--pl-s1)}.cat.s2{background:var(--pl-s2);border-radius:50%}.cat.s3{background:var(--pl-s3);width:7px;height:7px;border-radius:1px;transform:rotate(45deg)}.cmpx{margin-top:2px;font-size:var(--pl-fs-xs);color:var(--secondary-text-color);letter-spacing:.02em}.ptab>.pan{position:relative}.pvtop{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-top:4px}.ptab>.pan .pvtop .big2{font-size:max(11px,2.125rem);line-height:1.05}.pvtop .bsub{margin:0;font-size:var(--pl-fs-sm);text-align:right;white-space:nowrap}.ptab>.pan:not(.all) .kst{min-height:42px}.ptab>.pan:not(.all) .krow{min-height:26px}.ptab>.pan:not(.all) .kst .v{font-size:max(11px,1.25rem)}.ptab>.pan:not(.all) .allk{margin-top:12px}.ptab>.pan:not(.all) .allk+.allk{border-top:1px solid rgba(128,128,128,.16);margin-top:10px;padding-top:7px}.ptab>.pan:not(.all) .kgt{margin:0 0 4px}.ptab>.pan:not(.all) .chartbox{position:absolute;left:0;right:0;bottom:0;height:clamp(144px,9rem,280px);margin:0;opacity:1;pointer-events:none;z-index:0}.ptab>.pan:not(.all) .ph, .ptab>.pan:not(.all) .pvtop, .ptab>.pan:not(.all) .allk, .ptab>.pan:not(.all) .ctl{position:relative;z-index:1}.ptab>.pan.ba .chartbox{opacity:.5;
-webkit-mask-image:linear-gradient(to top,transparent 0%,rgba(0,0,0,.55) 28%,#000 65%,transparent 100%);
mask-image:linear-gradient(to top,transparent 0%,rgba(0,0,0,.55) 28%,#000 65%,transparent 100%)}.ptab>.pan.all .chartbox{position:absolute;left:0;right:0;bottom:0;height:clamp(136px,8.5rem,264px);margin:0;opacity:1;pointer-events:none;z-index:0}.ptab>.pan.all .ph, .ptab>.pan.all .allk{position:relative;z-index:1}.chartbox canvas{display:block;width:100%;height:100%}.ptabwrap .ptab>.pan{background:transparent;border-color:transparent;padding:10px 4px 0}.ptabwrap, .ptabwrap.pv, .ptabwrap.nz, .ptabwrap.ba, .ptabwrap.all, .yr, .yr.pv, .yr.load, .yr.buy, .yr.sell, .cpanel, .tcard, .pan.money{background-color:var(--ha-card-background,var(--card-background-color,#1c1c1c))}.pan.pv{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-pv-viv) 14%, transparent),color-mix(in srgb, var(--pl-pv-viv) 3%, transparent)),var(--ha-card-background,var(--card-background-color,#1c1c1c));border-color:color-mix(in srgb, var(--pl-pv-viv) 26%, transparent)}.pan.nz{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-grid) 14%, transparent),color-mix(in srgb, var(--pl-grid) 3%, transparent)),var(--ha-card-background,var(--card-background-color,#1c1c1c));border-color:color-mix(in srgb, var(--pl-grid) 26%, transparent)}.ph{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap}.pt{font-size:var(--pl-fs-sm);letter-spacing:.16em;color:var(--secondary-text-color)}.pn{font-size:max(11px,0.9375rem);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.pn small{font-size:.72em;font-weight:400;color:var(--secondary-text-color)}.big2{font-size:max(11px,2.375rem);font-weight:600;line-height:1;font-variant-numeric:tabular-nums}.big2 small{font-size:.44em;font-weight:400;color:var(--secondary-text-color)}.bar{margin-top:10px;height:8px;border-radius:4px;background:rgba(128,128,128,.22);overflow:hidden;position:relative}.bar b{position:absolute;top:0;bottom:0;width:2px;background:rgba(10,14,20,.55);display:none}.bar i{display:block;height:100%;border-radius:4px;transition:width .5s ease,background .5s ease}.bsub{margin-top:8px;font-size:max(11px,0.875rem);color:var(--secondary-text-color)}.ctl{display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:4px;padding-top:6px;border-top:1px solid rgba(128,128,128,.2)}.cl{font-size:var(--pl-fs-sm);letter-spacing:.14em;color:var(--secondary-text-color);margin-bottom:4px}.mp2{display:flex;flex-wrap:wrap;gap:8px}.mp2 button{all:unset;cursor:pointer;box-sizing:border-box;min-height:44px;min-width:44px;display:inline-flex;align-items:center;justify-content:center;padding:0 9px;border-radius:999px;font-size:var(--pl-fs-sm);letter-spacing:.01em;font-family:inherit;color:var(--secondary-text-color);background:rgba(128,128,128,.12);border:1px solid rgba(128,128,128,.22);touch-action:manipulation;transition:background .2s,color .2s,border-color .2s}.mp2 button:hover{background:rgba(128,128,128,.18)}.pan.ba .mp2 button.on{color:var(--pl-batt);font-weight:500;background:color-mix(in srgb, var(--pl-batt) 18%, transparent);border-color:color-mix(in srgb, var(--pl-batt) 55%, transparent)}.bsub{min-height:2.7em}.kc{position:absolute;pointer-events:none;z-index:2;transition:opacity .38s ease}.kc .tl{min-height:0;white-space:normal;line-height:1.25}.kc .kbs{margin-top:3px}.side{position:absolute;top:50%;transform:translateY(-50%);width:78px;pointer-events:none;z-index:2}.side.lf{left:0;text-align:left}.side.rt{right:0;text-align:right}.side .tl{font-size:var(--pl-fs-xs);letter-spacing:.03em;line-height:1.2;min-height:0;color:var(--secondary-text-color);white-space:nowrap}.side .kbv{margin-top:2px;font-size:max(11px,0.875rem);font-weight:600;line-height:1.1;white-space:nowrap}.side .kbv small{font-size:var(--pl-fs-xs);font-weight:400;color:var(--secondary-text-color);margin-left:.15em}.side .ksub{margin-top:2px;font-size:var(--pl-fs-xs);line-height:1.2;color:var(--primary-text-color);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.side .ksub small,.kc.kfd .ksub small{font-size:var(--pl-fs-xs);font-weight:400;color:var(--secondary-text-color);margin-left:.15em}.kc.kfd .ksub{margin-top:1px;font-size:var(--pl-fs-xs);line-height:1.2;color:var(--primary-text-color);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.side .tri{font-size:var(--pl-fs-xs);margin-left:2px;vertical-align:1px;line-height:1}.side .tri.up{color:var(--pl-ok)}.side .tri.down{color:var(--pl-bad)}.kc.kfd{opacity:0;transition:opacity .26s ease}.rw.nolive .kc.kfd{opacity:1;transition:opacity .35s ease .50s}.kc.kfd .tl{font-size:var(--pl-fs-xs);letter-spacing:.03em;line-height:1.2;color:var(--secondary-text-color);white-space:nowrap}.kc.kfd .kbv{margin-top:2px;font-size:max(11px,0.875rem);font-weight:600;line-height:1.1;white-space:nowrap}.kc.kfd .kbv small{font-size:var(--pl-fs-xs);font-weight:400;color:var(--secondary-text-color);margin-left:.15em}.kc.kfd .tri{font-size:var(--pl-fs-xs);margin-left:2px;vertical-align:1px;line-height:1}.kc.kfd .tri.up{color:var(--pl-ok)}.kc.kfd .tri.down{color:var(--pl-bad)}.rw.nolive .kc.k5, .rw.nolive .kc.k3{opacity:0}.rw.nolive .kc.k5{transition:opacity .32s ease}.rw:not(.nolive) .kc.k5{transition:opacity .35s ease .30s}.rw.nolive .ov b{font-size:max(11px,0.8125rem)}.rw.nolive .ov small{font-size:var(--pl-fs-xs)}.segbot{margin:6px 0 0}.kc.k4, .kc.k3, .kc.k1, .kc.k2{display:none}.kc.k5{min-height:56px}.kc.k5 .tl{font-size:var(--pl-fs-xs);letter-spacing:.08em;line-height:1.2}.kc.k5 .kbv{margin-top:3px;font-size:max(11px,1.3125rem);line-height:1.1}.kc.k5 .kbs{margin-top:2px;font-size:var(--pl-fs-xs)}.arcs{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}.ag{transition:opacity .38s ease}.agt{fill:none;stroke:rgba(128,128,128,.24);stroke-width:5;stroke-linecap:round}.agf{fill:none;stroke-width:5;stroke-linecap:round;transition:stroke-dasharray .9s ease,stroke .5s ease}.agw{fill:none;stroke-linecap:round;opacity:0;pointer-events:none;stroke-dasharray:100 100;stroke-dashoffset:100}.agwo{stroke:var(--pl-batt);stroke-width:5;}.agwi{stroke:#a8f7ec;stroke-width:5;}:host([data-pl-theme="light"]) .agwi{stroke:#5eead4}.agb{fill:var(--pl-pv-viv);opacity:0;pointer-events:none;transition:opacity .35s ease}.ag.chg .agb{opacity:1}@media (prefers-reduced-motion:reduce){.ag.chg .agw{animation:none}.ag.chg .agwi{opacity:.5}}.agl{font-size:var(--pl-fs-xs);letter-spacing:.14em;fill:var(--secondary-text-color,#8d97ab)}.agv{font-size:max(11px,0.9375rem);font-weight:600}.agtm{font-size:var(--pl-fs-xs);letter-spacing:.06em;font-weight:600;fill:var(--pl-batt)}@container card (max-width:520px){.rw{aspect-ratio:1/.92}.agl{font-size:var(--pl-fs-xs);letter-spacing:.06em}.agv{font-size:max(11px,0.7812rem)}.agtm{font-size:var(--pl-fs-xs);letter-spacing:.01em}.kc .tl{font-size:var(--pl-fs-xs);letter-spacing:.03em}.kc .kbv{font-size:max(11px,1.1875rem)}.side .tl, .kc.kfd .tl{font-size:var(--pl-fs-xs)}}.cchart{margin-top:12px;padding:12px 0 0;border:0;border-top:1px solid color-mix(in srgb, var(--pl-cons) 18%, transparent);background:none;position:relative;display:flex;flex-direction:column;flex:0 0 auto;min-width:0}.chdr{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px;margin-bottom:6px;min-width:0}.chdr .cl{font-size:var(--pl-fs-xs);letter-spacing:.08em;text-transform:uppercase;color:var(--secondary-text-color);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.chdr .cv{font-size:max(11px,1rem);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.crng{display:inline-flex;gap:2px;padding:2px;border-radius:999px;background:rgba(128,128,128,.08);border:1px solid rgba(128,128,128,.12);flex:none}.crng button{all:unset;cursor:pointer;position:relative;box-sizing:border-box;min-height:32px;min-width:44px;justify-content:center;display:inline-flex;align-items:center;padding:0 10px;border-radius:999px;font-size:var(--pl-fs-xs);letter-spacing:.04em;text-transform:uppercase;color:var(--secondary-text-color);white-space:nowrap;touch-action:manipulation;transition:background .2s,color .2s}.crng button::after{content:'';position:absolute;left:-2px;right:-2px;top:-6px;bottom:-6px}.crng button.on{color:var(--pl-cons);font-weight:500;background:color-mix(in srgb, var(--pl-cons) 16%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-cons) 42%, transparent)}.cplot{position:relative;touch-action:pan-y;height:clamp(126px,7.875rem,244px);flex:0 0 auto;border-radius:14px;background:linear-gradient(180deg,color-mix(in srgb, var(--pl-nav) 6%, transparent),color-mix(in srgb, var(--pl-nav) 1.2%, transparent));border:1px solid color-mix(in srgb, var(--pl-nav) 14%, transparent);overflow:hidden;min-width:0}.cplot svg{display:block;width:100%;height:100%}.cplot .gl{stroke:rgba(128,128,128,.14);stroke-width:1}.cplot .ax{fill:var(--secondary-text-color);font-size:var(--pl-fs-xs);font-family:var(--ha-font-family-body, ui-sans-serif, system-ui, sans-serif);font-variant-numeric:tabular-nums}.cplot .zero{stroke:rgba(128,128,128,.26);stroke-width:1;stroke-dasharray:4 4}.ctip{position:absolute;min-width:104px;padding:7px 10px;border-radius:10px;background:rgba(24,24,28,.92);border:1px solid rgba(255,255,255,.10);box-shadow:0 10px 24px rgba(0,0,0,.35);font-size:var(--pl-fs-xs);color:#f2f2f4;opacity:0;transform:translateY(4px);transition:opacity .12s,transform .12s;pointer-events:none;z-index:4}.ctip.on{opacity:1;transform:none}.ctip .tt{font-size:var(--pl-fs-xs);letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.75);margin-bottom:3px}.ctip .tr{display:flex;align-items:center;gap:5px;line-height:1.45;white-space:nowrap}.ctip .tr b{margin-left:auto;font-weight:600;font-variant-numeric:tabular-nums}.cempty{display:flex;align-items:center;justify-content:center;height:100%;font-size:var(--pl-fs-xs);letter-spacing:.06em;color:var(--secondary-text-color)}button{font-family:inherit}.seg button:focus-visible, .mp2 button:focus-visible, .crng button:focus-visible, .clist .crow:focus-visible, .del:focus-visible, .rstbtn:focus-visible, .impbtn:focus-visible, .cplot:focus-visible{outline:2px solid var(--pl-focus);outline-offset:2px}.sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.seg{max-width:max-content}.sk{display:block;border-radius:8px;background:rgba(128,128,128,.16);position:relative;overflow:hidden}.sk::after{content:'';position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(255,255,255,.16),transparent);animation:plsh 1.4s infinite}:host([data-pl-theme="light"]) .sk::after{background:linear-gradient(90deg,transparent,rgba(0,0,0,.06),transparent)}@keyframes plsh{to{transform:translateX(100%)}}.ysk{padding:4px 2px 6px}.ysk .skrow{display:flex;justify-content:space-between;align-items:center;height:52px;gap:12px}.ysk .skrow .sk:first-child{width:42%;height:11px}.ysk .skrow .sk:last-child{width:28%;height:24px}.ysk .skcap{width:30%;height:11px;margin:8px 0 2px}.ysk .skbars{display:flex;align-items:flex-end;gap:6px;height:108px;margin-top:12px}.ysk .skbars .sk{flex:1;border-radius:4px 4px 0 0}.kld{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:var(--pl-fs-xs);letter-spacing:.06em;color:var(--secondary-text-color);pointer-events:none}@media (prefers-reduced-motion:reduce){*, *::before, *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;transition-delay:0s!important;scroll-behavior:auto!important}.sk::after{animation:none!important;display:none}}@media (max-width:768px){:host(:not(.ring)){height:auto!important;min-height:0!important}:host(:not(.ring)) ha-card{height:auto!important;min-height:0!important}.cpanel{height:auto!important}.ptab, .ttab{min-height:0!important}.panels, .ptabwrap, .tcard, .yr{flex:0 0 auto!important}.pan.money{flex:0 0 auto!important}.clist{max-height:min(46vh,360px)}.ptab>.pan{padding-bottom:182px}:host([data-sec="details"]) .hdr .r, :host([data-sec="tech"]) .hdr .r{display:none}}.seg button.on{color:var(--pl-on-bright);font-weight:500;background:var(--pl-pv);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}.seg button.on:hover{color:var(--pl-on-bright)}#mp button.on[data-m="pv"]{color:var(--pl-on-bright);background:var(--pl-pv);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#mp button.on[data-m="load"]{color:var(--pl-on-bright);background:var(--pl-load);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#mp button.on[data-m="buy"]{color:var(--pl-on-bright);background:var(--pl-grid);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#mp button.on[data-m="sell"]{color:var(--pl-on-accent);background:var(--pl-ok);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#mp button.on i{background:var(--pl-on-accent)!important}#mp button.on[data-m="pv"] i, #mp button.on[data-m="load"] i, #mp button.on[data-m="buy"] i{background:var(--pl-on-bright)!important}#pseg button.on[data-p="nz"]{color:var(--pl-on-bright);background:var(--pl-grid);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#pseg button.on[data-p="ba"]{color:var(--pl-on-bright);background:var(--pl-batt);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#pseg button.on[data-p="pv"]{color:var(--pl-on-bright);background:var(--pl-pv);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#kseg button.on{color:var(--pl-on-accent);background:var(--pl-money);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#kseg button.on:hover{color:var(--pl-on-accent)}.crng button.on{color:var(--pl-on-accent);background:var(--pl-cons);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}.pan.ba .mp2 button.on{color:var(--pl-on-bright);background:var(--pl-batt);border-color:var(--pl-batt)}@media (prefers-contrast: more){:host{--pl-track:rgba(128,128,128,.55)}.pan, .ptabwrap, .yr, .cpanel, .tcard, .hero{border-width:1.5px}.seg, .mp2 button, .crng{border-width:1.5px}.mb i.p, .ylg b.swp{background:color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 42%,transparent);box-shadow:inset 0 0 0 1.5px var(--pl-ym,var(--pl-bar))}}@media (prefers-reduced-transparency: reduce){.pan, .pan.ba, .pan.money, .pan.pv, .pan.nz, .ptabwrap, .ptabwrap.pv, .ptabwrap.nz, .ptabwrap.ba, .ptabwrap.all, .yr, .yr.pv, .yr.load, .yr.buy, .yr.sell, .cpanel, .tcard, .hero{background-image:none!important;background-color:var(--ha-card-background,var(--card-background-color,#fff))!important}.hero::before{display:none!important}.seg, .mp2 button, .crng, .clist .crow .cb, .klvbar{background-image:none!important}}@media (forced-colors: active){.rw #cv{display:none!important}.chartbox canvas, .cplot svg, .kchart canvas, .ybars, .ybrw, .ylg, .chov, .chtip, .ktip, .chmsg, .chint{display:none!important}.chartbox, .cplot, .kchart, .ybrw{position:static!important;box-sizing:border-box!important;height:124px!important;min-height:0!important;max-height:none!important;margin:0 0 6px!important;border:1px solid CanvasText!important;border-radius:8px;padding:6px!important;overflow:hidden!important;opacity:1!important}.cplot{height:118px!important}.ybrw{height:auto!important;border:0!important;padding:0!important}.ptab>.pan.all .chartbox, .ptab>.pan:not(.all) .chartbox{position:static!important;height:124px!important;opacity:1!important}.ptab>.pan{padding-bottom:0!important}.ptab, .ttab, .pan.ba .ctl{margin-top:0}.chartbox .sr, .cplot .sr, .kchart .sr, #ybtb{position:static!important;width:auto!important;height:auto!important;margin:0!important;padding:0!important;overflow:auto!important;clip:auto!important;white-space:normal!important;border:0!important;max-height:110px;height:auto!important;display:block!important}.sr table{width:100%;border-collapse:collapse;font-size:var(--pl-fs-sm)}.sr caption{text-align:left;font-weight:600;padding-bottom:4px}.sr th, .sr td{border:1px solid CanvasText;padding:2px 5px;text-align:left}.seg button.on{background:Highlight!important;color:HighlightText!important;box-shadow:none!important}.seg button:focus-visible, .mp2 button:focus-visible, .crng button:focus-visible, .clist .crow:focus-visible, .cplot:focus-visible{outline:2px solid Highlight!important;outline-offset:2px}.yr{background:Canvas!important;color:CanvasText!important}}:host([data-pl-autoh]:not(.ring)){height:auto!important;min-height:0!important}:host([data-pl-autoh]:not(.ring)) ha-card{height:auto!important;min-height:0!important}:host([data-pl-autoh]) .cpanel{height:auto!important}:host([data-pl-autoh]) .ptab, :host([data-pl-autoh]) .ttab{min-height:0!important}:host([data-pl-autoh]) .panels, :host([data-pl-autoh]) .ptabwrap, :host([data-pl-autoh]) .tcard, :host([data-pl-autoh]) .yr{flex:0 0 auto!important}:host([data-pl-autoh]) .pan.money{flex:0 0 auto!important}:host([data-pl-autoh]) .clist{max-height:min(46vh,360px)}:host([data-pl-autoh]) .ptab>.pan{padding-bottom:10px!important}:host([data-pl-autoh]) .ptab>.pan .chartbox{position:relative!important;height:clamp(140px,8.75rem,272px)!important;margin-top:14px!important;opacity:1!important}:host([data-pl-autoh][data-sec="details"]) .hdr .r, :host([data-pl-autoh][data-sec="tech"]) .hdr .r{display:none}:host([data-pl-big]) .segwrap{overflow-x:visible;justify-content:center}:host([data-pl-big]) .seg{flex-wrap:wrap;justify-content:center;border-radius:22px;margin:0 auto;max-width:100%}:host([data-pl-big]) .seg button{flex:0 0 auto;padding:0 12px;min-height:44px}:host([data-pl-big]) .kst .krow{flex-wrap:wrap;gap:2px 12px}:host([data-pl-big]) .kst .v{margin-left:auto}:host([data-pl-big]) .khead{flex-wrap:wrap;gap:4px}:host([data-pl-big]) .ttl b, :host([data-pl-big]) .ttl span, :host([data-pl-big]) .sun span, :host([data-pl-big]) .klab{white-space:normal}:host([data-pl-big]) .sun{flex-wrap:wrap;row-gap:0}:host([data-pl-big]) .ttl{flex-wrap:wrap;row-gap:2px}:host([data-pl-big]) .chdr .cv{margin-left:auto}:host([data-pl-big]) .chdr .cl{flex:1 1 100%}:host([data-pl-big]) .kst .v{white-space:normal}:host([data-pl-big]) .clist .crow{flex-wrap:wrap;gap:2px 12px}:host([data-pl-big]) .ov{display:none!important}:host([data-pl-big]) .rw{aspect-ratio:auto!important;max-height:none!important;height:auto!important;margin:8px auto 10px!important;display:block!important}:host([data-pl-big]) .rw > *{display:none!important}:host([data-pl-big]) .rw > #ringsum{display:block!important;position:static!important;width:auto!important;height:auto!important;margin:0!important;padding:4px 2px!important;overflow:visible!important;clip:auto!important;white-space:normal!important;border:0!important;font-size:var(--pl-fs-sm);line-height:1.55;color:var(--primary-text-color)}:host(:not(.ring)) ha-card{padding:0}:host(:not(.ring)) .cnt{box-sizing:border-box;padding:8px 14px 16px;border-radius:inherit;overflow:hidden}:host(:not(.ring)) .hdr{margin-bottom:2px}:host([data-sec="details"]) .hdr .r, :host([data-sec="tech"]) .hdr .r{display:none}:host(:not(.ring)) .ptabwrap, :host(:not(.ring)) .pan.money, :host(:not(.ring)) .yr, :host(:not(.ring)) .tcard, :host(:not(.ring)) .cpanel{background:transparent!important;border-color:transparent!important;border-radius:0!important;box-shadow:none!important;padding:0!important}:host(:not(.ring)) .cpanel>.kgt:first-child{margin-top:8px}:host(.ring) .hero .hdr{padding:0 2px}@media (prefers-reduced-transparency: reduce){:host(:not(.ring)) .cnt{background-image:none!important;background-color:var(--ha-card-background,var(--card-background-color,#fff))!important}}@media (forced-colors: active){:host(:not(.ring)) .cnt{background:Canvas!important;border:1px solid CanvasText!important}}.clist{scrollbar-color:var(--pl-scroll) transparent}.clist::-webkit-scrollbar{width:8px;height:8px}.clist::-webkit-scrollbar-track{background:transparent}.clist::-webkit-scrollbar-thumb{background:var(--pl-scroll);border-radius:999px;border:2px solid transparent;background-clip:padding-box}.clist::-webkit-scrollbar-thumb:hover{background:var(--pl-scroll-hover);background-clip:padding-box}@media (prefers-contrast: more){:host{--pl-scroll:rgba(255,255,255,.6);--pl-scroll-hover:#fff}:host([data-pl-theme="light"]){--pl-scroll:rgba(51,65,85,.65);--pl-scroll-hover:#1e293b}}@media (prefers-reduced-transparency: reduce){:host(:not(.ring)) .cnt, :host(.ring) .hero{background:var(--pl-card-bg-solid)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}}@media (forced-colors: active){:host(:not(.ring)) .cnt, :host(.ring) .hero{background:Canvas!important;border:1px solid CanvasText!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important}.clist{scrollbar-color:auto}}:host(:not(.ring)) .hdr, :host(.ring) .hero .hdr{padding:0 2px 6px!important;margin-bottom:6px!important;border-bottom:1px solid var(--pl-card-divider)}@media (prefers-contrast: more){:host{--pl-card-divider:color-mix(in srgb, var(--primary-text-color, #fff) 45%, transparent)}:host([data-pl-theme="light"]){--pl-card-divider:color-mix(in srgb, var(--primary-text-color, #334155) 50%, transparent)}}@media (forced-colors: active){:host(:not(.ring)) .hdr, :host(.ring) .hero .hdr{border-bottom:1px solid CanvasText!important}}@container card (max-width:460px){.pan.ba .ctl{gap:6px 8px}.pan.ba .mp2{gap:4px}.pan.ba .mp2 button{padding:0 6px}}@container card (max-width:400px){.ptabwrap .ptab>.pan{padding-left:0;padding-right:0}.pan.ba .ctl{gap:6px 6px}.pan.ba .mp2{gap:3px}.pan.ba .mp2 button{padding:0 4px;letter-spacing:0}}:host{--pl-seg-on-fg:var(--pl-nav-ink);--pl-seg-on-bg:color-mix(in srgb, var(--pl-nav) 16%, transparent);--pl-seg-on-border:color-mix(in srgb, var(--pl-nav) 50%, transparent)}:host([data-pl-theme="light"]){--pl-seg-on-fg:var(--pl-nav-ink);--pl-seg-on-bg:color-mix(in srgb, var(--pl-nav) 15%, transparent);--pl-seg-on-border:color-mix(in srgb, var(--pl-nav) 46%, transparent)}.seg button.on, #kseg button.on, #kseg button.on:hover{color:var(--pl-seg-on-fg);background:var(--pl-seg-on-bg);box-shadow:inset 0 0 0 1px var(--pl-seg-on-border)}.seg button.on:hover{color:var(--pl-seg-on-fg)}#mp button.on[data-m="pv"], #mp button.on[data-m="load"], #mp button.on[data-m="buy"], #mp button.on[data-m="sell"], #pseg button.on[data-p="nz"], #pseg button.on[data-p="ba"], #pseg button.on[data-p="pv"]{color:var(--pl-seg-on-fg);background:var(--pl-seg-on-bg);box-shadow:inset 0 0 0 1px var(--pl-seg-on-border)}.crng button.on{color:var(--pl-seg-on-fg);background:var(--pl-seg-on-bg);box-shadow:inset 0 0 0 1px var(--pl-seg-on-border)}.pan.ba .mp2 button.on{color:var(--pl-seg-on-fg);background:var(--pl-seg-on-bg);border-color:var(--pl-seg-on-border)}@media (prefers-contrast: more){:host{--pl-seg-on-bg:color-mix(in srgb, var(--pl-nav) 26%, transparent);--pl-seg-on-border:color-mix(in srgb, var(--pl-nav) 72%, transparent)}:host([data-pl-theme="light"]){--pl-seg-on-bg:color-mix(in srgb, var(--pl-nav) 22%, transparent);--pl-seg-on-border:color-mix(in srgb, var(--pl-nav) 66%, transparent)}}.kc.k5{display:flex;flex-direction:column;align-items:center;min-height:0}.kc.k5 .tl{letter-spacing:.08em;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.kc.k5 .k5v{display:flex;align-items:baseline;justify-content:center;gap:7px;margin-top:2px;min-width:0;max-width:100%}.kc.k5 .kbv{margin:0;font-size:max(11px,1.25rem);font-weight:600;line-height:1.1;color:var(--primary-text-color);white-space:nowrap;flex:0 0 auto}.kc.k5 .kbs{margin:0;font-size:var(--pl-fs-xs);color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}:host(.ring) .cnt{overflow:visible;border-radius:var(--ha-card-border-radius,var(--lumina-card-radius,var(--ha-border-radius-lg,12px)))}:host([data-sec="cons"]) .cpanel{display:flex;flex-direction:column;gap:0;height:auto!important;min-height:0;min-width:0;flex:1 1 auto}:host([data-sec="cons"]) .clist{display:flex;flex-direction:column;gap:4px;flex:0 0 auto;min-height:0;max-height:none!important;overflow:visible!important;padding:0;margin:6px 0 0;min-width:0}:host([data-sec="cons"]) .clist .crow{box-sizing:border-box;display:flex;align-items:center;gap:11px;width:100%;min-height:46px;padding:6px 10px 6px 8px;margin:0;border-radius:15px;border:1px solid transparent;background:transparent;color:var(--primary-text-color);font:inherit;text-align:left;cursor:pointer;appearance:none;-webkit-appearance:none;touch-action:manipulation;transition:background .18s ease,border-color .18s ease,box-shadow .2s ease,color .18s ease;flex:0 0 auto}:host([data-sec="cons"]) .clist .crow:hover{background:color-mix(in srgb, var(--pl-cons) 5%, transparent);border-color:color-mix(in srgb, var(--pl-cons) 12%, transparent)}:host([data-sec="cons"]) .clist .crow.sel{background:color-mix(in srgb, var(--pl-nav) 10%, transparent);border-color:color-mix(in srgb, var(--pl-nav) 42%, transparent);box-shadow:0 0 12px -5px color-mix(in srgb, var(--pl-nav) 60%, transparent),inset 0 0 12px -6px color-mix(in srgb, var(--pl-nav) 40%, transparent)}:host([data-sec="cons"]) .clist .crow.sel:hover{background:color-mix(in srgb, var(--pl-nav) 13%, transparent)}:host([data-sec="cons"]) .clist .crow:focus-visible{outline:2px solid var(--pl-focus);outline-offset:2px}:host([data-sec="cons"]) .clist .crow .cico{flex:0 0 auto;width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb, var(--pl-cons) 10%, transparent);color:var(--secondary-text-color);transition:background .18s ease,color .18s ease}:host([data-sec="cons"]) .clist .crow .cico svg{width:19px;height:19px;display:block}:host([data-sec="cons"]) .clist .crow.sel .cico{background:color-mix(in srgb, var(--pl-nav) 18%, transparent);color:var(--pl-nav);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-nav) 30%, transparent)}:host([data-sec="cons"]) .clist .crow .cmain{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:6px}:host([data-sec="cons"]) .clist .crow .crow-top{display:flex;align-items:baseline;justify-content:space-between;gap:10px;min-width:0}:host([data-sec="cons"]) .clist .crow .l{flex:1 1 auto;min-width:0;font-size:var(--pl-fs-md);font-weight:500;letter-spacing:0;color:var(--primary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}:host([data-sec="cons"]) .clist .crow.sel .l{font-weight:600}:host([data-sec="cons"]) .clist .crow .v{flex:0 0 auto;display:inline-flex;align-items:baseline;gap:.28em;font-size:var(--pl-fs-md);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--primary-text-color);text-align:right}:host([data-sec="cons"]) .clist .crow .v small{margin:0;font-size:var(--pl-fs-xs);font-weight:400;color:var(--secondary-text-color)}:host([data-sec="cons"]) .clist .crow .cb{position:relative;left:auto;right:auto;bottom:auto;display:block;width:100%;height:4px;border-radius:999px;background:color-mix(in srgb, var(--secondary-text-color) 12%, transparent);overflow:hidden}:host([data-sec="cons"]) .clist .crow .cb b{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,var(--secondary-text-color),color-mix(in srgb, var(--secondary-text-color) 40%, transparent));transition:width .35s ease}:host([data-sec="cons"]) .clist .crow.sel .cb b{background:linear-gradient(90deg,var(--pl-nav),color-mix(in srgb, var(--pl-nav) 45%, transparent))}@media (prefers-contrast: more){:host([data-sec="cons"]) .clist .crow.sel{background:color-mix(in srgb, var(--pl-nav) 16%, transparent);border-color:color-mix(in srgb, var(--pl-nav) 75%, transparent)}}:host([data-sec="cons"]) .cmore{margin:6px 10px 0;font-size:var(--pl-fs-xs);color:var(--secondary-text-color);letter-spacing:.01em}:host([data-sec="cons"]) .cmore[hidden]{display:none}:host([data-sec="cons"]) .cempty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;height:auto;min-height:150px;margin-top:8px;padding:18px 14px;border-radius:16px;border:1px dashed color-mix(in srgb, var(--pl-cons) 20%, transparent);background:color-mix(in srgb, var(--pl-cons) 3.5%, transparent);color:var(--secondary-text-color);font-size:var(--pl-fs-sm);text-align:center}:host([data-sec="cons"]) .cempty[hidden]{display:none}:host([data-sec="cons"]) .cempty .ceico{display:flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:13px;background:color-mix(in srgb, var(--pl-cons) 10%, transparent);color:var(--secondary-text-color)}:host([data-sec="cons"]) .cempty .ceico svg{width:21px;height:21px;display:block}:host([data-sec="cons"]) .cchart{margin-top:12px;padding:12px 0 0;border:0;border-top:1px solid color-mix(in srgb, var(--pl-nav) 20%, transparent);background:none;position:relative;display:flex;flex-direction:column;flex:1 1 auto;min-height:0;min-width:0}:host([data-sec="cons"]) .cchart .chdr{display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:8px 12px;margin-bottom:9px;min-width:0}:host([data-sec="cons"]) .cchart .cwho{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 auto}:host([data-sec="cons"]) .cchart .chdr .cl{flex:none;min-width:0;max-width:100%;margin:0;font-size:var(--pl-fs-xs);letter-spacing:.08em;text-transform:uppercase;font-weight:500;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}:host([data-sec="cons"]) .cchart .chdr .cv{font-size:max(20px,1.375rem);font-weight:600;line-height:1.1;letter-spacing:-.01em;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--primary-text-color)}:host([data-sec="cons"]) .cchart .crng{flex:0 0 auto;align-self:flex-end}:host([data-sec="cons"]) .cplot{position:relative;flex:1 1 auto;height:clamp(132px,8.25rem,200px);min-height:132px;border-radius:16px;background:linear-gradient(180deg,color-mix(in srgb, var(--pl-nav) 7%, transparent),color-mix(in srgb, var(--pl-nav) 1.5%, transparent));border:1px solid color-mix(in srgb, var(--pl-nav) 18%, transparent);overflow:hidden;min-width:0}:host([data-pl-big][data-sec="cons"]) .clist .crow{flex-wrap:nowrap;gap:11px}:host([data-pl-big][data-sec="cons"]) .clist .crow .crow-top{flex-wrap:wrap;gap:2px 10px}:host([data-pl-big][data-sec="cons"]) .clist .crow .l{white-space:normal;overflow:visible;text-overflow:clip;flex:1 1 60%}@media (forced-colors: active){:host([data-sec="cons"]) .clist .crow{border:1px solid CanvasText}:host([data-sec="cons"]) .clist .crow.sel{border:2px solid Highlight}:host([data-sec="cons"]) .clist .crow .cico{background:Canvas;color:CanvasText;border:1px solid CanvasText}:host([data-sec="cons"]) .cplot{border:1px solid CanvasText}:host([data-sec="cons"]) .cempty{border:1px dashed CanvasText}}@media (prefers-reduced-transparency: reduce){:host([data-sec="cons"]) .cplot{background:transparent}}#pseg button.on[data-p="pv"], #mp button.on[data-m="pv"]{color:var(--pl-pv-ink);background:color-mix(in srgb, var(--pl-pv-viv) 16%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-pv-viv) 50%, transparent)}#pseg button.on[data-p="nz"], #mp button.on[data-m="buy"]{color:var(--pl-grid-ink);background:color-mix(in srgb, var(--pl-grid) 15%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-grid) 46%, transparent)}#pseg button.on[data-p="ba"]{color:var(--pl-batt-ink);background:color-mix(in srgb, var(--pl-batt) 15%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-batt) 46%, transparent)}#mp button.on[data-m="load"]{color:var(--pl-load-ink);background:color-mix(in srgb, var(--pl-load) 16%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-load) 46%, transparent)}#mp button.on[data-m="sell"]{color:var(--pl-ok-ink);background:color-mix(in srgb, var(--pl-ok) 15%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-ok) 46%, transparent)}#tseg button.on[data-t="cost"]{color:var(--pl-money-ink);background:color-mix(in srgb, var(--pl-money) 15%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-money) 46%, transparent)}@media (prefers-reduced-transparency: reduce){:host(.ring) .hero::before{display:none!important}}@media (forced-colors: active){:host(.ring) .hero::before{display:none!important}:host(.ring) .hero{box-shadow:none!important}}:host(:not(.ring)) .pan.money{display:flex;flex-direction:column}:host(:not(.ring)) .pan.money .ksegbot{margin:0;padding-top:18px;margin-top:auto}:host(:not(.ring)) .yr{display:flex;flex-direction:column}:host(:not(.ring)) .yr .ysegwrap{margin:0;padding-top:10px;margin-top:auto}@container card (max-width:330px){.pan.ba .ctl{gap:2px 10px;margin-top:0;padding-top:0}.pan.ba .ctl .cl{margin-bottom:0}}@media (min-width:769px){:host(:not(.ring):not([data-pl-autoh])) .yr .ybrw{flex:1 1 auto;min-height:70px}:host(:not(.ring):not([data-pl-autoh])) .yr .ybars{height:auto}:host(:not(.ring)) .ptabwrap{display:flex;flex-direction:column}:host(:not(.ring)) .ptab{flex:1 1 auto;min-height:0;grid-template-rows:minmax(0,1fr)}:host(:not(.ring)) .ptab>.pan{min-height:0}}:host(.ring[data-pl-spiral="0"]) .hero::before{display:none!important}:host(.ring[data-pl-spiral="0"]) .hero{--ring-glow:transparent!important}.pl-seg{position:relative;isolation:isolate;touch-action:pan-y}.pl-seg button{z-index:1;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.pl-seg button.on, .pl-seg.pl-dragging, .pl-seg.pl-dragging button{touch-action:none}.pl-thumb{position:absolute;left:0;top:0;z-index:0;pointer-events:none;box-sizing:border-box;border-radius:999px;color:var(--pl-nav-ink);background:color-mix(in srgb,currentColor 15%,transparent);box-shadow:inset 0 0 0 1px currentColor;opacity:0;will-change:transform,width,height;transition:color .14s ease,background .14s ease,box-shadow .14s ease,opacity .16s ease}.pl-thumb.pl-thumb-ready{opacity:1}:host .seg.pl-thumb-on button.on, :host .seg.pl-thumb-on button.on:hover, :host #mp.pl-thumb-on button.on[data-m], :host #pseg.pl-thumb-on button.on[data-p], :host #kseg.pl-thumb-on button.on, :host #kseg.pl-thumb-on button.on:hover, :host #tseg.pl-thumb-on button.on[data-t], :host .crng.pl-thumb-on button.on{background:transparent!important;box-shadow:none!important}.pl-dragging{user-select:none;-webkit-user-select:none}@media (prefers-contrast: more){.pl-thumb{background:color-mix(in srgb,currentColor 26%,transparent);box-shadow:inset 0 0 0 1.5px currentColor}}@media (prefers-reduced-transparency: reduce){.pl-thumb{background:color-mix(in srgb,currentColor 18%,var(--ha-card-background,var(--card-background-color,#fff)))}}@media (prefers-reduced-motion: reduce){.pl-thumb{transition:none!important}}@media (forced-colors: active){.pl-thumb{display:none!important}:host .seg.pl-thumb-on button.on, :host .seg.pl-thumb-on button.on:hover, :host #mp.pl-thumb-on button.on[data-m], :host #pseg.pl-thumb-on button.on[data-p], :host #kseg.pl-thumb-on button.on, :host #kseg.pl-thumb-on button.on:hover, :host #tseg.pl-thumb-on button.on[data-t], :host .crng.pl-thumb-on button.on{background:Highlight!important;color:HighlightText!important;box-shadow:none!important}}
/* Keep energy and its monetary value on the same baseline. The label may
   wrap but neither value breaks between its number and unit. */
.kst:has(> .money-pair){min-height:44px}
.krow.money-pair{display:flex;align-items:baseline;gap:8px;min-width:0}
.krow.money-pair .l{flex:1 1 0;min-width:0;white-space:normal;overflow-wrap:anywhere;overflow:visible;text-overflow:clip}
.krow.money-pair .kue{flex:0 0 auto;min-width:20%;margin:0;text-align:left;white-space:nowrap;font-size:var(--pl-fs-sm)}
.krow.money-pair .kue:empty{display:none}
.krow.money-pair .v{flex:0 0 auto;text-align:right;white-space:nowrap;min-width:0}
@container card (max-width:320px){
 .krow.money-pair:has(.kue:not(:empty)){display:grid;grid-template-columns:minmax(0,1fr) max-content;gap:2px 8px;align-items:baseline}
 .krow.money-pair:has(.kue:not(:empty)) .l{grid-column:1/-1;grid-row:1}
 .krow.money-pair:has(.kue:not(:empty)) .kue{grid-column:1;grid-row:2;min-width:0}
 .krow.money-pair:has(.kue:not(:empty)) .v{grid-column:2;grid-row:2}
}

/* A compact, integrated history section in each of the four Details tabs. */
.detail-history{position:relative;box-sizing:border-box;min-width:0;margin:12px 0 12px;padding:9px 9px 5px;border:1px solid color-mix(in srgb,var(--secondary-text-color) 25%,transparent);border-radius:12px;background:transparent;box-shadow:none}
.detail-chart-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:0 1px 3px}
.detail-chart-label{font-size:var(--pl-fs-xs);letter-spacing:.04em;color:var(--secondary-text-color);font-weight:500}
.detail-chart-period{font-size:var(--pl-fs-xs);letter-spacing:.01em;color:var(--secondary-text-color);white-space:nowrap}







@media (forced-colors:none){
 .ptabwrap .ptab>.pan{padding-bottom:0!important}
 .ptabwrap .ptab>.pan .detail-history .chartbox,:host([data-pl-autoh]) .ptabwrap .ptab>.pan .detail-history .chartbox{position:relative!important;left:auto;right:auto;bottom:auto;height:clamp(146px,43cqw,208px)!important;width:100%;margin:0!important;padding:0!important;opacity:1!important;z-index:auto;mask-image:none;-webkit-mask-image:none;overflow:visible}
 .ptabwrap .ptab>.pan .detail-history .chtip{background:var(--pl-card-bg-solid);color:var(--primary-text-color);border:1px solid var(--pl-card-divider);box-shadow:0 5px 16px rgba(0,0,0,.2);border-radius:8px;max-width:calc(100% - 8px);min-width:100px;box-sizing:border-box}
 .detail-history .chtip .ctt{color:var(--secondary-text-color)}
 .detail-history .chtip .tr span{overflow:hidden;text-overflow:ellipsis;min-width:0}
 .detail-history .chartbox canvas:focus-visible{outline-offset:1px;border-radius:6px}
 .ptabwrap .ptab>.pan .detail-values>.allk:first-child{margin-top:0}
 .ptabwrap .ptab>.pan.all .allk .kst{min-height:44px}
 .ptabwrap .ptab>.pan:not(.all) .allk .kst{min-height:34px}
 .ptabwrap .ptab>.pan:not(.all) .allk+.allk{margin-top:8px;padding-top:7px}
}
@container card (max-width:320px){
 .detail-history{margin-top:9px;padding:8px 6px 4px}

 .detail-chart-period{font-size:11px}
}

.detail-values{min-width:0}
@media (forced-colors:none){
 @container card (min-width:321px) and (max-width:619px){
  .ptabwrap .ptab>.pan:not(.ba) .detail-history .chartbox,:host([data-pl-autoh]) .ptabwrap .ptab>.pan:not(.ba) .detail-history .chartbox{height:clamp(170px,52cqw,208px)!important}
 }
 @container card (min-width:620px){
  .ptabwrap .ptab>.pan{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);align-content:start;align-items:start;gap:8px 18px}
  .ptabwrap .ptab>.pan .ph,.ptabwrap .ptab>.pan .pvtop{grid-column:1/-1}
  .ptabwrap .ptab>.pan .detail-history{grid-column:1;margin:4px 0 0;padding:10px 10px 6px}
  .ptabwrap .ptab>.pan .detail-values{grid-column:2;padding:4px 0 0}
  .ptabwrap .ptab>.pan .detail-history .chartbox,:host([data-pl-autoh]) .ptabwrap .ptab>.pan .detail-history .chartbox{height:clamp(190px,33cqw,270px)!important}
 }
}

@media (forced-colors:none){
 .ptabwrap .ptab>.pan .ph{min-block-size:max(20px,1.3rem);block-size:max(20px,1.3rem);align-items:center;flex-wrap:nowrap;gap:7px;min-width:0}
 .ptabwrap .ptab>.pan .ph .pt,.ptabwrap .ptab>.pan .ph .pn{white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}
 .ptabwrap .ptab>.pan .ph .pn{text-align:right}
 .ptabwrap .ptab>.pan .pvtop{min-block-size:max(39px,2.45rem);block-size:max(39px,2.45rem);align-items:baseline;margin-top:4px;min-width:0}
 .ptabwrap .ptab>.pan .pvtop .big2{white-space:nowrap}
 .ptabwrap .ptab>.pan .pvtop .bsub{white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}
 @container card (min-width:321px) and (max-width:619px){
  .ptabwrap .ptab>.pan .detail-history .chartbox,:host([data-pl-autoh]) .ptabwrap .ptab>.pan .detail-history .chartbox,.ptabwrap .ptab>.pan:not(.ba) .detail-history .chartbox,:host([data-pl-autoh]) .ptabwrap .ptab>.pan:not(.ba) .detail-history .chartbox{height:clamp(155px,48cqw,195px)!important}
 }
}

/* Each battery setting is one mutually-exclusive segmented control. */
.pan.ba .ctl.battery-modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(158px,100%),1fr));gap:10px 12px;margin:9px 0 0;padding:9px 0 0;border-top:1px solid var(--pl-card-divider);align-items:start}
.pan.ba .ctl.battery-modes[hidden],.pan.ba .battery-modes .cg[hidden]{display:none!important}
.pan.ba .battery-modes .cg{min-width:0}
.pan.ba .battery-modes .cl{margin:0 0 6px;font-size:var(--pl-fs-xs);letter-spacing:.07em;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pan.ba .battery-modes .mp2{display:flex;flex-wrap:nowrap;box-sizing:border-box;gap:2px;min-width:0;width:100%;padding:2px;border-radius:10px;border:1px solid var(--pl-card-divider);background:color-mix(in srgb,var(--secondary-text-color) 7%,transparent)}
.pan.ba .battery-modes .mp2 button{flex:1 1 auto;min-width:0;min-height:40px;padding:0 4px;border:1px solid transparent;border-radius:7px;background:transparent;color:var(--secondary-text-color);font-size:max(11px,.75rem);letter-spacing:0;white-space:nowrap;line-height:1.15;transition:background .18s ease,color .18s ease,border-color .18s ease}
.pan.ba .battery-modes .mp2 button:hover:not(.on){color:var(--primary-text-color);background:color-mix(in srgb,var(--secondary-text-color) 9%,transparent)}
.pan.ba .battery-modes .mp2 button.on{background:color-mix(in srgb,var(--pl-batt) 16%,var(--pl-card-bg-solid));color:var(--pl-batt);font-weight:600;border-color:color-mix(in srgb,var(--pl-batt) 42%,transparent)}
.pan.ba .battery-modes .mp2 button:focus-visible{outline-offset:0}
.pan.ba .battery-modes .mp2 button[disabled]{opacity:.5;cursor:default}
.pan.ba .battery-modes .mp2[aria-busy="true"]{opacity:.75}
.pan.ba .battery-modes .mode-empty{display:flex;align-items:center;min-height:40px;padding:0 8px;color:var(--secondary-text-color);font-size:var(--pl-fs-xs)}
@media(prefers-reduced-motion:reduce){.pan.ba .battery-modes .mp2 button{transition:none}}
@media(forced-colors:active){.pan.ba .battery-modes .mp2 button.on{background:Highlight;color:HighlightText;border-color:Highlight}}

/* Avoid vertical movement on Money period changes and asynchronous history.
   Keep the same two-line comparison slot in all five periods. */
@media(forced-colors:none){
 .pan.money .kstats>.kst{display:grid;grid-template-rows:max(30px,1.88rem) max(30px,1.88rem);gap:0;min-height:0}
 .pan.money .kstats>.kst .krow{min-height:0;height:100%;line-height:1.18;align-items:baseline}
 .pan.money .kstats>.kst .krow .l{line-height:1.2;overflow-wrap:anywhere}
 .pan.money .kstats>.kst .money-pair .kue:empty{display:block;visibility:hidden}
 .pan.money .kstats>.kst .cmp{box-sizing:border-box;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-content:start;align-items:start;gap:0 8px;height:100%;min-height:0;margin:0;padding:1px 0 0;line-height:1.25}
 .pan.money .kstats>.kst .cmp>div{min-width:0;overflow:visible;white-space:normal;line-height:1.25}
 .pan.money .kstats>.kst .cmp b,.pan.money .kstats>.kst .cmp small{vertical-align:baseline;line-height:inherit}
 .pan.money .kstats>.kst .cmp .lb{display:inline;vertical-align:baseline;line-height:inherit;white-space:normal;overflow:visible;text-overflow:clip;overflow-wrap:anywhere}
 .pan.money .khead{box-sizing:border-box;block-size:max(30px,1.9rem);min-block-size:max(30px,1.9rem);margin-bottom:8px;align-items:flex-start}
 .pan.money .khead .klab{white-space:normal;min-width:0;overflow-wrap:anywhere;line-height:1.25}
 .pan.money .khead .kleg{flex:none}
 @container card (max-width:320px){
  .pan.money .kstats>.kst{grid-template-rows:max(43px,2.7rem) max(34px,2.15rem)}
  .pan.money .kstats>.kst .krow.money-pair{display:grid;grid-template-columns:minmax(0,1fr) max-content;grid-template-rows:auto auto;gap:2px 8px;align-items:baseline}
  .pan.money .kstats>.kst .krow.money-pair .l{grid-column:1/-1;grid-row:1}
  .pan.money .kstats>.kst .krow.money-pair .kue{grid-column:1;grid-row:2;min-width:0}
  .pan.money .kstats>.kst .krow.money-pair .v{grid-column:2;grid-row:2}
  .pan.money .khead{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:2fr 1fr;block-size:max(48px,3rem);min-block-size:max(48px,3rem);gap:0}
  .pan.money .khead .kleg{justify-self:end}
 }
}

.pan.ba .battery-modes .mode-seg{border-radius:999px;position:relative;isolation:isolate;touch-action:pan-y;container:mode-pill / inline-size}
.pan.ba .battery-modes .mode-seg button{--mode-color:var(--pl-batt);border-radius:999px;touch-action:pan-y;position:relative;z-index:1;font-size:var(--pl-fs-sm);padding:0 3px}
@container card (max-width:520px){.pan.ba .battery-modes .mode-seg button{font-size:var(--pl-fs-xs)}}
@container mode-pill (max-width:145px){.pan.ba .battery-modes .mode-seg button{font-size:max(11px,.75rem);padding:0 2px}}
.pan.ba .battery-modes #bkp button[data-v="off"]{--mode-color:var(--secondary-text-color)}
.pan.ba .battery-modes .mode-seg button.on{color:var(--mode-color);font-weight:600;background:color-mix(in srgb,var(--mode-color) 16%,var(--pl-card-bg-solid));border-color:color-mix(in srgb,var(--mode-color) 42%,transparent);touch-action:none}
.pan.ba .battery-modes .mode-seg:has(>.pl-thumb-ready) button.on{background:transparent!important;border-color:transparent!important;box-shadow:none!important}
.pan.ba .battery-modes .mode-seg.pl-dragging,.pan.ba .battery-modes .mode-seg.pl-dragging button{touch-action:none}
.pan.ba .battery-modes .mode-seg .pl-thumb{border-radius:999px;background:color-mix(in srgb,currentColor 16%,var(--pl-card-bg-solid));box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 55%,transparent)}
.pan.ba .battery-modes .mode-seg[aria-busy="true"]{opacity:1}
.pan.ba .battery-modes .mode-seg[aria-busy="true"] button.on{touch-action:pan-y}
.pan.ba .battery-modes .mode-seg button.mode-pending{color:var(--mode-color);border-color:color-mix(in srgb,var(--mode-color) 58%,transparent);animation:pl-mode-pulse 1.15s ease-in-out infinite}
@keyframes pl-mode-pulse{0%,100%{background:color-mix(in srgb,var(--mode-color) 7%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--mode-color) 15%,transparent)}50%{background:color-mix(in srgb,var(--mode-color) 25%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--mode-color) 65%,transparent)}}
.pan.ba .battery-modes .mode-seg button.mode-failed{border-color:var(--pl-bad);transition:border-color .2s ease}
@media(prefers-reduced-motion:reduce){.pan.ba .battery-modes .mode-seg button.mode-pending{animation:none;background:color-mix(in srgb,var(--mode-color) 12%,transparent)}}
@media(forced-colors:active){.pan.ba .battery-modes .mode-seg button.on,.pan.ba .battery-modes .mode-seg:has(>.pl-thumb-ready) button.on{background:Highlight!important;color:HighlightText!important;border-color:Highlight!important}.pan.ba .battery-modes .mode-seg button.mode-pending{border-color:Highlight}}

/* Reserve year comparison row, legend and year selector slots even when a
   metric has no comparable data. Missing measurements stay absent (not zero). */
:host([data-sec="year"]) .hdr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start;gap:8px}
:host([data-sec="year"]) .hdr .r{min-width:0;justify-content:flex-end;align-items:flex-start}
:host([data-sec="year"]) .ylab{display:block;min-width:0;text-align:right;line-height:1.25;min-block-size:2.5em;overflow-wrap:anywhere}:host([data-sec="year"]) .ylab .y-note{display:block;font-size:.85em;font-weight:500;line-height:1.15}
:host([data-sec="year"]) .ygrp .kst .cmp{min-block-size:calc(var(--pl-fs-xs)*1.5);line-height:1.5;margin:1px 0 0}
:host([data-sec="year"]) .ygrp .ycap{line-height:1.25;min-block-size:1.25em}
:host([data-sec="year"]) .yr .ylg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-auto-rows:minmax(1.4em,auto);gap:5px 8px;line-height:1.4;min-height:calc(2.8em + 5px)}
:host([data-sec="year"]) .yr .ylg .yunit{grid-column:1/-1;margin:0;text-align:right}
:host([data-sec="year"]) .yr .ylg>span{min-width:0;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
:host([data-sec="year"]) .yr .ysegwrap{min-height:44px}
:host([data-sec="year"]) .yr #cyp:not(:has(button)):not(:has(.sk)){visibility:hidden}
:host([data-sec="year"]) .ygrp .year-placeholder .sk{display:inline-block;vertical-align:middle;border-radius:4px;width:62px;height:12px}
:host([data-sec="year"]) .ygrp .year-placeholder .v .sk{height:20px}
@container card (min-width:470px){:host([data-sec="year"]) .yr .ylg{grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;min-height:1.4em}:host([data-sec="year"]) .yr .ylg .yunit{grid-column:auto}}
@container card (max-width:235px){:host([data-sec="year"]) .ygrp .kst .cmp{min-block-size:calc(var(--pl-fs-xs)*3)}}
`;
const plSegReduce = () => { try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } };
const plAttachSegs = (root, host) => {
 const list = [];
 const attach = seg => {
  if (seg._plSegCtl) { list.push(seg._plSegCtl); return seg._plSegCtl; }
  const ctl = {}; seg._plSegCtl = ctl; list.push(ctl);
  const modeSeg=seg.classList.contains('mode-seg');
  seg.classList.add('pl-seg');
  let thumb = null, cur = null, tgt = null, raf = 0, lastT = 0, ready = false, activeIdx = -1, drag = null, suppressClick = false, supT = 0;
  let vel = { x: 0, y: 0, w: 0, h: 0 };
  let mo = null, ro = null, hmo = null;
  const getBtns = () => Array.from(seg.children).filter(el => el.tagName === 'BUTTON');
  const activeBtn = () => getBtns().find(b => b.classList.contains('on')) || null;
  const apply = g => {
   if (!thumb) return;
   thumb.style.transform = 'translate3d(' + g.x.toFixed(2) + 'px,' + g.y.toFixed(2) + 'px,0)';
   thumb.style.width = Math.max(0, g.w).toFixed(2) + 'px';
   thumb.style.height = Math.max(0, g.h).toFixed(2) + 'px';
  };
  const ensureThumb = () => {
   let t = Array.from(seg.children).find(el => el.classList.contains('pl-thumb')) || null;
   if (!t) {
    t = document.createElement('span'); t.className = 'pl-thumb'; t.setAttribute('aria-hidden', 'true');
    seg.insertBefore(t, seg.firstChild);
   }
   if (thumb !== t) {
    thumb = t;
    if (cur) apply(cur);
    if (ready) thumb.classList.add('pl-thumb-ready');
   }
   return thumb;
  };
  const geomOf = b => {
   if (!b || !b.isConnected) return null;
   const w = b.offsetWidth, h = b.offsetHeight;
   if (!w || !h) return null;
   return { x: b.offsetLeft, y: b.offsetTop, w: w, h: h };
  };
  const sameG = (a, b) => !!a && !!b && Math.abs(a.x - b.x) < 0.25 && Math.abs(a.y - b.y) < 0.25 && Math.abs(a.w - b.w) < 0.25 && Math.abs(a.h - b.h) < 0.25;
  const stopSpring = () => { if (raf) cancelAnimationFrame(raf); raf = 0; lastT = 0; };
  const snap = g => {
   if (!g) return;
   stopSpring(); cur = { x: g.x, y: g.y, w: g.w, h: g.h }; tgt = { x: g.x, y: g.y, w: g.w, h: g.h };
   ensureThumb(); apply(cur);
   if (thumb) thumb.classList.add('pl-thumb-ready');
   ready = true;
  };
  const step = ts => {
   if (!cur || !tgt) { raf = 0; return; }
   const dt = Math.min(0.032, lastT ? (ts - lastT) / 1000 : 0.016); lastT = ts;
   const k = 520, c = 32; let settled = true;
   ['x', 'y', 'w', 'h'].forEach(p => {
    const a = k * (tgt[p] - cur[p]) - c * vel[p];
    vel[p] += a * dt; cur[p] += vel[p] * dt;
    if (Math.abs(tgt[p] - cur[p]) > 0.18 || Math.abs(vel[p]) > 1.5) settled = false;
    else { cur[p] = tgt[p]; vel[p] = 0; }
   });
   apply(cur);
   if (settled) { raf = 0; lastT = 0; } else raf = requestAnimationFrame(step);
  };
  const springTo = g => {
   if (!g) return;
   ensureThumb();
   if (plSegReduce() || !cur) { snap(g); return; }
   if (raf && sameG(tgt, g)) return;
   if (!raf && sameG(cur, g)) { tgt = { x: g.x, y: g.y, w: g.w, h: g.h }; return; }
   tgt = { x: g.x, y: g.y, w: g.w, h: g.h };
   vel = { x: 0, y: 0, w: 0, h: 0 }; lastT = 0;
   if (!raf) raf = requestAnimationFrame(step);
  };
  const readColor = b => {
   if (!b) return '';
   const prev = b.style.transition;
   b.style.transition = 'none';
   let col = '';
   try { col = getComputedStyle(b).color || ''; } catch (e) {}
   b.style.transition = prev;
   return col;
  };
  const refreshColor = b => {
   ensureThumb(); if (!thumb) return;
   const act = b || activeBtn(); if (!act) return;
   if(modeSeg){const col=getComputedStyle(act).getPropertyValue('--mode-color').trim();if(col)thumb.style.color=col;return;}
   const had = act.classList.contains('on');
   if (!had) act.classList.add('on');
   const col = readColor(act);
   if (!had) act.classList.remove('on');
   if (col) thumb.style.color = col;
  };
  const sync = (animate, opts) => {
   const btns = getBtns(); const act = btns.find(b => b.classList.contains('on')) || null;
   if (!act) { activeIdx = -1; if (thumb) thumb.classList.remove('pl-thumb-ready'); ready = false; return; }
   const g = geomOf(act); if (!g) return;
   ensureThumb(); activeIdx = btns.indexOf(act); refreshColor(act);
   if (!thumb) return;
   if (!ready || !cur || (opts && opts.snap)) snap(g);
   else if (animate) { if (plSegReduce()) snap(g); else springTo(g); }
   else if (!raf && !sameG(cur, g)) snap(g);
   thumb.classList.add('pl-thumb-ready'); ready = true;
  };
  const mapLogical = (px, btns) => {
   const centers = btns.map(b => b.offsetLeft + b.offsetWidth / 2);
   const n = centers.length; if (!n) return 0;
   if (n === 1 || px <= centers[0]) return 0;
   if (px >= centers[n - 1]) return n - 1;
   let i = 0; while (i < n - 2 && px > centers[i + 1]) i++;
   const den = centers[i + 1] - centers[i];
   return i + (den > 0 ? Math.max(0, Math.min(1, (px - centers[i]) / den)) : 0);
  };
  const updateDrag = ev => {
   if (!drag || !drag.active) return;
   const btns = drag.btns; if (!btns || !btns.length) return;
   const centers = btns.map(b => b.offsetLeft + b.offsetWidth / 2);
   const s = Math.max(0, Math.min(btns.length - 1, drag.startIdx));
   const logical = centers[s] + (ev.clientX - drag.x0);
   const f = mapLogical(logical, btns);
   const lo = Math.max(0, Math.min(btns.length - 1, Math.floor(f)));
   const hi = Math.min(btns.length - 1, lo + 1);
   const t = Math.max(0, Math.min(1, f - lo));
   const ga = geomOf(btns[lo]) || geomOf(drag.btn), gb = geomOf(btns[hi]) || ga;
   if (!ga || !gb) return;
   cur = { x: ga.x + (gb.x - ga.x) * t, y: ga.y + (gb.y - ga.y) * t, w: ga.w + (gb.w - ga.w) * t, h: ga.h + (gb.h - ga.h) * t };
   tgt = { x: cur.x, y: cur.y, w: cur.w, h: cur.h };
   apply(cur);
   const ti = Math.max(0, Math.min(btns.length - 1, Math.round(f)));
   if (ti !== drag.idx) { drag.idx = ti; if (btns[ti]) refreshColor(btns[ti]); }
  };
  const onDown = ev => {
   if (suppressClick) { suppressClick = false; clearTimeout(supT); }
   if (ev.pointerType === 'mouse' || ev.isPrimary === false) return;
   if (drag) return;
   const btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
   if (!btn || btn.parentElement !== seg || !btn.classList.contains('on') || btn.disabled || (modeSeg&&seg.getAttribute('aria-busy')==='true')) return;
   const btns = getBtns(); const idx = btns.indexOf(btn); if (idx < 0) return;
   drag = { pointerId: ev.pointerId, x0: ev.clientX, y0: ev.clientY, btn: btn, startIdx: idx, idx: idx, btns: btns, active: false };
  };
  const onMove = ev => {
   if (!drag || ev.pointerId !== drag.pointerId) return;
   const dx = ev.clientX - drag.x0, dy = ev.clientY - drag.y0, adx = Math.abs(dx), ady = Math.abs(dy);
   if (!drag.active) {
    if (ady > 8 && ady >= adx) { drag = null; return; }
    if (adx < 6 || adx <= ady) return;
    drag.active = true;
    seg.classList.add('pl-dragging');
    stopSpring();
    drag.btns = getBtns(); drag.startIdx = drag.btns.indexOf(drag.btn); drag.idx = drag.startIdx;
    if (drag.startIdx < 0) { drag = null; seg.classList.remove('pl-dragging'); return; }
    ensureThumb(); if (thumb) thumb.classList.add('pl-thumb-ready');
    refreshColor(drag.btn);
   }
   if (ev.cancelable) ev.preventDefault();
   updateDrag(ev);
  };
  const onUp = ev => {
   if (!drag || ev.pointerId !== drag.pointerId) return;
   const d = drag;
   if (!d.active) { drag = null; return; }
   drag = null;
   if (ev.cancelable) ev.preventDefault();
   seg.classList.remove('pl-dragging');
   const changed = d.idx !== d.startIdx;
   if (changed) {
    const target = d.btns[d.idx];
    if (target && target.isConnected) target.click();
    activeIdx = d.idx;
    sync(true);
   } else {
    activeIdx = d.startIdx;
    sync(true);
   }
   suppressClick = true;
   clearTimeout(supT); supT = setTimeout(() => { suppressClick = false; }, 400);
  };
  const onCancel = ev => {
   if (!drag || ev.pointerId !== drag.pointerId) return;
   const d = drag; drag = null;
   seg.classList.remove('pl-dragging');
   if (!d.active) return;
   activeIdx = d.startIdx;
   sync(true);
  };
  const onClickCap = ev => {
   if (!suppressClick) return;
   suppressClick = false; clearTimeout(supT);
   ev.preventDefault(); ev.stopPropagation();
   if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
  };
  const onKey = ev => {
   if(modeSeg)return;
   const k = ev.key;
   if (k !== 'ArrowLeft' && k !== 'ArrowRight' && k !== 'ArrowUp' && k !== 'ArrowDown' && k !== 'Home' && k !== 'End') return;
   const btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
   if (!btn || btn.parentElement !== seg) return;
   if (drag && drag.active) return;
   const btns = getBtns(); const n = btns.length; const curI = btns.indexOf(btn);
   if (n < 2 || curI < 0) return;
   let ni = curI;
   if (k === 'ArrowLeft' || k === 'ArrowUp') ni = (curI - 1 + n) % n;
   else if (k === 'ArrowRight' || k === 'ArrowDown') ni = (curI + 1) % n;
   else if (k === 'Home') ni = 0;
   else if (k === 'End') ni = n - 1;
   ev.preventDefault(); ev.stopPropagation();
   if (ni === curI) return;
   const target = btns[ni]; const idx = ni;
   try { target.focus({ preventScroll: true }); } catch (e) { try { target.focus(); } catch (e2) {} }
   target.click();
   requestAnimationFrame(() => {
    const now = getBtns(); const curB = now[idx];
    if (!curB) return;
    let ae = null; try { ae = curB.getRootNode().activeElement; } catch (e) {}
    if (ae !== curB) { try { curB.focus({ preventScroll: true }); } catch (e2) {} }
   });
  };
  const refresh = () => { try { refreshColor(); } catch (e) {} };
  const handleMuts = muts => {
   if (drag && drag.active) {
    if (muts.some(m => m.type === 'childList')) {
     drag = null; seg.classList.remove('pl-dragging');
     ensureThumb();
     if (thumb) { thumb.classList.remove('pl-thumb-ready'); ready = false; }
     activeIdx = -1; sync(false, { snap: true });
    }
    return;
   }
   let child = false, rel = false;
   for (const m of muts) {
    if (m.type === 'childList') { child = true; rel = true; }
    else if (m.type === 'attributes' && m.target !== seg && m.target !== thumb) rel = true;
   }
   if (!rel && seg.querySelector('.pl-thumb')) return;
   ensureThumb();
   const btns = getBtns(); const act = btns.find(b => b.classList.contains('on')) || null;
   if (!act) { activeIdx = -1; if (thumb) thumb.classList.remove('pl-thumb-ready'); ready = false; return; }
   const idx = btns.indexOf(act);
   if (child) {
    if (raf) { activeIdx = idx; refreshColor(act); return; }
    if (idx !== activeIdx || !ready) sync(true);
    else sync(false);
   } else if (idx !== activeIdx || !ready) sync(true);
  };
  const destroy = () => {
   stopSpring(); clearTimeout(supT);
   try { if (mo) mo.disconnect(); } catch (e) {}
   try { if (ro) ro.disconnect(); } catch (e) {}
   try { if (hmo) hmo.disconnect(); } catch (e) {}
   seg.removeEventListener('pointerdown', onDown);
   try { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onCancel); } catch (e) {}
   seg.removeEventListener('keydown', onKey);
   seg.removeEventListener('click', onClickCap, true);
   try { delete seg._plSegCtl; } catch (e) { seg._plSegCtl = null; }
  };
  ctl.refresh = refresh; ctl.destroy = destroy;
  seg.addEventListener('pointerdown', onDown);
  try { window.addEventListener('pointermove', onMove, { passive: false }); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onCancel); } catch (e) {}
  seg.addEventListener('keydown', onKey);
  seg.addEventListener('click', onClickCap, true);
  ensureThumb();
  sync(false, { snap: true });
  seg.classList.add('pl-thumb-on');
  try { mo = new MutationObserver(handleMuts); mo.observe(seg, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); } catch (e) {}
  try { ro = new ResizeObserver(() => { if (drag && drag.active) return; if (seg.getBoundingClientRect().width) sync(false); }); ro.observe(seg); } catch (e) {}
  if (host) { try { hmo = new MutationObserver(() => { refreshColor(); }); hmo.observe(host, { attributes: true, attributeFilter: ['data-pl-theme'] }); } catch (e) {} }
  return ctl;
 };
 root.querySelectorAll('.seg, .crng, .mode-seg').forEach(el => { try { attach(el); } catch (e) {} });
 return { list: list, refresh: () => { list.forEach(c => { try { c.refresh(); } catch (e) {} }); }, destroy: () => { list.forEach(c => { try { c.destroy(); } catch (e) {} }); } };
};
class PowerLoopCard extends HTMLElement {
setConfig(c) {
this._modeCancelAll();
c = c || {};
LANG = resolveLang(c, this._h);
this.__lang = LANG;
this._sec = c.section || this._defaultSection || this._sec || 'ring';
this._tSeq = (this._tSeq || 0) + 1; this._ySeq = (this._ySeq || 0) + 1; this._yearBusy = false; this._Y = null; this._d = null; this._dmd = null; this._dmm = null; this._tP = null; this._tT = 0; this._tK = ''; this._dk = null; this._tDk = null; this._ch = {}; this._sg_alg = this._sg_bkp = null; clearTimeout(this._tTimer); clearTimeout(this._yt); this._tTimer = 0;
this._c = c; this._mode = 'live'; this._ym = 'pv'; this._built = false; this._badBuilt = false; this._pmax = 0; this._mp = 0; this._yerr = false; this._yl = 0; this._ids = null; this._sg = null; this._tr = { from: [0, 0, 0], t0: null };
const sec = this._sec;
const hasGrid = !!(c.grid || c.grid_import || c.grid_export);
const hasPv = !!c.pv || (Array.isArray(c.pv_strings) && c.pv_strings.length > 0);
const yearIds = c.year && [c.year.pv, c.year.buy, c.year.sell, c.year.charge, c.year.discharge].flat().filter(id => typeof id === 'string' && id.trim());
this._invalid = !(sec === 'year' ? yearIds && yearIds.length : sec === 'tech' || sec === 'cons' || (sec !== 'none' && (!!c.load || (hasPv && hasGrid))));
if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
this._autoMini();
if (this._invalid) this._renderInvalid();
else if (this._h) this.hass = this._h;
}
set hass(h) {
this._h = h;
LANG = resolveLang(this._c, h);
this.__lang = LANG;
if (!this._c) return;
if (!this._thW) { this._initThemeWatch(); this._autoTheme(true); }
this._autoTheme();
if (!this._seen) this._watchSeen();
this._autoMini();
if (this._invalid) { if (!this._badBuilt) this._renderInvalid(); return; }
this._dayRollover();
if (!this._built) this._build();
if (!this._ids) this._ids = [...new Set(JSON.stringify(this._c).match(/[a-z_]+\.[a-z0-9_]+/g) || [])];
const sg = JSON.stringify(this._ids.map(i => { const s = h.states[i]; return s ? [s.state, s.attributes && s.attributes.unit_of_measurement, s.attributes && s.attributes.options, s.attributes && s.attributes.friendly_name] : null; }));
if (sg !== this._sg) { this._sg = sg; const s0 = this._sec || 'ring'; if (s0 === 'tech') this._tui(); else if (s0 === 'cons') { this._cui(); this._consDraw(); } else if (s0 !== 'year') { this._read(); this._ui(); } if (this._rm && this._g) { try { this._draw(0); } catch (e) {} } }
if (!this._run && (this._sec || 'ring') === 'ring') this._start();
if ((this._sec || 'ring') === 'ring' && this._mode === 'day' && (!this._d24 || Date.now() - this._d24.at > 240000)) this._cmpDay();
if (this._c.year && this._seen && !document.hidden && (!this._yl || Date.now() - this._yl > 900000)) { const sec = this._sec || 'ring'; if (sec === 'year' || sec === 'tech' || sec === 'money') this._year(false); else if(sec==='details') this._year(true); }
if ((this._sec || 'ring') === 'details' && this._seen) this._h24();
}
_loc() { const l = this._c && this._c.locale; if (l) { try { new Intl.NumberFormat(l); return l; } catch (_) {} } return (this.__lang || LANG) === 'en' ? 'en-GB' : 'de-DE'; }

_lumColor(v) {
 if (!v) return null;
 v = String(v).trim();
 if (!v || v === 'none' || v === 'transparent') return null;
 let m = /^#([0-9a-f]{3,8})$/i.exec(v);
 if (m) { let h = m[1]; if (h.length === 3 || h.length === 4) h = h.split('').map(c => c + c).join(''); if (h.length < 6) return null; return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
 m = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i.exec(v);
 if (m) return [+m[1], +m[2], +m[3]];
 return null;
}
_relLum(c) { const f = x => { x /= 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }
_autoTheme(force) {
 const now = Date.now();
 if (!force && this._thT && now - this._thT < 1500) return;
 this._thT = now;
 let cs; try { cs = getComputedStyle(this); } catch (e) { return; }
 let rs; try { rs = getComputedStyle(document.body || document.documentElement); } catch (e) { rs = cs; }
 const bg = this._lumColor(cs.getPropertyValue('--ha-card-background')) || this._lumColor(cs.getPropertyValue('--card-background-color')) || this._lumColor(rs.getPropertyValue('--card-background-color')) || [35, 36, 43];
 const tx = this._lumColor(rs.getPropertyValue('--primary-text-color')) || this._lumColor(cs.getPropertyValue('--primary-text-color')) || [255, 255, 255];
 if (this._fitMq) this._fitApply();
 this._applyTheme(this._relLum(bg) > this._relLum(tx) ? 'light' : 'dark', force);
}
_applyTheme(t, force) {
 const prev = this._plTheme, wasBg = !this._plBgOff;
 const bgOff = !(this._c && this._c.bg_spiral);
 if (prev === t && wasBg === !bgOff && this._tk && !force) return;
 this._plTheme = t; this._plBgOff = bgOff;
 if (this.dataset) { this.dataset.plTheme = t; if (bgOff) this.dataset.plSpiral = '0'; else delete this.dataset.plSpiral; }
 let cs; try { cs = getComputedStyle(this); } catch (e) { return; }
 const toHex = c => '#' + c.map(x => ('0' + Math.max(0, Math.min(255, Math.round(x))).toString(16)).slice(-2)).join('');
 const opt = n => this._lumColor(cs.getPropertyValue(n));
 const primary = opt('--primary-color') || opt('--accent-color') || [128, 128, 128];
 const accent = opt('--accent-color') || primary;
 const success = opt('--success-color') || accent;
 const warning = opt('--warning-color') || accent;
 const error = opt('--error-color') || accent;
 const infoRaw = opt('--info-color');
 const info = infoRaw || success;
 const textP = opt('--primary-text-color') || [255, 255, 255];
 const textS = opt('--secondary-text-color') || textP;
 const disabled = opt('--disabled-text-color') || textS;
 const bg = opt('--card-background-color') || opt('--primary-background-color') || [32, 32, 36];
 const mix = (a, b, k) => [Math.round(a[0] + (b[0] - a[0]) * k), Math.round(a[1] + (b[1] - a[1]) * k), Math.round(a[2] + (b[2] - a[2]) * k)];
 const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
 const used = [];
 const pick = seed => {
  const s = seed || primary;
  if (!used.some(u => dist(s, u) < 42)) { used.push(s); return s; }
  const targets = [textP, textS, info, warning, error, bg, accent];
  for (const k of [0.45, 0.7, 0.28, 0.85, 0.58]) {
   for (const tg of targets) {
    const c = mix(s, tg, k);
    if (!used.some(u => dist(c, u) < 42)) { used.push(c); return c; }
   }
  }
  const c = mix(s, textP, 0.95); used.push(c); return c;
 };
 const sat = c => { const mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]); return mx <= 0 ? 0 : (mx - mn) / mx; };
 const hsl2rgb = (h, s, l) => {
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; } else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
 };
 const vivid = Math.max(0, Math.min(1, (((sat(primary) + sat(accent) + sat(info)) / 3) - 0.1) / 0.8));
 const bgLum = this._relLum(bg);
 const isLight = t === 'light' || bgLum > 0.5;
 const sem = (hue, sMin, sMax, ld, ll) => {
  const s = sMin + (sMax - sMin) * vivid;
  let l = isLight ? ll : ld;
  const step = isLight ? -0.02 : 0.02;
  let col = [128, 128, 128];
  for (let i = 0; i < 22; i++) {
   const c = hsl2rgb(hue, s, Math.max(0.15, Math.min(0.85, l)));
   col = mix(c, bg, 0.06);
   const cl = this._relLum(col);
   const cr = (Math.max(cl, bgLum) + 0.05) / (Math.min(cl, bgLum) + 0.05);
   if (cr >= 4.5) break;
   l += step;
  }
  return col;
 };
 const hueOf = c => { if (!c) return null; const r = c[0] / 255, g = c[1] / 255, b = c[2] / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (d < 0.02) return null; const h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? ((b - r) / d + 2) : ((r - g) / d + 4); return ((h * 60) % 360 + 360) % 360; };
 const anchorHue = (seed, lo, hi, fb) => { const h = hueOf(seed); return h !== null && h >= lo && h <= hi ? h : fb; };
 const hPv = anchorHue(opt('--warning-color'), 18, 36, 30);
 const hGrid = anchorHue(infoRaw || primary, 190, 235, 208);
 const hBatt = anchorHue(opt('--success-color'), 115, 165, 143);
 const pv = sem(hPv, 0.56, 0.78, 0.64, 0.42);
 const grid = sem(hGrid, 0.46, 0.66, 0.64, 0.42);
 const batt = sem(hBatt, 0.38, 0.56, 0.60, 0.39);
 used.push(pv, grid, batt);
 const load = pick(accent);
 const money = pick(accent);
 const ok = success;
 const bad = error;
 const cons = disabled;
 const strCol = (hue, s0) => {
  let l = isLight ? 0.5 : 0.65;
  const step = isLight ? -0.02 : 0.02;
  let col = [128, 128, 128];
  for (let i = 0; i < 22; i++) {
   const c = hsl2rgb(hue, s0, Math.max(0.16, Math.min(0.84, l)));
   col = mix(c, bg, 0.06);
   const cl = this._relLum(col);
   const cr = (Math.max(cl, bgLum) + 0.05) / (Math.min(cl, bgLum) + 0.05);
   if (cr >= 4.5) break;
   l += step;
  }
  return col;
 };
 const s1 = strCol(hPv + 26, 0.66);
 const s2 = strCol(hPv, 0.80);
 const s3 = strCol(hPv - 40, 0.62);
 const nav = primary;
 const setVar = (n, c) => { try { this.style.setProperty('--pl-' + n, toHex(c)); } catch (e) {} };
 setVar('pv', pv); setVar('pv-line', pv); setVar('pv-viv', pv); setVar('pv-ink', pv);
 setVar('nav', nav); setVar('nav-ink', nav);
 setVar('grid', grid); setVar('grid-ink', grid);
 setVar('batt', batt); setVar('batt-ink', batt);
 setVar('load', load); setVar('load-ink', load);
 setVar('cons', cons);
 setVar('money', money); setVar('money-ink', money);
 setVar('ok', ok); setVar('ok-ink', ok); setVar('bad', bad);
 setVar('focus', accent); setVar('bar', primary);
 setVar('s1', s1); setVar('s2', s2); setVar('s3', s3);
 const r = { pv, pvLine: pv, pvViv: pv, pvInk: pv, nav, navInk: nav, grid, gridInk: grid, batt, battInk: batt, load, loadInk: load, cons, money, ok, bad, s1, s2, s3 };
 const nh = {}; Object.keys(r).forEach(k => { nh[k] = toHex(r[k]); });
 const chg = !this._hex || Object.keys(nh).some(k => nh[k] !== this._hex[k]);
 this._tk = r; this._hex = nh;
 SRC[0].c = r.pvViv; SRC[1].c = r.batt; SRC[2].c = r.grid;
 MET[0].c = this._hex.pvLine; MET[1].c = this._hex.load; MET[2].c = this._hex.grid; MET[3].c = this._hex.ok;
 this._dc = null; this._rcKey = null;
 if (!this._srcInit) this._srcInit = true;
 if (this._built && (prev !== t || (force && chg))) this._redraw();
 try { if (this._plSegs) this._plSegs.refresh(); } catch (e) {}
}

_redraw() {
 const sec = this._sec || 'ring';
 try {
  if (this._g && this._cv) this._draw(0);
  if (sec === 'details') { this._drawChart(); this._drawStrings(); this._drawGrid(); this._drawBatt(); }
  if (sec === 'money') { this._kdraw(); if (this._km === 'live') this._kLive(true); }
  if (sec === 'cons') this._consDraw();
  if (sec === 'year' && this._Y) this._yui();
  if (sec === 'tech') this._tui();
 } catch (e) {}
}
_initThemeWatch() {
 if (this._thW) return;
 this._thW = true;
 try {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  this._thMq = mq;
  this._thMc = () => { this._thT = 0; this._autoTheme(true); };
  if (mq.addEventListener) mq.addEventListener('change', this._thMc); else if (mq.addListener) mq.addListener(this._thMc);
  this._thMo = new MutationObserver(() => { this._thT = 0; this._autoTheme(true); });
  this._thMo.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class', 'data-theme'] });
  if (document.body) this._thMo.observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] });
 } catch (e) {}
}
_ariaSync() {
 if (this._ariaB) return;
 this._ariaB = true;
 Promise.resolve().then(() => { this._ariaB = false; this._syncAria(); });
}
_syncAria() {
 const R = this.shadowRoot; if (!R) return;
 const L = { mseg: T('Zeitraum'), pseg: T('Bereich'), kseg: T('Zeitraum Kostenbilanz'), tseg: T('Anlagenansicht'), mp: T('Kennzahl'), cyp: T('Vergleichsjahr'), crng: T('Zeitraum Verbrauch'), alg: T('Lademodus'), bkp: T('Backup-Modus') };
 R.querySelectorAll('button').forEach(b => { if (b.getAttribute('type') !== 'button') b.setAttribute('type', 'button'); });
 R.querySelectorAll('.seg, .mp2, .crng').forEach(g => {
  if (!g.getAttribute('role')) g.setAttribute('role', 'group');
  if (!g.getAttribute('aria-label') && L[g.id]) g.setAttribute('aria-label', L[g.id]);
  [...g.children].forEach(b => { if (b.tagName === 'BUTTON') { const on = b.classList.contains('on'); if (b.getAttribute('aria-pressed') !== String(on)) b.setAttribute('aria-pressed', on ? 'true' : 'false'); } });
 });
 R.querySelectorAll('.clist .crow').forEach(r => {
  if (r.getAttribute('role') !== 'button') { r.setAttribute('role', 'button'); r.setAttribute('tabindex', '0'); }
  const on = r.classList.contains('sel');
  if (r.getAttribute('aria-pressed') !== String(on)) r.setAttribute('aria-pressed', on ? 'true' : 'false');
  if (!r.getAttribute('aria-label')) r.setAttribute('aria-label', ((r.querySelector('.l') || {}).textContent || '') + ' ' + ((r.querySelector('.v') || {}).textContent || '') + ' – ' + T('Verlauf anzeigen'));
 });
}
_obsAria() {
 const R = this.shadowRoot; if (!R || this._ariaObs) return;
 try {
  this._ariaObs = new MutationObserver(() => this._ariaSync());
  this._ariaObs.observe(R, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'aria-pressed'] });
 } catch (e) {}
 this._syncAria();
}
_reducedSetup() {
 if (this._rmq) return;
 try {
  this._rmq = window.matchMedia('(prefers-reduced-motion: reduce)');
  this._rm = !!this._rmq.matches;
  this._rmc = () => { this._rm = !!this._rmq.matches; this._lt = undefined; if ((this._sec || 'ring') === 'ring') { if (this._rm) this._visDraw(); else this._start(); } };
  if (this._rmq.addEventListener) this._rmq.addEventListener('change', this._rmc); else if (this._rmq.addListener) this._rmq.addListener(this._rmc);
  this._vc = () => { if (document.hidden) { cancelAnimationFrame(this._raf); this._raf = 0; } else { this._dayRollover(); this._today(); if (this._run && !this._rm) this._start(); } };
  document.addEventListener('visibilitychange', this._vc);
 } catch (e) {}
}
_visDraw() { if (this._g && this._cv) { try { this._draw(0); } catch (e) {} } }
_fitMobile() {
 const mq = window.matchMedia('(max-width: 768px)');
 if (!this._fitMq) {
  this._fitMq = mq;
  this._fitFn = () => this._fitApply();
  if (mq.addEventListener) mq.addEventListener('change', this._fitFn); else if (mq.addListener) mq.addListener(this._fitFn);
 }
 this._fitApply();
}
_fitApply() {
 try {
  let rfs = 16; try { rfs = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16; } catch (e) {}
  const big = rfs > 17.5, on = (this._fitMq ? this._fitMq.matches : false) || big;
  if (this.dataset) { if (big) this.dataset.plBig = '1'; else delete this.dataset.plBig; }
  const hc = this.closest && this.closest('hui-card');
  const cardEl = hc && hc.parentElement, wrap = cardEl && cardEl.parentElement, cont = wrap && wrap.parentElement;
  if (!cardEl || !cont) { if (this.dataset) { if (on) this.dataset.plAutoh = '1'; else delete this.dataset.plAutoh; } return; }
  if (this._fitCards && (this._fitCards.cardEl !== cardEl || this._fitCards.cont !== cont)) this._fitRestore();
  if (!this._fitCards) this._fitCards = { cardEl, cont, cardH: cardEl.style.height, cardRow: cardEl.style.gridRow, cardMin: cardEl.style.minHeight, contRows: cont.style.gridTemplateRows };
  const F = this._fitCards;
  if (on) {
   if (F.cardEl.style.height !== 'auto') F.cardEl.style.height = 'auto';
   if (F.cardEl.style.gridRow !== 'auto') F.cardEl.style.gridRow = 'auto';
   if (F.cardEl.style.minHeight !== '0px') F.cardEl.style.minHeight = '0';
   if (F.cont.style.gridTemplateRows !== 'none') F.cont.style.gridTemplateRows = 'none';
  } else if (F.cardEl.style.height === 'auto') {
   F.cardEl.style.height = F.cardH || ''; F.cardEl.style.gridRow = F.cardRow || ''; F.cardEl.style.minHeight = F.cardMin || ''; F.cont.style.gridTemplateRows = F.contRows || '';
  }
  if (this.dataset) { if (on) this.dataset.plAutoh = '1'; else delete this.dataset.plAutoh; }
 } catch (e) {}
}
_fitRestore() {
 const F = this._fitCards; if (!F) return;
 try {
  if (F.cardEl && F.cardEl.style) { F.cardEl.style.height = F.cardH || ''; F.cardEl.style.gridRow = F.cardRow || ''; F.cardEl.style.minHeight = F.cardMin || ''; }
  if (F.cont && F.cont.style) F.cont.style.gridTemplateRows = F.contRows || '';
 } catch (e) {}
 this._fitCards = null;
}
_renderInvalid() {
this._badBuilt = true;
const sec = this._sec || 'ring';
const nm = T(({ ring: 'Übersicht', details: 'Details', money: 'Kosten', year: 'Jahresvergleich', tech: 'Anlage', cons: 'Verbraucher' }[sec] || sec));
const en = LANG === 'en';
this.shadowRoot.innerHTML = '<style>' + CSS + '</style><ha-card><div class="cnt"><div class="hdr"><div class="ttl"><i class="ic">' + ICON.pv + '</i>'
 + '<span>PowerLoop</span><b>' + nm + '</b></div></div>'
 + '<div style="padding:18px;display:flex;flex-direction:column;gap:6px">'
 + '<div style="font-size:13px;font-weight:600">' + (en ? 'No entities assigned yet' : 'Noch keine Entitäten zugewiesen') + '</div>'
 + '<div style="font-size:12px;line-height:1.55;color:var(--secondary-text-color)">' + (en ? 'Open the card editor and select at least <b>PV generation</b> and <b>house consumption</b>. Everything else is optional.' : 'Öffne den Karten-Editor und wähle mindestens <b>PV-Erzeugung</b> und <b>Hausverbrauch</b>. Alle weiteren Werte sind optional.') + '</div>'
 + '</div></div></ha-card>';
}
static getStubConfig(hass) {
return {};
}
static getConfigElement() { return document.createElement('powerloop-extra-card-editor'); }
getConfigElement() { return document.createElement('powerloop-extra-card-editor'); }
getCardSize() { const s = this._sec || 'ring'; return s === 'details' ? 12 : 10; }
connectedCallback() { this._reducedSetup(); this._initThemeWatch(); this._autoTheme(true); this._obsAria(); this._fitMobile(); if (this._invalid) return; if ((this._sec || 'ring') === 'ring') this._start(); if (this._built) { installTr(this); this._obsAria(); this._reObserve(); this._plSegAttach(); } this._watchSeen(); }
disconnectedCallback() { this._modeCancelAll(); this._consCancelReveal(); try { if (this._yTipDoc) { document.removeEventListener('pointerdown', this._yTipDoc, true); this._yTipDoc = null; } } catch (e) {} try { if (this._plSegs && this._plSegs.destroy) { this._plSegs.destroy(); this._plSegs = null; } } catch (e) {} this._run = false; cancelAnimationFrame(this._raf); clearTimeout(this._yt); clearTimeout(this._tTimer); this._tTimer = 0; if (this._vo) { try { this._vo.disconnect(); } catch (e) {} this._vo = null; } if (this._ro) this._ro.disconnect(); if (this._io) this._io.disconnect(); if (this._cro) this._cro.disconnect(); if (this._kro) this._kro.disconnect(); if (this._pro) this._pro.disconnect(); try { if (this._ariaObs) { this._ariaObs.disconnect(); this._ariaObs = null; } } catch (e) {} try { if (this._thMo) { this._thMo.disconnect(); this._thMo = null; } this._thW = false; if (this._thMq && this._thMc) { if (this._thMq.removeEventListener) this._thMq.removeEventListener('change', this._thMc); else if (this._thMq.removeListener) this._thMq.removeListener(this._thMc); } if (this._vc) document.removeEventListener('visibilitychange', this._vc); } catch (e) {} try { this._fitRestore(); } catch (e) {} this._tSeq = (this._tSeq || 0) + 1; this._tP = null; this._ySeq = (this._ySeq || 0) + 1; this._yearBusy = false;
if (this.__tr) { try { this.__tr.disconnect(); } catch (_) {} this.__tr = null; }
[[this._rmq,this._rmc],[this._fitMq,this._fitFn]].forEach(([mq,fn])=>{if(!mq||!fn)return;try{if(mq.removeEventListener)mq.removeEventListener('change',fn);else if(mq.removeListener)mq.removeListener(fn);}catch(_){}});
this._rmq=this._rmc=this._fitMq=this._fitFn=this._vc=null; if(this._kAnimRaf) cancelAnimationFrame(this._kAnimRaf); this._kAnimRaf=0;
Object.values(this._areaA||{}).forEach(a=>{if(a&&a.raf)cancelAnimationFrame(a.raf);}); this._areaA={}; }
_autoMini() {
if (this._autoTried || !this._h || !this._c) return;
if (this._c._auto !== true || !['ring','details','money'].includes(this._sec)) return;
const keys = ['pv', 'pv_strings', 'load', 'grid', 'grid_import', 'grid_export', 'battery', 'battery_in', 'battery_out', 'soc', 'year', 'price', 'feed_in_price', 'devices', 'day', 'month'];
for (let i = 0; i < keys.length; i++) if (this._c[keys[i]] !== undefined) return;
this._autoTried = true;
const autoConfig = this._c;
this._h.callWS({ type: 'energy/get_prefs' }).then(prefs => {
const src = (prefs && prefs.energy_sources) || [];
const mini = {};
const solar = src.filter(s => s.type === 'solar' && s.stat_rate);
if (solar.length) mini.pv_strings = solar.map((s, i) => ({ name: 'String ' + (i + 1), entity: s.stat_rate }));
const grid = src.find(s => s.type === 'grid');
if (grid && grid.stat_rate) mini.grid = grid.stat_rate;
const batt = src.find(s => s.type === 'battery');
if (batt && batt.stat_rate) mini.battery = batt.stat_rate;
if (!Object.keys(mini).length || this._c !== autoConfig) return;
this.setConfig(Object.assign({}, this._c, mini));
}).catch(() => {});
}
_watchSeen() {
if (this._seen || this._vo) return;
if (typeof IntersectionObserver === 'undefined') { this._seen = true; return; }
this._vo = new IntersectionObserver(es => { for (let i = 0; i < es.length; i++) { if (!es[i].isIntersecting) continue; this._seen = true; try { this._vo.disconnect(); } catch (e) {} this._vo = null; this._wake(); return; } }, { rootMargin: '250px' });
try { this._vo.observe(this); } catch (e) { this._seen = true; }
}
_wake() {
const c = this._c; if (!c || !this._h || !c.year) return;
this._dayRollover();
this._today();
if (this._Y) return;
const sec = this._sec || 'ring';
if (sec === 'year' || sec === 'tech') this._year();
else if (sec === 'details') this._year(true);
else if (sec === 'ring' && !this._yerr) { clearTimeout(this._yt); this._yt = setTimeout(() => { this._yt = 0; if (this._h && this._c && !this._Y && !this._yerr) this._year(true); }, 1200); }
}
_reObserve() {
const R = this.shadowRoot; if (!R) return;
const rw = R.getElementById('rw');
if (rw && this._ro) this._ro.observe(rw);
if (rw && this._io) this._io.observe(rw);
if (this._cro) R.querySelectorAll('.chartbox').forEach(b => this._cro.observe(b));
if (this._kro) { const kc = R.querySelector('.kchart'); if (kc) this._kro.observe(kc); }
}
_start() {
this._run = true; cancelAnimationFrame(this._raf);
let last = 0;
const f = ts => { if (!this._run) return; if (this._vis !== false && ts - last > 33) { last = ts; this._draw(ts / 1000); } this._raf = requestAnimationFrame(f); };
this._raf = requestAnimationFrame(f);
}
_f(v, d) { return v.toLocaleString(this._loc(), { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
_pw(v) { return v >= 1000 ? this._f(v / 1000, 1) + '<small>kW</small>' : this._f(v, 0) + '<small>W</small>'; }
_pcol(p, ink) { const t = this._tk || { bad: [239, 83, 80], pv: [255, 167, 38], batt: [38, 166, 154] }; const q = Math.max(0, Math.min(100, p || 0)); const pv = ink ? (t.pvInk || t.pv) : t.pv, bt = ink ? (t.battInk || t.batt) : t.batt; const a = q <= 50 ? t.bad : pv; const b = q <= 50 ? pv : bt; const k = (q <= 50 ? q : q - 50) / 50; return 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',') + ')'; }
_en(v, yr) { return Math.abs(v) >= 1000 ? this._f(v / 1000, yr ? 2 : 0) + '<small>MWh</small>' : this._f(v, Math.abs(v) === 0 ? 0 : (Math.abs(v) < 1 ? 2 : (Math.abs(v) < 10 ? 1 : 0))) + '<small>kWh</small>'; }
_rndMin(v, d) {
const x = Math.max(0, +v || 0), p = Math.pow(10, d || 0);
const r = Math.round(x * p) / p;
return (x > 0 && r === 0) ? 1 / p : r;
}
_enMin(v) {
const h = this._en(v);
if (!(v > 0)) return h;
const m = /^([^<]*)<small>(.*?)<\/small>$/.exec(h);
if (!m) return h;
const sm = /[.,](\d+)$/.exec(m[1]);
const dec = sm ? sm[1].length : 0;
if (parseFloat(m[1].replace(',', '.')) === 0) return this._f(1 / Math.pow(10, dec), dec) + '<small>' + m[2] + '</small>';
return h;
}
_enMode(v, mode) {
const x = Math.max(0, +v || 0);
if (mode === 'year') return this._f(this._rndMin(x / 1000, 1), 1) + '<small>MWh</small>';
if (mode === 'month') return x >= 1000 ? this._f(this._rndMin(x / 1000, 0), 0) + '<small>MWh</small>' : this._f(this._rndMin(x, 0), 0) + '<small>kWh</small>';
return this._enMin(x);
}
_uW(v, u) {
 v = finiteNumber(v); if (v === null) return NaN;
 u = String(u || 'W').trim();
 if (u === 'kW') return v * 1000;
 if (u === 'MW') return v * 1e6;
 if (u === 'mW') return v / 1000;
 if (u === 'W' || u === 'w') return v;
 return NaN; // A non-power unit must not silently be interpreted as watts.
}
_rgba(c, a) {
return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + a + ')';
}
_edge(wIn) {
if ((this._sec || 'ring') !== 'ring') return;
const R = this.shadowRoot, el = R && R.querySelector('.hero'); if (!el) return;
const tg = wIn || this._tgt || [0, 0, 0];
const s = tg[0] + tg[1] + tg[2];
let k = 0; for (let i = 1; i < 3; i++) if (tg[i] > tg[k]) k = i;
const w = s > 0.001 ? tg.map(x => x / s) : [0, 0, 0];
const cyv = (this._cyPct || 50).toFixed(2) + '%';
if (this._cyCss !== cyv) { this._cyCss = cyv; el.style.setProperty('--ring-cy', cyv); }
const key = w.map(x => Math.round(x * 200)).join('|');
if (this._rcKey === key) return; this._rcKey = key;
const bstops = [];
const segs = [];
let acc = 0;
for (let i = 0; i < 3; i++) {
const a = acc, b = acc + w[i]; acc = b;
if (w[i] < 0.004) continue;
segs.push({ a: a * 360, b: b * 360, c: SRC[i].c });
}
if (!segs.length) {
el.style.setProperty('--ring-bg', 'none');
el.style.setProperty('--ring-glow', 'rgba(128,128,128,0)');
return;
}
const F = 10;
segs.forEach(g => {
const e = Math.min(F, (g.b - g.a) / 3);
const sa = (g.a + e).toFixed(1) + 'deg ' + (g.b - e).toFixed(1) + 'deg';
bstops.push(this._rgba(g.c, 1) + ' ' + sa);
});
bstops.push(this._rgba(segs[0].c, 1) + ' 360deg');
el.style.setProperty('--ring-bg', 'conic-gradient(at 50% var(--ring-cy,50%),' + bstops.join(',') + ')');
el.style.setProperty('--ring-glow', this._rgba(SRC[k].c, 0.30));
}
_zones() {
const R = this.shadowRoot; if (!R) return [];
const rw = R.getElementById('rw'); if (!rw) return [];
const rr = rw.getBoundingClientRect();
const nl = rw.classList.contains('nolive');
const top = nl ? R.querySelector('.kc.kfd') : R.querySelector('.kc.k5');
const sides = [...R.querySelectorAll('.side')];
const key = (nl ? 'n' : 'l') + '|' + (this._g ? this._g.W : '') + '|' + Math.round(rr.width) + 'x' + Math.round(rr.height) + '|' + (top ? top.textContent + '|' + top.offsetWidth + 'x' + top.offsetHeight + '|' + top.style.left + '|' + top.style.top : '') + '|' + sides.map(e => e.textContent + '|' + e.offsetWidth + 'x' + e.offsetHeight).join('|');
if (this._zk === key && this._zr) return this._zr;
const out = [];
const rng = document.createRange();
const addRange = (el, pad, live) => {
if (!el || !el.textContent.trim()) return;
try { rng.selectNodeContents(el); const q = rng.getBoundingClientRect(); if (q.width > 0 && q.height > 0) out.push({ l: q.left - rr.left - pad, t: q.top - rr.top - pad, r: q.right - rr.left + pad, b: q.bottom - rr.top + pad, live: live }); } catch (e) {}
};
const addBox = (el, pad, live) => {
if (!el || !el.textContent.trim()) return;
const q = el.getBoundingClientRect();
if (q.width > 0 && q.height > 0) out.push({ l: q.left - rr.left - pad, t: q.top - rr.top - pad, r: q.right - rr.left + pad, b: q.bottom - rr.top + pad, live: live });
};
sides.forEach(el => el.querySelectorAll('.tl,.kbv,.ksub').forEach(ch => addRange(ch, 2, 0)));
if (top) {
if (nl) top.querySelectorAll('.tl,.kbv,.ksub').forEach(ch => addRange(ch, 2, 0));
else top.querySelectorAll('.tl,.kbv,.kbs').forEach(ch => addBox(ch, 2, 1));
}
this._zk = key; this._zr = out;
return out;
}
_build() {
installTr(this);
this._autoTheme(true);
this._built = true; const c = this._c, sec = this._sec || 'ring'; this.classList.toggle('cons', sec === 'cons'); this.classList.toggle('ring', sec === 'ring'); if (this.dataset) { this.dataset.sec = sec; if (sec === 'details') this.dataset.tint = this._ptab || 'all'; else if (sec === 'year') this.dataset.tint = this._ym || 'pv'; else if (sec === 'tech') this.dataset.tint = 'base'; }
const hico = sec === 'cons' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.6 10.7 12 3.6l8.4 7.1"/><path d="M5.8 9.6V20h12.4V9.6"/><path d="M10 20v-5h4v5"/></svg>' : sec === 'money' ? ICON.eu : sec === 'year' ? ICON.ch : ICON.pv;
const hcol = sec === 'cons' ? 'var(--pl-cons)' : sec === 'money' ? 'var(--pl-money)' : sec === 'year' ? 'var(--secondary-text-color)' : 'var(--pl-pv)';
const htl = c.title || (sec === 'cons' ? 'Verbraucher' : sec === 'money' ? 'Kostenbilanz' : sec === 'year' ? 'Jahresvergleich' : sec === 'tech' ? 'Anlage' : 'Details');
const hsb = c.subtitle || '';
const hrt = sec === 'cons' ? '<div class="pn kbal" id="chdr"></div>' : sec === 'money' ? '<div class="pn kbal" id="kbal"></div>' : (sec === 'year' ? '<span class="ylab" id="yl"></span>' : (sec === 'tech' ? '<div class="pn kbal" id="thdr"></div>' : (sec === 'details' ? '<div class="pn kbal" id="dhdr"></div>' : '')));
const HDR2 = '<div class="hdr"><div class="ttl"><i class="ic" style="color:' + hcol + '">' + hico + '</i><span>' + escapeHTML(htl) + '</span>' + (hsb ? '<b>' + escapeHTML(hsb) + '</b>' : '') + '</div><div class="r">' + hrt + '</div></div>';
const HDR = '<div class="hdr">' + (c.title ? '<div class="ttl"><i class="ic">' + ICON.pv + '</i><span>' + escapeHTML(c.title) + '</span>' + (c.subtitle ? '<b>' + escapeHTML(c.subtitle) + '</b>' : '') + '</div>' : '') + '<div class="r"><div class="sun" id="sun">' + ICON.sun + '<span></span><b></b></div></div></div>';
const RING = '<div class="hero">' + HDR + '<div class="rw" id="rw"><canvas id="cv" aria-hidden="true"></canvas><svg class="arcs" id="arcs" aria-hidden="true" focusable="false"></svg><div class="ctr"><div class="big" id="big"></div><div class="lbl" id="lbl"></div></div><div class="ov pv off" id="li1"><i class="ic">' + ICON.pv + '</i><b id="lv1"></b></div><div class="ov gr off" id="li2"><i class="ic">' + ICON.gr + '</i><b id="lv2"></b></div><div class="ov ba off" id="li3"><i class="ic">' + ICON.ba + '<span id="bbt">' + ICON.bo + '</span></i><b id="lv3"></b></div>' +
'<div class="kc k4"><div class="tl" id="k4l">PV</div><div class="kbv" id="k4"></div></div>' +
'<div class="kc k3"><div class="tl" id="k3l">BATTERIE</div><div class="kbv" id="k3"></div></div>' +
'<div class="kc k1"><div class="tl" id="k1l">AUTARKIE HEUTE</div><div class="kbv" id="k1"></div></div>' +
'<div class="kc k2"><div class="tl" id="k2l">SELBSTVERBRAUCH HEUTE</div><div class="kbv" id="k2"></div></div>' +
'<div class="kc k5 ktc"><div class="tl" id="k5l">HAUPTVERBRAUCHER</div><div class="k5v"><div class="kbv" id="k5"></div><div class="kbs" id="k5s"></div></div></div>' +
'<div class="kc kfd"><div class="tl" id="fdl">EINSPEISEVERG\u00dcTUNG</div><div class="kbv" id="fdv"></div><div class="ksub" id="fdw"></div></div>' +
'<div class="side lf"><div class="tl">GESPART</div><div class="kbv" id="sdL"></div><div class="ksub" id="sdLs"></div></div>' +
'<div class="side rt"><div class="tl" id="sdRl">KOSTEN</div><div class="kbv" id="sdR"></div><div class="ksub" id="sdRs"></div></div>' +
'<div class="sr" id="ringsum"></div>' +
'</div>' +
(c.show_periods === false ? '' : '<div class="segwrap segbot"><div class="seg" id="mseg"><button data-m="live" class="on">Live</button><button data-m="day">Tag</button><button data-m="month">Monat</button><button data-m="year">Jahr</button></div></div>') +
'</div>';
const DET = '<div class="ptabwrap pv" id="ptw"><div class="segwrap psegwrap"><div class="seg" id="pseg"><button data-p="all" class="on">Alle</button><button data-p="pv">Photovoltaik</button><button data-p="nz">Netz</button><button data-p="ba">Batterie</button></div></div>' +
'<div class="ptab">' +
'<div class="pan all act" data-p="all">' +
'<div class="ph"><div class="pt">HAUSVERBRAUCH</div><div class="pn" id="allSt"></div></div>' +
'<div class="pvtop"><div class="big2" id="a7"></div><div class="bsub"></div></div>' +
'<section class="detail-history"><div class="detail-chart-head"><span class="detail-chart-label">' + (resolveLang(c,this._h)==='en'?'24 h history':'24 h Verlauf') + '</span><span class="detail-chart-period">' + (resolveLang(c,this._h)==='en'?'Hourly average':'Stundenmittel') + '</span></div>' +
'<div class="chartbox"><canvas id="h24" tabindex="0" role="img"></canvas><div class="sr"></div></div></section>' +
'<div class="detail-values">' +
'<div class="allk">' +
'<div class="kst"><div class="krow"><span class="l"><i class="cat pv"></i>PHOTOVOLTAIK</span><span class="v" id="a1"></span></div><div class="cmpx" id="a1s"></div></div>' +
'<div class="kst"><div class="krow"><span class="l"><i class="cat nz"></i>NETZ</span><span class="v" id="a3"></span></div><div class="cmpx" id="a3s"></div></div>' +
'<div class="kst"><div class="krow"><span class="l"><i class="cat ba"></i><span id="a5l">BATTERIE</span></span><span class="v" id="a5"></span></div><div class="cmpx" id="a5s"></div></div>' +
'</div>' +
'</div>' +
'</div>' +
'<div class="pan pv" data-p="pv">' +
'<div class="ph"><div class="pt">PHOTOVOLTAIK</div><div class="pn" id="pvSt"></div></div>' +
'<div class="pvtop"><div class="big2" id="pvBig"></div><div class="bsub" id="pvSub"></div></div>' +
'<section class="detail-history"><div class="detail-chart-head"><span class="detail-chart-label">' + (resolveLang(c,this._h)==='en'?'24 h history':'24 h Verlauf') + '</span><span class="detail-chart-period">' + (resolveLang(c,this._h)==='en'?'Hourly average':'Stundenmittel') + '</span></div>' +
'<div class="chartbox"><canvas id="h24s" tabindex="0" role="img"></canvas><div class="sr"></div></div></section>' +
'<div class="detail-values">' +
'<div class="allk"><div class="kgt">ERTRAG</div>' +
'<div class="kst"><div class="krow"><span class="l">ERTRAG HEUTE</span><span class="v" id="pvD"></span></div></div>' +
'</div>' +
'<div class="allk"><div class="kgt">STRINGS</div>' +
'<div class="kst" id="psw1"><div class="krow"><span class="l"><i class="cat s1"></i><span id="ps1l">STRING 1</span></span><span class="v" id="ps1"></span></div></div>' +
'<div class="kst" id="psw2"><div class="krow"><span class="l"><i class="cat s2"></i><span id="ps2l">STRING 2</span></span><span class="v" id="ps2"></span></div></div>' +
'<div class="kst" id="psw3"><div class="krow"><span class="l"><i class="cat s3"></i><span id="ps3l">STRING 3</span></span><span class="v" id="ps3"></span></div></div>' +
'</div>' +
'</div>' +
'</div>' +
'<div class="pan nz" data-p="nz">' +
'<div class="ph"><div class="pt">NETZ</div><div class="pn" id="nzSt"></div></div>' +
'<div class="pvtop"><div class="big2" id="nzBig"></div><div class="bsub" id="nzSub"></div></div>' +
'<section class="detail-history"><div class="detail-chart-head"><span class="detail-chart-label">' + (resolveLang(c,this._h)==='en'?'24 h history':'24 h Verlauf') + '</span><span class="detail-chart-period">' + (resolveLang(c,this._h)==='en'?'Hourly average':'Stundenmittel') + '</span></div>' +
'<div class="chartbox"><canvas id="h24n" tabindex="0" role="img"></canvas><div class="sr"></div></div></section>' +
'<div class="detail-values">' +
'<div class="allk"><div class="kgt">HEUTE</div>' +
'<div class="kst"><div class="krow money-pair"><span class="l"><i class="cat nzi"></i>BEZUG</span><span class="kue" id="nzD"></span><span class="v" id="nzC"></span></div></div>' +
'<div class="kst"><div class="krow money-pair"><span class="l"><i class="cat nze"></i>EINSPEISUNG</span><span class="kue" id="nzF"></span><span class="v" id="nzE"></span></div></div>' +
'</div>' +
'</div>' +
'</div>' +
'<div class="pan ba" data-p="ba">' +
'<div class="ph"><div class="pt">BATTERIE</div><div class="pn" id="bst"></div></div>' +
'<div class="pvtop"><div class="big2" id="bsoc2"></div><div class="bsub" id="bcapv"></div></div>' +
'<section class="detail-history"><div class="detail-chart-head"><span class="detail-chart-label">' + (resolveLang(c,this._h)==='en'?'24 h history':'24 h Verlauf') + '</span><span class="detail-chart-period">' + (resolveLang(c,this._h)==='en'?'Hourly average':'Stundenmittel') + '</span></div>' +
'<div class="chartbox"><canvas id="h24b" tabindex="0" role="img"></canvas><div class="sr"></div></div></section>' +
'<div class="detail-values">' +
'<div class="allk"><div class="kgt">HEUTE</div>' +
'<div class="kst"><div class="krow"><span class="l">GELADEN</span><span class="v" id="bchg"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">ENTLADEN</span><span class="v" id="bdis"></span></div></div>' +
'</div>' +
'<div class="allk"><div class="kgt">SPEICHER</div>' +
'<div class="kst"><div class="krow"><span class="l">GESPEICHERT</span><span class="v" id="bstored"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">LEISTUNG</span><span class="v" id="bpow"></span></div></div>' +
'</div>' +
'<div class="ctl battery-modes">' +
'<div class="cg" id="algGroup"><div class="cl" id="algLabel">LADEMODUS</div><div class="mp2 mode-seg" id="alg" role="radiogroup" aria-labelledby="algLabel"></div><div class="sr" id="algStatus" role="status" aria-live="polite"></div></div>' +
'<div class="cg" id="bkpGroup"><div class="cl" id="bkpLabel">BACKUP-MODUS</div><div class="mp2 mode-seg" id="bkp" role="radiogroup" aria-labelledby="bkpLabel"></div><div class="sr" id="bkpStatus" role="status" aria-live="polite"></div></div>' +
'</div>' +
'</div>' +
'</div>' +
'</div></div>';
const TEC = '<div class="tcard"><div class="segwrap tsegwrap"><div class="seg" id="tseg">' +
'<button data-t="base" class="on">Anlage</button><button data-t="tech">Technik</button><button data-t="cost">Kosten</button>' +
'</div></div>' +
'<div class="ttab">' +
'<div class="pan base act" data-t="base">' +
'<div class="kgt">KENNDATEN</div>' +
'<div class="kst"><div class="krow"><span class="l">INBETRIEBNAHME</span><span class="v" id="tbIbn"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">BETRIEBSDAUER</span><span class="v" id="tbAge"></span></div></div>' +
'<div class="kdiv"></div>' +
'<div class="kgt">LEISTUNGSDATEN</div>' +
'<div class="kst"><div class="krow"><span class="l">PV-GR\u00d6SSE</span><span class="v" id="tbKwp"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">SPEICHER</span><span class="v" id="tbCap"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">WECHSELRICHTER</span><span class="v" id="tbInv"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">STRINGS</span><span class="v" id="tbStr"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">GESAMTERTRAG</span><span class="v" id="tbTot"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">ERTRAG PRO JAHR</span><span class="v" id="tbAvg"></span></div></div>' +
'</div>' +
'<div class="pan tech" data-t="tech">' +
'<div class="kgt">GER\u00c4TE</div>' +
'<div class="kst"><div class="krow"><span class="l">MODELL</span><span class="v txt" id="ttModel"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">SERIENNUMMER</span><span class="v txt" id="ttSerial"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">SPEICHERTYP</span><span class="v txt" id="ttType"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">EINSPEISEBEGRENZUNG</span><span class="v" id="ttLimit"></span></div></div>' +
'<div class="kdiv"></div>' +
'<div class="kgt">SOFTWARE</div>' +
'<div class="kst"><div class="krow"><span class="l">PMS</span><span class="v txt" id="ttPms"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">BUILD</span><span class="v txt" id="ttBuild"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">PCS</span><span class="v txt" id="ttPcs"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">BMS</span><span class="v txt" id="ttBms"></span></div></div>' +
'</div>' +
'<div class="pan cost" data-t="cost">' +
'<div class="kgt">INVESTITION UND TARIFE</div>' +
'<div class="kst"><div class="krow"><span class="l">ANSCHAFFUNG</span><span class="v" id="tbCost"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">STROMPREIS</span><span class="v" id="tbPr"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">EINSPEISESATZ</span><span class="v" id="tbFv"></span></div></div>' +
'<div class="kdiv"></div>' +
'<div class="kgt">ERTR\u00c4GE UND PROGNOSE</div>' +
'<div class="kst"><div class="krow money-pair"><span class="l">STROMKOSTEN GESPART</span><span class="kue" id="tkSavedU"></span><span class="v" id="tkSaved"></span></div></div>' +
'<div class="kst"><div class="krow money-pair"><span class="l">EINSPEISEVERG\u00dcTUNG</span><span class="kue" id="tkFeedU"></span><span class="v" id="tkFeed"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">ERTRAG PRO JAHR</span><span class="v" id="tkRate"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">RESTBETRAG</span><span class="v" id="tkRest"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">AMORTISATION</span><span class="v" id="tkAmort"></span></div></div>' +
'</div>' +
'</div></div>';
const MON = '<div class="panels">' +
'<div class="pan money">' +
'<div class="kstats">' +
'<div class="kgt">EINSPARUNG UND EINSPEISUNG</div>' +
'<div class="kst"><div class="krow money-pair"><span class="l">STROMKOSTEN GESPART</span><span class="kue" id="kSavU"></span><span class="v" id="kSav"></span></div><div class="cmp" id="cSav"></div></div>' +
'<div class="kst"><div class="krow money-pair"><span class="l">EINSPEISEVERG\u00dcTUNG</span><span class="kue" id="kFeeU"></span><span class="v" id="kFee"></span></div><div class="cmp" id="cFee"></div></div>' +
'<div class="kdiv"></div>' +
'<div class="kgt">KOSTEN</div>' +
'<div class="kst"><div class="krow money-pair"><span class="l">NETZKOSTEN</span><span class="kue" id="kCstU"></span><span class="v" id="kCst"></span></div><div class="cmp" id="cCst"></div></div>' +
'</div>' +
'<div class="kwrap"><div class="khead"><span class="klab" id="kcalb"></span><span class="kleg"><i class="up"></i>Überschuss<i class="dn"></i>Defizit</span></div><div class="kchart"><canvas id="kcv" tabindex="0" role="img"></canvas><div class="kld" id="kld">Lädt …</div><div class="ktip" id="kctip" role="status" aria-live="polite"></div><div class="klv" id="klv"></div><div class="sr" id="kctb"></div></div></div>' +
'<div class="segwrap ksegbot"><div class="seg" id="kseg">' +
'<button data-k="live" class="on">Live</button><button data-k="day">Tag</button><button data-k="month">Monat</button><button data-k="year">Jahr</button><button data-k="gesamt">Gesamt</button>' +
'</div></div>' +
'</div>' +
'</div>';
const YR = (c.year ? '<div class="yr"><div class="segwrap ycatseg"><div class="seg segcats" id="mp"></div></div><div class="ygrp" id="ys"></div><div class="ybrw"><div class="yax" id="yax" aria-hidden="true"></div><div class="ybars" id="yb"></div></div><div class="ylg" id="ylg"></div><div class="sr" id="ybtb"></div><div class="segwrap ysegwrap"><div class="seg" id="cyp"></div></div></div>' : '');
this.shadowRoot.innerHTML = '<style>' + CSS + '</style><ha-card><div class="cnt">' + (sec === 'ring' ? RING : sec === 'details' ? HDR2 + DET : sec === 'tech' ? HDR2 + TEC : sec === 'money' ? HDR2 + MON : sec === 'cons' ? HDR2 + '<div class="cpanel"><div class="clist" id="csL" role="group"></div><div class="cmore" id="cMore" hidden></div><div class="cempty" id="cE" hidden><span class="ceico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2v6"/><path d="M15 2v6"/><path d="M6 8h12v3a6 6 0 0 1-12 0V8z"/><path d="M12 17v5"/></svg></span><span id="cEt"></span></div><div class="cchart" id="cc"><div class="chdr"><div class="cwho"><span class="cl" id="ccn">Verbrauch</span><span class="cv" id="ccv">\u2013</span></div><div class="crng" id="crng"><button type="button" data-r="24h" class="on">24 h</button><button type="button" data-r="7d">7 T</button></div></div><div class="cplot" id="ccp" tabindex="0" role="group" aria-label="Verbrauchsverlauf"><svg id="ccs" preserveAspectRatio="none" aria-hidden="true"></svg><div class="ctip" id="cct" role="status" aria-live="polite"></div><div class="sr" id="cctb"></div></div></div></div>' : HDR2 + YR) + '</div></ha-card>';
this._autoTheme(true); this._obsAria(); this._syncAria();
const R = this.shadowRoot; this._cv = R.getElementById('cv');
R.querySelectorAll('#mseg button').forEach(b => b.addEventListener('click', () => {
if (this._mode === b.dataset.m) return;
this._tr = { from: (this._tgt || [0, 0, 0]).slice(), t0: null };
this._mode = b.dataset.m;
R.querySelectorAll('#mseg button').forEach(x => x.classList.toggle('on', x === b));
if (this._mode === 'year' && !this._Y) this._year(true);
this._modeFade(); this._read(); this._ui(); this._mfHold();
if (this._mode === 'day') this._cmpDay();
}));
R.querySelectorAll('#kseg button').forEach(b => b.addEventListener('click', () => {
if (this._km === b.dataset.k) return;
this._km = b.dataset.k;
this._kAnimReq = this._km !== 'live';
R.querySelectorAll('#kseg button').forEach(x => x.classList.toggle('on', x === b));
if (this._km === 'year' && !this._Y && !this._yg) { this._yg = 1; this._year(); }
this._ui();
}));
R.querySelectorAll('#pseg button').forEach(b => b.addEventListener('click', () => {
const nextTab = b.dataset.p;
if ((this._ptab || 'all') === nextTab) return;
const previousChart = ({all:'h24',pv:'h24s',nz:'h24n',ba:'h24b'})[this._ptab || 'all'];
if (previousChart) { this._areaFinish(previousChart); this._areaHide(previousChart); }
this._ptab = nextTab;
R.querySelectorAll('#pseg button').forEach(x => { const on = x === b; if (x.classList.contains('on') !== on) x.classList.toggle('on', on); });
R.querySelectorAll('.ptab>.pan').forEach(p => { const on = p.dataset.p === this._ptab; if (p.classList.contains('act') !== on) p.classList.toggle('act', on); });
const ptwEl = R.getElementById('ptw'); if (ptwEl) { const cl = 'ptabwrap ' + this._ptab; if (ptwEl.className !== cl) ptwEl.className = cl; }
if (this.dataset && this.dataset.tint !== this._ptab) this.dataset.tint = this._ptab;
this._ui();
const chart = ({all:['h24','_drawChart'],pv:['h24s','_drawStrings'],nz:['h24n','_drawGrid'],ba:['h24b','_drawBatt']})[this._ptab];
if (chart) { this[chart[1]](); this._areaAnimate(chart[0]); }
}));
R.querySelectorAll('#tseg button').forEach(b => b.addEventListener('click', () => {
R.querySelectorAll('#tseg button').forEach(x => x.classList.toggle('on', x === b));
R.querySelectorAll('.ttab>.pan').forEach(p => p.classList.toggle('act', p.dataset.t === b.dataset.t));
if (this.dataset) this.dataset.tint = b.dataset.t;
}));
if (c.year && sec === 'year') {
R.getElementById('mp').innerHTML = MET.map(m => '<button data-m="' + m.k + '">' + m.s + '</button>').join('');
R.querySelectorAll('#mp button').forEach(b => b.addEventListener('click', () => { if (this._ym === b.dataset.m) return; this._ym = b.dataset.m; this._yui(); }));
}
if (sec === 'cons') {
this._pro = new ResizeObserver(() => { if (this._sec === 'cons') this._consDraw(); });
const cp0 = R.querySelector('.cplot'); if (cp0) { this._pro.observe(cp0); this._chint(cp0); }
}
if (sec === 'money') {
this._kro = new ResizeObserver(() => { if (this._kAnimRaf) { try { cancelAnimationFrame(this._kAnimRaf); } catch (e) {} this._kAnimRaf = 0; this._kAnimReq = true; } this._kdraw(); });
const kc = R.querySelector('.kchart'); if (kc) this._kro.observe(kc);
const kcv = R.getElementById('kcv');
if (kcv && !kcv._plBound) { kcv._plBound = true; kcv.addEventListener('pointerdown', e => this._kHoverAt(e)); kcv.addEventListener('pointermove', e => this._kHoverAt(e)); kcv.addEventListener('pointerleave', e => { if (!e || e.pointerType !== 'touch') this._kHideHover(); }); kcv.addEventListener('pointercancel', () => this._kHideHover()); kcv.addEventListener('blur', () => this._kHideHover()); kcv.addEventListener('keydown', e => this._kKey(e)); }
this._chint(kc);
}
this._ro = new ResizeObserver(en => {
const aw = Math.floor(en[0].contentRect.width); if (aw < 140) return;
const R = this.shadowRoot;
const W = Math.min(1400, aw), H = Math.max(100, Math.floor(en[0].contentRect.height)); if (this._g && this._g.W === W && this._g.H === H && this._g.cv === this._cv) return;
const nar = W <= 520;
const k5el = R.querySelector('.kc.k5');
const band = nar ? 0 : ((k5el && getComputedStyle(k5el).display !== 'none') ? (k5el.offsetHeight || 56) + 12 : 0);
const Rh = nar ? Math.min(H * 0.375, W * 0.22) : Math.min(H * 0.42, H / 2 - band), SH = Rh / 0.485, cx = W / 2, cy = H / 2;
this._nar = nar; this._ovt = []; this._ovm = {}; this._ap = null; this._off = [0, 0, 0]; this._sp = [];
this._S = SH; this._W = W; this._H = H; this._dpr = window.devicePixelRatio || 1;
this._g = { W, H, cx, cy, Rh, SH, band, pad: H * 0.5 - Rh, cv: this._cv };
const heroEl = R.querySelector('.hero'), cb = this._cv ? this._cv.getBoundingClientRect() : null;
const hb = heroEl ? heroEl.getBoundingClientRect() : null;
this._cyPct = (hb && cb && hb.height) ? ((cb.top + cb.height / 2) - hb.top) / hb.height * 100 : 50;
this._rcKey = null;
this._cv.width = Math.round(W * this._dpr); this._cv.height = Math.round(H * this._dpr);
const put = (el, x, y, w, h) => { if (!el) return; el.style.transform = 'none'; el.style.left = Math.round(x) + 'px'; el.style.top = Math.round(y) + 'px'; el.style.width = Math.round(w) + 'px'; el.style.height = Math.round(h) + 'px'; };
put(R.querySelector('.ctr'), cx - SH / 2, cy - SH / 2, SH, SH);
const Rs = Rh + (nar ? 10 : 18);
this._satFn = () => {
const sat = (cls, deg, tx, ty, al, up) => {
const e = R.querySelector('.kc.' + cls); if (!e) return;
const a = deg * Math.PI / 180, x = cx + Math.cos(a) * Rs; let y = cy + Math.sin(a) * Rs;
if (cls === 'k5') y = Math.max((e.offsetHeight || 44) + 6, y - 12); else if (up) y = Math.max((e.offsetHeight || 50) - 6, y);
e.style.maxWidth = Math.round(tx === -50 ? W * 0.74 : Math.max(60, (tx < 0 ? x : W - x) - 4)) + 'px';
e.style.left = Math.round(x) + 'px'; e.style.top = Math.round(y) + 'px';
e.style.transform = 'translate(' + tx + '%,' + ty + '%)'; e.style.textAlign = al;
};
sat('k5', -90, -50, -100, 'center', true);
};
this._g.k5w = (k5el && k5el.offsetWidth) || 130;
this._satFn();
const rwR = (R.getElementById('rw') || k5el || R).getBoundingClientRect();
this._zk = ''; this._zr = null;
this._arcGeo(W, H, cx, cy, Rh, nar);
const fs = (id, v) => { const e = R.getElementById(id); if (e) e.style.fontSize = Math.max(9, Math.round(v)) + 'px'; };
fs('big', SH * 0.20); fs('lbl', Math.max(11, SH * 0.05)); fs('leg', SH * 0.0335);
this._draw(performance.now() / 1000);
});
const rwEl = R.getElementById('rw'); if (rwEl) this._ro.observe(rwEl);
this._io = new IntersectionObserver(en => { this._vis = en[0].isIntersecting; }, { rootMargin: '150px' }); if (rwEl) this._io.observe(rwEl);
if (sec === 'cons') { const cp = R.querySelector('.cplot'); if (cp && this._pro) this._pro.observe(cp); }
if (sec === 'details') {
const boxes = R.querySelectorAll('.chartbox');
if (boxes.length) { this._cro = new ResizeObserver(() => { this._drawChart(); this._drawStrings(); this._drawGrid(); this._drawBatt(); }); boxes.forEach(b => this._cro.observe(b)); }
this._h24();
this._drawChart(); this._drawStrings(); this._drawGrid(); this._drawBatt();
}
this._watchSeen();
if (sec === 'ring' && c.year && !this._Y && this._seen && !this._yerr) { clearTimeout(this._yt); this._yt = setTimeout(() => { this._yt = 0; if (this._h && this._c && !this._Y && !this._yerr) this._year(true); }, 1200); }
this._plSegAttach();
this._ch = {};
if (sec === 'year' && !this._Y) this._ySkeleton();
if (this._d) this._ui();
}
_plSegAttach() { try { if (this._plSegs && this._plSegs.destroy) this._plSegs.destroy(); this._plSegs = plAttachSegs(this.shadowRoot, this); } catch (e) {} }
_read() {
const c = this._c, states = this._h.states;
const raw = e => typeof e === 'number' ? finiteNumber(e) : finiteNumber(e && states[e] && states[e].state);
const configured = e => e !== null && e !== undefined && e !== '';
const n = e => raw(e) ?? 0;
const power = e => { const v = raw(e); if (v === null) return null; if (typeof e === 'number') return v; const st = states[e]; const w = this._uW(v, st && st.attributes && st.attributes.unit_of_measurement); return Number.isFinite(w) ? w : null; };
const capacityW = e => {
 const v = raw(e); if(v===null)return null;
 const u = String(states[e] && states[e].attributes && states[e].attributes.unit_of_measurement || '').trim();
 const scale = {'':1,W:1,Wp:1,w:1,kW:1000,kWp:1000,MW:1e6,MWp:1e6};
 return Object.prototype.hasOwnProperty.call(scale,u)?v*scale[u]:null;
};
const ovNum = e => {
 if (Array.isArray(e)) { const vals = e.map(ovNum); return vals.length && vals.every(v => v !== null) ? sum(vals) : null; }
 const v = raw(e); if (v === null) return null;
 const result = typeof e === 'number' ? v : v * this._escale(e);
 return Number.isFinite(result) ? result : null;
};
const mergeOv = (ov, auto) => {
 const out = {}, keys = ['pv', 'grid', 'feed', 'load', 'batt_charge', 'batt_discharge'];
 const autoKeys = keys.concat(['pvDirect', 'gridDirect', 'gridCharge', 'pvCharge']);
 if (auto) autoKeys.forEach(k => { if (Number.isFinite(auto[k])) out[k] = auto[k]; });
 let invalidateSplit = false;
 if (ov && typeof ov === 'object') keys.forEach(k => {
  const v = ovNum(ov[k]); if (v === null) return;
  if (k !== 'load' && (!Number.isFinite(out[k]) || Math.abs(v - out[k]) > Math.max(0.5, Math.abs(v) * 0.05))) invalidateSplit = true;
  out[k] = v; // A valid zero is still a measurement, not a missing value.
 });
 if (invalidateSplit) ['pvDirect', 'gridDirect', 'pvCharge', 'gridCharge'].forEach(k => delete out[k]);
 return out;
};
const d = mergeOv(Object.assign({ batt_charge: c.battery_charge, batt_discharge: c.battery_discharge }, c.day), this._dmd), m = mergeOv(c.month, this._dmm);
const missingLive = [];
const need = (e, label) => { if (e == null || e === '') return 0; const w = power(e); if (w === null) { missingLive.push(label); return 0; } return w; };
const stringIds = (c.pv_strings || []).map(x => typeof x === 'string' ? x : x && x.entity).filter(Boolean);
const stringPowers = stringIds.map(power);
let pv = configured(c.pv) ? power(c.pv) : null;
if (pv === null && stringPowers.length && stringPowers.every(v => v !== null)) pv = sum(stringPowers);
if (pv === null) { if (configured(c.pv) || stringIds.length) missingLive.push('pv'); pv = 0; }
pv = Math.max(0, pv);
const hasSignedBatt = configured(c.battery);
const bSigned = hasSignedBatt ? need(c.battery, 'battery') : 0;
const C = hasSignedBatt ? Math.max(0, -bSigned) : Math.max(0, need(c.battery_in, 'battery_in'));
const D = hasSignedBatt ? Math.max(0, bSigned) : Math.max(0, need(c.battery_out, 'battery_out'));
const bp = D - C;
const measuredLoad = c.load != null && c.load !== '' ? power(c.load) : null;
if (c.load != null && c.load !== '' && measuredLoad === null) missingLive.push('load');
let B, E;
if (c.grid != null && c.grid !== '') {
 const gn = need(c.grid, 'grid'); B = Math.max(0, gn); E = Math.max(0, -gn);
} else {
 B = Math.max(0, need(c.grid_import, 'grid_import')); E = Math.max(0, need(c.grid_export, 'grid_export'));
 if (!configured(c.grid_import) && !configured(c.grid_export) && measuredLoad !== null) { const gn = measuredLoad - pv - bp; B = Math.max(0, gn); E = Math.max(0, -gn); }
}
const liveFlow = allocateLoad(pv, B, E, C, D);
const live = [liveFlow.pv, liveFlow.battery, liveFlow.grid];
const L = measuredLoad === null ? sum(live) : Math.max(0, measuredLoad), Lc = L;
const Ld = n(d.load), Dd = n(d.batt_discharge), Bd = n(d.grid), Fd = n(d.feed);
const dChg = n(d.batt_charge), dDis = Dd;
const dFlow = allocateLoad(n(d.pv), Bd, Fd, dChg, Dd, d.pvCharge);
const day = [dFlow.pv, dFlow.battery, dFlow.grid];
const mPv = n(m.pv), mG = n(m.grid), mF = n(m.feed), mL = n(m.load), mChg = n(m.batt_charge), mDis = n(m.batt_discharge);
const mFlow = allocateLoad(mPv, mG, mF, mChg, mDis, m.pvCharge);
const month = [mFlow.pv, mFlow.battery, mFlow.grid];
const Yv = this._Y, ytd = k => (Yv && Yv[k] ? Yv[k].ytd : 0);
const yPv = ytd('pv'), yBuy = ytd('buy'), ySell = ytd('sell'), yLoad = ytd('load'), yChg = Yv ? (Yv.__chg || 0) : 0, yDis = Yv ? (Yv.__dis || 0) : 0;
const yFlow = Yv && Yv.__flow ? Yv.__flow : allocateLoad(yPv, yBuy, ySell, yChg, yDis);
const year = [yFlow.pv, yFlow.battery, yFlow.grid];
const periodHasData = (o, config) => ['pv', 'grid', 'load'].some(k => Number.isFinite(o[k])) &&
 ['pv','grid','feed','load','batt_charge','batt_discharge'].every(k => !configured(config && config[k]) || Number.isFinite(o[k]));
const pvKnown = (configured(c.pv) || stringIds.length > 0) && !missingLive.includes('pv');
const batteryConfigured = hasSignedBatt || configured(c.battery_in) || configured(c.battery_out);
const batteryKnown = batteryConfigured && !missingLive.some(k => k.startsWith('battery'));
const gridConfigured = configured(c.grid) || configured(c.grid_import) || configured(c.grid_export);
const gridKnown = (gridConfigured && !missingLive.some(k => k.startsWith('grid'))) || (!gridConfigured && measuredLoad !== null && pvKnown && (!batteryConfigured || batteryKnown));
const loadKnown = measuredLoad !== null || (missingLive.length === 0 && (pvKnown || gridKnown));
const available = { live: missingLive.length === 0 && loadKnown, day: periodHasData(d, Object.assign({ batt_charge: c.battery_charge, batt_discharge: c.battery_discharge }, c.day)), month: periodHasData(m, c.month), year: !!Yv && !!Yv.__hasCurrent, gesamt: !!Yv && (Yv.__hasTotal === true) };
const periodLoad = { day: Number.isFinite(d.load) ? Math.max(0, d.load) : sum(day), month: Number.isFinite(m.load) ? Math.max(0, m.load) : sum(month), year: Yv && Yv.__hasCurrent ? Math.max(0, yLoad) : sum(year) };
const ycfg = c.year || {};
const yearMeter = (k) => ({pv:!!(Array.isArray(ycfg.pv)?ycfg.pv.filter(Boolean).length:ycfg.pv),grid:!!ycfg.buy,feed:!!ycfg.sell,batt_charge:!!ycfg.charge,batt_discharge:!!ycfg.discharge}[k]);
const periodKnown = (o, ov, k) => Number.isFinite(o[k]) && (ovNum(ov && ov[k]) !== null || yearMeter(k));
const dayOv = Object.assign({batt_charge:c.battery_charge,batt_discharge:c.battery_discharge},c.day);
const known = (o,ov) => {
 const grd=periodKnown(o,ov,'grid'),fee=periodKnown(o,ov,'feed'),pv=periodKnown(o,ov,'pv');
 const battNeeded=batteryConfigured||ycfg.charge||ycfg.discharge||configured(ov&&ov.batt_charge)||configured(ov&&ov.batt_discharge);
 const battOk=!battNeeded||(periodKnown(o,ov,'batt_charge')&&periodKnown(o,ov,'batt_discharge'));
 const load=ovNum(ov&&ov.load)!==null||(pv&&grd&&fee&&battOk);
 return {grd,fee,sav:grd&&load,pv,load,charge:periodKnown(o,ov,'batt_charge'),discharge:periodKnown(o,ov,'batt_discharge')};
};
const completeYear = (coverage) => ({grd:coverage&&!!ycfg.buy,fee:coverage&&!!ycfg.sell,sav:coverage&&!!ycfg.buy&&yearMeter('pv')&&!!ycfg.sell&&(!batteryConfigured||(!!ycfg.charge&&!!ycfg.discharge))});
const moneyKnown={live:{grd:gridKnown,fee:gridKnown,sav:loadKnown&&gridKnown},day:known(d,dayOv),month:known(m,c.month),year:completeYear(available.year),gesamt:completeYear(available.gesamt)};

const pr0 = this._moneyPrice(c.price), fv0 = this._moneyPrice(c.feed_in_price);
const pr = pr0 === null ? 0 : pr0, fv = fv0 === null ? 0 : fv0;
this._pmax = Math.max(this._pmax || 0, pv);
this._mp = Math.max(1, c.max_power || n(c.pv_capacity_entity) || this._pmax || 1000);
const ySum = k => { const Q = this._Y; if (!Q || !Q[k]) return 0; const q = Q[k]; let t = 0; for (let i = 0; i < 12; i++) t += q.m2[i] || 0; Object.keys(q.yr).forEach(y => { const a = q.yr[y].m; for (let i = 0; i < 12; i++) t += a[i] || 0; }); return t; };
// Net avoided grid purchase versus measured household load. Grid charging
// is an expense, not solar savings. Historic costs at today's tariff are estimates.
const netSaving = (load, buy) => Math.max(0, load - Math.max(0,buy));
const svNowW = netSaving(L, B), svDayE = netSaving(periodLoad.day, Bd);
const svMonE = netSaving(periodLoad.month, mG), svYearE = netSaving(periodLoad.year, yBuy);
const svTotE = netSaving(ySum('load'), ySum('buy'));
const feTotE = ySum('sell'), buyTotE = ySum('buy');
const svNow = svNowW / 1000 * pr, svDay = svDayE * pr;
const svMon = svMonE * pr, svYear = svYearE * pr;
const svTot = svTotE * pr;
const feNow = Math.max(0, E) / 1000 * fv, feDay = Fd * fv, feMon = mF * fv, feYear = ySell * fv, feTot = feTotE * fv;
this._d = { pv, L, Lc, B, E, C, D, live, day, month, year, Ld, Dd, Bd, Fd, price: pr, fv: fv, hasPrice: pr0 !== null, hasFeed: fv0 !== null, available, moneyKnown, periodLoad, missingLive, pvKnown, batteryKnown, gridKnown, loadKnown, periodKnown: {day:d,month:m}, socAvailable: raw(c.soc) !== null, aut: n(c.autarky), self: n(c.self_consumption), mL, mG, mF, mPv, mChg, mDis, yPv, yBuy, ySell, yChg, yLoad, yDis, soc: n(c.soc), pvDay: n(d.pv),
bChg: dChg, bDis: dDis, bbs: n(c.backup_soc), bsf: n(c.safety_soc),
svTot: svTot, svNow: svNow, svDay: svDay, svMon: svMon, svYear: svYear,
feTot: feTot, feNow: feNow, feDay: feDay, feMon: feMon, feYear: feYear,
svNowW: svNowW, svDayE: svDayE, svMonE: svMonE, svYearE: svYearE, svTotE: svTotE, feTotE: feTotE, buyTotE: buyTotE,
bChgDay: dChg, bDisDay: dDis, bChgMon: mChg, bDisMon: mDis, bChgYear: yChg, bDisYear: yDis,
bStat: (this._h.states[c.battery_status] || {}).state || '', pvCap: capacityW(c.pv_capacity_entity) ?? 0, bCap: (ovNum(c.battery_capacity_entity) ?? 0) * (typeof c.battery_capacity_entity==='number' || (states[c.battery_capacity_entity] && !states[c.battery_capacity_entity].attributes?.unit_of_measurement) ? 1 : 1000), invCap: capacityW(c.inverter_power_entity) ?? 0,
algSt: this._h.states[c.charge_mode] || {}, bkpSt: this._h.states[c.backup_mode] || {}, win: (this._h.states[c.winter_mode] || {}).state || '',
str: (c.pv_strings||[]).map(x => power(typeof x==='string'?x:x&&x.entity)) };
const src = { live, day, month, year }, arr = src[this._mode] || day, tot = arr.reduce((a, b) => a + b, 0);
this._tot = available[this._mode] ? tot : 0; this._tgt = this._tot > 0 ? arr.map(x => x / tot) : [0, 0, 0];
this._inten = Math.min(1, Math.max(0, (L - 500) / 3500));
}
_ui() {
const sec0 = this._sec || 'ring'; if (sec0 === 'year') return;
if (this._d) this._edge();
const R = this.shadowRoot, c = this._c, d = this._d, f = (v, k) => this._f(v, k), mode = this._mode, live = mode === 'live';
const ch = this._ch || (this._ch = {}); const set = (id, t) => { if (ch[id] === t) return; ch[id] = t; const e = R.getElementById(id); if (e) e.innerHTML = t; };
const dec = v => mode === 'month' ? 0 : (Math.abs(v) >= 100 ? 0 : (Math.abs(v) >= 10 ? 1 : 2)); const evu = v => Math.abs(v) >= 1000 ? { n: f(v / 1000, mode === 'year' ? 2 : 0), u: 'MWH' } : { n: f(v, v === 0 ? 0 : dec(v)), u: 'KWH' };
if (live) { set('big', d.Lc >= 1000 ? f(d.Lc / 1000, 1) : f(d.Lc, 0)); set('lbl', d.Lc >= 1000 ? 'KILOWATT' : 'WATT'); }
else {
const sg = a => a[0] + a[1] + a[2];
const q = evu(mode === 'month' ? sg(d.month) : (mode === 'year' ? sg(d.year) : sg(d.day)));
set('big', q.n); set('lbl', q.u);
}
const pvUse = d.live[0], gIn = d.live[2];
const dim = (id, on) => { const e = R.getElementById(id); if (e) e.classList.toggle('off', !on); };
const breakdown = (d[mode] || d.day);
const L3 = [breakdown[0], breakdown[2], breakdown[1]];
const lr = (a, t) => { const fl = a.map(v => Math.floor(v)), o = fl.slice();
const ord = a.map((v, i) => [v - fl[i], i]).sort((p, q) => q[0] - p[0]);
for (let i = 0; i < t - fl[0] - fl[1] - fl[2] && i < 3; i++) o[ord[i][1]]++;
return o; };
const s3 = L3[0] + L3[1] + L3[2], M3 = L3.map(v => v / 1000);
const kd = dec(s3), ksc = Math.pow(10, kd);
const LVk = lr(L3.map(v => v * ksc), Math.round(s3 * ksc)).map(v => v / ksc), LVm = lr(M3, Math.round(s3 / 1000)), LVm2 = lr(M3.map(v => v * 100), Math.round(s3 / 10));
if (!live) { const sv = LVk[0] + LVk[1] + LVk[2]; if (Math.abs(sv) < 1000) set('big', f(sv, sv === 0 ? 0 : kd)); }
const isYr = mode === 'year';
const allM = L3.every(v => Math.abs(v) >= 1000), anyM = L3.some(v => Math.abs(v) >= 1000);
const lv = i => isYr ? f(LVm2[i] / 100, 2) + '<small>MWh</small>'
: (allM ? f(LVm[i], 0) + '<small>MWh</small>'
: (anyM && Math.abs(L3[i]) >= 1000 ? f(M3[i], 0) + '<small>MWh</small>' : f(LVk[i], LVk[i] === 0 ? 0 : kd) + '<small>kWh</small>'));
if (live) {
set('lv1', this._pw(pvUse)); dim('li1', pvUse >= 20);
set('lv2', this._pw(gIn)); dim('li2', gIn >= 20);
} else {
set('lv1', lv(0)); dim('li1', L3[0] >= 0.05);
set('lv2', lv(1)); dim('li2', L3[1] >= 0.05);
}
const socV = Math.min(100, Math.max(0, d.soc || 0));
const chg = live && d.C > 40, dis = live && d.D > 40;
const bbt = R.getElementById('bbt'); if (bbt) bbt.style.opacity = chg ? '1' : '0';
set('k3', d.socAvailable ? f(socV, 0) + '<small>%</small>' : '\u2013');
const k3e = R.getElementById('k3'); if (k3e) k3e.style.color = this._pcol(socV);
set('k3l', 'BATTERIE' + (chg ? '<span class="kbolt">' + ICON.bo + '</span>' : ''));
const bEl = R.getElementById('li3');
if (bEl) bEl.classList.toggle('on', dis);
this._bShow = live ? (this._bOn ? d.D > 25 : d.D > 60) : (L3[2] >= 0.05);
if (live) this._bOn = this._bShow;
this._bm = chg ? 1 : (dis ? -1 : 0); this._bsoc = socV;
if (live) { const bpw = chg ? d.C : Math.max(0, d.D); set('lv3', this._pw(bpw)); dim('li3', this._bShow); }
else {
const bChgE = Math.max(0, mode === 'month' ? (d.bChgMon || 0) : (mode === 'year' ? (d.bChgYear || 0) : (d.bChgDay || 0)));
const bDisE = Math.max(0, mode === 'month' ? (d.bDisMon || 0) : (mode === 'year' ? (d.bDisYear || 0) : (d.bDisDay || 0)));
if (mode === 'month') {
const um = Math.max(bChgE, bDisE) >= 1000;
set('lv3', f(this._rndMin(bDisE / (um ? 1000 : 1), 0), 0) + '<small>' + (um ? 'MWh' : 'kWh') + '</small>');
} else {
set('lv3', this._enMode(bDisE, mode));
}
dim('li3', this._bShow);
}
set('allSt', 'LIVE');
set('a1', d.pvKnown ? this._pw(Math.max(0, d.pv)) : '\u2013'); set('a1s', d.pvKnown ? (d.pv > 20 ? 'Erzeugt' : 'Ruht') : '');
const nIn = Math.max(0, d.B), nOut = Math.max(0, d.E);
set('a3', d.gridKnown ? this._pw(nIn > 20 ? nIn : (nOut > 20 ? nOut : 0)) : '\u2013');
set('a3s', d.gridKnown ? (nIn > 20 ? 'Bezug' : (nOut > 20 ? 'Einspeisung' : 'Ausgeglichen')) : '');
const bAct = d.C > 40 ? d.C : (d.D > 40 ? d.D : 0);
set('a5l', 'BATTERIE' + (d.socAvailable ? ' (' + f(socV, 0) + '%)' : ''));
set('a5', d.batteryKnown ? this._pw(bAct) : '\u2013'); set('a5s', d.batteryKnown ? (d.C > 40 ? 'Lädt' : (d.D > 40 ? 'Entlädt' : 'Ruht')) : '');
set('a7', d.loadKnown ? this._pw(d.Lc) : '\u2013');
const kq = (id, v) => {
set(id, f(v, 0) + '<small>%</small>');
const e = R.getElementById(id); if (e) e.style.color = this._pcol(v);
};
const per = live ? 'JETZT' : (mode === 'month' ? 'MONAT' : (mode === 'year' ? 'JAHR' : 'HEUTE'));
const ptwS = R.getElementById('ptw'); if (ptwS) ptwS.className = 'ptabwrap ' + (this._ptab || 'all');
const ktEl = R.querySelector('.rw'); if (ktEl) ktEl.classList.toggle('nolive', !live);
set('k1l', 'AUTARKIE ' + per); set('k2l', 'SELBSTVERBRAUCH ' + per);
const pvE = live ? Math.max(0, d.pv) : (mode === 'month' ? d.mPv : (mode === 'year' ? d.yPv : d.pvDay));
set('k4l', live ? 'PV' : 'PV ' + per);
set('k4', live ? this._pw(pvE) : (mode === 'year' ? f(pvE / 1000, 2) + '<small>MWh</small>' : this._enMode(pvE, mode)));
const k4e = R.getElementById('k4'); if (k4e) k4e.style.color = 'var(--pl-pv)';
let aut = d.aut, slf = d.self;
if (live) {
aut = sum(d.live) > 0 ? Math.min(100, Math.max(0, (d.live[0]+d.live[1])/sum(d.live)*100)) : 0;
slf = d.pv > 20 ? Math.min(100, Math.max(0, (d.pv - Math.max(0, d.E)) / d.pv * 100)) : 0;
}
else if (mode === 'month') { const sM = d.month[0] + d.month[1] + d.month[2]; aut = sM > 0 ? Math.max(0, (sM - d.month[2]) / sM * 100) : 0; slf = d.mPv > 0 ? Math.max(0, (d.mPv - d.mF) / d.mPv * 100) : 0; }
else if (mode === 'year') { const sY = d.year[0] + d.year[1] + d.year[2]; aut = sY > 0 ? Math.max(0, (sY - d.year[2]) / sY * 100) : 0; slf = d.yPv > 0 ? Math.max(0, (d.yPv - d.ySell) / d.yPv * 100) : 0; }
else { const sD = d.day[0] + d.day[1] + d.day[2]; aut = sD > 0 ? Math.max(0, (sD - d.day[2]) / sD * 100) : 0; slf = d.pvDay > 0 ? Math.max(0, (d.pvDay - d.Fd) / d.pvDay * 100) : 0; }
kq('k1', aut); kq('k2', slf); this._kp = { aut, slf };
let top = null, tv = 0; (c.devices || []).forEach(x => { const s = this._h.states[x.entity], v = s ? this._uW(s.state, s.attributes && s.attributes.unit_of_measurement) : NaN; if (!isNaN(v) && v > tv) { tv = v; top = x; } });
const k5n = top && tv > 5 ? (top.name || 'Sonstiges') : ''; if (this._k5n !== k5n) { this._k5n = k5n; this._k5d = true; }
set('k5', top && tv > 5 ? this._pw(tv) : '\u2013'); set('k5s', top && tv > 5 ? escapeHTML(top.name || 'Sonstiges') : '&nbsp;');
const sdSv = live ? d.svNow : (mode === 'month' ? d.svMon : (mode === 'year' ? d.svYear : d.svDay));
const sdCost = live ? Math.max(0, d.B) / 1000 * d.price : (mode === 'month' ? d.mG * d.price : (mode === 'year' ? d.yBuy * d.price : d.Bd * d.price));
const sdFee = live ? Math.max(0, d.E) / 1000 * d.fv : (mode === 'month' ? d.feMon : (mode === 'year' ? d.feYear : d.feDay));
const sdU = live ? '\u20ac/h' : '\u20ac';
const sdF = v => (Math.abs(v) >= 100 ? f(v, 0) : f(v, 2)) + '<small>' + sdU + '</small>';
const sdFeedWins = sdFee > sdCost;
const tri = (dir, good) => dir === 0 ? '' : '<span class="tri ' + (dir > 0 ? 'up' : 'down') + '" style="color:' + (good ? 'var(--pl-ok)' : 'var(--pl-bad)') + '">' + (dir > 0 ? '▲' : '▼') + '</span>';
let sdDir = 0, sdCDir = 0;
if (mode === 'day' && this._d24) {
if (isFinite(this._d24.saved)) { const dd = (sdSv || 0) - this._d24.saved; if (Math.abs(dd) > 0.01) sdDir = dd > 0 ? 1 : -1; }
if (!sdFeedWins && isFinite(this._d24.cost)) { const dc = sdCost - this._d24.cost; if (Math.abs(dc) > 0.01) sdCDir = dc > 0 ? 1 : -1; }
}
set('sdL', d.hasPrice ? (sdF(sdSv || 0) + tri(sdDir, sdDir > 0)) : '\u2013');
set('sdRl', sdFeedWins ? 'VERG\u00dcTUNG' : 'NETZKOSTEN');
set('sdR', (!d.hasPrice && !d.hasFeed) ? '\u2013' : (sdF(sdFeedWins ? sdFee : sdCost) + (sdFeedWins ? '' : tri(sdCDir, sdCDir < 0))));
const sdLe = R.getElementById('sdL'); if (sdLe) sdLe.style.color = sdSv > 0.004 ? 'var(--pl-ok)' : '';
const sdRe = R.getElementById('sdR'); if (sdRe) sdRe.style.color = sdFeedWins ? (sdFee > 0.004 ? 'var(--pl-ok)' : '') : (sdCost > 0.004 ? 'var(--pl-bad)' : '');
const showEn = c.show_energy_values !== false;
let sdSavE = 0, sdRightE = 0, fdE = 0;
if (live) { sdSavE = d.svNowW; sdRightE = sdFeedWins ? Math.max(0, d.E) : Math.max(0, d.B); fdE = Math.max(0, d.E); }
else if (mode === 'month') { sdSavE = d.svMonE; sdRightE = sdFeedWins ? d.mF : d.mG; fdE = d.mF; }
else if (mode === 'year') { sdSavE = d.svYearE; sdRightE = sdFeedWins ? d.ySell : d.yBuy; fdE = d.ySell; }
else { sdSavE = d.svDayE; sdRightE = sdFeedWins ? d.Fd : d.Bd; fdE = d.Fd; }
const fmtSub = v => live ? this._pw(Math.max(0, v)) : this._enMode(Math.max(0, v), mode);
set('sdLs', (showEn && d.hasPrice) ? fmtSub(sdSavE) : '');
set('sdRs', (showEn && (sdFeedWins ? d.hasFeed : (d.hasPrice || d.hasFeed))) ? fmtSub(sdRightE) : '');
try {
let fdDir = 0;
if (mode === 'day' && this._d24 && isFinite(this._d24.feed)) { const dfd = sdFee - this._d24.feed; if (Math.abs(dfd) > 0.01) fdDir = dfd > 0 ? 1 : -1; }
set('fdl', 'EINSPEISEVERG\u00dcTUNG');
set('fdv', d.hasFeed ? (sdF(sdFee) + tri(fdDir, fdDir > 0)) : '\u2013');
set('fdw', (showEn && d.hasFeed) ? fmtSub(fdE) : '');
const fde = R.getElementById('fdv'); if (fde) fde.style.color = sdFee > 0.004 ? 'var(--pl-ok)' : '';
if (this._nlz !== (live ? 'l' : 'n')) { this._nlz = live ? 'l' : 'n'; }
} catch (e) { }
const pvP = Math.max(0, d.pv), nzI = Math.max(0, d.B), nzE = Math.max(0, d.E), nzV = Math.max(nzI, nzE);
set('pvBig', d.pvKnown ? this._pw(pvP) : '\u2013'); set('pvSt', d.pvKnown ? (pvP >= 20 ? 'Erzeugt' : 'Ruht') : '');
set('pvSub', '');
set('pvD', d.moneyKnown.day.pv ? this._en(d.pvDay) : '\u2013');
const strs = c.pv_strings || [];
for (let i = 0; i < 3; i++) {
const w = R.getElementById('psw' + (i + 1)); if (!w) continue;
if (i >= strs.length) { w.style.display = 'none'; continue; }
w.style.display = '';
set('ps' + (i + 1) + 'l', escapeHTML(String((strs[i] && strs[i].name) || ('String ' + (i + 1))).toUpperCase()));
set('ps' + (i + 1), Number.isFinite(d.str[i]) ? this._pw(Math.max(0,d.str[i])) : '\u2013');
}
const nzDir = nzI > 20 ? 'Bezug' : (nzE > 20 ? 'Einspeisung' : 'Ausgeglichen');
set('nzBig', d.gridKnown ? this._pw(nzV) : '\u2013'); set('nzSt', d.gridKnown ? nzDir : ''); set('nzSub', '');
set('nzD', d.moneyKnown.day.grd ? this._en(d.Bd, 1) : '\u2013');
set('nzF', d.moneyKnown.day.fee ? this._en(d.Fd, 1) : '\u2013');
set('nzC', d.moneyKnown.day.grd && d.hasPrice ? f(d.Bd * d.price, 2) + '<small>\u20ac</small>' : '\u2013');
set('nzE', d.moneyKnown.day.fee && d.hasFeed ? f(d.feDay, 2) + '<small>\u20ac</small>' : '\u2013');
const bsoc = Math.min(100, Math.max(0, d.soc || 0));
set('bst', escapeHTML((d.bStat || '\u2013').replace(/(\d)\.(\d)/g, '$1,$2')));
set('bsoc2', d.socAvailable ? f(bsoc, 0) + '<small>%</small>' : '\u2013');
const capWh = d.bCap > 0 ? d.bCap : (+c.battery_capacity || 0) * 1000, capK = capWh / 1000;
const etaC = d.socAvailable && d.batteryKnown ? this._etaClock(this._battEta(bsoc, d.C > 40 ? d.C : (d.D > 40 ? -d.D : 0))) : null;
set('bcapv', etaC ? 'bis ' + etaC : '');
set('bstored', capWh > 0 && d.socAvailable ? f(capK * bsoc / 100, 1) + '<small>kWh</small>' : '\u2013');
set('bpow', d.batteryKnown ? this._pw(d.C > 40 ? d.C : (d.D > 40 ? d.D : 0)) : '\u2013');
set('bchg', d.moneyKnown.day.charge ? this._en(d.bChg) : '\u2013'); set('bdis', d.moneyKnown.day.discharge ? this._en(d.bDis) : '\u2013');
const dah = this._ptab || 'all';
const dh = R.getElementById('dhdr');
if (dh) {
if (dah === 'ba') dh.innerHTML = d.socAvailable ? f(bsoc, 0) + '<small>%</small>' : '\u2013';
else { const pw = dah === 'pv' ? Math.max(0, d.pv) : (dah === 'nz' ? Math.max(0, d.B, d.E) : d.Lc); const ok=dah==='pv'?d.pvKnown:dah==='nz'?d.gridKnown:d.loadKnown; dh.innerHTML = ok ? this._pw(pw) : '\u2013'; }
}
const ao = d.algSt && d.algSt.attributes ? d.algSt.attributes.options : null;
const bo = d.bkpSt && d.bkpSt.attributes ? d.bkpSt.attributes.options : null;
this._pills('alg', c.charge_mode, ao, d.algSt && d.algSt.state || '', { battery_care: 'Pflege', fast_charge: 'Schnell', weather_forecast: 'Prognose' });
this._pills('bkp', c.backup_mode, bo, d.bkpSt && d.bkpSt.state || '', { on: 'Ein', simple: 'Einfach', off: 'Aus' });
if (sec0 === 'money') this._uiMoney(R, set, f, d);
if (sec0 === 'ring') { if (this._k5d) { this._k5d = false; if (this._satFn) this._satFn(); } this._arcs(); const sm = R.getElementById('ringsum'); if (sm) { const tx = id => { const e = R.getElementById(id); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }; const pr = []; const pvT = T('Photovoltaik'), grT = T('Netz'), baT = T('Batterie'); if (live) { pr.push(pvT + ' ' + tx('lv1'), grT + ' ' + tx('lv2')); if (this._bShow) pr.push(baT + ' ' + tx('lv3')); } else { pr.push(pvT + ' ' + tx('lv1'), grT + ' ' + tx('lv2'), baT + ' ' + (tx('agl3b') || tx('lv3'))); } pr.push(T('Hausverbrauch') + ' ' + tx('big') + ' ' + tx('lbl'));
 const extra = []; if (tx('sdL')) extra.push(T('Gespart') + ' ' + tx('sdL')); if (tx('sdR')) extra.push(T('Kosten') + ' ' + tx('sdR')); if (tx('k1')) extra.push(T('Autarkie') + ' ' + tx('k1')); if (tx('k2')) extra.push(T('Selbstverbrauch') + ' ' + tx('k2'));
 sm.textContent = T(({ live: 'Live', day: 'Tag', month: 'Monat', year: 'Jahr' }[mode] || mode)) + ': ' + pr.concat(extra).join(', ') + '.'; } }
this._uiSun(R);
}
_moneyPrice(ref) {
if (typeof ref === 'number') return Number.isFinite(ref) ? ref : null;
if (typeof ref !== 'string' || !ref.trim()) return null;
const s = this._h && this._h.states && this._h.states[ref];
const v = s ? s.state : ref;
if (v == null || String(v).trim() === '') return null;
const p = Number(v); if (!Number.isFinite(p)) return null;
const u = String(s && s.attributes && s.attributes.unit_of_measurement || '').toLowerCase().replace(/\s/g, '');
if (!u || /^(€|eur)\/kwh$/.test(u)) return p;
if (/^(ct|c|¢|cent|eurct|eurocent)\/kwh$/.test(u)) return p / 100;
if (/^(€|eur)\/mwh$/.test(u)) return p / 1000;
if (/^(€|eur)\/wh$/.test(u)) return p * 1000;
return null;
}
_moneyScale(ref, live) {
const st = typeof ref === 'string' && this._h && this._h.states && this._h.states[ref];
const u = String(st && st.attributes && st.attributes.unit_of_measurement || '').toLowerCase().replace(/\s/g,'');
if (!u || (live ? /^(€|eur)\/h$/ : /^(€|eur)$/).test(u)) return 1;
if ((live ? /^(ct|cent|¢)\/h$/ : /^(ct|cent|¢)$/).test(u)) return 0.01;
return null;
}
_moneyAmount(ref, live) {
const st=typeof ref==='string'&&this._h?.states?.[ref];const v=finiteNumber(st?st.state:ref),scale=this._moneyScale(ref,live);return v===null||scale===null?null:v*scale;
}
_uiMoney(R, set, f, d) {
const eur = (v, u) => f(v, 2) + '<small>' + u + '</small>';
const km = this._km || 'live', ku = km === 'live' ? '\u20ac/h' : '\u20ac';
R.querySelectorAll('#kseg button').forEach(x => x.classList.toggle('on', x.dataset.k === km));
let gcost, ksv, kfe, savE, feeE, cstE;
if (km === 'gesamt') {
const Q = this._Y; const tb = Q && Q.buy ? d.buyTotE : null;
ksv = d.svTot; kfe = d.feTot; savE = d.svTotE; feeE = d.feTotE; cstE = d.buyTotE;
if (tb === null) { if (!this._yg) { this._yg = 1; this._year(); } gcost = null; } else gcost = tb * d.price;
} else {
gcost = (km === 'live' ? Math.max(0, d.B) / 1000 : (km === 'day' ? d.Bd : (km === 'month' ? d.mG : d.yBuy))) * d.price;
ksv = km === 'live' ? d.svNow : (km === 'day' ? d.svDay : (km === 'month' ? d.svMon : d.svYear));
kfe = km === 'live' ? d.feNow : (km === 'day' ? d.feDay : (km === 'month' ? d.feMon : d.feYear));
if (km === 'live') { savE = d.svNowW; feeE = Math.max(0, d.E); cstE = Math.max(0, d.B); }
else if (km === 'day') { savE = d.svDayE; feeE = d.Fd; cstE = d.Bd; }
else if (km === 'month') { savE = d.svMonE; feeE = d.mF; cstE = d.mG; }
else { savE = d.svYearE; feeE = d.ySell; cstE = d.yBuy; }
}
const ready = d.available && km in d.available ? d.available[km] !== false : km === 'live' || (km === 'day' ? !!(this._dmd || this._c.day) : km === 'month' ? !!(this._dmm || this._c.month) : !!this._Y);
const known = d.moneyKnown && d.moneyKnown[km];
const suffix = km === 'live' ? 'now' : km === 'gesamt' ? 'total' : km;
const explicitSav = this._moneyAmount(this._c['cost_saved_' + suffix], km === 'live');
const explicitFee = this._moneyAmount(this._c['feed_in_' + suffix], km === 'live');
if (explicitSav !== null) ksv = explicitSav;
if (explicitFee !== null) kfe = explicitFee;
const savReady = explicitSav !== null || (ready && d.hasPrice && (!known || known.sav !== false));
const feeReady = explicitFee !== null || (ready && d.hasFeed && (!known || known.fee !== false));
const cstReady = ready && d.hasPrice && gcost !== null && (!known || known.grd !== false);
const kbal = savReady && feeReady && cstReady ? ksv + kfe - gcost : null;
set('kSav', savReady ? eur(ksv, ku) : '\u2013'); set('kFee', feeReady ? eur(kfe, ku) : '\u2013');
set('kCst', cstReady ? eur(gcost, ku) : '\u2013');
const showEn = this._c.show_energy_values !== false;
const fmtE = v => km === 'live' ? this._pw(Math.max(0, v)) : this._en(Math.max(0, v), (km === 'year' || km === 'gesamt') ? 1 : 0);
set('kSavU', (showEn && savReady && explicitSav === null) ? fmtE(savE) : '');
set('kFeeU', (showEn && feeReady && explicitFee === null) ? fmtE(feeE) : '');
set('kCstU', (showEn && cstReady) ? fmtE(cstE) : '');
set('kbal', kbal === null ? '\u2013' : (kbal >= 0 ? '+' : '\u2212') + f(Math.abs(kbal), 2) + '<small>' + ku + '</small>');
const kbe = R.getElementById('kbal'); if (kbe) kbe.style.color = kbal === null ? 'var(--secondary-text-color)' : (kbal >= 0 ? 'var(--pl-ok)' : 'var(--pl-bad)');
this._cmpNow = { km, sav: savReady ? ksv : null, fee: feeReady ? kfe : null, grd: cstReady ? gcost : null, bal: kbal };
this._cmpRender();
this._cmpFetch(km);
const kcalb = R.getElementById('kcalb');
if (kcalb) kcalb.textContent = ({ live: 'Jetzt \u00b7 Aufteilung der Last', day: 'Bilanz \u00b7 pro Stunde', month: 'Bilanz \u00b7 pro Tag', year: 'Bilanz \u00b7 pro Monat', gesamt: 'Bilanz \u00b7 pro Jahr' })[km] || 'Bilanz';
if (this._kcD && this._kcD.km === km && this._kcD.estimated) this._kcEstimateLabel();
this._kcLoad(km);
}
_uiSun(R) {
const c = this._c; if (!c || !R) return;
const sun = this._h.states[c.sun || 'sun.sun'], ssp = R.querySelector('#sun span');
if (sun && ssp) {
const up = sun.state === 'above_horizon', iso = up ? sun.attributes.next_setting : sun.attributes.next_rising;
const tm = iso ? new Date(iso).toLocaleTimeString(this._loc(), { hour: '2-digit', minute: '2-digit' }) : '';
R.querySelector('#sun span').textContent = up ? 'SONNENUNTERGANG' : 'SONNENAUFGANG';
R.querySelector('#sun b').textContent = tm;
const si = R.querySelector('#sun svg'); if (si) si.style.color = up ? 'var(--pl-pv)' : 'var(--secondary-text-color)';
}
}
async _cmpDay() {
if (this._dayBusy) return;
const c = this._c, h = this._h;
if (!h || !c || this._mode !== 'day') return;
if (this._d24 && Date.now() - this._d24.at < 180000 && (isFinite(this._d24.saved) || isFinite(this._d24.cost))) return;
if (this._dayT && Date.now() - this._dayT < 30000) return;
this._dayBusy = true;
const at = Date.now() - 24 * 3600e3;
const price = (this._d && this._d.price) || parseFloat((h.states[c.price] || {}).state) || 0;
const fvp = (this._d && this._d.fv) || 0;
const out = { at: Date.now(), saved: NaN, cost: NaN, feed: NaN };
try {
const ids = [c.day && c.day.pv, c.day && c.day.feed, c.battery_charge, c.day && c.day.batt_discharge, c.day && c.day.grid].filter(Boolean);
if (ids.length) {
const res = await this._valsAt(ids, [at]);
const o = (res && res[0] && res[0].v) || {};
const gv = id => (id && o[id] !== undefined ? (parseFloat(o[id]) || 0) * this._escale(id) : 0);
if (c.day && (c.day.pv || c.day.feed)) out.saved = Math.max(0, gv(c.day.pv) - gv(c.day.feed) - gv(c.battery_charge) + gv(c.day.batt_discharge)) * price;
if (c.day && c.day.grid && o[c.day.grid] !== undefined) out.cost = gv(c.day.grid) * price;
if (c.day && c.day.feed && o[c.day.feed] !== undefined) out.feed = gv(c.day.feed) * fvp;
}
} catch (e) { }
if (!isFinite(out.saved) || !isFinite(out.cost) || !isFinite(out.feed)) {
try {
const sb = await this._cmpDayStats(price, fvp);
if (!isFinite(out.saved) && isFinite(sb.saved)) out.saved = sb.saved;
if (!isFinite(out.cost) && isFinite(sb.cost)) out.cost = sb.cost;
} catch (e) { }
}
this._dayT = (isFinite(out.saved) || isFinite(out.cost)) ? 0 : Date.now();
this._d24 = out; this._ui();
this._dayBusy = false;
}
async _cmpDayStats(price, fvp) {
const c = this._c, h = this._h;
if (!c || !h || !price) return {};
if (!c.day && !this._dmd) return {};
const y = c.year || {};
const arr = x => Array.isArray(x) ? x.filter(Boolean) : (x ? [x] : []);
const pvIds = arr(y.pv), buyId = y.buy, sellId = y.sell, chgId = y.charge, disId = y.discharge;
const ids = [...pvIds, buyId, sellId, chgId, disId].filter(Boolean);
if (!ids.length) return {};
const now = new Date();
const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
const end = new Date(now.getTime() - 24 * 3600e3);
let r = {};
try {
r = await h.callWS({ type: 'recorder/statistics_during_period', start_time: start.toISOString(), end_time: end.toISOString(), statistic_ids: ids, period: 'hour', types: ['change'] });
} catch (e) { return {}; }
const sum = id => (id && r[id] ? r[id].reduce((a, x) => a + (isFinite(x.change) ? x.change : 0), 0) * this._escale(id) : 0);
const pv = pvIds.reduce((a, id) => a + sum(id), 0);
const out = {};
if (c.day && c.day.pv) out.saved = Math.max(0, sum(c.day.pv) - sum(c.day.feed) - sum(c.battery_charge) + sum(c.day.batt_discharge)) * price;
else if (pvIds.length || sellId) out.saved = Math.max(0, pv - sum(sellId) - sum(chgId) + sum(disId)) * price;
const gridId = (c.day && c.day.grid) || buyId;
if (gridId) out.cost = sum(gridId) * price;
if (sellId) out.feed = sum(sellId) * (fvp || 0);
return out;
}
async _valsAt(ids, stamps) {
const h = this._h;
return Promise.all(stamps.map(async s => {
const ts = +s, o = { at: ts, v: {} };
const from = new Date(ts - 6 * 3600e3), to = new Date(ts);
try {
const r = await h.callWS({ type: 'history/history_during_period', start_time: from.toISOString(), end_time: to.toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true });
ids.forEach(id => {
const arr = r && r[id]; if (!arr || !arr.length) return;
for (let k = arr.length - 1; k >= 0; k--) {
const lu = arr[k].lu ? arr[k].lu * 1000 : 0;
if (lu <= ts + 60000) { const v = parseFloat(arr[k].s); if (isFinite(v)) { o.v[id] = v; break; } }
}
if (o.v[id] === undefined) { const v = parseFloat(arr[arr.length - 1].s); if (isFinite(v)) o.v[id] = v; }
});
} catch (e) { }
const miss = ids.filter(id => o.v[id] === undefined);
if (miss.length) {
try {
const r2 = await h.callWS({ type: 'recorder/statistics_during_period', start_time: from.toISOString(), end_time: to.toISOString(), statistic_ids: miss, period: 'hour', types: ['state'] });
miss.forEach(id => {
const arr = r2 && r2[id]; if (!arr || !arr.length) return;
for (let k = arr.length - 1; k >= 0; k--) {
if ((arr[k].start || 0) <= ts) { const v = parseFloat(arr[k].state); if (isFinite(v)) { o.v[id] = v; break; } }
}
});
} catch (e) { }
}
return o;
}));
}
async _cmpFetch(km) {
const c = this._c, h = this._h; if (!c || !h) return;
if (km === 'gesamt') return;
if (km === 'year' && !this._Y && !this._yg) { this._yg = 1; this._year(); }
const now = new Date(), key = km + '|' + now.toISOString().slice(0, 13) + '|' + (this._Y ? 'Y' : '-') + '|' + (this._d && this._d.hasPrice ? this._d.price : 'none');
if (this._cmpK === key || this._cmpP) return;
const svE = km === 'live' ? c.cost_saved_now : km === 'day' ? c.cost_saved_day : km === 'month' ? c.cost_saved_month : km === 'year' ? c.cost_saved_year : c.cost_saved_total;
const feE = km === 'live' ? c.feed_in_now : km === 'day' ? c.feed_in_day : km === 'month' ? c.feed_in_month : km === 'year' ? c.feed_in_year : c.feed_in_total;
const grE = km === 'live' ? (c.grid||c.grid_import) : km === 'day' ? (c.day && c.day.grid) : km === 'month' ? (c.month && c.month.grid) : (c.year && c.year.buy);
const grIds=recordedRefs(grE),svIds=recordedRefs(svE),feIds=recordedRefs(feE);
if (!svIds||!feIds) return;
this._cmpK = key; this._cmpP = true;
const price = (this._d && this._d.price) || 0;
const back = (k, n) => { const x = new Date(now); if (k === 'day') { x.setDate(x.getDate() - (n || 1)); return x; } const d=x.getDate(); x.setDate(1); if (k === 'month') x.setMonth(x.getMonth() - (n || 1)); else x.setFullYear(x.getFullYear() - (n || 1)); x.setDate(Math.min(d, new Date(x.getFullYear(), x.getMonth()+1, 0).getDate())); return x; };
const pTs = (km === 'live' || km === 'day') ? back('day') : km === 'month' ? back('month') : back('year');
const yTs = km === 'year' ? back('year', 2) : back('year');
const ids=[...new Set([...svIds,...feIds,...(km==='year'?[]:grIds||[])])];
try {
const rs = await this._valsAt(ids, [pTs, yTs]), P = rs[0] || { v: {} }, Q = rs[1] || { v: {} };
const val = (o, id) => (o && o.v && o.v[id] !== undefined ? o.v[id] : null);
const currency=(o,id)=>{const v=val(o,id),scale=this._moneyScale(id,km==='live');return v===null||scale===null?null:v*scale;};
const pack = (s, f, g) => ({ sav: s, fee: f, grd: g, bal: (s !== null && f !== null && g !== null) ? s + f - g : null });
let gp = null, gy = null;
if (km === 'year') {
const yy = now.getFullYear();
const ytd = n => { const W = this._Y; if (!W || !W.buy || !W.buy.yr) return null; const Z = W.buy.yr[n]; return Z ? (Z.ytd || 0) : null; };
const a = ytd(yy - 1), b = ytd(yy - 2);
gp = a === null ? null : a * price; gy = b === null ? null : b * price;
} else {
const gv = o => { if (!grE) return null; const g = val(o, grE); if (g === null) return null; if (!this._d || !this._d.hasPrice) return null;
const unit = ((h.states[grE] || {}).attributes || {}).unit_of_measurement;
return km === 'live' ? Math.max(0, this._uW(g, unit)) / 1000 * price : g * this._escale(grE) * price; };
gp = gv(P); gy = gv(Q);
}
this._cmpC = { km: km, prev: pack(currency(P, svE), currency(P, feE), gp), y1: pack(currency(Q, svE), currency(Q, feE), gy) };
this._ui();
} catch (e) { this._cmpK = null; }
this._cmpP = false;
}
_cmpRender() {
const R = this.shadowRoot, N = this._cmpNow, C = this._cmpC;
if (!R || !N) return;
const km = N.km, f = (v, d) => this._f(v, d);
if (km === 'gesamt') {
const D = this._kcD, n = D && D.sav ? D.sav.length : 0;
const avg = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
const row = (id, arr) => {
const e = R.getElementById(id); if (!e) return;
if (!n) { e.innerHTML = ''; return; }
e.innerHTML = '<div><b class="eq">\u00d8 ' + f(avg(arr), 0) + '</b><small>\u20ac/JAHR</small><span class="lb">' + n + (n === 1 ? ' JAHR' : ' JAHRE') + '</span></div>';
};
row('cSav', D && D.sav || []); row('cFee', D && D.fee || []); row('cCst', D && D.grd || []);
return;
}
const lab = ({ live: 'GESTERN', day: 'GESTERN', month: 'VORMONAT', year: 'VORJAHR', gesamt: 'VORJAHR' })[km] || 'VORHER';
const lab2 = km === 'year' ? 'VOR 2 JAHREN' : 'LETZTES JAHR';
const un = km === 'live' ? '\u20AC/h' : '\u20AC';
const line = (cur, prev, high, label) => {
if (cur === null || cur === undefined || prev === null || prev === undefined || !isFinite(cur) || !isFinite(prev)) return '';
const dl = cur - prev, flat = Math.abs(dl) < 0.005;
const good = flat ? 0 : ((dl > 0) === !!high ? 1 : -1);
const cls = good > 0 ? 'up' : good < 0 ? 'dn' : 'eq';
return '<div><b class="' + cls + '">' + (flat ? '\u2013' : (dl > 0 ? '+' : '\u2212')) + ' ' + f(Math.abs(dl), 2) + '</b><small>' + un + '</small><span class="lb">' + label + '</span></div>';
};
const put = (id, cur, k, high) => {
const e = R.getElementById(id); if (!e) return;
if (!C || C.km !== km) { e.innerHTML = ''; return; }
e.innerHTML = line(cur, C.prev[k], high, lab) + (km === 'gesamt' ? '' : line(cur, C.y1[k], high, lab2));
};
put('cSav', N.sav, 'sav', true);
put('cFee', N.fee, 'fee', true);
put('cCst', N.grd, 'grd', false);
}
_kLive(show) {
const R = this.shadowRoot; if (!R) return;
const cv = R.getElementById('kcv'), lv = R.getElementById('klv'), lg = R.querySelector('.kleg'), ld = R.getElementById('kld');
if (ld && show) ld.style.display = 'none';
if (show) { this._kHover = null; const kt = R.getElementById('kctip'); if (kt) kt.classList.remove('on'); }
if (cv) cv.style.display = show ? 'none' : '';
if (lv) lv.style.display = show ? 'flex' : 'none';
if (lg) lg.style.display = show ? 'none' : '';
if (!show || !lv) return;
const d = this._d; if (!d) return;
const a = d.live || [0, 0, 0], t = a[0] + a[1] + a[2];
if (!(t > 1)) { lv.innerHTML = '<div class="klvemp">' + T('Momentan keine Last') + '</div>'; return; }
const cols = [this._hex ? this._hex.pvViv : '#ffa726', this._hex ? this._hex.batt : '#26a69a', this._hex ? this._hex.grid : '#4d8dff'], names = [T('PV'), T('Batterie'), T('Netz')];
const pc = a.map(x => Math.round(x / t * 100));
lv.innerHTML = '<div class="klvbar" role="img" aria-label="' + T('Aufteilung der Last') + ': ' + a.map((x, i) => names[i] + ' ' + pc[i] + ' %').join(', ') + '">' + a.map((x, i) => '<i style="width:' + (x / t * 100) + '%;background:' + cols[i] + '"></i>').join('') + '</div>' +
'<div class="klvleg">' + a.map((x, i) => '<span><b style="background:' + cols[i] + '"></b>' + names[i] + ' ' + pc[i] + '%</span>').join('') + '</div>';
}
async _kcLoad(km) {
const c = this._c, h = this._h;
if (km === 'live') { this._kLive(true); return; }
this._kLive(false);
if (!c || !h) return;
const key = 'k' + km + '|' + Math.floor(Date.now() / 36e5) + '|' + (this._d && this._d.hasPrice ? this._d.price : 'none') + '|' + (this._d && this._d.hasFeed ? this._d.fv : 'none');
if (this._kcKm !== km) { this._kcKm = km; this._kcD = null; this._kAnimReq = false; this._kdraw(); }
if (this._kcK === key) { if (this._kAnimReq) this._kdraw(); return; }
if (this._kcQ === key) return;
this._kcQ = key;
const svE = c.cost_saved_day, feE = c.feed_in_day;
const grE = km === 'month' ? (c.month && c.month.grid) : (km === 'year' || km === 'gesamt') ? (c.year && c.year.buy) : (c.day && c.day.grid);
const svIds=recordedRefs(svE),feIds=recordedRefs(feE),grIds=recordedRefs(grE),valid=svIds?.length===1&&feIds?.length===1&&grIds&&this._moneyScale(svE,false)!==null&&this._moneyScale(feE,false)!==null;
if (!valid && this._d && this._d.hasPrice && this._d.hasFeed) { await this._kcEnergy(km,key); return; }
if (!valid || !this._d || !this._d.hasPrice) {
this._kcQ = null; this._kcK = null; this._kcD = { km, v: [], lb: [], sav: [], fee: [], grd: [] }; this._kAnimReq = false; this._kdraw(); this._cmpRender(); return;
}
const price = this._d.price;
const now = new Date();
let per = 'hour', from = new Date(now.getFullYear(), now.getMonth(), now.getDate());
if (km === 'live') from = new Date(+now - 24 * 36e5);
else if (km === 'month') { per = 'day'; from = new Date(now.getFullYear(), now.getMonth(), 1); }
else if (km === 'year') { per = 'month'; from = new Date(now.getFullYear(), 0, 1); }
else if (km === 'gesamt') { per = 'month'; from = new Date(statisticStartYear(c.year,now),0,1); }
if (this._kcKm !== km) { this._kcKm = km; this._kcD = null; this._kdraw(); }
try {
const ids=[...new Set([svE,feE,...grIds])];
const r = await h.callWS({ type: 'recorder/statistics_during_period', start_time: from.toISOString(), end_time: now.toISOString(), statistic_ids: ids, period: per, types: ['change'] });
if (!ids.every(id => (r[id] || []).some(x => x.change != null && Number.isFinite(Number(x.change))))) {
if (this._d && this._d.hasPrice && this._d.hasFeed && this._km === km && this._kcQ === key) { await this._kcEnergy(km,key); return; }
if (this._km === km && this._kcQ === key) { this._kcD = {km, v: [], lb: [], sav: [], fee: [], grd: []}; this._kAnimReq = false; this._kdraw(); this._cmpRender(); } if (this._kcQ === key) this._kcQ = null; return;
}
const exact = new Map(), rows = new Map();
for (const id of ids) for (const x of (r[id] || [])) {
const t=+new Date(x.start);
if (!Number.isFinite(t) || x.change == null || !Number.isFinite(Number(x.change))) continue;
const o=exact.get(t)||new Map();
o.set(id,(o.get(id)||0)+Number(x.change)); exact.set(t,o);
}
for (const [t,o] of [...exact].sort((a,b)=>a[0]-b[0])) {
if (!ids.every(id=>o.has(id))) continue;
const k=km==='gesamt'?new Date(t).getFullYear():t, sum=rows.get(k)||{sav:0,fee:0,grd:0};
sum.sav+=o.get(svE)*this._moneyScale(svE,false);sum.fee+=o.get(feE)*this._moneyScale(feE,false);sum.grd+=grIds.reduce((total,id)=>total+o.get(id)*this._escale(id),0)*price; rows.set(k,sum);
}
const v=[],lb=[],yv={sav:[],fee:[],grd:[]};
for (const [t,o] of rows) {
const dt=new Date(t);
v.push(o.sav+o.fee-o.grd);
lb.push(km==='live'||km==='day'?dt.getHours():km==='month'?dt.getDate():km==='year'?new Intl.DateTimeFormat(this._loc(),{month:'short'}).format(dt):String(t));
yv.sav.push(o.sav);yv.fee.push(o.fee);yv.grd.push(o.grd);
}
if (this._km !== km || this._kcQ !== key) { if (this._kcQ === key) this._kcQ = null; return; }
this._kcK = key;
this._kcD = { km: km, v: v, lb: lb, price: price, sav: yv.sav, fee: yv.fee, grd: yv.grd };
this._cmpRender();
this._kdraw();
} catch (e) { if (this._km === km && this._kcQ === key) { this._kcD = { km: km, v: [], lb: [], price: price || 0, sav: [], fee: [], grd: [] }; this._kAnimReq = false; this._kdraw(); this._cmpRender(); } }
if (this._kcQ === key) this._kcQ = null;
}
async _kcEnergy(km,key) {
const c = this._c, h = this._h, d = this._d, y = c.year || {};
const empty = () => ({km, v: [], lb: [], sav: [], fee: [], grd: []});
const complete = obj => {
if (this._km !== km || this._kcQ !== key) return;
this._kcD = obj; this._kcK = key; this._kcQ = null; this._kAnimReq = false;
if (obj.estimated) this._kcEstimateLabel();
this._cmpRender(); this._kdraw();
};
const pvIds = (Array.isArray(y.pv) ? y.pv : [y.pv]).filter(Boolean);
const batteryPresent = !!(c.battery || c.battery_in || c.battery_out || y.charge || y.discharge);
if (!pvIds.length || !y.buy || !y.sell || (batteryPresent && (!y.charge || !y.discharge))) { complete(empty()); return; }
const ids = [...new Set([...pvIds,y.buy,y.sell,y.charge,y.discharge].filter(Boolean))];
const now = new Date();
const from = km === 'day' ? new Date(now.getFullYear(),now.getMonth(),now.getDate()) :
km === 'month' ? new Date(now.getFullYear(),now.getMonth(),1) :
km === 'year' ? new Date(now.getFullYear(),0,1) : new Date(statisticStartYear(y,now),0,1);
const per = km === 'day' ? 'hour' : km === 'month' ? 'day' : 'month';
try {
const r = await h.callWS({type:'recorder/statistics_during_period', start_time:from.toISOString(),end_time:now.toISOString(),statistic_ids:ids,period:per,types:['change']});
const rows = new Map();
for (const id of ids) for (const x of (r && r[id] || [])) {
if (!x || x.change == null || x.change === '' || !Number.isFinite(Number(x.change)) || !Number.isFinite(this._escale(id))) continue;
const t = typeof x.start === 'number' || /^\d+$/.test(x.start) ? Number(x.start) : Date.parse(x.start); if (!Number.isFinite(t) || t < +from || t > +now) continue;
const row = rows.get(t) || new Map();
row.set(id, (row.get(id) || 0) + Number(x.change) * this._escale(id)); rows.set(t,row);
}
const groups = new Map();
for (const [t,row] of [...rows].sort((a,b)=>a[0]-b[0])) {
if (!ids.every(id=>row.has(id))) continue;
const s = id => Math.max(0,row.get(id) || 0);
const p = pvIds.reduce((a,id)=>a+s(id),0), buy = s(y.buy), sell = s(y.sell), chg = s(y.charge), dis = s(y.discharge);
const house = Math.max(0,p+buy-sell-chg+dis);
const dt = new Date(t), g = km === 'gesamt' ? dt.getFullYear() : t;
const out = groups.get(g) || {savE:0,feedE:0,gridE:0};
out.savE += house-buy; out.feedE += sell; out.gridE += buy; groups.set(g,out);
}
const v=[],lb=[],sav=[],fee=[],grd=[];
for (const [t,o] of groups) {
const dt = new Date(t), sa = Math.max(0,o.savE)*d.price, fe = o.feedE*d.fv, gr = o.gridE*d.price;
sav.push(sa);fee.push(fe);grd.push(gr);v.push(sa+fe-gr);
lb.push(km==='day' ? dt.getHours() : km==='month' ? dt.getDate() : km==='year' ? new Intl.DateTimeFormat(this._loc(),{month:'short'}).format(dt) : String(t));
}
complete({km,v,lb,sav,fee,grd,price:d.price,estimated:v.length>0});
} catch (_) { complete(empty()); }
}
_kcEstimateLabel() {
const R=this.shadowRoot, el=R&&R.getElementById('kcalb');
if (!el || (el.textContent || '').includes('≈')) return;
el.textContent += resolveLang(this._c,this._h)==='en' ? ' · ≈ Current tariff' : ' · ≈ Aktueller Tarif';
}
_kAnimate() {
 const D = this._kcD; if (!D || !D.v || !D.v.length) { this._kAnimReq = true; return; }
 this._kAnimReq = false;
 if (this._kAnimRaf) { try { cancelAnimationFrame(this._kAnimRaf); } catch (e) {} this._kAnimRaf = 0; }
 if (plSegReduce() || document.hidden) { this._kdraw(1); return; }
 this._kdraw(0);
 const R = this.shadowRoot, cv = R && R.getElementById('kcv'), box = cv && cv.parentElement;
 const S = box && box._plKScene; if (!S) return;
 const dur = 1200, t0 = performance.now();
 const ease = p => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
 const step = ts => {
  const p = Math.min(1, Math.max(0, (ts - t0) / dur));
  this._kFrame(S, ease(p));
  if (p < 1) this._kAnimRaf = requestAnimationFrame(step);
  else { this._kAnimRaf = 0; this._kFrame(S, 1); }
 };
 this._kAnimRaf = requestAnimationFrame(step);
}
_kFrame(S, prog) {
 const g = S.cv.getContext('2d'); if (!g) return;
 const p = Math.max(0, Math.min(1, prog));
 g.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
 g.clearRect(0, 0, S.w, S.hh);
 g.drawImage(S.base, 0, 0, S.w, S.hh);
 const D = S.D, n = S.n, zy = S.zy, ph = S.ph, span = S.span, ox = S.ox, bw = S.bw, gap = S.gap;
 const growAt = i => { if (p >= 1) return 1; const q = Math.max(0, Math.min(1, (p - (i / Math.max(1, n)) * 0.22) / 0.78)); return 1 - Math.pow(1 - q, 3); };
 for (let i = 0; i < n; i++) {
  const x = D.v[i]; if (!isFinite(x) || Math.abs(x) < 0.005) continue;
  const grow = growAt(i); if (grow <= 0.001) continue;
  const hgt = Math.max(1, Math.abs(x) / span * ph) * grow;
  const px = ox + i * (bw + gap);
  g.fillStyle = x >= 0 ? S.cOk : S.cBad;
  g.beginPath();
  if (x >= 0) g.rect(px, zy - hgt, bw, hgt); else g.rect(px, zy, bw, hgt);
  g.fill();
 }
 const hi = this._kHover;
 if (hi !== null && hi !== undefined) {
  const xv = D.v[hi], growH = growAt(hi);
  if (growH > 0.001) {
   const px = ox + hi * (bw + gap), hgt = Math.max(1, Math.abs(xv) / span * ph) * growH;
   g.strokeStyle = S.hcolor; g.lineWidth = 1.5; g.setLineDash([]);
   const yy = xv >= 0 ? zy - hgt : zy;
   g.strokeRect(px - 1.5, yy - 1.5, bw + 3, hgt + 3);
  }
 }
}
_kdraw(animP) {
 const R = this.shadowRoot; if (!R) return;
 const cv = R.getElementById('kcv'); if (!cv) return;
 const box = cv.parentElement; if (!box) return;
 const isAnimP = typeof animP === 'number';
 if (!isAnimP) {
  if (this._kAnimRaf) { try { cancelAnimationFrame(this._kAnimRaf); } catch (e) {} this._kAnimRaf = 0; }
  if (this._kAnimReq && this._kcD && this._kcD.v && this._kcD.v.length) { this._kAnimate(); return; }
 }
 const prog = isAnimP ? Math.max(0, Math.min(1, animP)) : 1;
 const w = Math.floor(box.clientWidth), hh = Math.floor(box.clientHeight);
 if (!w || !hh) return;
 const dpr = window.devicePixelRatio || 1;
 const cw = Math.round(w * dpr), ch = Math.round(hh * dpr);
 if (cv.width !== cw) cv.width = cw;
 if (cv.height !== ch) cv.height = ch;
 const g = cv.getContext('2d'); if (!g) return;
 g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, hh);
 const D = this._kcD;
 const kmNow = this._km || 'live';
 const ld = R.getElementById('kld');
 if (ld) { const loaded = !!(D && D.km === kmNow), hasV = !!(loaded && D.v && D.v.length); if (kmNow === 'live' || hasV) ld.style.display = 'none'; else { ld.textContent = loaded ? T('Keine Daten verfügbar') : T('Daten werden geladen \u2026'); ld.style.display = ''; } }
 const tipE = R.getElementById('kctip');
 if (!D || !D.v || !D.v.length) { if (tipE) tipE.classList.remove('on'); this._kL = null; box._plKScene = null; return; }
 cv.setAttribute('role', 'img');
 if (this._kHover !== null && this._kHover !== undefined && (this._kHover < 0 || this._kHover >= D.v.length)) this._kHover = null;
 const cs = getComputedStyle(this);
 const sec = (cs.getPropertyValue('--secondary-text-color') || '').trim() || '#8a8a8a';
 const divc = (cs.getPropertyValue('--divider-color') || '').trim() || 'rgba(128,128,128,.28)';
 const baseFs = parseFloat(getComputedStyle(document.documentElement).fontSize) || parseFloat(cs.fontSize) || 16; const fsp = Math.max(12, Math.round(baseFs * 0.8));
 const fmtY = v => this._f(v, Math.abs(v) >= 10 ? 1 : 2) + ' \u20ac';
 let mx = 0, mn = 0;
 for (let i = 0; i < D.v.length; i++) { if (D.v[i] > mx) mx = D.v[i]; if (D.v[i] < mn) mn = D.v[i]; }
 const flat0 = mx === 0 && mn === 0, span = (mx - mn) || 1;
 const yls = [{ v: mx }, { v: 0, dash: 1 }]; if (mn < -1e-9) yls.push({ v: mn });
 const baseCv = document.createElement('canvas'); baseCv.width = cw; baseCv.height = ch;
 const b = baseCv.getContext('2d');
 b.setTransform(dpr, 0, 0, dpr, 0, 0); b.font = fsp + 'px ' + (cs.fontFamily || 'ui-sans-serif,system-ui,sans-serif'); b.textBaseline = 'middle';
 const maxLabelW = yls.reduce((m, q) => Math.max(m, b.measureText(fmtY(q.v)).width), 0);
 const padL = Math.max(56, Math.ceil(maxLabelW) + 12), padR = 8, padT = Math.max(18, Math.round(fsp * 1.3)), padB = Math.max(24, Math.round(fsp * 1.8)), ph = hh - padT - padB, pw = w - padL - padR;
 if (pw < 30) { box._plKScene = null; this._kL = null; return; }
 const zy = flat0 ? padT + ph / 2 : padT + (mx / span) * ph;
 let lastLy = -1e9;
 yls.forEach(q => {
  const y = flat0 && q.v === mx ? zy : (padT + (mx - q.v) / span * ph);
  const ly = Math.max(padT - 3, Math.min(padT + ph + 3, y));
  if (Math.abs(ly - lastLy) < fsp + 2) return;
  lastLy = ly;
  b.strokeStyle = q.dash ? 'rgba(128,128,128,.5)' : divc;
  b.lineWidth = 1; b.setLineDash(q.dash ? [4, 4] : []);
  b.beginPath(); b.moveTo(padL, Math.round(y) + .5); b.lineTo(w - padR, Math.round(y) + .5); b.stroke();
  b.setLineDash([]);
  b.fillStyle = sec; b.textAlign = 'right'; b.textBaseline = 'middle';
  b.fillText(fmtY(q.v), padL - 7, Math.max(8, Math.min(hh - padB - 2, ly)));
 });
 const n = D.v.length;
 const gap = n > 20 ? 1.5 : n > 12 ? 2 : 3;
 let bw = Math.max(1, (pw - gap * (n - 1)) / n);
 if (bw > 44) bw = 44;
 const ox = padL + Math.max(0, (pw - (n * bw + gap * (n - 1))) / 2);
 const cOk = this._hex ? this._hex.ok : '#66bb6a', cBad = this._hex ? this._hex.bad : '#ef5350';
 b.fillStyle = sec; b.textBaseline = 'top';
 const step = Math.max(1, Math.ceil(n / Math.max(3, Math.floor(pw / 34))));
 let lastLx = -1e9;
 for (let i = 0; i < n; i++) {
  if (i % step) continue;
  const px = Math.min(w - padR - fsp, Math.max(padL + fsp, ox + i * (bw + gap) + bw / 2));
  if (px < lastLx + fsp * 2.4) continue;
  lastLx = px;
  b.textAlign = 'center';
  b.fillText(String(D.lb[i]), px, hh - padB + 5);
 }
 const hcolor = (cs.getPropertyValue('--primary-text-color') || '').trim() || '#888';
 const S = { cv: cv, base: baseCv, dpr: dpr, w: w, hh: hh, D: D, ox: ox, bw: bw, gap: gap, n: n, zy: zy, ph: ph, span: span, cOk: cOk, cBad: cBad, hcolor: hcolor };
 box._plKScene = S;
 this._kL = { cv, D, ox, bw, gap, n, padL, padR, padT, padB, zy, ph, pw, w, hh, fsp };
 this._kFrame(S, prog);
 const kmN = T(({ live: 'Live', day: 'Tag', month: 'Monat', year: 'Jahr', gesamt: 'Gesamt' })[D.km] || '');
 const fmtV = v => this._f(v, 2) + ' \u20ac';
 let hi = 0, loi = 0;
 for (let i = 1; i < n; i++) { if (D.v[i] > D.v[hi]) hi = i; if (D.v[i] < D.v[loi]) loi = i; }
 const last = D.v[n - 1];
 const unitLb = D.km === 'live' || D.km === 'day' ? T('pro Stunde') : D.km === 'month' ? T('pro Tag') : D.km === 'year' ? T('pro Monat') : T('pro Jahr');
 const sum = T('Kostenbilanz') + ' ' + kmN + ' (' + unitLb + '): ' + T('Maximum') + ' ' + fmtV(D.v[hi]) + ' (' + D.lb[hi] + '), ' + T('Minimum') + ' ' + fmtV(D.v[loi]) + ' (' + D.lb[loi] + '), ' + T('zuletzt') + ' ' + fmtV(last) + '.';
 cv.setAttribute('aria-label', sum);
 const tb = R.getElementById('kctb');
 if (tb) {
  const sig = D.km + '|' + n + '|' + D.lb[0] + '|' + D.lb[n - 1] + '|' + Math.round((mx + mn) * 100);
  if (tb._sig !== sig) {
   tb._sig = sig;
   const rows = D.v.map((v, i) => '<tr><td>' + D.lb[i] + '</td><td>' + fmtV(v) + '</td></tr>').slice(0, 400).join('');
   tb.innerHTML = '<table><caption>' + T('Kostenbilanz') + ' ' + kmN + ', ' + unitLb + '</caption><thead><tr><th>' + T('Zeitraum') + '</th><th>' + T('Saldo') + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }
 }
 if (this._kHover !== null && this._kHover !== undefined) this._kShow(this._kHover); else if (tipE) tipE.classList.remove('on');
}
_kHoverAt(e) {
 const L = this._kL; if (!L) return;
 const r = L.cv.getBoundingClientRect(), x = e.clientX - r.left;
 let i = Math.round((x - L.ox - L.bw / 2) / (L.bw + L.gap));
 i = Math.max(0, Math.min(L.n - 1, i));
 if (i !== this._kHover) { this._kHover = i; this._kdraw(); }
 this._kShow(i);
}
_kHideHover() {
 this._kHover = null;
 const R = this.shadowRoot, t = R && R.getElementById('kctip'); if (t) t.classList.remove('on');
 this._kdraw();
}
_kKey(e) {
 const L = this._kL; if (!L) return;
 if (e.key === 'Escape') { this._kHideHover(); return; }
 if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') return;
 e.preventDefault();
 let i = this._kHover;
 if (i === null || i === undefined) i = e.key === 'Home' ? 0 : e.key === 'End' ? L.n - 1 : Math.floor(L.n / 2);
 else if (e.key === 'Home') i = 0;
 else if (e.key === 'End') i = L.n - 1;
 else i += e.key === 'ArrowRight' ? 1 : -1;
 i = Math.max(0, Math.min(L.n - 1, i));
 this._kHover = i; this._kdraw(); this._kShow(i);
}
_kShow(i) {
 const L = this._kL; if (!L) return;
 const R = this.shadowRoot, tip = R && R.getElementById('kctip'); if (!tip) return;
 const D = L.D, lb = D.lb[i], km = D.km; let tl = String(lb);
 if (km === 'live' || km === 'day') tl = ('0' + lb).slice(-2) + ':00';
 else if (km === 'month') tl = T('Tag') + ' ' + lb;
 else if (km === 'year') { tl = String(lb); }
 else tl = String(lb).length === 2 ? '20' + lb : String(lb);
 tip.innerHTML = '<div class="ctt">' + tl + '</div><div class="tr"><span>' + T('Saldo') + '</span><b>' + this._f(D.v[i], 2) + ' \u20ac</b></div>';
 tip.classList.add('on');
 const tw = tip.offsetWidth, th = tip.offsetHeight;
 const cx = L.ox + i * (L.bw + L.gap) + L.bw / 2;
 let left = cx + 12; if (left + tw > L.w - 4) left = cx - tw - 12; left = Math.max(4, Math.min(L.w - tw - 4, left));
 tip.style.left = left + 'px'; tip.style.top = '4px';
}


_cui() {
const R = this.shadowRoot, c = this._c, h = this._h;
if (!R || !c || !h) return;
const el = R.getElementById('csL'); if (!el) return;
if (!el._clickBound) {
 el._clickBound = 1;
 el.addEventListener('click', e => {
  const row = e.target && e.target.closest ? e.target.closest('.crow[data-entity]') : null; if (!row) return;
  e.stopPropagation();
  const dev = row.dataset.entity; if (!dev) return;
  if (this._selCons !== dev) { this._consHide(); this._cdata = null; this._selCons = dev; }
  this._consRequestReveal();
  el.querySelectorAll('.crow').forEach(r => { const on = r.dataset.entity === dev; r.classList.toggle('sel', on); r.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  this._consLoad(dev, false);
  this._consDraw();
 });
}
const cc = R.getElementById('cc');
if (cc && !cc._bound) {
 cc._bound = 1;
 cc.addEventListener('click', e => {
  const b = e.target && e.target.closest ? e.target.closest('button[data-r]') : null; if (!b) return;
  if ((this._crange || '24h') !== b.dataset.r) { this._crange = b.dataset.r; this._cdata = null; }
  this._consHide(); this._consRequestReveal();
  cc.querySelectorAll('button[data-r]').forEach(x => x.classList.toggle('on', x === b));
  if (this._selCons) this._consLoad(this._selCons, false);
  this._consDraw();
 });
}
const ccp = R.getElementById('ccp');
if (ccp && !ccp._bound) {
 ccp._bound = 1;
 ccp.addEventListener('pointerdown', e => this._consHover(e));
 ccp.addEventListener('pointermove', e => this._consHover(e));
 ccp.addEventListener('pointerleave', e => { if (!e || e.pointerType !== 'touch') this._consHide(); });
 ccp.addEventListener('pointercancel', () => this._consHide());
 ccp.addEventListener('keydown', e => this._consKey(e));
 ccp.addEventListener('blur', () => this._consHide());
}
const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const devices = Array.isArray(c.devices) ? c.devices.map(x=>typeof x==='string'?{entity:x}:x) : [];
const seenDevices=new Set();
const readings = devices.map(d => {
 const st = d && d.entity ? h.states[d.entity] : null;
 const v = st ? this._uW(st.state, st.attributes && st.attributes.unit_of_measurement) : NaN;
 return { n: (d && (d.name || (st && st.attributes && st.attributes.friendly_name) || d.entity)) || '', v: v, u: 'W', entity: d && d.entity, icon: typeof d?.icon==='string'&&/^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(d.icon)?d.icon:'' };
}).filter(x=>x.entity&&!seenDevices.has(x.entity)&&seenDevices.add(x.entity));
const all = readings.filter(x => Number.isFinite(x.v) && x.v > 0.5).sort((a, b) => b.v - a.v);
const top = all.slice(0, 5);
const sig = JSON.stringify(top.map(x => [x.entity, x.n, x.icon]));
if (el._csig !== sig) {
 el._csig = sig; el._ord = '';
 el.innerHTML = top.map(x => '<button type="button" class="crow" data-entity="' + esc(x.entity) + '"><span class="cico">' + (x.icon?'<ha-icon icon="'+esc(x.icon)+'" aria-hidden="true" style="--mdc-icon-size:19px"></ha-icon>':CICO_SVG) + '</span><span class="cmain"><span class="crow-top"><span class="l">' + esc(x.n) + '</span><span class="v"><span class="vv"></span><small>' + esc(x.u) + '</small></span></span><span class="cb"><b></b></span></span></button>').join('');
}
const nodes = {};
el.querySelectorAll('.crow').forEach(r => { if (r.dataset.entity) nodes[r.dataset.entity] = r; });
const emp = R.getElementById('cE'), more = R.getElementById('cMore'), hd = R.getElementById('chdr');
if (!top.length) {
 if (cc) cc.style.display = 'none';
 if (more) { more.hidden = true; more.textContent = ''; }
 if (emp) { emp.hidden = false; const et = R.getElementById('cEt'); if (et) et.textContent = readings.length ? (readings.some(x => Number.isFinite(x.v)) ? T('Momentan keine Verbraucher aktiv') : T('Keine Daten verfügbar')) : T('Keine Ger\u00e4te konfiguriert'); }
 if (hd) hd.innerHTML = readings.length && !readings.some(x => Number.isFinite(x.v)) ? '–' : '0<small>W</small>';
 this._selCons = null; this._cdata = null; this._consCancelReveal(); this._consDraw(); return;
}
if (cc && cc.style.display === 'none') cc.style.display = '';
if (emp) emp.hidden = true;
const order = top.map(x => x.entity).join('|');
if (el._ord !== order) {
 const focusIn = R.activeElement && el.contains(R.activeElement);
 if (!focusIn) { el._ord = order; top.forEach(x => { const row = nodes[x.entity]; if (row) el.appendChild(row); }); }
}
const mx = top[0].v || 1;
top.forEach(x => {
 const row = nodes[x.entity]; if (!row) return;
 const vEl = row.querySelector('.vv'); if (vEl) { const sv = this._f(x.v, 0); if (vEl.textContent !== sv) vEl.textContent = sv; }
 const uEl = row.querySelector('small'); if (uEl && uEl.textContent !== x.u) uEl.textContent = x.u;
 const bar = row.querySelector('.cb b'); const w = Math.max(7, Math.round(x.v / mx * 100)) + '%';
 if (bar && bar.style.width !== w) bar.style.width = w;
 const al = x.n + ' ' + this._f(x.v, 0) + ' ' + x.u + ' \u2013 ' + T('Verlauf anzeigen');
 if (row.getAttribute('aria-label') !== al) row.setAttribute('aria-label', al);
});
const total = all.reduce((a, x) => a + x.v, 0);
if (hd) hd.innerHTML = total >= 1000 ? this._f(total / 1000, 1) + '<small>kW</small>' : this._f(total, 0) + '<small>W</small>';
if (more) {
 const rest = all.length - top.length;
 if (rest > 0) { more.hidden = false; more.textContent = '+' + rest + ' ' + T(rest === 1 ? 'weiteres Ger\u00e4t' : 'weitere Ger\u00e4te'); }
 else { more.hidden = true; more.textContent = ''; }
}
if (this._sec === 'cons') {
 if (!this._selCons || !top.some(x => x.entity === this._selCons)) { this._consHide(); this._cdata = null; this._selCons = top[0].entity; this._consRequestReveal(); }
 el.querySelectorAll('.crow').forEach(r => { const on = r.dataset.entity === this._selCons; r.classList.toggle('sel', on); r.setAttribute('aria-pressed', on ? 'true' : 'false'); });
 if (this._selCons) this._consLoad(this._selCons, false);
 this._consDraw();
}
}

  _consDraw() {
    const R = this.shadowRoot; if (!R || this._sec !== 'cons') return;
    const svg = R.getElementById('ccs'), plot = R.getElementById('ccp');
    if (!svg || !plot) return;
    const nameEl = R.getElementById('ccn'), valEl = R.getElementById('ccv'), tb = R.getElementById('cctb');
    const dev = this._selCons;
    if (!dev) {
      svg.innerHTML = '<text class="cempty" x="50%" y="50%" text-anchor="middle" dominant-baseline="middle">' + T('Verbraucher wählen') + '</text>';
      if (nameEl) nameEl.textContent = 'Verbrauch';
      if (valEl) valEl.textContent = '\u2013';
      plot.setAttribute('aria-label', T('Verbrauchsverlauf') + ': ' + T('kein Gerät gewählt'));
      if (tb) { tb._sig = null; tb.textContent = ''; }
      svg.removeAttribute('aria-label');
      this._cP = null; return;
    }
    const cfg = this._c, devCfg = (Array.isArray(cfg.devices) ? cfg.devices : []).find(x => x && x.entity === dev);
    const st = this._h && this._h.states[dev];
    const dname = (devCfg && devCfg.name) || (st && st.attributes && st.attributes.friendly_name) || dev;
    if (nameEl) nameEl.textContent = dname;
    const pts = ((this._cdata && this._cdata[dev]) || []).map(x => [this._consTs(x), parseFloat(x.s !== undefined ? x.s : x.state)]).filter(p => p[0] && Number.isFinite(p[1])).sort((a, b) => a[0] - b[0]);
    const _n = id => { const st = this._h && this._h.states[id]; const v = st ? this._uW(st.state, st.attributes && st.attributes.unit_of_measurement) : NaN; return Number.isFinite(v) ? v : null; };
    const live = _n(dev);
    if (live !== null) { if (!pts.length || pts[pts.length - 1][1] !== live) pts.push([Date.now(), live]); else pts.push([Date.now(), pts[pts.length - 1][1]]); }
    const rect = plot.getBoundingClientRect();
    const W = Math.round(rect.width), H = Math.round(rect.height);
    if (W < 60 || H < 40) return;
    // Start only once the selected history has arrived and the plot is measurable.
    // Live updates and resize redraws use the same timeline; they never restart it.
    if (this._consRevealPending && this._cdata) {
      this._consRevealPending = false;
      if (pts.length > 1 && !this._rm) this._consStartReveal();
    }
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    const baseFs = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, fsp = Math.max(12, Math.round(baseFs * 0.8));
    const L = Math.max(54, Math.round(fsp * 4.2)), Rr = 10, Tp = Math.max(18, Math.round(fsp * 1.3)), B = Math.max(24, Math.round(fsp * 1.8)), w = W - L - Rr, h = H - Tp - B;
    const t1 = Date.now(), t0 = t1 - (this._crange === '7d' ? 7 : 1) * 864e5;
    let mx = 1;
    for (let i = 0; i < pts.length; i++) if (pts[i][1] > mx) mx = pts[i][1];
    const X = t => L + Math.max(0, Math.min(1, (t - t0) / (t1 - t0))) * w;
    const Y = v => Tp + (mx - v) / (mx - 0) * h;
    const lab = this._crange === '7d'
      ? t => new Date(t).toLocaleDateString(this._loc(), { day: '2-digit', month: '2-digit' })
      : t => new Date(t).toLocaleTimeString(this._loc(), { hour: '2-digit', minute: '2-digit' });
    const fmtAx = v => Math.abs(v) >= 1000 ? this._f(v / 1000, 1) + ' kW' : this._f(v, 0) + ' W';
    let g = '';
    for (let i = 0; i <= 2; i++) { const y = Tp + h * i / 2; g += '<line class="gl" x1="' + L + '" y1="' + y.toFixed(1) + '" x2="' + (L + w) + '" y2="' + y.toFixed(1) + '" style="opacity:.5"/>'; }
    const xTicks = w < fsp * 15 ? [[t0, 'start'], [t1, 'end']] : [[t0, 'start'], [t0 + (t1 - t0) / 2, 'middle'], [t1, 'end']];
    xTicks.forEach(q => { g += '<text class="ax" x="' + X(q[0]).toFixed(1) + '" y="' + (H - 5) + '" text-anchor="' + q[1] + '">' + lab(q[0]) + '</text>'; });
    const y0 = Y(0);
    g += '<line class="zero" x1="' + L + '" y1="' + y0.toFixed(1) + '" x2="' + (L + w) + '" y2="' + y0.toFixed(1) + '"/>';
    g += '<text class="ax" x="' + (L - 7) + '" y="' + (Tp + 4) + '" text-anchor="end">' + fmtAx(mx) + '</text>';
    g += '<text class="ax" x="' + (L - 7) + '" y="' + (y0 - 2) + '" text-anchor="end">0</text>';
    let d = '';
    if (pts.length > 1) {
      d = 'M' + X(pts[0][0]).toFixed(1) + ' ' + Y(pts[0][1]).toFixed(1);
      for (let i = 1; i < pts.length; i++) { const x0 = X(pts[i - 1][0]), y0p = Y(pts[i - 1][1]), x1 = X(pts[i][0]), y1 = Y(pts[i][1]), cx = (x0 + x1) / 2; d += ' C' + cx.toFixed(1) + ' ' + y0p.toFixed(1) + ' ' + cx.toFixed(1) + ' ' + y1.toFixed(1) + ' ' + x1.toFixed(1) + ' ' + y1.toFixed(1); }
    }
    const gid = 'ccg-' + this._uid;
    const ccol = this._hex ? this._hex.nav : '#7f838c';
    let defs = '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + ccol + '" stop-opacity=".16"/><stop offset="1" stop-color="' + ccol + '" stop-opacity=".02"/></linearGradient>';
    let paths = '';
    if (pts.length > 1) {
      paths += '<path d="' + d + ' L' + X(pts[pts.length - 1][0]).toFixed(1) + ' ' + y0.toFixed(1) + ' L' + X(pts[0][0]).toFixed(1) + ' ' + y0.toFixed(1) + ' Z" fill="url(#' + gid + ')" stroke="none"/>';
      paths += '<path d="' + d + '" fill="none" stroke="' + ccol + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
      const p = pts[pts.length - 1];
      paths += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="3.2" fill="' + ccol + '" stroke="var(--ha-card-background,#fff)" stroke-width="2"/>';
      // Reveal line, area and endpoint together along the time axis, rather than
      // racing along the (possibly very jagged) path length. Leave axes static.
      if (this._consReveal) {
        const x = Math.max(0, X(pts[0][0]) - 5), width = Math.min(W, L + w + 5) - x;
        defs += '<clipPath id="cc-reveal" clipPathUnits="userSpaceOnUse"><rect data-cons-reveal="' + width + '" x="' + x + '" y="0" height="' + H + '" width="' + (width * this._consRevealProgress(this._consReveal)).toFixed(2) + '"/></clipPath>';
        paths = '<g clip-path="url(#cc-reveal)">' + paths + '</g>';
      }
    } else {
      g += '<text class="cempty" x="50%" y="50%" text-anchor="middle" dominant-baseline="middle">' + T(this._cdata ? 'Keine Daten verfügbar' : 'Daten werden geladen \u2026') + '</text>';
    }
    svg.innerHTML = '<defs>' + defs + '</defs>' + g + paths + '<g id="hgc"></g>';
    const unit = 'W';
    const inR = pts.filter(p => p[0] >= t0 && p[0] <= t1);
    let hi = inR[0], lo = inR[0];
    for (let i = 1; i < inR.length; i++) { if (inR[i][1] > hi[1]) hi = inR[i]; if (inR[i][1] < lo[1]) lo = inR[i]; }
    const last = pts.length ? pts[pts.length - 1][1] : live;
    const fmtV = v => this._f(v, Math.abs(v) >= 100 ? 0 : 1) + ' ' + unit;
    const rlab = this._crange === '7d' ? T('letzte 7 Tage') : T('letzte 24 Stunden');
    if (hi) {
      const tH = new Date(hi[0]).toLocaleString(this._loc(), { weekday: 'short', hour: '2-digit', minute: '2-digit' });
      const sum = dname + ', ' + rlab + ': ' + T('zuletzt') + ' ' + (last === null ? T('unbekannt') : fmtV(last)) + ', ' + T('Maximum') + ' ' + fmtV(hi[1]) + ' (' + tH + '), ' + T('Minimum') + ' ' + fmtV(lo[1]) + '.';
      svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', sum);
      plot.setAttribute('aria-label', dname + ', ' + T('Verbrauchsverlauf') + ' ' + rlab + '. ' + T('Mit den Pfeiltasten Werte abfragen.'));
      if (tb) {
        const sig = JSON.stringify([dev, dname, this._crange, inR.map(p => [p[0], p[1]])]);
        if (tb._sig !== sig) {
          tb._sig = sig;
          const stepN = Math.max(1, Math.ceil(inR.length / 24));
          let rows = '';
          for (let i = 0; i < inR.length; i += stepN) {
            const p = inR[i];
            rows += '<tr><td>' + new Date(p[0]).toLocaleString(this._loc(), { weekday: 'short', hour: '2-digit', minute: '2-digit' }) + '</td><td>' + fmtV(p[1]) + '</td></tr>';
          }
          tb.innerHTML = '<table><caption></caption><thead><tr><th>' + T('Zeit') + '</th><th>' + T('Leistung') + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
          tb.querySelector('caption').textContent = dname + ', ' + rlab;
        }
      }
    } else {
      if (tb) { tb._sig = null; tb.textContent = ''; }
      svg.removeAttribute('aria-label');
      plot.setAttribute('aria-label', dname + ', ' + T('Verbrauchsverlauf') + ' ' + rlab);
    }
    this._cP = { box: plot, svg, pts, t0, t1, X, Y, W, H, L, w, Tp, h, mx, unit };
    if (this._lp) this._consHover({ clientX: this._lp.x, clientY: this._lp.y }); else this._consHide();
    if (valEl) valEl.textContent = last === null ? '\u2013' : fmtV(last);
  }
  _consRequestReveal() {
    this._consCancelReveal();
    this._consRevealPending = true;
  }
  _consCancelReveal() {
    const a = this._consReveal;
    if (a && a.raf) cancelAnimationFrame(a.raf);
    this._consReveal = null;
    this._consRevealPending = false;
    const rect = this.shadowRoot && this.shadowRoot.querySelector('[data-cons-reveal]');
    if (rect) rect.setAttribute('width', rect.getAttribute('data-cons-reveal'));
  }
  _consRevealProgress(a) {
    const t = this._rm ? 1 : Math.max(0, Math.min(1, (performance.now() - a.start) / 560));
    return t * t * (3 - 2 * t);
  }
  _consStartReveal() {
    const a = this._consReveal = { start: performance.now(), raf: 0 };
    const tick = () => {
      if (this._consReveal !== a) return;
      const progress = this._consRevealProgress(a);
      const rect = this.shadowRoot && this.shadowRoot.querySelector('[data-cons-reveal]');
      if (rect) rect.setAttribute('width', (Number(rect.getAttribute('data-cons-reveal')) * progress).toFixed(2));
      if (progress < 1) a.raf = requestAnimationFrame(tick);
      else this._consReveal = null;
    };
    a.raf = requestAnimationFrame(tick);
  }
  _consShow(best, px) {
    const P = this._cP; if (!P) return;
    const g = P.svg.querySelector('#hgc');
    if (g) g.innerHTML = '<line x1="' + px.toFixed(1) + '" y1="' + P.Tp + '" x2="' + px.toFixed(1) + '" y2="' + (P.Tp + P.h) + '" stroke="' + (this._hex ? this._hex.nav : '#7f838c') + '" stroke-opacity=".45" stroke-width="1" stroke-dasharray="3 3"/>' + '<circle cx="' + P.X(best[0]).toFixed(1) + '" cy="' + P.Y(best[1]).toFixed(1) + '" r="4" fill="' + (this._hex ? this._hex.nav : '#7f838c') + '" stroke="var(--ha-card-background,#fff)" stroke-width="2"/>';
    const tip = this.shadowRoot.getElementById('cct'); if (!tip) return;
    const d = new Date(best[0]);
    const tt = this._crange === '7d' ? d.toLocaleDateString(this._loc(), { weekday: 'short', day: '2-digit', month: '2-digit' }) + ' \u00b7 ' + d.toLocaleTimeString(this._loc(), { hour: '2-digit', minute: '2-digit' }) : d.toLocaleTimeString(this._loc(), { hour: '2-digit', minute: '2-digit' });
    tip.innerHTML = '<div class="ctt">' + tt + '</div><div class="tr"><b>' + this._f(best[1], Math.abs(best[1]) >= 100 ? 0 : 1) + ' ' + P.unit + '</b></div>';
    tip.classList.add('on');
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = px + 12; if (left + tw > P.W - 4) left = px - tw - 12; left = Math.max(4, Math.min(P.W - tw - 4, left));
    let top = P.Y(best[1]) - th / 2; top = Math.max(4, Math.min(P.H - th - 4, top));
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  _consHover(e) {
    const P = this._cP; if (!P) return;
    this._lp = { x: e.clientX, y: e.clientY };
    const r = P.box.getBoundingClientRect();
    const px = Math.max(P.L, Math.min(P.L + P.w, e.clientX - r.left));
    const t = P.t0 + ((px - P.L) / P.w) * (P.t1 - P.t0);
    let best = null, bd = Infinity;
    for (const p of P.pts) { if (p[0] < P.t0 || p[0] > P.t1) continue; const d = Math.abs(p[0] - t); if (d < bd) { bd = d; best = p; } }
    if (!best) { this._consHide(); return; }
    this._consShow(best, px);
  }
  _consKey(e) {
    const P = this._cP; if (!P) return;
    if (e.key === 'Escape') { this._consHide(); return; }
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    const pts = P.pts.filter(p => p[0] >= P.t0 && p[0] <= P.t1);
    if (!pts.length) return;
    let k = this._cIdx;
    if (e.key === 'Home') k = 0;
    else if (e.key === 'End') k = pts.length - 1;
    else if (k === null || k === undefined) k = Math.floor(pts.length / 2) + (e.key === 'ArrowRight' ? 1 : -1);
    else k += e.key === 'ArrowRight' ? 1 : -1;
    k = Math.max(0, Math.min(pts.length - 1, k));
    this._cIdx = k;
    const p = pts[k];
    this._consShow(p, P.X(p[0]));
  }
  _consHide() {
    this._lp = null; this._cIdx = null;
    const P = this._cP; if (P && P.svg) { const g = P.svg.querySelector('#hgc'); if (g) g.innerHTML = ''; }
    const tip = this.shadowRoot && this.shadowRoot.getElementById('cct');
    if (tip) tip.classList.remove('on');
  }
  _consTs(x) {
    const n = v => typeof v === 'number' ? (v < 1e12 ? v * 1000 : v) : NaN;
    let t = n(x.lu !== undefined ? x.lu : (x.last_updated || x.lc || x.last_changed));
    if (!t) t = Date.parse(x.lu || x.last_updated || x.lc || x.last_changed || 0);
    return t;
  }
  _consDown(pts, maxN) {
    const n = pts.length;
    if (n <= maxN) return pts;
    const out = [];
    for (let i = 0; i < maxN; i++) {
      const a = Math.floor(i * n / maxN), b = Math.floor((i + 1) * n / maxN);
      let best = pts[a];
      for (let j = a + 1; j < b; j++) if (pts[j][1] > best[1]) best = pts[j];
      out.push(best);
    }
    if (out[out.length - 1] !== pts[n - 1]) out.push(pts[n - 1]);
    return out;
  }
  _consLoad(dev, force) {
    if (!dev || !this._h) return;
    const cache = this._ccache || (this._ccache = {});
    const key = dev + '|' + (this._crange || '24h');
    const pending = this._consPending || (this._consPending = {});
    const now = Date.now();
    if (!force && cache[key] && now - cache[key].t < 300000) { this._cdata = cache[key].d; return; }
    if (!force && pending[key]) return;
    const token = {}; pending[key] = token;
    const days = this._crange === '7d' ? 7 : 1;
    const start = new Date(now - days * 864e5);
    const stD = this._h.states[dev];
    const du = (stD && stD.attributes && stD.attributes.unit_of_measurement) || 'W';
    const done = r => {
      if (pending[key] !== token) return;
      delete pending[key];
      cache[key] = { t: Date.now(), d: r || {} };
      if (this._sec === 'cons' && this._selCons === dev && key === dev + '|' + (this._crange || '24h')) { this._cdata = cache[key].d; this._consDraw(); }
    };
    this._h.callWS({ type: 'recorder/statistics_during_period', start_time: start.toISOString(), end_time: new Date(now).toISOString(), statistic_ids: [dev], period: '5minute', types: ['mean'] })
      .then(r => {
        const raw = (r && r[dev]) || [];
        const all = raw.map(x => [this._consTs({ lu: x.start }), this._uW(x.mean, du)]).filter(p => p[0] && Number.isFinite(p[1])).sort((a, b) => a[0] - b[0]);
        if (!all.length) throw new Error('no numeric statistics');
        done({ [dev]: this._consDown(all, 1200).map(p => ({ lu: p[0], s: p[1] })) });
      })
      .catch(() => {
        this._h.callWS({ type: 'history/history_during_period', start_time: start.toISOString(), end_time: new Date(now).toISOString(), entity_ids: [dev], minimal_response: true, no_attributes: true, significant_changes_only: false })
          .then(r => {
            const raw = (r && r[dev]) || [];
            const all = raw.map(x => [this._consTs(x), this._uW(x.s !== undefined ? x.s : x.state, du)]).filter(p => p[0] && Number.isFinite(p[1])).sort((a, b) => a[0] - b[0]);
            done({ [dev]: this._consDown(all, 1200).map(p => ({ lu: p[0], s: p[1] })) });
          })
          .catch(() => { done({}); });
      });
  }
_yTotals() {
const Q = this._Y, c = this._c, y = c && c.year; if (!Q || !y || !Q.__techCoverage || Q.__hasTotal === false) return null;
const coverage = Q.__techCoverage;
const ids = [...(Array.isArray(y.pv) ? y.pv.filter(Boolean) : (y.pv ? [y.pv] : [])), y.buy, y.sell, y.charge, y.discharge].filter(Boolean);
const commissioned = /^\d{4}-\d{2}-\d{2}$/.test(String(c.commissioned || '')) ? String(c.commissioned).slice(0, 7) : null;
if (!commissioned || !(Array.isArray(y.pv) ? y.pv.filter(Boolean).length : y.pv) || !y.buy || !y.sell ||
    ids.some(id => !coverage[id] || coverage[id] > commissioned)) return null;
const n = id => { if (typeof id === 'number') return Number.isFinite(id) ? id : null; const s = this._h && this._h.states[id]; const raw = s ? s.state : id; const v = raw !== null && raw !== undefined && String(raw).trim() !== '' ? Number(raw) : NaN; return Number.isFinite(v) ? v : null; };
const pr = this._moneyPrice(c.price), fv = this._moneyPrice(c.feed_in_price);
const sum = k => { if (!Q[k]) return null; const q = Q[k]; let t = 0; for (let i = 0; i < 12; i++) t += q.m2[i] || 0; Object.keys(q.yr).forEach(y => { const a = q.yr[y].m; for (let i = 0; i < 12; i++) t += a[i] || 0; }); return t; };
const load = sum('load'), buy = sum('buy'), feedE = sum('sell');
const savedE = load === null || buy === null ? null : Math.max(0, load - buy);
return { saved: savedE === null || pr === null ? null : savedE * pr, feed: feedE === null || fv === null ? null : feedE * fv, savedE, feedE };
}
_tui() {
const R = this.shadowRoot, c = this._c, h = this._h;
if (!R || !c || !h) return;
const n = id => { if (typeof id === 'number') return Number.isFinite(id) ? id : null; const s = id && h.states[id]; const raw = s ? s.state : id; const v = raw !== null && raw !== undefined && String(raw).trim() !== '' ? Number(raw) : NaN; return Number.isFinite(v) ? v : null; };
const ss = id => { const s = id && h.states[id]; return s && s.state !== 'unknown' && s.state !== 'unavailable' && s.state !== '' ? String(s.state) : ''; };
const set = (id, t) => { const e = R.getElementById(id); if (e) e.innerHTML = t; };
const txt = (id, s) => { const e = R.getElementById(id); if (e) e.textContent = s ? String(s) : '\u2013'; };
const f = (v, d) => this._f(v, d);
const fmt = (v, d, u) => v !== null && Number.isFinite(v) ? f(v, d) + '<small>' + u + '</small>' : '\u2013';
const unit = id => String(h.states[id] && h.states[id].attributes && h.states[id].attributes.unit_of_measurement || '').trim().toLowerCase();
const scale = (id, factors, fallback) => { const v = n(id); if (v === null) return null; const u = unit(id); const mul = u ? factors[u] : fallback; return Number.isFinite(mul) ? v * mul : null; };
const power = { w: 0.001, kw: 1, wp: 0.001, kwp: 1, mw: 1000, mwp: 1000 };
const energy = { wh: 0.001, kwh: 1, mwh: 1000, gwh: 1e6, kj: 1/3600, mj: 1/3.6 };
const p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(c.commissioned || ''));
const candidate = p ? new Date(+p[1], +p[2] - 1, +p[3]) : null;
const dt = candidate && candidate.getFullYear() === +p[1] && candidate.getMonth() === +p[2] - 1 && candidate.getDate() === +p[3] && candidate.getTime() <= Date.now() ? candidate : null;
txt('tbIbn', dt ? p[3] + '.' + p[2] + '.' + p[1] : '');
const days = dt ? (Date.now() - dt.getTime()) / 864e5 : 0;
const age = days / 365.25;
set('tbAge', dt ? fmt(age, 1, 'Jahre') : '\u2013');
set('thdr', dt ? fmt(age, 1, 'Jahre') : '');
const kwp = scale(c.pv_capacity_entity, power, 0.001), cap = scale(c.battery_capacity_entity, energy, 0.001), cost = Number(c.cost);
set('tbCost', cost > 0 ? fmt(cost, 2, '\u20ac') : '\u2013');
set('tbKwp', kwp >= 0 ? fmt(kwp, 1, 'kWp') : '\u2013');
set('tbCap', cap >= 0 ? fmt(cap, 1, 'kWh') : '\u2013');
set('tbInv', fmt(scale(c.inverter_power_entity, power, 1), 1, 'kW'));
const strs = c.strings != null ? +c.strings : (Array.isArray(c.pv_strings) ? c.pv_strings.length : 0);
txt('tbStr', Number.isInteger(strs) && strs > 0 ? String(strs) : '');
const totalIds = Array.isArray(c.pv_total_entities) ? c.pv_total_entities.filter(Boolean) : (c.pv_total_entities ? [c.pv_total_entities] : []);
const totals = totalIds.map(id => scale(id, energy, 1));
const tot = totals.length && totals.every(v => v !== null) ? totals.reduce((a, v) => a + v, 0) : null;
set('tbTot', fmt(tot === null ? null : tot / 1000, 1, 'MWh'));
set('tbAvg', fmt(tot !== null && days >= 1 ? tot / 1000 / age : null, 1, 'MWh/Jahr'));
set('tbPr', fmt(this._moneyPrice(c.price), 2, '\u20ac/kWh'));
set('tbFv', fmt(this._moneyPrice(c.feed_in_price), 2, '\u20ac/kWh'));
const yT = this._yTotals(), explicitSv = this._moneyAmount(c.cost_saved_total, false), explicitFe = this._moneyAmount(c.feed_in_total, false);
const sv = explicitSv !== null ? explicitSv : yT ? yT.saved : null;
const fe = explicitFe !== null ? explicitFe : yT ? yT.feed : null;
const sum = sv !== null && fe !== null ? sv + fe : null;
set('tkSaved', fmt(sv, 2, '\u20ac'));
set('tkFeed', fmt(fe, 2, '\u20ac'));
const showEnT = c.show_energy_values !== false;
set('tkSavedU', (showEnT && yT && yT.savedE !== null && explicitSv === null) ? this._en(yT.savedE, 1) : '');
set('tkFeedU', (showEnT && yT && yT.feedE !== null && explicitFe === null) ? this._en(yT.feedE, 1) : '');
const perDay = days >= 1 && sum !== null ? sum / days : null, rate = perDay === null ? null : perDay * 365.25, rest = cost > 0 && sum !== null ? Math.max(0, cost - sum) : null;
set('tkRate', fmt(rate, 0, '\u20ac/Jahr'));
set('tkRest', fmt(rest, 2, '\u20ac'));
let am = '\u2013';
if (rest === 0) am = 'erreicht';
else if (rest !== null && perDay > 0) { const t = new Date(Date.now() + rest / perDay * 864e5); if (Number.isFinite(t.getTime())) am = new Intl.DateTimeFormat(this._loc(), { month: 'long', year: 'numeric' }).format(t); }
txt('tkAmort', am);
txt('ttModel', ss(c.inverter_model_entity));
txt('ttSerial', ss(c.inverter_serial_entity));
txt('ttType', ss(c.battery_type_entity).toUpperCase());
set('ttLimit', fmt(n(c.feed_limit_entity), 0, '%'));
txt('ttPms', ss(c.pms_version_entity));
txt('ttBuild', ss(c.pms_build_entity));
txt('ttPcs', ss(c.pcs_version_entity));
txt('ttBms', ss(c.bms_version_entity));
}
_modeCancelAll(){
 const all=this._modePending||(this._modePending={});
 for(const [id,p] of Object.entries(all)){if(p.timer)clearTimeout(p.timer);delete all[id];}
 const R=this.shadowRoot;if(R)R.querySelectorAll('.mode-seg').forEach(box=>{box.removeAttribute('aria-busy');box.querySelectorAll('.mode-pending,.mode-failed').forEach(b=>b.classList.remove('mode-pending','mode-failed'));});
}
_modeClear(boxId,p,message='',failed=false){
 const all=this._modePending;if(!all||all[boxId]!==p)return;
 if(p.timer)clearTimeout(p.timer);delete all[boxId];
 const R=this.shadowRoot,box=R&&R.getElementById(boxId),status=R&&R.getElementById(boxId+'Status');
 if(box){box.removeAttribute('aria-busy');const btn=[...box.querySelectorAll('button')].find(x=>x.dataset.v===p.target);if(btn){btn.classList.remove('mode-pending');if(failed){btn.classList.add('mode-failed');setTimeout(()=>btn.classList.remove('mode-failed'),800);}}}
 if(status)status.textContent=message;
}
_pills(boxId, entId, opts, cur, labels) {
const R=this.shadowRoot,box=R&&R.getElementById(boxId);if(!box)return;
const group=R.getElementById(boxId+'Group'),status=R.getElementById(boxId+'Status'),wrap=group?.parentElement;
if(group)group.hidden=!entId;
if(wrap)wrap.hidden=[...wrap.querySelectorAll('.cg')].every(g=>g.hidden);
const key='_sg_'+boxId,options=[...new Set((Array.isArray(opts)?opts:[]).filter(o=>typeof o==='string'&&o))];
const lang=resolveLang(this._c,this._h),notReady=!options.includes(cur),unavailable=lang==='en'?'Not available':'Nicht verfügbar',pendingLabel=lang==='en'?'Waiting for confirmation':'Warte auf Bestätigung',failedLabel=lang==='en'?'Mode was not confirmed.':'Modus wurde nicht bestätigt.';
const all=this._modePending||(this._modePending={});
let pending=all[boxId];
if(pending){
 if(pending.entityId!==entId||!options.includes(pending.target)&&options.length){this._modeClear(boxId,pending,'');pending=null;}
 else if(cur===pending.target){this._modeClear(boxId,pending,lang==='en'?'Mode confirmed':'Modus bestätigt');pending=null;}
 else if(!notReady&&cur!==pending.from){this._modeClear(boxId,pending,failedLabel,true);pending=null;}
}
const sig=JSON.stringify([entId||'',options,cur||'',lang]);
const showPending=()=>{
 const p=all[boxId];
 if(p){box.setAttribute('aria-busy','true');if(status)status.textContent=pendingLabel;
  box.querySelectorAll('button').forEach(b=>{const on=b.dataset.v===p.target;b.classList.toggle('mode-pending',on);if(on)b.classList.remove('mode-failed');});
 }else{box.removeAttribute('aria-busy');box.querySelectorAll('.mode-pending').forEach(b=>b.classList.remove('mode-pending'));}
};
if(this[key]===sig){showPending();return;}this[key]=sig;
const previousFocus=R.activeElement?.parentElement===box?R.activeElement.dataset?.v:null;
if(!entId){box.replaceChildren();return;}
if(!options.length||notReady){box.innerHTML='<span class="mode-empty">'+escapeHTML(unavailable)+'</span>';showPending();return;}
box.innerHTML=options.map(o=>'<button type="button" role="radio" aria-checked="'+(o===cur)+'" data-v="'+escapeHTML(o)+'" tabindex="'+(o===cur?0:-1)+'"'+(o===cur?' class="on"':'')+'>'+escapeHTML(labels[o]||o)+'</button>').join('');
const buttons=[...box.querySelectorAll('button')];
showPending();
if(previousFocus){const focused=buttons.find(b=>b.dataset.v===previousFocus);if(focused)try{focused.focus({preventScroll:true});}catch(e){}}
const select=async b=>{
 if(b.disabled||all[boxId]||b.getAttribute('aria-checked')==='true')return;
 const actual=this._h?.states?.[entId]?.state;
 if(!options.includes(actual)||actual===b.dataset.v)return;
 if(boxId==='bkp'&&!confirm(lang==='en'?'Change backup mode to "'+(labels[b.dataset.v]||b.dataset.v)+'"?':'Backup-Modus auf „'+(labels[b.dataset.v]||b.dataset.v)+'“ stellen?'))return;
 const p={entityId:entId,from:actual,target:b.dataset.v,timer:0};
 all[boxId]=p;
 p.timer=setTimeout(()=>this._modeClear(boxId,p,failedLabel,true),12000);
 showPending();
 // In particular, a successful service response does NOT confirm the state.
 // Only the next HA state snapshot with the selected option can move .on.
 try{await Promise.resolve(this._h.callService('select','select_option',{entity_id:entId,option:p.target}));}
 catch(e){this._modeClear(boxId,p,lang==='en'?'Could not change mode.':'Modus konnte nicht geändert werden.',true);}
};
buttons.forEach((b,i)=>{
 b.addEventListener('click',()=>select(b));
 b.addEventListener('keydown',e=>{
  // Arrows move focus, Enter/Space intentionally send the command.
  const k=e.key;if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(k))return;
  e.preventDefault();e.stopPropagation();
  const ix=k==='Home'?0:k==='End'?buttons.length-1:(i+(['ArrowRight','ArrowDown'].includes(k)?1:-1)+buttons.length)%buttons.length;
  buttons.forEach((x,j)=>x.tabIndex=j===ix?0:-1);buttons[ix].focus();
 });
});
}
_escale(id) {
const st = this._h && this._h.states && this._h.states[id];
const u = String(st && st.attributes && st.attributes.unit_of_measurement || '').trim();
const units = {'':1, Wh:0.001, kWh:1, KWh:1, MWh:1000, GWh:1e6, mWh:1e-6, J:1/3600000, kJ:1/3600, MJ:1/3.6};
return Object.prototype.hasOwnProperty.call(units,u) ? units[u] : NaN;
}
_hourSplits(rh, pvIds, y) {
const buckets = new Map();
const add = (id, kind) => {
if (!id) return;
const rows = rh && rh[id]; if (!rows || !rows.length) return;
const sc = this._escale(id);
if (!Number.isFinite(sc)) return;
for (const x of rows) {
if (!x || x.change == null || x.change === '' || !Number.isFinite(Number(x.change))) continue;
const t = typeof x.start === 'number' || /^\d+$/.test(x.start) ? Number(x.start) : Date.parse(x.start); if (!Number.isFinite(t)) continue;
let o = buckets.get(t);
if (!o) { o = { pv: 0, buy: 0, sell: 0, charge: 0, discharge: 0 }; buckets.set(t, o); }
o[kind] += Number(x.change) * sc;
}
};
(pvIds || []).forEach(id => add(id, 'pv'));
add(y && y.buy, 'buy'); add(y && y.sell, 'sell'); add(y && y.charge, 'charge'); add(y && y.discharge, 'discharge');
const out = [];
for (const [t, o] of buckets) {
const flow = allocateLoad(o.pv, o.buy, o.sell, o.charge, o.discharge);
const { pv: pvDirect, grid: gridDirect, pvCharge, gridCharge } = flow;
out.push({ t: t, pv: o.pv, buy: o.buy, sell: o.sell, charge: o.charge, discharge: o.discharge, pvCharge: pvCharge, gridCharge: gridCharge, pvDirect: pvDirect, gridDirect: gridDirect });
}
return out;
}
_dayKey(d) {
const x = d || new Date();
return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
}
_dayRollover() {
const c = this._c, h = this._h;
if (!c || !h || !c.year) return false;
const dk = this._dayKey();
if (!this._dk) { this._dk = dk; return false; }
if (this._dk === dk) return false;
this._dk = dk; this._dmd = null; this._tDk = null; this._d24 = null; if (this._dmm && this._dmmKey !== dk.slice(0,7)) this._dmm = null; if (this._d) { try { this._read(); this._ui(); } catch (_) {} }
if (!this.isConnected || !this._seen) return true;
this._today(true);
if (this._Y || (this._sec || 'ring') === 'ring') this._year(this._yqk !== false);
return true;
}
_tSched(ms) {
if (this._tTimer) { clearTimeout(this._tTimer); this._tTimer = 0; }
this._tTimer = setTimeout(() => {
this._tTimer = 0;
if (!this.isConnected || !this._c || !this._h) return;
if (this._dayRollover()) return;
this._today(true);
}, ms);
}
_today(force) {
const c = this._c, h = this._h, y = c && c.year;
if (!c || !h || !y) return Promise.resolve();
const now = new Date(), dk = this._dayKey(now);
const pvIds = Array.isArray(y.pv) ? y.pv : (y.pv ? [y.pv] : []);
const ids = [...pvIds, y.buy, y.sell, y.charge, y.discharge].filter(Boolean);
if (!ids.length) return Promise.resolve();
const sk = ids.join('|') + '|' + dk;
if (!force) {
if (this._tP && this._tK === sk) return this._tP;
if (this._tK === sk && this._tT && Date.now() - this._tT < 20000) return Promise.resolve();
}
const seq = (this._tSeq = (this._tSeq || 0) + 1);
this._tK = sk;
const p = Promise.resolve().then(() => h.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString(), end_time: now.toISOString(), statistic_ids: ids, period: 'day', types: ['change'] })).then(async r => {
if (seq !== this._tSeq || this._c !== c) return;
const g = id => { if (!id) return 0; const rows = r && r[id]; if (!rows || !rows.some(x => x && Number.isFinite(x.change))) return null; return rows.reduce((a, x) => a + (x && Number.isFinite(x.change) ? x.change : 0), 0) * this._escale(id); };
if (ids.some(id => !Number.isFinite(g(id)))) { this._tP = null; this._tT = 0; this._tK = ''; this._tSched(60000); return; }
const pv = pvIds.reduce((a, id) => a + g(id), 0), buy = g(y.buy), sell = g(y.sell), charge = g(y.charge), dis = g(y.discharge);
const fresh = { pv, grid: buy, feed: sell, batt_charge: charge, batt_discharge: dis, load: Math.max(0, pv + buy + dis - sell - charge) };
if (charge > 0.05) {
 try {
  const hours = await h.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString(), end_time: now.toISOString(), statistic_ids: ids, period: 'hour', types: ['change'] });
  if (seq !== this._tSeq || this._c !== c) return;
  const hs = this._hourSplits(hours, pvIds, y), total = k => hs.reduce((a, x) => a + (x[k] || 0), 0);
  const close = (k, v) => Math.abs(total(k) - v) <= Math.max(0.5, Math.abs(v) * 0.05);
  if (hs.length && close('pv', pv) && close('buy', buy) && close('sell', sell) && close('charge', charge) && close('discharge', dis)) {
   fresh.pvCharge = total('pvCharge'); fresh.gridCharge = total('gridCharge'); fresh.pvDirect = total('pvDirect'); fresh.gridDirect = total('gridDirect');
  }
 } catch (e) { /* Aggregate fallback remains energy-conserving. */ }
}
if (seq !== this._tSeq || this._c !== c) return;
this._dmd = fresh;
this._tT = Date.now(); this._tDk = dk; this._tP = null;
try { if (this.isConnected && !this._invalid) { this._read(); this._ui(); if ((this._sec || 'ring') === 'tech') this._tui(); } } catch (e) {}
this._tSched(300000);
}).catch(() => {
if (seq !== this._tSeq) return;
this._tP = null; this._tT = 0; this._tK = '';
this._tSched(60000);
});
this._tP = p;
return p;
}
async _year(quick) {
this._yl = Date.now(); const c = this._c, y = c && c.year, h = this._h, seq = this._ySeq = (this._ySeq || 0) + 1;
if (!y || !h) return;
const validId = id => typeof id === 'string' && !!id.trim();
const yPv = [...new Set((Array.isArray(y.pv) ? y.pv : [y.pv]).filter(validId))];
const ids = [...new Set([...yPv, y.buy, y.sell, y.charge, y.discharge].filter(validId))];
if (!ids.length) return;
try {
const now = new Date(), Y0 = now.getFullYear(), cm = now.getMonth(), start = Number(y.start_year);
const startYear = statisticStartYear(y,now);
const s = new Date(quick ? Y0 : startYear, 0, 1);
const time = x => x == null || x === '' ? NaN : (typeof x === 'number' || /^\d+$/.test(x) ? Number(x) : Date.parse(x));
const dkey = this._dayKey(now);
const key = ids.join('|') + '|' + s.getFullYear() + (quick ? '|q' : '') + '|' + dkey;
let r;
const st = (function () { try { return window.localStorage; } catch (e) { return null; } })();
const sKey = 'pl:y3:' + key;
let cachedY = null;
if (YC && YC.key === key && Date.now() - YC.t < 15 * 60000) r = YC.r;
else if (YCP && YCP.key === key) r = await YCP.p;
else if (st && (cachedY = (function () { try { const o = JSON.parse(st.getItem(sKey) || 'null'); return o && o.t && o.r && Date.now() - o.t < 86400000 ? o : null; } catch (e) { return null; } })())) {
 r = cachedY.r; YC = { key: key, r: r, t: Date.now() };
 if (!quick && Date.now() - cachedY.t > 600000 && !this._yrf) { this._yrf = true; setTimeout(() => { this._yrf = false; if (this.isConnected && this._h && this._c && this._Y) { try { if (st) st.removeItem(sKey); } catch (e) {} this._yl = 0; YC = null; this._year(false); } }, 1200); }
}
else {
const q = (a, b, per) => h.callWS({ type: 'recorder/statistics_during_period', start_time: a.toISOString(), end_time: b.toISOString(), statistic_ids: ids, period: per, types: ['change'] });
const p = (async () => {
const jobs = [q(s, now, 'month')];
for (let yy = s.getFullYear(); yy <= Y0; yy++) jobs.push(q(new Date(yy, cm, 1), yy === Y0 ? now : new Date(yy, cm + 1, 1), 'day'));
const rs = await Promise.all(jobs), out = {};
ids.forEach(id => { let a = (rs[0][id] || []).filter(x => x && Number.isFinite(time(x.start)) && new Date(time(x.start)).getMonth() !== cm); for (let k = 1; k < rs.length; k++) a = a.concat(rs[k][id] || []); out[id] = a; });
return out;
})();
YCP = { key: key, p: p };
try { r = await p; } finally { YCP = null; }
YC = { key: key, r: r, t: Date.now() };
try { if (st) { st.setItem(sKey, JSON.stringify({ t: Date.now(), r: r })); for (let i = st.length - 1; i >= 0; i--) { const k2 = st.key(i); if (k2 && (/^pl:y[23]:/.test(k2)) && k2 !== sKey) { const o2 = JSON.parse(st.getItem(k2) || 'null'); if (!o2 || !o2.t || Date.now() - o2.t > 86400000) st.removeItem(k2); } } } } catch (e) {}
}
if (seq !== this._ySeq || this._c !== c) return;
const days = {};
const coveredYear = new Set(), coveredMonth = new Set(), coveredDay = new Set(), coveredTotal = new Set(), techCoverage = {};
const dmD = { pv: 0, buy: 0, sell: 0, charge: 0, discharge: 0 }, dmM = { pv: 0, buy: 0, sell: 0, charge: 0, discharge: 0 };
ids.forEach(id => (r[id] || []).forEach(x => {
 if (!x || x.change == null || x.change === '' || !Number.isFinite(Number(x.change))) return;
 const t = time(x.start);
 if (!Number.isFinite(t) || t < +s || t > +now) return;
 const dt = new Date(t);
 const scaled = Number(x.change) * this._escale(id);
 if (!Number.isFinite(scaled)) return;
 (days[t] = days[t] || {})[id] = scaled;
 coveredTotal.add(id);
 const ym = dt.getFullYear() + '-' + String(dt.getMonth()+1).padStart(2,'0'); if (!techCoverage[id] || ym < techCoverage[id]) techCoverage[id] = ym;
 if (dt.getFullYear() === Y0) { coveredYear.add(id); if (dt.getMonth() === cm) { coveredMonth.add(id); if (dt.getDate() === now.getDate()) coveredDay.add(id); } }
}));
const Y = now.getFullYear(), md = now.getMonth() * 100 + now.getDate();
const out = {};
const required = { pv: yPv, buy: [y.buy].filter(validId), sell: [y.sell].filter(validId), load: ids };
const period = () => ({ m: new Array(12).fill(0), seen: new Array(12).fill(0), closedSeen: new Array(12).fill(0), closed: 0, ytd: 0, rem: 0, first: 12 });
MET.forEach(m => { const p = period(); out[m.k] = { ...p, m2: p.m, yr: {} }; });
out.__chg = 0; out.__dis = 0; out.__totalChg = 0; out.__totalDis = 0;
const covered = set => ids.length > 0 && ids.every(id => set.has(id));
out.__hasCurrent = covered(coveredYear); out.__hasTotal = covered(coveredTotal); out.__techCoverage = techCoverage;
out.__flow = { pv: 0, battery: 0, grid: 0, gridCharge: 0 }; out.__totalFlow = { ...out.__flow };
const addFlow = (target, flow) => Object.keys(target).forEach(k => { target[k] += flow[k] || 0; });
Object.keys(days).forEach(k => {
const dt = new Date(isNaN(+k) ? k : +k), o = days[k], g = id => o[id] || 0;
const pv = yPv.reduce((a, id) => a + g(id), 0), buy = g(y.buy), sell = g(y.sell);
const load = Math.max(0, pv + buy + g(y.discharge) - sell - g(y.charge));
const v = { pv, load, buy, sell }, mo = dt.getMonth(), cur = dt.getFullYear() === Y, dmd = mo * 100 + dt.getDate();
if (cur && mo === cm) { const _ch = g(y.charge), _di = g(y.discharge); const add = o => { o.pv += pv; o.buy += buy; o.sell += sell; o.charge += _ch; o.discharge += _di; }; add(dmM); if (dt.getDate() === now.getDate()) add(dmD); }
const flow = allocateLoad(pv, buy, sell, g(y.charge), g(y.discharge));
if (cur && dmd <= md) { out.__chg += g(y.charge); out.__dis += g(y.discharge); addFlow(out.__flow, flow); }
out.__totalChg += g(y.charge); out.__totalDis += g(y.discharge); addFlow(out.__totalFlow, flow);
MET.forEach(m => {
const q = out[m.k], x = v[m.k];
const yy = dt.getFullYear(), Z = cur ? q : (q.yr[yy] || (q.yr[yy] = period()));
Z.m[mo] += x; if (dmd <= md) Z.ytd += x; else Z.rem += x;
const req = required[m.k], complete = req.length > 0 && req.every(id => Object.prototype.hasOwnProperty.call(o,id)) && (m.k !== 'load' || yPv.length > 0 || validId(y.buy));
if (complete) {
 Z.seen[mo]++; if (mo < Z.first) Z.first = mo;
 if (dmd < md) { Z.closedSeen[mo]++; Z.closed += x; }
}
});
});
const dmd0 = { pv: dmD.pv, grid: dmD.buy, feed: dmD.sell, batt_charge: dmD.charge, batt_discharge: dmD.discharge, load: Math.max(0, dmD.pv + dmD.buy + dmD.discharge - dmD.sell - dmD.charge) };
if (covered(coveredDay) && (!this._dmd || this._tDk !== dkey)) { this._dmd = dmd0; this._tDk = dkey; }
this._dmm = covered(coveredMonth) ? { pv: dmM.pv, grid: dmM.buy, feed: dmM.sell, batt_charge: dmM.charge, batt_discharge: dmM.discharge, load: Math.max(0, dmM.pv + dmM.buy + dmM.discharge - dmM.sell - dmM.charge) } : null;
this._dmmKey = dkey.slice(0,7);
if (this._dmm && dmM.charge > 0.05) {
try {
const rh = await h.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(Y, cm, 1).toISOString(), end_time: now.toISOString(), statistic_ids: ids, period: 'hour', types: ['change'] });
if (seq !== this._ySeq || this._c !== c) return;
const hs = this._hourSplits(rh, yPv, y);
if (hs.length) {
const sumK = k => hs.reduce((a, x) => a + (x[k] || 0), 0);
const close = (a, b) => Math.abs(a - b) <= Math.max(0.5, Math.abs(b) * 0.05);
if (close(sumK('pv'), dmM.pv) && close(sumK('buy'), dmM.buy) && close(sumK('sell'), dmM.sell) && close(sumK('charge'), dmM.charge) && close(sumK('discharge'), dmM.discharge)) {
const sg = k => sumK(k);
this._dmm.pvDirect = sg('pvDirect'); this._dmm.gridDirect = sg('gridDirect'); this._dmm.gridCharge = sg('gridCharge'); this._dmm.pvCharge = sg('pvCharge');
const td = new Date(), ty = td.getFullYear(), tm = td.getMonth(), tday = td.getDate();
const hsD = hs.filter(x => { const dd = new Date(x.t); return dd.getFullYear() === ty && dd.getMonth() === tm && dd.getDate() === tday; });
if (hsD.length && this._dmd) {
const sumD = k => hsD.reduce((a, x) => a + (x[k] || 0), 0);
this._dmd.pvDirect = sumD('pvDirect'); this._dmd.gridDirect = sumD('gridDirect'); this._dmd.gridCharge = sumD('gridCharge'); this._dmd.pvCharge = sumD('pvCharge');
}
}
}
} catch (e) {}
}
this._refMonth = Math.max(1, ...out.pv.m2, ...Object.keys(out.pv.yr).flatMap(y2 => out.pv.yr[y2].m));
this._refYear = Math.max(1, out.pv.m2.reduce((a, b) => a + b, 0), ...Object.keys(out.pv.yr).map(y2 => out.pv.yr[y2].m.reduce((a, b) => a + b, 0)));
let _dmx = 0; Object.keys(days).forEach(k => { const dt = new Date(isNaN(+k) ? k : +k); if (dt.getMonth() !== cm) return; const o = days[k]; const pvD = yPv.reduce((a, id) => a + (o[id] || 0), 0); if (pvD > _dmx) _dmx = pvD; });
this._refDay = Math.max(1, _dmx, dmD.pv);
this._Y = out; this._yy = Y; this._yqk = !!quick;
setTimeout(() => { if (!this._invalid) { this._read(); this._ui(); if ((this._sec || 'ring') === 'tech') this._tui(); } }, 0);
const yrs0 = [...new Set(MET.flatMap(m => Object.keys(out[m.k].yr).filter(z => out[m.k].yr[z].seen.some(Boolean)).map(Number)))].filter(z => z < Y).sort((a,b) => a-b);
if (this._cy === undefined || yrs0.indexOf(this._cy) < 0) this._cy = yrs0.indexOf(Y - 1) >= 0 ? Y - 1 : (yrs0.length ? yrs0[yrs0.length - 1] : Y - 1);
this._yui();
} catch (e) { if (seq !== this._ySeq || this._c !== c) return; this._yl = 0; if (!this._Y) { const R = this.shadowRoot, ysE = R && R.getElementById('ys'), ybE = R && R.getElementById('yb'); if (ysE) ysE.innerHTML = this._yearPlaceholder(false); if (ybE) { ybE.removeAttribute('aria-busy'); ybE.innerHTML = ''; } const ylE = R && R.getElementById('yl'); if (ylE) ylE.textContent = T('Daten konnten nicht geladen werden'); const yaxE = R && R.getElementById('yax'); if (yaxE) yaxE.innerHTML = ''; const cypE = R && R.getElementById('cyp'); if (cypE) cypE.innerHTML = ''; } }
this._yq = !!quick;
this._yg = 0;
}
_yui() {
 const R = this.shadowRoot, Q = this._Y; if (!Q || !R.getElementById('mp')) return;
 const k = this._ym, m = MET.find(x => x.k === k), f = (v, d) => this._f(v, d), Y = this._yy, CY = this._cy || (Y - 1), Q0 = Q[k];
 const yrs = Object.keys(Q0.yr).filter(z => Q0.yr[z].seen.some(Boolean)).map(Number).filter(z => z < Y).sort((a,b)=>a-b);
 const selected = yrs.includes(CY) ? CY : yrs[yrs.length-1]; if (selected !== undefined && selected !== CY) { this._cy = selected; return this._yui(); }
 const Z = Q0.yr[CY] || { m: new Array(12).fill(0), seen: new Array(12).fill(0), closedSeen: new Array(12).fill(0), closed: 0, ytd: 0, rem: 0, first: 12 };
 const today = new Date(), cm = today.getMonth(), curHas = Q0.seen.some(Boolean), prevHas = yrs.includes(CY);
 const allBefore = (v, yy) => Array.from({length:cm},(_,i)=>v.closedSeen[i]>0).every(Boolean) && v.closedSeen[cm] >= Math.min(today.getDate()-1,new Date(yy,cm+1,0).getDate());
 const prevFull = prevHas && Z.seen.every((n,i)=>n >= (i === cm ? new Date(CY,i+1,0).getDate() : 1));
 const comparable = curHas && prevHas && allBefore(Q0,Y) && allBefore(Z,CY);
 const q = { m1: Z.m, m2: Q0.m2, ytd: Q0.ytd, ytdL: Z.closed, remL: Z.ytd+Z.rem-Z.closed }, fac = comparable && q.ytdL > 0 ? Math.min(1.5, Math.max(0.5, Q0.closed / q.ytdL)) : 1;
 q.tot1 = Z.ytd + Z.rem; q.exp = Q0.closed + q.remL * fac;
 const setH = (el, html) => { if (el && el._plH !== html) { el._plH = html; el.innerHTML = html; } };
 const cyp = R.getElementById('cyp');
 const oldY = cyp.querySelectorAll('button[data-y]');
 const sameY = oldY.length === yrs.length && yrs.every((z, i) => +oldY[i].dataset.y === z);
 if (!sameY) cyp.innerHTML = yrs.map(z => '<button type="button" data-y="' + z + '">' + z + '</button>').join('');
 cyp.querySelectorAll('button[data-y]').forEach(b => {
  const z = +b.dataset.y, on = z === CY, ttl = Q0.yr[z].first > 0 ? T('Daten erst ab Monat') + ' ' + (Q0.yr[z].first + 1) : (Q0.yr[z].seen.every((n,i)=>n >= (i===cm ? new Date(z,i+1,0).getDate() : 1)) ? T('vollst\u00e4ndig') : T('Daten'));
  if (b.classList.contains('on') !== on) b.classList.toggle('on', on);
  if (b.title !== ttl) b.title = ttl;
 });
 if (!cyp._plYBound) {
  cyp._plYBound = true;
  cyp.addEventListener('click', e => {
   const b = e.target && e.target.closest ? e.target.closest('button[data-y]') : null; if (!b) return;
   const yv = +b.dataset.y; if (yv === this._cy) return;
   this._cy = yv; this._yui();
  });
 }
 R.querySelectorAll('#mp button').forEach(b => { const on = b.dataset.m === k; if (b.classList.contains('on') !== on) b.classList.toggle('on', on); });
 const yrEl = R.querySelector('.yr'); if (yrEl) { const cl = 'yr ' + k; if (yrEl.className !== cl) yrEl.className = cl; }
 if (this.dataset && this.dataset.tint !== k) this.dataset.tint = k;
 const ylEl = R.getElementById('yl');
 if (ylEl) { const ylTx=!prevHas?T('noch keine Daten'):CY+' '+T('gegen')+' '+Y;const note=prevHas&&Z.first>0?(LANG==='en'?'from month ':'ab Monat ')+(Z.first+1):'';setH(ylEl,escapeHTML(ylTx)+(note?'<small class="y-note">'+escapeHTML(note)+'</small>':'')); }
 const dl = q.ytdL > 0 ? (Q0.closed / q.ytdL - 1) * 100 : 0;
 const kw = v => Math.abs(v) >= 1000 ? f(v / 1000, 1) + '<small>MWh</small>' : f(v, 0) + '<small>kWh</small>';
 const dz = q.tot1 > 0 ? (q.exp / q.tot1 - 1) * 100 : 0;
 const cls = v => Math.abs(v) < 0.5 ? 'eq' : ((v > 0) === (m.good > 0) ? 'up' : 'dn');
 const dl2 = (v, lab2) => '<div><b class="' + cls(v) + '">' + (Math.abs(v) < 0.5 ? '\u2013' : (v > 0 ? '+' : '\u2212')) + f(Math.abs(v), 1) + ' %</b><span class="lb">' + lab2 + '</span></div>';
 setH(R.getElementById('ys'),
  '<div class="ycap">' + Y + ' \u00b7 laufend</div>' +
  '<div class="kst"><div class="krow"><span class="l">' + (LANG === 'en' ? 'THROUGH YESTERDAY' : 'BIS GESTERN') + '</span><span class="v">' + (curHas ? kw(Q0.closed) : '–') + '</span></div><div class="cmp">' + (comparable && q.ytdL > 0 ? dl2(dl, 'GEGEN\u00dcBER ' + CY) : '') + '</div></div>' +
  '<div class="kst"><div class="krow"><span class="l">ERWARTET</span><span class="v">' + (prevFull && comparable ? kw(q.exp) : '–') + '</span></div><div class="cmp">' + (prevFull && comparable && q.tot1 > 0 ? dl2(dz, 'GEGEN\u00dcBER GESAMTJAHR ' + CY) : '') + '</div></div>' +
  '<div class="ydiv"></div>' +
  '<div class="ycap">' + CY + ' \u00b7 vorjahr</div>' +
  '<div class="kst"><div class="krow"><span class="l">GLEICHER ZEITRAUM</span><span class="v">' + (comparable ? kw(q.ytdL) : '–') + '</span></div></div>' +
  '<div class="kst"><div class="krow"><span class="l">GESAMTJAHR</span><span class="v">' + (prevFull ? kw(q.tot1) : '–') + '</span></div></div>');
 const mo = new Date().getMonth(), mx = Math.max(1, ...q.m1, ...q.m2), lab = 'JFMAMJJASOND';
 const mn = Array.from({ length: 12 }, (_, i) => { try { return new Intl.DateTimeFormat(this._loc(), { month: 'long' }).format(new Date(2020, i, 1)); } catch (e) { return lab[i]; } });
 let b = '', trs = '', tPrev = 0, tCur = 0;
 const specs = [];
 for (let i = 0; i < 12; i++) {
  const v1 = q.m1[i] || 0, v2 = q.m2[i] || 0, a = v1 / mx * 100, c = v2 / mx * 100, has = i <= mo && Q0.seen[i] > 0, hasPrev = prevHas && Z.seen[i] > 0;
  tPrev += hasPrev ? v1 : 0; tCur += has ? v2 : 0;
  const desc = mn[i] + ': ' + CY + ' ' + (hasPrev ? f(v1, 0) + ' kWh' : T('noch keine Daten')) + (has ? ', ' + Y + ' ' + f(v2, 0) + ' kWh' : ', ' + Y + ' ' + T('noch keine Daten'));
  const tip = Y + ': ' + (has ? f(v2, 0) + ' kWh' : T('noch keine Daten')) + ' · ' + CY + ': ' + (hasPrev ? f(v1, 0) + ' kWh' : T('noch keine Daten'));
  const h1 = (hasPrev && v1 > 0 ? Math.max(3, a) : 0), h2 = (has && v2 > 0 ? Math.max(3, c) : 0);
  specs.push({ cur: i === mo, h1: h1 + '%', h2: h2 + '%', desc: desc, tip: tip });
  b += '<div class="mg' + (i === mo ? ' cur' : '') + '" style="--i:' + i + '" role="img" tabindex="0" aria-label="' + desc + '" data-tip="' + tip + '"><div class="mb"><i class="p" style="height:' + h1 + '%"></i><i class="c" style="background:' + m.c + ';height:' + h2 + '%"></i></div><span>' + lab[i] + '</span></div>';
  trs += '<tr><td>' + mn[i] + '</td><td>' + (hasPrev ? f(v1, 0) + ' kWh' : '–') + '</td><td>' + (has ? f(v2, 0) + ' kWh' : '\u2013') + '</td></tr>';
 }
 setH(R.getElementById('yax'), '<span>' + f(mx, 0) + '</span><span>' + f(mx / 2, 0) + '</span><span>0 kWh</span>');
 const ybEl = R.getElementById('yb');
 if (ybEl) {
  const ybLabel = T(m.n) + ': ' + T('Monatsvergleich') + ' ' + CY + ' ' + T('und') + ' ' + Y + ', ' + T('Skala 0 bis') + ' ' + f(mx, 0) + ' kWh';
  if (ybEl.hasAttribute('aria-busy')) ybEl.removeAttribute('aria-busy');
  if (ybEl.getAttribute('role') !== 'group') ybEl.setAttribute('role', 'group');
  if (ybEl.getAttribute('aria-label') !== ybLabel) ybEl.setAttribute('aria-label', ybLabel);
  const bars = ybEl.querySelectorAll('.mg');
  if (bars.length !== 12) {
   ybEl.innerHTML = b;
  } else {
   specs.forEach((s, i) => {
    const el = bars[i];
    if (el.classList.contains('cur') !== s.cur) el.classList.toggle('cur', s.cur);
    const p = el.querySelector('.mb .p'), c = el.querySelector('.mb .c');
    if (p && p.style.height !== s.h1) p.style.height = s.h1;
    if (c) {
     if (c.style.height !== s.h2) c.style.height = s.h2;
     if (c._plCol !== m.c) { c._plCol = m.c; c.style.background = m.c; }
    }
    if (el.getAttribute('aria-label') !== s.desc) el.setAttribute('aria-label', s.desc);
    if (el.dataset.tip !== s.tip) el.dataset.tip = s.tip;
   });
  }
  if (this._yTipIdx != null) { const ab = ybEl.querySelectorAll('.mg[data-tip]')[this._yTipIdx]; if (ab) { if (!ab.classList.contains('tipon')) ab.classList.add('tipon'); } else this._yTipIdx = null; }
  if (!ybEl._plTipBound) {
   ybEl._plTipBound = true;
   ybEl.addEventListener('pointerdown', e => { const bar = e.target && e.target.closest ? e.target.closest('.mg[data-tip]') : null; if (!bar) return; const bars2 = Array.from(ybEl.querySelectorAll('.mg[data-tip]')); const idx = bars2.indexOf(bar); ybEl.querySelectorAll('.mg.tipon').forEach(x => { if (x !== bar) x.classList.remove('tipon'); }); bar.classList.add('tipon'); this._yTipIdx = idx; });
  }
  if (!this._yTipDoc) {
   this._yTipDoc = ev => { try { const r = this.shadowRoot; if (!r) return; const path = ev.composedPath ? ev.composedPath() : []; const hit = path.some(n => n && n.classList && n.classList.contains && n.classList.contains('mg')); if (!hit) { r.querySelectorAll('#yb .mg.tipon').forEach(x => x.classList.remove('tipon')); this._yTipIdx = null; } } catch (e) {} };
   document.addEventListener('pointerdown', this._yTipDoc, true);
  }
 }
 setH(R.getElementById('ylg'), '<span><b class="swp"></b>' + CY + ' \u00b7 ' + (prevHas ? f(tPrev, 0) + ' kWh' : '–') + '</span><span><b style="background:' + m.c + '"></b>' + Y + ' \u00b7 ' + (curHas ? f(tCur, 0) + ' kWh' : '–') + '</span><span class="yunit">' + T('Skala') + ' 0\u2013' + f(mx, 0) + ' kWh</span>');
 setH(R.getElementById('ybtb'), '<table><caption>' + T(m.n) + ', ' + T('Monatswerte in kWh') + '</caption><thead><tr><th>' + T('Monat') + '</th><th>' + CY + '</th><th>' + Y + '</th></tr></thead><tbody>' + trs + '</tbody></table>');
}
_yearPlaceholder(loading) {
 const y=new Date().getFullYear(),cap=(title)=>'<div class="ycap">'+title+'</div>',v=loading?'<span class="sk" aria-hidden="true"></span>':'–';
 const row=(label,compare)=>'<div class="kst year-placeholder"><div class="krow"><span class="l">'+label+'</span><span class="v">'+v+'</span></div>'+(compare?'<div class="cmp" aria-hidden="true"></div>':'')+'</div>';
 return cap(y+' · laufend')+row(LANG==='en'?'THROUGH YESTERDAY':'BIS GESTERN',true)+row(T('ERWARTET'),true)+'<div class="ydiv"></div>'+cap((y-1)+' · vorjahr')+row(T('GLEICHER ZEITRAUM'),false)+row(T('GESAMTJAHR'),false);
}
_ySkeleton() {
 const R = this.shadowRoot; if (!R) return;
 const ysE = R.getElementById('ys');
 if (ysE) ysE.innerHTML = this._yearPlaceholder(true);
 const ybE = R.getElementById('yb');
 if (ybE) { ybE.setAttribute('aria-busy', 'true'); ybE.innerHTML = '<div class="ysk" style="width:100%;padding:0" aria-hidden="true"><div class="skbars">' + Array.from({ length: 12 }, (_, i) => '<span class="sk" style="height:' + (18 + ((i * 37) % 58)) + '%"></span>').join('') + '</div></div>'; }
 const ylg = R.getElementById('ylg'); if (ylg) ylg.innerHTML = '';
 const yaxE = R.getElementById('yax'); if (yaxE) yaxE.innerHTML = '<span class="sk"></span><span class="sk"></span><span class="sk"></span>';
 const cyp = R.getElementById('cyp'); if (cyp) cyp.innerHTML = '<span class="sk" style="width:58px;height:34px;border-radius:999px;display:inline-block" aria-hidden="true"></span>';
 const yl = R.getElementById('yl'); if (yl) yl.textContent = T('Daten werden geladen \u2026');
}
_col(f, w) {
const act = []; let acc = 0;
for (let i = 0; i < 3; i++) { if (w[i] > 0.004) act.push({ i, lo: acc, hi: acc + w[i] }); acc += w[i]; }
if (!act.length) return [120, 135, 165];
let k = act.findIndex(s => f < s.hi); if (k < 0) k = act.length - 1;
return SRC[act[k].i].c;
}
_draw(t) {
const cv = this._cv, G = this._g; if (!cv || !G) return;
const ctx = cv.getContext('2d'), dpr = this._dpr;
ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, G.W, G.H);
const tg = this._tgt || [0, 0, 0];
const nz = a => { const s = a[0] + a[1] + a[2]; return s > 0.001 ? a.map(x => x / s) : [0, 0, 0]; };
const gr = [120, 135, 165], cw = (ff, ww) => (ww[0] + ww[1] + ww[2] > 0.001) ? this._col(ff, ww) : gr;
const wc = this._wc || (this._wc = [0, 0, 0]);
const tr = this._tr;
if (tr && tr.t0 === null) { wc[0] = tg[0]; wc[1] = tg[1]; wc[2] = tg[2]; }
const dt = Math.min(0.1, Math.max(0, (t || 0) - (this._lt === undefined ? (t || 0) : this._lt))); this._lt = t || 0; for (let i = 0; i < 3; i++) wc[i] += (tg[i] - wc[i]) * (1 - Math.exp(-dt / 0.9));
const wS = nz(wc), wT = wS; let p = 0, wF = gr;
if (t - (this._edT || 0) > 0.2) { this._edT = t || 0; this._edge(wS); }
if (tr) {
if (tr.t0 === null) { tr.t0 = t; tr.dur = Math.max(0.26, 0.6 * 2.8 / 6.2832 * (2.2 - 1.0 * (this._I || 0))); }
p = Math.min(1.12, (t - tr.t0) / (tr.dur || 0.8)); wF = nz(tr.from);
if (p >= 1.12) this._tr = null;
}
const TAU = 6.2832, cx = G.cx, cy = G.cy, Rh = G.Rh, SH = G.SH, tt = t || 0;
this._I = (this._I || 0) + ((this._inten || 0) - (this._I || 0)) * (1 - Math.exp(-dt / 3));
const I = this._I;
const per = 2.4 - 1.2 * I; this._ph = (this._ph || 0) + dt * TAU / per; const ph = this._ph;
const wSz = 0.46 + 0.30 * I, wAl = 0.26 + 0.24 * I;
const rIn = SH * 0.315, gd = (SH * 0.56 - rIn) / 6;
const gld = ctx.createRadialGradient(cx, cy, 0, cx, cy, rIn);
gld.addColorStop(0, 'rgba(150,175,225,.05)'); gld.addColorStop(1, 'rgba(150,175,225,0)');
ctx.fillStyle = gld; ctx.beginPath(); ctx.arc(cx, cy, rIn, 0, TAU); ctx.fill();
for (let k = 0; k < 7; k++) {
const kk = k / 6, r0 = rIn + k * gd;
const wave = Math.pow(0.5 + 0.5 * Math.sin(ph - kk * 2.8), 2.0) * (1 - 0.3 * kk);
const th = kk;
const base = SH * (0.0114 - 0.0026 * kk);
const n = Math.max(10, Math.round(TAU * r0 / (base * 5.2)));
const al0 = (0.58 + 0.32 * (1 - kk)) * (1 - 0.38 * Math.pow(kk, 1.6));
for (let j = 0; j < n; j++) {
const h1 = fr(Math.sin(j * 12.9898 + k * 78.233) * 43758.5453);
const h2 = fr(Math.sin(j * 39.3467 + k * 11.135) * 43758.5453);
const a = (j + (k % 2) * 0.5) / n * TAU - 1.5708;
const f = (((a + 1.5708) / TAU) % 1 + 1) % 1;
let col;
if (this._tr) col = (p > th ? cw(f, wT) : cw(f, wF));
else col = cw(f, wS);
const dk = k * 4096 + j, dcm = this._dc || (this._dc = {}), cur = dcm[dk] || (dcm[dk] = col.slice()), ka = 1 - Math.exp(-dt / 0.45);
cur[0] += (col[0] - cur[0]) * ka; cur[1] += (col[1] - cur[1]) * ka; cur[2] += (col[2] - cur[2]) * ka; col = cur;
const shim = 0.5 + 0.5 * Math.cos(2 * a - tt * 0.8 + kk * 0.5);
const sz = Math.max(0.55, base * (1 + wSz * wave) * (1 + 0.10 * shim) * (1 + 0.12 * (h1 - 0.5)));
const al = Math.min(1, al0 * (1 + wAl * wave) * (1 + 0.15 * shim) * (0.94 + 0.06 * Math.sin(tt * 0.7 + h2 * 6.28)));
const lit = Math.min(0.5, wave * 0.5);
const cc = lit > 0.01 ? mix(col, [255, 255, 255], lit * 0.2) : col;
ctx.fillStyle = 'rgba(' + (cc[0] | 0) + ',' + (cc[1] | 0) + ',' + (cc[2] | 0) + ',' + al.toFixed(3) + ')';
ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, sz, 0, TAU); ctx.fill();
}
}
this._batt(t);
this._ovl(wS, dt);
}
_arcGeo(W, H, cx, cy, Rh, nar) {
const svg = this.shadowRoot.getElementById('arcs'); if (!svg) return;
const D = Math.PI / 180;
let Ra = Rh + (nar ? 94 : 138), t1 = 12, t2 = 55;
for (; Ra > Rh + 44; Ra -= 4) {
const sm = Math.min(0.9, (H / 2 - 6) / (Ra + 26)), cm = Math.min(1, (W / 2 - 6) / (Ra + 26));
t2 = Math.min(58, Math.asin(sm) / D); t1 = Math.max(12, Math.acos(cm) / D);
if (t2 - t1 >= 20) break;
}
this._g.Ra = Ra;
const pt = (r, a) => (cx + Math.cos(a * D) * r).toFixed(1) + ' ' + (cy + Math.sin(a * D) * r).toFixed(1);
const arc = (r, a, b) => 'M ' + pt(r, a) + ' A ' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 0 ' + (b > a ? 1 : 0) + ' ' + pt(r, b);
const G = [
{ k: 'k4', fs: -180 + t1, fe: -180 + t2, ts: -180 + t1, te: -180 + t2, top: true },
{ k: 'k3', fs: -t1, fe: -t2, ts: -t2, te: -t1, top: true },
{ k: 'k1', fs: 180 - t1, fe: 180 - t2, ts: 180 - t1, te: 180 - t2, top: false },
{ k: 'k2', fs: t1, fe: t2, ts: t2, te: t1, top: false }
];
let h = '';
G.forEach(g => {
const rt = g.top ? Ra + 12 : Ra + 18;
h += '<g class="ag ' + g.k + '"><path class="agt" d="' + arc(Ra, g.fs, g.fe) + '"/>' +
'<path class="agf" id="agf_' + g.k + '" pathLength="100" d="' + arc(Ra, g.fs, g.fe) + '" stroke-dasharray="0 100"/>' +
(g.k === 'k3' ? '<path class="agw agwo" id="agw_k3" pathLength="100" d="' + arc(Ra, g.fs, g.fe) + '"/><path class="agw agwi" id="agw2_k3" style="stroke:url(#g3c)" pathLength="100" d="' + arc(Ra, g.fs, g.fe) + '"/>' : '') +
'<path id="agp_' + g.k + '" d="' + arc(rt, g.ts, g.te) + '" fill="none" stroke="none"/>' +
'<text><textPath href="#agp_' + g.k + '" startOffset="50%" text-anchor="middle"><tspan class="agl" id="agl_' + g.k + '"></tspan><tspan class="agv" id="agv_' + g.k + '" dx="6"></tspan></textPath></text>' +
(g.k === 'k3' ? '<path id="agp3b" d="' + arc(rt - 32, g.ts - 18, g.te + 18) + '" fill="none" stroke="none"/><text class="agtm"><textPath href="#agp3b" startOffset="50%" text-anchor="middle"><tspan id="agl3b"></tspan></textPath></text>' : '') + '</g>';
});
svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.innerHTML = h; const g3s = G.find(q => q.k === 'k3'); if (g3s) { const NSy = 'http://www.w3.org/2000/svg', Dg = Math.PI / 180; const df = document.createElementNS(NSy, 'defs'); const mkG = (id, c0, c1, rev) => { const g = document.createElementNS(NSy, 'linearGradient'); g.setAttribute('id', id); g.setAttribute('gradientUnits', 'userSpaceOnUse'); g.setAttribute('x1', (cx + Math.cos((rev ? g3s.fe : g3s.fs) * Dg) * Ra).toFixed(1)); g.setAttribute('y1', (cy + Math.sin((rev ? g3s.fe : g3s.fs) * Dg) * Ra).toFixed(1)); g.setAttribute('x2', (cx + Math.cos((rev ? g3s.fs : g3s.fe) * Dg) * Ra).toFixed(1)); g.setAttribute('y2', (cy + Math.sin((rev ? g3s.fs : g3s.fe) * Dg) * Ra).toFixed(1)); [c0, c1].forEach((c, ix) => { const st = document.createElementNS(NSy, 'stop'); st.setAttribute('offset', ix ? '1' : '0'); st.setAttribute('stop-color', c); g.appendChild(st); }); df.appendChild(g); }; const tkg = this._hex || { batt: '#26a69a', bad: '#f87171' }; mkG('g3c', tkg.batt, this._plTheme === 'light' ? '#5eead4' : '#a8f7ec'); mkG('g3r', this._plTheme === 'light' ? '#fca5a5' : '#ffb0aa', tkg.bad, true); svg.insertBefore(df, svg.firstChild); const bmid = (g3s.fs + g3s.fe) / 2, ba = bmid * Dg, br = Ra; const bEl = document.createElementNS(NSy, 'path'); bEl.setAttribute('class', 'agb'); bEl.setAttribute('id', 'agb_k3'); bEl.setAttribute('transform', 'translate(' + (cx + Math.cos(ba) * br).toFixed(1) + ' ' + (cy + Math.sin(ba) * br).toFixed(1) + ') rotate(' + (bmid + 90).toFixed(0) + ') scale(1.4)'); bEl.setAttribute('d', 'M 0 -5.6 L -3.2 0.6 L -0.3 0.6 L -1.3 5.6 L 3.2 -0.6 L 0.3 -0.6 Z'); (svg.querySelector('g.k3') || svg).appendChild(bEl); }
this._ag = { G, Ra, W, arc, cx, cy, D }; this._ap3 = -1;
this._arcs();
}
_arcs() {
const R = this.shadowRoot, A = this._ag, d = this._d; if (!A || !d || !R) return;
const c = this._c, mode = this._mode, nar = this._nar;
const txt = id => { const e = R.getElementById(id); return e ? e.innerHTML.replace(/<small>/g, '\u2009').replace(/<[^>]+>/g, '') : ''; };
const maxP = this._mp || 1000;
let pvp;
if (mode === 'live') pvp = Math.max(0, d.pv) / maxP;
else if (mode === 'month') pvp = d.mPv / (c.ref_month || this._refMonth || d.mPv || 1);
else if (mode === 'year') pvp = d.yPv / (c.ref_year || this._refYear || d.yPv || 1);
else pvp = d.pvDay / (c.ref_day || this._refDay || d.pvDay || 1);
const kp = this._kp || { aut: 0, slf: 0 };
const V = {
k4: { l: 'PV', v: txt('k4'), p: pvp, col: 'var(--pl-pv)' },
k3: { l: nar ? 'BATT.' : 'BATTERIE', v: txt('k3'), p: (d.soc || 0) / 100, col: this._pcol(d.soc || 0) },
k1: { l: 'AUTARKIE', v: txt('k1'), p: kp.aut / 100, col: this._pcol(kp.aut) },
k2: { l: nar ? 'SELBSTVERBR.' : 'SELBSTVERBRAUCH', v: txt('k2'), p: kp.slf / 100, col: this._pcol(kp.slf) }
};
A.G.forEach(g => {
const q = V[g.k], p = Math.max(0, Math.min(1, q.p || 0));
const f = R.getElementById('agf_' + g.k), l = R.getElementById('agl_' + g.k), v = R.getElementById('agv_' + g.k);
if (f) { f.style.strokeDasharray = (p * 100).toFixed(1) + ' 100'; f.style.stroke = q.col; f.style.strokeOpacity = p > 0.004 ? '1' : '0'; }
if (g.k === 'k3') {
const gg = R.querySelector('g.k3'), cg = R.getElementById('agw_k3');
const chg3 = mode === 'live' && (d.C || 0) > 40 && p < 0.985;
const dis3 = mode === 'live' && (d.D || 0) > 40 && (d.C || 0) <= 40 && p > 0.015;
if (cg) { const pk = Math.round(p * 1000) / 1000; if (this._ap3 !== pk + (dis3 ? 'd' : 'c')) { this._ap3 = pk + (dis3 ? 'd' : 'c'); const dd = A.arc(A.Ra, dis3 ? g.fs : g.fs + (g.fe - g.fs) * p, dis3 ? g.fs + (g.fe - g.fs) * p : g.fe); cg.setAttribute('d', dd); const wg = R.getElementById('agw_k3'); if (wg) wg.setAttribute('d', dd); const w2 = R.getElementById('agw2_k3'); if (w2) w2.setAttribute('d', dd); const g3r = R.getElementById('g3r'); if (g3r) { const a4 = (g.fs + (g.fe - g.fs) * p) * A.D; g3r.setAttribute('x1', (A.cx + Math.cos(a4) * A.Ra).toFixed(1)); g3r.setAttribute('y1', (A.cy + Math.sin(a4) * A.Ra).toFixed(1)); } const gr3 = R.getElementById('g3c'); if (gr3) { const a3 = (g.fs + (g.fe - g.fs) * p) * A.D; gr3.setAttribute('x1', (A.cx + Math.cos(a3) * A.Ra).toFixed(1)); gr3.setAttribute('y1', (A.cy + Math.sin(a3) * A.Ra).toFixed(1)); }  } }
if (gg) { gg.classList.toggle('chg', chg3); gg.classList.toggle('dis', dis3); } const w3i = R.getElementById('agw2_k3'); if (w3i) w3i.style.stroke = dis3 ? 'url(#g3r)' : 'url(#g3c)';
const t3 = R.getElementById('agl3b');
if (t3) {
let bt = '';
if (mode === 'live') {
const chg = (d.C || 0) > 40, dis = (d.D || 0) > 40;
const ec = this._etaClock(this._battEta(d.soc || 0, chg ? d.C : (dis ? -d.D : 0)));
bt = ec ? ('bis ' + ec) : '';
t3.style.letterSpacing = '';
} else {
const bChgE = Math.max(0, mode === 'month' ? (d.bChgMon || 0) : (mode === 'year' ? (d.bChgYear || 0) : (d.bChgDay || 0)));
const bDisE = Math.max(0, mode === 'month' ? (d.bDisMon || 0) : (mode === 'year' ? (d.bDisYear || 0) : (d.bDisDay || 0)));
if (bChgE >= 0.05 || bDisE >= 0.05) {
if (mode === 'month') {
const um = Math.max(bChgE, bDisE) >= 1000;
const mn = v => this._f(this._rndMin(Math.max(0, v) / (um ? 1000 : 1), 0), 0);
bt = '\u2191 ' + mn(bChgE) + '  \u2193 ' + mn(bDisE) + ' ' + (um ? 'MWh' : 'kWh');
} else {
const parseE = v => { const h = this._enMode(Math.max(0, v), mode); const m = /^(.*?)<small>(.*?)<\/small>$/.exec(h); return m ? { n: m[1], u: m[2] } : { n: h.replace(/<[^>]+>/g, ''), u: '' }; };
const ce = parseE(bChgE), de = parseE(bDisE);
bt = ce.u && ce.u === de.u ? ('\u2191 ' + ce.n + '  \u2193 ' + de.n + ' ' + ce.u) : ('\u2191 ' + ce.n + (ce.u ? ' ' + ce.u : '') + '  \u2193 ' + de.n + (de.u ? ' ' + de.u : ''));
}
}
t3.style.letterSpacing = '.02em';
}
if (t3.textContent !== bt) t3.textContent = bt;
t3.style.fill = q.col;
const tx3 = t3.closest('text'), p3 = R.getElementById('agp3b');
if (tx3 && p3) {
tx3.removeAttribute('textLength'); tx3.removeAttribute('lengthAdjust');
try { const pl3 = p3.getTotalLength(), tl3 = tx3.getComputedTextLength(); if (tl3 > pl3 - 3) { tx3.setAttribute('textLength', (pl3 - 3).toFixed(1)); tx3.setAttribute('lengthAdjust', 'spacingAndGlyphs'); } } catch (e) {}
}
}
}
if (l) l.textContent = q.l;
if (v) { v.textContent = q.v; v.style.fill = q.col; }
const tx = l && l.closest('text'), pth = R.getElementById('agp_' + g.k);
if (tx && pth) {
tx.removeAttribute('textLength');
const pl = pth.getTotalLength();
const TH = { k1: [[104, 'AUTARKIE'], [0, 'AUT.']], k2: [[122, 'SELBSTVERBRAUCH'], [0, 'SV']], k3: [[96, 'BATTERIE'], [0, 'BATT.']], k4: [[0, 'PV']] };
const rl = TH[g.k];
if (rl) { let pick = rl[rl.length - 1][1]; for (let ri = 0; ri < rl.length; ri++) { if (pl >= rl[ri][0]) { pick = rl[ri][1]; break; } } l.textContent = T(pick); }
if (tx.getComputedTextLength() > pl - 3) { tx.setAttribute('textLength', (pl - 3).toFixed(1)); tx.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
}
});
}
_battEta(soc, p) {
const c = this._c, h = this._h; if (!c) return null;
const P = Math.abs(p || 0); if (P < 60) return null;
const win = !!(c.winter_mode && h && h.states[c.winter_mode] && h.states[c.winter_mode].state === 'on');
const capK = this._d && this._d.bCap > 0 ? this._d.bCap / 1000 : (+c.battery_capacity || 0); if (capK <= 0) return null; const cap = capK * (win ? 1 - (+c.winter_reserve || 0) : 1);
const s = Math.min(100, Math.max(0, soc || 0));
const kW = P / 1000;
return ((p > 0 ? 100 - s : s) / 100 * cap) / kW;
}
_etaClock(h) {
if (h === null || !isFinite(h) || h <= 0) return null;
const t = new Date(Math.round((Date.now() + h * 3600e3) / 300000) * 300000);
return ('0' + t.getHours()).slice(-2) + ':' + ('0' + t.getMinutes()).slice(-2);
}
_batt(t) {
const R = this.shadowRoot; if (!R) return;
const el = R.querySelector('.ov.ba .baf'); if (!el) return;
const m = this._bm || 0, soc = this._bsoc || 0, MAXW = 12.8;
let w;
if (!m) w = MAXW * soc / 100;
else {
const per = m > 0 ? 2.4 : 2.8;
let p = (t / per) % 1;
p = Math.min(1, Math.max(0, (p - 0.06) / 0.82));
p = p * p * (3 - 2 * p);
w = MAXW * (m > 0 ? p : 1 - p);
}
const s = w.toFixed(2);
if (s !== this._bw) { this._bw = s; el.setAttribute('width', s); }
}
_ovl(w, dt) {
const G = this._g; if (!G || !this.shadowRoot) return;
try { const fdk = this.shadowRoot.querySelector('.kc.kfd'); if (fdk && isFinite(G.cy) && isFinite(G.Ra)) { const fh = fdk.offsetHeight || 30; const ft = Math.max(Math.round(G.cy - G.Ra) + 12, Math.round(fh / 2) + 10), fl = Math.round(G.cx); if (this._fdkP !== ft + '|' + fl) { this._fdkP = ft + '|' + fl; fdk.style.left = fl + 'px'; fdk.style.top = ft + 'px'; fdk.style.transform = 'translate(-50%,-50%)'; fdk.style.textAlign = 'center'; if (G.W) fdk.style.maxWidth = Math.round(G.W * 0.55) + 'px'; } } } catch (e) { }
const fl = this._fl;
if (fl) {
fl.u = Math.min(1, fl.u + (dt || 0.016) / fl.dur);
if (!fl.sw && fl.u >= 0.44) { this._off = [0, 0, 0]; this._oq = [0, 0, 0]; fl.sw = true; this._flSwap(); }
}
const R0 = G.Rh + (this._nar ? 18 : 28), TAU = 6.2832;
if (!this._ap) this._ap = [];
let acc = 0;
const wt = (() => { const tg = this._tgt; if (!tg) return w; const s = tg[0] + tg[1] + tg[2]; return s > 0.001 ? tg.map(x => x / s) : w; })();
for (let i = 0; i < 3; i++) {
const el = this.shadowRoot.getElementById('li' + [1, 3, 2][i]); if (!el) continue;
const wi = wt ? wt[i] : 0, mid = acc + wi / 2; acc += wi;
const hideB = i === 1 && (this._bShow === false || (this._mode !== 'live' && wi < 0.004));
el.classList.toggle('z', i === 1 ? hideB : (wi < 0.004));
let a = -1.5708 + mid * TAU;
const txt = el.textContent;
if (!this._ovm) { this._ovm = {}; this._ovt = []; }
if (this._ovt[i] !== txt) { this._ovt[i] = txt; const q = el.getBoundingClientRect(); this._ovm[i] = [q.width, q.height]; }
const bw = (this._ovm[i] || [60, 18])[0] || 60, bh = (this._ovm[i] || [60, 18])[1] || 18;
const pd = this._nar ? 18 : 3, pv = this._nar ? 8 : 3;
const rpAt = aa => R0 + Math.abs(Math.cos(aa)) * bw / 2 + Math.abs(Math.sin(aa)) * bh / 2;
const posAt = aa => [G.cx + Math.cos(aa) * rpAt(aa), G.cy + Math.sin(aa) * rpAt(aa)];
const sz = this._zones();
const hits = (x, y) => {
if (sz && sz.some(q => q && !(q.live && this._mode !== 'live') && x + bw / 2 > q.l && x - bw / 2 < q.r && y + bh / 2 > q.t && y - bh / 2 < q.b)) return true;
const ap = this._apt, om = this._ovm;
for (let j = 0; j < i; j++) {
if (!ap || !ap[j]) continue;
const oel = this.shadowRoot.getElementById('li' + [1, 3, 2][j]);
if (!oel || oel.classList.contains('z')) continue;
const m = (om && om[j]) || [60, 18], ow = m[0] || 60, oh = m[1] || 18;
if (Math.abs(x - ap[j][0]) < (bw + ow) / 2 + 2 && Math.abs(y - ap[j][1]) < (bh + oh) / 2 + 2) return true;
}
return false;
};
if (!this._off) this._off = [0, 0, 0];
if (!this._oq) this._oq = [0, 0, 0];
let off = this._off[i] || 0;
const freeAt = aa => { const q = posAt(aa); return !hits(q[0], q[1]); };
const hidden = hideB || wi < 0.004;
const disp = !hidden && !freeAt(a + off);
let need = hidden ? 0 : off;
if (hidden) { this._off[i] = 0; }
else if (disp) {
this._oq[i] = 0;
let best = null;
if (off === 0) {
for (let k = 1; k <= 74 && best === null; k++) {
const st = 0.03 * k, d1 = st, d2 = -st, f1 = freeAt(a + d1), f2 = freeAt(a + d2);
if (f1 && f2) { const left = posAt(a)[0] < G.cx, x1 = posAt(a + d1)[0], x2 = posAt(a + d2)[0]; best = left ? (x1 < x2 ? d1 : d2) : (x1 > x2 ? d1 : d2); }
else if (f1) best = d1; else if (f2) best = d2;
}
} else {
const dir = off > 0 ? 1 : -1;
for (let k = 1; k <= 74 && best === null; k++) {
for (const sg of [dir, -dir]) { const d = off + sg * 0.03 * k; if (Math.abs(d) <= 2.2 && freeAt(a + d)) { best = d; break; } }
}
}
if (best !== null) need = best;
} else if (off !== 0 && freeAt(a)) {
const nw = Date.now(); if (!this._oq[i]) this._oq[i] = nw; if (nw - this._oq[i] > 900) need = 0;
} else this._oq[i] = 0;
off = need;
if (Math.abs(off) > 2.2) off = Math.sign(off) * 2.2;
if (Math.abs(off) < 0.001) off = 0;
this._off[i] = off;
const pt0 = posAt(a + off);
let tx = Math.max(bw / 2 - pd, Math.min(G.W - bw / 2 + pd, pt0[0]));
let ty = Math.max(bh / 2 - pv, Math.min(G.H - bh / 2 + pv, pt0[1]));
if (!this._apt) this._apt = [];
if (!this._rp) this._rp = [];
if (!this._rpt) this._rpt = [];
const f = this._fl;
let rp = this._rp[i];
if (f) { rp = null; this._rp[i] = null; }
else if (rp) { rp.u = Math.min(1, rp.u + (dt || 0.016) / 1.05); if (rp.u >= 1) { this._rp[i] = null; rp = null; } }
const flyTo = (u, from, to) => {
const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
const tgx = to ? to[0] : tx, tgy = to ? to[1] : ty;
return [from[0] + (tgx - from[0]) * e, from[1] + (tgy - from[1]) * e];
};
let px = tx, py = ty, uf = null, ufk = '';
if (f && f.from && f.from[i]) { if (!f.to) f.to = []; if (f.sw && !f.to[i]) f.to[i] = [tx, ty]; const fu = f.sw ? Math.min(1, (f.u - 0.44) / 0.30) : 0; const q = flyTo(fu, f.from[i], f.to[i] || f.from[i]); px = q[0]; py = q[1]; uf = f.u; ufk = 'fl'; }
else if (rp) {
const u = rp.u; let e = 0;
if (u >= 0.58) e = 1; else if (u > 0.30) { const t = (u - 0.30) / 0.28; e = t * t * (3 - 2 * t); }
px = rp.from[0] + (tx - rp.from[0]) * e;
py = rp.from[1] + (ty - rp.from[1]) * e;
uf = u; ufk = 'rp';
}
if (uf === null) {
if (!this._sp) this._sp = [];
if (!this._sp[i]) this._sp[i] = [px, py];
else { const kk = 1 - Math.exp(-Math.min(dt || 0.016, 0.05) / 0.30); this._sp[i][0] += (px - this._sp[i][0]) * kk; this._sp[i][1] += (py - this._sp[i][1]) * kk; px = this._sp[i][0]; py = this._sp[i][1]; }
} else { if (!this._sp) this._sp = []; this._sp[i] = [px, py]; }
px = Math.max(bw / 2 - pd, Math.min(G.W - bw / 2 + pd, px));
py = Math.max(bh / 2 - pv, Math.min(G.H - bh / 2 + pv, py));
el.style.transform = 'translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0) translate(-50%,-50%)';
this._ap[i] = [px, py];
this._apt[i] = [tx, ty];
if (uf !== null) {
const u = uf; let op = 1;
if (ufk === 'rp') {
if (u < 0.30) op = 1 - u / 0.30; else if (u < 0.58) op = 0; else op = (u - 0.58) / 0.30;
} else {
if (f && f.vis) { op = f.vis[i] === false ? (u < 0.68 ? 0 : (u - 0.68) / 0.32) : 1; }
else if (u < 0.30) op = 1 - u / 0.30; else if (u < 0.70) op = 0; else op = (u - 0.70) / 0.18;
}
op = Math.max(0, Math.min(1, op)); op = op * op * (3 - 2 * op);
el.style.opacity = (hideB || el.classList.contains('z')) ? '0' : op.toFixed(3);
}
else if (el.style.opacity) el.style.opacity = '';
}
if (this._fl && this._fl.u >= 1) this._flEnd();
}
_h24() {
const nowMs = Date.now();
const c = this._c; if (!c || !this._h) return;
const sids = (c.pv_strings || []).map(s => typeof s === 'string' ? s : s && s.entity);
const ids = [...new Set([c.pv, c.grid_import, c.grid_export, c.grid, c.battery, c.battery_in, c.battery_out, ...sids].filter(id => typeof id === 'string' && id))];
const key = JSON.stringify(ids);
if (key !== this._h24key) { this._h24key = key; this._hcl = 0; this._hc = null; this._h24err = false; this._h24req = null; }
if (!ids.length) { this._hc = {}; return; }
if (this._hcl && nowMs - this._hcl < (this._h24err ? 60000 : 600000)) return;
this._hcl = nowMs;
const req = {}; this._h24req = req;
const now = new Date(), st = new Date(now.getTime() - 24 * 3600e3);
const render = () => { this._drawChart(); this._drawStrings(); this._drawGrid(); this._drawBatt(); };
Promise.resolve().then(() => this._h.callWS({ type: 'recorder/statistics_during_period', start_time: st.toISOString(), end_time: now.toISOString(), statistic_ids: ids, period: 'hour', units: { power: 'W' }, types: ['mean'] }))
.then(r => { if (this._h24req !== req) return; this._h24err = false; this._hc = r || {}; render(); })
.catch(() => { if (this._h24req !== req) return; this._h24err = true; this._hc = null; render(); });
}
_ser(id) {
if (!id || !this._hc) return [];
const now = Date.now(), t0 = now - 24 * 3600e3;
return (this._hc[id] || []).filter(p => p && typeof p.mean === 'number' && Number.isFinite(p.mean))
.map(p => [+new Date(p.start), p.mean]).filter(p => p[0] >= t0 && p[0] <= now).sort((a,b) => a[0]-b[0]);
}

_areaFinish(cvId) {
 const A=this._areaA, run=A && A[cvId];
 if (!run) return;
 if (run.raf) cancelAnimationFrame(run.raf);
 A[cvId]=null;
 if (run.finish) run.finish();
}
_areaAnimate(cvId) {
 const R=this.shadowRoot,cv=R&&R.getElementById(cvId),box=cv&&cv.parentElement,S=box&&box._plScene;
 if(!S)return;
 this._areaFinish(cvId);
 const A=this._areaA||(this._areaA={}),ctx=cv.getContext('2d');
 const draw=p=>{
  ctx.setTransform(S.dpr,0,0,S.dpr,0,0);
  ctx.clearRect(0,0,S.W,S.H);ctx.drawImage(S.base,0,0,S.W,S.H);
  if(p>=1){ctx.drawImage(S.data,0,0,S.W,S.H);return;}
  const wp=S.w*p;
  if(wp>.5){ctx.save();ctx.globalAlpha=Math.min(1,.25+p*1.55);ctx.beginPath();ctx.rect(Math.max(0,S.L-5),0,wp+5,S.H);ctx.clip();ctx.drawImage(S.data,0,0,S.W,S.H);ctx.restore();}
 };
 if(plSegReduce()||document.hidden){draw(1);return;}
 const dur=480,t0=performance.now();
 const run={raf:0,finish:()=>draw(1)};
 const step=ts=>{
  if(A[cvId]!==run||!this.isConnected||box._plScene!==S)return;
  const p=Math.min(1,Math.max(0,(ts-t0)/dur));
  const eased=1-Math.pow(1-p,3);
  draw(eased);
  if(p<1)run.raf=requestAnimationFrame(step);
  else {A[cvId]=null;draw(1);}
 };
 draw(0);A[cvId]=run;run.raf=requestAnimationFrame(step);
}
_area(cvId, data, title, names) {
 const R = this.shadowRoot, cv = R && R.getElementById(cvId); if (!cv) return;
 const box = cv.parentElement;
 if (this._areaA && this._areaA[cvId] && this._areaA[cvId].raf) { try { cancelAnimationFrame(this._areaA[cvId].raf); } catch (e) {} this._areaA[cvId] = null; }
 delete box._plScene;
 let ov = box.querySelector('.chov'), tip = box.querySelector('.chtip'), msg = box.querySelector('.chmsg');
 if (!ov) { ov = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); ov.setAttribute('class', 'chov'); ov.setAttribute('aria-hidden', 'true'); box.appendChild(ov); }
 if (!tip) { tip = document.createElement('div'); tip.className = 'chtip'; tip.setAttribute('role', 'status'); tip.setAttribute('aria-live', 'polite'); box.appendChild(tip); }
 if (!msg) { msg = document.createElement('div'); msg.className = 'chmsg'; box.appendChild(msg); }
 const br = box.getBoundingClientRect(), W = Math.round(br.width), H = Math.round(br.height);
 if (W < 80 || H < 60) return;
 const dpr = window.devicePixelRatio || 1;
 if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
 const mainCtx = cv.getContext('2d'); mainCtx.setTransform(dpr, 0, 0, dpr, 0, 0); mainCtx.clearRect(0, 0, W, H);
 cv.setAttribute('role', 'img'); cv.setAttribute('tabindex', '0');
 const ttl = title || '24-Stunden-Verlauf'; const ttlT = T(ttl);
 data = (data || []).map((s, i) => ({...s, name: T((names || [])[i] || 'Wert')})).filter(s => s.pts && s.pts.length);
 const sr = box.querySelector('.sr');
 const hideTip = () => { tip.classList.remove('on'); ov.innerHTML = ''; if (this._areaT) this._areaT[cvId] = null; };
 const state = this._areaP || (this._areaP = {});
 if (!data.length) {
  const m = this._h24err ? T('Keine Daten verfügbar') : (!this._hc ? T('Daten werden geladen \u2026') : T('Keine Daten in den letzten 24 Stunden'));
  msg.textContent = m; msg.hidden = false; cv.setAttribute('aria-label', ttlT + ': ' + m); if (sr) sr.innerHTML = ''; delete state[cvId]; hideTip(); return;
 }
 let mx = 0, mn = 0, tMax = Date.now(), tMin = tMax - 24 * 3600e3;
 data.forEach(s => s.pts.forEach(p => { if (p[1] > mx) mx = p[1]; if (p[1] < mn) mn = p[1]; }));
 if (mx - mn < 1) { if (mn < 0) mn = -1; else mx = 1; }
 msg.hidden = true; msg.textContent = '';
 const layer = () => { const c = document.createElement('canvas'); c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); return [c, x]; };
 const [baseCv, baseCtx] = layer(), [dataCv, dataCtx] = layer();
 let ctx = baseCtx;
 const cs = getComputedStyle(this);
 const secTxt = (cs.getPropertyValue('--secondary-text-color') || '').trim() || '#7a7a85';
 const divc = (cs.getPropertyValue('--divider-color') || '').trim() || 'rgba(128,128,128,.28)';
 const loc = this._loc();
 const baseFs = parseFloat(getComputedStyle(document.documentElement).fontSize) || parseFloat(cs.fontSize) || 16;
 const fsp = Math.max(11, Math.round(baseFs * .74));
 const fmt = v => Math.abs(v) >= 1000 ? this._f(v / 1000, 1) + ' kW' : this._f(v, 0) + ' W';
 ctx.font = fsp + 'px ' + (cs.fontFamily || 'ui-sans-serif,system-ui,sans-serif');
 // Round the grid, not the measurements. Plot actual hourly values within a
 // little breathing room, and use only gentle horizontal guides.
 const span = Math.max(1,mx-mn);
 const rawStep=span/3.4, pow=Math.pow(10,Math.floor(Math.log10(rawStep)));
 const nice = [1,2,2.5,5,10].reduce((best,x)=>Math.abs(x*pow-rawStep)<Math.abs(best*pow-rawStep)?x:best,1)*pow;
 const step=Math.max(1,nice);
 if (mx > 0) mx += span*.045; if (mn < 0) mn -= span*.045;
 const yls=[];
 for(let v=Math.ceil(mn/step)*step;v<=mx+step*1e-8;v+=step)yls.push(Math.abs(v)<step*1e-8?0:v);
 if (!yls.includes(0)) yls.push(0);
 yls.sort((a,b)=>b-a);
 const labelWidth = Math.max(...yls.map(v=>ctx.measureText(fmt(v)).width),24);
 const Rr=6, L=Math.min(Math.round(W*.3),Math.ceil(labelWidth)+10), Tp=Math.max(10,Math.round(fsp*.85)), B=Math.max(23,Math.round(fsp*1.65));
 const w=Math.max(1,W-L-Rr),h=Math.max(1,H-Tp-B);
 const X=t=>L+(t-tMin)/(tMax-tMin)*w;
 const Y=v=>Tp+(mx-v)/(mx-mn)*h;
 ctx.lineJoin='round';ctx.lineCap='round';
 let lastLy=-1e9;
 yls.forEach(v=>{
  const y=Y(v),ly=Math.max(Tp+fsp/2,Math.min(H-B-fsp/2,y));
  if(Math.abs(ly-lastLy)<fsp+3)return;lastLy=ly;
  ctx.save();ctx.globalAlpha=v===0?.85:.45;ctx.strokeStyle=divc;ctx.lineWidth=1;
  ctx.setLineDash(v===0&&mn<0?[3,4]:[]);
  ctx.beginPath();ctx.moveTo(L,Math.round(y)+.5);ctx.lineTo(W-Rr,Math.round(y)+.5);ctx.stroke();ctx.restore();
  ctx.fillStyle=secTxt;ctx.textAlign='right';ctx.textBaseline='middle';ctx.fillText(fmt(v), L-7,ly);
 });
 ctx.fillStyle=secTxt;ctx.textBaseline='top';
 // Consistent actual clock times, with enough room reserved for "Now".
 const stepT=(w<210?12:6)*36e5,ticks=[];
 const td0=new Date(tMin);td0.setMinutes(0,0,0);td0.setHours(Math.ceil(td0.getHours()/(w<210?12:6))*(w<210?12:6));
 let tt=td0.getTime();if(tt<tMin)tt+=stepT;
 for(;tt<tMax-25*6e4;tt+=stepT)ticks.push([tt,new Date(tt).toLocaleTimeString(loc,{hour:'2-digit',minute:'2-digit'})]);
 const nowLb=T('Jetzt', resolveLang(this._c,this._h)),nowWidth=ctx.measureText(nowLb).width;
 let rightEdge=L-8;
 ticks.forEach(q=>{
  let x=X(q[0]),tw=ctx.measureText(q[1]).width,left=Math.max(L,x-tw/2);
  if(left<rightEdge+6||left+tw>W-Rr-nowWidth-9)return;
  ctx.textAlign='left';ctx.fillText(q[1],left,H-B+6);rightEdge=left+tw;
 });
 ctx.textAlign='right';ctx.fillText(nowLb,W-Rr,H-B+6);
 ctx = dataCtx;
 data.forEach((s, si) => {
  const segments = [];
  for (const p of s.pts) { let last=segments[segments.length-1]; if (!last || p[0]-last[last.length-1][0] > 90 * 6e4) { last=[]; segments.push(last); } last.push(p); }
  const col = s.col.join(','), di = si % 3;
  segments.forEach(pts => {
  const xy=pts.map(p=>[X(p[0]),Y(p[1])]);
  const slopes=xy.slice(1).map((p,i)=>(p[1]-xy[i][1])/Math.max(.001,p[0]-xy[i][0]));
  const tangents=xy.map((p,i)=>i===0?(slopes[0]||0):i===xy.length-1?(slopes[i-1]||0):slopes[i-1]*slopes[i]>0?2*slopes[i-1]*slopes[i]/(slopes[i-1]+slopes[i]):0);
  // Monotone cubic segments pass through actual samples and cannot overshoot.
  // We intentionally keep hour-sized gaps rather than drawing fabricated data.
  const trace=()=>{
   ctx.beginPath();ctx.moveTo(xy[0][0],xy[0][1]);
   for(let i=1;i<xy.length;i++){
    const [x0,y0]=xy[i-1],[x1,y1]=xy[i],dx=(x1-x0)/3,lo=Math.min(y0,y1),hi=Math.max(y0,y1);
    const bound=v=>Math.max(lo,Math.min(hi,v));
    ctx.bezierCurveTo(x0+dx,bound(y0+tangents[i-1]*dx),x1-dx,bound(y1-tangents[i]*dx),x1,y1);
   }
  };
  if(pts.length>1){
   trace();
   const gr=ctx.createLinearGradient(0,Tp,0,Tp+h);
   const zero=Math.max(0,Math.min(1,(Y(0)-Tp)/h));
   const alpha=data.length===1?.18:(di===0?.10:.045);
   if(zero>0)gr.addColorStop(0,'rgba('+col+','+alpha+')');
   gr.addColorStop(zero,'rgba('+col+',.012)');
   if(zero<1)gr.addColorStop(1,'rgba('+col+','+alpha+')');
   ctx.lineTo(xy[xy.length-1][0],Y(0));ctx.lineTo(xy[0][0],Y(0));ctx.closePath();
   ctx.fillStyle=gr;ctx.fill();
   trace();
   ctx.strokeStyle='rgba('+col+',.96)';ctx.lineWidth=1.9;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();
  }
  const lp = pts[pts.length - 1];
  if (di === 0) { ctx.fillStyle = 'rgb(' + col + ')'; ctx.fillRect(X(lp[0]) - 2.8, Y(lp[1]) - 2.8, 5.6, 5.6); }
  else if (di === 1) { ctx.beginPath(); ctx.arc(X(lp[0]), Y(lp[1]), 2.8, 0, 6.2832); ctx.fillStyle = 'rgb(' + col + ')'; ctx.fill(); }
  else { const x0 = X(lp[0]), y0 = Y(lp[1]); ctx.beginPath(); ctx.moveTo(x0, y0 - 3.6); ctx.lineTo(x0 + 3.6, y0); ctx.lineTo(x0, y0 + 3.6); ctx.lineTo(x0 - 3.6, y0); ctx.closePath(); ctx.fillStyle = 'rgb(' + col + ')'; ctx.fill(); }
  });
 });
 const out = mainCtx;
 out.setTransform(dpr, 0, 0, dpr, 0, 0);
 out.clearRect(0, 0, W, H);
 out.drawImage(baseCv, 0, 0, W, H);
 out.drawImage(dataCv, 0, 0, W, H);
 box._plScene = { base: baseCv, data: dataCv, dpr: dpr, W: W, H: H, L: L, w: w };
 const nm = data.map(s => s.name);
 const safeName = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const parts = data.map((s, i) => {
  const pts = s.pts; let hi = pts[0], lo = pts[0];
  pts.forEach(p => { if (p[1] > hi[1]) hi = p; if (p[1] < lo[1]) lo = p; });
  const last = pts[pts.length - 1];
  const tH = new Date(hi[0]).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
  return (nm[i] || T('Wert')) + ' ' + T('maximal') + ' ' + fmt(hi[1]) + ' ' + T('um') + ' ' + tH + ', ' + T('zuletzt') + ' ' + fmt(last[1]);
 }).join('; ');
 cv.setAttribute('aria-label', ttlT + ', ' + T('letzte 24 Stunden') + ': ' + parts + '. ' + T('Mit den Pfeiltasten Werte abfragen.'));
 const sig = JSON.stringify([ttl, nm, loc, data.map(s => s.pts)]);
 if (sr && box._sig !== sig) {
  box._sig = sig;
  const map = new Map();
  data.forEach((s, i) => s.pts.forEach(p => { const k = Math.round(p[0] / 6e4); const row = map.get(k) || []; row[i] = p[1]; map.set(k, row); }));
  const rows = [...map.entries()].sort((a, b) => a[0] - b[0]).map(([k, row]) => '<tr><td>' + new Date(k * 6e4).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' }) + '</td>' + data.map((s, i) => '<td>' + (row[i] === undefined ? '–' : fmt(row[i])) + '</td>').join('') + '</tr>').join('');
  sr.innerHTML = '<table><caption>' + ttlT + ', ' + T('letzte 24 Stunden') + '</caption><thead><tr><th>' + T('Zeit') + '</th>' + data.map((s, i) => '<th>' + safeName(nm[i] || (T('Wert') + ' ' + (i + 1))) + '</th>').join('') + '</tr></thead><tbody>' + rows + '</tbody></table>';
 }
 const tset = new Set(); data.forEach(s => s.pts.forEach(p => tset.add(p[0])));
 const P = { box, cv, ov, tip, data, names: nm, title: ttl, W, H, L, Rr, Tp, B, w, h, tMin, tMax, X, Y, fsp, fmt, loc, times: [...tset].sort((a, b) => a - b) };
 state[cvId] = P;
 if (!box._plBound) {
  box._plBound = true; const id = cvId;
  cv.addEventListener('pointerdown', e => this._areaHover(id, e));
  cv.addEventListener('pointermove', e => this._areaHover(id, e));
  cv.addEventListener('pointerleave', e => { if (!e || e.pointerType !== 'touch') this._areaHide(id); });
  cv.addEventListener('pointercancel', () => this._areaHide(id));
  cv.addEventListener('blur', () => this._areaHide(id));
  cv.addEventListener('keydown', e => this._areaKey(id, e));
 }
 hideTip();
 this._chint(box);
}
_chint(box) {
 if (!box) return;
 let s = box.querySelector('.chint');
 if (!s) { s = document.createElement('span'); s.className = 'chint'; box.appendChild(s); }
 const t = T('Pfeiltasten: Werte');
 if (s.textContent !== t) s.textContent = t;
 if (!box._hintBound) {
  box._hintBound = true;
  const on = () => { const c = box.querySelector('.chint'); if (c) { c.classList.add('on'); c.style.opacity = '1'; } };
  const off = () => { const c = box.querySelector('.chint'); if (c) { c.classList.remove('on'); c.style.opacity = ''; } };
  box.addEventListener('keydown', on); box.addEventListener('focusout', off); box.addEventListener('pointerdown', off);
 }
}
_areaSample(P, t) {
 const out = [];
 P.data.forEach((s, si) => {
  let best = null, bd = Infinity;
  for (const p of s.pts) { const d = Math.abs(p[0] - t); if (d < bd) { bd = d; best = p; } }
  if (best && bd <= 40 * 6e4) out.push({ si, name: P.names[si] || (T('Wert') + ' ' + (si + 1)), v: best[1], t: best[0], col: s.col });
 });
 return out;
}
_areaShow(cvId, t) {
 this._areaFinish(cvId);
 const P = this._areaP && this._areaP[cvId]; if (!P) return;
 this._areaT = this._areaT || {}; this._areaT[cvId] = t;
 const px = P.X(t), rows = this._areaSample(P, t);
 let g = '<line x1="' + px.toFixed(1) + '" y1="' + P.Tp + '" x2="' + px.toFixed(1) + '" y2="' + (P.Tp + P.h) + '" stroke="rgba(128,128,128,.65)" stroke-width="1" stroke-dasharray="3 3"/>';
 rows.forEach(r => {
  const x = P.X(t), y = P.Y(r.v), c = r.col.join(','), di = r.si % 3, sw = 'var(--ha-card-background,#fff)';
  if (di === 0) g += '<rect x="' + (x - 3.5).toFixed(1) + '" y="' + (y - 3.5).toFixed(1) + '" width="7" height="7" fill="rgb(' + c + ')" stroke="' + sw + '" stroke-width="1.5"/>';
  else if (di === 1) g += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4" fill="rgb(' + c + ')" stroke="' + sw + '" stroke-width="2"/>';
  else g += '<path d="M' + x.toFixed(1) + ' ' + (y - 4.5).toFixed(1) + ' L' + (x + 4.5).toFixed(1) + ' ' + y.toFixed(1) + ' L' + x.toFixed(1) + ' ' + (y + 4.5).toFixed(1) + ' L' + (x - 4.5).toFixed(1) + ' ' + y.toFixed(1) + ' Z" fill="rgb(' + c + ')" stroke="' + sw + '" stroke-width="1.5"/>';
 });
 P.ov.setAttribute('viewBox', '0 0 ' + P.W + ' ' + P.H);
 P.ov.innerHTML = g;
 const tl = new Date(t).toLocaleTimeString(P.loc, { hour: '2-digit', minute: '2-digit' });
 P.tip.innerHTML = '<div class="ctt">' + tl + '</div>' + rows.map(r => '<div class="tr"><span>' + String(r.name).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') + '</span><b>' + P.fmt(r.v) + '</b></div>').join('');
 P.tip.classList.add('on');
 const tw = P.tip.offsetWidth, th = P.tip.offsetHeight;
 let left = px + 12; if (left + tw > P.W - 4) left = px - tw - 12; left = Math.max(4, Math.min(P.W - tw - 4, left));
 P.tip.style.left = left + 'px'; P.tip.style.top = '4px';
}
_areaHide(cvId) {
 const P = this._areaP && this._areaP[cvId]; if (!P) return;
 if (P.ov) P.ov.innerHTML = '';
 if (P.tip) P.tip.classList.remove('on');
 if (this._areaT) this._areaT[cvId] = null;
}
_areaHover(cvId, e) {
 const P = this._areaP && this._areaP[cvId]; if (!P || !P.times.length) return;
 const r = P.box.getBoundingClientRect();
 const x = Math.max(P.L, Math.min(P.L + P.w, e.clientX - r.left));
 let best = P.times[0], bd = Infinity;
 for (const t of P.times) { const d = Math.abs(P.X(t) - x); if (d < bd) { bd = d; best = t; } }
 this._areaShow(cvId, best);
}
_areaKey(cvId, e) {
 const P = this._areaP && this._areaP[cvId]; if (!P || !P.times.length) return;
 if (e.key === 'Escape') { this._areaHide(cvId); return; }
 if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') return;
 e.preventDefault();
 const cur = this._areaT && this._areaT[cvId];
 let idx = 0;
 if (e.key === 'Home') idx = 0;
 else if (e.key === 'End') idx = P.times.length - 1;
 else {
  if (cur === null || cur === undefined) { idx = e.key === 'ArrowLeft' ? P.times.length - 1 : 0; }
  else {
   let bi = 0, bd = Infinity;
   for (let i = 0; i < P.times.length; i++) { const d = Math.abs(P.times[i] - cur); if (d < bd) { bd = d; bi = i; } }
   idx = Math.max(0, Math.min(P.times.length - 1, bi + (e.key === 'ArrowRight' ? 1 : -1)));
  }
 }
 this._areaShow(cvId, P.times[idx]);
}

_drawStrings() {
const c = this._c; if (!c) return;
const tk = this._tk || {}; const cols = [tk.s1 || [255, 183, 77], tk.s2 || [255, 167, 38], tk.s3 || [239, 108, 0]];
const strs = c.pv_strings || []; if (!strs.length) { this._area('h24s', [{ col: (this._tk && this._tk.pvLine) || [255, 167, 38], pts: this._pvPts() }], 'Photovoltaik', ['Photovoltaik']); return; } this._area('h24s', strs.map((s, k) => ({ col: cols[k % 3], pts: this._ser(typeof s === 'string' ? s : s && s.entity) })), 'PV-Strings', strs.map((s, k) => (typeof s === 'string' ? ('String ' + (k + 1)) : ((s && s.name) || ('String ' + (k + 1))))));
}
_drawGrid() {
 const c = this._c; if (!c) return;
 const gi = this._ser(c.grid_import), ge = this._ser(c.grid_export);
 if (gi.length || ge.length) this._area('h24n', [{ col: (this._tk && this._tk.grid) || [77, 141, 255], pts: gi }, { col: (this._tk && this._tk.ok) || [102, 187, 106], pts: ge }], 'Netzbezug und Einspeisung', ['Netzbezug', 'Einspeisung']);
 else this._area('h24n', [{ col: (this._tk && this._tk.grid) || [77, 141, 255], pts: this._ser(c.grid) }], 'Netzleistung', ['Netz']);
}

_combinePower(sources) {
const inputs = sources.filter(s => s[0]);
if (!inputs.length) return [];
const maps = inputs.map(([id, sign]) => new Map(this._ser(id).map(([t,v]) => [t,v*sign])));
return [...maps[0]].filter(([t]) => maps.every(m => m.has(t))).map(([t]) => [t, maps.reduce((sum,m) => sum + m.get(t),0)]).sort((a,b)=>a[0]-b[0]);
}
_gridPts() {
const c = this._c; if (!c) return [];
const combined = this._combinePower([[c.grid_import, 1],[c.grid_export,-1]]);
return combined.length ? combined : this._ser(c.grid);
}
_battPts() {
const c = this._c; if (!c) return [];
const direct = this._ser(c.battery);
return direct.length ? direct : this._combinePower([[c.battery_out,1],[c.battery_in,-1]]);
}
_pvPts() {
const c=this._c; if (!c) return [];
const direct=this._ser(c.pv);
return direct.length ? direct : this._combinePower((c.pv_strings || []).map(s => [typeof s === 'string' ? s : s && s.entity,1]));
}

_drawBatt() {
const c = this._c; if (!c) return;
this._area('h24b', [{ col: (this._tk && this._tk.batt) || [38, 166, 154], pts: this._battPts() }], 'Batterieleistung', ['Batterie']);
}
_drawChart() {
const c = this._c; if (!c) return;
this._area('h24', [
{ col: (this._tk && this._tk.pvLine) || [255, 167, 38], pts: this._pvPts() },
{ col: (this._tk && this._tk.grid) || [77, 141, 255], pts: this._gridPts() },
{ col: (this._tk && this._tk.batt) || [38, 166, 154], pts: this._battPts() }
], 'Leistungsverlauf', ['Photovoltaik', 'Netz', 'Batterie']);
}
_fov(i) {
if (this._mf) return;
const el = this.shadowRoot && this.shadowRoot.getElementById('li' + [1, 3, 2][i]); if (!el) return;
if (el.classList.contains('z') || el.classList.contains('off')) return;
const now = Date.now(); this._ftl = this._ftl || [0, 0, 0];
if (now - this._ftl[i] < 1200) return;
this._ftl[i] = now;
el.classList.add('fade');
this._ftk = this._ftk || {};
clearTimeout(this._ftk[i]);
this._ftk[i] = setTimeout(() => el.classList.remove('fade'), 420);
}
_modeFade() {
const R = this.shadowRoot; if (!R) return;
this._mf = true;
this._mfOld = [1, 2, 3].map(i => { const e = R.getElementById('lv' + i); return e ? e.innerHTML : ''; });
const bb = R.getElementById('bbt'); this._mfOldB = bb ? bb.style.opacity : '';
const q1 = R.getElementById('k5l'), q2 = R.getElementById('k5'), q3 = R.getElementById('k5s');
this._mfK5 = q1 && q2 && q3 ? [q1.innerHTML, q2.innerHTML, q3.innerHTML] : null;
const rwE = R.getElementById('rw'), f1 = R.getElementById('fdl'), f2 = R.getElementById('fdv');
this._mfFd = (rwE && rwE.classList.contains('nolive') && f1 && f2) ? [f1.innerHTML, f2.innerHTML] : null;
this._fl = { u: 0, dur: 1.20, from: this._ap ? this._ap.map(q => [q[0], q[1]]) : null, sw: false, vis: [1, 3, 2].map(n => { const e = this.shadowRoot.getElementById('li' + n); return !!e && !e.classList.contains('z'); }) }; this._rp = [];
clearTimeout(this._mt);
this._mt = setTimeout(() => { if (this._mf) { this._fl = null; this._flSwap(); this._mf = false; } }, 2200);
}
_mfHold() {
const R = this.shadowRoot; if (!R || (!this._mfOld && !this._mfK5 && !this._mfFd)) return;
if (this._mfOld) [1, 2, 3].forEach(i => { const e = R.getElementById('lv' + i); if (e) e.innerHTML = this._mfOld[i - 1]; });
if (this._mfK5) ['k5l', 'k5', 'k5s'].forEach((id, i) => { const e = R.getElementById(id); if (e) e.innerHTML = this._mfK5[i]; });
if (this._mfFd) { const f1 = R.getElementById('fdl'), f2 = R.getElementById('fdv'); if (f1) f1.innerHTML = this._mfFd[0]; if (f2) f2.innerHTML = this._mfFd[1]; }
const bb = R.getElementById('bbt'); if (bb && this._mfOldB !== undefined) bb.style.opacity = this._mfOldB;
}
_flSwap() {
const R = this.shadowRoot; if (!R) return;
if (this._ch) { [1, 2, 3].forEach(i => { delete this._ch['lv' + i]; }); delete this._ch['k5l']; delete this._ch['k5']; delete this._ch['k5s']; delete this._ch['fdl']; delete this._ch['fdv']; }
this._ui();
this._mfOld = null; this._mfFd = null;
}
_flEnd() {
this._mf = false; this._fl = null; clearTimeout(this._mt);
}
}
/* ------------------------------------------------------------------
   Visual editor
   ------------------------------------------------------------------ */
const clone = o => JSON.parse(JSON.stringify(o || {}));
const isEmpty = v => (Array.isArray(v)&&v.length===0) || v === '' || v === undefined || v === null || (typeof v === 'number' && isNaN(v));
const esc = escapeHTML;

const ENT = { entity: {} };
const ENT_SENSOR = { entity: { domain: ['sensor'] } };

/* Build-Zeit-Konstante: 'core' (nur Ring) oder 'extra' (die weiteren Karten) */
const PROFILE = 'extra';

/* Kartentyp -> Abschnitt, damit der Editor den richtigen Eintrag vorauswählt */
const TYPE_SECTION = { 'custom:powerloop-card': 'ring', 'custom:rv-energy-card': 'ring', 'custom:powerloop-details-card': 'details', 'custom:rv-detail-card': 'details', 'custom:powerloop-money-card': 'money', 'custom:rv-money-card': 'money', 'custom:powerloop-year-card': 'year', 'custom:rv-year-card': 'year', 'custom:powerloop-tech-card': 'tech', 'custom:rv-tech-card': 'tech', 'custom:powerloop-consumer-card': 'cons', 'custom:rv-consumer-card': 'cons' };

/* defaults shown in the editor even when they are not part of the YAML */
const DEFAULTS = { section: 'details', locale: '', language: '', show_periods: true, show_energy_values: true, bg_spiral: false };

const SECTIONS = PROFILE === 'core'
  ? [{ value: 'ring', label: 'Ring (Live-Übersicht)' }]
  : [
    { value: 'details', label: 'Details (Verlaufsgrafen)' },
    { value: 'money', label: 'Kosten- und Einspeisebilanz' },
    { value: 'year', label: 'Jahresvergleich' },
    { value: 'tech', label: 'Anlage (technische Daten)' },
    { value: 'cons', label: 'Verbraucher (Geräteliste + Grafik)' }
  ];

/* Gruppen, die der reine Ring braucht (Ring nutzt Live-, Tages-, Monats- und Jahreswerte) */
const CORE_IDS = ['general', 'live', 'price', 'day', 'month', 'battery', 'year', 'scale', 'devices', 'strings'];

const ALL_GROUPS = [
  {
    id: 'general', title: 'Allgemein', fields: [
      { k: 'section', label: 'Kartentyp', sel: { select: { mode: 'dropdown', options: SECTIONS } } },
      { k: 'title', label: 'Titel', sel: { text: {} } },
      { k: 'subtitle', label: 'Untertitel', sel: { text: {} } },
      { k: 'locale', label: 'Zahlenformat (Locale)', sel: { text: {} } },
      { k: 'language', label: 'Sprache', sel: { select: { mode: 'dropdown', options: [
        { value: '', label: 'Automatisch (Home-Assistant-Sprache)' },
        { value: 'de', label: 'Deutsch' },
        { value: 'en', label: 'English' }
      ] } } },
      { k: 'show_periods', label: 'Zeitraum-Schalter anzeigen', sel: { boolean: {} } },
      { k: 'show_energy_values', label: 'Energiewerte neben Euro-Beträgen anzeigen', sel: { boolean: {} } },
      { k: 'bg_spiral', label: 'Farbspirale im Hintergrund', sel: { boolean: {} } }
    ]
  },
  {
    id: 'live', title: 'Live-Leistung (W)', fields: [
      { k: 'pv', label: 'PV-Erzeugung (Gesamtleistung)', sel: ENT_SENSOR },
      { k: 'load', label: 'Hausverbrauch', sel: ENT_SENSOR },
      { k: 'grid_import', label: 'Netzbezug (W)', sel: ENT_SENSOR },
      { k: 'grid_export', label: 'Netzeinspeisung (W)', sel: ENT_SENSOR },
      { k: 'grid', label: 'Netzleistung (Vorzeichen, + = Bezug)', sel: ENT_SENSOR },
      { k: 'battery', label: 'Batterieleistung (Vorzeichen, + = entladen)', sel: ENT_SENSOR },
      { k: 'battery_in', label: 'Batterie laden (W)', sel: ENT_SENSOR },
      { k: 'battery_out', label: 'Batterie entladen (W)', sel: ENT_SENSOR },
      { k: 'soc', label: 'Batterie-Ladestand (%)', sel: ENT_SENSOR },
      { k: 'max_power', label: 'Skala Maximalleistung (leer = automatisch)', sel: { number: { min: 500, max: 100000, step: 500, mode: 'box', unit_of_measurement: 'W' } } }
    ]
  },
  {
    id: 'price', title: 'Preise', fields: [
      { k: 'price', label: 'Strompreis (€/kWh)', sel: ENT, mixed: '€/kWh' },
      { k: 'feed_in_price', label: 'Einspeisevergütung (€/kWh)', sel: ENT, mixed: '€/kWh' }
    ]
  },
  {
    id: 'day', title: 'Tageswerte (kWh) (optional)', obj: 'day', fields: [
      { k: 'pv', label: 'PV-Erzeugung heute', sel: ENT_SENSOR, mixed: 'kWh', multi: true },
      { k: 'load', label: 'Verbrauch heute', sel: ENT_SENSOR, mixed: 'kWh', multi: true },
      { k: 'grid', label: 'Netzbezug heute', sel: ENT_SENSOR, mixed: 'kWh', multi: true },
      { k: 'feed', label: 'Einspeisung heute', sel: ENT_SENSOR, mixed: 'kWh', multi: true },
      { k: 'batt_charge', label: 'Batterie-Ladung heute', sel: ENT_SENSOR, mixed: 'kWh', multi: true },
      { k: 'batt_discharge', label: 'Batterie-Entladung heute', sel: ENT_SENSOR, mixed: 'kWh', multi: true }
    ]
  },
  {
    id: 'month', title: 'Monatswerte (kWh) (optional)', obj: 'month', fields: [
      { k: 'pv', label: 'PV-Erzeugung Monat', sel: ENT_SENSOR, mixed: 'kWh', multi: true },
      { k: 'load', label: 'Verbrauch Monat', sel: ENT_SENSOR, mixed: 'kWh', multi: true },
      { k: 'grid', label: 'Netzbezug Monat', sel: ENT_SENSOR, mixed: 'kWh', multi: true },
      { k: 'feed', label: 'Einspeisung Monat', sel: ENT_SENSOR, mixed: 'kWh', multi: true },
      { k: 'batt_charge', label: 'Batterie-Ladung Monat', sel: ENT_SENSOR, mixed: 'kWh', multi: true },
      { k: 'batt_discharge', label: 'Batterie-Entladung Monat', sel: ENT_SENSOR, mixed: 'kWh', multi: true }
    ]
  },
  {
    id: 'battery', title: 'Batterie & Modi (optional)', fields: [
      { k: 'battery_capacity', label: 'Batteriekapazität', sel: { number: { min: 0, max: 200, step: 0.1, mode: 'box', unit_of_measurement: 'kWh' } } },
      { k: 'battery_status', label: 'Batterie-Status', sel: ENT },
      { k: 'charge_mode', label: 'Lademodus', sel: {entity:{domain:['select']}} },
      { k: 'backup_mode', label: 'Backup-Modus', sel: {entity:{domain:['select']}} },
      { k: 'battery_charge', label: 'Batterieladung heute (alternativer Zähler)', sel: ENT_SENSOR, mixed: 'kWh', multi: true },
      { k: 'battery_discharge', label: 'Batterieentladung heute (alternativer Zähler)', sel: ENT_SENSOR, mixed: 'kWh', multi: true },
      { k: 'backup_soc', label: 'Backup-Ladegrenze (%)', sel: ENT_SENSOR },
      { k: 'safety_soc', label: 'Sicherheits-Ladegrenze (%)', sel: ENT_SENSOR },
      { k: 'winter_mode', label: 'Wintermodus', sel: ENT },
      { k: 'winter_reserve', label: 'Winter-Reserve (0–1; 0,2 = 20 %)', sel: { number: { min: 0, max: 1, step: 0.05, mode: 'box' } } }
    ]
  },
  {
    id: 'year', title: 'Jahresvergleich (Statistiken)', obj: 'year', fields: [
      { k: 'pv', label: 'PV-Erzeugung – mehrere Statistik-IDs', list: true, addLabel: 'Statistik-ID', sel: {statistic:{}} },
      { k: 'buy', label: 'Netzbezug', sel: {statistic:{}} },
      { k: 'sell', label: 'Einspeisung', sel: {statistic:{}} },
      { k: 'charge', label: 'Batterieladung (kWh-Zähler)', sel: {statistic:{}} },
      { k: 'discharge', label: 'Batterieentladung (kWh-Zähler)', sel: {statistic:{}} },
      { k: 'start_year', label: 'Startjahr (leer = vor 3 Jahren)', sel: { number: { min: 2000, max: new Date().getFullYear(), step: 1, mode: 'box' } } }
    ]
  },
  { id: 'amounts', title: 'Eigene Kosten- und Vergütungssensoren', fields: [
      { k: 'cost_saved_now', label: 'Ersparnis · Live', sel: ENT, mixed: '€/h' },
      { k: 'feed_in_now', label: 'Vergütung · Live', sel: ENT, mixed: '€/h' },
      { k: 'cost_saved_day', label: 'Ersparnis · Heute', sel: ENT, mixed: '€' },
      { k: 'feed_in_day', label: 'Vergütung · Heute', sel: ENT, mixed: '€' },
      { k: 'cost_saved_month', label: 'Ersparnis · Monat', sel: ENT, mixed: '€' },
      { k: 'feed_in_month', label: 'Vergütung · Monat', sel: ENT, mixed: '€' },
      { k: 'cost_saved_year', label: 'Ersparnis · Jahr', sel: ENT, mixed: '€' },
      { k: 'feed_in_year', label: 'Vergütung · Jahr', sel: ENT, mixed: '€' },
      { k: 'cost_saved_total', label: 'Ersparnis · Gesamt', sel: ENT, mixed: '€' },
      { k: 'feed_in_total', label: 'Vergütung · Gesamt', sel: ENT, mixed: '€' },
    ] },
  {
    id: 'scale', title: 'Referenzwerte für Skalen (optional)', fields: [
      { k: 'ref_day', label: 'Referenz Tag (kWh)', sel: { number: { min: 0, max: 1000, step: 1, mode: 'box' } } },
      { k: 'ref_month', label: 'Referenz Monat (kWh)', sel: { number: { min: 0, max: 10000, step: 10, mode: 'box' } } },
      { k: 'ref_year', label: 'Referenz Jahr (kWh)', sel: { number: { min: 0, max: 200000, step: 100, mode: 'box' } } }
    ]
  },
  {
    id: 'tech', title: 'Anlage (Kartentyp „Anlage“)', fields: [
      { k: 'commissioned', label: 'Inbetriebnahme (JJJJ-MM-TT)', sel: { date: {} } },
      { k: 'cost', label: 'Anlagenkosten', sel: { number: { min: 0, max: 1000000, step: 100, mode: 'box', unit_of_measurement: '€' } } },
      { k: 'pv_capacity_entity', label: 'Installierte PV-Leistung (W)', sel: ENT, mixed: 'W' },
      { k: 'battery_capacity_entity', label: 'Batteriekapazität (Wh)', sel: ENT, mixed: 'Wh' },
      { k: 'inverter_power_entity', label: 'Wechselrichter-Leistung (kW)', sel: ENT, mixed: 'kW' },
      { k: 'strings', label: 'Anzahl Strings', sel: { number: { min: 0, max: 32, step: 1, mode: 'box' } } },
      { k: 'pv_total_entities', label: 'PV-Gesamterzeugung – Summe mehrerer Sensoren', list: true, addLabel: 'Sensor', sel: ENT_SENSOR, numericItems: true },
      { k: 'inverter_model_entity', label: 'Wechselrichter-Modell', sel: ENT },
      { k: 'inverter_serial_entity', label: 'Wechselrichter-Seriennr.', sel: ENT },
      { k: 'battery_type_entity', label: 'Batterietyp', sel: ENT },
      { k: 'feed_limit_entity', label: 'Einspeisebegrenzung (%)', sel: ENT, mixed: '%' },
      { k: 'pms_version_entity', label: 'PMS-Version', sel: ENT },
      { k: 'pms_build_entity', label: 'PMS-Build', sel: ENT },
      { k: 'pcs_version_entity', label: 'PCS-Version', sel: ENT },
      { k: 'bms_version_entity', label: 'BMS-Version', sel: ENT }
    ]
  },
  {
    id: 'strings', title: 'PV-Strings (optional)', list: 'pv_strings', itemLabel: 'String', fields: [
      { k: 'name', label: 'Name', sel: { text: {} } },
      { k: 'entity', label: 'Leistungssensor', sel: ENT_SENSOR }
    ]
  },
  {
    id: 'devices', title: PROFILE === 'core' ? 'Hauptverbraucher (optional)' : 'Verbraucher (Kartentyp „Verbraucher“)', list: 'devices', itemLabel: 'Gerät', fields: [
      { k: 'name', label: 'Name', sel: { text: {} } },
      { k: 'entity', label: 'Leistungssensor', sel: ENT_SENSOR },
      { k: 'icon', label: 'Icon', sel: { icon: {} } }
    ]
  }
];

const GROUPS = ALL_GROUPS
  .filter(g => PROFILE === 'extra' || CORE_IDS.indexOf(g.id) >= 0)
  .map(g => (g.id !== 'general' || PROFILE === 'extra')
    ? g
    : Object.assign({}, g, { fields: g.fields.filter(f => f.k !== 'section') }));

const L = (de, en) => (LANG === 'en' ? en : de);

/* Minimal-Konfiguration aus dem Energie-Dashboard: nur was der Ring live braucht. */
const AUTO_KEYS = ['pv', 'pv_strings', 'load', 'grid', 'grid_import', 'grid_export', 'battery', 'battery_in', 'battery_out', 'soc', 'year', 'price', 'feed_in_price', 'devices', 'day', 'month'];
function miniFromPrefs(prefs) {
  const src = (prefs && prefs.energy_sources) || [];
  const out = {};
  const solar = src.filter(s => s.type === 'solar' && s.stat_rate);
  if (solar.length) out.pv_strings = solar.map((s, i) => ({ name: 'String ' + (i + 1), entity: s.stat_rate }));
  const grid = src.find(s => s.type === 'grid');
  if (grid && grid.stat_rate) out.grid = grid.stat_rate;
  const batt = src.find(s => s.type === 'battery');
  if (batt && batt.stat_rate) out.battery = batt.stat_rate;
  return Object.keys(out).length ? out : null;
}
function isBareConfig(c) {
  c = c || {};
  return AUTO_KEYS.every(k => c[k] === undefined);
}

/* Kurzerklärung je Gruppe – was sie ist und ob sie gebraucht wird. */
const GROUP_HINTS = {
  general: 'Nur Darstellung – Titel, Sprache, Zeitraum-Schalter und Farbspirale im Hintergrund.',
  live: 'PV: <b>ein</b> Gesamtsensor <b>oder</b> die Strings unten. Hausverbrauch: eigener Sensor <b>oder</b> aus PV + Netz berechnet. Netz und Batterie: je <b>ein</b> Sensor mit Vorzeichen <b>oder zwei</b> getrennte.',
  price: 'Wird für Kosten, Ersparnis und Vergütung gebraucht – Zahl oder Entität. Ohne Preis zeigt die Karte keine Kosten an.',
  day: 'Nur nötig, wenn du eigene Tageszähler hast. Sonst kommen die Werte aus den Statistiken.',
  month: 'Nur nötig, wenn du eigene Monatszähler hast. Sonst kommen die Werte aus den Statistiken.',
  battery: 'Kapazität für Ladezeit und Winter-Reserve. Status und Modi gelten nur für die Detailkarte.',
  year: 'Langzeitstatistiken (kWh-Zähler). Daraus berechnet die Karte Tag, Monat, Jahr und die Amortisation. Ein Leistungssensor (W) allein liefert keine Tages- oder Jahreswerte.',
  scale: 'Nur wenn die Balken anders skaliert werden sollen als aus deinen Werten.',
  tech: 'Alles optional – leere Felder werden ausgeblendet.',
  strings: 'Optional: je String ein Leistungssensor. Ohne eigenen PV-Gesamtsensor summiert die Karte die Strings.',
  devices: 'Optional – der Ring zeigt den größten Verbraucher, die Verbraucherkarte alle.'
};

/* Welche Felder eine Karte tatsächlich liest (aus dem Render-Code abgeleitet). */
const SECTION_FIELDS = {
  ring: {
    general: ['title', 'subtitle', 'locale', 'language', 'show_periods', 'show_energy_values', 'bg_spiral'],
    live: ['pv', 'load', 'grid_import', 'grid_export', 'grid', 'battery', 'battery_in', 'battery_out', 'soc', 'sun', 'max_power'],
    price: ['price', 'feed_in_price'],
    day: ['pv', 'load', 'grid', 'feed', 'batt_charge', 'batt_discharge'],
    month: ['pv', 'load', 'grid', 'feed', 'batt_charge', 'batt_discharge'],
    battery: ['battery_capacity', 'winter_mode', 'winter_reserve'],
    year: ['pv', 'buy', 'sell', 'charge', 'discharge'],
    scale: ['ref_day', 'ref_month', 'ref_year'],
    devices: ['*'],
    strings: ['*']
  },
  details: {
    general: ['title', 'subtitle', 'locale', 'language'],
    live: ['pv', 'load', 'grid_import', 'grid_export', 'grid', 'battery', 'battery_in', 'battery_out', 'soc'],
    price: ['price', 'feed_in_price'],
    day: ['pv', 'grid', 'feed', 'batt_charge', 'batt_discharge'],
    battery: ['battery_capacity', 'battery_status', 'charge_mode', 'backup_mode', 'battery_charge', 'battery_discharge', 'winter_mode', 'winter_reserve'],
    tech: { keys: ['battery_capacity_entity'], title: 'Anlagen-Kennzahlen' },
    year: ['pv', 'buy', 'sell', 'charge', 'discharge'],
    strings: ['*']
  },
  money: {
    general: ['title', 'subtitle', 'locale', 'language', 'show_energy_values'],
    live: ['pv', 'load', 'grid_import', 'grid_export', 'grid', 'battery', 'battery_in', 'battery_out'],
    price: ['price', 'feed_in_price'],
    strings: ['*'],
    day: ['*'],
    month: ['*'],
    year: ['pv', 'buy', 'sell', 'charge', 'discharge', 'start_year'],
    amounts: ['*'], battery: ['battery_charge','battery_discharge']
  },
  year: {
    general: ['title', 'subtitle', 'locale', 'language'],
    year: ['*']
  },
  tech: {
    general: ['title', 'subtitle', 'locale', 'language', 'show_energy_values'],
    price: ['price', 'feed_in_price'],
    tech: ['*'], year: ['*'], amounts: ['cost_saved_total', 'feed_in_total']
  },
  cons: {
    general: ['title', 'subtitle', 'locale', 'language'],
    devices: ['*']
  }
};

function groupsFor(sec) {
  const map = SECTION_FIELDS[sec];
  if (!map) return GROUPS;
  return GROUPS
    .filter(g => map[g.id])
    .map(g => {
      const spec = map[g.id];
      const keys = Array.isArray(spec) ? spec : spec.keys;
      const title = Array.isArray(spec) ? null : spec.title;
      if (g.list || keys[0] === '*') return title ? Object.assign({}, g, { title }) : g;
      const out = Object.assign({}, g, { fields: g.fields.filter(f => f.k === 'section' || keys.indexOf(f.k) >= 0) });
      if (title) out.title = title;
      return out;
    })
    .filter(g => !g.fields || g.fields.length);
}

/* Status je Kategorie – zeigt, was schon gesetzt oder berechnet ist. */
function statusItems(c, section) {
  c = c || {};
  const y = c.year || {};
  const strs = Array.isArray(c.pv_strings) ? c.pv_strings.filter(s => (typeof s === 'string' ? s : (s && s.entity))) : [];
  const hasGrid = !!(c.grid || c.grid_import || c.grid_export);
  const hasPv = !!c.pv || strs.length > 0;
  const hasLoad = !!c.load || (hasPv && hasGrid);
  const hasBat = !!(c.battery || c.battery_in || c.battery_out);
  const hasYear = !!(y.pv || y.buy || y.sell || y.charge || y.discharge);
  const devs = Array.isArray(c.devices) ? c.devices.filter(d => (typeof d === 'string' ? d : (d && d.entity))) : [];
  const it = (label, ok, val) => ({ label: label, ok: ok, val: val || '' });
  const map = SECTION_FIELDS[section] || {};
  const out = [];
  if (map.live) {
    out.push(it('PV', hasPv, c.pv ? 'Sensor' : (strs.length ? strs.length + ' Strings' : '')));
    out.push(it(L('Verbrauch', 'Consumption'), hasLoad, c.load ? 'Sensor' : (hasLoad ? L('berechnet', 'calculated') : '')));
    out.push(it(L('Netz', 'Grid'), hasGrid, c.grid ? L('Vorzeichen', 'signed') : (hasGrid ? L('2 Sensoren', '2 sensors') : '')));
    out.push(it(L('Batterie', 'Battery'), hasBat, c.battery ? L('Vorzeichen', 'signed') : (hasBat ? L('2 Sensoren', '2 sensors') : '')));
  }
  if (map.price) out.push(it(L('Preise', 'Prices'), !!c.price, ''));
  if (map.year) out.push(it(L('Jahr', 'Year'), hasYear, hasYear ? L('Statistiken', 'statistics') : ''));
  if (map.devices) out.push(it(L('Geräte', 'Devices'), devs.length > 0, devs.length ? devs.length + '' : ''));
  if (!out.length) out.push(it(L('Konfiguration', 'Configuration'), true, ''));
  return out;
}


const EDITOR_META = {
 details: ['Details','Details','Zeigt Leistung, Verlauf und Batterie. Beginne mit den Leistungssensoren und ergänze bei Bedarf weitere Werte.','Shows power, history and battery. Start with power sensors, then add additional readings as needed.'],
 money: ['Kostenbilanz','Cost balance','Verbinde Strompreise und Energiezähler. Eigene Euro-Sensoren können die berechneten Beträge ersetzen.','Connect electricity rates and energy meters. Custom currency sensors can override calculated amounts.'],
 year: ['Jahresvergleich','Year comparison','Wähle langfristige Energiezähler in kWh. Die Karte vergleicht die verfügbaren Zeiträume.','Choose long-term energy meters in kWh. The card compares available periods.'],
 tech: ['Anlage','Plant','Hinterlege Daten der Anlage, Jahreserträge und optional Kosten, Vergütung sowie Gerätedaten.','Enter plant specifications, generation and optionally costs, revenue and device information.'],
 cons: ['Verbraucher','Consumers','Füge Leistungssensoren hinzu, um Verbrauch und Verlauf einzelner Geräte anzuzeigen.','Add power sensors to show consumption and history of individual devices.'],
 ring: ['Übersicht','Overview','Wähle die Leistungssensoren für deine Anlage.','Select the power sensors for your system.']
};
const EDITOR_PANELS = {
 live:['mdi:flash-outline','Messwerte','Power readings','PV-Gesamtsensor oder PV-Strings wählen. Hausverbrauch oder Netz kann bei vollständigen übrigen Messwerten berechnet werden. Vorzeichen-Sensoren haben Vorrang vor den getrennten Sensoren.','Choose total PV or PV strings. Household load or grid power can be calculated from the other complete readings. Signed sensors take precedence over separate sensors.'],
 strings:['mdi:solar-power','PV-Strings','PV strings','Optional. Die Summe der String-Leistungen kann den PV-Gesamtsensor ersetzen.','Optional. The sum of string power can replace the total PV sensor.'],
 price:['mdi:currency-eur','Tarife','Rates','Je Tarif entweder eine Entität oder einen festen €/kWh-Wert eingeben.','For each rate, choose an entity or enter a fixed €/kWh amount.'],
 year:['mdi:chart-line','Langzeitstatistik','Long-term statistics','Längere Energie-Statistiken (kWh), keine momentane Leistung. PV-Zähler werden summiert. Externe IDs ohne Entität müssen kWh liefern.','Long-term energy statistics (kWh), not instant power. PV meters are summed. External IDs without an entity must report kWh.'],
 day:['mdi:calendar-today','Tageszähler','Daily meters','Optional: eigene Tageszähler oder feste kWh-Werte haben Vorrang. Mehrere Sensoren können summiert werden. Sonst werden Langzeitstatistiken verwendet.','Optional dedicated daily meters or fixed kWh values take precedence. Multiple sensors can be summed. Otherwise use long-term statistics.'],
 month:['mdi:calendar-month','Monatszähler','Monthly meters','Optional: eigene Monatszähler oder feste kWh-Werte als Alternative zu Langzeitstatistiken; auch mehrere Sensoren sind möglich.','Optional monthly meters or fixed kWh values instead of long-term statistics; multiple sensors are supported.'],
 battery:['mdi:battery-outline','Batterie & Modi','Battery & modes','Optionale Batterie-Messwerte und Steuerentitäten. Die Winter-Reserve beeinflusst nur die geschätzte Ladezeit, wenn der Wintermodus den Zustand on meldet.','Optional battery readings and controls. Winter reserve only affects estimated charging time when the winter mode state is on.'],
 tech:['mdi:solar-panel','Anlagen-Kennzahlen','Plant specifications','Speicherkapazität als Entität oder fester Wh-Wert; überschreibt den kWh-Wert unter Batterie.','Storage capacity as an entity or fixed Wh value; overrides the kWh value under Battery.'],
 plant:['mdi:solar-panel','Anlagendaten','Plant specifications','Für die Amortisationsanzeige sind Inbetriebnahme und Investitionskosten hilfreich.','Commissioning date and investment cost help calculate payback.'],
 meters:['mdi:chart-box-outline','Gesamterzeugung','Total generation','Wähle die kumulativen Erzeugungszähler oder einen festen Gesamtwert in kWh.','Choose cumulative generation meters or a fixed total in kWh.'],
 hardware:['mdi:information-outline','Geräteinformationen','Device information','Optionale Modell-, Versions- und Seriennummern.','Optional model, version and serial number details.'],
 devices:['mdi:power-plug-outline','Verbraucher','Consumers','Ein Leistungssensor pro Gerät (W oder kW). Name und Symbol sind optional. Die fünf stärksten aktiven Verbraucher werden nach Leistung sortiert.','One power sensor per device (W or kW). Name and icon are optional. The five largest active loads are sorted by power.'],
 amounts:['mdi:calculator-variant-outline','Eigene Euro-Werte','Custom currency values','Optional: eigene Euro-Werte haben Vorrang vor der Berechnung. Für Verlaufsvergleiche sind aufgezeichnete Entitäten nötig, keine festen Werte. Live in €/h.','Optional custom currency values override calculations. History comparisons require recorded entities, not fixed values. Live in €/h.'],
 appearance:['mdi:palette-outline','Darstellung','Appearance','Titel, Zahlenformat, Sprache und weitere Anzeigeoptionen.','Title, number format, language and additional display options.'],
 advanced:['mdi:tune-variant','Erweiterte Einstellungen','Advanced settings','Optionen für bestehende und ältere Konfigurationen.','Options for existing and legacy configurations.'],
 quick:['mdi:auto-fix','Schnelleinrichtung','Quick setup','Übernimm passende Entitäten aus dem Energie-Dashboard in leere Felder. Bereits gesetzte Werte bleiben erhalten.','Import matching entities from Energy dashboard into empty fields. Existing values are preserved.'],
 scale:['mdi:chart-bell-curve','Referenzwerte','Reference values','Optional: Referenzwerte der Anzeige.','Optional display reference values.']
};
const EDITOR_ORDER={details:['live','strings','battery','price','year','day','month','tech'],money:['price','live','strings','year','day','month','battery','amounts'],year:['year'],tech:['plant','meters','price','amounts','year','hardware'],cons:['devices'],ring:['live','strings','battery','price','year','day','month','devices','scale']};
const EDITOR_EN={
 'Strompreis (€/kWh)':'Electricity price (€/kWh)','Einspeisevergütung (€/kWh)':'Feed-in tariff (€/kWh)','Installierte PV-Leistung (W)':'Installed PV power (W)','Batteriekapazität (Wh)':'Battery capacity (Wh)','Wechselrichter-Leistung (kW)':'Inverter power (kW)','Batterieladung heute (alternativer Zähler)':'Battery charge today (alternate meter)','Batterieentladung heute (alternativer Zähler)':'Battery discharge today (alternate meter)','Backup-Ladegrenze (%)':'Backup charge limit (%)','Sicherheits-Ladegrenze (%)':'Safety charge limit (%)','Batterie-Ladung heute':'Battery charge today','Batterie-Entladung heute':'Battery discharge today','Batterie-Ladestand (%)':'Battery level (%)','PV-Erzeugung (Gesamtleistung)':'PV generation (total power)','PV-Erzeugung – mehrere Statistik-IDs':'PV generation – multiple statistics','PV-Gesamterzeugung – Summe mehrerer Sensoren':'PV total generation – sum of meters','Netzleistung (Vorzeichen, + = Bezug)':'Grid power (signed, + = import)','Batterieleistung (Vorzeichen, + = entladen)':'Battery power (signed, + = discharge)','Inbetriebnahme (JJJJ-MM-TT)':'Commissioned (YYYY-MM-DD)','Einspeisebegrenzung (%)':'Export limit (%)','Statistik-ID':'Statistic ID','Gerät':'Device','Entität':'Entity','PV-Erzeugung heute':'PV generation today','Verbrauch heute':'Consumption today','Einspeisung heute':'Export today','PV-Erzeugung Monat':'PV generation this month','Verbrauch Monat':'Consumption this month','Netzbezug Monat':'Grid import this month','Einspeisung Monat':'Export this month','Batterie-Ladung Monat':'Battery charge this month','Batterie-Entladung Monat':'Battery discharge this month','Automatisch (Home-Assistant-Sprache)':'Automatic (Home Assistant language)','Zahlenformat (Locale)':'Number format (locale)','Energiewerte neben Euro-Beträgen anzeigen':'Show energy values beside currency amounts','Anzahl Strings':'Number of strings','Wechselrichter-Seriennr.':'Inverter serial number','Lademodus':'Charge mode','Backup-Modus':'Backup mode','Netzbezug heute':'Grid import today','Batterie-Status':'Battery status','Netzbezug (W)':'Grid import (W)','Netzeinspeisung (W)':'Grid export (W)','Batterie laden (W)':'Battery charge (W)','Batterie entladen (W)':'Battery discharge (W)','Leistungssensor':'Power sensor','Startjahr':'Start year','Startjahr (leer = vor 3 Jahren)':'Start year (default: 3 years ago)','Winter-Reserve (0–1; 0,2 = 20 %)':'Winter reserve (0–1; 0.2 = 20%)','Titel':'Title','Untertitel':'Subtitle','Sprache':'Language','Kartentyp':'Card type','Name':'Name','Icon':'Icon','Details (Verlaufsgrafen)':'Details (history)','Kosten- und Einspeisebilanz':'Cost and feed-in balance','Jahresvergleich':'Year comparison','Anlage (technische Daten)':'Plant (specifications)','Verbraucher (Geräteliste + Grafik)':'Consumers (device list + chart)'
};
const EDITOR_CSS = `:host{display:block;color:var(--primary-text-color);font-family:inherit;--ed-accent:var(--primary-color,#35658c);--ed-border:var(--divider-color,rgba(127,127,127,.23));--ed-surface:var(--card-background-color,var(--ha-card-background,#fff));--ed-sub:var(--secondary-text-color,#777);--ed-ok:var(--success-color,#327c62);--ed-warn:var(--warning-color,#a87330);--ed-bad:var(--error-color,#b63d47)}*{box-sizing:border-box}.wrap{display:flex;flex-direction:column;gap:12px;min-width:0}.hero{padding:4px 2px 0}.eyebrow{font-size:11px;letter-spacing:.065em;color:var(--ed-sub);font-weight:600}.headline{display:flex;justify-content:space-between;align-items:baseline;gap:6px;flex-wrap:wrap;margin:4px 0 2px}.headline h2{font-size:19px;font-weight:650;margin:0}.hint,.ghint{font-size:13px;line-height:1.45;color:var(--ed-sub);margin:0}.hint{padding:3px 0}.identity{padding:0 2px}.grp{min-width:0;border:1px solid var(--ed-border);border-radius:12px;background:var(--ed-surface);overflow:visible}.grp>summary{cursor:pointer;min-height:48px;display:grid;grid-template-columns:22px minmax(0,1fr) auto 18px;gap:8px;align-items:center;padding:11px 12px;list-style:none;font-size:14px;font-weight:600}.grp>summary::-webkit-details-marker{display:none}.grp>summary ha-icon{--mdc-icon-size:20px;color:var(--ed-sub)}.grp>summary:after{content:'';border-inline-end:2px solid currentColor;border-bottom:2px solid currentColor;width:7px;height:7px;transform:rotate(45deg);margin:0 4px 4px;color:var(--ed-sub)}.grp[open]>summary:after{transform:rotate(225deg);margin-top:5px}.grp>summary .count{font-size:12px;font-weight:500;white-space:nowrap;color:var(--ed-sub)}.grp>summary .count.set{color:var(--ed-ok)}.body{padding:4px 12px 12px;display:grid;gap:12px;min-width:0}.body .ghint{padding:0 0 3px}.fieldblock{display:grid;gap:8px;min-width:0}ha-form{display:block;min-width:0;max-width:100%}.subhead{color:var(--ed-sub);font-size:12px;font-weight:600;margin:3px 0 0}.list{display:grid;gap:8px;min-width:0}.row{display:grid;gap:8px;border:1px solid var(--ed-border);border-radius:10px;padding:8px;min-width:0}.rowhead{display:flex;gap:4px;align-items:center;justify-content:space-between;min-width:0}.rowname{font-size:13px;font-weight:600;min-width:0;overflow-wrap:anywhere;flex:1}.rowtools{display:flex;gap:2px;flex:none}.rowtools button{width:36px;height:40px;padding:0;display:grid;place-items:center;border:0;background:transparent;color:var(--ed-sub)}.rowtools ha-icon{--mdc-icon-size:18px}.rowtools button:disabled{opacity:.3}.rowtools .del:hover{color:var(--ed-bad)}button,select,input{font:inherit}button{cursor:pointer;border:1px solid var(--ed-border);border-radius:8px;background:transparent;color:var(--primary-text-color);padding:10px;min-height:40px;line-height:1.3}button:disabled{cursor:default;opacity:.5}.impbtn,.add{font-weight:600;color:var(--ed-accent);display:flex;gap:6px;align-items:center;justify-content:center;text-align:center}.impbtn{width:100%;border-color:var(--ed-accent)}.add{border-style:dashed;width:100%}.strong{color:var(--ed-bad)}.impmsg{font-size:12px;color:var(--ed-sub);line-height:1.45;overflow-wrap:anywhere}.impmsg.ok{color:var(--ed-ok)}.implist{display:grid;gap:5px;margin:6px 0}.implist>div{display:grid;gap:2px}.implist span{font-weight:600}.implist code{white-space:normal;overflow-wrap:anywhere;color:var(--ed-sub)}.impnote{color:var(--ed-warn);margin-top:6px}.mixed{display:grid;gap:6px;min-width:0}.mixLabel{font-size:13px;font-weight:600}.switcher{display:flex;border:1px solid var(--ed-border);border-radius:8px;overflow:hidden}.switcher button{flex:1;border:0;border-radius:0;color:var(--ed-sub);min-width:0}.switcher button[aria-pressed=true]{color:var(--ed-accent);background:color-mix(in srgb,var(--ed-accent) 10%,transparent);font-weight:650}.fallback{display:grid;gap:8px}.fallback label{display:grid;gap:4px;font-size:12px;color:var(--ed-sub)}.fallback input:not([type=checkbox]),.fallback select{width:100%;min-width:0;border:1px solid var(--ed-border);border-radius:8px;padding:10px;background:var(--ed-surface);color:var(--primary-text-color);min-height:40px}.fallback input[type=checkbox]{justify-self:start}.notice{font-size:12px;color:var(--ed-sub);line-height:1.4}.reset{font-size:12px;margin:2px 0;align-self:start}.empty{font-size:13px;color:var(--ed-sub);padding:5px}.grp>summary:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--ed-accent);outline-offset:2px}@media(max-width:350px){.grp>summary{padding:10px;gap:6px}.body{padding:4px 10px 10px}.rowtools button{width:32px}.rowname{font-size:12px}}`;

class PowerLoopCardEditor extends HTMLElement {
  constructor() {
    super(); this._config = {}; this._hass = null; this._imp = ''; this._impOk = false; this._open = {}; this._mix = {}; this._native = false; this._ready = false; this.attachShadow({ mode: 'open' });
  }
  _l(de,en){ return this.__lang==='en'?en:de; }
  _label(t){if(this.__lang!=='en') return t; if(EDITOR_EN[t])return EDITOR_EN[t]; if(t.startsWith('Ersparnis · ')||t.startsWith('Vergütung · '))return t.replace('Ersparnis','Savings').replace('Vergütung','Revenue').replace('Heute','Today').replace('Monat','Month').replace('Jahr','Year').replace('Gesamt','Total'); return T(t,this.__lang); }
  set hass(h) {
    this._hass=h; const lang=resolveLang(this._config,h); const first=!this._seenHass; this._seenHass=!!h;
    if(this._ready && (!this._built||first||lang!==this.__lang||(!this._native&&!!customElements.get('ha-form')))) {this.__lang=lang;this._build();}
    else this.shadowRoot.querySelectorAll('ha-form').forEach(f=>{f.hass=h;});
  }
  setConfig(c) {
    const next=clone(c);const same=JSON.stringify(next)===JSON.stringify(this._config);if(same&&this._ready)return;
    const old=this._section(); this._config=next; this._ready=true;this.__lang=resolveLang(next,this._hass);
    if(old!==this._section()){this._open={};this._mix={};this._imp='';}
    this._build();
  }
  _emit() { this._updateCounts(); this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:clone(this._config)},bubbles:true,composed:true})); }
  _form(schema,data,onChange) {
    let last=Object.assign({},data);
    const change=v=>{if(!v||typeof v!=='object')return; const diff={};for(const field of schema){const k=field.name;const cur=v[k];if(JSON.stringify(cur)!==JSON.stringify(last[k]))diff[k]=cur;}last=Object.assign({},v);if(Object.keys(diff).length)onChange(diff);};
    if(customElements.get('ha-form')){
      const f=document.createElement('ha-form');f.hass=this._hass;
      f.schema=schema.map(s=>s.selector?Object.assign({},s,{selector:s.selector.select?{...s.selector,select:{...s.selector.select,options:s.selector.select.options.map(o=>({...o,label:this._label(o.label)}))}}:s.selector}):s);
      f.data=data;f.computeLabel=s=>this._label(s.label||s.name);f.addEventListener('value-changed',ev=>{ev.stopPropagation();change(ev.detail?.value);});return f;
    }
    const box=document.createElement('div');box.className='fallback';let dl=this.shadowRoot.getElementById('pl-entity-list');if(!dl&&schema.some(f=>f.selector?.entity)){dl=document.createElement('datalist');dl.id='pl-entity-list';for(const eid of Object.keys(this._hass?.states||{})){const o=document.createElement('option');o.value=eid;o.label=this._hass.states[eid].attributes?.friendly_name||eid;dl.append(o);}this.shadowRoot.append(dl);}
    schema.forEach(field=>{const k=field.name,sel=field.selector||{},label=document.createElement('label');label.textContent=this._label(field.label||k);let el;
      if(sel.select){el=document.createElement('select');sel.select.options.forEach(o=>{const opt=document.createElement('option');opt.value=o.value;opt.textContent=this._label(o.label);el.append(opt);});el.value=data[k]??'';}else{el=document.createElement('input');el.type=sel.boolean?'checkbox':sel.number?'number':sel.date?'date':'text';if(sel.boolean)el.checked=!!data[k];else el.value=data[k]??'';if(sel.entity&&dl&&!sel.entity.multiple)el.setAttribute('list',dl.id);if(sel.entity?.multiple){el.value=Array.isArray(data[k])?data[k].join(', '):data[k]??'';el.placeholder=this._l('Entitäten, durch Komma getrennt','Entity IDs, comma-separated');};if(sel.number){for(const x of ['min','max','step'])if(sel.number[x]!==undefined)el[x]=sel.number[x];}}
      el.addEventListener('change',()=>{if(!el.checkValidity())return;const val=sel.boolean?el.checked:sel.number?(el.value===''?undefined:Number(el.value)):sel.entity?.multiple?(el.value.split(',').map(x=>x.trim()).filter(Boolean)):el.value;change({...last,[k]:val});});label.append(el);box.append(label);
    });return box;
  }
  _src(obj) { return obj ? (this._config[obj] && typeof this._config[obj]==='object' ? this._config[obj]:{}) : this._config; }
  _valueOf(g) {const src=this._src(g.obj),out={};g.fields.forEach(f=>{const v=src[f.k];out[f.k]=v===undefined&&f.k==='section'?this._section():v===undefined&&DEFAULTS[f.k]!==undefined?DEFAULTS[f.k]:v;});return out;}
  _apply(g,v) {
    const secBefore=this._section(),langBefore=this.__lang,c=clone(this._config);const target=g.obj?{...this._src(g.obj)}:c;
    for(const f of g.fields){if(!Object.prototype.hasOwnProperty.call(v,f.k))continue;const val=v[f.k];if(isEmpty(val))delete target[f.k];else target[f.k]=val;}
    if(g.obj){if(Object.keys(target).length)c[g.obj]=target;else delete c[g.obj];}
    if(JSON.stringify(c)===JSON.stringify(this._config))return;this._config=c;this.__lang=resolveLang(c,this._hass);this._emit();if(this._section()!==secBefore||this.__lang!==langBefore)this._build();
  }
  _arr(g,key){const x=this._src(g.obj)[key];return Array.isArray(x)?x.slice():isEmpty(x)?[]:[x];}
  _setArr(g,key,list){ const c=clone(this._config),o=g.obj?{...this._src(g.obj)}:c;if(list.length)o[key]=list;else delete o[key];if(g.obj){if(Object.keys(o).length)c[g.obj]=o;else delete c[g.obj];}this._config=c;this._emit(); }
  _rowButton(icon,label,disabled,fn){const b=document.createElement('button');b.type='button';b.disabled=disabled;b.title=label;b.setAttribute('aria-label',label);const i=document.createElement('ha-icon');i.setAttribute('icon',icon);i.setAttribute('aria-hidden','true');b.append(i);b.addEventListener('click',fn);return b;}
  _list(g,key,itemFields,addLabel){
    const box=document.createElement('div');box.className='list';const arr=this._arr(g,key),schema=itemFields.map(f=>({name:f.k,label:f.label,selector:f.sel})),single=itemFields.length===1;
    if(!arr.length){const e=document.createElement('div');e.className='empty';e.textContent=this._l('Noch keine Einträge.','No entries yet.');box.append(e);}
    arr.forEach((item,i)=>{const row=document.createElement('div');row.className='row';row.dataset.listKey=key;row.dataset.index=i;const head=document.createElement('div');head.className='rowhead';const name=document.createElement('span');name.className='rowname';name.textContent=(item&&typeof item==='object'?(item.name||item.entity):item)||this._label(addLabel||'Eintrag')+' '+(i+1);head.append(name);const tools=document.createElement('div');tools.className='rowtools';
      const move=delta=>{const list=this._arr(g,key);const j=i+delta;if(j<0||j>=list.length)return;[list[i],list[j]]=[list[j],list[i]];this._setArr(g,key,list);this._build();this.shadowRoot.querySelector(`[data-list-key="${key}"][data-index="${j}"] .rowtools button:not(:disabled)`)?.focus();};
      tools.append(this._rowButton('mdi:chevron-up',this._l('Nach oben','Move up'),i===0,()=>move(-1)),this._rowButton('mdi:chevron-down',this._l('Nach unten','Move down'),i===arr.length-1,()=>move(1)));const del=this._rowButton('mdi:close',this._l('Entfernen','Remove'),false,()=>{const list=this._arr(g,key);list.splice(i,1);this._setArr(g,key,list);this._build();this.shadowRoot.querySelector(`[data-add-key="${key}"]`)?.focus();});del.classList.add('del');tools.append(del);head.append(tools);row.append(head);
      const isStr=typeof item!=='object'||item===null;const data=isStr?{[single?itemFields[0].k:'entity']:item}:{...item};
      const apply=v=>{const list=this._arr(g,key),previous=list[i];if(single){const k=itemFields[0].k;if(!Object.prototype.hasOwnProperty.call(v,k))return;const value=isEmpty(v[k])?'':v[k];list[i]=previous&&typeof previous==='object'?{...previous,[k]:value}:value;name.textContent=String(value===0?0:value||this._label(addLabel||'Eintrag')+' '+(i+1));}else{const entry=previous&&typeof previous==='object'?{...previous}:{entity:previous||''};itemFields.forEach(f=>{if(!Object.prototype.hasOwnProperty.call(v,f.k))return;if(isEmpty(v[f.k]))delete entry[f.k];else entry[f.k]=v[f.k];});list[i]=entry;name.textContent=entry.name||entry.entity||this._label(addLabel||'Eintrag')+' '+(i+1);}this._setArr(g,key,list);};
      if(single&&itemFields[0].numericItems){const key0=itemFields[0].k,sw=document.createElement('div'),fields=document.createElement('div');sw.className='switcher';let numeric=typeof data[key0]==='number'||(typeof data[key0]==='string'&&data[key0].trim()!==''&&Number.isFinite(Number(data[key0])));let mode=numeric?'number':'entity';const render=()=>{sw.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));const raw=this._arr(g,key)[i],current=typeof raw==='object'&&raw?raw[key0]:raw,asNumber=typeof current==='number'||(typeof current==='string'&&current.trim()!==''&&Number.isFinite(Number(current)));const selector=mode==='number'?{number:{mode:'box',step:'any',min:0,max:1000000000,unit_of_measurement:'kWh'}}:itemFields[0].sel;fields.replaceChildren(this._form([{name:key0,label:mode==='number'?this._l('Fester Wert','Fixed value'):itemFields[0].label,selector}],{[key0]:mode==='number'?(asNumber?Number(current):undefined):asNumber?undefined:current},apply));};for(const [m,title] of [['entity',this._l('Entität','Entity')],['number',this._l('Fester Wert','Fixed value')]]){const b=document.createElement('button');b.type='button';b.textContent=title;b.dataset.mode=m;b.addEventListener('click',()=>{mode=m;render();});sw.append(b);}row.append(sw,fields);render();}else row.append(this._form(schema,data,apply));box.append(row);
    });const add=document.createElement('button');add.type='button';add.className='add';add.dataset.addKey=key;add.textContent=this._l('+ '+(addLabel||'Eintrag')+' hinzufügen','+ Add '+this._label(addLabel||'entry'));add.addEventListener('click',()=>{const list=this._arr(g,key);list.push(single?'':{});this._setArr(g,key,list);this._build();this.shadowRoot.querySelector(`[data-list-key="${key}"][data-index="${list.length-1}"]`)?.scrollIntoView?.({block:'nearest'});});box.append(add);return box;
  }
  _mixed(g,f){
    const wrap=document.createElement('div');wrap.className='mixed';const key=(g.obj||'')+'.'+f.k;const label=document.createElement('span');label.className='mixLabel';label.textContent=this._label(f.label);wrap.append(label);const sw=document.createElement('div');sw.className='switcher';const current=this._src(g.obj)[f.k];const isNumber=v=>typeof v==='number'||(typeof v==='string'&&v.trim()!==''&&Number.isFinite(Number(v)));const type=v=>Array.isArray(v)?'multiple':isNumber(v)?'number':'entity';let mode=this._mix[key]||type(current);const content=document.createElement('div');const hint=document.createElement('div');hint.className='notice';
    const modes=[['entity',this._l('Entität','Entity')],...(f.multi?[['multiple',this._l('Summe','Sum')]]:[]),['number',this._l('Fester Wert','Fixed value')]];if(!modes.some(([m])=>m===mode))mode='entity';
    const redraw=()=>{sw.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));const raw=this._src(g.obj)[f.k],rawMode=type(raw),nsel={number:{mode:'box',step:'any',min:-1000000000,max:1000000000,unit_of_measurement:f.mixed}},selector=mode==='number'?nsel:mode==='multiple'?{entity:{...(f.sel.entity||{}),multiple:true}}:f.sel;const compat=mode===rawMode;const data=compat?(mode==='number'?Number(raw):raw):undefined;if(mode==='multiple'&&compat&&Array.isArray(raw)&&raw.some(v=>typeof v!=='string'||isNumber(v))){content.replaceChildren(this._list(g,f.k,[{k:'entity',label:'Entität',sel:f.sel,numericItems:true}],'Sensor'));hint.textContent=this._l('Gemischte Liste aus Sensoren und kWh-Werten.','Mixed list of sensors and kWh amounts.');return;}hint.textContent=!isEmpty(raw)&&!compat?this._l('Bisheriger Wert bleibt bis zur Eingabe erhalten.','Previous value stays until you enter a replacement.'):mode==='multiple'?this._l('Die Werte dieser Sensoren werden addiert, sofern alle verfügbar sind.','These sensors are summed when all values are available.'):'';content.replaceChildren(this._form([{name:f.k,label:mode==='number'?this._l('Fester Wert','Fixed value'):mode==='multiple'?this._l('Entitäten','Entities'):this._l('Entität','Entity'),selector}],{[f.k]:data},v=>{this._apply({...g,fields:[f]},v);hint.textContent=mode==='multiple'?this._l('Alle Werte müssen verfügbar sein.','All values must be available.'):'';}));};
    for(const [m,title] of modes){const b=document.createElement('button');b.type='button';b.dataset.mode=m;b.textContent=title;b.addEventListener('click',()=>{mode=m;this._mix[key]=m;redraw();});sw.append(b);}wrap.append(sw,content,hint);redraw();return wrap;
  }
  _fields(g,body){if(g.id==='live'){const sets=[['PV & Hausverbrauch','Solar & household',['pv','load']],['Netz','Grid',['grid','grid_import','grid_export']],['Batterie','Battery',['battery','battery_in','battery_out','soc']],['Weitere Optionen','Other options',['max_power']]];for(const [de,en,keys] of sets){const fields=g.fields.filter(f=>keys.includes(f.k));if(!fields.length)continue;const sub=document.createElement('div');sub.className='subhead';sub.textContent=this._l(de,en);body.append(sub);this._fields({...g,id:'live-sub',fields},body);}return;}if(g.list){body.append(this._list(g,g.list,g.fields,g.itemLabel));return;}let run=[];const flush=()=>{if(!run.length)return;const fields=run;body.append(this._form(fields.map(f=>({name:f.k,label:f.label,selector:f.sel})),this._valueOf({...g,fields}),v=>this._apply({...g,fields},v)));run=[];};const fields=g.id==='year'?[...g.fields.filter(x=>x.list),...g.fields.filter(x=>!x.list)]:g.fields;
    for(const f of fields){if(f.list){flush();const h=document.createElement('div');h.className='subhead';h.textContent=this._label(f.label);body.append(h,this._list(g,f.k,[{k:'entity',label:f.sel.statistic?'Statistik-ID':'Entität',sel:f.sel,numericItems:f.numericItems}],f.addLabel));}else if(f.mixed){flush();body.append(this._mixed(g,f));}else run.push(f);}flush();}

  async _importEnergy() {
    if (!this._hass || this._importing) return;
    this._importing=true;
    this._impRan = true;
    const btn = this.shadowRoot.getElementById('pl-imp');
    if (btn) {btn.disabled = true;btn.setAttribute('aria-busy','true');}
    const initialSection=this._section();
    let prefs;
    try {
      prefs = await this._hass.callWS({ type: 'energy/get_prefs' });
    } catch (e) {
      this._importing=false; LANG=this.__lang;
      this._imp = L('Das Energie-Dashboard ist nicht eingerichtet – es wurde nichts übernommen.', 'The Energy dashboard is not set up – nothing was imported.');
      this._impOk = false;
      this._build();
      return;
    }

    this._importing=false;if(this._section()!==initialSection)return; LANG=this.__lang;
    const src = (prefs && prefs.energy_sources) || [];
    const pick = (v) => (Array.isArray(v) ? v.map(x => x && (x.stat_energy_from || x.stat_energy_to || x.entity_energy_price)) : [])
      .filter(Boolean);
    const solar = [...new Set(pick(src.filter(s => s.type === 'solar')))];
    const grids = src.filter(s => s.type === 'grid');
    const batts = src.filter(s => s.type === 'battery');

    const flows = (list, dir) => {
      const out = [];
      list.forEach(s => (s['flow_' + dir] || []).forEach(f => out.push(f)));
      return out;
    };
    const gfAll = grids.filter(g => g.stat_energy_from).concat(flows(grids, 'from').filter(f => f.stat_energy_from));
    const gtAll = grids.filter(g => g.stat_energy_to).concat(flows(grids, 'to').filter(f => f.stat_energy_to));
    const gf = gfAll[0] || {};
    const gt = gtAll[0] || {};
    const topGrid = grids[0] || {};

    const gtFlowAll = flows(grids, 'to');
    const importPrice = gf.entity_energy_price || topGrid.entity_energy_price || null;
    const exportPrice = (gtFlowAll.find(f => f.entity_energy_price) || {}).entity_energy_price
      || topGrid.entity_energy_price_export
      || null;
    const importNum = !importPrice && topGrid.number_energy_price !== null && topGrid.number_energy_price !== undefined
      ? topGrid.number_energy_price : null;
    const exportNum = !exportPrice && topGrid.number_energy_price_export !== null && topGrid.number_energy_price_export !== undefined
      ? topGrid.number_energy_price_export : null;

    const battCharge = (batts.find(b => b.stat_energy_to) || {}).stat_energy_to;
    const battDischarge = (batts.find(b => b.stat_energy_from) || {}).stat_energy_from;
    const topBatt = batts[0] || {};
    const battRate = topBatt.stat_rate || (topBatt.power_config && topBatt.power_config.stat_rate) || null;
    const battSoc = topBatt.stat_soc || null;
    const battCap = topBatt.capacity ? Math.round(topBatt.capacity / 100) / 10 : null;
    const gridRate = topGrid.stat_rate || null;
    const pvStrings = src.filter(s => s.type === 'solar' && s.stat_rate)
      .map((s, i) => ({ name: 'String ' + (i + 1), entity: s.stat_rate }));

    const wanted = [
      ['price', importPrice ?? importNum, L('Strompreis', 'Electricity price')],
      ['feed_in_price', exportPrice ?? exportNum, L('Einspeisevergütung', 'Feed-in tariff')],
      ['grid', gridRate, L('Netzleistung', 'Grid power')],
      ['battery', battRate, L('Batterieleistung', 'Battery power')],
      ['soc', battSoc, L('Batterie-Ladestand', 'Battery level')],
      ['battery_capacity', battCap, L('Batteriekapazität', 'Battery capacity')],
      ['pv_strings', pvStrings.length ? (initialSection==='money'?pvStrings.map(s=>s.entity):pvStrings) : null, L('PV-Strings', 'PV strings')],
      PROFILE === 'extra' ? ['pv_total_entities', solar.length ? solar.slice() : null, L('PV-Gesamterzeugung', 'PV total')] : null,
      ['year.pv', solar.length ? solar.slice() : null, L('Jahr · PV', 'Year · PV')],
      ['year.buy', gf.stat_energy_from, L('Jahr · Netzbezug', 'Year · grid import')],
      ['year.sell', gt.stat_energy_to, L('Jahr · Einspeisung', 'Year · grid export')],
      ['year.charge', battCharge, L('Jahr · Batterieladung', 'Year · battery charge')],
      ['year.discharge', battDischarge, L('Jahr · Batterieentladung', 'Year · battery discharge')]
    ].filter(Boolean);

    const c = clone(this._config);
    const done = [];
    const removed = [];
    let kept = 0, skipped = 0;
    const map = SECTION_FIELDS[this._section()] || {};
    const keyGroup = {};
    GROUPS.forEach(g => {
      if (g.list) keyGroup[g.list] = g.id;
      (g.fields || []).forEach(f => { if (keyGroup[f.k] === undefined) keyGroup[f.k] = g.id; });
    });
    const allow = path => {
      const parts = path.split('.');
      const key = parts.length > 1 ? parts[1] : path;
      const group = parts.length > 1 ? parts[0] : (keyGroup[path] || path);
      const spec = map[group];
      if (!spec) return false;
      const keys = Array.isArray(spec) ? spec : spec.keys;
      return keys[0] === '*' || keys.indexOf(key) >= 0;
    };
    const marker = (c._energy_import && typeof c._energy_import === 'object') ? c._energy_import : {};
    const nextMark = {...marker};
    const getDeep = (o, path) => path.split('.').reduce((a, k) => (a && typeof a === 'object' && a[k] !== undefined) ? a[k] : undefined, o);
    const putDeep = (o, path, v) => { const p = path.split('.'); let t = o; for (let i = 0; i < p.length - 1; i++) { if (!t[p[i]] || typeof t[p[i]] !== 'object') t[p[i]] = {}; t = t[p[i]]; } t[p[p.length - 1]] = v; };
    const dropDeep = (o, path) => { const p = path.split('.'); let t = o; for (let i = 0; i < p.length - 1; i++) { t = t[p[i]]; if (!t) return; } delete t[p[p.length - 1]]; };
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

    wanted.forEach(([path, val, label]) => {
      if (!allow(path)) { skipped++; return; }
      if ((path==='grid'&&(c.grid_import||c.grid_export))||(path==='battery'&&(c.battery_in||c.battery_out))||(path==='battery_capacity'&&c.battery_capacity_entity)){kept++;return;}
      const cur = getDeep(c, path);
      const prev = marker[path];
      if (!isEmpty(val)) {
        if (isEmpty(cur) || (Array.isArray(cur) && !cur.length)) { putDeep(c, path, val); done.push({ label, val }); nextMark[path] = val; }
        else kept++;
      }
    });

    // devices: prefer the power sensor from the Energy dashboard, fall back to the device registry
    if (allow('devices')) {
      const reg = this._hass.entities || {};
      const pwByDev = {};
      Object.keys(reg).forEach(id => {
        const e = reg[id]; if (!e || !e.device_id) return;
        const st = this._hass.states[id]; if (!st) return;
        const u = st.attributes.unit_of_measurement, dc = st.attributes.device_class;
        if (dc === 'power' || u === 'W' || u === 'kW') (pwByDev[e.device_id] = pwByDev[e.device_id] || []).push(id);
      });
      const seen = {}, offered = [];
      (prefs.device_consumption || []).forEach(d => {
        const stat = d.stat_consumption; if (!stat) return;
        let pick = d.stat_rate || null;
        if (!pick) {
          const e = reg[stat], dev = e && e.device_id; if (!dev) return;
          const cands = (pwByDev[dev] || []).filter(id => id !== stat); if (!cands.length) return;
          const preferred=cands.filter(id=>/power$|_power_|leistung/i.test(id));pick=preferred.length===1?preferred[0]:cands.length===1?cands[0]:null;if(!pick)return;
        }
        if (pick === stat || seen[pick]) return;
        seen[pick] = 1;
        let nm = (d.name || '').trim();
        if (!nm) { const st = this._hass.states[stat]; nm = st && st.attributes.friendly_name ? String(st.attributes.friendly_name).replace(/\s*(energie|energy|verbrauch|consumption)\s*$/i, '').trim() : stat; }
        offered.push({ name: nm || stat, entity: pick });
      });
      if (offered.length) {
        const offeredIds=offered.map(d=>d.entity);const list=Array.isArray(c.devices)?c.devices.slice():[];
        offered.forEach(d=>{if(!list.some(x=>(typeof x==='string'?x:x?.entity)===d.entity)){list.push(d);done.push({label:L('Gerät','Device'),val:d.name+' → '+d.entity});}});
        c.devices=list;nextMark.devices=[...new Set([...(Array.isArray(marker.devices)?marker.devices:[]),...offeredIds])];
      }
    }

    if (Object.keys(nextMark).length) c._energy_import = nextMark; else delete c._energy_import;
    if (c.year && typeof c.year === 'object' && !Object.keys(c.year).length) delete c.year;

    const notes = [];
    const hasPvNow = !!c.pv || (Array.isArray(c.pv_strings) && c.pv_strings.length > 0);
    const hasGridNow = !!(c.grid || c.grid_import || c.grid_export);
    const miss = [];
    if (allow('pv') && !hasPvNow) miss.push(L('PV-Erzeugung', 'PV generation'));
    if (allow('load') && !c.load && !(hasPvNow && hasGridNow)) miss.push(L('Hausverbrauch', 'House consumption'));
    if (allow('grid') && !hasGridNow) miss.push(L('Netz', 'Grid'));
    if (allow('battery') && !(c.battery || c.battery_in || c.battery_out)) miss.push(L('Batterie', 'Battery'));
    if (miss.length) notes.push(L('Nicht im Energie-Dashboard gefunden – bitte selbst wählen: ', 'Not found in the Energy dashboard – please pick manually: ') + miss.join(', '));
    if (allow('pv') && !c.pv && Array.isArray(c.pv_strings) && c.pv_strings.length) notes.push(L('PV wird aus den Strings summiert – ein eigener Gesamtsensor ist nicht nötig.', 'PV is summed from the strings – no separate total sensor needed.'));
    if (removed.length) notes.push(L('Entfernt (im Energie-Dashboard nicht mehr vorhanden): ', 'Removed (no longer in the Energy dashboard): ') + removed.join(', '));
    if (gfAll.length > 1) notes.push(L('Mehrere Netzbezugs-Zähler gefunden – der erste wurde übernommen.', 'Several grid import meters found – the first one was imported.'));
    if (gtAll.length > 1) notes.push(L('Mehrere Einspeise-Zähler gefunden – der erste wurde übernommen.', 'Several grid export meters found – the first one was imported.'));
    if (batts.length > 1) notes.push(L('Mehrere Batterien gefunden – die erste wurde übernommen.', 'Several batteries found – the first one was imported.'));

    if (!done.length && !removed.length) {
      this._imp = (skipped
        ? L('Diese Karte nutzt keine der Werte aus dem Energie-Dashboard.', 'This card does not use any of the Energy dashboard values.')
        : (kept
          ? L('Alle passenden Werte sind bereits gesetzt – nichts überschrieben.', 'All matching values are already set – nothing overwritten.')
          : L('Im Energie-Dashboard sind keine passenden Quellen hinterlegt.', 'No matching sources found in the Energy dashboard.')))
        + (notes.length ? '<div class="impnote">' + notes.map(esc).join('<br>') + '</div>' : '');
      this._impOk = false;
      this._build();
      return;
    }

    this._config = c;
    this._impOk = true;
    const html = '<b>' + done.length + (done.length === 1
      ? L(' Wert übernommen', ' value imported')
      : L(' Werte übernommen', ' values imported')) + '</b>'
      + (kept ? L(', ' + kept + ' vorhandene unverändert', ', ' + kept + ' existing left unchanged') : '')
      + (removed.length ? L(', ' + removed.length + ' veraltete entfernt', ', ' + removed.length + ' stale removed') : '')
      + L('. Jedes Feld bleibt frei änderbar.', '. Every field stays freely editable.')
      + (skipped ? L(' ' + skipped + (skipped === 1 ? ' Wert passt' : ' Werte passen') + ' nicht zu dieser Karte.', ' ' + skipped + (skipped === 1 ? ' value does' : ' values do') + ' not belong to this card.') : '')
      + '<div class="implist">' + done.map(d =>
        '<div><span>' + esc(d.label) + '</span><code>' + esc(Array.isArray(d.val) ? d.val.map(v => (v && typeof v === 'object') ? (v.entity || v.name || '') : v).join(', ') : d.val) + '</code></div>'
      ).join('') + '</div>'
      + (notes.length ? '<div class="impnote">' + notes.map(esc).join('<br>') + '</div>' : '');
    this._imp = html;
    this._emit();
    this._build();
  }

  _section(){return PROFILE==='core'?'ring':(this._config.section||TYPE_SECTION[this._config.type]||DEFAULTS.section);}
  _editorGroups(){const sec=this._section();let groups=groupsFor(sec).filter(g=>g.id!=='general');if(sec==='money')groups=groups.map(g=>g.id==='strings'?{...g,fields:g.fields.filter(f=>f.k==='entity')}:g);if(sec==='tech'){const g=groups.find(g=>g.id==='tech');if(g){groups=groups.filter(x=>x!==g);const split=(id,keys)=>({...g,id,fields:g.fields.filter(f=>keys.includes(f.k))});groups.push(split('plant',['commissioned','cost','pv_capacity_entity','battery_capacity_entity','inverter_power_entity','strings']),split('meters',['pv_total_entities']),split('hardware',['inverter_model_entity','inverter_serial_entity','battery_type_entity','feed_limit_entity','pms_version_entity','pms_build_entity','pcs_version_entity','bms_version_entity']));}}
    const general=groupsFor(sec).find(g=>g.id==='general');const order=EDITOR_ORDER[sec]||[];groups.sort((a,b)=>(order.indexOf(a.id)<0?99:order.indexOf(a.id))-(order.indexOf(b.id)<0?99:order.indexOf(b.id)));if(general)groups.push({...general,id:'appearance',fields:general.fields.filter(f=>f.k!=='title'&&f.k!=='section')},{...general,id:'advanced',fields:general.fields.filter(f=>f.k==='section')});return groups;
  }
  _groupCount(g){if(g.list)return this._arr(g,g.list).filter(x=>typeof x==='string'?x:!!x?.entity).length;const o=this._src(g.obj);return g.fields.filter(f=>f.list?this._arr(g,f.k).some(x=>!isEmpty(x)):!isEmpty(o[f.k])).length;}
  _updateCounts(){if(!this._panels)return;for(const [g,span] of this._panels){const n=this._groupCount(g);span.textContent=n?this._l(n+' gesetzt',n+' set'):this._l('Optional','Optional');span.classList.toggle('set',!!n);if(!n&&g.primary)span.textContent=this._l('Einrichten','Set up');}}
  _panel(id,open,meta){meta=meta||EDITOR_PANELS[id]||['mdi:tune',id,id,'',''];const d=document.createElement('details');d.className='grp';d.dataset.group=id;d.open=this._open[id]??open;d.addEventListener('toggle',()=>{if(d.isConnected)this._open[id]=d.open;});const sum=document.createElement('summary');const icon=document.createElement('ha-icon');icon.setAttribute('icon',meta[0]);icon.setAttribute('aria-hidden','true');const title=document.createElement('span');title.textContent=this._l(meta[1],meta[2]);const count=document.createElement('span');count.className='count';sum.append(icon,title,count);d.append(sum);const body=document.createElement('div');body.className='body';if(meta[3]){const hint=document.createElement('p');hint.className='ghint';hint.textContent=this._l(meta[3],meta[4]);body.append(hint);}d.append(body);return {d,body,count};}
  _build(){
    this._built=true;this._native=!!customElements.get('ha-form');this.__lang=resolveLang(this._config,this._hass);LANG=this.__lang;const sec=this._section(),meta=EDITOR_META[sec]||EDITOR_META.details;
    this.shadowRoot.innerHTML='<style>'+EDITOR_CSS+'</style><div class="wrap"><div class="hero"><div class="eyebrow">POWERLOOP EXTRA</div><div class="headline"><h2>'+esc(this._l(meta[0],meta[1]))+'</h2></div><p class="hint">'+esc(this._l(meta[2],meta[3]))+'</p></div><div class="identity"></div></div>';
    const wrap=this.shadowRoot.querySelector('.wrap'),identity=this.shadowRoot.querySelector('.identity');const title={k:'title',label:'Titel',sel:{text:{}}};this._fields({id:'identity',fields:[title]},identity);this._panels=[];
    // Quick setup is opt-in. No write on opening or merely switching editor UI.
    const q=this._panel('quick',false);q.count.textContent=this._l('Optional','Optional');const btn=document.createElement('button');btn.type='button';btn.className='impbtn';btn.id='pl-imp';btn.textContent=this._l('Aus Energie-Dashboard übernehmen','Import from Energy dashboard');btn.disabled=!this._hass||!!this._importing;btn.addEventListener('click',()=>this._importEnergy());const msg=document.createElement('div');msg.className='impmsg'+(this._impOk?' ok':'');msg.id='pl-impmsg';msg.setAttribute('role','status');if(this._imp)msg.innerHTML=this._imp;q.body.append(btn,msg);wrap.append(q.d);
    const primary={details:'live',money:'price',year:'year',tech:'plant',cons:'devices',ring:'live'}[sec];
    for(const g of this._editorGroups()){if(!g.fields?.length)continue;g.primary=g.id===primary;const metaOverride=sec==='money'&&g.id==='battery'?['mdi:battery-outline','Batterie-Tageszähler','Battery daily meter','Optionale ältere Zähler für Laden und Entladen heute. Neue Tagesfelder haben Vorrang.','Optional legacy charge/discharge daily meters. New daily fields take precedence.']:null;const p=this._panel(g.id,g.primary,metaOverride);this._panels.push([g,p.count]);this._fields(g,p.body);if(g.id==='advanced'){const reset=document.createElement('button');reset.type='button';reset.className='reset strong';reset.textContent=this._l('Quellen dieser Karte leeren','Clear this card’s sources');reset.addEventListener('click',()=>{if(reset.dataset.armed!=='yes'){reset.dataset.armed='yes';reset.textContent=this._l('Leeren bestätigen','Confirm clear');return;}const c=clone(this._config);for(const section of this._editorGroups().filter(x=>!['appearance','advanced'].includes(x.id))){const target=section.obj?{...this._src(section.obj)}:c;if(section.list)delete target[section.list];else section.fields.forEach(f=>delete target[f.k]);if(section.obj){if(Object.keys(target).length)c[section.obj]=target;else delete c[section.obj];}}this._config=c;this._imp='';this._emit();this._build();});p.body.append(reset);}wrap.append(p.d);}
    this._updateCounts();
  }

}

if (!customElements.get('powerloop-extra-card-editor')) customElements.define('powerloop-extra-card-editor', PowerLoopCardEditor);

const defineCard = (tag, sec) => {
if (customElements.get(tag)) return;
customElements.define(tag, class extends PowerLoopCard {
constructor() { super(); this._sec = sec; this._defaultSection=sec; }
static getStubConfig(hass) {
const c = PowerLoopCard.getStubConfig(hass);
c.type = 'custom:' + tag;
c.section = sec;
c._auto = true;
return c;
}
});
};
defineCard('powerloop-details-card', 'details');
defineCard('powerloop-money-card', 'money');
defineCard('powerloop-year-card', 'year');
defineCard('powerloop-tech-card', 'tech');
defineCard('powerloop-consumer-card', 'cons');
window.customCards = window.customCards || [];
const DOC_URL = 'https://github.com/aLimp86/powerloop-extra';
[['powerloop-details-card', 'PowerLoop Details', 'Verlaufsgrafen für PV, Netz und Batterie', false],
 ['powerloop-money-card', 'PowerLoop Kosten', 'Kosten- und Einspeisebilanz', false],
 ['powerloop-year-card', 'PowerLoop Jahresvergleich', 'Monats- und Jahresvergleich aus Langzeitstatistiken', false],
 ['powerloop-tech-card', 'PowerLoop Anlage', 'Technische Daten der Anlage', false],
 ['powerloop-consumer-card', 'PowerLoop Verbraucher', 'Geräteliste mit eigenem Verbrauchsgrafen', false]].forEach(c => {
if (!window.customCards.some(x => x.type === c[0])) window.customCards.push({ type: c[0], name: c[1], description: c[2], preview: c[3], documentationURL: DOC_URL });
});
console.info('%c POWERLOOP EXTRA %c v' + VERSION + ' ', 'background:#ffa726;color:#1a1a1a;font-weight:700;border-radius:4px 0 0 4px', 'background:#23242b;color:#e8e8ea;border-radius:0 4px 4px 0');
})();

/*! PowerLoop Charge Card v0.1.0 | Read-only Home Assistant EV dashboard | MIT */
(() => {
'use strict';
const VERSION='0.1.0';
const ART={"compact":"data:image/webp;base64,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","sedan":"data:image/webp;base64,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","sport":"data:image/webp;base64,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","suv":"data:image/webp;base64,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"};
const FIELD_GROUPS=[
 ['charging','Laden & Wallbox','Charging & wallbox',[
  ['power','Ladeleistung Wallbox (W/kW)','Wallbox charging power (W/kW)'],
  ['status','Wallbox-/Ladestatus','Wallbox/charging status'],
  ['charging','Lädt (Binärsensor)','Charging (binary sensor)'],
  ['plug','Fahrzeug verbunden','Vehicle connected'],
  ['vehicle_power','Ladeleistung Fahrzeug (optional)','Vehicle charging power (optional)'],
  ['vehicle_status','Ladestatus Fahrzeug (optional)','Vehicle charging state (optional)'],
  ['mode','Lademodus','Charging mode'],
  ['max_power','Max. Ladeleistung','Max. charging power']]],
 ['vehicle','Fahrzeug','Vehicle',[
  ['soc','Akkustand (%)','Battery state of charge (%)'],
  ['target_soc','Ladeziel (%)','Charge target (%)'],
  ['range','Elektrische Reichweite','Electric range'],
  ['remaining','Restladezeit (Dauer oder Zeitstempel)','Time remaining (duration or timestamp)'],
  ['finish_at','Ladeende (Zeitstempel)','Charging ends (timestamp)']]],
 ['session','Ladevorgang','Charging session',[
  ['session_energy','Geladene Energie dieser Session','Energy charged this session'],
  ['duration','Ladedauer dieser Session','Charging duration this session'],
  ['session_cost','Kosten dieser Session','Cost this session'],
  ['session_solar_share','Solaranteil dieser Session (%)','Solar share of this session (%)']]],
 ['sources','Stromquelle fürs Auto (optional)','Energy sources for the car (optional)',[
  ['pv_power','PV-Leistung fürs Auto','PV power to car'],
  ['grid_power','Netzleistung fürs Auto','Grid power to car'],
  ['battery_power','Hausakku-Leistung fürs Auto','Home battery power to car']]],
 ['technical','Wallbox · Messwerte (optional)','Wallbox · measurements (optional)',[
  ['current','Gemessener Ladestrom (A)','Measured charging current (A)'],
  ['voltage','Gemessene Spannung (V)','Measured voltage (V)'],
  ['phases','Aktive Phasen','Active phases'],
  ['max_current','Stromlimit (A)','Current limit (A)'],
  ['current_l1','L1 Strom','L1 current'],['current_l2','L2 Strom','L2 current'],['current_l3','L3 Strom','L3 current'],
  ['voltage_l1','L1 Spannung','L1 voltage'],['voltage_l2','L2 Spannung','L2 voltage'],['voltage_l3','L3 Spannung','L3 voltage'],
  ['wallbox_temp','Wallbox-Temperatur','Wallbox temperature'],['battery_temp','Akku-Temperatur Fahrzeug','Vehicle battery temperature']]],
];
const FIELDS=FIELD_GROUPS.flatMap(g=>g[3].map(f=>f[0]));
const DEFAULTS={vehicle_style:'compact'};
const STYLES=[['compact','Kleinwagen','Compact'],['suv','SUV','SUV'],['sedan','Limousine','Sedan'],['sport','Sportwagen','Sports car']];
const ESC=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const finite=n=>typeof n==='number'&&Number.isFinite(n);
const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
const id=s=>typeof s==='string'&&/^[a-z_]+\.[a-z0-9_]+$/.test(s)?s:'';

function deviceSuggestions(hass, deviceId, kind){
 const entries=Object.entries(hass?.entities||{}).filter(([,e])=>e?.device_id===deviceId);
 const candidates={};
 const reject=/\b(maximum|minimum|max|min|limit|target|ziel|soll|reserve|total|lifetime|gesamt|today|heute|yesterday|gestern|home|house|haus|solar|pv|grid|netz|battery|batterie|akku|l1|l2|l3|phase)\b/i;
 function priority(k,n,dc,u,domain){
  const has=(p)=>p.test(n);
  const powerUnit=Object.hasOwn(UNITS.power,u);
  const energyUnit=Object.hasOwn(UNITS.energy,u);
  const power=dc==='power'||powerUnit;
  const en=dc==='energy'||energyUnit;
  const charge=has(/\b(charge|charging|charger|ladeleistung|laden|lade|ladevorgang|elektrofahrzeug|evcharger|wallbox)\b/i);
  const limit=has(/\b(max|maximum|limit|target|ziel|soll|begrenzung|grenze)\b/i);
  const polarity=has(/\b(pv|solar|grid|netz|home|house|haus|battery|batterie|akku|l1|l2|l3)\b/i);
  const currentUnit=Object.hasOwn(UNITS.current,u), voltageUnit=Object.hasOwn(UNITS.voltage,u);
  if(kind==='wallbox'){
   if(k==='power'&&power&&!limit&&!polarity&&(charge||has(/^power$|^leistung$|\btotal power\b/i)))return charge?100:75;
   if(k==='status'&&domain==='sensor'&&has(/\b(status|state|car status|ladestatus|zustand)\b/i)&&!has(/\b(code|error|fehler|network|netzwerk|firmware|online)\b/i))return charge?100:70;
   if(k==='charging'&&(domain==='binary_sensor'||domain==='sensor')&&has(/\b(charging|ladevorgang aktiv|ev activate|charging active)\b/i)&&(!power&&!en)&&!has(/\b(status|state|allowed|enabled|erlaubt|enable|limit|plug|cable)\b/i))return 90;
   if(k==='plug'&&(domain==='binary_sensor'||domain==='sensor')&&has(/\b(plug|cable|connected|stecker|kabel|verbunden)\b/i)&&!has(/\b(lock|locked|limit|verriegelt|wifi|network|online|connection)\b/i))return 100;
   if(k==='session_energy'&&en&&has(/\b(session|since car connected|current charge|added energy|energy added|geladene energie|ladevorgang)\b/i)&&!has(/\b(lifetime|gesamt|today|heute)\b/i))return 100;
   if(k==='duration'&&has(/\b(session duration|charge duration|charging duration|ladedauer)\b/i))return 100;
   if(k==='session_cost'&&has(/\b(session cost|charging cost|kosten ladevorgang)\b/i))return 100;
   if(k==='current'&&(dc==='current'||currentUnit)&&!reject.test(n)&&has(/\b(current|strom|ladestrom)\b/i))return 90;
   if(k==='voltage'&&(dc==='voltage'||voltageUnit)&&!reject.test(n)&&has(/\b(voltage|spannung)\b/i))return 90;
   if(k==='max_current'&&(dc==='current'||currentUnit)&&limit&&!has(/\b(l1|l2|l3)\b/i))return 90;
   if(k==='max_power'&&power&&limit&&charge&&!polarity)return 90;
   if(k==='phases'&&has(/\b(active phases|charging phases|aktive phasen|phasenanzahl)\b/i))return 90;
   if(k==='mode'&&has(/\b(charging mode|charge mode|lademodus)\b/i))return 90;
   if(k==='wallbox_temp'&&dc==='temperature'&&has(/\b(temperature|temperatur|temp)\b/i)&&!polarity)return 80;
   for(let p=1;p<=3;p++){
    if(k==='current_l'+p&&(dc==='current'||currentUnit)&&!limit&&has(new RegExp('\\b(l'+p+'|phase '+p+')\\b','i')))return 100;
    if(k==='voltage_l'+p&&(dc==='voltage'||voltageUnit)&&!limit&&has(new RegExp('\\b(l'+p+'|phase '+p+')\\b','i')))return 100;
   }
  }else if(kind==='vehicle'){
   if(k==='soc'&&(dc==='battery'||u==='%')&&!limit&&has(/\b(soc|state of charge|battery level|battery charge|akkustand|ladestand|ladezustand)\b/i)&&!has(/\b(12v|12 v|aux|low voltage|niedervolt)\b/i))return 100;
   if(k==='target_soc'&&u==='%'&&limit&&has(/\b(charge|charging|battery|soc|akku|lade|ladeziel)\b/i))return 100;
   if(k==='range'&&(dc==='distance'||Object.hasOwn(UNITS.distance,u))&&has(/\b(electric range|battery range|electric distance|elektrische reichweite|reichweite|range)\b/i)&&!has(/\b(fuel|combustion|total|gesamt|benzin|diesel)\b/i))return 90;
   if(k==='remaining'&&has(/\b(time remaining|remaining time|time to full charge|charge time remaining|remaining charging time|restladezeit|restzeit|ladezeit verbleibend)\b/i))return 100;
   if(k==='finish_at'&&has(/\b(charging ends|charge end time|charging end time|ladeende|charge complete at)\b/i))return 100;
   if(k==='vehicle_power'&&power&&charge&&!limit&&!polarity)return 100;
   if(k==='vehicle_status'&&charge&&has(/\b(status|state|zustand|ladestatus)\b/i)&&domain==='sensor'&&!has(/\b(code|error|fehler)\b/i))return 90;
   if(k==='battery_temp'&&dc==='temperature'&&has(/\b(battery|akku|batterie)\b/i)&&!has(/\b(12v|12 v|aux|low voltage)\b/i))return 100;
  }
  return 0;
 }
 for(const [entityId,entry] of entries){
  if(entry.disabled_by||entry.hidden_by)continue;
  const st=hass.states?.[entityId];if(!st)continue;
  const domain=entityId.split('.')[0];
  const n=[entityId.split('.')[1],entry.original_name,entry.name,st.attributes?.friendly_name].filter(Boolean).join(' ').toLowerCase().replace(/[_-]+/g,' ').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const dc=st.attributes?.device_class||'',u=st.attributes?.unit_of_measurement||'';
  for(const k of FIELDS){const score=priority(k,n,dc,u,domain);if(score>0)(candidates[k]||=[]).push({entityId,score});}
 }
 const result={};for(const [k,list] of Object.entries(candidates)){list.sort((a,b)=>b.score-a.score);if(list.length===1||list[0].score>list[1].score)result[k]=list[0].entityId;}
 // If the identical sensor matched multiple roles, prefer the most specific role.
 for(const k of ['power','status','current','voltage','soc'])if(result[k])for(const p of ['vehicle_power','charging','current_l1','current_l2','current_l3','voltage_l1','voltage_l2','voltage_l3','target_soc'])if(result[p]===result[k])delete result[p];
 return result;
}
function normalized(config={}){
 const ent=config.entities||config.ent||{};
 const entities={};
 for(const k of FIELDS)entities[k]=id(ent[k]);
 // Migration for beta/legacy config; do not infer new source sensors from whole-home data.
 if(!entities.session_energy)entities.session_energy=id(ent.energy);
 if(!entities.session_cost)entities.session_cost=id(ent.cost);
 if(!entities.session_solar_share)entities.session_solar_share=id(ent.solar_share);
 const body=config.vehicle_style||config.body||config.vehicle?.body;
 return {...config,vehicle_style:STYLES.some(s=>s[0]===body)?body:DEFAULTS.vehicle_style,
  title:String(config.title||''),vehicle_name:String(config.vehicle_name||config.vehicle?.name||''),
  wallbox_name:String(config.wallbox_name||config.wallbox?.name||''),entities};
}
function read(h,c,key){
 const eid=c.entities[key]; const s=eid&&h?.states?.[eid];
 if(!s||s.state==null)return null;
 const state=String(s.state).trim();if(!state||/^(unknown|unavailable|none|null|nan)$/i.test(state))return null;
 return {state,unit:String(c.units?.[key]??s.attributes?.unit_of_measurement??'').trim(),attrs:s.attributes||{},id:eid};
}
const UNITS={
 power:{W:.001,kW:1,KW:1,MW:1000,mW:1e-6},
 energy:{Wh:.001,kWh:1,KWh:1,MWh:1000,mWh:1e-6,J:1/3600000,kJ:1/3600,MJ:1/3.6},
 distance:{km:1,m:.001,mi:1.609344},
 current:{A:1,mA:.001,kA:1000},
 voltage:{V:1,mV:.001,kV:1000},
 duration:{s:1,sec:1,seconds:1,min:60,m:60,minutes:60,h:3600,hr:3600,hours:3600,d:86400,ms:.001},
 percent:{'%':1,'':1}
};
function num(e,kind){
 if(!e)return null;
 if(kind==='duration'&&/^\d+:\d{2}:\d{2}$/.test(e.state)){const [h,m,s]=e.state.split(':').map(Number);return m<60&&s<60?h*3600+m*60+s:null;}
 const raw=e.state.replace(',','.');
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw))return null;
 const n=Number(raw);if(!Number.isFinite(n))return null;
 if(kind==='temperature') {
  if(e.unit==='°C'||e.unit==='C')return n;
  if(e.unit==='°F'||e.unit==='F')return(n-32)*5/9;
  return null;
 }
 if(kind==='phases')return Number.isInteger(n)&&n>=1&&n<=3?n:null;
 if(kind==='cost')return n;
 const map=UNITS[kind];if(!map||!Object.hasOwn(map,e.unit))return null;
 const result=n*map[e.unit];return finite(result)?result:null;
}
function timestamp(e){
 if(!e)return null;
 if(!/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(e.state))return null;
 // Reject ambiguous naive timestamps. HA timestamp device_class uses ISO with offset.
 if(!/(Z|[+-]\d{2}:?\d{2})$/i.test(e.state))return null;
 const result=Date.parse(e.state);return finite(result)?result:null;
}
function key(e){return e?e.state.toLowerCase().replace(/^charge_state_/,'').replace(/[^a-z0-9äöüß]/g,''):''}
const STATUS={
 charging:['charging','chargingreduced','chargingac','chargingdc','fastcharging','dccharging','instantcharging','lädt','laden','c'],
 finished:['chargingfinished','chargefinished','chargingcomplete','chargingcompleted','chargecomplete','complete','completed','finished','targetreached','fullycharged','ladezielerreicht','geladen'],
 disconnected:['notconnected','vehiclenotconnected','disconnected','unplugged','notplugged','novehicle','nocar','notpluggedin','carunplugged','a','getrennt','nichtverbunden'],
 waiting:['connected','vehicleconnected','plugged','pluggedin','readytocharge','readyforcharging','notreadyforcharging','waitingforcar','waitingforvehicle','waitingforpower','waitingforapproval','pendingapproval','paused','chargingpaused','scheduled','scheduledcharging','scheduledstart','chargingstopped','notcharging','ready','standby','b','wartet','verbunden','pausiert'],
 idle:['idle','off','stopped','notactive','inaktiv','bereit'],
 error:['error','fault','failed','faulted','chargererror','störung','fehler'],
 preparing:['booting','negotiatingconnection','preparing','initializing','starting','connecting']
};
function classify(e,profile){
 const k=key(e);if(!k)return null;
 if(profile==='goe_v1'&&/^[1-4]$/.test(k))return {'1':'disconnected','2':'charging','3':'waiting','4':'finished'}[k];
 for(const [type,values] of Object.entries(STATUS))if(values.includes(k))return type;
 return null;
}
function binary(e,category){
 const k=key(e);
 if(['on','true','1','yes'].includes(k))return true;
 if(['off','false','0','no'].includes(k))return false;
 const s=classify(e);
 if(category==='plug'){
  if(s==='disconnected')return false;
  if(['charging','finished'].includes(s)||['connected','vehicleconnected','plugged','pluggedin','b','verbunden'].includes(k))return true;
  return null;
 }
 if(s==='charging')return true;
 if(['finished','disconnected','waiting','idle','error'].includes(s))return false;
 return null;
}
function nonnegative(v){return finite(v)&&v>=0?v:null}
function pct(v){return finite(v)&&v>=0&&v<=100?v:null}
function evaluate(config,hass,now=Date.now()){
 const c=normalized(config),r=Object.fromEntries(FIELDS.map(k=>[k,read(hass,c,k)]));
 const n=(k,kind)=>num(r[k],kind);
 const wallboxPower=nonnegative(n('power','power')),vehiclePower=nonnegative(n('vehicle_power','power'));
 const power=wallboxPower??vehiclePower;
 const powerKind=wallboxPower!==null?'wallbox':vehiclePower!==null?'vehicle':null;
 const status=classify(r.status,c.status_profile)||classify(r.vehicle_status);
 const charging=binary(r.charging,'charging'),explicitPlug=binary(r.plug,'plug');
 let inferredPlug=explicitPlug;
 if(inferredPlug===null){
  if(status==='disconnected')inferredPlug=false;
  else if(['charging','finished'].includes(status))inferredPlug=true;
  else if(r.status&&['vehicleconnected','connected','plugged','pluggedin','b'].includes(key(r.status)))inferredPlug=true;
 }
 let state='unknown';
 const powered=power!==null&&power>.08;
 const contradiction=powered&&(status==='disconnected'||explicitPlug===false);
 if(contradiction)state='conflict';
 else if(status==='error')state='error';
 else if(powered||charging===true||status==='charging'){state='charging';if(explicitPlug===null)inferredPlug=true;}
 else if(status==='finished')state='finished';
 else if(inferredPlug===false||status==='disconnected')state='disconnected';
 else if(status==='preparing')state='preparing';
 else if(inferredPlug===true||status==='waiting')state='waiting';
 else if(status==='idle'||charging===false||power!==null)state='idle';
 const soc=pct(n('soc','percent')),target=pct(n('target_soc','percent'));
 const end=timestamp(r.finish_at)??timestamp(r.remaining);
 let remain=end!==null?Math.max(0,(end-now)/1000):nonnegative(n('remaining','duration'));
 const finish=state==='charging'&&remain!==null?(end??now+remain*1000):null;
 if(state!=='charging'&&state!=='waiting'&&state!=='preparing')remain=null;
 const sessionCost=n('session_cost','cost');
 const currency=String(r.session_cost?.unit||c.currency||'').trim();
 const costUnit=/^[A-Z]{3}$/.test(currency)||currency==='€'||currency==='$'||currency==='£'||currency==='CHF'?currency:null;
 const allSources=['pv_power','grid_power','battery_power'].map(k=>({key:k,value:nonnegative(n(k,'power')),configured:!!c.entities[k]}));
 const present=allSources.filter(x=>x.value!==null);
 const srcValid=wallboxPower!==null; // EV battery-side power may differ from wallbox input (charging losses).
 const sum=present.reduce((a,x)=>a+x.value,0);
 const tolerance=wallboxPower===null?.1:Math.max(.1,wallboxPower*.03);
 const over=srcValid&&sum>wallboxPower+tolerance;
 const validSplit=srcValid&&present.length>0&&wallboxPower>0&&!over;
 const rest=validSplit?Math.max(0,wallboxPower-sum):null;
 const split=validSplit?present.map(x=>({...x,share:100*x.value/Math.max(sum,wallboxPower)})):null;
 // Unmeasured sources stay unmeasured, residual is not mislabeled as grid.
 if(split&&rest>0.001)split.push({key:'unknown',value:rest,share:100*rest/wallboxPower});
 const phases=nonnegative(n('phases','phases'));
 const technical={current:nonnegative(n('current','current')),voltage:nonnegative(n('voltage','voltage')),phases,
 max_current:nonnegative(n('max_current','current')),wallbox_temp:n('wallbox_temp','temperature'),battery_temp:n('battery_temp','temperature'),
 phase:Array.from({length:3},(_,i)=>({label:'L'+(i+1),current:nonnegative(n('current_l'+(i+1),'current')),voltage:nonnegative(n('voltage_l'+(i+1),'voltage')),currentConfigured:!!c.entities['current_l'+(i+1)],voltageConfigured:!!c.entities['voltage_l'+(i+1)],configured:!!(c.entities['current_l'+(i+1)]||c.entities['voltage_l'+(i+1)])}))};
 const session={energy:nonnegative(n('session_energy','energy')),duration:nonnegative(n('duration','duration')),cost:costUnit?sessionCost:null,costUnit,solar:pct(n('session_solar_share','percent'))};
 const configured=Object.values(c.entities).some(Boolean);
 return {c,state,configured,power,powerKind,wallboxPower,vehiclePower,soc,target,range:nonnegative(n('range','distance')),remain,finish,
  maxPower:nonnegative(n('max_power','power')),plug:inferredPlug,rawStatus:r.status?.state||r.vehicle_status?.state||'',mode:r.mode?.state||'',session,technical,
  allSources,split,sourceWarning:over,anyAvailable:Object.values(r).some(Boolean),
  sourceConfigured:allSources.some(x=>x.configured),raw:r};
}
function formatNumber(x,d,locale){return finite(x)?new Intl.NumberFormat(locale,{minimumFractionDigits:d,maximumFractionDigits:d}).format(x):'–'}
function duration(s){if(!finite(s)||s<0)return '–';const mins=Math.round(s/60),h=Math.floor(mins/60),m=mins%60;return h?h+' h '+String(m).padStart(2,'0')+' min':m+' min'}
function dateLabel(ts,locale,now=Date.now()){
 if(!finite(ts))return '–';
 const d=new Date(ts),n=new Date(now),same=d.toDateString()===n.toDateString();
 const tomorrow=new Date(n);tomorrow.setDate(tomorrow.getDate()+1);
 const clock=new Intl.DateTimeFormat(locale,{hour:'2-digit',minute:'2-digit'}).format(d);
 if(same)return clock;
 if(d.toDateString()===tomorrow.toDateString())return (locale.startsWith('de')?'Morgen ':'Tomorrow ')+clock;
 return new Intl.DateTimeFormat(locale,{weekday:'short',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).format(d);
}
const ICON={
 plug:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v5m8-5v5M6 8h12v3a6 6 0 0 1-12 0V8zm6 9v4"/></svg>',
 sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4.3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>',
 grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 6 22m6-20 6 20M7 8h10M4 13h16M8 18h8m-9-5 5 5 5-5M9 8l3 5 3-5"/></svg>',
 battery:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="7" width="17" height="10" rx="2"/><path d="M22 10v4M7 10v4m4-4v4m4-4v4"/></svg>',
 bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M13 2 5 14h6l-1 8 9-12h-7z"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></svg>',
 car:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 11 2-5h10l2 5m-15 0h16l1 3v4H3v-4zm1 7v2m14-2v2M6 14h2m8 0h2"/></svg>',
 help:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.2 1.8c-1.6 1-1.7 1.4-1.7 2.7m0 3v1"/></svg>'
};
const CSS=`
:host{display:block;color:var(--primary-text-color,#e8e9ed);font-family:var(--primary-font-family,inherit);--pc-text:var(--primary-text-color,#e8e9ed);--pc-muted:var(--secondary-text-color,#a0a5b0);--pc-line:var(--divider-color,rgba(128,128,128,.22));--pc-pv:var(--warning-color,#e6a949);--pc-grid:var(--info-color,#6e99d5);--pc-batt:var(--success-color,#65b9a2);--pc-active:var(--success-color,#65b9a2);--pc-error:var(--error-color,#dc7777);--pc-fill:color-mix(in srgb,var(--pc-muted) 13%,transparent)}
*{box-sizing:border-box}
ha-card{display:block;overflow:hidden;border-radius:var(--ha-card-border-radius,20px);background:var(--ha-card-background,var(--card-background-color,#191a20));border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,var(--pc-line));box-shadow:var(--ha-card-box-shadow,none)}
.shell{container-type:inline-size;container-name:pc;min-width:0;padding:16px 18px 17px}
.head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 0 12px;border-bottom:1px solid var(--pc-line)}
.title{display:flex;align-items:center;gap:9px;min-width:0}
.title>svg{width:20px;height:20px;color:var(--pc-muted);flex:none}
.headtext{display:flex;flex-direction:column;gap:3px;min-width:0}
.eyebrow{font-size:11px;font-weight:550;letter-spacing:.105em;text-transform:uppercase;color:var(--pc-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.name{font-size:15px;font-weight:650;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.status{--s:var(--pc-muted);display:inline-flex;align-items:center;gap:6px;max-width:48%;color:var(--s);font-size:11px;font-weight:650;line-height:1.3;text-align:right}
.status::before{content:'';flex:none;width:7px;height:7px;border-radius:50%;background:var(--s)}
.status.charging,.status.finished{--s:var(--pc-active)}
.status.charging::before{animation:pc-status 2.8s ease-in-out infinite}
@keyframes pc-status{0%,100%{opacity:1}50%{opacity:.55}}
:host([data-paused]) .status.charging::before{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){.status.charging::before{animation:none}}
.status.error,.status.conflict{--s:var(--pc-error)}
.hero{display:grid;grid-template-columns: minmax(0,1.35fr) minmax(0,1fr);align-items:center;gap:16px;padding:18px 0 15px}
.hero-picture{height:clamp(112px,26cqw,181px);display:flex;align-items:center;justify-content:center;min-width:0;position:relative}
.hero-picture img{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 6px 6px rgba(0,0,0,.13))}
.hero-picture:empty{display:none}
.hero-power{text-align:right;min-width:0}
.hero-power .value{font-size:clamp(30px,7cqw,56px);font-weight:620;letter-spacing:-.04em;line-height:1;white-space:nowrap}
.value,.metric-value,.meterlabel b,.phase-row b{font-variant-numeric:tabular-nums}
.unit{font-size:.46em;color:var(--pc-muted);font-weight:500;letter-spacing:0;margin-left:4px;white-space:nowrap}
.caption{margin-top:5px;font-size:12px;color:var(--pc-muted);line-height:1.35}
.powercap{margin-top:9px;color:var(--pc-muted);font-size:11px}
.power-track,.battery-track,.source-track{height:6px;background:var(--pc-fill);border-radius:8px;position:relative}
.power-track{margin-top:7px}
.power-track>i,.battery-track>i,.source-track>i{display:block;height:100%;border-radius:8px;background:var(--pc-active)}
.hero-power .value.unknown{color:var(--pc-muted)}
.section{border-top:1px solid var(--pc-line);padding:14px 0 0;margin-top:12px;min-width:0}
.battery{margin-top:0}
.battery-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.battery-value{font-size:clamp(27px,6cqw,38px);font-weight:650;letter-spacing:-.025em;white-space:nowrap;line-height:1}
.battery-meta{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:baseline;gap:5px 12px;text-align:right;font-size:12px;color:var(--pc-muted)}
.battery-meta b{font-size:clamp(15px,3.8cqw,21px);font-weight:650;color:var(--pc-text)}
.battery-track{height:8px;margin:12px 0 2px}
.battery-track i{transition:width .25s ease}
.targetmarker{position:absolute;height:14px;width:2px;top:-3px;background:var(--pc-text);border-radius:2px;transform:translateX(-1px)}
.targetmarker:after{content:'';position:absolute;inset:0;box-shadow:0 0 1px var(--ha-card-background,#222)}
.battery-scale[hidden],.battery-track[hidden]{display:none}.battery-scale{display:flex;justify-content:space-between;gap:8px;color:var(--pc-muted);font-size:10px;margin-top:4px}
.time{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}
.time-item{display:flex;align-items:center;gap:8px;min-width:0}
.time-item svg{width:17px;height:17px;color:var(--pc-muted);flex:none}
.time-item span{display:block;font-size:11px;color:var(--pc-muted)}
.time-item b{display:block;margin-top:3px;font-size:14px;font-weight:650;line-height:1.25;overflow-wrap:anywhere}
.section-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 11px}
.section-label{color:var(--pc-muted);text-transform:uppercase;letter-spacing:.085em;font-size:11px;font-weight:550;line-height:1.3}
.mini{font-size:11px;color:var(--pc-muted);text-align:right}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(88px,100%),1fr));gap:10px 12px}
.metric{min-width:0}
.metric-label{display:flex;align-items:center;gap:5px;font-size:11px;color:var(--pc-muted);line-height:1.25;min-height:15px}
.metric-label svg{width:14px;height:14px;flex:none;color:var(--metric-color,var(--pc-muted))}
.metric-value{font-size:clamp(18px,4cqw,25px);font-weight:630;line-height:1.15;letter-spacing:-.01em;white-space:nowrap;margin-top:5px}
.metric-value .unit{font-size:.55em;margin-left:3px}.duration-value{font-size:clamp(16px,3.8cqw,20px);letter-spacing:0}
.source-track{display:flex;overflow:hidden;height:7px;margin:13px 0 7px;gap:1px}
.source-track i{flex:none;border-radius:4px;min-width:0}
.source-pv_power{--metric-color:var(--pc-pv)}
.source-grid_power{--metric-color:var(--pc-grid)}
.source-battery_power{--metric-color:var(--pc-batt)}
.source-unknown{--metric-color:var(--pc-muted)}
.source-track i{background:var(--metric-color)}
.note{font-size:11px;color:var(--pc-muted);line-height:1.4;margin-top:7px}
.warning{color:var(--pc-error)}
.sep{border-top:1px solid var(--pc-line)}
.solar-share{display:flex;align-items:center;gap:9px;margin-top:10px;color:var(--pc-muted);font-size:11px}.solar-share>span:first-child{white-space:nowrap}.solar-share b{color:var(--pc-text);font-size:12px;white-space:nowrap}
.solar-track{flex:1;background:var(--pc-fill);height:5px;border-radius:6px;overflow:hidden;min-width:35px}.solar-track i{display:block;height:100%;background:var(--pc-pv);border-radius:6px}
.tech{border-top:1px solid var(--pc-line);margin-top:15px;padding-top:12px}
.tech summary{display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;list-style:none;color:var(--pc-muted);font-weight:550;font-size:11px;letter-spacing:.075em;text-transform:uppercase;min-height:23px}
.tech summary::-webkit-details-marker{display:none}
.tech summary::after{content:'›';font-size:20px;line-height:1;transform:rotate(90deg)}
.tech[open] summary::after{transform:rotate(-90deg)}
.techbody{padding-top:8px;display:grid;gap:10px}
.techrow{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px;color:var(--pc-muted);min-width:0}
.techrow b{font-weight:650;color:var(--pc-text);text-align:right;overflow-wrap:anywhere}
.phase-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.phase-row{display:flex;flex-direction:column;gap:4px;padding-top:6px;border-top:1px solid var(--pc-line);font-size:11px;color:var(--pc-muted)}
.phase-row b{color:var(--pc-text);font-weight:650}
.empty{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:18px 4px 8px;gap:7px;color:var(--pc-muted)}
.empty>svg{width:28px;height:28px;color:var(--pc-muted)}.empty b{font-size:14px;color:var(--pc-text)}.empty span{font-size:12px;line-height:1.45;max-width:250px}
@media(prefers-reduced-motion:reduce){.battery-track i{transition:none}}
@container pc (min-width:650px){.hero{grid-template-columns:1.45fr 1fr}.hero-picture{max-height:200px}.columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.columns>.section{margin-top:12px}.columns>.section:only-child{grid-column:1/-1}.shell{padding:18px 22px}}
@container pc (max-width:360px){.hero{gap:7px;grid-template-columns:1.25fr 1fr;padding:12px 0}.hero-picture{height:100px}.hero-power .value{font-size:29px}.caption{font-size:11px}.name{font-size:14px}.metrics{gap:8px}.metric-value{font-size:18px}.metric-label{font-size:10px}.battery-meta{gap:3px 7px}.time-item{gap:5px}}
@container pc (max-width:270px){.hero{grid-template-columns:1fr}.hero-picture{height:100px}.hero-power{text-align:left}.metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.head{align-items:flex-start}.status{max-width:45%}}

.session-metrics:has(.session-energy):has(.session-cost){grid-template-columns:repeat(3,minmax(0,1fr))}
.session-metrics:has(.session-energy):has(.session-cost):not(:has(.session-duration)){grid-template-columns:repeat(2,minmax(0,1fr))}
.session-metrics .session-cost{text-align:right}
@container pc (max-width:360px){
 .session-metrics:has(.session-energy):has(.session-cost){grid-template-columns:repeat(2,minmax(0,1fr))}
 .session-metrics:has(.session-energy):has(.session-cost) .session-duration{order:3;grid-column:1/-1}
}
:focus-visible{outline:2px solid var(--primary-color,#7297d1);outline-offset:3px}
`;
const LABELS={
 charging:['Lädt','Charging'],finished:['Laden beendet','Charging complete'],disconnected:['Nicht verbunden','Not connected'],waiting:['Wartet','Waiting'],idle:['Lädt nicht','Not charging'],preparing:['Verbindung wird aufgebaut','Connecting'],unknown:['Status unbekannt','Status unknown'],error:['Störung','Fault'],conflict:['Status widersprüchlich','Conflicting status']
};
const SOURCE_LABELS={pv_power:['PV', 'PV'],grid_power:['Netz','Grid'],battery_power:['Hausakku','Home battery'],unknown:['Nicht zugeordnet','Unallocated']};
function markup(d,locale,open=false){
 const l=(de,en)=>locale.startsWith('de')?de:en, f=(x,n=0)=>formatNumber(x,n,locale);
 const val=(num,unit,dec=0)=>ESC(f(num,dec))+(unit?'<small class="unit">'+ESC(unit)+'</small>':'');
 const metric=(title,x,unit,dec=0,icon='',cls='')=>'<div class="metric '+cls+'"><div class="metric-label">'+(ICON[icon]||'')+ESC(title)+'</div><div class="metric-value">'+val(x,unit,dec)+'</div></div>';
 const title=d.c.title||l('Elektromobilität','Electric mobility'), names=[d.c.vehicle_name,d.c.wallbox_name].filter(Boolean).join(' · ');
 const image=ART[d.c.vehicle_style]||ART.compact;
 const status=d.state==='finished'&&d.soc!==null&&d.target!==null&&d.soc>=d.target?l('Ladeziel erreicht','Target reached'):l(...LABELS[d.state]);
 const head='<div class="head"><div class="title">'+ICON.plug+'<div class="headtext"><div class="eyebrow">'+ESC(title)+'</div><div class="name">'+ESC(names||l('Laden','Charging'))+'</div></div></div><div class="status '+d.state+'">'+ESC(status)+'</div></div>';
 const hero='<div class="hero"><div class="hero-picture">'+(image?'<img src="'+image+'" alt="'+ESC(l('Elektroauto Seitenansicht','Electric vehicle side profile'))+'">':'')+'</div><div class="hero-power"><div class="value '+(d.power===null?'unknown':'')+'">'+val(d.power,'kW',1)+'</div><div class="caption">'+(d.powerKind==='vehicle'?l('Ladeleistung Fahrzeug','Vehicle charging power'):l('Ladeleistung Wallbox','Wallbox charging power'))+'</div>'+(d.maxPower!==null&&d.maxPower>0?'<div class="powercap">'+l('Limit','Limit')+' '+ESC(f(d.maxPower,1))+' kW</div><div class="power-track" aria-hidden="true"><i style="width:'+clamp((d.power??0)/d.maxPower*100,0,100)+'%"></i></div>':'')+'</div></div>';
 if(!d.configured)return head+hero+'<div class="empty">'+ICON.help+'<b>'+l('Ladekarte einrichten','Configure charging card')+'</b><span>'+l('Wähle im Karteneditor mindestens einen Ladeleistungs-, Ladezustands- oder Wallbox-Statussensor.','Select at least one charging power, battery or wallbox state sensor in the card editor.')+'</span></div>';
 const batteryConfigured=!!(d.c.entities.soc||d.c.entities.target_soc||d.c.entities.range);const showBattery=!!d.c.entities.soc;
 const timeConfigured=!!(d.c.entities.remaining||d.c.entities.finish_at);
 const battery=batteryConfigured||timeConfigured?'<section class="section battery">'+(batteryConfigured?'<div class="battery-head">'+(showBattery?'<div><div class="section-label">'+l('Akkustand','Battery level')+'</div><div class="battery-value">'+val(d.soc,'%',0)+'</div></div>':'')+'<div class="battery-meta">'+(d.c.entities.range?'<span><b>'+ESC(f(d.range))+'</b> km '+l('Reichweite','range')+'</span>':'')+(d.c.entities.target_soc?'<span><b>'+ESC(f(d.target))+'</b> % '+l('Ziel','target')+'</span>':'')+'</div></div><div class="battery-track" '+(showBattery?'':'hidden')+' role="progressbar" aria-label="'+l('Akkustand','Battery level')+'" aria-valuemin="0" aria-valuemax="100"'+(d.soc!==null?' aria-valuenow="'+d.soc+'"':'')+'><i style="width:'+(d.soc??0)+'%"></i>'+(d.target!==null?'<span class="targetmarker" style="left:'+d.target+'%" title="'+l('Ladeziel','Charge target')+' '+ESC(f(d.target))+' %"></span>':'')+'</div><div class="battery-scale" '+(showBattery?'':'hidden')+'><span>0 %</span><span>100 %</span></div>':'')+(timeConfigured?'<div class="time"><div class="time-item">'+ICON.clock+'<div><span>'+l('Restzeit','Time left')+'</span><b>'+ESC(duration(d.remain))+'</b></div></div><div class="time-item">'+ICON.bolt+'<div><span>'+l('Fertig ca.','Done approx.')+'</span><b>'+ESC(dateLabel(d.finish,locale))+'</b></div></div></div>':'')+'</section>':'';
 let sources='';
 if(d.sourceConfigured){
  const values=d.allSources.filter(s=>s.configured).map(s=>metric(l(...SOURCE_LABELS[s.key]),s.value,'kW',1,{pv_power:'sun',grid_power:'grid',battery_power:'battery'}[s.key],'source-'+s.key)).join('');
  const track=d.split?'<div class="source-track" aria-label="'+l('Aktueller Energiemix','Current energy mix')+'" role="img">'+d.split.map(s=>'<i class="source-'+s.key+'" style="width:'+s.share+'%" title="'+ESC(l(...SOURCE_LABELS[s.key]))+' '+ESC(f(s.value,1))+' kW"></i>').join('')+'</div>':'';
  const residual=d.split?.find(x=>x.key==='unknown');
  const message=d.sourceWarning?l('Quellensumme überschreitet die Wallbox-Leistung; Aufteilung nicht dargestellt.','Source sum exceeds wallbox power; breakdown not shown.'):residual&&residual.value>.05?l('Nicht zugeordnet: ','Unallocated: ')+f(residual.value,1)+' kW':(!d.split&&d.wallboxPower!==null&&d.wallboxPower>0?l('Keine vollständigen Messwerte zur Aufteilung.','Insufficient readings for breakdown.'):'');
  sources='<section class="section"><div class="section-head"><div class="section-label">'+l('Ladequelle jetzt','Charging source now')+'</div></div><div class="metrics">'+values+'</div>'+track+(message?'<div class="note'+(d.sourceWarning?' warning':'')+'">'+ESC(message)+'</div>':'')+'</section>';
 }
 let session='';
 const s=d.session;let sessionMetrics='';
 if(d.c.entities.session_energy)sessionMetrics+=metric(l('Geladen','Charged'),s.energy,'kWh',1,'','session-energy');
 if(d.c.entities.duration)sessionMetrics+='<div class="metric session-duration"><div class="metric-label">'+l('Ladedauer','Duration')+'</div><div class="metric-value duration-value">'+ESC(duration(s.duration))+'</div></div>';
 if(d.c.entities.session_cost)sessionMetrics+=metric(l('Kosten','Cost'),s.cost,({EUR:'€',USD:'$',GBP:'£'}[s.costUnit]||s.costUnit||''),2,'','session-cost');
 const solar=d.c.entities.session_solar_share?'<div class="solar-share"><span>'+l('Solaranteil Session','Session solar share')+'</span><div class="solar-track"><i style="width:'+(s.solar??0)+'%"></i></div><b>'+ESC(f(s.solar))+' %</b></div>':'';
 if(sessionMetrics||solar)session='<section class="section"><div class="section-head"><div class="section-label">'+l('Ladevorgang','Charging session')+'</div></div>'+(sessionMetrics?'<div class="metrics session-metrics">'+sessionMetrics+'</div>':'')+solar+'</section>';
 const t=d.technical;
 const row=(name,value)=>'<div class="techrow"><span>'+ESC(name)+'</span><b>'+ESC(value)+'</b></div>';
 const rows=[];
 if(d.c.entities.plug&&d.plug===null)rows.push(row(l('Stecker','Plug'),'–'));
 if(d.c.entities.mode)rows.push(row(l('Lademodus','Charging mode'),d.mode||'–'));
 if(d.c.entities.current)rows.push(row(l('Gemessener Ladestrom','Measured current'),f(t.current,1)+' A'));
 if(d.c.entities.max_current)rows.push(row(l('Stromlimit','Current limit'),f(t.max_current,1)+' A'));
 if(d.c.entities.voltage)rows.push(row(l('Spannung','Voltage'),f(t.voltage,0)+' V'));
 if(d.c.entities.phases)rows.push(row(l('Aktive Phasen','Active phases'),f(t.phases,0)));
 if(d.c.entities.wallbox_temp)rows.push(row(l('Temperatur Wallbox','Wallbox temperature'),f(t.wallbox_temp,1)+' °C'));
 if(d.c.entities.battery_temp)rows.push(row(l('Temperatur Fahrzeugakku','Vehicle battery temperature'),f(t.battery_temp,1)+' °C'));
 if(d.c.entities.vehicle_power&&d.powerKind==='wallbox')rows.push(row(l('Leistung Fahrzeug','Vehicle power'),f(d.vehiclePower,1)+' kW'));
 if(d.rawStatus&&!['charging','finished','waiting','idle','disconnected','preparing'].includes(d.state))rows.push(row(l('Gemeldeter Status','Reported status'),d.rawStatus));
 const phaseRows=t.phase.filter(p=>p.configured).map(p=>'<div class="phase-row"><span>'+p.label+'</span>'+(p.currentConfigured?'<b>'+ESC(f(p.current,1))+' A</b>':'')+(p.voltageConfigured?'<span>'+ESC(f(p.voltage))+' V</span>':'')+'</div>').join('');
 const technical=rows.length||phaseRows?'<details class="tech" '+(open?'open':'')+'><summary>'+l('Wallbox · Details','Wallbox · details')+'</summary><div class="techbody">'+rows.join('')+(phaseRows?'<div class="phase-grid">'+phaseRows+'</div>':'')+'</div></details>':'';
 const offline=!d.anyAvailable?'<div class="note warning">'+l('Alle zugeordneten Entitäten sind zurzeit nicht verfügbar.','All assigned entities are currently unavailable.')+'</div>':'';
 const plugState=d.c.entities.plug&&d.plug!==null&&!['charging','disconnected','finished'].includes(d.state)?'<div class="mini" style="text-align:left;margin-bottom:8px">'+(d.plug?l('Stecker verbunden','Plug connected'):l('Stecker getrennt','Plug disconnected'))+'</div>':'';
 return head+hero+plugState+offline+battery+((sources||session)?'<div class="columns">'+sources+session+'</div>':'')+technical;
}
if(typeof module!=='undefined'&&module.exports)module.exports={normalized,read,num,timestamp,classify,binary,evaluate,markup,duration,deviceSuggestions};
if(typeof HTMLElement==='undefined'||typeof customElements==='undefined')return;
class PowerLoopChargeCard extends HTMLElement{
 setConfig(c){if(!c||typeof c!=='object')throw Error('Invalid card configuration');this._c=normalized(c);if(!this.shadowRoot)this.attachShadow({mode:'open'});this._sig='';this._render();if(this.isConnected)this._syncVisibility();}
 set hass(h){this._h=h;this._render();}
 static getStubConfig(){return {type:'custom:powerloop-charge-card',vehicle_style:'compact',entities:{}}}
 static getConfigElement(){return document.createElement('powerloop-charge-card-editor')}
 getCardSize(){return 7}
 getGridOptions(){return {columns:12,rows:'auto',min_columns:6,min_rows:3}}
 connectedCallback(){
  if(!this._observer&&typeof IntersectionObserver!=='undefined'){this._observer=new IntersectionObserver(es=>{this._visible=es.some(e=>e.isIntersecting);this._syncVisibility();});this._observer.observe(this);}
  this._visibility=()=>this._syncVisibility();document.addEventListener('visibilitychange',this._visibility);this._syncVisibility();
 }
 _syncVisibility(){const visible=!document.hidden&&this._visible!==false&&this.isConnected;this.toggleAttribute('data-paused',!visible);clearInterval(this._timer);this._timer=0;if(visible){this._render(true);if(this._c&&(this._c.entities.remaining||this._c.entities.finish_at))this._timer=setInterval(()=>this._render(true),30000);}}
 disconnectedCallback(){this._observer?.disconnect();this._observer=null;this._visible=undefined;clearInterval(this._timer);this._timer=0;if(this._visibility)document.removeEventListener('visibilitychange',this._visibility);this._visibility=null;}
 _render(tick=false){
  if(!this._c||!this.shadowRoot)return;
  if(this.isConnected&&(this._visible===false||document.hidden)&&this._last&&!tick)return;
  const h=this._h||{},lang=this._c.language||h.language||'de';let locale=lang.startsWith('de')?'de-DE':'en-GB';try{if(this._c.locale)new Intl.NumberFormat(this._c.locale),locale=this._c.locale;}catch{}
  const states=this._c.entities,signature=JSON.stringify([locale,Object.entries(states).map(([k,e])=>{const s=h.states?.[e];return [k,e,s?.state,s?.attributes?.unit_of_measurement,s?.attributes?.device_class]})]);
  if(!tick&&this._sig===signature)return;this._sig=signature;
  const d=evaluate(this._c,h),open=!!this.shadowRoot.querySelector('details.tech')?.open;
  if(!this.shadowRoot.querySelector('.shell'))this.shadowRoot.innerHTML='<style>'+CSS+'</style><ha-card><div class="shell"></div></ha-card>';
  const shell=this.shadowRoot.querySelector('.shell');const html=markup(d,locale,open);
  if(html!==this._last){const detailFocus=this.shadowRoot.activeElement?.tagName==='SUMMARY';const template=document.createElement('template');template.innerHTML=html;const oldImage=shell.querySelector('.hero-picture img'),newImage=template.content.querySelector('.hero-picture img');if(oldImage&&newImage&&oldImage.getAttribute('src')===newImage.getAttribute('src'))newImage.replaceWith(oldImage);shell.replaceChildren(template.content);this._last=html;if(detailFocus)shell.querySelector('summary')?.focus();}
 }
}
const EDITOR_CSS=`:host{display:block;color:var(--primary-text-color)}.wrap{display:flex;flex-direction:column;gap:10px;font-family:inherit}.hint{font-size:13px;line-height:1.45;color:var(--secondary-text-color);padding:5px 2px}details{border:1px solid var(--divider-color);border-radius:12px;padding:10px}summary{cursor:pointer;font-size:14px;font-weight:600;min-height:24px}.fields{display:grid;gap:10px;padding-top:6px}label{display:flex;flex-direction:column;gap:5px;font-size:12px;color:var(--secondary-text-color)}input,select{font:inherit;padding:10px;border:1px solid var(--divider-color);border-radius:8px;background:var(--card-background-color);color:var(--primary-text-color);width:100%;min-width:0}button{font:inherit;border:1px solid var(--divider-color);background:transparent;color:var(--primary-text-color);border-radius:8px;padding:8px;cursor:pointer}.setup{display:flex;flex-direction:column;gap:9px}ha-form{display:block}`;
class PowerLoopChargeEditor extends HTMLElement{
 constructor(){super();this.attachShadow({mode:'open'});this._open=new Map();}
 setConfig(c){this._c=normalized(c||{});this._render();}
 set hass(h){const first=!this._h,hadDevices=Object.keys(this._h?.devices||{}).length>0;this._h=h;const hasDevices=Object.keys(h?.devices||{}).length>0;const nativeReady=!!customElements.get('ha-form');if(this._c&&(first||(!hadDevices&&hasDevices)||!this.shadowRoot.querySelector('.wrap')||(nativeReady&&!this.shadowRoot.querySelector('ha-form'))))this._render();this.shadowRoot.querySelectorAll('ha-form').forEach(x=>x.hass=h);}
 _emit(){this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:{...this._c,type:'custom:powerloop-charge-card'}},bubbles:true,composed:true}));}
 _render(){
  if(!this._c)return;const de=(this._h?.language||this._c.language||'de').startsWith('de'),l=(a,b)=>de?a:b;
  const deviceIds=new Set(Object.values(this._h?.entities||{}).map(e=>e?.device_id));const devices=Object.entries(this._h?.devices||{}).filter(([id,d])=>d&&deviceIds.has(id)).sort((a,b)=>String(a[1].name_by_user||a[1].name||'').localeCompare(String(b[1].name_by_user||b[1].name||'')));
  const options=devices.map(([id,d])=>'<option value="'+ESC(id)+'">'+ESC(d.name_by_user||d.name||id)+'</option>').join('');
  const quick=devices.length?'<details data-group="quick"><summary>'+l('Schnelleinrichtung über Geräte','Quick setup by devices')+'</summary><div class="fields"><label>'+l('Wallbox-Gerät','Wallbox device')+'<select data-device="wallbox"><option value="">'+l('Gerät auswählen','Select device')+'</option>'+options+'</select></label><label>'+l('Fahrzeug-Gerät','Vehicle device')+'<select data-device="vehicle"><option value="">'+l('Gerät auswählen','Select device')+'</option>'+options+'</select></label><button data-suggest>'+l('Eindeutige Vorschläge in leere Felder übernehmen','Fill empty fields with unambiguous suggestions')+'</button><div class="hint" data-suggestion-result>'+l('Bitte überprüfe die Zuordnung danach. Unklare Sensoren überspringt die Karte.','Please review the assignments afterwards. Ambiguous sensors are skipped.')+'</div></div></details>':'';
  const groups=FIELD_GROUPS.map(g=>'<details data-group="'+g[0]+'" '+((this._open.get(g[0])??g[0]==='charging')?'open':'')+'><summary>'+ESC(l(g[1],g[2]))+'</summary><div class="fields" data-fields="'+g[0]+'"></div></details>').join('');
  this.shadowRoot.innerHTML='<style>'+EDITOR_CSS+'</style><div class="wrap"><div class="hint">'+l('Die Karte zeigt ausschließlich echte Messwerte. Für den Einstieg genügt ein Sensor für Ladeleistung oder Ladezustand. Weitere Daten sind optional; die Karte blendet nicht konfigurierte Bereiche aus.','This card displays real readings only. Start with one power or state sensor; optional unconfigured sections are hidden.')+'</div><div class="setup"><label>'+l('Titel','Title')+'<input data-top="title" value="'+ESC(this._c.title)+'" placeholder="'+l('Elektromobilität','Electric mobility')+'"></label><label>'+l('Fahrzeugname (optional)','Vehicle name (optional)')+'<input data-top="vehicle_name" value="'+ESC(this._c.vehicle_name)+'"></label><label>'+l('Wallboxname (optional)','Wallbox name (optional)')+'<input data-top="wallbox_name" value="'+ESC(this._c.wallbox_name)+'"></label><label>'+l('Fahrzeugform','Vehicle style')+'<select data-top="vehicle_style">'+STYLES.map(s=>'<option value="'+s[0]+'" '+(this._c.vehicle_style===s[0]?'selected':'')+'>'+l(s[1],s[2])+'</option>').join('')+'</select></label><label>'+l('Statusformat (nur bei numerischem Status)','Status format (only for numeric status)')+'<select data-top="status_profile"><option value="">'+l('Automatisch / Text','Automatic / text')+'</option><option value="goe_v1" '+(this._c.status_profile==='goe_v1'?'selected':'')+'>go-e API v1 (1–4)</option></select></label></div>'+quick+groups+'<div class="hint">'+l('Für Quellen nur ausdrücklich dem Auto zugeordnete Leistungen auswählen, niemals die gesamte PV-Erzeugung oder den Haus-Netzbezug. Die Karte schaltet keine Geräte.','For sources choose only measured power assigned to the car, never total household solar production or grid consumption. The card does not control devices.')+'</div></div>';
  this.shadowRoot.querySelectorAll('[data-top]').forEach(x=>x.addEventListener('change',()=>{this._c[x.dataset.top]=x.value;this._emit();}));
  this.shadowRoot.querySelectorAll('details').forEach(x=>x.addEventListener('toggle',()=>this._open.set(x.dataset.group,x.open)));
  this.shadowRoot.querySelector('[data-suggest]')?.addEventListener('click',()=>{
   let count=0;for(const k of ['wallbox','vehicle']){const deviceId=this.shadowRoot.querySelector('[data-device="'+k+'"]')?.value;if(!deviceId)continue;const found=deviceSuggestions(this._h,deviceId,k);for(const [field,eid] of Object.entries(found))if(!this._c.entities[field]){this._c.entities[field]=eid;count++;}}
   this._emit();this._render();const m=this.shadowRoot.querySelector('[data-suggestion-result]');if(m){m.textContent=count?l(count+' Entitäten übernommen. Bitte prüfen.',count+' entities assigned. Please review.'):l('Keine eindeutigen Vorschläge. Bitte manuell zuordnen.','No unambiguous suggestions. Assign manually.');m.closest('details').open=true;}
  });
  const hasForm=!!customElements.get('ha-form');
  for(const g of FIELD_GROUPS){
   const el=this.shadowRoot.querySelector('[data-fields="'+g[0]+'"]');
   if(hasForm){
    const form=document.createElement('ha-form');form.hass=this._h;form.schema=g[3].map(f=>({name:f[0],selector:{entity:{}}}));form.data=Object.fromEntries(g[3].map(f=>[f[0],this._c.entities[f[0]]||undefined]));form.computeLabel=f=>{const field=g[3].find(x=>x[0]===f.name);return field?l(field[1],field[2]):f.name;};
    form.addEventListener('value-changed',ev=>{ev.stopPropagation();for(const f of g[3])this._c.entities[f[0]]=id(ev.detail?.value?.[f[0]]);this._emit();});el.append(form);
   }else{
    el.innerHTML=g[3].map(f=>'<label>'+ESC(l(f[1],f[2]))+'<input data-ent="'+f[0]+'" value="'+ESC(this._c.entities[f[0]]||'')+'" placeholder="sensor.…" list="pc-entities"></label>').join('');
    el.querySelectorAll('[data-ent]').forEach(x=>x.addEventListener('change',()=>{if(x.value&&!id(x.value)){x.setCustomValidity(l('Entitäts-ID eingeben','Enter an entity ID'));x.reportValidity();return;}x.setCustomValidity('');this._c.entities[x.dataset.ent]=id(x.value);this._emit();}));
   }
  }
  if(!hasForm){const dl=document.createElement('datalist');dl.id='pc-entities';for(const eid of Object.keys(this._h?.states||{}).filter(x=>/^(sensor|binary_sensor|number|input_number|select|input_select|input_boolean|switch)\./.test(x))){const opt=document.createElement('option');opt.value=eid;opt.label=this._h.states[eid].attributes?.friendly_name||eid;dl.append(opt);}this.shadowRoot.append(dl);}
 }
}
if(!customElements.get('powerloop-charge-card-editor'))customElements.define('powerloop-charge-card-editor',PowerLoopChargeEditor);
if(!customElements.get('powerloop-charge-card'))customElements.define('powerloop-charge-card',PowerLoopChargeCard);
window.customCards=window.customCards||[];
if(!window.customCards.some(c=>c.type==='powerloop-charge-card'))window.customCards.push({type:'powerloop-charge-card',name:'PowerLoop Charge',description:'Live EV and wallbox charging dashboard',preview:false,documentationURL:'https://github.com/aLimp86/powerloop-extra#charge-card'});
console.info('PowerLoop Charge '+VERSION);
})();
