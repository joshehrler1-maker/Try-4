const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
try{
const p=await b.newPage({viewport:{width:568,height:320},hasTouch:true});
p.setDefaultTimeout(20000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto('http://127.0.0.1:9011/pawtopia-grand-prix.html',{waitUntil:'domcontentloaded'});
const tap=sel=>p.locator(sel).first().tap(),wait=name=>p.waitForSelector('#'+name+'Panel');
await p.waitForSelector('#gpFilmSound');
await tap('#opt');await wait('options');
assert(await p.evaluate(()=>$('gpFilm').paused&&!$('gpFilm').hasAttribute('src')));
assert(await p.evaluate(()=>pitControls($('optionsPanel')).every(el=>el.tagName==='SUMMARY'||!el.closest('details:not([open])'))));
await tap('#gpPads summary');assert(await p.evaluate(()=>pitControls($('optionsPanel')).includes($('padZone'))));
await tap('#gpPads summary');await tap('#gpFps');assert((await p.locator('#gpFps').boundingBox()).width<30);
await tap('#optionsPanel [data-back]');await wait('title');await p.waitForSelector('#gpFilmSound');
await tap('#enter');await wait('home');console.log('PASS title and options');
await tap('#pitRecords');await wait('records');await tap('#recordsPanel [data-back]');await wait('home');
await tap('#pitShop');await wait('fleet');await tap('#take');await wait('home');
await tap('#pitQuick');await wait('setup');await tap('#setupPanel [data-back]');await wait('home');console.log('PASS records garage quick');
await tap('[data-play="0"]');await tap('[data-format="0"]');await wait('pace');
await p.waitForTimeout(400);
for(const b of await p.locator('[data-pace]').all()){const r=await b.boundingBox();assert(r.y+r.height<321,'pace cropped '+JSON.stringify(r))}
await tap('[data-pace="3"]');await wait('drivers');
assert(await p.evaluate(()=>pitControls($('driversPanel')).includes($('viewSuit'))));
await tap('#viewSuit');await p.waitForSelector('dialog[open]');await p.keyboard.press('Escape');await p.waitForSelector('dialog[open]',{state:'hidden'});await wait('drivers');
await tap('#gpConfirm');await wait('fleet');await tap('#take');await wait('venue');
console.log('PASS difficulty driver artwork');
for(let w of [568,390,1280,844]){
 await p.setViewportSize({width:w,height:w===568?320:w===390?844:w===844?390:720});await p.waitForTimeout(400);
 const selected=()=>p.evaluate(()=>Array.from($('pitChoices').children).findIndex(b=>b.getAttribute('aria-pressed')==='true'));
 const before=await selected();await tap('#venuePrev');const last=await selected();assert.notEqual(last,before);
 const visible=await p.evaluate(()=>{let l=$('pitChoices'),b=l.querySelector('[aria-pressed=true]'),r=b.getBoundingClientRect(),wrap=l.getBoundingClientRect();return r.left>=wrap.left-2&&r.right<=wrap.right+2});
 assert(visible,'venue not visible '+w);
 await tap('#venueNext');assert.equal(await selected(),before);
 if(w===568||w===844){let box=await p.locator('#pitReady').boundingBox();assert(box.y+box.height<=p.viewportSize().height)}
 console.log('PASS venue wrap',w)
}
await tap('#venueNext');await tap('#pitReady');await wait('setup');assert.equal(await p.evaluate(()=>val('track')),1);
await tap('#setupPanel [data-back]');await wait('venue');assert.equal(await p.locator('#venueRail').count(),1);assert.equal(await p.locator('#pitChoices [aria-pressed=true]').count(),1);
assert.deepEqual(errors,[]);console.log('PASS setup and return');
}finally{await b.close()}
})()