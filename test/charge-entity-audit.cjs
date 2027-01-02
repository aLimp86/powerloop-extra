const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');
const source=process.env.CHARGE_SOURCE||path.resolve(__dirname,'../src/powerloop-charge-card.js');
const {evaluate,markup,normalized}=require(source);
const now=Date.parse('2027-01-02T08:30:00+01:00');
const specs={
 power:[7450,'W',m=>m.power,7.45,/7,5/],status:['Charging','',m=>m.state,'charging',/Lädt/],charging:['on','',m=>m.state,'charging',/Lädt/],plug:['off','',m=>m.state,'disconnected',/Getrennt|Nicht verbunden/],
 vehicle_power:[5.6,'kW',m=>m.vehiclePower,5.6,/Ladeleistung Fahrzeug/],vehicle_status:['Charging','',m=>m.state,'charging',/Lädt/],mode:['PV-Überschuss','',m=>m.mode,'PV-Überschuss',/PV-Überschuss/],max_power:[11,'kW',m=>m.maxPower,11,/Limit 11,0 kW/],
 soc:[68,'%',m=>m.soc,68,/68/],target_soc:[80,'%',m=>m.target,80,/80/],range:[295,'km',m=>m.range,295,/295/],remaining:[45,'min',m=>m.remain,2700,/45 min/],finish_at:['2027-01-02T09:30:00+01:00','',m=>m.finish,now+3600000,/1 h 00 min/],
 session_energy:[18.6,'kWh',m=>m.session.energy,18.6,/18,6/],duration:[84,'min',m=>m.session.duration,5040,/1 h 24 min/],session_cost:[3.82,'EUR',m=>m.session.cost,3.82,/3,82/],session_solar_share:[71,'%',m=>m.session.solar,71,/71/],
 pv_power:[2.1,'kW',m=>m.split.find(x=>x.key==='pv_power').value,2.1,/2,1/],grid_power:[1.2,'kW',m=>m.split.find(x=>x.key==='grid_power').value,1.2,/1,2/],battery_power:[0.9,'kW',m=>m.split.find(x=>x.key==='battery_power').value,.9,/0,9/],
 current:[12.4,'A',m=>m.technical.current,12.4,/12,4 A/],voltage:[231,'V',m=>m.technical.voltage,231,/231 V/],phases:[3,'',m=>m.technical.phases,3,/Aktive Phasen/],max_current:[16,'A',m=>m.technical.max_current,16,/16,0 A/],wallbox_temp:[27.5,'°C',m=>m.technical.wallbox_temp,27.5,/27,5 °C/],battery_temp:[36.5,'°C',m=>m.technical.battery_temp,36.5,/36,5 °C/],
};
for(let i=1;i<=3;i++){
 specs['current_l'+i]=[10+i+.2,'A',m=>m.technical.phase[i-1].current,10+i+.2,new RegExp((10+i)+',2 A')];
 specs['voltage_l'+i]=[230+i,'V',m=>m.technical.phase[i-1].voltage,230+i,new RegExp((230+i)+' V')];
}
const keys=Object.keys(specs).sort();
const state=(v,u)=>({state:String(v),attributes:{unit_of_measurement:u}});
const eid=k=>'sensor.test_'+k;
const normalizedKeys=Object.keys(normalized({}).entities).sort();
assert.deepEqual(normalizedKeys,keys,'explicit field inventory equals runtime normalization');
for(const [k,[v,u,metric,expected,visible]] of Object.entries(specs)){
 const entities={[k]:eid(k)}, states={[eid(k)]:state(v,u)};
 if(['remaining','finish_at','pv_power','grid_power','battery_power'].includes(k)){entities.power=eid('power');states[eid('power')]=state(6,'kW');}
 const read=[];const m=evaluate({entities},{states:new Proxy(states,{get(o,key){read.push(key);return o[key]}})},now);
 assert.equal(metric(m),expected,k+': observable model result');assert.match(markup(m,'de-DE'),visible,k+': observable markup');
 assert.deepEqual([...new Set(read)].sort(),Object.values(entities).sort(),k+': no hidden entity dependencies');
 const offline=evaluate({entities},{states:{}},now);assert.equal(offline.raw[k],null,k+': missing readings remain missing');
}
// Deliberate conflicts and precedence are explicit, not duplicate or unused fields.
const dual=evaluate({entities:{power:eid('power'),vehicle_power:eid('vehicle_power'),status:eid('status'),vehicle_status:eid('vehicle_status')}},{states:{[eid('power')]:state(6,'kW'),[eid('vehicle_power')]:state(5.2,'kW'),[eid('status')]:state('Charging'),[eid('vehicle_status')]:state('Waiting')}},now);
assert.equal(dual.power,6);assert.equal(dual.vehiclePower,5.2);assert.equal(dual.state,'charging');assert.match(markup(dual,'de-DE'),/Leistung Fahrzeug/);
for(const [legacy,k] of [['energy','session_energy'],['cost','session_cost'],['solar_share','session_solar_share']])assert.equal(normalized({ent:{[legacy]:eid(k)}}).entities[k],eid(k));
(async()=>{
 let pkg=(await import(process.env.CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 let browser=await chromium.launch(pkg?{executablePath:await pkg.executablePath(),args:pkg.args,headless:true}:{executablePath:process.env.CHROMIUM_EXECUTABLE_PATH||'/usr/bin/chromium',headless:true,args:['--disable-dev-shm-usage','--no-sandbox']});
 try{
 const page=await browser.newPage({viewport:{width:390,height:900}});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.setContent('<html><body></body></html>');
 await page.addScriptTag({path:path.resolve(process.argv[2]||source)});
 const fixture=Object.fromEntries(keys.map(k=>[eid(k),state(specs[k][0],specs[k][1])]));
 await page.evaluate(({fixture})=>{customElements.define('ha-card',class extends HTMLElement{});let c=document.createElement('powerloop-charge-card');c.setConfig({type:'custom:powerloop-charge-card',entities:{}});c.hass={states:fixture,language:'de'};document.body.append(c);let e=c.constructor.getConfigElement();e.hass=c._h;e.setConfig({type:'custom:powerloop-charge-card',entities:{},opaque:'preserve'});document.body.append(e);window.c=c;window.e=e;window.events=[];e.addEventListener('config-changed',ev=>{window.events.push(structuredClone(ev.detail.config));c.setConfig(ev.detail.config);});},{fixture});
 const fallback=await page.evaluate(()=>[...e.shadowRoot.querySelectorAll('[data-ent]')].map(x=>x.dataset.ent).sort());assert.deepEqual(fallback,keys);
 await page.evaluate(keys=>{for(const k of keys){let x=e.shadowRoot.querySelector('[data-ent="'+k+'"]');x.value='sensor.test_'+k;x.dispatchEvent(new Event('change'));}},keys);
 const a=await page.evaluate(()=>({count:events.length,cfg:events.at(-1),text:c.shadowRoot.querySelector('.shell').textContent}));assert.equal(a.count,keys.length);assert.equal(a.cfg.opaque,'preserve');assert.deepEqual(Object.keys(a.cfg.entities).sort(),keys);for(const k of keys)assert.equal(a.cfg.entities[k],eid(k));assert.match(a.text,/Ladeleistung/);
 await page.evaluate(()=>{e.remove();customElements.define('ha-form',class extends HTMLElement{});const ed=c.constructor.getConfigElement();ed.setConfig({type:'custom:powerloop-charge-card',entities:{},opaque:'preserve'});ed.hass=c._h;document.body.append(ed);window.e=ed;window.events=[];ed.addEventListener('config-changed',ev=>window.events.push(structuredClone(ev.detail.config)));});
 const native=await page.evaluate(()=>[...e.shadowRoot.querySelectorAll('ha-form')].flatMap(x=>x.schema.map(y=>y.name)).sort());assert.deepEqual(native,keys,'native HA schema exactly matches fallback and model');
 await page.evaluate(()=>{for(const form of e.shadowRoot.querySelectorAll('ha-form'))form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:Object.fromEntries(form.schema.map(x=>[x.name,'sensor.test_'+x.name]))}}));});
 const b=await page.evaluate(()=>events.at(-1));assert.equal(b.opaque,'preserve');for(const k of keys)assert.equal(b.entities[k],eid(k));
 assert.deepEqual(errors,[]);
 console.log('Charge entity audit PASS: '+keys.length+' runtime/markup roles, no hardcoded reads, native and fallback editor parity, legacy mappings, preserved top-level opaque key.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});
