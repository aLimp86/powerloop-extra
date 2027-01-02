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
