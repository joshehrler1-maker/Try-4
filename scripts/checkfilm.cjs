const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
 try{
 for(const mode of ['desktop','phone','reduced','pending','offline']){
 const p=await b.newPage({viewport:mode==='desktop'?{width:1280,height:720}:{width:844,height:390},hasTouch:mode==='phone',reducedMotion:mode==='reduced'?'reduce':'no-preference'});
 if(mode==='desktop')await p.addInitScript(()=>{if(navigator.connection)Object.defineProperty(navigator.connection,'downlink',{value:20})});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 let req=0;
 await p.route('**/gp-opening-135*.mp4*',r=>{req++;if(mode==='pending')return;if(mode==='offline')return r.abort();return r.continue()});
 await p.goto('http://127.0.0.1:9011/pawtopia-grand-prix.html',{waitUntil:'domcontentloaded'});
 await p.locator('#enter').waitFor({state:'visible'});
 if(mode==='desktop'||mode==='phone'){
 try{await p.waitForFunction(()=>document.querySelector('#gpFilm')?.currentTime>.16,null,{timeout:20000})}
 catch(e){console.log(await p.evaluate(()=>[typeof panel,document.querySelector('#gpFilm')?.error?.message,document.querySelector('#titlePanel')?.outerHTML.slice(-400)]),errors);throw e}
 const rect=await p.locator('#gpFilmSound').boundingBox();console.log('sound rect',rect);assert(rect.width<180&&rect.height<75);
 const start=await p.locator('#enter').boundingBox();console.log('start rect',start);assert(start.y>=0&&start.y+start.height<=p.viewportSize().height+1);
 await p.locator('#gpFilmSound').click();
 assert.equal(await p.locator('#gpFilm').evaluate(v=>v.muted),false);
 await p.locator('#gpFilmSound').click();
 assert.equal(await p.locator('#gpFilm').evaluate(v=>v.muted),true);
 console.log('PIC'+mode+'_'+(await p.screenshot({type:'jpeg',quality:49})).toString('base64'))
 if(mode==='desktop'||mode==='phone'){
  const film=await p.evaluate(async()=>{
    const v=document.querySelector('#gpFilm');
    const waitFor=(event)=>new Promise(r=>v.addEventListener(event,r,{once:true}));
    await Promise.race([new Promise((_,reject)=>setTimeout(()=>reject(Error('loop timeout')),14000)),(async()=>{
     const seeked=waitFor('seeked');v.currentTime=44.72;await seeked;while(v.currentTime>1)await waitFor('timeupdate')
    })()]);
    return [v.duration,v.videoWidth,v.videoHeight,v.loop,v.paused]
  });
  console.log('LOOP',film);assert.deepEqual(film,mode==='desktop'?[45,1920,1080,true,false]:[45,1280,720,true,false])
 }
 }else if(mode==='reduced'){await p.waitForTimeout(600);assert.equal(req,0)}
 else await p.waitForFunction(()=>document.querySelector('#gpFilm').src||!document.querySelector('#pitDemo').hidden,null,{timeout:12000}).catch(()=>{});
 if(mode==='phone')await p.locator('#enter').tap();else await p.locator('#enter').click();
 await p.waitForFunction(()=>panel!=='title');
 assert.equal(await p.locator('#gpFilm').evaluate(v=>v.paused&&!v.hasAttribute('src')),true);
 assert.deepEqual(errors,[]);
 console.log('PASS',mode,req,await p.evaluate(()=>panel));
 await p.close()
 }
 }finally{await b.close()}
})()