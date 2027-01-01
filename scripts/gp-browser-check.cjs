const {chromium}=require('playwright'),{PeerServer}=require('peer'),http=require('http'),fs=require('fs'),assert=require('assert');
async function touchChecks(last){
let session=await last.context().newCDPSession(last),center=async sel=>{let b=await last.locator(sel).boundingBox();assert(b.height>=44);return {x:Math.round(b.x+b.width/2),y:Math.round(b.y+b.height/2)}},steer={...await center('#wheel'),id:1},drift={...await center('#drift'),id:2},t=(type,touchPoints)=>session.send('Input.dispatchTouchEvent',{type,touchPoints});
await t('touchStart',[steer]);steer.x+=await last.evaluate(()=>{measureWheel();return reach*.56});await t('touchMove',[steer]);await t('touchStart',[steer,drift]);await last.waitForFunction(()=>input().s>.2&&input().s<.7&&input().d);steer.x=await last.evaluate(()=>Math.max(2,mid-reach-3));await t('touchMove',[steer,drift]);await last.waitForFunction(()=>input().s===-1&&input().d);await t('touchCancel',[]);await last.waitForFunction(()=>!input().s&&!input().d);
const gas={...await center('#gas'),id:4};steer.x=await last.evaluate(()=>{measureWheel();return mid+reach*.58});await t('touchStart',[gas]);await t('touchStart',[gas,steer]);await last.waitForFunction(()=>input().g===1&&input().s>.2);await t('touchMove',[{...drift,id:4},steer]);await last.waitForFunction(()=>input().g===1&&input().d&&input().s>.2);await t('touchMove',[gas,steer]);await last.waitForFunction(()=>input().g===1&&!input().d);await t('touchCancel',[]);await last.waitForFunction(()=>!input().g&&!input().s);await last.keyboard.down('w');assert.equal(await last.evaluate(()=>input().g),1);await last.keyboard.up('w');await last.evaluate(()=>{$('throttle').selectedIndex=1;if(!input().g)throw Error('auto');$('throttle').selectedIndex=0});await last.keyboard.down('a');assert.equal(await last.evaluate(()=>input().s),-1);await last.evaluate(()=>window.dispatchEvent(new Event('blur')));assert.equal(await last.evaluate(()=>input().s),0);await last.keyboard.up('a');
// Return from the synthetic blur before checking a foreground tap. Use a local human seat so host countdown snapshots cannot race the item assertion.
await last.evaluate(()=>{window.dispatchEvent(new Event('focus'));if(pausedInput)throw Error('focus did not restore input');begin(0,true,1);W.time=1;let k=W.k[0];k.bot=false;collectArm(k,2);let e={key:' ',code:'Space',preventDefault(){}};onkeydown(e);onkeyup(e);let a=input();if(!a.u)throw Error('tap lost');step(1/60,[a]);if(a.u||k.rack[k.selected]?.ammo!==2)throw Error('item not consumed');clear();pausedInput=false;let pad={connected:true,mapping:'standard',axes:[.08],buttons:[]};navigator.getGamepads=()=>[pad];if(input().s)throw Error('deadzone');pad.buttons[7]={value:.52};if(Math.abs(input().g-.5)>.01)throw Error('trigger');pad.axes[0]=.52;pad.buttons[5]={pressed:true};if(!(input().s>.2&&input().s<.6&&input().d))throw Error('pad');pad.connected=false;if(input().s||input().d)throw Error('disconnect');$('hand').selectedIndex=1;$('hand').onchange();$('steering').selectedIndex=1;$('steering').onchange()});
await last.setViewportSize({width:320,height:600});let left=await last.locator('#actions').boundingBox(),right=await last.locator('#arrows').boundingBox();assert(left.x+left.width<=right.x);await last.reload();assert.equal(await last.evaluate(()=>val('hand')+val('steering')),2);
}
const suite=process.argv[2]||'';
async function tracks(p,first,count){
 await p.setViewportSize({width:640,height:360});
 await p.evaluate(()=>{active=false});
   for(let id=first;id<first+count;id++){
 await p.evaluate(async id=>{
   await loadGiant(id);
   if(!giants.has(id))throw Error('missing giant family '+id);
   begin(id,false,1);show(true);active=false;
   const a=loopStage.site;
   const far=path.map((p,i)=>({p,i,d:dist(p,a),side:Math.abs(Math.sin(angle(p,a)-a.face))}))
     .filter(o=>o.d>1450&&!o.p.type&&!o.p.bank&&!o.p.y)
     .sort((u,v)=>u.side-v.side)[0];
   if(!far)throw Error('no far viewpoint '+id);
   Object.assign(W.k[0],{q:far.i,x:far.p.x,z:far.p.z,h:angle(far.p,a),v:0});
   W.time=4;draw();
   if(fxCamera.flat||$('gp-depth').getContext('webgl').getError())throw Error('distant guardian '+id);
 },id);
 console.log('DISTANT'+id+'_'+(await p.screenshot({type:'jpeg',quality:88})).toString('base64'));
 await p.evaluate(id=>{
   begin(id,false,1);
   const c=shortcuts[id%2?4:3],p=c.pts[2];
   Object.assign(W.k[0],{q:c.start,x:p.x,z:p.z,h:p.h,v:80,cutIndex:c.design,cutBase:c.start,cutT:2});
   W.time=4;draw();
   if(fxCamera.flat||$('gp-depth').getContext('webgl').getError())throw Error('split entrance '+id);
 },id);
 if([0,3,6,9,11].includes(id))console.log('FORK'+id+'_'+(await p.screenshot({type:'jpeg',quality:80})).toString('base64'));
 await p.evaluate(id=>{
   begin(id,false,1);
   const rail=railPlan(),bend=path.findIndex((a,i)=>i>3&&i%4===1&&Math.abs(rail[i])===1&&!a.glideZone&&!a.gridZone&&!a.junction);
   if(bend<0)throw Error('missing turn board '+id);
   const i=bend-3,p=path[i];
   Object.assign(W.k[0],{q:i,x:p.x,z:p.z,h:p.h,v:80});
   W.time=4;draw();
   if(fxCamera.flat||$('gp-depth').getContext('webgl').getError())throw Error('bend render '+id);
 },id);
 if([0,6,11].includes(id))console.log('BEND'+id+'_'+(await p.screenshot({type:'jpeg',quality:80})).toString('base64'));
 if(id<8){
   await p.evaluate(d=>{
     const i=path.findIndex(a=>a.lip&&a.type==='glider')+7,a=path[i],k=W.k[0];
     Object.assign(k,{d,c:(d+3)%8,q:i,x:a.x,z:a.z,h:a.h,air:2,airY:24,v:108,vy:4});
     const gl=$('gp-depth').getContext('webgl');
     function bank(turn){
       k.turn=turn;draw();
       if(fxCamera.flat||gl.getError())throw Error('wing WebGL '+d);
       const tips=fxCamera.tips;
       return tips.get(k.slot*2).y-tips.get(k.slot*2+1).y
     }
     const level=bank(0),left=bank(-1),right=bank(1);
     if(!(left<level-.3&&right>level+.3&&Math.abs(bank(0)-level)<.01))throw Error('wing direction '+[d,level,left,right]);
     bank(d%2?-.82:.82);
     const tile=document.createElement('canvas');tile.width=320;tile.height=160;
     const g=tile.getContext('2d');g.translate(160,115);g.scale(30,30);race3D.glider(g,k);
     for(const x of [0,235])if(!g.getImageData(x,0,85,160).data.some((n,j)=>j%4===3&&n))throw Error('missing wing '+d);
   },id);
   console.log('WING'+id+'_'+(await p.screenshot({type:'jpeg',quality:90})).toString('base64'))
 }
 await p.evaluate(id=>{
   begin(id,false,1);
   const i=loopStage.first-5,p=path[i],k=W.k[0];
   Object.assign(k,{q:i,x:p.x,z:p.z,h:p.h,v:95});
   W.time=4;for(let frame=0;frame<8;frame++)draw();
   if($('gp-depth').hidden||fxCamera.flat||$('gp-depth').getContext('webgl').getError())throw Error('guardian render');
 },id);
 console.log('GIANT'+id+'_'+(await p.screenshot({type:'jpeg',quality:88})).toString('base64'));
 await p.evaluate(id=>{
   begin(id,false,2);const k=W.k[0];
   const put=i=>Object.assign(k,{q:i,...offset(path[i],0),h:path[i].h,v:92});
   put(6);W.time=1.52;draw();
   let best=0,index=loopStage.end+9;
   for(let i=index;i<N-12;i+=3){
     if(!openRoad({q:i}))continue;
     put(i);const site=pursuitFrame();
     if(site&&site.guard>best){best=site.guard;index=i}
   }
   put(index);W.time=26;
   bossStep(k,index);W.siege.dents=[.78,.56,.74];
   for(let i=0;i<5;i++){W.time+=.032;draw()}
   const initial=race3D.frames;
   k.giantAt=W.time;
   for(const t of [.045,.14,.73]){W.time=k.giantAt+t;draw()}
   if(!Number.isFinite(initial)||race3D.frames!==initial+3)throw Error('stalled on hit '+id);
   if(best<=0||fxCamera.flat||$('gp-depth').getContext('webgl').getError())throw Error('guardian intercept '+id);
 },id);
 if([2,4,10].includes(id))console.log('GUARD88_'+id+'_'+(await p.screenshot({type:'jpeg',quality:88})).toString('base64'));
 if(id===10)await p.evaluate(()=>{
   begin(10,false,1);const i=loopStage.first-5,p=path[i];
   Object.assign(W.k[0],{q:i,x:p.x,z:p.z,h:p.h,v:95});W.time=4;draw()
 });
 if(id===10)for(const age of [.16,.34,.6]){
   await p.evaluate(age=>{
     W.volley={lap:0,count:1,slot:0,lane:1,q:loopStage.first+13,time:4,flight:1.14,bearing:loopStage.site.face};
     W.time=4+age;draw();
     if(fxCamera.flat||$('gp-depth').getContext('webgl').getError())throw Error('giant throw')
   },age);
   console.log('GRIP'+age+'_'+(await p.screenshot({type:'jpeg',quality:88})).toString('base64'))
 }
}
}
(async()=>{PeerServer({alive_timeout:60000,port:9010,path:'/'});http.createServer((req,res)=>{let p=req.url.slice(1).split("?")[0];if(!/^assets\/guardian-voices\/(hw|xo|oga)\/[a-zA-Z-]+\/[a-zA-Z0-9]+\.ogg$/.test(p)&&!/^assets\/gp-giants\/atlas-[0-2]\.txt$/.test(p)&&!/^assets\/gp-(drivers|vehicles)\/pair-[0-3]\.txt$/.test(p)&&p!=='assets/gp-title.webp'&&!Array.from({length:13},(_,i)=>'assets/gp-vistas/'+i+'.webp').includes(p)&&p!=='assets/gp-decor/heroes.jpg'&&!Array.from({length:13},(_,i)=>'assets/gp-music/'+i+'.mp3').includes(p)&&!Array.from({length:13},(_,i)=>'assets/gp-decor/venue-'+i+'.webp').includes(p)&&!['assets/gp-stadium/crests.webp','assets/gp-decor/halls.webp','pawtopia-grand-prix.html','assets/gp.js','assets/gp-guardian-workshop.js','assets/gp-battle-decks.js','assets/gp-stadium/audience-v1.webp','assets/gp-stadium/materials-v1.webp','assets/gp-props.jpg','assets/gp-world.jpg','assets/gp-karts.jpg'].includes(p)){res.writeHead(404);return res.end()}res.setHeader('Content-Type',p.endsWith('.txt')?'text/plain':p.endsWith('ogg')?'audio/ogg':p.endsWith('mp3')?'audio/mpeg':p.endsWith('js')?'application/javascript':p.endsWith('html')?'text/html':p.endsWith('webp')?'image/webp':'image/jpeg');res.end(fs.readFileSync(p))}).listen(9011);
let b=await chromium.launch({channel:'chrome',args:['--renderer-process-limit=4','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']}),pages=[],errors=[],context=await b.newContext({viewport:{width:640,height:360},hasTouch:true});for(let i=0;i<(['reconnect','cups'].includes(suite)?2:12);i++){let p=await context.newPage();p.setDefaultTimeout(65000);p.on('pageerror',e=>{if(errors.length<3)console.error('pageerror',e.message);errors.push(e.message)});p.on('console',m=>{if(/drawSentinel Error|3D scene error|ERROR: 0:\d+:/.test(m.text()))errors.push(m.text().slice(0,220));if(m.type()==='warning'&&/Error|shader/i.test(m.text()))console.error(m.text().slice(0,256))});await p.goto('http://localhost:9011/pawtopia-grand-prix.html'+(i?'?lite=1':''));await p.waitForFunction(()=>ready&&bg.naturalWidth);await p.evaluate(i=>{if(detail!==3||$('gpQuality').options.length!==2)throw Error('Expected Ultra, including legacy links');if(i){wantMusic=false;wantEffects=false}},i);await p.addScriptTag({path:'node_modules/peerjs/dist/peerjs.min.js'});await p.evaluate(()=>{let C=window.Peer;window.Peer=class extends C{constructor(id){super(id,{host:'localhost',port:9010,secure:false,config:{iceServers:[]}})}}});if(i===0){
 await p.evaluate(async()=>{
 if(document.getElementById('hearDriver')||typeof voiceCue==='function'||typeof speechSynthesis!=='undefined'&&speechSynthesis.speaking)throw Error('unexpected voice preview');if(new Set(cheers.map((_,i)=>passPose(i,.39).join())).size!==8)throw Error('duplicate pose');










 const sheet=document.createElement('canvas');sheet.width=8*110;sheet.height=330;const g=sheet.getContext('2d');
 g.fillStyle='#0c1937';g.fillRect(0,0,880,330);
 for(let d=0;d<8;d++){
   const driver={slot:d,d,turn:.7};
   const joy=expression({...driver,boost:1},{time:4}),hit=expression(driver,{time:4,fx:[[1,3.93,'hit',1,d,0]]});
   if(joy.joy<.5||hit.hurt<.6||joy.mouth===hit.mouth)throw Error('acting '+d);
   [expression(driver,{time:4}),joy,hit].forEach((a,i)=>drawFace(g,d,a,55+110*d,55+110*i,50));
 }
 window.castProof=sheet.toDataURL('image/jpeg',.92).split(',')[1]
});console.log('CAST_'+await p.evaluate(()=>window.castProof));









 await p.evaluate(()=>document.querySelector('.cover').decode());console.log('MENU0_'+(await p.screenshot({type:'jpeg',quality:78})).toString('base64'));
 await p.setViewportSize({width:360,height:640});await p.tap('#opt');await p.selectOption('#level',{index:2});await p.locator('#optionsPanel [data-back]').first().tap();await p.tap('#enter');await p.waitForSelector('#homePanel');
 if(suite==='touch'){
   await p.setViewportSize({width:640,height:360});
   await p.evaluate(()=>{begin(0,true,1);W.k[0].bot=false;W.time=1;show(true)});
   try{await touchChecks(p)}catch(err){
     console.error('Touch state',await p.evaluate(()=>({pointer,analog,reach,mid,held:[...touch],pausedInput,hidden:document.hidden,layout:$('deck').className,targets:['wheel','drift','gas'].map(id=>{const r=$(id).getBoundingClientRect();return [id,r.x,r.y,document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.id]})})));throw err
   }assert.deepStrictEqual(errors,[]);await b.close();process.exit(0)
 }
 if(suite.startsWith('tracks-')){
   await tracks(p,Number(suite.slice(7)),4);
   // Repeat identical starts in a single context to catch accumulating course resources.
   const resources=await p.evaluate(id=>{
     const samples=[];
     for(let i=0;i<12;i++){
       begin(id,false,1);W.time=1;draw();draw();
       if(fxCamera.flat||$('gp-depth').getContext('webgl').getError())throw Error('restart '+id);
       samples.push(race3D.resources())
     }
     return samples
   },Number(suite.slice(7)));
   console.log('Restart resources',resources);
   for(const key of ['buffers','layouts','models','patchBytes']){
     assert(resources.every(sample=>Number.isFinite(sample[key])));
     assert(resources.slice(2).every(sample=>sample[key]<=Math.max(resources[0][key],resources[1][key])*1.15+4),'growth in '+key)
   }
   assert.deepStrictEqual(errors,[]);await b.close();process.exit(0)
 }
 if(!suite||suite==='menus'){
 for(let mode of [0,1,3]){
   await p.tap('[data-play="'+Number(mode>=2)+'"]');
   assert.equal(await p.locator('#gpEvents [data-format]').count(),mode>=2?3:6);
   await p.tap('#gpEvents [data-format="'+(mode%2?2:0)+'"]');
   await p.tap('[data-pace="2"]');await p.waitForSelector('#driversPanel');
 if(!mode){
   for(let d=0;d<8;d++){await p.locator('#gpRoster button').nth(d).tap();assert.equal(await p.locator('#gpName').textContent(),await p.evaluate(d=>names[d],d))}
   await p.tap('#gpNext');assert.equal(await p.evaluate(()=>val('driver')),0);
   await p.keyboard.press('ArrowLeft');assert.equal(await p.evaluate(()=>val('driver')),7);
   assert.equal(await p.locator('#hearDriver').count(),0);
 }
 await p.locator('#gpRoster button').nth(3).tap();
 if(!mode){await p.waitForFunction(()=>[0,1,2,3].every(k=>driverArt[k]?.naturalWidth===1254));await p.waitForTimeout(450);console.log('DRIVER_SHOT_'+(await p.screenshot({type:'jpeg',quality:82})).toString('base64'))}
 await p.tap('#gpConfirm');await p.waitForSelector('#fleetPanel');
 if(await p.evaluate(m=>gpBattleStats!==!!(m%2),mode))await p.tap('#fleetMode');
for(let j=0;j<8;j++){await p.locator('#samples button').nth(j).tap();assert(await p.evaluate(([j,battle])=>highlight===j&&$('modelClass').textContent.includes(handling[j].feel)&&$('specs').textContent.includes(Math.round(brakeRate(handling[j],battle))+' m/s²')&&$('modelName').textContent===cars[j]&&$('specs').textContent.includes(Math.round((battle?37+.65*j:cruise(j))/MPH)+' mph'),[j,!!(mode%2)]))}await p.tap('#rightCar');assert.equal(await p.evaluate(()=>highlight),0);await p.keyboard.press('ArrowRight');assert.equal(await p.evaluate(()=>highlight),1);await p.tap('#rightCar');if(!mode){await p.waitForFunction(()=>[0,1,2,3].every(k=>driverArt[k]?.naturalWidth===1254&&window.gpMotorSheets?.[k]?.naturalWidth===1536));await p.waitForTimeout(150);console.log('STUDIO0_'+(await p.locator('#fleetPanel').screenshot({type:'jpeg',quality:90})).toString('base64'))}await p.tap('#take');
 await p.waitForSelector('#venuePanel');
 assert((await p.locator('#pitChoices button').count())>=(mode%2?6:12));
 await p.locator('#pitChoices button').nth(mode?0:4).tap();
 await p.tap('#pitReady');await p.waitForSelector('#setupPanel');
 assert.equal(await p.evaluate(()=>val('driver')),3);assert.equal(await p.evaluate(()=>val('car')),2);
 assert.equal(await p.locator('#private').isVisible(),mode>=2);
 await p.locator('#setupPanel [data-options]').first().tap();assert.equal(await p.evaluate(()=>val('level')),2);await p.goBack();await p.waitForSelector('#setupPanel');
 assert.equal(await p.evaluate(()=>val('driver')),3);if(!mode)assert.equal(await p.evaluate(()=>val('track')),4);






 if(mode<2){await p.tap('#start');
 // Race setup waits for the audio pipeline before entering the grid.
 await p.waitForFunction(()=>active&&!arming);
 assert(await p.evaluate(b=>active&&W.bowl===b,!!mode));
 // Poll audio independently of costly software-rendered frames.
 await p.waitForFunction(()=>musicOn&&playing>=0&&!music.paused&&music.currentTime>0&&pitMixer.status().enabled&&pitMixer.status().context==='running',null,{polling:50}).catch(async err=>{
   console.error('Grid audio',await p.evaluate(()=>JSON.stringify({active,paused,musicOn,playing,track:music.currentSrc,position:music.currentTime,stopped:music.paused,ready:music.readyState,error:music.error?.message,mixer:pitMixer.status()})));
   throw err
 });
 if(!mode){
   await p.tap('#sound');assert(await p.evaluate(()=>!pitMixer.status().enabled));







   await p.tap('#musicRace');
   assert(await p.evaluate(()=>!pitMixer.status().enabled&&!musicOn&&music.paused));
   // Player preferences persist between events. Restore both for the battle audio check.
   await p.tap('#sound');
   await p.tap('#musicRace');
   assert(await p.evaluate(()=>wantEffects&&wantMusic));
   const priorSize=p.viewportSize();
   await p.setViewportSize({width:640,height:360});
   if(!suite)await tracks(p,0,12);

   await p.setViewportSize(priorSize);
   await p.evaluate(()=>{active=true});
 }
 await p.evaluate(()=>exit('test'))}else assert(await p.locator('#start').isDisabled());await p.evaluate(()=>openPanel('home',false));await p.waitForSelector('#homePanel')}
 }
 if(suite==='menus'){assert.deepStrictEqual(errors,[]);await b.close();process.exit(0)}
 await p.setViewportSize({width:640,height:360});
}else {await p.setViewportSize({width:480,height:300});await p.tap('#enter');}
 // Exercise the full menus on the host and final guest. Seat the other
 // ten peers directly to avoid twelve simultaneous software-rendered garages.
 if(suite==='network'&&i>0&&i<11){
   await p.setViewportSize({width:360,height:240});
   await p.evaluate(i=>{
     mode=2;raceFormat=0;$('driver').selectedIndex=i%8;$('car').selectedIndex=0;
     configure();openPanel('setup',false);
     cancelAnimationFrame(castFrame)
   },i);
   await p.waitForSelector('#setupPanel');pages.push(p);console.log('Lobby seat',i);continue
 }
 await p.tap('[data-play="1"]');await p.tap('#gpEvents [data-format="0"]');await p.tap('[data-pace="1"]');await p.locator('#gpRoster button').nth(i%8).tap();
 if(!i){await p.waitForTimeout(450);console.log('WIDE_SHOT_'+(await p.screenshot({type:'jpeg',quality:82})).toString('base64'))}
 await p.tap('#gpConfirm');await p.tap('#samples button:first-child');if(!process.studioShot){process.studioShot=true;await p.waitForFunction(()=>[0,1,2,3].every(k=>driverArt[k]?.naturalWidth===1254&&window.gpMotorSheets?.[k]?.naturalWidth===1536));await p.waitForTimeout(150);console.log('STUDIO1_'+(await p.locator('#fleetPanel').screenshot({type:'jpeg',quality:90})).toString('base64'))}await p.tap('#take');await p.locator('#pitChoices button').first().tap();await p.tap('#pitReady');await p.waitForSelector('#setupPanel');pages.push(p)}
const host=pages[0],last=pages.at(-1);
if(!suite||suite==='network'){
console.log('Connecting',pages.length);await host.tap('#host');await host.waitForFunction(()=>!pending&&peer);let code=await host.evaluate(()=>room);for(let p of pages.slice(1)){await p.evaluate(code=>{$('code').value=code;$('join').click()},code);
 await p.waitForFunction(()=>connected||(!pending&&!peer),null,{polling:50});
 if(!await p.evaluate(()=>connected)){
   console.log('Retrying disconnected seat',pages.indexOf(p));
   await p.fill('#code',code);await p.tap('#join')
 }
 await p.waitForFunction(()=>connected).catch(async e=>{console.error('seat',pages.indexOf(p),await p.locator('#status').textContent(),await host.locator('#status').textContent(),errors);throw e})}await host.waitForFunction(()=>clients.size===11&&grid.filter(Boolean).length>=11);
console.log('12 seats connected');await host.bringToFront();
await host.waitForFunction(()=>!$('start').disabled&&clients.size===11);
await host.evaluate(()=>$('start').click());
await host.waitForFunction(()=>!!arming||!!gridLoad||active);
const gridStart=Date.now();console.log('Grid initiated');
await host.waitForFunction(()=>active||gridLoad?.built,null,{timeout:90000,polling:500});
console.log('Host course built');
await Promise.all(pages.map((p,i)=>p.waitForFunction(()=>active&&W.k.every(a=>!a.bot),null,{timeout:180000,polling:500}).catch(async err=>{
 console.error('Host on timeout',await host.evaluate(()=>({active,arming:!!arming,loading:!!gridLoad,built:gridLoad?.built,remaining:gridLoad?.waiting.size,hostWarm:gridLoad?.hostWarming,status:$('status').textContent})));
 console.error('Start timeout',i,await p.evaluate(()=>({active,connected,seat:me,loading:!!gridLoad,clients:clients.size,bots:W?.k?.filter(a=>a.bot).length,status:$('status').textContent})));throw err
})));console.log('Full grid active ms',Date.now()-gridStart);await host.waitForFunction(()=>{let c=$('gp-depth');return !c.hidden&&c.width>300&&c.getContext('webgl').getError()===0});// Screenshots are taken by the track tests. Check live frame progression here.
const before=await host.evaluate(()=>race3D.frames);console.log('Host baseline',before);
await host.waitForFunction(before=>race3D.frames>=before+3,before,{timeout:120000,polling:250}).catch(async e=>{console.log('Host stalled',await host.evaluate(()=>({hidden:document.hidden,paused,active,frames:race3D.frames,problem:race3D.problem,time:W.time,pending:gridDisplay?.pending,serial:gridDisplay?.serial})));throw e});
console.log('All seats racing, host frames progressing',Date.now()-gridStart);
// Background tabs may deliberately skip draws. Verify each player's view
// in the foreground, with all twelve room connections still present.
for(const [index,page] of pages.entries()){
 await page.bringToFront();
 try{
   await page.waitForFunction(()=>active&&race3D.frames>0&&!$('gp-depth').hidden,null,{timeout:120000,polling:500});
   console.log('View rendered',index,Date.now()-gridStart)
 }catch(error){
   console.error('Missing view',index,await page.evaluate(()=>({active,hidden:document.hidden,connected,me,paused,reclaiming,loading:!!gridLoad,rendered:race3D.frames,pending:gridDisplay?.pending,renderer:$('play').dataset.rendererStatus,problem:race3D.problem,time:W.time})));
   throw error
 }
}
await host.bringToFront();
console.log('All 12 views rendered ms',Date.now()-gridStart);await host.evaluate(()=>{W.k[0].item=1;fire(W.k[0])});await last.waitForFunction(()=>W.fx?.some(e=>e[2]==="use"&&e[3]===1));await last.bringToFront();await last.keyboard.down("ArrowUp");await host.waitForFunction(()=>inputs[11]?.g===1&&W.k[11].v>2);await last.keyboard.up("ArrowUp");await host.waitForFunction(()=>inputs[11]?.g===0);let box=await last.locator('#wheel').boundingBox();await last.mouse.move(box.x+box.width*.5+await last.evaluate(()=>{measureWheel();return reach*.56}),box.y+box.height*.5);await last.mouse.down();await host.waitForFunction(()=>inputs[11]?.s>.2&&inputs[11].s<.7&&W.k[11].turn>.15);await last.mouse.up();await host.waitForFunction(()=>inputs[11]?.s===0);await host.evaluate(()=>W.done=true);await last.waitForFunction(()=>!active&&$('result').textContent);await host.bringToFront();await host.tap('#switchRoom');await host.locator('#start').scrollIntoViewIfNeeded();await host.tap('#start');await Promise.all(pages.map(p=>p.waitForFunction(()=>active&&W.bowl))).catch(async e=>{console.error(errors.slice(0,3),await host.evaluate(()=>[active,W.bowl,$('status').textContent,clients.size]),await Promise.all(pages.map(q=>q.evaluate(()=>({active,bowl:W.bowl,connected,time:W.time,rejected:$('play').dataset.rejectedFrames})))));throw e});await last.evaluate(()=>exit('test'));await host.waitForFunction(()=>W.k[11].bot);
// Release the ten clients from the completed full-grid test before Quick Match.
await Promise.all(pages.slice(1,11).map(p=>p.close()));
if(suite==='network'){assert.deepStrictEqual(errors,[]);await b.close();process.exit(0)}
}
if(!suite||suite==='reconnect'){
for(let p of [host,last]){
 await p.evaluate(()=>{exit('test');mode=2;configure();openPanel('setup',false);$('gpQuick').click()});
 await p.waitForFunction(()=>peer&&!pending,null,{polling:50}).catch(async err=>{console.error('quick failed',await p.evaluate(()=>[room,guest,connected,pending,$('status').textContent]),errors.slice(0,3));throw err});
 console.log('quick seat',await p.evaluate(()=>[peer.id,room,me,guest,connected,$('status').textContent]));
}
await last.waitForFunction(()=>connected&&me===1,null,{polling:50});
assert.equal(await host.evaluate(()=>room),await last.evaluate(()=>room),'Quick Match split rooms');
await host.waitForFunction(()=>!$('start').disabled&&!pending&&!guest&&ready&&bg.naturalWidth&&clients.size===1&&grid[1],null,{polling:50});
// Drop the guest in the lobby as well as during the race.
await last.evaluate(()=>{window.lobbyLink=up;up.close()});
await last.waitForFunction(()=>connected&&!reclaiming&&up&&up!==window.lobbyLink&&up.open&&me===1);
await host.waitForFunction(()=>clients.size===1&&grid[1]);
await host.evaluate(()=>$('start').click());await Promise.all([host,last].map(p=>p.waitForFunction(()=>active,null,{polling:50}).catch(async e=>{
 console.error('Quick launch',await p.evaluate(()=>[active,!!arming,guest,connected,!!peer,$('status').textContent]));throw e
})));
await last.evaluate(()=>{window.dropped=up;up.close()});
await last.waitForFunction(()=>active&&up&&up!==window.dropped&&up.open&&me===1&&!W.k[1].bot);
await host.waitForFunction(()=>clients.size===1&&grid[1]&&!W.k[1].bot);
await last.evaluate(()=>exit('done'));await host.evaluate(()=>exit('done'));
if(suite==='reconnect'){assert.deepStrictEqual(errors,[]);await b.close();process.exit(0)}
}
const cupTracks=[];
for(let n=0;n<3;n++){
 await host.evaluate(()=>{exit('test');mode=0;raceFormat=1;careerRun=false;openPanel('venue',false)});
 assert.equal(await host.locator('#pitChoices button').count(),3);await host.locator('#pitChoices button').nth(n).tap();await host.tap('#pitReady');
 await host.waitForSelector('#setupPanel');
 assert(await host.evaluate(n=>val('eventMode')===1&&val('track')===4*n&&$('start').textContent.includes(cups[n])&&courses.slice(n*4,n*4+4).every(c=>$('route').textContent.includes(c)),n));
 if(n===1)console.log('PLAN_'+(await host.locator('#route').screenshot({type:'jpeg',quality:85})).toString('base64'));
 await host.tap('#start');
 await host.waitForFunction(()=>active&&!arming);
 cupTracks.push(...await host.evaluate(async n=>{
   const ids=[];
   for(let i=0;i<4;i++){
     if(!active||!W.cup||W.id!==n*4+i||round!==i)throw Error('cup course '+n+' / '+i);
     if(i&&(!W.cupBoard||W.cupBoard.length!==12||W.cupBoard.some(([rank,last,total],slot)=>rank<1||rank>12||last<1||total!==points[slot])))throw Error('cup update');
     ids.push(W.id);finish();if(i<3){$('start').click();const end=performance.now()+40000;while((arming||gridLoad||!active)&&performance.now()<end)await new Promise(r=>setTimeout(r,60))}
   }
   if(active||!$('result').textContent.includes(cups[n]+' · Cup final')||points.reduce((a,b)=>a+b,0)!==312)throw Error('cup result '+n);
   if(document.querySelectorAll('.cupTable tbody tr').length!==12||document.querySelectorAll('.cupTable .ownFinish').length!==1)throw Error('cup standings');
   return ids
 },n))
 if(n===1)console.log('RESULTS_'+(await host.locator('#result').screenshot({type:'jpeg',quality:85})).toString('base64'));
}
assert.deepEqual(cupTracks,Array.from({length:12},(_,i)=>i));
console.log('Cup coverage',cupTracks.join(','));
await host.evaluate(async()=>{show(true);let hashes=new Set();for(let i=0;i<13;i++){begin(i%12,i===12,1);artwork(i);await loading.decode();await new Promise(r=>setTimeout(r,50));if(!artCanvas||new Set(scenery.map(a=>a.tile)).size!==30)throw Error("missing decor "+i);for(let j=0;j<30;j++){let data=artCanvas.getContext("2d").getImageData(j%6*128,Math.floor(j/6)*128,128,128).data,count=0,hash=0;for(let k=3;k<data.length;k+=4)if(data[k]>128){count++;hash=Math.imul(hash^data[k-2]^k,16777619)}if(count<200||hashes.has(hash))throw Error("empty or duplicate "+i+" "+j);hashes.add(hash)}if(!W.bowl){let plan=railPlan(),n=plan.filter((s,j)=>Math.abs(s)===1&&!courseTurns.some(t=>j>=t.inlet-1&&j<t.exit+2)).length;
for(const t of courseTurns)for(let r=t.inlet-1;r<=t.exit+1;r++)if(plan[r]!==t.side)throw Error('missing turn rail '+i+' '+r);
if(!n||n>[64,40,20][W.id>>2]||shortcuts.some(c=>plan[c.start]||Math.abs(plan[c.end])===1))throw Error('rail layout '+i+' '+n);let j=plan.findIndex(s=>Math.abs(s)===1),a=path[j],b=path[j+1],h=angle(a,b),side=plan[j],v=13.25*(a.width+b.width)/2*cos(((a.bank||0)+(b.bank||0))/2),k={x:(a.x+b.x)*.5+side*v*cos(h),z:(a.z+b.z)*.5-side*v*sin(h),h:h+side*.3,v:65,slide:0,slot:0};const original={...k};roadEdge(k,j);if(k.v>=65||Math.abs(wrap(k.h-original.h))>1e-6||dist(k,original)<.01)throw Error('rail contact '+i)}let district=cityLots();if(district.length<30||district.some(o=>!clearSite(o,29)||(W.bowl&&Math.max(Math.abs(o.x),Math.abs(o.z))<=108)))throw Error('district clearance '+i);draw();let c=$('gp-depth'),g=c.getContext('webgl'),pixel=new Uint8Array(4);g.readPixels(c.width>>1,Math.floor(c.height*.34),1,1,g.RGBA,g.UNSIGNED_BYTE,pixel);let err=g.getError();if(c.hidden||err||!pixel[3])throw Error('mesh '+i+' hidden='+c.hidden+' GL='+err+' alpha='+pixel[3])}});await last.evaluate(async()=>{show(true);for(let i=0;i<13;i++){begin(i%12,i===12,1);artwork(i);await loading.decode();await new Promise(r=>setTimeout(r,40));if(!artCanvas)throw Error("fallback art");draw()}});await last.bringToFront();await last.evaluate(()=>{begin(0,true,1);W.k[0].bot=false;W.time=1;show(true)});
if(!suite)await touchChecks(last);
await host.evaluate(()=>{begin(0,false,1);W.time=1;show(true);let i=path.findIndex(p=>p.type==='glider'&&p.pad),k=W.k[0];Object.assign(k,{x:path[i].x,z:path[i].z,h:path[i].h,q:i,v:90,bot:true});for(let j=0;j<55;j++)step(1/60,[]);if(k.air!==2)throw Error('no wings');draw();active=false});console.log('GLIDE'+(await host.screenshot({type:'jpeg',quality:75})).toString('base64'));for(let id of [1,7,9]){await host.evaluate(async id=>{await halls.decode();begin(id,false,1);artwork(id);await loading.decode();await new Promise(r=>setTimeout(r,50));W.time=4;let h=exhibits.find(a=>a.kind==='hall'&&a.i>10&&!path[a.i].type),i=h.i-4,k=W.k[0];Object.assign(k,{x:path[i].x,z:path[i].z,h:path[i].h,q:i,v:90});draw();if($('gp-depth').hidden)throw Error('renderer failed')},id);console.log('SCENE'+id+'_'+(await host.screenshot({type:'jpeg',quality:76})).toString('base64'))}await host.evaluate(()=>{begin(0,false,1);W.time=3;let i=path.findIndex(p=>p.runway===7),k=W.k[0];Object.assign(k,{x:path[i].x,z:path[i].z,h:path[i].h,q:i,v:90});draw()});console.log('SCENE99_'+(await host.screenshot({type:'jpeg',quality:80})).toString('base64'));await host.emulateMedia({reducedMotion:'no-preference'});await host.evaluate(()=>{begin(0,false,1);W.time=3;let k=W.k[me];draw();let w=ctx.canvas.width,h=ctx.canvas.height;W.shots=[];for(let a of W.k)Object.assign(a,{boost:0,charge:0,shield:0,mag:0,air:0});function pixels(small){$('subtle').checked=small;ctx.clearRect(0,0,w,h);effects(k,w,h);let data=ctx.getImageData(0,0,w,h).data,n=0;for(let i=3;i<data.length;i+=4)if(data[i]>60)n++;return n}for(let i=0;i<16;i++){W.fx=[];emitFX(i<10?'use':['pickup','launch','land','bump','hit','block'][i-10],i<14?i:9,k);W.time+=.16;let loud=pixels(false),quietCount=pixels(true);if(loud<150||loud<=quietCount)throw Error('effect visibility '+i+' '+loud+'/'+quietCount);W.time+=1.1;if(pixels(false))throw Error('effect linger '+i)}for(let prop of ['boost','charge','air','shield','mag']){k[prop]=2;k.airY=0;k.vy=0;if(pixels(false)<30||pixels(true))throw Error('sustained '+prop);k[prop]=0}$('subtle').checked=false});for(let i of [9,6,1]){await host.evaluate(i=>{begin(9,false,1);let a=W.k[0],b=W.k[1];for(let k of W.k.slice(2)){k.x+=800;k.end=0}b.x=a.x+sin(a.h)*5+cos(a.h)*3.6;b.z=a.z+cos(a.h)*5-sin(a.h)*3.6;W.time=3;a.item=i===1?6:i;b.shield=i===1?2:0;fire(a);W.time+=.19;draw();if(!$('feedback').textContent.includes(i===1?'blocked':'hit'))throw Error('missing feedback')},i);console.log('SCENE'+(100+i)+'_'+(await host.screenshot({type:'jpeg',quality:82})).toString('base64'))}
await host.emulateMedia({reducedMotion:'reduce'});await host.evaluate(()=>{if(!quiet.matches)throw Error('motion setting');for(let i=0;i<10;i++){W.k[0].item=i;fire(W.k[0]);draw()}});await host.bringToFront();await host.evaluate(()=>show(false));await host.tap('#setupPanel [data-options]');await host.locator('#studio summary').click();await host.selectOption('#sample','hit9');const previews=await host.evaluate(()=>pitMixer.status().previewCount);
await host.click('#listen');
await host.waitForFunction(before=>pitMixer.status().previewCount>before&&pitMixer.status().loaded>0,previews);
await host.waitForFunction(()=>{const sound=pitMixer.status();return !sound.preview&&sound.effects===0&&(sound.context==='suspended'||musicLobby&&wantEffects&&sound.context==='running')});
if(!await host.evaluate(()=>pitMixer.status().enabled))await host.click('#garageSound');await host.waitForFunction(()=>pitMixer.status().enabled);await host.evaluate(()=>{begin(0,false,1);show(true);W.time=2;let j=path.findIndex(p=>p.magnet==='loop'),a=path[j];Object.assign(W.k[me],{q:j,x:a.x,z:a.z,h:a.h,v:58});step(1/60,[]);if(!W.k[me].assist)throw Error('magnet pad inactive')});await host.waitForFunction(()=>pitMixer.status().magneticGain>.09);await host.evaluate(()=>{let j=path.findIndex((p,i)=>i&&p.type!=='loop'&&path[i-1].type==='loop'),a=path[j];Object.assign(W.k[me],{q:j,x:a.x,z:a.z,h:a.h,assist:0,railT:null})});await host.waitForFunction(()=>pitMixer.status().magneticGain<.002);await host.evaluate(()=>{begin(0,true,1);show(true);W.time=1;for(let i=0;i<10;i++)emitFX('use',i,W.k[0]);$('mixVolume').value=41;$('mixVolume').oninput()});await host.waitForFunction(()=>pitMixer.status().loaded>=4);assert(await host.evaluate(()=>pitMixer.status().effects<=8&&localStorage.getItem('gp.volume')==='41'));await host.click('#sound');await host.waitForFunction(()=>!pitMixer.status().enabled&&!pitMixer.status().effects&&pitMixer.status().context==='suspended');await host.evaluate(()=>show(false));await host.tap('#setupPanel [data-options]');await host.click('#score summary');const beforeMusic=await host.evaluate(()=>wantMusic);
await host.click('#musicGarage');assert.equal(await host.evaluate(()=>wantMusic),!beforeMusic);
await host.click('#musicGarage');assert.equal(await host.evaluate(()=>wantMusic),beforeMusic);
for(let i=0;i<13;i++){
 await host.selectOption('#songChoice',String(i));
 await host.click('#songPreview');
 await host.waitForFunction(i=>previewTrack===i&&(music.currentSrc.endsWith('/'+i+'.mp3')||i===12&&music.currentSrc===arenaURL)&&music.duration>25&&music.currentTime>.1&&!music.paused,i);
 await host.click('#songPreview');
 assert(await host.evaluate(()=>previewTrack===-1&&music.paused))
}
assert.equal(await host.evaluate(()=>wantMusic),beforeMusic);
assert(await host.evaluate(()=>music.paused));
for(let type of ['tunnel','screw','mural']){await host.evaluate(async type=>{await heroes.decode();begin(3,false,1);show(true);active=false;let i=type==='mural'?exhibits.find(a=>a.kind==='mural').i-4:path.findIndex(p=>p.type===type)+(type==='screw'?4:3);let k=W.k[0];Object.assign(k,{x:path[i].x,z:path[i].z,h:path[i].h,q:i,v:80});W.time=4;draw();if($('gp-depth').hidden)throw Error('no 3D')},type);console.log('TOUR'+type+'_'+(await host.screenshot({type:'jpeg',quality:77})).toString('base64'))}for(let client of [host,last]){await client.emulateMedia({reducedMotion:'no-preference'});await client.evaluate(async()=>{show(true);active=false;let hashes=new Set();for(let i=0;i<13;i++){begin(i%12,i===12,1);W.time=3;draw();await panorama.decode();draw();let k=W.k[0],cam={sn:0,cs:1,si:0};vista(k,640,360,cam);let a=horizonCanvas.toDataURL();if(hashes.has(a))throw Error('duplicate vista');hashes.add(a);vista(k,640,360,{sn:Math.sin(.32),cs:Math.cos(.32),si:0});if(a===horizonCanvas.toDataURL())throw Error('yaw');vista({...k,x:k.x+600,z:k.z-390},640,360,{sn:Math.sin(2*Math.PI),cs:1,si:0});if(a!==horizonCanvas.toDataURL())throw Error('world drift');for(let type of ['loop','tunnel']){let n=path.findIndex(a=>a.type===type);if(n<0)continue;Object.assign(k,{q:n+3,x:path[n+3].x,z:path[n+3].z,h:path[n+3].h});draw()}}});await client.emulateMedia({reducedMotion:'reduce'});await client.evaluate(()=>{let k=W.k[0];vista(k,640,360,{sn:0,cs:1,si:0});let a=horizonCanvas.toDataURL();vista(k,640,360,{sn:.6,cs:.8,si:.2});if(a!==horizonCanvas.toDataURL())throw Error('motion preference')})}
await host.emulateMedia({reducedMotion:'no-preference'});for(let id of [0,1,11,13,14,15,16,17]){await host.evaluate(async id=>{begin(id===14?11:id>=13?0:id,false,1);W.time=.75;let i=id===16?path.findIndex(a=>a.magnet==="loop")-1:id===17?path.findIndex(a=>a.type==="screw"&&Math.cos(a.bank)<-.8):id===15?railPlan().findIndex(v=>Math.abs(v)===1):id===14?path.findIndex(a=>a.type==="glider"&&a.lip):id===13?path.reduce((best,a,j)=>(a.y||0)>(path[best].y||0)?j:best,0):path.findIndex((a,j)=>j>4&&!a.type&&!a.runway),k=W.k[0];Object.assign(k,{x:path[i].x,z:path[i].z,h:path[i].h,q:i,v:90});if(id===13||id===17){k.assist=1;for(let n=0;n<40;n++){draw();if(n%4===3)await new Promise(resolve=>requestAnimationFrame(resolve))}}if(id===14){k.air=2;k.airY=path[i].y;k.vy=19;let best=9;for(let n=0;n<12;n++)for(let j=0;j<3;j++){let d=Math.abs(wrap(j*TAU/3+n*2.4+11+.94*.75-k.h-.22));if(d<best){best=d;W.time=n*5.8+1.0125}}}draw();await panorama.decode();draw()},id);console.log('VISTA'+id+'_'+(await host.screenshot({type:'jpeg',quality:82})).toString('base64'))}await host.emulateMedia({reducedMotion:'no-preference'});await host.evaluate(async()=>{
 let c=document.createElement('canvas');c.width=96;c.height=64;let gl=c.getContext('webgl'),pass=createSkyPass(gl);
 function frame(yaw=0,pitch=0,roll=0,x=0){let cam={x,y:x,z:x,F:54,cs:cos(yaw),sn:sin(yaw),co:cos(pitch),si:sin(pitch),roll};if(!pass(cam,96,64,null))throw Error('missing sky');let pixels=new Uint8Array(96*64*4);gl.readPixels(0,0,96,64,gl.RGBA,gl.UNSIGNED_BYTE,pixels);if(gl.getError()||pixels[3]!==255)throw Error('render');return pixels}
 let diff=(a,b)=>a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0)/a.length;
 for(let id=0;id<13;id++){begin(id%12,id===12,1);loadVista(id);await panorama.decode();let a=frame(.42);if(diff(a,frame(.42,0,0,1800))!==0||diff(a,frame(.42+TAU))>.01)throw Error('drift');for(let b of [frame(1.8),frame(.42,.65),frame(.42,0,1.1)])if(diff(a,b)<2)throw Error('orientation');if(diff(frame(Math.PI-.0001),frame(-Math.PI+.0001))>2)throw Error('wrap');frame(.42,Math.PI/2);frame(.42,-Math.PI/2)}
});await host.evaluate(async()=>{
 // Observe the first grid before the next animation frame advances the clock.
 window.testStartGrid=async()=>{
   if(active||arming)throw Error('Previous race still active');
   $('start').click();const deadline=performance.now()+45000;
   while(arming||gridLoad||!active){if(performance.now()>deadline)throw Error('Grid failed to open');await new Promise(r=>setTimeout(r,20))}
 };
 exit('trial test');mode=0;configure();openPanel('setup',false);$('eventMode').selectedIndex=3;preview();await window.testStartGrid();
 if(!W.trial||W.k.length!==1||boxes.length||W.time< -8||W.time>=0)throw Error('trial grid');
 $('gpPause').click();if(!paused||$('gpBreak').hidden)throw Error('pause');
 $('snap').click();if(!photo||$('lensTools').hidden||fxCamera.flat)throw Error('photo mode');
 const start=fxCamera.x,z=fxCamera.z;
 $('lensOrbit').value=85;$('lensHeight').value=3;$('lensRange').value=6;
 let picture=captureFrame();if(Math.hypot(start-fxCamera.x,z-fxCamera.z)<1||picture.width<220||picture.toDataURL().length<5000)throw Error('photo export');
 $('closeLens').click();if(photo||!paused||!$('lensTools').hidden)throw Error('photo exit');
 $('gpRestart').click();while(gridLoad)await new Promise(r=>setTimeout(r,30));if(paused||!W.trial||W.time< -8||W.time>=0)throw Error('restart');
 const k=W.k[0];W.time=0;watchLap();k.v=90;k.boost=1;draw();if($('speedPod').hidden||+$('speedMPH').textContent!==Math.round(90/MPH)||$('chargeLabel').textContent!=='BOOST')throw Error('race instruments');W.time=75;k.q=N;markLap(k);k.end=75;watchLap();finish();
 if($('gpCeremony').hidden||tour.xp<40||tour.times['trial'+W.id]!==75)throw Error('trial record');
 await window.testStartGrid();W.time=.05;if(!ghostPose())throw Error('ghost load');
 const ghostKey='gp.ghost.'+W.id;
 const savedGhost=JSON.parse(localStorage.getItem(ghostKey));
 localStorage.setItem(ghostKey,JSON.stringify({...savedGhost,layout:'old-layout'}));
 resetTiming();if(ghostPose())throw Error('ghost from changed track');
 watchLap();W.time=80;W.k[0].q=N;markLap(W.k[0]);watchLap();
 if(tour.times['trial'+W.id]!==75||JSON.parse(localStorage.getItem(ghostKey)).time!==80)throw Error('ghost replacement or record lost');
 W.k[0].end=80;finish();
 localStorage.setItem(ghostKey,JSON.stringify(savedGhost));await window.testStartGrid();W.time=.05;
 tour.xp=120;clubSummary();$('gpVariant').click();$('gpPaint').selectedIndex=1;$('gpPaint').onchange();draw();
 if(!tour.special||tour.paint!==1||$('gp-depth').hidden||$('gp-depth').getContext('webgl').getError())throw Error('garage');
 exit('test');openPanel('fleet',false);pick(1);$('kitrim').selectedIndex=2;$('kitrim').onchange();pick(4);if($('kitrim').selectedIndex)throw Error('rim leaked');pick(1);if($('kitrim').selectedIndex!==2||JSON.parse(localStorage.getItem('gp.club.v1')).kits[1].rim!==2)throw Error('garage save');
});
const controlsSheet=await host.evaluate(async()=>{
 mode=0;configure();openPanel('setup',false);await window.testStartGrid();W.time=1;
 $('gpPause').click();$('snap').click();
 const sheet=document.createElement('canvas');sheet.width=900;sheet.height=8*164;
 const g=sheet.getContext('2d'),studio=document.createElement('canvas');studio.width=300;studio.height=164;
 const a=W.k[me],gl=$('gp-depth').getContext('webgl');
 for(let ch=0;ch<8;ch++){
   a.c=ch;a.d=0;tour.special=false;
   studio.getContext('2d').clearRect(0,0,studio.width,studio.height);
   if(!race3D.studio(studio,ch,.96))throw Error('cockpit studio '+ch);
   g.fillStyle='#172945';g.fillRect(0,ch*164,300,164);g.drawImage(studio,0,ch*164);
   g.fillStyle='white';g.font='bold 13px sans-serif';g.fillText(cars[ch],8,ch*164+16);
   for(let side of [-1,1]){
     a.v=80;a.turn=side;a.lean=side;a.dive=.25;$('lensOrbit').value=side*104;$('lensHeight').value=2.25;$('lensRange').value=4;
     const frame=captureFrame();if(fxCamera.flat||gl.getError())throw Error('cockpit turn '+ch);
     g.drawImage(frame,side<0?300:600,ch*164,300,164)
   }
 }
 $('closeLens').click();exit('checked');return sheet.toDataURL('image/jpeg',.9).split(',')[1]
});console.log('COCKPITS_'+controlsSheet);
assert.deepStrictEqual(errors,[]);await b.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)})