const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async () => {
  const pkg = (await import(process.env.CHROMIUM_MODULE || '@sparticuz/chromium')).default;
  const br = await chromium.launch({ executablePath: await pkg.executablePath(), args: pkg.args, headless: true });
  for (const file of process.argv.slice(2)) for (const reducedMotion of ['no-preference', 'reduce']) {
    const page = await br.newPage({ viewport: { width: 390, height: 844 }, reducedMotion });
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    await page.setContent('<html style="--ha-card-background:#e9edf4;--primary-text-color:#303641;--secondary-text-color:#48556c;--primary-color:#456789"><body style="font:16px Arial"><main></main></body></html>');
    await page.addScriptTag({ path: path.resolve(file) });
    await page.evaluate(() => {
      const el = window.card = document.createElement('powerloop-consumer-card');
      el.setConfig({ type:'custom:powerloop-consumer-card', devices:[{name:'Grundverbrauch',entity:'sensor.first'},{name:'Computer',entity:'sensor.second'}] });
      document.querySelector('main').append(el);
      const n = Date.now(), states = Object.fromEntries(['sensor.first','sensor.second'].map((id,i)=>[id,{state:String(400-i*100),attributes:{unit_of_measurement:'W'}}]));
      window.requests = [];
      window.hassMock = { language:'de',states,config:{},themes:{darkMode:false},callWS:req=>new Promise(resolve=> {
        const id=req.statistic_ids?.[0];
        if (!id) { resolve({});return; }
        window.requests.push({req,resolve:()=>{const start=Date.parse(req.start_time);resolve({[id]:Array.from({length:288},(_,i)=>({start:start+(n-start)*i/288,mean:200+(id==='sensor.first'?100:0)+70*Math.sin(i/15)+15*Math.sin(i*2)}))});}});
      }) };
      el.hass=window.hassMock;
      window.clickRow=id=>el.shadowRoot.querySelector('[data-entity="'+id+'"]').click();
      window.clickRange=id=>el.shadowRoot.querySelector('[data-r="'+id+'"]').click();
      window.measure=()=>{ const rect=el.shadowRoot.querySelector('[data-cons-reveal]');return { a:el._consReveal?.start??null, pending:!!el._consRevealPending, ratio:rect?Number(rect.getAttribute('width'))/Number(rect.dataset.consReveal):1, name:el.shadowRoot.getElementById('ccn').textContent, hasPath:!!el.shadowRoot.querySelector('#ccs path'), clip:el.shadowRoot.querySelector('#ccs g[clip-path]')?.getAttribute('clip-path') }; };
    });
    const m=()=>page.evaluate(()=>window.measure());
    const pause=ms=>page.waitForTimeout(ms);
    await page.waitForFunction(()=>window.requests.length===1);
    assert.equal((await m()).hasPath,false);
    await page.evaluate(()=>window.requests[0].resolve());
    await page.waitForFunction(()=>window.measure().hasPath);
    const first=await m();
    if(reducedMotion==='reduce'){
      assert.equal(first.a,null);assert.equal(first.ratio,1);
    }else{
      assert.ok(first.a!==null&&first.ratio<1);assert.equal(first.clip,'url(#cc-reveal)');
      await pause(120);await page.evaluate(()=>new Promise(r=>requestAnimationFrame(r)));const middle=await m();assert.ok(middle.ratio>first.ratio&&middle.ratio<1);
      // The exact same animation should keep advancing across an ordinary HA update.
      await page.evaluate(()=>{window.card.hass={...window.hassMock,states:{...window.hassMock.states,'sensor.first':{state:'420',attributes:{unit_of_measurement:'W'}}}}});
      const updated=await m();assert.equal(updated.a,first.a);assert.ok(updated.ratio>=middle.ratio-0.01);
      await pause(620);await page.evaluate(()=>new Promise(r=>requestAnimationFrame(r)));assert.equal((await m()).a,null);assert.equal((await m()).ratio,1);
    }
    await page.evaluate(()=>window.clickRow('sensor.second'));
    await page.waitForFunction(()=>window.requests.length===2);
    assert.ok(!(await m()).hasPath);
    await page.evaluate(()=>window.requests[1].resolve());
    await page.waitForFunction(()=>window.measure().hasPath);
    const second=await m();assert.equal(second.name,'Computer');
    if(reducedMotion==='no-preference') assert.ok(second.a!==null&&second.ratio<1);
    // Revisit immediately: cache hit must interrupt and restart, not flash full graph.
    await page.evaluate(()=>window.clickRow('sensor.first'));
    const revisit=await m();assert.equal(revisit.name,'Grundverbrauch');
    assert.equal(await page.evaluate(()=>window.requests.length),2);
    if(reducedMotion==='no-preference') assert.ok(revisit.a!==null&&revisit.a!==second.a&&revisit.ratio<0.6);
    else assert.equal(revisit.ratio,1);
    await page.evaluate(()=>window.clickRange('7d'));
    await page.waitForFunction(()=>window.requests.length===3);
    await page.evaluate(()=>window.requests[2].resolve());
    await page.waitForFunction(()=>window.measure().hasPath);
    const week=await m();
    if(reducedMotion==='no-preference') assert.ok(week.a!==null&&week.ratio<0.6);
    await page.evaluate(()=>window.clickRange('24h'));
    const day=await m();
    assert.equal(await page.evaluate(()=>window.requests.length),3);
    if(reducedMotion==='no-preference') assert.ok(day.a!==null&&day.a!==week.a&&day.ratio<0.6);
    await pause(680);
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(r)));
    assert.equal((await m()).a,null);
    assert.equal((await m()).ratio,1);
    // Don't replay on subsequent live updates after the reveal has settled.
    await page.evaluate(()=>{window.card.hass={...window.hassMock,states:{...window.hassMock.states,'sensor.first':{state:'430',attributes:{unit_of_measurement:'W'}}}}});
    const settled=await m();assert.equal(settled.a,null);assert.equal(settled.ratio,1);
    assert.ok(await page.evaluate(()=>!!window.card.shadowRoot.querySelector('#cctb table')));
    await page.evaluate(()=>window.card.shadowRoot.getElementById('ccp').dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true})));
    assert.ok(await page.evaluate(()=>window.card.shadowRoot.getElementById('cct').classList.contains('on')));
    // Same consumer click replays; removing the component cancels the animation.
    await page.evaluate(()=>window.clickRow('sensor.first'));
    if(reducedMotion==='no-preference') assert.ok((await m()).a!==null);
    await page.evaluate(()=>window.card.remove());
    assert.equal((await m()).a,null);
    assert.deepEqual(errors,[]);
    console.log(file, 'consumer reveal', reducedMotion, 'PASS');
    await page.close();
  }
  await br.close();
})().catch(err=>{console.error(err);process.exit(1)});
