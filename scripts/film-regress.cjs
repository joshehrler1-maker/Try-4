const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
try{
let failures=[];
for(const mode of ['stall','pending','portrait','short','pause','denied','save','return','reduced']){
const p=await b.newPage({viewport:mode==='portrait'?{width:360,height:740}:mode==='short'?{width:568,height:320}:{width:844,height:390},hasTouch:true});
p.setDefaultTimeout(13000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
let req=0;
await p.route('**/gp-opening-135*.mp4*',r=>{req++;if(mode==='pending')return;return r.continue()});
try{
await p.addInitScript(mode=>{
 if(mode==='save')Object.defineProperty(navigator.connection,'saveData',{value:true});
 if(mode==='denied')HTMLVideoElement.prototype.play=function(){window.blockCount=(window.blockCount||0)+1;return Promise.reject(new DOMException('blocked','NotAllowedError'))};
 if(mode==='stall')Object.defineProperty(HTMLVideoElement.prototype,'currentTime',{get(){return 1}});
},mode);
await p.goto('http://127.0.0.1:9011/pawtopia-grand-prix.html',{waitUntil:'domcontentloaded'});
const start=p.locator('#enter');
await start.waitFor({state:'visible'});
if(mode==='save'){await p.waitForTimeout(650);assert.equal(req,0)}
else if(mode==='denied'||mode==='pending'){
 await p.waitForTimeout(mode==='pending'?9800:1100);
 if(mode==='denied')assert.equal(await p.evaluate(()=>window.blockCount),1);else assert(req>0);assert(await p.evaluate(()=>!$('gpFilm').hasAttribute('src')),'did not release failed download')
}else{
 await p.locator('#gpFilmSound').waitFor({state:'visible'});
 if(mode==='pause'||mode==='stall'){
   if(mode==='pause'){
    const at=await p.evaluate(()=>{const v=$('gpFilm');v.pause();return v.currentTime});
    await p.waitForFunction(at=>!$('gpFilm').paused&&$('gpFilm').currentTime>at+.25,at,{timeout:4000});
   }
   if(mode==='stall')await p.waitForTimeout(9800);
   if(mode==='stall')assert(await p.evaluate(()=>!$('gpFilm').hasAttribute('src')),'movie stuck')
 }
 if(mode==='reduced'){
   await p.emulateMedia({reducedMotion:'reduce'});await p.waitForTimeout(1500);
   assert(await p.evaluate(()=>!$('gpFilm').hasAttribute('src')));
   await p.emulateMedia({reducedMotion:'no-preference'});await p.locator('#gpFilmSound').waitFor({state:'visible'})
 }
 if(mode==='return'){
   await p.locator('#gpFilmSound').tap();await p.locator('#opt').tap();await p.waitForFunction(()=>panel==='options');
   assert(await p.evaluate(()=>$('gpFilm').paused&&!$('gpFilm').hasAttribute('src')));
   await p.evaluate(()=>back());await p.locator('#gpFilmSound').waitFor({state:'visible'});assert(await p.evaluate(()=>$('gpFilm').muted))
 }
 if(mode==='portrait'||mode==='short'){
   let r=await start.boundingBox();console.log('bounds',mode,r);assert(r.y>=0&&r.y+r.height<=p.viewportSize().height)
 }
}
await start.tap();await p.waitForFunction(()=>panel==='home');assert(await p.evaluate(()=>$('gpFilm').paused&&!$('gpFilm').hasAttribute('src')));
assert.deepEqual(errors,[]);console.log('PASS',mode)
}catch(e){console.log('FAIL',mode,e.message.slice(0,130),errors);failures.push(mode)}finally{await p.close()}
}
assert.deepEqual(failures,[])
}finally{await b.close()}
})()