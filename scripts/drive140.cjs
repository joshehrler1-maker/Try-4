const {chromium}=require("playwright-core");
(async()=>{
const b=await chromium.launch({channel:"chrome",args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
try{
 const p=await b.newPage({viewport:{width:844,height:390}});
 p.setDefaultTimeout(20000);
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log('Error',e.stack)});
 p.on('console',e=>{if(['warning','error'].includes(e.type()))console.log("CHECK",e.text().slice(0,180))});
 await p.goto('http://127.0.0.1:9011/pawtopia-grand-prix.html',{waitUntil:'domcontentloaded'});
 await p.locator('#enter').click();
 const start=+process.argv[2];
 if(start===4){
 for(const selector of ['[data-play="0"]','#gpEvents [data-format="0"]','[data-pace="1"]','#gpConfirm','#take','#routeBook'])await p.locator(selector).click();
 if(!await p.locator('#gpBook').isVisible())throw Error('log missing');
 console.log('PASS log',await p.locator('#gpBookBody').innerText());await p.locator('#bookClose').click();
 await p.evaluate(()=>{const weather=$('gpWeather');weather.checked=false;weather.onchange();begin(8,false,2);W.time=2;if(raceWeather()!==0)throw Error('weather control');weather.checked=true;weather.onchange();if(!(raceWeather()>0))throw Error('weather restore')});console.log('PASS weather toggle')
}
if(start===0){
 for(const selector of ['[data-play="0"]','#gpEvents [data-format="1"]:not([data-career])','[data-pace="1"]','#gpConfirm','#take','#gpDirection']){console.log("STEP",selector);await p.locator(selector).click()}
 const list=p.locator('#pitChoices button');if(await list.count()!==3)throw Error("direction total "+await list.count());
 await p.evaluate(()=>{const all=document.querySelectorAll('#pitChoices button');for(let j=0;j<3;j++){all[j].click();if(val('track')!==4*j||bonusRun!==3+4*j)throw Error('wrong track '+j)}});
 await list.nth(2).click();await p.locator('#pitReady').click();await p.locator('#start').click();
 await p.waitForFunction(()=>active&&W&&path.reverseTour);
 if(!await p.evaluate(()=>W.id===8&&W.bonus===11&&W.cup))throw Error('wrong reverse launch');
 console.log('PASS reverse start',await p.evaluate(()=>[W.id,W.bonus]));await p.evaluate(()=>{active=false});
 }
 await p.setViewportSize({width:640,height:360});
 for(let id=start;id<start+4;id++){
 console.log('STEP render',id);await p.evaluate(async id=>{
 active=false;await loadGiant(id);
 grid=[{d:0,c:0}];begin(id,false,2,0,0,id+3);me=0;show(true);active=false;W.time=45;
 const k=W.k[0];
 resetTiming();
 if(id===0||id===4||id===9){W.time=3;const a=trafficAt(path,id,3);Object.assign(k,{...offset(a,a.d),h:a.h,v:90,q:path.indexOf(path.transit[7])});checkTransit(k,a);if(k.v!==90*.84)throw Error('traffic contact');W.time=45}
 for(const i of [0,path.gates[0],courseTurns[0].j,shortcuts[0].start,path.findIndex(p=>p.spanT!=null)+7]){
 const j=trackIndex(i);
 Object.assign(k,{q:j+2*N,...offset(path[j],0),h:path[j].h,v:90,air:0,cutT:null,laps:2});
 if(i===path.gates[0])breakGate(i,k);
 draw();if(fxCamera.flat||$('gp-depth').getContext('webgl').getError())throw Error('render '+id+' '+i)
 }
 },id);
 console.log('PASS rendered',id);
 await p.evaluate(id=>{
 const k=W.k[0];k.bot=false;k.foundCuts=31;k.archMask=7;
 if(collectStamp(k)!==100+5*id||collectStamp(k)!==0)throw Error("mastery");
 if(routeLog(id,id+3)!==63||routeLog(id,0)!==0)throw Error("route log");
 rankList=W.k.slice(0,3).map(k=>({...k,done:true}));panel="setup";$('gpCeremony').hidden=false;podiumStart=performance.now()-4200;podiumFrame(performance.now());$('gpCeremony').hidden=true
 },id);
 console.log("LOOK"+id+"@"+(await p.screenshot({type:'jpeg',quality:70})).toString('base64'))
 }
 if(errors.length)throw Error(errors.join(','))
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})