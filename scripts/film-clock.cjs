const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{const width=Math.abs(+process.env.WIDTH),phone=width<1000;
const b=await chromium.launch({channel:'chrome',args:[...(process.env.WIDTH<0?['--disable-gpu']:[]),'--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
try{const p=await b.newPage({viewport:{width,height:phone?360:720},hasTouch:phone});
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.addInitScript(()=>{if(navigator.connection)Object.defineProperty(navigator.connection,'downlink',{value:20})});
await p.goto('http://127.0.0.1:9011/pawtopia-grand-prix.html',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>$('gpFilm').currentTime>.4);
await p.evaluate(()=>{
 const v=$('gpFilm');let last=v.currentTime,before=performance.now(),base=last,at=before;
 const q=window.qa={events:[],jumps:[],loops:0,drops:0,max:0,ticks:0,src:v.src};
 for(const e of ['seeking','waiting','pause','stalled','playing','loadstart','error','emptied'])v.addEventListener(e,()=>q.events.push([e,+v.currentTime.toFixed(2)]));
 const old=pitMixer.menu;pitMixer.menu=(...args)=>{q.ticks++;return old(...args)};
 function check(){const now=performance.now(),t=v.currentTime,d=t-last-(now-before)/1000;
 if(last>44&&t<1)q.loops++;else{if(Math.abs(d)>.06&&q.jumps.length<10)q.jumps.push([+t.toFixed(3),+d.toFixed(3)]);q.max=Math.max(q.max,Math.abs(d))}
 q.drops=v.getVideoPlaybackQuality().droppedVideoFrames;q.elapsed=(now-at)/1000;q.advanced=t-base+45*q.loops;before=now;last=t;requestAnimationFrame(check)}check()
});
const button=p.locator('#gpFilmSound');const press=()=>phone?button.tap():button.click();
for(let i=0;i<7;i++){await press();assert.equal(await p.evaluate(()=>$('gpFilm').muted),!!(i%2));await p.waitForTimeout(i===0?3200:370)}
console.log('STAT',JSON.stringify(await p.evaluate(()=>qa)));
await p.waitForFunction(()=>qa.loops>=1,null,{timeout:62000});await p.waitForTimeout(1050);
const r=await p.evaluate(()=>qa);console.log('MEDIA',JSON.stringify(r));console.log('CHECK',errors);assert.deepEqual(errors,[]);assert.equal(r.ticks,0);assert.equal(r.loops,1);assert(Math.abs(r.advanced-r.elapsed)<.65);assert(r.events.every(([ev,t])=>['seeking','playing','waiting'].includes(ev)&&t<.5));assert(await p.evaluate(()=>!$('gpFilm').muted&&!$('gpFilm').paused&&$('gpFilm').volume===1&&$('gpFilm').src===qa.src));
await p.evaluate(()=>{for(let i=0;i<10;i++)$('gpFilmSound').click();$('enter').click()});
await p.waitForFunction(()=>panel==='home');assert(await p.evaluate(()=>$('gpFilm').muted&&$('gpFilm').paused&&!$('gpFilm').hasAttribute('src')));console.log('PASS toggles and loop');
}finally{await b.close()}})()