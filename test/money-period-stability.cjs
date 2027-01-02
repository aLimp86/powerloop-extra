const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const pkg=(await import(process.env.CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 const br=await chromium.launch({executablePath:await pkg.executablePath(),args:pkg.args,headless:true});
 try {
 for(const [width,language] of [[285,'de'],[390,'de'],[430,'de'],[800,'de'],[390,'en']]){
  const page=await br.newPage({viewport:{width,height:900},reducedMotion:'reduce'}), errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.setContent('<html style="--ha-card-background:#292f39;--primary-text-color:#eee;--secondary-text-color:#adb4c1"><body style="margin:8px;font-family:Arial,sans-serif;background:#1f242d"><main></main></body></html>');
  await page.addScriptTag({path:path.resolve(process.argv[2]||'dist/powerloop-extra.js')});
  const result=await page.evaluate(async({language})=>{
    const ent=(v,u)=>({state:String(v),attributes:{unit_of_measurement:u}});
    const cfg={type:'custom:powerloop-money-card',language,pv:'sensor.pv',grid_import:'sensor.buy',grid_export:'sensor.sell',load:'sensor.load',price:.29,feed_in_price:.10,day:{pv:'sensor.pvd',grid:'sensor.buyd',feed:'sensor.selld',load:'sensor.loadd'},month:{pv:'sensor.pvm',grid:'sensor.buym',feed:'sensor.sellm',load:'sensor.loadm'}};
    const states={'sensor.pv':ent(2000,'W'),'sensor.buy':ent(1100,'W'),'sensor.sell':ent(200,'W'),'sensor.load':ent(2900,'W'),'sensor.pvd':ent(10,'kWh'),'sensor.buyd':ent(6,'kWh'),'sensor.selld':ent(2,'kWh'),'sensor.loadd':ent(14,'kWh'),'sensor.pvm':ent(400,'kWh'),'sensor.buym':ent(350,'kWh'),'sensor.sellm':ent(200,'kWh'),'sensor.loadm':ent(550,'kWh')};
    for(const [suffix,sv,fe] of [['now',0.52,0.02],['day',5.87,1.08],['month',156.35,45.22],['year',2100.45,430.45],['total',12345.99,3650.11]]){
     cfg['cost_saved_'+suffix]='sensor.sav_'+suffix;cfg['feed_in_'+suffix]='sensor.feed_'+suffix;
     states['sensor.sav_'+suffix]=ent(sv,suffix==='now'?'EUR/h':'EUR');states['sensor.feed_'+suffix]=ent(fe,suffix==='now'?'EUR/h':'EUR');
    }
    const hass={language,states,config:{},themes:{darkMode:true},callWS:async()=>({})};
    const el=document.createElement('powerloop-money-card');el.setConfig(cfg);document.querySelector('main').append(el);el.hass=hass;
    await new Promise(r=>setTimeout(r,150));
    const r=el.shadowRoot,positions=[];
    const rect=sel=>r.querySelector(sel).getBoundingClientRect();
    const geometry=(period,stage)=>{const labels=[...r.querySelectorAll('.kstats .cmp .lb')].map(lb=>{const amount=lb.parentElement.querySelector('b'),unit=lb.parentElement.querySelector('small');const b=amount.getBoundingClientRect(),l=lb.getBoundingClientRect(),u=unit.getBoundingClientRect();return {style:getComputedStyle(lb).display,baseline:getComputedStyle(lb).verticalAlign,sameLine:Math.abs(l.top-b.top)<=1.5&&Math.abs(u.top-b.top)<=1.5,delta:l.top-b.top};});const a=rect('ha-card'),k=rect('.kchart'),t=rect('#kseg'),h=rect('.khead'),s=[...r.querySelectorAll('.kstats .kst')].map(e=>{let b=e.getBoundingClientRect();return [Math.round(b.top-a.top),Math.round(b.height)]});return {period,stage,card:a.height,chartY:k.top-a.top,chartH:k.height,tabsY:t.top-a.top,headH:h.height,rows:s,labels,scroll:document.documentElement.scrollWidth,viewport:innerWidth};}
    for(const km of ['live','day','month','year','gesamt']){
     r.querySelector('#kseg button[data-k="'+km+'"]').click();el._km=km;el._read();el._ui();await new Promise(r=>requestAnimationFrame(r));
     el._cmpC=null;el._kcD=null;el._cmpRender();positions.push(geometry(km,'loading'));
     // Actual render path, with simulated historical comparison responses.
     if(km==='gesamt')el._kcD={km,v:[20,40],lb:['2025','2026'],sav:[2450,2340],fee:[450,439],grd:[2000,2340]};
     else el._cmpC={km,prev:{sav:.12,fee:.01,grd:.1},y1:{sav:.31,fee:.005,grd:.05}};
     el._cmpRender();if(km==='year')el._kcEstimateLabel();
     await new Promise(r=>requestAnimationFrame(r));positions.push(geometry(km,'ready'));
    }
    return positions;
  },{language});
  console.log(width,language,JSON.stringify(result));assert.deepEqual(errors,[]);
  if(process.env.STABILITY_BEFORE!=='1'){
   const first=result[0];
   for(const p of result){
    for(const key of ['card','chartY','chartH','tabsY','headH'])assert.ok(Math.abs(p[key]-first[key])<=1.5,JSON.stringify({width,language,key,first,p}));
    assert.equal(p.scroll,p.viewport);for(const l of p.labels)assert.equal(l.style,'inline');if(width>=390&&p.stage==='ready'&&p.period==='live')assert.ok(p.labels.length>0&&p.labels.every(l=>l.sameLine),JSON.stringify({width,language,labels:p.labels}));
   }
  }
  if(process.env.MONEY_PERIOD_PREVIEW_DIR)await page.locator('powerloop-money-card').screenshot({path:path.join(process.env.MONEY_PERIOD_PREVIEW_DIR,'money-'+width+'-'+language+'.png')});await page.close();
 }
 }finally{await br.close()}
})().catch(err=>{console.error(err);process.exit(1)});
