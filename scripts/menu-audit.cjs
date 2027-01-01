const {chromium}=require('playwright-core'),cp=require('child_process'),fs=require('fs');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
 try{
 const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true});
 p.on('pageerror',e=>console.log('ERROR',e.message));
 p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text().slice(0,100))});
 p.setDefaultTimeout(15000);
 await p.goto('http://127.0.0.1:9011/pawtopia-grand-prix.html',{waitUntil:'domcontentloaded'});
 await p.waitForSelector('#gpFilmSound');
 let ix=0;
 for(let [name,target] of [['title','#enter'],['home','[data-play="0"]'],['events','#gpEvents [data-format="0"]'],['pace','[data-pace="1"]'],['drivers','#gpConfirm'],['fleet','#take'],['venue','#pitReady'],['setup','#setupPanel [data-options]'],['options','#optionsPanel [data-back]']]){
  await p.waitForSelector('#'+name+'Panel');await p.waitForTimeout(250);
  for(let [w,h] of [[1280,720],[390,844],[568,320],[844,390]]){
   await p.setViewportSize({width:w,height:h});await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(125);
   let result=await p.evaluate(([name,target])=>{
    const root=document.getElementById(name+'Panel'),problems=[];
    for(let e of root.querySelectorAll('button, a, summary, select, input')){
     const r=e.getBoundingClientRect();if(!r.width||!r.height||e.disabled)continue;
     const x=r.x+r.width/2,y=r.y+r.height/2;
     let label=e.id||e.ariaLabel||e.textContent.trim().slice(0,17)||e.tagName;
     if(x<0||x>innerWidth)problems.push(label+' offside');
     else if(y<0||y>innerHeight){if(e.matches(target))problems.push(label+' below '+Math.round(y))}
     else {const top=document.elementFromPoint(x,y);if(top&&!e.contains(top)&&top!==e.closest('label')&&!top.closest('label')?.contains(e))problems.push(label+' under '+(top.id||top.className||top.tagName))}
     if(e.scrollWidth>e.clientWidth+6&&e.clientWidth>20&&e.tagName==='BUTTON')problems.push(label+' text overflow')
    }
    return [name,innerWidth,document.documentElement.scrollWidth,document.documentElement.scrollHeight,problems.slice(0,10).join(', ')]
   },[name,target]);console.log('SCAN',JSON.stringify(result));
   if(w===568||w===390)await p.screenshot({path:'/tmp/v'+w+'-'+ix+'.jpg',quality:70})
  }
  await p.locator(target).first().tap();ix++
 }
 await p.waitForSelector('#setupPanel');
 for(let w of [568,390])console.log('VIEW'+w+'_'+cp.execFileSync(process.env.FF,['-loglevel','error','-i','/tmp/v'+w+'-%d.jpg','-vf',(w===568?'scale=340:192':'scale=178:385')+',tile=3x3','-frames:v','1','-f','mjpeg','-']).toString('base64'));
 }finally{await b.close()}
})()