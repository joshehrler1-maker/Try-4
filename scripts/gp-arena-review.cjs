require('./gp-guardian-attacks.cjs');
const {chromium}=require('playwright'),{PeerServer}=require('peer'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
(async()=>{
 const root=process.cwd(),server=http.createServer((req,res)=>{const name=decodeURIComponent(req.url.split('?')[0]).replace(/^\//,'');const file=path.resolve(root,name);if(!file.startsWith(root+path.sep)||!(name==='pawtopia-grand-prix.html'||name==='guardian-studio.html'||name.startsWith('assets/'))||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);return res.end();}res.setHeader('Content-Type',name.endsWith('.js')?'application/javascript':name.endsWith('.html')?'text/html':name.endsWith('.mp3')?'audio/mpeg':name.endsWith('.webp')?'image/webp':name.endsWith('.json')?'application/json':name.endsWith('.jpg')?'image/jpeg':name.endsWith('.svg')?'image/svg+xml':'text/plain');res.end(fs.readFileSync(file));}).listen(9021);
 const signal=PeerServer({alive_timeout:60000,port:9020,path:'/'}),browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding']}),errors=[];
 try{
 const context=await browser.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:1}),p=await context.newPage();p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});p.on('console',m=>{if(m.text().startsWith('GIANT_VIEW='))console.log(m.text());if(m.type()==='error'||m.type()==='warning')console.log(m.text().slice(0,220))});await p.goto('http://localhost:9021/pawtopia-grand-prix.html');await p.waitForFunction(()=>ready&&bg.naturalWidth);
 const studio=await context.newPage();
 studio.on('pageerror',e=>errors.push(e.message));
 await studio.goto('http://localhost:9021/guardian-studio.html');
 await studio.waitForFunction(()=>ready&&document.querySelector('#status').textContent==='');
 for(const [category,count] of [['Idle',8],['Walk',4],['Turn',6],['Taunt',6],['Recover',4],['Chase',4],['React',8],['Throw',4]]){
   await studio.click('[data-mode="'+category+'"]');
   assert.equal(await studio.locator('#takes button').count(),count);
   await studio.locator('#takes button').last().click();
   await studio.waitForFunction(()=>clock>.09&&ready);
   assert(await studio.evaluate(()=>gl.getError()===0))
 }
 await studio.click('[data-mode="React"]');
 await studio.waitForFunction(()=>mode==='React'&&clock>.15&&ready);
 assert(await studio.evaluate(()=>gl.getError()===0));
 await studio.click('[data-mode="Chase"]');
 await studio.waitForFunction(()=>ready&&clock>.33);
 await studio.locator('#tempo').fill('50');
 assert.equal(await studio.locator('#rate').textContent(),'0.5×');
 await studio.locator('#tempo').fill('100');
 await studio.click('[data-mode="Throw"]');
 await studio.waitForFunction(()=>mode==='Throw'&&clock>.12);
 assert.equal(await studio.locator('#moves button').count(),4);
 await studio.locator('#moves button').nth(3).click();
 await studio.waitForFunction(()=>move===3&&clock>.54&&ready);
 await studio.click('#play');
 assert(await studio.evaluate(()=>paused&&gl.getError()===0));
 await studio.selectOption('select','1');
 await studio.waitForFunction(()=>id===1&&ready&&document.querySelector('#status').textContent==='');
 assert(await studio.evaluate(()=>document.querySelector('.save').href.includes('/rig-1.glb')&&gl.getError()===0));
 assert.match(await studio.locator('#moves').innerText(),/Nine-Tail Firestorm/i);
 await studio.close();
 const guardianCheck=await p.evaluate(async()=>{
   const canvas=document.createElement('canvas');canvas.width=256;canvas.height=256;
   const gl=canvas.getContext('webgl',{antialias:false});if(!gl)throw Error('Guardian WebGL unavailable');
   gl.viewport(0,0,256,256);for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);gl.enable(gl.DEPTH_TEST);
   const pixels=new Uint8Array(256*256*4),counts=[];
   const proof=document.createElement('canvas');proof.width=800;proof.height=600;
   const paint=proof.getContext('2d');paint.fillStyle='#273149';paint.fillRect(0,0,800,600);
   const cam={x:0,y:.57,z:-1.46,cs:1,sn:0,co:1,si:0,roll:0},bounds={tx:.67,up:.81*.67};
   // The game samples storefronts on unit 4 right after the guardian pass.
   cam.shopAtlas=gl.createTexture();
   const checkAtlas=()=>{
     gl.activeTexture(gl.TEXTURE4);
     if(gl.getParameter(gl.TEXTURE_BINDING_2D)!==cam.shopAtlas)throw Error('Guardian replaced storefront texture');
     gl.activeTexture(gl.TEXTURE0)
   };
   gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,cam.shopAtlas);gl.activeTexture(gl.TEXTURE0);
   try{
    for(let id=0;id<12;id++){
     if(!await GuardianWorkshop.preload(id))throw Error('Missing body '+id);
     checkAtlas();GuardianWorkshop.prepare(gl,id,0);checkAtlas();
     for(let tier=0;tier<5;tier++){
     gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
     const a={size:1,x:0,z:0,y:.5,weight:1,phase:1.3,lift:0},rig={yaw:.23};
     const m=GuardianWorkshop.draw(gl,null,cam,bounds,id,tier,a,rig,3,.54,.12,0,0,()=>0,false);
     checkAtlas();
     gl.readPixels(0,0,256,256,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
     let lit=0;for(let j=3;j<pixels.length;j+=4)if(pixels[j])lit++;
     if(id===0&&tier===2){
       const lens=m.projection;
       if(!lens||Math.abs(lens[0]-lens[1])>.00001)throw Error('Guardian projection aspect mismatch')
     }
     if(!m.imported||(tier>=2&&!m.complete)||gl.getError()||m.count>300000||lit<500||!rig.socket.every(Number.isFinite))throw Error('guardian draw '+[id,tier,lit]);
     counts.push([id,tier,m.count/3,lit]);
     if(tier===3){
       paint.drawImage(canvas,39,31,180,180,(id%4)*200,Math.floor(id/4)*200,200,200);
       for(const yaw of [-1.57,1.57,Math.PI]){
         gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
         const turn={yaw};
         GuardianWorkshop.draw(gl,null,cam,bounds,id,tier,a,turn,3,99,0,0,0,()=>0,false);
         gl.readPixels(0,0,256,256,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
         let seen=0;
         for(let j=3;j<pixels.length;j+=4)if(pixels[j])seen++;
         if(seen<500||gl.getError()||!turn.socket.every(Number.isFinite))throw Error('guardian angle '+[id,yaw,seen])
       }
     }
    }
   }}finally{gl.deleteTexture(cam.shopAtlas);GuardianWorkshop.reset();gl.getExtension('WEBGL_lose_context')?.loseContext()}
   console.log('GIANT_VIEW='+proof.toDataURL('image/jpeg',.79).split(',')[1]);return counts
 });
 console.log('GUARDIAN_MESH_CHECK='+JSON.stringify(guardianCheck));
 await p.evaluate(async()=>{await Promise.all([stadiumAudienceArt,stadiumMaterialsArt,teamArt].map(img=>{loadStadiumArt();return img.decode()}));mode=1;configure();settings={id:0,bowl:true,site:0,rule:0,level:1};grid=[{d:0,c:0}];me=0;await launch();if(!W)throw Error($('status').textContent);W.time=10;active=false;const k=W.k[0];Object.assign(k,{x:0,z:0,h:0,v:0,battleY:0});draw();await panorama.decode();draw();});
 const badges=await p.evaluate(()=>{
   if(!teamArt.naturalWidth||teamArt.naturalWidth!==teamArt.naturalHeight)throw Error('missing team sheet');
   return [0,1,2,3].map(i=>stadiumHub(i).toDataURL());
 });
 assert.equal(new Set(badges).size,4);
 console.log('PASS four distinct loaded team panels');
 const shots=[];for(let id=0;id<10;id++){
   await p.evaluate(async id=>{id=armTypes[id];const k=W.k[0];setupCombat(k);collectArm(k,id);Object.assign(k,{v:0,x:0,z:0,h:0,battleY:2.4});W.time=10;W.fx=[[1,9.8,'use',id,0,0]];W.fxId=1;W.shots=[];if(id>=19)deployTech(k,id);else volley(k,id,0);W.k=W.k.slice(0,2);Object.assign(W.k[1],{x:7,z:14,h:Math.PI,battleY:0});draw();await itemIcon(id).decode();draw();if($('play').dataset.rendererStatus!=='webgl'&&$('play').dataset.rendererStatus!=='webgl-compact'||$('gp-depth').getContext('webgl').getError())throw Error('item render '+id);if($('use').dataset.itemId!==String(id)||!$('use').querySelector('img').complete)throw Error('held icon '+id);},id);
   shots.push({id,label:await p.evaluate(i=>arsenal[armTypes[i]],id),jpeg:(await p.screenshot({type:'jpeg',quality:75})).toString('base64')});
 }
 for(let site=1;site<=5;site++){
   await p.evaluate(async site=>{
     begin(0,true,1,site);W.time=8.2;draw();await panorama.decode();draw();
     if(!/^webgl/.test($('play').dataset.rendererStatus)||$('gp-depth').getContext('webgl').getError())throw Error('arena rendering '+site+' '+$('play').dataset.rendererStatus);
   },site);
   console.log('PASS stadium WebGL',site)
 }
 const wallReview=await p.evaluate(()=>{begin(0,true,1);W.time=1;W.k=W.k.slice(0,1);const t=GPBattleDecks.towers[0],r={x:t.x-45,z:t.z+27,w:.85*GPBattleDecks.scale},k=W.k[0];Object.assign(k,{bot:false,x:r.x+r.w+4,z:r.z,battleY:0,h:-Math.PI/2,v:84,boost:2,item:-1});if(GPBattleDecks.surface(k.x,k.z,.1).y!==0)throw Error('wall fixture must start beside pillar');for(let n=0;n<30;n++){step(1/60,[{g:1,s:0}]);if(k.x<r.x+r.w+1.8-.001||k.battleY!==0)throw Error('browser wall penetration');}draw();if($('play').dataset.rendererStatus!=='webgl'&&$('play').dataset.rendererStatus!=='webgl-compact')throw Error('wall render fallback');return {ticks:30,x:k.x,z:k.z,y:k.battleY,railX:r.x,clearance:k.x-r.x-r.w};});
 const polishProof=[];await p.evaluate(()=>{begin(0,true,1);W.time=4;W.k=W.k.slice(0,1);Object.assign(W.k[0],{bot:false,x:-157.5,z:-81,battleY:0,h:-Math.PI/2,v:0,item:-1});draw();if(Number($('play').dataset.cameraClearance)>=1)throw Error('column camera clearance not exercised');if($('play').dataset.rendererStatus!=='webgl'&&$('play').dataset.rendererStatus!=='webgl-compact')throw Error('column camera render');});polishProof.push({label:'Camera beside support column',jpeg:(await p.screenshot({type:'jpeg',quality:78})).toString('base64')});
 const roofRoutes=[];
 for(let route=0;route<8;route++)roofRoutes.push(await p.evaluate(route=>{const pad=GPBattleDecks.pads[route];begin(0,true,1);W.time=0;W.k=W.k.slice(0,1);const k=W.k[0];Object.assign(k,{bot:false,x:pad.x,z:pad.z,battleY:28,h:Math.atan2(pad.dx,pad.dz),v:35,c:0,item:-1});const controls=[{s:0,g:1}],start=pad.tower;step(1/60,controls);if(k.air!==3)throw Error('roof launch '+route);let ticks=0,peak=28;while(k.air&&ticks++<180){step(1/60,controls);peak=Math.max(peak,k.battleY);}const target=GPBattleDecks.surface(k.x,k.z,29).tower;if(ticks>=180||k.battleY!==28||target===start)throw Error('roof landing '+route);draw();if($('gp-depth').getContext('webgl').getError())throw Error('roof render '+route);return {route,start,target,ticks,peak};},route));
 // Restore a non-edge scene before touch and performance sampling.
 await p.evaluate(()=>{begin(0,true,1);W.time=10;show(true);active=false;Object.assign(W.k[0],{x:0,z:0,h:0,battleY:0,v:0,item:-1});collectArm(W.k[0],3);draw();});
 // Touch event routing: simultaneous throttle/steering/item input is independent.
 await p.bringToFront();await p.evaluate(()=>{active=false;paused=false;pausedInput=false;driftTap=false;clear();$('throttle').selectedIndex=0;});
 const gas=await p.locator('#gas').boundingBox(),wheel=await p.locator('#wheel').boundingBox(),drift=await p.locator('#drift').boundingBox(),cdp=await context.newCDPSession(p);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:gas.x+gas.width/2,y:gas.y+gas.height/2,id:71},{x:wheel.x+wheel.width*.75,y:wheel.y+wheel.height/2,id:72},{x:drift.x+drift.width/2,y:drift.y+drift.height/2,id:73}]});
 const held=await p.evaluate(()=>input(performance.now()));await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});const released=await p.evaluate(()=>input(performance.now())),controls={throttle:held.g,steering:held.s,drift:held.d,released:released.g===0&&released.s===0&&!released.d};assert(controls.throttle>0&&controls.steering>0&&controls.drift&&controls.released,'three simultaneous touch inputs must release');
 const performanceReport=await p.evaluate(async()=>{begin(0,true,1);W.time=0;me=0;show(true);const reports=[];for(const profile of ['ultra','high']){detail=profile==='ultra'?3:2;const warmEnd=performance.now()+7000;let warm=0;await new Promise(resolve=>{function tick(now){if(++warm<24&&now<warmEnd)requestAnimationFrame(tick);else resolve();}requestAnimationFrame(tick)});const frames=[],end=performance.now()+3500;let prior=performance.now();await new Promise(resolve=>{function sample(now){frames.push(now-prior);prior=now;if(now<end)requestAnimationFrame(sample);else resolve();}requestAnimationFrame(sample)});const a=frames.slice(1).sort((a,b)=>a-b);reports.push({profile,samples:a.length,fps:Math.round(1000/(a.reduce((x,y)=>x+y,0)/a.length)),p95ms:Math.round(a[Math.floor(a.length*.95)]||0),quality:$('play').dataset.renderQuality,renderer:$('play').dataset.rendererStatus});}active=false;return {viewport:[innerWidth,innerHeight],reports};});
 console.log('ARENA_PERFORMANCE_JSON='+JSON.stringify(performanceReport));
 const sheet=await context.newPage();await sheet.setContent('<canvas width="844" height="1075"></canvas>');const proof=await sheet.evaluate(async shots=>{const c=document.querySelector('canvas'),g=c.getContext('2d');g.fillStyle='#101c30';g.fillRect(0,0,c.width,c.height);for(const {id,jpeg} of shots){const im=new Image();im.src='data:image/jpeg;base64,'+jpeg;await im.decode();const x=id%2*422,y=Math.floor(id/2)*215;g.drawImage(im,x,y+20,422,195);g.fillStyle='white';g.font='bold 15px sans-serif';g.fillText(shots[id].label,x+8,y+16);}return c.toDataURL('image/jpeg',.8).split(',')[1]},shots);console.log('ARENA_ITEM_PROOF_BASE64='+proof);await sheet.close();
 await p.evaluate(()=>{begin(0,true,1);W.time=300;W.k[0].score=4;W.k[0].blocks=2;W.k[0].attacks=5;W.k[0].connectedAttacks=3;show(false);openPanel('setup',false);awardResult(W.k.map(k=>({slot:k.slot,d:k.d,c:k.c,bot:k.bot,done:true,battleStats:arenaStats(k)})));const row=$('result').querySelector('tbody tr');if(!row||!row.textContent.includes('60%')||!$('result').textContent.includes('Blocks'))throw Error('battle results statistics');const style=getComputedStyle(row.cells[1]),lum=s=>{const rgb=s.match(/[0-9.]+/g).slice(0,3).map(Number).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;},fg=lum(style.color),bg=lum(style.backgroundColor);if((Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)<4.5)throw Error('own results row contrast');});
 polishProof.push({label:'Battle report (fixture statistics)',jpeg:(await p.locator('#result').screenshot({type:'jpeg',quality:82})).toString('base64')});polishProof.push({label:'Victory podium and rewards',jpeg:(await p.locator('#gpCeremony').screenshot({type:'jpeg',quality:82})).toString('base64')});console.log('ARENA_POLISH_PROOF_JSON='+JSON.stringify(polishProof));
 // Independent real local PeerJS connections; no public lobby or player records touched.
 const contexts=[],pages=[];for(let n=0;n<2;n++){const c=await browser.newContext({viewport:{width:640,height:360},hasTouch:true}),q=await c.newPage();q.on('pageerror',e=>{errors.push(e.message);if(errors.length<4)console.error('pageerror',e.message);});await q.goto('http://localhost:9021/pawtopia-grand-prix.html');await q.waitForFunction(()=>ready&&bg.naturalWidth);await q.addScriptTag({path:'node_modules/peerjs/dist/peerjs.min.js'});await q.evaluate(()=>{const C=window.Peer;window.Peer=class extends C{constructor(id){super(id,{host:'localhost',port:9020,secure:false,config:{iceServers:[]}})}};mode=2;configure();openPanel('setup',false);});contexts.push(c);pages.push(q);}
 const joinDiagnostic=async label=>console.log(label+'='+JSON.stringify(await Promise.all(pages.map(q=>q.evaluate(()=>({room,active,connected,pending,reclaiming,guest,peer:!!peer,up:!!up,open:up?.open,status:$('status').textContent,trace:$('play').dataset.networkTrace}))))));
 const [host,guest]=pages;for(const q of pages)q.setDefaultTimeout(65000);await host.evaluate(()=>network(false));await host.waitForFunction(()=>peer&&!pending);const code=await host.evaluate(()=>room);await guest.evaluate(code=>{$('code').value=code},code);await guest.evaluate(()=>{const P=window.Peer;window.Peer=class extends P{connect(...args){const link=super.connect(...args);if(!window.reviewDroppedHandshake){window.reviewDroppedHandshake=true;link.send=()=>{};}return link;}};network(true)});await guest.waitForFunction(()=>connected&&me===1).catch(async e=>{await joinDiagnostic('JOIN_DIAGNOSTIC');throw e;});if(!(await guest.evaluate(()=>$('play').dataset.networkTrace.includes('connect:1'))))throw Error('initial handshake retry was not exercised');await guest.evaluate(()=>{window.loadingLink=up});
 await host.evaluate(()=>{const c=[...clients.keys()][0];settings={id:0,bowl:false,site:0,rule:0,level:1};launch();if(!gridLoad)throw Error('Missing grid load');c.close()});
 await guest.waitForFunction(()=>active&&!W.bowl&&up!==window.loadingLink&&up?.open&&me===1&&!reclaiming&&!W.k[1].bot).catch(async e=>{await joinDiagnostic('LOAD_REJOIN');throw e});
 await host.waitForFunction(()=>clients.size===1&&!W.k[1].bot);
 await host.waitForFunction(()=>!gridLoad);
 const warm=await host.evaluate(()=>JSON.parse($('play').dataset.gridWarm||'null'));
 if(!warm?.attackJobs||warm.attackReady!==warm.attackJobs)throw Error('Incomplete attack preload '+JSON.stringify(warm));
 if(!warm?.completed||!warm.guardian||warm.arena||warm.quality!==3)throw Error('Missing guardian grid warm-up '+JSON.stringify(warm));
 console.log('RACE_PRELOAD='+JSON.stringify(warm));
 // Run on the actual 3D renderer and receive a chase through the normal PeerJS channel.
 await host.evaluate(async()=>{
   await loadGiant(W.id);if(!giants.has(W.id))throw Error('guardian artwork');
   const k=W.k[0];W.time=12;
   for(let q=loopStage.end;q<N-1&&!W.volley;q++){
     Object.assign(k,{q,...offset(path[q],0),h:path[q].h,v:100,railT:null,air:0,cutT:null});
     guardLoop()
   }
   if(!W.volley||W.volley.slot!==0)throw Error('missing chase');
   paused=true;
   const firstMove=W.volley.move;
   for(const move of [0,1,2,3,firstMove])for(const age of [.21,.54,.73]){
     W.volley.move=move;
     W.time=W.volley.time+age;draw();
     if(fxCamera.flat||$('gp-depth').hidden||$('gp-depth').getContext('webgl').getError())throw Error('3D chase render')
   }
   all(wireState(W))
 });
 console.log('RACE_VIEW='+(await host.screenshot({type:'jpeg',quality:84})).toString('base64'));
 await guest.waitForFunction(()=>W.volley?.run>0&&W.volley.slot===0&&pursuitFrame()?.size>0);
 await host.evaluate(()=>{
   const world=W,channels=clients.size,token=seq,seat=me;
   // Land a real cast between checkpoints before testing graphics recovery.
   const shot=W.volley,k=W.k[seat],mark=loopMark(shot.q,shot.lane);
   Object.assign(k,{q:Math.floor(shot.q),x:mark.x,z:mark.z,h:mark.h,shield:0,immune:0,air:0,fall:0,railT:null,cutT:null});
   W.time=shot.time+shot.flight+.001;guardLoop();
   if(W.volley.result!=='Hit'||!W.scars?.length||Number.isInteger(shot.q))throw Error('Expected fractional guardian impact');
   const before=race3D.frames;
   draw();
   if(restoring3D||race3D.frames!==before+1||!giantTime(k)||$('gp-depth').getContext('webgl').getError())throw Error('Frozen impact frame');
   retryDepthAt=performance.now()+30000;
   try{
     draw();
     if(!restoring3D||$('gpRestore')||$('play').inert||heldFrame.hidden||$('gp-depth').hidden||$('play').dataset.rendererStatus!=='restoring-3d')throw Error('in-place frame hold failed');
     if(!active||W!==world||clients.size!==channels||seq!==token||me!==seat)throw Error('recovery changed session')
   }finally{retryDepthAt=0}
   draw();
   if(restoring3D||!heldFrame.hidden||$('gp-depth').hidden||W!==world||!active)throw Error('3D did not resume');
   const original=effects;
   try{
     effects=()=>{throw Error('simulated HUD fault')};draw();
     if(restoring3D||!active||W!==world||$('play').inert)throw Error('HUD fault interrupted race')
   }finally{effects=original}
   const stale=$('gp-depth');
   // Keep the frame callback alive but stop the rendered-frame counter.
   paused=false;observedFrames=race3D.frames;progressAt=performance.now()-3500;
   lastRaceTick=performance.now();wakeRace();paused=true;
   if(stale===$('gp-depth')||restoring3D||!heldFrame.hidden||W!==world||seq!==token||me!==seat||clients.size!==channels)throw Error('Silent renderer failure changed session');
   console.log('SILENT_RENDERER_RESTART_PASS')
 });
 await host.evaluate(async()=>{
   const layer=$('gp-depth'),gl=layer.getContext('webgl'),ext=gl.getExtension('WEBGL_lose_context');
   if(!ext)throw Error('No WebGL loss simulator');
   const world=W,seat=me,token=seq,channels=clients.size;
   const event=name=>new Promise((resolve,reject)=>{
     const timer=setTimeout(()=>reject(Error(name+' timeout')),12000);
     layer.addEventListener(name,()=>{clearTimeout(timer);resolve()},{once:true})
   });
   const lost=event('webglcontextlost');ext.loseContext();await lost;
   if(!restoring3D||heldFrame.hidden||$('play').inert)throw Error('Lost display or controls');
   await new Promise(resolve=>setTimeout(resolve,100));
   const restored=event('webglcontextrestored');ext.restoreContext();await restored;
   draw();
   if(restoring3D||!heldFrame.hidden||gl.isContextLost()||gl.getError()||!active||W!==world||me!==seat||seq!==token||clients.size!==channels)throw Error('WebGL restore changed session');
   window.attackStart={time:W.time,frames:race3D.frames,until:W.volley.time+W.volley.flight};
   window.attackIntervals=[];
   let priorPaint=performance.now();
   function measureAttack(now){
     if(now>priorPaint)window.attackIntervals.push(Math.round(now-priorPaint));
     priorPaint=now;
     if(W.time<=window.attackStart.until+.12&&window.attackIntervals.length<120)requestAnimationFrame(measureAttack)
   }
   requestAnimationFrame(measureAttack);
   paused=false;
   cancelAnimationFrame(raceFrameId);
   window.lostCallbackAt=performance.now()
 });
 await host.waitForFunction(()=>lastRaceTick>window.lostCallbackAt);
 await host.waitForFunction(()=>W.time>window.attackStart.until+.12&&race3D.frames>=window.attackStart.frames+3&&!restoring3D);
 console.log('ATTACK_PROGRESS='+JSON.stringify(await host.evaluate(()=>({
    elapsed:W.time-window.attackStart.time,frames:race3D.frames-window.attackStart.frames,
    copies:race3D.copies,commands:race3D.commands,intervalsMs:window.attackIntervals
 }))));
 await host.evaluate(()=>{W.done=true;finish();});await guest.waitForFunction(()=>!active);await host.evaluate(()=>{mode=3;configure();settings={id:0,bowl:true,site:0,rule:0,level:1};launch();});await Promise.all(pages.map(q=>q.waitForFunction(()=>active&&W.bowl,{},{timeout:65000}))).catch(async e=>{console.log('TRANSITION_DIAGNOSTIC',await Promise.all(pages.map(q=>q.evaluate(()=>({active,bowl:W.bowl,id:W.id,connected,time:W.time,rejected:$('play').dataset.rejectedFrames,status:$('status').textContent})))));throw e;});
 const synchronized=await guest.evaluate(()=>({number:$('play').dataset.guestGrid,stats:JSON.parse($('play').dataset.gridWarm||'null')}));
 console.log('GUEST_PRELOAD='+JSON.stringify(synchronized));
 if(!synchronized.number||!synchronized.stats?.arena)throw Error('Missing guest arena warm-up');
 await host.evaluate(()=>{W.time=2;Object.assign(W.k[0],{x:0,z:0,battleY:2.4});Object.assign(W.k[1],{x:0,z:0,battleY:28});W.k[0].item=6;fire(W.k[0]);if(W.k[1].stun)throw Error('cross-floor hit');W.k[1].battleY=2.4;W.k[0].item=6;fire(W.k[0]);});await guest.waitForFunction(()=>W.fx?.some(e=>e[2]==='hit'&&e[4]===1));
 await guest.keyboard.down('ArrowUp');await host.waitForFunction(()=>inputs[1]?.g===1);await guest.keyboard.up('ArrowUp');await host.waitForFunction(()=>inputs[1]?.g===0);
 await guest.evaluate(()=>{window.reviewOldLink=up;up.close()});await guest.waitForFunction(()=>connected&&!reclaiming&&up?.open&&up!==window.reviewOldLink&&me===1&&active&&W.bowl&&!W.k[1].bot,{},{timeout:65000});await host.waitForFunction(()=>clients.size===1&&!W.k[1].bot);
 // Quick Match has separate lobby/active reconnect coverage from private rooms.
 await Promise.all(pages.map(q=>q.evaluate(()=>{exit('private review complete');mode=2;configure();})));
 await host.evaluate(()=>$('gpQuick').click());await host.waitForFunction(()=>peer&&!pending&&!guest);await guest.evaluate(()=>$('gpQuick').click());await guest.waitForFunction(()=>connected&&me===1).catch(async e=>{await joinDiagnostic('JOIN_DIAGNOSTIC');throw e;});
 await host.evaluate(()=>{settings={id:0,bowl:false,site:0,rule:0,level:1};launch();});await guest.waitForFunction(()=>active);
 await guest.evaluate(()=>{window.reviewOldLink=up;up.close();});await guest.waitForFunction(()=>active&&connected&&!reclaiming&&up&&up!==window.reviewOldLink&&up.open&&!W.k[1].bot,{},{timeout:65000}).catch(async e=>{console.log('QUICK_ERRORS='+JSON.stringify(errors));console.log('QUICK_RECONNECT_DIAGNOSTIC='+JSON.stringify(await Promise.all(pages.map(q=>q.evaluate(()=>({active,connected,reclaiming,peer:!!peer,up:!!up,open:up?.open,bot:W.k[1]?.bot,clients:clients.size,grid:!!grid[1],status:$('status').textContent,rejected:$('play').dataset.rejectedFrames,trace:$('play').dataset.networkTrace}))))));throw e;});
 // A cup can only start its second heat once the first loading overlay has been released.
 await guest.evaluate(()=>exit('review complete'));
 await host.evaluate(()=>{
   exit('cup preload check');mode=0;raceFormat=1;careerRun=false;configure();$('track').selectedIndex=0;
   $('start').click()
 });
 await host.waitForFunction(()=>active&&!arming);
 await host.evaluate(()=>{
   if(gridLoad||!W.cup||W.id!==0)throw Error('Active before cup grid finished');
   finish();$('start').click()
 });
 await host.waitForFunction(()=>active&&!arming);
 await host.evaluate(()=>{
   if(gridLoad||W.id!==1||round!==1||W.cupBoard?.length!==12)throw Error('Heat 2 not ready');
   exit('cup checked')
 });
 console.log('CUP_PRELOAD_PASS');
 assert.deepEqual(errors,[]);console.log('ARENA_REVIEW_JSON='+JSON.stringify({itemViews:10,wallReview,roofRoutes,touch:controls,performance:performanceReport,multiplayer:{clients:2,guardianChase:true,loadReconnect:true,raceToBattle:true,heightSeparatedHits:true,input:true,reconnected:true,quickMatchReconnected:true},errors}));
 }finally{await browser.close();server.close();signal.close?.();}process.exit(0);
})().catch(e=>{console.error(e);process.exit(1)});
