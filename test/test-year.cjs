const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
(async()=>{
 const pkg=(await import(process.env.CHROMIUM_MODULE || '@sparticuz/chromium')).default;
 const br=await chromium.launch({executablePath:await pkg.executablePath(),args:pkg.args,headless:true});
 const main=fs.readFileSync(path.resolve('../powerloop-card/dist/powerloop-card.js'),'utf8');
 const allocate=main.slice(main.indexOf('function allocateLoad('),main.indexOf('const fr = '));
 try {
 for(const file of process.argv.slice(2)){
  const page=await br.newPage({viewport:{width:520,height:800},timezoneId:'Europe/Berlin'});
  await page.clock.setFixedTime(new Date('2027-07-03T10:00:00Z'));
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.setContent('<html style="--ha-card-background:#1c1c1c;--primary-text-color:#eee;--secondary-text-color:#aaa"><body><div id="mount"></div></body></html>');
  const source=fs.readFileSync(path.resolve(file),'utf8');
  if(!source.includes('function allocateLoad(')) await page.addScriptTag({content:allocate});
  await page.addScriptTag({path:path.resolve(file)});
  await page.evaluate(()=>{
    const ids=['pv','buy','sell','charge','discharge'].map(k=>'sensor.'+k);
    const el=document.createElement('powerloop-year-card');
    const config={type:'custom:powerloop-year-card',year:{pv:['sensor.pv','sensor.pv'],buy:ids[1],sell:ids[2],charge:ids[3],discharge:ids[4],start_year:2026}};
    document.querySelector('#mount').append(el);
    el.setConfig(config);
    window.el=el; window.calls=[];
    const values=[10,4,2,3,1];
    const states=Object.fromEntries(ids.map((id,i)=>[id,{state:'0',attributes:{unit_of_measurement:i===0?'Wh':'kWh'}}]));
    window.fixture=function(req){
      window.calls.push(req); const from=new Date(req.start_time), end=new Date(req.end_time);
      if(req.type!=='recorder/statistics_during_period'||req.period==='hour')return {};
      const dates=[];
      for(let d=new Date(from);d<end;req.period==='month'?d.setMonth(d.getMonth()+1):d.setDate(d.getDate()+1)) dates.push(new Date(d));
      return Object.fromEntries(ids.map((id,i)=>[id,dates.flatMap(d=>{
         let n=values[i];
         if(req.period==='month'&&d.getMonth()===6)n=1000; // must be excluded in current month
         if(req.period==='day'&&d.getMonth()===6&&d.getDate()===3)n=d.getFullYear()===2027?2:100;
         if(i===0)n*=1000;
         const start=i===0?String(+d):i===1?d.toISOString():+d;
         return [{start,change:n}];
      })]));
    };
    el.hass={language:'de',states,config:{},themes:{darkMode:true},callWS:async req=>window.fixture(req)};
  });
  await page.waitForTimeout(500);
  const a=await page.evaluate(()=>({invalid:el._invalid,Y:el._Y,summary:el.shadowRoot.getElementById('ys')?.textContent,calls:window.calls}));
  console.log(file,JSON.stringify({invalid:a.invalid,pv:a.Y?.pv,flow:a.Y?.__flow,summary:a.summary,calls:a.calls.map(x=>[x.period,x.statistic_ids?.length]),errors}));
  assert.equal(a.invalid,false);
  assert.equal(a.Y.pv.ytd,82); assert.equal(a.Y.pv.closed,80); assert.equal(a.Y.pv.yr[2026].closed,80);
  assert.equal(a.Y.pv.m2[6],22); assert.equal(a.Y.buy.ytd,34);
  assert.equal(a.Y.__hasCurrent,true); assert.equal(a.Y.__hasTotal,true);
  assert.equal(a.Y.__chg,26); assert.equal(a.Y.__dis,10);
  assert.equal(a.Y.__totalChg,26+11*3+30*3+100);
  assert.equal(a.Y.__flow.pv, 40);
  assert.match(a.summary,/BIS GESTERN80kWh/);
  assert.match(a.summary,/GEGENÜBER 2026/);
  assert.ok(a.calls.slice(0,3).every(x=>x.statistic_ids?.length===5));
  assert.deepEqual(errors,[]);
  // New independent card with no recorded rows uses a separate statistics id.
  await page.evaluate(()=>{
    const blank=document.createElement('powerloop-year-card');blank.setConfig({type:'custom:powerloop-year-card',year:{pv:'sensor.blank',start_year:2090}});
    document.querySelector('#mount').append(blank);blank.hass={language:'de',states:{},config:{},themes:{darkMode:true},callWS:async()=>({'sensor.blank':[{start:+new Date(2027,6,1),change:null},{start:+new Date(2027,6,2),change:'bad'},{start:'invalid',change:5}]})};window.blank=blank;
  });
  await page.waitForTimeout(500);
  const b=await page.evaluate(()=>({invalid:blank._invalid,Y:blank._Y,summary:blank.shadowRoot.getElementById('ys')?.textContent,label:blank.shadowRoot.getElementById('yl')?.textContent}));
  console.log(file,'missing',JSON.stringify({b,errors}));
  assert.equal(b.invalid,false);assert.equal(b.Y.__hasTotal,false);assert.match(b.summary,/BIS GESTERN–/);assert.match(b.summary,/ERWARTET–/);assert.match(b.label,/noch keine Daten/i);assert.deepEqual(errors,[]);
  await page.evaluate(()=>{
    const partial=document.createElement('powerloop-year-card');
    partial.setConfig({type:'custom:powerloop-year-card',year:{pv:'sensor.partial',start_year:2026}});
    document.querySelector('#mount').append(partial);
    partial.hass={language:'de',states:{},config:{},themes:{darkMode:true},callWS:async req=>({'sensor.partial':req.period==='month'?[{start:+new Date(2026,8,1),change:10},{start:+new Date(2027,0,1),change:0}]:[]})};window.partial=partial;partial.scrollIntoView();
  });
  await page.waitForTimeout(500);
  const c=await page.evaluate(()=>({Y:partial._Y,summary:partial.shadowRoot.getElementById('ys')?.textContent,label:partial.shadowRoot.getElementById('yl')?.textContent}));
  assert.equal(c.Y.__hasTotal,true);assert.equal(c.Y.__techCoverage['sensor.partial'],'2026-09');
  assert.match(c.summary,/ERWARTET–/);assert.match(c.summary,/GESAMTJAHR–/);assert.match(c.label,/Monat 9/);
  assert.deepEqual(errors,[]);
  console.log(file,'partial',c.summary,c.label);
  await page.close();
 }
 } finally {await br.close()}
})().catch(err=>{console.error(err);process.exit(1)});
