/*! PowerLoop Charge Card v0.1.0 | Read-only Home Assistant EV dashboard | MIT */
(() => {
'use strict';
const VERSION='0.1.0';
const ART=/*__ART__*/{};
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
