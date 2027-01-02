const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const pkg=(await import(process.env.CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 const br=await chromium.launch({executablePath:await pkg.executablePath(),args:pkg.args,headless:true});
 try {
 for(const width of [285,390,430,800]){
  const page=await br.newPage({viewport:{width,height:1100},reducedMotion:'reduce'}), errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.setContent('<html style="--ha-card-background:#292f39;--primary-text-color:#eee;--secondary-text-color:#adb4c1"><body style="margin:8px;background:#1e2129;font-family:Arial,sans-serif"><main></main></body></html>');
  await page.addScriptTag({path:path.resolve(process.argv[2]||'dist/powerloop-extra.js')});
  const result=await page.evaluate(async()=>{
    const ent=(v,u)=>({state:String(v),attributes:{unit_of_measurement:u}});
    const days={pv:'sensor.pvd',grid:'sensor.buyd',feed:'sensor.selld',load:'sensor.loadd'};
    const states={'sensor.pv':ent(2000,'W'),'sensor.buy':ent(1100,'W'),'sensor.sell':ent(200,'W'),'sensor.load':ent(2900,'W'),'sensor.pvd':ent(10,'kWh'),'sensor.buyd':ent(6,'kWh'),'sensor.selld':ent(2,'kWh'),'sensor.loadd':ent(14,'kWh')};
    const year={pv:'sensor.py',buy:'sensor.by',sell:'sensor.sy',start_year:2023};
    for(const id of [year.pv,year.buy,year.sell])states[id]=ent(0,'kWh');
    const history=async q=>Object.fromEntries((q.statistic_ids||[]).map(id=>[id,q.period==='month'&&[year.pv,year.buy,year.sell].includes(id)?[{start:Date.parse('2023-09-01T00:00:00Z'),change:({'sensor.py':1000,'sensor.by':200,'sensor.sy':200})[id]}]:[]]));
    const hass={language:'de',states,config:{},themes:{darkMode:true},callWS:history};
    const mount=(tag,cfg)=>{const a=document.createElement(tag);a.setConfig({type:'custom:'+tag,language:'de',...cfg});document.querySelector('main').append(a);a.hass=hass;return a;};
    const cfg={pv:'sensor.pv',grid_import:'sensor.buy',grid_export:'sensor.sell',load:'sensor.load',price:0.29,feed_in_price:.10,day:days,month:days,year};
    const money=mount('powerloop-money-card',cfg);
    const details=mount('powerloop-details-card',cfg);
    details.shadowRoot.querySelector('#pseg button[data-p="nz"]')?.click();
    const tech=mount('powerloop-tech-card',{year,commissioned:'2023-09-01',cost:14000,price:.29,feed_in_price:.1});
    await tech._year(false);await new Promise(r=>setTimeout(r,200));
    tech.shadowRoot.querySelector('#tseg button[data-t="cost"]')?.click();
    const get=(el,id)=>el.shadowRoot.getElementById(id);
    const check=(el,id,energyId=id+'U')=>{
      const v=get(el,id),u=get(el,energyId),row=v.parentElement,a=u.getBoundingClientRect(),b=v.getBoundingClientRect(),r=row.getBoundingClientRect(),lbl=row.querySelector('.l').getBoundingClientRect();
      return {id,text:u.textContent+' | '+v.textContent,visible:!!u.textContent&&a.width>0,sameRow:Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top),left:a.right<=b.left+1,noOverflow:a.left>=r.left-1&&b.right<=r.right+1&&lbl.right<=r.right+1&&(Math.max(a.top,lbl.top)>=Math.min(a.bottom,lbl.bottom)||lbl.right<=a.left+1)};
    };
    const checks=[];
    for(const km of ['live','day','month']){money._km=km;money._read();money._ui();await new Promise(r=>requestAnimationFrame(r));checks.push(...['kSav','kFee','kCst'].map(id=>({period:km,...check(money,id)})));}
    checks.push(...['tkSaved','tkFeed'].map(id=>check(tech,id)));
    checks.push(check(details,'nzC','nzD'),check(details,'nzE','nzF'));
    money._km='live';money._read();money._ui();
    return {checks,scroll:document.documentElement.scrollWidth,viewport:innerWidth};
  });
  console.log(width,JSON.stringify(result));
  assert.equal(result.checks.length,13);for(const row of result.checks){assert.ok(row.visible,JSON.stringify(row));assert.ok(row.sameRow&&row.left&&row.noOverflow,JSON.stringify(row));}
  assert.equal(result.scroll,result.viewport);assert.deepEqual(errors,[]);
  if(process.env.MONEY_PREVIEW_DIR)await page.locator('powerloop-money-card').screenshot({path:path.join(process.env.MONEY_PREVIEW_DIR,'money-'+width+'.png')});
  await page.close();
 }
 }finally{await br.close()}
})().catch(err=>{console.error(err);process.exit(1)});
