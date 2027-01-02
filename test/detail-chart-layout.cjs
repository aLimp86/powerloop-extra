const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const file=process.argv[2]||'dist/powerloop-extra.js';
const isBefore=process.env.DETAIL_BEFORE==='1';
(async()=>{
 const pkg=(await import(process.env.CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 const br=await chromium.launch({executablePath:await pkg.executablePath(),args:pkg.args,headless:true});
 try {
 for(const [w,light] of [[320,false],[390,false],[430,false],[800,false],[285,false],[390,true]]){
 const page=await br.newPage({viewport:{width:w,height:850},reducedMotion:'reduce'}), errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.setContent('<html style="--ha-card-background:'+(light?'#fff':'#292e38')+';--primary-text-color:'+(light?'#262933':'#ebedf2')+';--secondary-text-color:'+(light?'#666d79':'#a9b0ba')+';--divider-color:'+(light?'#dce0e5':'#3e4552')+';--primary-color:#7f9abb;--warning-color:#d6a957;--success-color:#76aa9d"><body style="margin:8px;font-family:Arial,sans-serif;background:'+(light?'#f0f1f3':'#1c2028')+'"><main style="width:100%;height:632px"></main></body></html>');
 await page.addScriptTag({path:path.resolve(file)});
 await page.evaluate(({light})=>{
 const state=(v,u)=>({state:String(v),attributes:{unit_of_measurement:u}});
 const cfg={type:'custom:powerloop-details-card',language:'de',pv:'sensor.pv',grid_import:'sensor.buy',grid_export:'sensor.sell',battery:'sensor.bat',load:'sensor.load',soc:'sensor.soc',battery_capacity:10,max_power:6000,pv_capacity_entity:'sensor.pv_capacity',charge_mode:'select.charge_mode',backup_mode:'select.backup_mode',price:.29,feed_in_price:.10,pv_strings:[{entity:'sensor.str1',name:'String 1'},{entity:'sensor.str2',name:'String 2'},{entity:'sensor.str3',name:'String 3'}],day:{pv:'sensor.pvd',grid:'sensor.buyd',feed:'sensor.selld',batt_charge:'sensor.chgd',batt_discharge:'sensor.disd',load:'sensor.loadd'}};
 const states={'sensor.pv':state(2600,'W'),'sensor.buy':state(0,'W'),'sensor.sell':state(650,'W'),'sensor.bat':state(-1000,'W'),'sensor.load':state(950,'W'),'sensor.str1':state(750,'W'),'sensor.str2':state(1000,'W'),'sensor.str3':state(850,'W'),'sensor.soc':state(62,'%'),'sensor.pvd':state(12,'kWh'),'sensor.buyd':state(3.2,'kWh'),'sensor.selld':state(2.4,'kWh'),'sensor.chgd':state(5.1,'kWh'),'sensor.disd':state(2,'kWh'),'sensor.loadd':state(9.7,'kWh')};
 states['sensor.pv_capacity']=state(8800,'W');states['select.charge_mode']={state:'battery_care',attributes:{options:['battery_care','fast_charge','weather_forecast']}};states['select.backup_mode']={state:'off',attributes:{options:['off','simple','on']}};
 const now=Date.now(),base=Math.floor(now/3600000)*3600000;
 const pv=[0,0,0,0,0,0,0,0,0,150,650,1600,3300,4800,3200,5100,4200,2900,1800,800,250,0,0,0];
 const buy=[550,400,320,350,480,250,600,1100,1500,600,200,0,0,0,0,0,0,0,0,150,450,2100,1800,950];
 const sell=[0,0,0,0,0,0,0,0,0,0,0,100,800,1700,800,2100,1800,1200,500,0,0,0,0,0];
 const batt=[500,300,200,200,380,300,550,450,0,0,-300,-750,-1700,-2500,-1400,-1200,0,0,200,550,600,700,400,500];
 const stock={'sensor.pv':pv,'sensor.buy':buy,'sensor.sell':sell,'sensor.bat':batt,'sensor.str1':pv.map((v,i)=>v*.34),'sensor.str2':pv.map((v,i)=>v*.39),'sensor.str3':pv.map((v,i)=>v*.27)};
 window.serviceCalls=[];
 const h={language:'de',states,config:{},themes:{darkMode:!light},callService:(...a)=>window.serviceCalls.push(a),callWS:async q=>{if(q.period!=='hour'||!q.types?.includes('mean'))return {};return Object.fromEntries(q.statistic_ids.map(id=>[id,(stock[id]||[]).map((mean,i)=>({start:base-(23-i)*3600000,mean})).filter((v,i)=>id!=='sensor.str2'||i!==14)]));}};
 const el=document.createElement('powerloop-details-card');el.setConfig(cfg);document.querySelector('main').append(el);el.hass=h;window.card=el;
 },{light});
 await page.waitForTimeout(300);
 const frames=[];
 for(const [tab,id] of [['all','h24'],['pv','h24s'],['nz','h24n'],['ba','h24b']]){
 const result=await page.evaluate(async({tab,id,isBefore})=>{
 const r=card.shadowRoot,btn=r.querySelector('#pseg button[data-p="'+tab+'"]');btn.click();await new Promise(r=>setTimeout(r,120));
 const canvas=r.getElementById(id),box=canvas.parentElement,pan=box.closest('.pan'),history=box.closest('.detail-history');
 const p=card._areaP[id];const rect=box.getBoundingClientRect(),ar=pan.getBoundingClientRect();
 const data=p.data.map(d=>({name:d.name,count:d.pts.length,min:Math.min(...d.pts.map(x=>x[1])),max:Math.max(...d.pts.map(x=>x[1]))}));
 const overlap=Array.from(pan.querySelectorAll('.allk,.pvtop,.ctl')).some(e=>{let b=e.getBoundingClientRect();return b.height>0&&rect.top<b.bottom-1&&rect.bottom>b.top+1&&rect.left<b.right-1&&rect.right>b.left+1});
 const values=pan.querySelector('.detail-values')?.getBoundingClientRect();const cardRect=r.querySelector('ha-card').getBoundingClientRect();const fr=history?.getBoundingClientRect();const pos = {w:rect.width,h:rect.height,frame:fr?[fr.left-cardRect.left,fr.top-cardRect.top,fr.width,fr.height]:null,contained:rect.top>=ar.top&&rect.bottom<=ar.bottom+2,valuesVisible:!values||values.bottom<=cardRect.bottom+2,overlap};
 canvas.focus();canvas.dispatchEvent(new KeyboardEvent('keydown',{key:'Home',bubbles:true}));const home=!!box.querySelector('.chtip.on')&&box.querySelector('.chtip .ctt').textContent;const htime=card._areaT[id];canvas.dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true}));const end=card._areaT[id];canvas.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));const hide=!box.querySelector('.chtip.on');
 canvas.dispatchEvent(new PointerEvent('pointerdown',{clientX:rect.left+rect.width/2,clientY:rect.top+rect.height/2,pointerType:'touch',bubbles:true}));const pointer=!!box.querySelector('.chtip.on');canvas.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true}));canvas.blur();
 let modes=true,modeLayout=null;if(tab==='ba'){
  const ctl=r.getElementById('alg'),bkp=r.getElementById('bkp'),selected=g=>[...g.querySelectorAll('[role=radio][aria-checked="true"]')];
  const a=ctl.getBoundingClientRect(),b=bkp.getBoundingClientRect(),wr=ctl.closest('.battery-modes').getBoundingClientRect();
  const labels=[...ctl.querySelectorAll('button'),...bkp.querySelectorAll('button')];
  modeLayout={sideBySide:a.left<b.left&&Math.abs(a.top-b.top)<2,fits:labels.every(x=>x.scrollWidth<=x.clientWidth+1),within:a.right<=wr.right+1&&b.right<=wr.right+1,fonts:labels.map(x=>parseFloat(getComputedStyle(x).fontSize)),reference:parseFloat(getComputedStyle(r.querySelector("#pseg button")).fontSize),groups:[ctl.clientWidth,bkp.clientWidth],heights:labels.map(x=>Math.round(x.getBoundingClientRect().height))};
  modes=ctl.querySelectorAll('button').length===3&&bkp.querySelectorAll('button').length===3&&selected(ctl).length===1&&selected(bkp).length===1&&modeLayout.fits&&modeLayout.within;
  const sizeMatch=(group)=>Array.from(group.querySelectorAll('button')).every(btn=>{const font=parseFloat(getComputedStyle(btn).fontSize);return group.clientWidth>150?Math.abs(font-modeLayout.reference)<.1:font<=modeLayout.reference+.1;});
  modes=modes&&sizeMatch(ctl)&&sizeMatch(bkp)&&modeLayout.heights.every(h=>h===40);
  const echo=(entity,value)=>{const h=card._h;card.hass={...h,states:{...h.states,[entity]:{...h.states[entity],state:value}}};};
  const isPending=(g,value)=>g.getAttribute('aria-busy')==='true'&&g.querySelector('button.mode-pending')?.dataset.v===value;
  const count=window.serviceCalls.length;selected(ctl)[0].click();modes=modes&&window.serviceCalls.length===count;
  ctl.querySelector('button[data-v=fast_charge]').click();await Promise.resolve();
  modes=modes&&window.serviceCalls.at(-1)?.[2]?.option==='fast_charge'&&selected(ctl).length===1&&selected(ctl)[0].dataset.v==='battery_care'&&isPending(ctl,'fast_charge');
  echo('select.charge_mode','fast_charge');await new Promise(r=>requestAnimationFrame(r));
  modes=modes&&selected(ctl).length===1&&selected(ctl)[0].dataset.v==='fast_charge'&&!ctl.hasAttribute('aria-busy');
  const originalConfirm=window.confirm;let prompted=false;window.confirm=()=>{prompted=true;return false;};const oldCount=window.serviceCalls.length;
  bkp.querySelector('button[data-v=simple]').click();modes=modes&&prompted&&window.serviceCalls.length===oldCount&&selected(bkp)[0].dataset.v==='off'&&!bkp.hasAttribute('aria-busy');
  window.confirm=()=>true;bkp.querySelector('button[data-v=simple]').click();await Promise.resolve();window.confirm=originalConfirm;
  modes=modes&&window.serviceCalls.at(-1)?.[2]?.option==='simple'&&selected(bkp)[0].dataset.v==='off'&&isPending(bkp,'simple');
  echo('select.backup_mode','simple');await new Promise(r=>requestAnimationFrame(r));
  modes=modes&&selected(bkp).length===1&&selected(bkp)[0].dataset.v==='simple'&&!bkp.hasAttribute('aria-busy');
  // A touch gesture previews without writing, then commits once on release.
  const from=selected(ctl)[0],to=ctl.querySelector('button[data-v=weather_forecast]'),fr=from.getBoundingClientRect(),tr=to.getBoundingClientRect();
  const x=fr.left+fr.width/2,y=fr.top+fr.height/2,tx=tr.left+tr.width/2;
  const pe=(type,xx,yy)=>new PointerEvent(type,{bubbles:true,cancelable:true,pointerType:'touch',pointerId:53,isPrimary:true,clientX:xx,clientY:yy});
  const swipeCalls=window.serviceCalls.length;
  from.dispatchEvent(pe('pointerdown',x,y));window.dispatchEvent(pe('pointermove',tx,y));
  modes=modes&&ctl.classList.contains('pl-dragging')&&window.serviceCalls.length===swipeCalls&&selected(ctl)[0].dataset.v==='fast_charge';
  window.dispatchEvent(pe('pointerup',tx,y));await Promise.resolve();
  modes=modes&&window.serviceCalls.length===swipeCalls+1&&window.serviceCalls.at(-1)?.[2]?.option==='weather_forecast'&&selected(ctl)[0].dataset.v==='fast_charge'&&isPending(ctl,'weather_forecast');
  echo('select.charge_mode','weather_forecast');await new Promise(r=>requestAnimationFrame(r));
  modes=modes&&selected(ctl).length===1&&selected(ctl)[0].dataset.v==='weather_forecast'&&!ctl.hasAttribute('aria-busy')&&!!ctl.querySelector('.pl-thumb-ready');
  // The cancel path never writes to the device.
  const fs=selected(ctl)[0],ts=ctl.querySelector('button[data-v=battery_care]'),b1=fs.getBoundingClientRect(),b2=ts.getBoundingClientRect();const beforeCancel=window.serviceCalls.length;
  fs.dispatchEvent(pe('pointerdown',b1.left+b1.width/2,b1.top+b1.height/2));window.dispatchEvent(pe('pointermove',b2.left+b2.width/2,b1.top+b1.height/2));window.dispatchEvent(pe('pointercancel',b2.left+b2.width/2,b1.top+b1.height/2));
  modes=modes&&window.serviceCalls.length===beforeCancel&&selected(ctl)[0].dataset.v==='weather_forecast'&&!ctl.hasAttribute('aria-busy');
  // Rejecting a service leaves the last real state selected.
  const h=card._h;card.hass={...h,callService:async()=>{throw new Error('test rejection');}};
  ctl.querySelector('button[data-v=battery_care]').click();await Promise.resolve();await Promise.resolve();
  modes=modes&&selected(ctl)[0].dataset.v==='weather_forecast'&&!ctl.hasAttribute('aria-busy')&&!ctl.querySelector('.mode-pending');
  card.hass=h;
  // Simulate the pending timeout without waiting 12 seconds.
  const origTimeout=window.setTimeout;window.setTimeout=(fn,ms,...args)=>origTimeout(fn,ms===12000?20:ms,...args);
  ctl.querySelector('button[data-v=battery_care]').click();window.setTimeout=origTimeout;await new Promise(r=>origTimeout(r,45));
  modes=modes&&selected(ctl)[0].dataset.v==='weather_forecast'&&!ctl.hasAttribute('aria-busy')&&!ctl.querySelector('.mode-pending');
  for(const g of [ctl,bkp]){const a=selected(g)[0].getBoundingClientRect(),t=g.querySelector('.pl-thumb-ready').getBoundingClientRect();modes=modes&&Math.abs(a.width-t.width)<=1.5&&Math.abs(a.left-t.left)<=1.5;}

 }
 const status=pan.querySelector('.ph .pn')?.textContent;const hero=pan.querySelector('.pvtop .big2')?.textContent;const subtitle=pan.querySelector('.pvtop .bsub')?.textContent;const heading=pan.querySelector('.ph .pt')?.textContent;const legend=!!history?.querySelector('.detail-legend');const framed=!!history&&parseFloat(getComputedStyle(history).borderLeftWidth)>0&&parseFloat(getComputedStyle(history).borderTopLeftRadius)>0;
 const sr=!!box.querySelector('.sr table');return {modes,modeLayout,framed,hero,status,subtitle,heading,data,home:!!home,end:end>htime,hide,pointer,sr,legend,pos,aria:canvas.getAttribute('aria-label')?.length>20,scroll:document.documentElement.scrollWidth,inner:innerWidth};
 },{tab,id,isBefore});
 console.log(w,light,tab,JSON.stringify(result));
 assert.equal(result.data.length,tab==='all'||tab==='pv'?3:tab==='nz'?2:1);assert.ok(result.modes&&result.home&&result.end&&result.hide&&result.pointer&&result.sr&&result.aria);assert.equal(result.scroll,result.inner);
 if(!isBefore){if(tab==='ba'&&[390,430].includes(w))assert.ok(result.modeLayout.sideBySide,JSON.stringify(result.modeLayout));if(tab==='ba'&&w===285)assert.equal(result.modeLayout.sideBySide,false);frames.push(result.pos.frame);if(tab==='all'){assert.equal(result.heading,'HAUSVERBRAUCH');assert.equal(result.status,'LIVE');assert.match(result.hero,/950\s*W/);}if(tab==='pv'||tab==='nz'||tab==='all')assert.equal(result.subtitle,'');else assert.ok(!result.subtitle.startsWith('von '));assert.ok(!result.legend&&result.framed&&result.pos.contained&&result.pos.valuesVisible&&!result.pos.overlap&&result.pos.h>=120,JSON.stringify(result));}
 if(process.env.DETAIL_PREVIEW_DIR)await page.locator('powerloop-details-card').screenshot({path:path.join(process.env.DETAIL_PREVIEW_DIR,(isBefore?'before':'after')+'-'+w+'-'+(light?'light':'dark')+'-'+tab+'.png')});
 }
 if(!isBefore){
  for(const frame of frames.slice(1))assert.ok(frame.every((v,i)=>Math.abs(v-frames[0][i])<1.6),JSON.stringify({w,frames}));
  if(w===430&&!light){
   const unbounded=await page.evaluate(()=>{
    const r=card.shadowRoot,h=card._h,states={...h.states,'sensor.load':{state:'12500',attributes:{unit_of_measurement:'W'}},'sensor.buy':{state:'12500',attributes:{unit_of_measurement:'W'}}};
    card.hass={...h,states};card._read();card._ui();
    const res=[r.getElementById('a7').textContent,r.getElementById('nzBig').textContent,r.getElementById('nzSub').textContent,r.getElementById('pvSub').textContent];
    card.hass=h;card._read();card._ui();return res;
   });assert.match(unbounded[0],/12,5kW/);assert.match(unbounded[1],/12,5kW/);assert.deepEqual(unbounded.slice(2),['','']);
   await page.emulateMedia({reducedMotion:'no-preference'});
   const pillMotion=await page.evaluate(async()=>{
    const r=card.shadowRoot,ctl=r.getElementById('alg'),from=ctl.querySelector('button[aria-checked="true"]'),target=ctl.querySelector('button[data-v=battery_care]');
    const before=ctl.querySelector('.pl-thumb').getBoundingClientRect();
    target.click();await Promise.resolve();const waiting=from.getAttribute('aria-checked')==='true'&&target.classList.contains('mode-pending')&&getComputedStyle(target).animationName==='pl-mode-pulse';
    const h=card._h;card.hass={...h,states:{...h.states,'select.charge_mode':{...h.states['select.charge_mode'],state:'battery_care'}}};
    await new Promise(r=>setTimeout(r,80));const mid=ctl.querySelector('.pl-thumb').getBoundingClientRect();
    await new Promise(r=>setTimeout(r,600));const end=ctl.querySelector('.pl-thumb').getBoundingClientRect(),sel=ctl.querySelector('button[aria-checked="true"]').getBoundingClientRect();
    return {waiting,moved:Math.abs(before.left-mid.left)>1,aligned:Math.abs(end.left-sel.left)<1.5&&Math.abs(end.width-sel.width)<1.5,confirmed:!ctl.hasAttribute('aria-busy')&&ctl.querySelector('button[aria-checked="true"]').dataset.v==='battery_care'};
   });console.log('pill motion',pillMotion);assert.ok(Object.values(pillMotion).every(Boolean),JSON.stringify(pillMotion));
   const motion=await page.evaluate(async()=>{
    const r=card.shadowRoot,select=t=>r.querySelector('#pseg button[data-p="'+t+'"]').click(),cv=r.getElementById('h24');
    select('all');const initial=!!card._areaA.h24,start=cv.toDataURL();await new Promise(r=>setTimeout(r,150));const mid=cv.toDataURL(),running=!!card._areaA.h24;
    await new Promise(r=>setTimeout(r,480));const done=cv.toDataURL(),finished=!card._areaA.h24;
    select('pv');await new Promise(r=>setTimeout(r,50));select('nz');const oldStopped=!card._areaA.h24s;await new Promise(r=>setTimeout(r,550));
    return {initial,running,changed:start!==mid&&mid!==done,finished,oldStopped,finalStopped:!card._areaA.h24n};
   });console.log('motion',motion);assert.ok(Object.values(motion).every(Boolean),JSON.stringify(motion));
   await page.emulateMedia({reducedMotion:'reduce'});const reduced=await page.evaluate(()=>{card.shadowRoot.querySelector('#pseg button[data-p="ba"]').click();return !card._areaA.h24b});assert.equal(reduced,true);
  }
 }
 assert.deepEqual(errors,[]);await page.close();
 }
 }finally{await br.close()}
})().catch(err=>{console.error(err);process.exit(1)});
