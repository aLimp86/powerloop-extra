const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const K='sensor.';
const state=(v,u,attrs={})=>({state:String(v),attributes:{unit_of_measurement:u,...attrs}});
const fields={power:'p',status:'status',plug:'plug',soc:'soc',target_soc:'target',range:'range',remaining:'remaining',session_energy:'energy',duration:'duration',session_cost:'cost',session_solar_share:'share',pv_power:'pv',grid_power:'grid',battery_power:'battery',current:'current',voltage:'voltage',max_current:'limit',current_l1:'l1',current_l2:'l2',current_l3:'l3',voltage_l1:'v1',voltage_l2:'v2',voltage_l3:'v3',phases:'phases',mode:'mode',wallbox_temp:'temp',max_power:'maxp'};
const entities=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,K+v]));
const states=Object.fromEntries(Object.entries({p:state(8500,'W'),status:state('Charging'),plug:state('on'),soc:state(63,'%'),target:state(80,'%'),range:state(263,'km'),remaining:state(105,'min'),energy:state(18.6,'kWh'),duration:state(84,'min'),cost:state(3.82,'EUR'),share:state(71,'%'),pv:state(6.4,'kW'),grid:state(.9,'kW'),battery:state(1.2,'kW'),current:state(12.4,'A'),voltage:state(231,'V'),limit:state(16,'A'),l1:state(12.4,'A'),l2:state(12.3,'A'),l3:state(12.5,'A'),v1:state(231,'V'),v2:state(229,'V'),v3:state(232,'V'),phases:state(3),mode:state('PV-Überschuss'),temp:state(27,'°C'),maxp:state(11,'kW')}).map(([k,v])=>[K+k,v]));
(async()=>{
 const pkg= (await import(process.env.CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 const br=await chromium.launch({executablePath:await pkg.executablePath(),args:pkg.args,headless:true});
 for(const theme of ['dark','light'])for(const width of [390,800,285]){
  const page=await br.newPage({viewport:{width,height:1100},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  const dark=theme==='dark';
  await page.setContent('<html style="background:'+(dark?'#121319':'#eef0f4')+';--ha-card-background:'+(dark?'#191a20':'#fff')+';--primary-text-color:'+(dark?'#e7e8ee':'#27282d')+';--secondary-text-color:'+(dark?'#a2a5af':'#626570')+';--divider-color:'+(dark?'#34353d':'#dadce2')+';--success-color:'+(dark?'#68b8a0':'#238362')+';--warning-color:'+(dark?'#e7ad54':'#b67a19')+';--info-color:'+(dark?'#779de1':'#4177b6')+'"><body style="font:14px Roboto,Arial,sans-serif;margin:12px"><style>ha-card{display:block}powerloop-charge-card{display:block}</style><main></main><div style="height:1200px"></div></body></html>');
  await page.addScriptTag({path:path.resolve(process.argv[2] || 'dist/powerloop-extra.js')});
  const registered=await page.evaluate(()=>window.customCards.filter(c=>c.type.startsWith('powerloop-')).map(c=>c.type).sort());
  assert.deepEqual(registered,['powerloop-charge-card','powerloop-consumer-card','powerloop-details-card','powerloop-money-card','powerloop-tech-card','powerloop-year-card']);
  assert.equal(await page.evaluate(()=>!!customElements.get('powerloop-ev-card')),false);
  await page.evaluate(({entities,states})=>{customElements.define('ha-card',class extends HTMLElement{});let c=document.createElement('powerloop-charge-card');c.setConfig({type:'custom:powerloop-charge-card',vehicle_style:'compact',title:'Elektromobilität',vehicle_name:'E-Auto',wallbox_name:'Garage',entities});document.querySelector('main').append(c);c.hass={states,language:'de'};window.card=c;window.data=states;window.ents=entities;}, {entities,states});
  await page.waitForTimeout(300);
  const snap=await page.evaluate(()=>{let s=card.shadowRoot;return {text:s.querySelector('.shell').textContent,w:card.clientWidth,scroll:document.documentElement.scrollWidth,over:[...s.querySelectorAll('.metric,.hero-power,.time-item,.battery-meta')].filter(e=>e.scrollWidth>e.clientWidth+3).map(e=>[e.className,e.scrollWidth,e.clientWidth]),img:s.querySelector('img')?.naturalWidth}});
  assert.equal(snap.scroll,width);assert.deepEqual(snap.over,[]);assert.ok(snap.img>500);assert.match(snap.text,/8,5/);assert.match(snap.text,/63/);assert.match(snap.text,/6,4/);assert.match(snap.text,/71/);assert.doesNotMatch(snap.text,/\bDemo\b/i);
  if(process.env.SAVE_CHARGE_PREVIEWS) await page.locator('powerloop-charge-card').screenshot({path:'docs/preview-'+theme+'-'+width+'.png'});
  if(theme==='dark'&&width===390){
   await page.evaluate(()=>{card.shadowRoot.querySelector('details').open=true;});if(process.env.SAVE_CHARGE_PREVIEWS) await page.locator('powerloop-charge-card').screenshot({path:'docs/preview-detail.png'});
   // Live update retains the expanded details; only configured source sensors contribute.
   await page.evaluate(()=>{card.hass={...card._h,states:{...data,'sensor.p':{state:'unavailable',attributes:{unit_of_measurement:'W'}},'sensor.status':{state:'unknown',attributes:{}},'sensor.plug':{state:'unknown',attributes:{}}}}});
   assert.equal(await page.evaluate(()=>card.shadowRoot.querySelector('details').open),true);
   assert.match(await page.evaluate(()=>card.shadowRoot.querySelector('.status').textContent),/unbekannt/i);
   // Wallbox only; no fake car SOC, sources, energy.
   await page.evaluate(()=>{card.setConfig({type:'custom:powerloop-charge-card',vehicle_style:'suv',wallbox_name:'Garage',entities:{power:'sensor.p',status:'sensor.status'}});card.hass={states:data,language:'de'};});
   await page.waitForTimeout(100);
   const mini=await page.evaluate(()=>card.shadowRoot.querySelector('.shell').textContent);assert.doesNotMatch(mini,/Akkustand|Ladequelle jetzt|Ladevorgang/);
   if(process.env.SAVE_CHARGE_PREVIEWS) await page.locator('powerloop-charge-card').screenshot({path:'docs/preview-wallbox-only.png'});
   for(const form of ['suv','sedan','sport','compact']){
     await page.evaluate(form=>card.setConfig({...card._c,vehicle_style:form}),form);
     await page.waitForTimeout(100);
     assert.ok(await page.evaluate(()=>card.shadowRoot.querySelector('img').naturalWidth>500));
   }
   await page.evaluate(()=>{card.setConfig({type:'custom:powerloop-charge-card',vehicle_style:'compact',entities:{}});});
   assert.match(await page.evaluate(()=>card.shadowRoot.querySelector('.shell').textContent),/Ladekarte einrichten/);
   if(process.env.SAVE_CHARGE_PREVIEWS) await page.locator('powerloop-charge-card').screenshot({path:'docs/preview-setup.png'});
   // Editor fallback without HA's custom ha-form; actual form registration smoke-test below.
   await page.evaluate(()=>{const e=card.constructor.getConfigElement();e.hass={states:data,language:'de'};e.setConfig({type:'custom:powerloop-charge-card',entities:{}});document.querySelector('main').append(e);window.ed=e; ed.addEventListener('config-changed',ev=>window.newConfig=ev.detail.config);let x=ed.shadowRoot.querySelector('[data-ent="power"]');x.value='sensor.p';x.dispatchEvent(new Event('change'));});
   assert.equal(await page.evaluate(()=>newConfig.entities.power),'sensor.p');
   await page.evaluate(()=>{ed.remove();customElements.define('ha-form',class extends HTMLElement{});const e=card.constructor.getConfigElement();e.setConfig({type:'custom:powerloop-charge-card',entities:{}});e.hass={states:data,language:'de'};document.querySelector('main').append(e);window.ed=e;e.addEventListener('config-changed',ev=>window.newConfig=ev.detail.config);const form=e.shadowRoot.querySelector('ha-form');form.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{power:'sensor.p'}}}));});
   assert.equal(await page.evaluate(()=>newConfig.entities.power),'sensor.p');
   await page.evaluate(()=>{ed.remove();const e=card.constructor.getConfigElement();e.setConfig({type:'custom:powerloop-charge-card',entities:{}});e.hass={...card._h,language:'de',states:{'sensor.charge_power':{state:'7500',attributes:{device_class:'power',unit_of_measurement:'W',friendly_name:'Charging power'}}},entities:{'sensor.charge_power':{device_id:'charger'}},devices:{charger:{name:'Wallbox'}}};document.querySelector('main').append(e);window.ed=e;e.addEventListener('config-changed',ev=>window.newConfig=ev.detail.config);let d=e.shadowRoot.querySelector('[data-device="wallbox"]');d.value='charger';e.shadowRoot.querySelector('[data-suggest]').click();});
   assert.equal(await page.evaluate(()=>newConfig.entities.power),'sensor.charge_power');
  }
  console.log(theme,width,snap.over,snap.img);
  assert.deepEqual(errors,[]);await page.close();
 }
 await br.close(); console.log('Browser smoke tests passed.');
})().catch(err=>{console.error(err);process.exit(1)});
