const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {chromium,devices}=require('playwright');
const root=path.resolve(__dirname,'..'),site='https://pawtopia.test/Try-4/';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.svg':'image/svg+xml'};
test('Solo Ladder forecast, partial block and saved counter work with Android-size touch controls',async t=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  t.after(()=>browser.close());
  const context=await browser.newContext({...devices['Pixel 7'],serviceWorkers:'block',reducedMotion:'reduce'});
  await context.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.origin!==new URL(site).origin)return route.fulfill({status:503});
    const requested=url.pathname.replace(/^\/Try-4\//,'')||'index.html';
    const file=path.resolve(root,requested);
    if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile())return route.fulfill({status:404});
    return route.fulfill({status:200,path:file,contentType:types[path.extname(file)]||'application/octet-stream'});
  });
  const page=await context.newPage(),errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  const url=site+'pawtopia-battle-arena.html#arena-play-area';
  await page.goto(url);
  await page.evaluate(async()=>{
    await window.PawtopiaSave.update(progress=>{
      progress.companion={name:'Juniper',breed:'Maine Coon',fullness:65,happiness:65,
        stats:{level:4,strength:2,defence:2,movement:2,endurance:8,intelligence:2}};
      return 'Local browser test cat';
    });
  });
  await page.reload();
  const panel=page.locator('#arena-turn-forecast');
  const step=async round=>{
    await page.waitForFunction(round=>document.getElementById('arena-forecast-round').textContent==='Round '+round,round);
    await panel.waitFor();
    await page.waitForFunction(()=>document.querySelector('#arena-turn-forecast').dataset.resolving==='false');
  };
  const defense=page.locator('#battle-moves [data-move=guard]');
  await page.locator('#battle-start').tap();
  await step(1);
  await defense.tap();
  await step(2);
  await defense.tap();
  await step(3);
  assert.match(await page.locator('#battle-foe-intent').innerText(),/charge/i);
  const incoming=(await page.locator('#arena-forecast-incoming').innerText()).match(/\d+/g).map(Number);
  const guarded=(await page.locator('#arena-forecast-guard').innerText()).match(/\d+/g).map(Number);
  assert.ok(guarded.at(-1)<incoming.at(-1));
  const before=await page.locator('#stage-pet-hp').evaluate(el=>el.value);
  await defense.tap();
  await step(4);
  const taken=before-await page.locator('#stage-pet-hp').evaluate(el=>el.value);
  assert.ok(taken>=guarded[0]&&taken<=guarded.at(-1),String(taken));
  assert.match(await page.locator('#arena-forecast-counter').innerText(),/Paw Swipe gains \+3/);
  await page.reload();
  await step(4);
  assert.match(await page.locator('#arena-forecast-counter').innerText(),/Paw Swipe gains \+3/);
  const swipe=page.locator('#battle-moves [data-move=swipe]');
  assert.ok((await swipe.boundingBox()).height>=44);
  await swipe.tap();
  await step(5);
  assert.match(await page.locator('#battle-log').innerText(),/Counter swipe/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  assert.deepEqual(errors,[]);
});
