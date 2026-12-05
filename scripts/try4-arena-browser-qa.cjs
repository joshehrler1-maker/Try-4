const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, devices } = require('playwright');
const root = path.resolve(__dirname, '..');
const site = 'https://pawtopia.test/Try-4/';
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.gif':'image/gif','.svg':'image/svg+xml','.jpg':'image/jpeg'};
async function arena(t, fallback) {
  const browser = await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
  t.after(()=>browser.close());
  const context=await browser.newContext({...devices['Pixel 7'],serviceWorkers:'block',reducedMotion:fallback?'reduce':'no-preference'});
  if(fallback) await context.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(kind,...args){
      if(kind==='webgl'||kind==='webgl2')return null;
      return get.call(this,kind,...args);
    };
  });
  await context.route('**/*', route=>{
    const url=new URL(route.request().url());
    if(url.origin!==new URL(site).origin)return route.fulfill({status:503});
    const relative=url.pathname.replace(/^\/Try-4\//,'')||'index.html';
    const file=path.resolve(root,relative);
    if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile())return route.fulfill({status:404});
    return route.fulfill({status:200,path:file,contentType:mime[path.extname(file)]||'application/octet-stream'});
  });
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(site+'pawtopia-battle-arena.html#rush-mode');
  return {page,errors};
}

test('phone controls step the fighter and a timed brace creates a playable counter in painted mode',async t=>{
  const {page,errors}=await arena(t,true);
  const field=page.locator('#rush-field');
  const start=page.locator('#rush-start');
  await start.tap();
  assert.equal(await field.getAttribute('data-painted'),'true');
  const advance=field.locator('[data-rush=advance]');
  await advance.tap();
  await page.waitForFunction(()=>document.getElementById('rush-range').textContent==='Close');
  const fighterOffsets=await field.evaluate(el=>[
    parseFloat(el.style.getPropertyValue('--spread')),
    parseFloat(el.style.getPropertyValue('--rush-center'))
  ]);
  assert.ok(Math.abs(fighterOffsets[0]+fighterOffsets[1]-4)<=2);
  await field.evaluate(el=>new Promise((resolve,reject)=>{
    const brace=el.querySelector('[data-rush=brace]');
    const timer=setTimeout(()=>{observer.disconnect();reject(new Error('Timed brace cue never appeared'));},5000);
    const respond=()=>{
      if(brace.dataset.perfectReady!=='true')return;
      observer.disconnect();clearTimeout(timer);brace.click();resolve();
    };
    const observer=new MutationObserver(respond);
    observer.observe(brace,{attributes:true,attributeFilter:['data-perfect-ready']});
    respond();
  }));
  await page.getByText(/Perfect brace.*Counter!/).waitFor();
  const health=await page.locator('#rush-life').evaluate(el=>el.value);
  assert.equal(health,100);
  await field.locator('[data-rush=strike]').tap();
  await page.waitForFunction(()=>document.getElementById('rush-enemy-life').value<85);
  assert.equal(await page.locator('#rush-enemy-life').evaluate(el=>el.value),69);
  await start.tap();
  await page.locator('#rush-stop').tap();
  assert.equal(await page.locator('#rush-result-perfect-braces').innerText(),'1');
  assert.equal(await page.locator('#rush-result-counters').innerText(),'1');
  assert.equal(await page.locator('#rush-elapsed').innerText(),await page.locator('#rush-result-time').innerText());
  assert.deepEqual(errors,[]);
});

test('3D mode renders while strike and defense remain usable at phone width',async t=>{
  const {page,errors}=await arena(t,false);
  const field=page.locator('#rush-field');
  await page.locator('#rush-challenger').selectOption({label:'Baron Brasswhirl · Tier 12'});
  await page.locator('#rush-start').tap();
  await page.waitForFunction(()=>document.getElementById('rush-field').dataset.painted==='false'&&document.getElementById('rush-canvas').width>100);
  console.log("FRAME"+(await field.screenshot({type:"jpeg",quality:64,scale:"css"})).toString("base64"));
  const strike=field.locator('[data-rush=strike]');
  await strike.tap();
  await page.waitForFunction(()=>document.getElementById('rush-enemy-life').value<164);
  const defend=field.locator('[data-rush=dodge]');
  assert.ok((await defend.boundingBox()).height>=44);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.locator('#rush-start').tap();
  await page.locator('#rush-stop').tap();
  assert.deepEqual(errors,[]);
});

test('breed challenger renders', async t=>{const {page,errors}=await arena(t,false);await page.locator('#rush-start').tap();await page.waitForTimeout(450);console.log("DOGFRAME"+(await page.locator('#rush-field').screenshot({type:'jpeg',scale:'css'})).toString('base64'));assert.deepEqual(errors,[]);});