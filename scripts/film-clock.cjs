const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{const width=+process.env.WIDTH,phone=width<1000;
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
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
for(let i=0;i<7;i++){await press();await p.waitForTimeout(i===0?3200:370)}
console.log('STAT',JSON.stringify(await p.evaluate(()=>qa)));
await p.waitForTimeout(39000);
const r=await p.evaluate(()=>qa);console.log('MEDIA',JSON.stringify(r));console.log('CHECK',errors);assert.deepEqual(errors,[]);
}finally{await b.close()}})()