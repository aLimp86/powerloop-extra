const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const pkg=(await import(process.env.CHROMIUM_MODULE || '@sparticuz/chromium')).default;
 const br=await chromium.launch({executablePath:await pkg.executablePath(),args:pkg.args,headless:true});
 for(const file of process.argv.slice(2)){
 const page=await br.newPage({viewport:{width:520,height:800}});
 await page.setContent('<html><body></body></html>'); await page.addScriptTag({path:path.resolve(file)});
 const actual=await page.evaluate(async()=>{
  const el=document.createElement('powerloop-money-card');
  const N=Date; let now='2024-03-31T12:00:00Z'; window.Date=class extends N{constructor(...a){super(...(a.length?a:[now]));}static now(){return +new N(now);}};
  el._c={cost_saved_month:'sensor.sav',feed_in_month:'sensor.fee',month:{grid:'sensor.grid'},cost_saved_year:'sensor.ysav',feed_in_year:'sensor.yfee',year:{buy:'sensor.ygrid'}};
  el._h={states:{'sensor.grid':{attributes:{unit_of_measurement:'Wh'}}}};
  el._d={price:.3,hasPrice:true};el._Y={buy:{yr:{2023:{ytd:1},2022:{ytd:2}}}};
  el._ui=()=>{};let calls=[];
  el._valsAt=async (ids,times)=>{calls.push(times.map(x=>x.toISOString()));return times.map(()=>({v:{'sensor.grid':2000,'sensor.sav':1,'sensor.fee':2}}));};
  await el._cmpFetch('month');const grid=el._cmpC.prev.grd;
  now='2024-02-29T12:00:00Z'; await el._cmpFetch('year'); window.Date=N;
  return {calls,grid};
 });
 console.log(file, actual);assert.deepEqual(actual.calls,[['2024-02-29T12:00:00.000Z','2023-03-31T12:00:00.000Z'],['2023-02-28T12:00:00.000Z','2022-02-28T12:00:00.000Z']]);assert.equal(actual.grid,.6);
 await page.close();
 }
 await br.close();
})().catch(err=>{console.error(err);process.exit(1)});
