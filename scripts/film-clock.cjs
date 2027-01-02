const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{const width=+process.env.WIDTH,phone=width<1000;
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
try{const p=await b.newPage({viewport:{width,height:phone?360:720},hasTouch:phone});
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.addInitScript(()=>{if(navigator.connection)Object.defineProperty(navigator.connection,'downlink',{value:20})});
await p.goto('http://127.0.0.1:9011/pawtopia-grand-prix.html',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>$('gpFilm').currentTime>.4);
for(let pass=0;pass<4;pass++){
 if(pass===1)await p.addStyleTag({content:'#menu #titlePanel.playingFilm{border-radius:0!important;isolation:auto}#menu:before,#menu:after{display:none!important}#menu #titlePanel.playingFilm *{animation:none!important;filter:none!important;transform:none!important}'});
 if(pass===2){const url=await p.evaluate(()=>$('gpFilm').src);await p.goto('about:blank');await p.setContent('<body style="margin:0"><video muted playsinline autoplay loop id="gpFilm" style="display:block;width:1080px;height:610px" src="'+url+'"></video></body>');await p.waitForFunction(()=>document.querySelector("video").currentTime>.3)}
 if(pass===3)await p.evaluate(()=>document.querySelector('video').style.cssText='width:100%;height:100%;object-fit:contain');
 const measure=()=>p.evaluate(()=>{const v=document.querySelector('video');const {totalVideoFrames,droppedVideoFrames}=v.getVideoPlaybackQuality();return [totalVideoFrames,droppedVideoFrames,v.currentTime]});
 const a=await measure();await p.waitForTimeout(7200);const d=await measure();console.log('STAT',pass,d.map((n,i)=>n-a[i]))
}
}finally{await b.close()}})()