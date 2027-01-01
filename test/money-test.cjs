const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const pkg=(await import(process.env.CHROMIUM_MODULE || '@sparticuz/chromium')).default;
 const br=await chromium.launch({executablePath:await pkg.executablePath(),args:pkg.args,headless:true});
 for(const file of process.argv.slice(2)){
 const page=await br.newPage({viewport:{width:520,height:800},reducedMotion:'reduce'}), errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.setContent('<html style="--ha-card-background:#1c1c1c;--primary-text-color:#eee;--secondary-text-color:#aaa"><body><div id="mount"></div></body></html>');
 await page.addScriptTag({path:path.resolve(file)});
 const result=await page.evaluate(async()=>{
  const ent=(v,u)=>({state:String(v),attributes:{unit_of_measurement:u}});
  const cfg={type:'custom:powerloop-money-card',language:'en',locale:'en-US',pv:'sensor.pv',grid_import:'sensor.buy',grid_export:'sensor.sell',load:'sensor.load',price:'sensor.price',feed_in_price:'sensor.fee',day:{grid:'sensor.buy_day',pv:'sensor.pv_day',feed:'sensor.sell_day'},cost_saved_day:'sensor.saved',feed_in_day:'sensor.feed'};
  const states={'sensor.pv':ent(2000,'W'),'sensor.buy':ent(1000,'W'),'sensor.sell':ent(0,'W'),'sensor.load':ent(3000,'W'),'sensor.price':ent(30,'ct/kWh'),'sensor.fee':ent(0,'EUR/kWh'),'sensor.buy_day':ent(2000,'Wh'),'sensor.pv_day':ent(7000,'Wh'),'sensor.sell_day':ent(1000,'Wh'),'sensor.saved':ent(2,'EUR'),'sensor.feed':ent(1,'EUR')};
  const calls=[];
  const h={language:'en',states,config:{},themes:{darkMode:true},callWS:async q=>{calls.push(q);if(q.statistic_ids?.includes('sensor.saved')) {const t=new Date(); t.setMinutes(0,0,0);return {'sensor.saved':[{start:t.getTime(),change:2}],'sensor.feed':[{start:t.getTime(),change:1}],'sensor.buy_day':[{start:t.getTime(),change:2000}]};}return {};}};
  const el=document.createElement('powerloop-money-card');
  el.setConfig(cfg);document.querySelector('#mount').append(el);el.hass=h;
  const get=id=>el.shadowRoot.getElementById(id)?.textContent;
  const values=()=>({saved:get('kSav'),fee:get('kFee'),cost:get('kCst'),balance:get('kbal'),price:el._d.price,hasPrice:el._d.hasPrice,hasFeed:el._d.hasFeed});
  // Direct period refresh only after actual custom element mount and hass setter.
  el._km='live';el._read();el._ui();const live=values();
  el._km='day';el._read();el._ui();await new Promise(r=>setTimeout(r,80));const day=values(), history=el._kcD?.v;
  el._km='month';el._read();el._ui();await new Promise(r=>setTimeout(r,80));const missingChart=el._kcD;
  states['sensor.price']=ent(-0.2,'EUR/kWh');el._km='live';el._read();el._ui();const negative=values();
  states['sensor.price']=ent('unavailable','EUR/kWh');el._read();el._ui();const missing=values();
  const tariffTest=[0, '0', 'sensor.fee', 'sensor.price'].map(x=>el._moneyPrice?.(x));
  return {live,day,negative,missing,history,missingChart,tariffTest,chartRequests:calls.filter(x=>x.statistic_ids?.includes('sensor.saved')).length};
 });
 console.log(file,JSON.stringify(result));assert.equal(result.live.price,.3);assert.equal(result.live.hasFeed,true);assert.match(result.live.cost,/0[,.]30/);assert.match(result.day.saved,/2[,.]00/);assert.match(result.day.fee,/1[,.]00/);assert.match(result.day.balance,/2[,.]40/);assert.match(result.day.cost,/0[,.]60/);assert.ok(result.history.some(v=>Math.abs(v-2.4)<1e-8));assert.equal(result.missingChart.km,'month');assert.deepEqual(result.missingChart.v,[]);assert.equal(result.negative.price,-.2);assert.equal(result.negative.hasPrice,true);assert.equal(result.missing.hasPrice,false);assert.equal(result.missing.balance,'–');assert.deepEqual(result.tariffTest,[0,0,0,null]);assert.deepEqual(errors,[]);
 await page.close();
 }
 await br.close();
})().catch(err=>{console.error(err);process.exit(1)});
