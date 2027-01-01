const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const pkg=(await import(process.env.CHROMIUM_MODULE || '@sparticuz/chromium')).default;
 const br=await chromium.launch({executablePath:await pkg.executablePath(),args:pkg.args,headless:true});
 try {
 for(const file of process.argv.slice(2)){
  const page=await br.newPage({viewport:{width:520,height:800},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.setContent('<html style="--ha-card-background:#1c1c1c;--primary-text-color:#eee;--secondary-text-color:#aaa"><body style="font:16px Arial"><div id="mount"></div></body></html>');
  await page.addScriptTag({path:path.resolve(file)});
  await page.evaluate(()=>{
    const el=document.createElement('powerloop-details-card');
    const config={type:'custom:powerloop-details-card',pv:'sensor.pv',grid:'sensor.grid',battery:'sensor.battery',pv_strings:[{entity:'sensor.str1',name:'String 1'},{entity:'sensor.str2',name:'String 2'}]};
    el.setConfig(config);
    document.querySelector('#mount').append(el);
    const t=Math.floor(Date.now()/3600000)*3600000-7200000;
    window.calls=[];window.historyRows={ 'sensor.pv':[{start:t,mean:null},{start:t+3600000,mean:0}], 'sensor.grid':[{start:t,mean:200},{start:t+3600000,mean:300}], 'sensor.battery':[{start:t,mean:0},{start:t+3600000,mean:0}], 'sensor.str2':[{start:t,mean:20},{start:t+3600000,mean:30}]};
    const states=Object.fromEntries(['pv','grid','battery','str1','str2'].map(k=>['sensor.'+k,{state:'0',attributes:{unit_of_measurement:'W'}}]));
    window.el=el; window.conf=config;
    el.hass={language:'de',states,config:{},themes:{darkMode:true},callWS:async req=>{ window.calls.push(req); return req.type==='recorder/statistics_during_period'?historyRows:{}; }};
  });
  await page.waitForTimeout(300);
  const a=await page.evaluate(()=>({
    calls:window.calls, pv:el._ser('sensor.pv'), chart:el._areaP.h24.names,
    battery:!!el.shadowRoot.getElementById('h24b'), all:el.shadowRoot.getElementById('h24').getAttribute('aria-label')
  }));
  await page.evaluate(()=>el.shadowRoot.querySelector('[data-p="ba"]').click());
  await page.waitForTimeout(250);
  const b=await page.evaluate(()=>({battery:!!(el._areaP && el._areaP.h24b), msg:el.shadowRoot.getElementById('h24b')?.parentElement.querySelector('.chmsg')?.textContent}));
  await page.evaluate(()=>el.shadowRoot.querySelector('[data-p="pv"]').click());
  await page.waitForTimeout(250);
  const c=await page.evaluate(()=>({names:el._areaP?.h24s?.names, sr:el.shadowRoot.getElementById('h24s').parentElement.querySelector('.sr').innerText}));
  console.log(file,JSON.stringify({a,b,c,errors}));
  assert.equal(a.calls.find(x=>x.type==='recorder/statistics_during_period').units?.power,'W');
  assert.equal(a.pv.length,1); assert.equal(a.pv[0][1],0);
  assert.strictEqual(a.battery,true); assert.strictEqual(b.battery,true); assert.strictEqual(b.msg,'');
  assert.deepEqual(c.names,['String 2']);assert.deepEqual(errors,[]);
  await page.close();
 }
 } finally {await br.close()}
})().catch(err=>{console.error(err);process.exit(1)});
