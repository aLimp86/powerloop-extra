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
 const actual=await page.evaluate(async()=>{
  const E=(v,u='kWh')=>({state:String(v),attributes:{unit_of_measurement:u}});
  const cfg={type:'custom:powerloop-money-card',language:'en',locale:'en-US',price:0.3,feed_in_price:0.08,pv:'sensor.pv_w',grid:'sensor.grid_w',load:'sensor.load_w',battery:'sensor.bat_w',year:{pv:['sensor.pv'],buy:'sensor.buy',sell:'sensor.sell',charge:'sensor.chg',discharge:'sensor.dis'}};
  const states={'sensor.pv_w':E(0,'W'),'sensor.grid_w':E(3000,'W'),'sensor.load_w':E(1000,'W'),'sensor.bat_w':E(-2000,'W'),'sensor.pv':E(0),'sensor.buy':E(3000,'Wh'),'sensor.sell':E(0),'sensor.chg':E(2),'sensor.dis':E(0)};
  const t=new Date(); t.setHours(0,0,0,0);
  const a=+t,b=a+3600000,missing=a+7200000;
  let calls=0; const rows={ 'sensor.pv':[{start:a,change:0},{start:b,change:2},{start:missing,change:10}],
   'sensor.buy':[{start:a,change:3000},{start:b,change:0}],
   'sensor.sell':[{start:a,change:0},{start:b,change:0.5},{start:missing,change:0}],
   'sensor.chg':[{start:a,change:2},{start:b,change:0},{start:missing,change:0}],
   'sensor.dis':[{start:a,change:0},{start:b,change:1},{start:missing,change:0}] };
  const h={language:'en',states,config:{},themes:{darkMode:true},callWS:async q=>{if(q.period==='hour'&&q.statistic_ids?.includes('sensor.buy')) {calls++;return rows;}return {};}};
  const el=document.createElement('powerloop-money-card');el.setConfig(cfg);document.querySelector('#mount').append(el);el.hass=h;
  el._km='day';el._read();el._ui();await new Promise(r=>setTimeout(r,150));
  return {calls,chart:el._kcD,label:el.shadowRoot.getElementById('kcalb').textContent};
 });
 console.log(file,JSON.stringify(actual));assert.ok(actual.calls>0);assert.equal(actual.chart.estimated,true);assert.equal(actual.chart.v.length,2);assert.ok(Math.abs(actual.chart.v[0]+.9)<1e-8);assert.ok(Math.abs(actual.chart.v[1]-.79)<1e-8);assert.equal(actual.chart.sav[0],0);assert.match(actual.label,/Current tariff/);assert.deepEqual(errors,[]);
 await page.close();
 }
 await br.close();
})().catch(err=>{console.error(err);process.exit(1)});
