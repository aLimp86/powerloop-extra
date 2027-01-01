const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const pkg=(await import(process.env.CHROMIUM_MODULE || '@sparticuz/chromium')).default;
 const br=await chromium.launch({executablePath:await pkg.executablePath(),args:pkg.args,headless:true});
 for(const file of process.argv.slice(2)){
 const page=await br.newPage({viewport:{width:520,height:800},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.setContent('<html style="--ha-card-background:#1c1c1c;--primary-text-color:#eee;--secondary-text-color:#aaa"><body><div id="mount"></div></body></html>');
 await page.addScriptTag({path:path.resolve(file)});
 const result=await page.evaluate(async()=>{
 const cfg={commissioned:'2023-09-25',cost:14000,price:0.3,feed_in_price:0.1,pv_capacity_entity:'sensor.kwp',battery_capacity_entity:'sensor.cap',inverter_power_entity:'sensor.inv',pv_total_entities:['sensor.totalwh','sensor.totalmwh'],cost_saved_total:'sensor.saved',feed_in_total:'sensor.feed',feed_limit_entity:'sensor.limit',inverter_model_entity:'sensor.model'};
 const states={};
 const add=(id,v,u)=>states['sensor.'+id]={state:String(v),attributes:{unit_of_measurement:u}};
 add('kwp',10,'kWp');add('cap',12,'kWh');add('inv',10000,'W');add('totalwh',1000000,'Wh');add('totalmwh',2,'MWh');add('limit',0,'%');add('model','<img src=x onerror="window.__injected=true">','');add('saved',1234,'€');add('feed',456,'€');
 const hass={language:'en',states,config:{},themes:{darkMode:true},callWS:async()=>({})};
 const snap=el=>Object.fromEntries(['tbIbn','tbKwp','tbCap','tbInv','tbTot','tbAvg','ttLimit','ttModel','tkSaved','tkFeed','tkRest','tkRate','tkAmort'].map(id=>[id,el.shadowRoot.getElementById(id)?.textContent]));
 const mount=async(c,h=hass)=>{const el=document.createElement('powerloop-tech-card');el.setConfig({type:'custom:powerloop-tech-card',language:'en',...c});document.querySelector('#mount').append(el);el.hass=h;await new Promise(r=>setTimeout(r,200));return el;};
 const el=await mount(cfg);
 const base=snap(el);const injection=!!el.shadowRoot.querySelector('#ttModel img')||!!window.__injected;
 const none=await mount({commissioned:'2023-02-31'});
 const missing=snap(none);
 const future=await mount({...cfg,commissioned:'2099-01-01',cost:undefined});
 const futureValues=snap(future);
 const y={pv:'sensor.pv',buy:'sensor.buy',sell:'sensor.sell',charge:'sensor.chg',discharge:'sensor.dis',start_year:2023};
 const yCfg={commissioned:'2023-09-25',year:y,cost:14000,price:0.3,feed_in_price:0.1};
 const yStates={...states};Object.values(y).filter(x=>typeof x==='string').forEach(id=>yStates[id]={state:'0',attributes:{unit_of_measurement:'kWh'}});
 const yearH={...hass,states:yStates,callWS:async q=>{const out={}; if(q.type==='recorder/statistics_during_period') for(const id of q.statistic_ids){out[id]=q.period==='month'?[{start:Date.parse('2023-09-01T00:00:00Z'),change:({'sensor.pv':1000,'sensor.buy':200,'sensor.sell':200,'sensor.chg':500,'sensor.dis':300})[id]}]:[];}return out;}};
 const yel=await mount(yCfg,yearH);
 await yel._year(false);await new Promise(r=>setTimeout(r,200));
 const yValues=snap(yel);
 return {base,missing,futureValues,yValues,injection};
 });
 console.log(file,JSON.stringify(result),JSON.stringify(errors));
 assert.match(result.base.tbKwp,/10[.,]0kWp/);assert.match(result.base.tbCap,/12[.,]0kWh/);assert.match(result.base.tbInv,/10[.,]0kW/);assert.match(result.base.tbTot,/3[.,]0MWh/);assert.equal(result.base.ttLimit,'0%');assert.equal(result.injection,false);
 assert.equal(result.missing.tbIbn,'–');assert.equal(result.missing.tkAmort,'–');assert.equal(result.missing.tkSaved,'–');assert.equal(result.futureValues.tkAmort,'–');assert.equal(result.futureValues.tkRest,'–');assert.match(result.base.tkSaved,/1,234[.]00/);assert.match(result.base.tkRest,/12,310[.]00/);
 assert.match(result.yValues.tkSaved,/180[.]00/);assert.match(result.yValues.tkFeed,/20[.]00/); assert.deepEqual(errors,[]);
 await page.close();
 }
 await br.close();
})().catch(err=>{console.error(err);process.exit(1)});
