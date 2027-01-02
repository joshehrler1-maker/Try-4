const {chromium}=require('playwright-core'),cp=require('child_process'),fs=require('fs');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true});
 const errors=[];p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});p.on('response',r=>{if(r.status()>=400)console.log('FAIL resource',r.status(),r.url())});p.on('requestfailed',r=>console.log('request ended',r.url().slice(0,160),r.failure()?.errorText));p.on('pageerror',e=>console.log('ERROR',e.message));
 p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text().slice(0,100),m.location().url)});
 p.setDefaultTimeout(15000);
 await p.goto('http://127.0.0.1:9011/pawtopia-grand-prix.html',{waitUntil:'domcontentloaded'});
 await p.waitForSelector('#gpFilmSound');
 await p.waitForTimeout(800);await p.tap('#enter');await p.waitForTimeout(2400);
 await p.tap('[data-play="1"]');await p.tap('[data-format="2"]');await p.tap('[data-pace="2"]');await p.tap('#gpConfirm');await p.tap('#take');await p.waitForSelector('#pitReady');await p.tap('#venueNext');await p.tap('#pitReady');await p.waitForSelector('#setupPanel');await p.waitForTimeout(2200);
 if(errors.length)throw Error(errors.join(' '));console.log("PASS battle",await p.evaluate(()=>[venueChoice,mode,ruleChoice,panel]));
 }finally{await b.close()}
})()