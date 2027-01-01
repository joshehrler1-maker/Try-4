global.GPBattleDecks=require('../assets/gp-battle-decks.js');
const fs=require('fs'),assert=require('assert');
const simulation=fs.readFileSync('assets/gp.js','utf8').split('const $=')[0];

new Function('assert',simulation+`
for(let id=0;id<12;id++){
 grid=[{d:1,c:1},{d:2,c:2}];begin(id,false,2);W.time=12;
 const k=W.k[0];
 for(let q=loopStage.end;q<N-1&&!W.volley;q++){
   Object.assign(k,{q,...offset(path[q],0),h:path[q].h,v:100,railT:null,air:0,cutT:null});guardLoop()
 }
 const shot=W.volley;
 assert(shot&&!Number.isInteger(shot.q));
 for(const outcome of ['Hit','Dodged','Blocked','Miss']){
   W.scars=[];W.volley={...shot,lane:0,flank:null};
   const m=loopMark(shot.q,outcome==='Dodged'?10:0);
   Object.assign(k,{q:Math.floor(shot.q),x:m.x,z:m.z,h:m.h,v:100,shield:outcome==='Blocked'?2:0,immune:0,giantAt:null,air:outcome==='Miss'?1:0});
   W.time=shot.time+shot.flight+.001;guardLoop();
   assert(W.volley.result===outcome);
   assert(W.scars.length===Number(outcome==='Hit'||outcome==='Dodged'));
   for(const scar of W.scars){
     const rail=impactRailMark(scar);
     assert(Number.isFinite(rail.x+rail.y+rail.z))
   }
 }
 // Repeated impact frames must not stack the speed penalty or grow the scar list.
 for(let j=0;j<100;j++){
   W.time+=.18;
   const m=loopMark(shot.q,0);
   Object.assign(k,{q:Math.floor(shot.q),x:m.x,z:m.z,v:MAX,immune:0,shield:0,air:0,giantAt:null});
   W.volley={...shot,time:W.time-shot.flight-.001,lane:0,flank:null};
   guardLoop();
   assert(W.volley.result==='Hit'&&W.scars.length<=3&&k.v===MAX*giantPace);
   guardLoop();
   assert(k.v===MAX*giantPace&&Number.isFinite(k.x+k.z+W.time))
 }
 for(const q of [N-.5,N,2*N+.25])for(const side of [-1,1]){
   const rail=impactRailMark({q,side}),i=Math.floor(q)%N;
   const p=loopMark(q,side*13.25*(path[i].width*(1-q%1)+path[(i+1)%N].width*(q%1)));
   assert(Math.hypot(rail.x-p.x,rail.z-p.z)<1e-6)
 }
}
`)(assert);

// Run on its own with node scripts/gp-check.cjs --steering
new Function('assert',simulation+`
// Full-speed magnet entries, off-centre travel and roll interpolation for human controls.
for(let id=0;id<12;id++){
 begin(id,false,2);
 const starter=W.k[0];
 for(const type of ['loop','screw']){
   const j=path.findIndex(p=>p.magnet===type),pad=path[j];
   // With only the throttle pressed, magnets must not turn the kart.
   const straight={...starter,...offset(pad,0),q:j,h:pad.h,bot:false,v:MAX,boost:20};
   W.k=[straight];W.time=1;W.done=false;
   let ticks=0;
   while(!straight.fall&&(straight.q===j||path[straight.q].type===type)&&ticks++<1100){
     step(1/60,[{g:1}]);
     assert.equal(straight.h,pad.h,'automatic turn on '+type+' '+id);
   }
   assert(ticks<1100&&straight.q>j);
   for(let c=0;c<8;c++)for(const lane of [-7,0,7]){
     const k={...starter,...offset(pad,lane),c,q:j,h:pad.h,bot:false,v:MAX,boost:20};
     W.k=[k];W.time=1;W.done=false;
     let inverted=false,frames=0;
     while((k.q===j||path[k.q].type===type)&&frames++<1100){
       // A test driver follows the corkscrew using ordinary steering input.
       const prev={...k},{a,b,t}=segment(k),dir=a.h+wrap(b.h-a.h)*t;
       const curvature=wrap(b.h-a.h)/Math.hypot(dist(a,b),(b.y||0)-(a.y||0));
       const yaw=k.v*curvature+3.9*wrap(dir-k.h)-.067*((k.lane??lane)-lane);
       const s=type==='loop'?0:lim(yaw/handling[c].fast,-1,1);
       step(1/60,[{g:1,s}]);
       if(!s)assert.equal(k.h,prev.h,'uncommanded steering');
       assert(!k.fall&&!k.wallHits&&k.v>=MAX-.001,'unstable '+id+' '+type+' '+c);
       if(k.railT==null)continue;
       // Loops are straight until the join with the next piece of road.
       const straightLoop=type==='loop'&&path[k.q+1].type==='loop';
       const tolerance=straightLoop ? .01 : (type==='loop'?1.5:5);
       assert(k.assist&&Math.abs(k.lane-lane)<tolerance,'lane drift '+id+' '+type+' '+k.lane);
       if(cos(poseRoad(k).pitch)*cos(bankOf(k))<-.98)inverted=true;
       if(prev.railT!=null){
         const mid=tweenKart(prev,k,.5);
         assert(Math.abs(raceProgress(mid)-(raceProgress(k)+raceProgress(prev))*.5)<.0001);
         assert(Number.isFinite(poseRoad(mid).y)&&Math.abs(wrap(bankOf(mid)-bankOf(prev)))<.15)
       }
     }
     assert(inverted&&frames<1100&&k.railT==null&&!k.assist&&k.q>j+1,'incomplete '+type);
   }
 }
 // Scraping a shortcut barrier may cost speed, never heading.
 for(const [index,cut] of shortcuts.entries())for(const side of [-1,1]){
   const i=Math.floor(cut.pts.length/2),a=cut.pts[i];
   const k={...starter,...offset(a,side*(a.roadHalf-.35)),h:a.h+side*.56,
     bot:false,v:64,cutT:i,cutIndex:index,cutBase:cut.start,q:cut.start};
   const h=k.h;
   assert(bypass(k,1/60,{g:1})&&k.v<64);
   assert.equal(k.h,h,'shortcut rail '+cut.name);
 }
 // Hold the gas against a wall longer than the bot recovery timeout.
 const a=path[2],b=path[3];
 const edge=p=>offset(p,13.25*p.width*cos(p.bank||0)-1.4);
 const l=edge(a),r=edge(b),h=angle(l,r)+Math.PI/2;
 const stopped={...starter,x:(l.x+r.x)/2,z:(l.z+r.z)/2,h,q:2,v:55,bot:false};
 W.k=[stopped];W.time=1;W.done=false;
 for(let n=0;n<480;n++){
   step(1/60,[{g:1}]);
   assert.equal(stopped.h,h,'automatic wall recovery');
 }
 assert(stopped.wallSide);
 for(let n=0;n<150&&stopped.wallSide;n++)step(1/60,[{s:-1,g:1}]);
 assert(!stopped.wallSide,'unable to steer away from wall');
}

// At the crown, left/right still operate in road coordinates, including reverse.
for(let id=0;id<12;id++){
 begin(id,false,1);const driver=W.k[0];
 for(const type of ['loop','screw']){
   const i=path.findIndex(p=>p.type===type&&cos(p.pitch||0)*cos(p.bank||0)<-.97);
   assert(i>0);
   for(const side of [-1,1]){
     const k={...driver,...offset(path[i],0),q:i,h:path[i].h,v:65,bot:false,assist:1};
     W.k=[k];W.time=1;W.done=false;
     for(let n=0;n<15;n++)step(1/60,[{g:1,s:side}]);
     assert(k.lane*side>.2&&wrap(k.h-chassisBearing(k))*side>0&&!k.fall,'inverted input');
     k.turn=k.slide=0;k.h=chassisBearing(k);k.v=2;
     const before=raceProgress(k);
     for(let n=0;n<24;n++)step(1/60,[{b:true}]);
     assert(k.v<0&&raceProgress(k)<before&&!k.fall&&k.assist,'reverse');
   }
 }
}

// Apply identical inputs to every chassis on level pavement and in Battle.
for(const bowl of [false,true]){
 begin(0,bowl,1);W.time=1;
 const results=[];
 for(let c=0;c<8;c++){
   const t=handling[c];assert.strictEqual(t.name,cars[c]);
   const k={...W.k[0],c,bot:false,h:0,v:0};
   for(let i=0;i<30;i++){driveSpeed(k,{g:1},1/60,bowl?37:cruise(c),false);steerKart(k,{},1/60,false)}
   const launch=k.v;assert.equal(k.h,0); 
   const top=bowl?37+c*.65:cruise(c);
   const flatTop=top+12*grade(k.x,k.z,k.h);
   let ticks=0;k.v=0;
   while(k.v<top-.0001&&ticks<600){driveSpeed(k,{g:1},1/60,flatTop,false);ticks++}
   assert(Math.abs(k.v-top)<.001);
   const factor=ticks/60/(top/launchRate(t,bowl));
   assert(factor>1.36&&factor<1.44,'progressive acceleration '+cars[c]);
   k.boost=1;k.v=0;driveSpeed(k,{g:1},1/60,top,false);assert(Math.abs(k.v*60-(bowl?66:68))<.01);k.boost=0;
   k.v=36;for(let i=0;i<12;i++)driveSpeed(k,{b:true},1/60,36,false);
   const braking=36-k.v;
   k.v=bowl?34:90;
   for(let i=0;i<12;i++)steerKart(k,{s:1},1/60,false);
   const angle=k.h;assert(angle>0&&Number.isFinite(k.lean));
   assert(c===5||c===7?t.roll<0:t.roll>0);
   k.driftSide=1;for(let i=0;i<45;i++)steerKart(k,{s:1},1/60,true);
   const slip=Math.abs(k.slide);
   const heading=k.h;
   steerKart(k,{s:0},1/60,true);
   assert.equal(k.h,heading,'drift must release steering');
   steerKart(k,{s:-1},1/60,true);
   assert(k.h<heading,'countersteer');
   const left=k.h;
   steerKart(k,{s:1},1/60,false);
   assert(k.h>left,'reverse steering');
   const right=k.h;
   for(let i=0;i<50;i++)steerKart(k,{s:0},1/60,false);
   assert(Math.abs(k.slide)<.012&&Math.abs(k.turn)<.002);
   assert.equal(k.h,right,'released steering');
   k.v=87;for(let i=0;i<30;i++)driveSpeed(k,{g:1},1/60,MAX,true);
   results.push({launch,braking,angle,slip,rough:k.v})
 }
 assert(new Set(results.map(v=>v.angle.toFixed(4))).size===8);
 assert(results[5].angle>results[7].angle&&results[7].angle>results[4].angle);
 assert(results[1].slip>results[3].slip&&results[3].slip>results[6].slip);
 assert(results[6].braking>results[4].braking&&results[5].launch>results[7].launch);
 assert(results[2].rough>results[4].rough&&results[4].rough>results[6].rough);
}
// Test player physics without bot steering. The simulated driver supplies only pedal and steering inputs.
{
 let misses=[],n=0;for(let id=0;id<12;id++){begin(id,false,1);let starter=W.k[0];for(let turn of courseTurns)for(let c=0;c<8;c++){
 const i=turn.inlet-2,p=path[i],k={...starter,...offset(p,0),q:i,bot:false,c,h:p.h,v:turn.speed};W.k=[k];W.time=1;W.done=false;
 for(let frame=0;frame<600&&k.q<turn.exit+2;frame++){
 let aim=k.q,m=path[k.q].floorMetres+segment(k).t*dist(path[k.q],path[k.q+1])+Math.max(12,k.v*.35);
 while(path[aim+1].floorMetres<m)aim++;
 let a=path[aim],b=path[aim+1],f=(m-a.floorMetres)/(b.floorMetres-a.floorMetres),goal={x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f};
 let s=lim(3.45*wrap(angle(k,goal)-k.h-k.slide*.6),-1,1);
 step(1/60,[{s,g:k.v<turn.speed?1:0}]);if(k.wallHits?.length||k.fall)break
 }
 if(k.q<turn.exit+2||k.wallHits?.length||k.fall)misses.push([id,c,turn.num,k.q]);n++
}}
 assert(n===480&&!misses.length,'corner contact '+JSON.stringify(misses.slice(0,4)))
}
{
 let min=1,worst=0,back=0,checks=0;
for(let id=0;id<12;id++){begin(id,false,1);for(let turn of courseTurns)for(let c=0;c<8;c++)for(let s of [-1,1]){
const p=path[turn.j],k={...W.k[0],...offset(p,0),bot:false,q:turn.j,h:p.h,v:MAX,c};min=Math.min(min,cornerGrip(k,false));
for(let j=0;j<6;j++){steerKart(k,{s},1/60,false);let d=s*(k.h+k.slide-p.h);if(d<0)back++;worst=Math.min(worst,d);checks++}
}}
 assert(min>=.63&&back===0&&checks===5760,'wrong-way turn-in '+[min,worst,back])
}
{
 begin(0,false,1);W.time=3;
 const p=path[2],k={...W.k[0],...offset(p,0),q:2,h:p.h,bot:false,v:32,spinUntil:3.2};
 W.k=[k];
 step(1/60,[{s:-1,b:true}]);
 assert(k.h<p.h&&k.v<32,'spin swallowed steering or braking');
 for(let j=0;j<13;j++)step(1/60,[{s:1,b:true}]);
 assert(!k.boost&&k.h>p.h,'spin forced boost through brakes')
}
let ordinary=0,loops=0,screws=0;
for(let id=0;id<12;id++){begin(id,false,1);
 for(let i=0;i<N;i++){
 let a=path[i],b=path[(i+1)%N],h=angle(a,b),nx=cos(h),nz=-sin(h);
 for(let side of [-1,1]){
  const edge=p=>offset(p,side*(13.25*(p.width||1)*cos(p.bank||0)-1.4)),l=edge(a),r=edge(b),dir=angle(l,r),x=(l.x+r.x)/2,z=(l.z+r.z)/2;
  let k={x:x+side*2*cos(dir),z:z-side*2*sin(dir),h:dir+side*.9,v:95,slot:0};
 let before=JSON.stringify(k);roadEdge(k,i);
 if(a.type==='loop'||a.type==='screw'){assert(before===JSON.stringify(k));a.type==='loop'?loops++:screws++;continue}
 let lane=(k.x-a.x)*nx+(k.z-a.z)*nz;
  assert(dist(k,{x,z})<.001,'edge '+id+' '+i);assert(k.v>0&&k.v<95);ordinary++;
   assert.equal(k.h,dir+side*.9,'wall straightened player '+id+' '+i);
 for(let flag of ['air','fall','cutT']){let free={...JSON.parse(before),[flag]:1},old=JSON.stringify(free);roadEdge(free,i);assert(old===JSON.stringify(free))}
 }
 }
}
assert(ordinary&&loops&&screws);return {ordinary,loops,screws}`)(assert);
{
 const src=fs.readFileSync('assets/gp.js','utf8');
 const controls=src.slice(src.indexOf("const wheel=$('wheel'),buttons="),src.indexOf('function show(v)'));
 new Function('assert',`
 const gpAppleTouch=false,handlers={},window={addEventListener:(name,fn)=>handlers[name]=fn},document={addEventListener(){},querySelectorAll:()=>[left,right,gas,drift]},navigator={},performance={now:()=>1000};
 const W={bowl:false,time:1,k:[{}]},active=true,keys=new Set(),touch=new Map(),me=0,armPress=()=>{},val=id=>id==='steering'?2:0,lim=(x,l,h)=>Math.max(l,Math.min(x,h));
 let armPending={},sightMask=0,sequence='',padMask=0;
 const nodes={},$=id=>nodes[id]??={style:{},offsetWidth:44,clientWidth:120,classList:{remove(){},toggle(){}},setAttribute(){},getBoundingClientRect:()=>({left:0,width:120,top:0,height:120}),setPointerCapture(){},hasPointerCapture:()=>true};
 const gas=$('gas'),drift=$('drift');gas.dataset={k:'ArrowUp'};drift.dataset={k:'Shift'};
 const left=$('left'),right=$('right');left.dataset={k:'ArrowLeft'};right.dataset={k:'ArrowRight'};
 `+controls+`
 const key=(code,repeat=false)=>window.onkeydown({code,key:code,repeat,preventDefault(){}});
 key('KeyW');key('KeyA');key('KeyD');key('KeyA',true);
 assert(input().s===1);
 handlers.resize();assert(input().s===1&&input().g===1);
 window.onkeyup({code:'KeyD'});assert(input().s===-1);
 window.onblur();window.onfocus();assert(input().s===0&&input().g===0);
 const e={button:0,pointerId:2,clientX:5,clientY:60};
 left.onpointerdown(e);assert(input().s===-1);
 left.onpointermove({...e,clientX:110});assert(input().s===1);
 left.onpointerup(e);assert(input().s===0);
 wheel.onpointerdown(e);handlers.resize();assert(input().s===-1);
 wheel.onpointermove({...e,clientX:60,clientY:10});assert(input().s===0);
 wheel.onpointermove({...e,clientX:120,clientY:110});assert(input().s===1);
 assert(Math.hypot(stickX,stickY)<=1.000001);
 wheel.onpointermove({...e,clientX:80,clientY:60});assert(input().s>0&&input().s<1);
 key('KeyW');assert(input().g===1);window.onkeyup({code:'KeyW'});
 wheel.onpointercancel(e);assert(input().s===0);
 for(const node of [wheel,gas,drift]){
   node.contains=()=>false;node.setPointerCapture=()=>{throw Error('no capture')};node.hasPointerCapture=()=>false
 }
 const pedal={...e,pointerId:3},slide={...e,pointerId:4};
 wheel.onpointerdown(e);gas.onpointerdown(pedal);drift.onpointerdown(slide);
 assert(input().s===-1&&input().g===1&&input().d);
 handlers.pointermove({...e,clientX:119,target:gas});
 assert(input().s===1);
 handlers.pointercancel(slide);assert(input().g===1&&!input().d);
 handlers.pointerup(e);assert(input().s===0&&input().g===1);
 handlers.pointerup(pedal);assert(input().g===0&&loosePointers.size===0);
 wheel.setPointerCapture=()=>{};wheel.hasPointerCapture=()=>true;
 wheel.onpointerdown(e);wheel.onlostpointercapture(e);
 assert(input().s===-1,'fallback holds until the finger lifts');
 handlers.pointerup(e);assert(input().s===0);
 const controller={id:'Xbox One',index:2,connected:true,mapping:'standard',axes:[.06,0],buttons:Array(17).fill(0)};
 navigator.getGamepads=()=>[null,null,controller];
 controller.buttons[7]={value:.52,pressed:true};
 assert(Math.abs(input().g-.5)<.001&&input().s===0,'trigger travel and stick dead zone');
 controller.axes[0]=-.65;controller.buttons[5]=1;
 assert(input().s<0&&input().s>-1&&input().d,'analog steer and drift');
 controller.buttons[6]=1;assert(input().b&&!input().g,'brake overrides gas');
 let polls=0;
 navigator.getGamepads=()=>{polls++;return [controller]};
 controller.buttons[6]=.23;
 const first=input(100);padPoll(100);
 assert(polls===1&&first.b&&first.d,'one reading per animation frame');
 controller.buttons[5]=0;controller.buttons[6]=.18;controller.axes[0]=-.66;
 const second=input(108);
 assert(second.d&&second.b&&second.s<first.s&&second.s>curve(-.66,padZone),'tap retention, trigger stability and small corrections');
 driftTap=false;controller.buttons[6]=.1;controller.axes[0]=.66;
 const rev=input(116);
 assert(!rev.d&&!rev.b&&rev.s===curve(.66,padZone),'immediate reversal and release');
 controller.axes[0]=.06;controller.buttons[7]=0;
 const rest=input(124);assert(!rest.s&&!rest.g,'immediate centering');
 for(const hz of [30,60,90,120,144]){
   let v=.4;
   for(let j=0;j<hz/6;j++)v=padSmooth(v,.45,1000/hz);
   assert(Math.abs(v-(.45-.05*Math.exp(-1000/6/22)))<1e-9,'consistent response at '+hz);
 }
 controller.buttons[7]={value:.52,pressed:true};
 controller.mapping='';controller.id='Custom';controller.axes=[0,0,.5];input();
 padMap={steer:['axis',0,0,-1],7:['axis',2,-1,1],6:['button',11]};
 controller.axes[0]=-1;assert(input().s===1&&input().g>.73,'custom axis layout');
 controller.connected=false;assert(input().s===0&&input().g===0,'disconnected input released');
 `)(assert)
}

// Replay controller presses against the live menu handlers.
{
 const src=fs.readFileSync('assets/gp.js','utf8');
 const start=src.indexOf('function pitMove(');
 const handlers=src.slice(start,src.indexOf("window.addEventListener('keydown'",start))+
   src.slice(src.indexOf('function padNavigate('),src.indexOf('function pitLoop('));
 new Function('Event',handlers+`
let panel='title',active=false,gridLoad=false,arming=false,paused=false,photo=null,replay=null,peer=null,guest=false,pending=false,gpInvited=false,confirmTimer=0,padLearn=null,pausedInput=false,padPauseHeld=false,padAction='',padScreen='',padBlocked=false,pitHold=0,pitPad='',idx=0,highlight=0,now=0,down=[],x=0,y=0,backs=0;
const els={},$=id=>els[id],document={activeElement:null,querySelector:()=>null,body:{classList:{add(){},contains(){return true},remove(){}}}};
function node(id,opts={}){
 const n=els[id]={id,tagName:'BUTTON',tabIndex:0,closest:()=>null,matches:()=>false,hasAttribute:()=>false,getClientRects:()=>[1],click(){},focus(){document.activeElement=n},...opts};return n
}
function screen(name,items){node(name+'Panel',{querySelectorAll:()=>items})}
const go=p=>{panel=p;document.activeElement=null};
const back=()=>backs++,val=()=>idx,pick=i=>highlight=i,gpSelect=i=>idx=i;
const padStatus=()=>{},padPoll=()=>({sample:{x,y,press:i=>down.includes(i)}});
const tick=(...buttons)=>{down=buttons;padNavigate(now+=20)};
const tap=i=>{tick(i);tick()};
const check=(v,m)=>{if(!v)throw Error(m)};
node('start');let rear=node('back',{hasAttribute:()=>true});
screen('title',[node('enter',{click:()=>go('home')})]);
screen('home',[rear,node('solo',{matches:()=>true}),node('multi',{matches:()=>true,click:()=>go('drivers')})]);
screen('drivers',[rear,node('gpConfirm',{click:()=>go('fleet')})]);
screen('fleet',[rear,node('take',{click:()=>go('venue')})]);
let selected=0;
const tracks=Array.from({length:4},(_,i)=>node('track'+i,{closest:s=>s.includes('#pitChoices')?true:null,getAttribute:()=>String(selected===i),click:()=>selected=i}));
node('pitChoices',{contains:n=>tracks.includes(n)});
screen('venue',[rear,...tracks,node('pitReady',{click:()=>go('setup')})]);
screen('setup',[rear,$('start')]);
tick(0);tick(0);check(panel==='home','held confirmation');
tick();tap(15);check(document.activeElement.id==='multi','menu starts on solo');
tick(0,15);tick(15);tick(15);check(panel==='drivers'&&idx===0,'held direction');tick();
tap(15);tap(0);tap(15);tap(0);check(idx===1&&highlight===1&&panel==='venue','carousel');
tap(14);check(selected===3,'wrap venue');tap(0);check(panel==='setup','confirm venue');
tap(1);check(backs===1,'back');
const opt=node('opt',{tagName:'SELECT',options:[{},{disabled:true},{}],selectedIndex:0,dispatchEvent(){}});
screen('options',[rear,opt]);go('options');tick();tap(15);check(opt.selectedIndex===2,'skip locked');tap(14);check(!opt.selectedIndex,'reverse option');
return 'menu tests passed'
`)(class{})
}
// A second incoming snapshot must continue from the visible mid-blend pose.
{
 const src=fs.readFileSync('assets/gp.js','utf8');
 const view=src.slice(src.indexOf('function guestView('),src.indexOf('// Keep the existing race action'));
 const recv=src.slice(src.indexOf('const received=performance.now();gpLastProbe'),src.indexOf('lastSnap=received;watchLap()')+'lastSnap=received;watchLap()'.length);
 new Function('assert',simulation+view+`
 begin(0,false,1);
 let old=null,netBlendMs=50,lastSnap=100,gpLastProbe=0,changed=false,watchLap=()=>{},performance={now:()=>125};
 W.time=1;old=wireState(W);old.time=.95;
 const k=W.k[0];k.v=150;old.k[0].x=k.x-6;
 const m=wireState(W);m.time=1.05;m.k[0].x+=6;
 const expected=guestView(125).k[0].x;
 `+recv+`
 assert(Math.abs(guestView(125).k[0].x-expected)<.001,'guest position jumped');
 const fast={...k,x:k.x+18};
 assert(Math.abs(tweenKart(k,fast,.5,.12).x-k.x-9)<.001,'delayed high speed update');
 assert(tweenKart(k,fast,.5,.02)===fast,'teleport correction');
 const q=path.findIndex((p,i)=>i>1&&!stunt(p)&&!stunt(path[i-1]));
 const p=path[q],before={...k,...offset(p,0),q,x:p.x+sin(p.h),z:p.z+cos(p.h),railT:null};
 const after={...before,q:q-1,x:p.x-sin(p.h),z:p.z-cos(p.h)};
 assert(tweenKart(before,after,.25).q===q&&tweenKart(before,after,.75).q===q-1,'reverse gate timing')
 `)(assert)
}

// Check pacing across displays and mixed guest versions under burst load.
{
 const src=fs.readFileSync('assets/gp.js','utf8');
 const section=(start,end)=>src.slice(src.indexOf(start),src.indexOf(end,src.indexOf(start)));
 new Function('assert',section('const frameMeter=', 'function frame(now)')+`
   const m=frameMeter,course={};
   recordPacing(m,course,100,7,0);
   recordPacing(m,course,116,9,1);
   recordPacing(m,course,165,12,2);
   recordPacing(m,course,263,5,0);
   assert(m.slow[0]===0&&m.slow[1]===1&&m.peak[2]===98);
   assert(pacingReport(m).includes('Player hit')&&m.label==='Hit 98 ms');
   assert(pacingReport(m).includes('Attack · p95 49 ms'));
   assert(pacingReport(m).includes('Player hit · p95 98 ms'));
   recordPacing(m,{},1000,4,0);assert(!m.peak[2]&&m.last===1000&&!m.label&&!m.intervals.some(Boolean))
 `)(assert);
 const network=simulation+section('const validDriver=','let quickRoom=')+
   section('let gpSequence=','function gpRosterStatus')+section('function netDue(','function frame(now)')+
   'let guest=false,lastNet=0;';
 new Function(network+`
const check=(v,m)=>{if(!v)throw Error(m)};
let stats=[];
for(const hz of [30,45,60,75,90,120,144]){
 for(guest of [false,true]){
   lastNet=0;let count=0;
   for(let frame=0;frame<hz*5;frame++)if(netDue(100+frame*1000/hz))count++;
   check(Math.abs(count-(guest?150:100))<=1,'cadence '+hz+' '+count);
 }
}

 `)();
 const result=new Function(network+`
const clients=new Map(),check=(v,m)=>{if(!v)throw Error(m)};
begin(0,true,1);W.time=1;
for(const k of W.k){volley(k,3,3,false,3);volley(k,9,3);volley(k,8,1)}
let received=0,max=0;
for(let i=1;i<12;i++){
 grid[i]={};const rx=gpReceiver();
 const channel={open:true,metadata:i===1?{}:i===2?{frames:1}:{frames:1,tables:1},dataChannel:{bufferedAmount:i===11?69000:0},send(packet){
 if(i!==1)max=Math.max(max,JSON.stringify(packet).length);
 if(i===2)check(!packet.data.includes('"table":1'),'legacy');
 const m=rx(packet);if(!m)return;
 check(usableFrame(m),'invalid volley '+m.shots.length+' '+i);
 check(m.shots.length===W.shots.length,'missing shots');
 received++;
 }};
 clients.set(channel,i)
}
broadcastFrame(500);check(received===10,'congestion '+received);
for(const c of clients.keys())c.dataChannel.bufferedAmount=0;
const old=wireState(W);step(1/60,[{g:1}]);broadcastFrame(550);check(received===21,'recovery');
const mixed=tweenShots(old.shots,W.shots,.5);
let changed=0;
for(let i=0;i<mixed.length;i++){const m=mixed[i],s=W.shots[i],b=old.shots.find(a=>a.cast===s.cast&&a.lane===s.lane);if(m===s||!b)continue;
check(Math.abs((s.x+b.x)/2-m.x)<.001,'shot mismatch');changed++}
check(changed>10,'no interpolation');return {shots:old.shots.length,changed,received,max}
 `)();
 assert(result.max<16384&&result.received===21);
 new Function('assert',section('function locateVoice(', 'const recordingCache=')+`
let ac={currentTime:0},path=[],dialogue={site:{x:100,z:0},path},volume={value:80},fxCamera={x:0,z:0,cs:1,sn:0},lim=(x,a,b)=>Math.min(b,Math.max(x,a));
const param=()=>({cancelScheduledValues(){},setValueAtTime(v){this.v=v},setTargetAtTime(v){this.v=v}});
let voicePan={pan:param()},voiceVolume={gain:param()};
locateVoice(true);assert(voicePan.pan.v===.94);
fxCamera.cs=-1;locateVoice();assert(voicePan.pan.v===-.94);
dialogue.site={x:0,z:12};locateVoice();assert(!voicePan.pan.v&&voiceVolume.gain.v===.8);
dialogue.site.z=1600;locateVoice();assert(voiceVolume.gain.v<.5&&voiceVolume.gain.v>=.44)
`)(assert);
 new Function('assert',section('const previousTick=', 'function advanceRace(')+`
let path=[],W={time:0,k:[{x:2}],shots:[{x:1}]},t=capturePrevious(),record=t.k[0];W.k[0].x=3;assert(record.x===2);W.shots=[];for(let i=0;i<20000;i++){W.k[0].x=i;assert(capturePrevious().k[0]===record&&record.x===i&&!t.shots.length)}
`)(assert);
 const getCast=new Function('sentinels',section('const guardianCast=', 'let dialogue,spoken')+'return lapVoices');
 const alternate=new Function('sentinels',section('const guardianCast=', 'let dialogue,spoken')+'return rematchVoices');
 const roster=new Function(section('const sentinels=', 'const giantEffects=')+'return sentinels')();
 const bank=getCast(roster),reordered=getCast([...roster].reverse());
 assert(bank.length===12);
 assert.deepStrictEqual([...reordered].reverse(),bank,'speaker follows the giant');
 const speakers=new Set();
 const rematch=alternate(roster);
 for(const [index,pair] of bank.entries()){
   const speaker=pair[0].split('/').slice(0,2).join('/');
   assert(pair[1].startsWith(speaker+'/'),'speaker changed between laps');
   assert(!speakers.has(speaker),'shared guardian voice '+speaker);
   speakers.add(speaker);
   const other=rematch[index];
   assert(other.length===2&&other[0]!==pair[0]&&other[0]!==other[1]);
   for(const clip of other){
     assert(clip.startsWith(speaker+'/'),'rematch voice changed');
     assert.strictEqual(fs.readFileSync('assets/guardian-voices/'+clip+'.ogg').toString('ascii',0,4),'OggS')
   }
   assert(pair.length===2&&pair[0]!==pair[1]);
   for(const clip of pair)assert.strictEqual(fs.readFileSync('assets/guardian-voices/'+clip+'.ogg').toString('ascii',0,4),'OggS');
 }
 new Function('assert',section('let underLoad=','function sheetForRacers')+`
 let avg=16,scale=1,frameCount=0,photo=null,detail=3;
 for(const quality of [2,3]){
   detail=quality;
   for(let i=0;i<120;i++)tuneResolution(1/30);
   assert(detail===quality&&scale>=(quality===3?.81:.9)&&scale<1,'bounded supersampling under load');
   for(let i=0;i<1200;i++)tuneResolution(1/60);
   assert(detail===quality&&scale===1,'full resolution recovers');
 }
 `)(assert)
}
// Exercise the five themed arenas and keep the original Skydeck implementation.
new Function('assert',simulation+`
assert(courtyard(0)===GPBattleDecks,'Skydeck stays on the original deck');
for(let site=1;site<=5;site++){
 begin(0,true,1,site);W.time=1;
 const deck=arenaDeck;
 for(const p of [...boxes,...flagHomes,...W.k,...deck.zones]){
   assert(!deck.cover.some(b=>Math.abs(p.x-b.x)<b.w+(p.r||2)&&Math.abs(p.z-b.z)<b.l+(p.r||2)),'occupied station '+site);
   assert(deck.surface(p.x,p.z).y===(p.y||0),'floor height '+site)
 }
 for(const b of deck.banks){
   assert(!deck.cover.some(c=>Math.abs(c.x-b.x)<b.w+c.w&&Math.abs(c.z-b.z)<b.l+c.l),'blocked ramp');
   for(const axis of ['x','z']){
     const r=axis==='x'?b.w:b.l,k={...W.k[0],x:b.x,z:b.z,air:0,battlePad:0};
     k[axis]-=r;
     for(let i=1;i<=2*r;i++){
       const prev={x:k.x,z:k.z};k[axis]++;
       deck.update(k,1/60,prev);
       assert(Math.abs(k.battleY-b.h*Math.min(1,i/b.run,(2*r-i)/b.run))<1e-6,'ramp mismatch '+site)
     }
   }
   assert(deck.raycast({x:b.x-b.w-1,z:b.z,y:1},{x:b.x+b.w+1,z:b.z,y:1}),'low shot');
   assert(!deck.raycast({x:b.x-b.w-1,z:b.z,y:20},{x:b.x+b.w+1,z:b.z,y:20}),'high shot')
 }
 const p=deck.zones[0],k={...W.k[0],x:p.x,z:p.z,hp:55,v:30};
 deck.update(k,1/60,p);
 assert([false,k.v<30,k.boost>0,k.hp>55,k.v<30,k.air===3][site],'zone '+site);
 assert(deck.presentation(1,false).every(f=>f.points.every(p=>Number.isFinite(p.x+p.y+p.z))));
}
`)(assert);
// Compare spectator positions across both renderers and protect the playable square.
new Function('assert',simulation+`
const layouts=new Set();
for(let id=1;id<=5;id++){
 const deck=courtyard(id);
 let faces=0;
 const fans=worldStands(id,(a,b,c,d,ink)=>{
   assert(/^#[a-f0-9]{6}$/i.test(ink));
   for(const [x,y,z] of [a,b,c,d]){
     assert(Number.isFinite(x+y+z));
     assert(Math.max(Math.abs(x),Math.abs(z))>204,'intruding grandstand')
   }
   faces++
 });
 assert(faces<15000&&fans.length>=700);
 assert(standCanvas(deck,id).length>500);
 assert(JSON.stringify(deck.standFans)===JSON.stringify(fans),'seating mismatch');
 layouts.add(JSON.stringify(fans));
 const pose=(t,q)=>JSON.stringify(deck.presentation(t,q));
 assert(pose(1,true)===pose(3,true)&&pose(1,false)!==pose(3,false),'motion preference');
}
assert.equal(layouts.size,5)
`)(assert);
// Battle atlas is shared. Build it before Skydeck has ever been opened.
{
 const src=fs.readFileSync('assets/gp.js','utf8');
 const hub=src.slice(src.indexOf('function stadiumHub('),src.indexOf('const stadiumSectionArt='));
 new Function('assert',simulation+hub+`
 const teamArt={naturalWidth:1024,naturalHeight:1024},stadiumHubArt=[];
 const ctx=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})});
 const document={createElement:()=>({getContext:()=>ctx})};
 for(const id of [1,2,3,4,5,0]){
   arenaDeck=courtyard(id);stadiumHubArt.length=0;
   for(let i=0;i<4;i++){
     assert(stadiumHub(i).width===512);
     assert(ctx.strokeStyle===GPBattleDecks.towers[i].color)
   }
 }
 `)(assert)
}
// Preserve the race through a failed grid draw or prolonged GPU reset.
{
 const src=fs.readFileSync('assets/gp.js','utf8');
 const view=src.slice(src.indexOf('// Graphics recovery'),src.indexOf('function drawScene(){'));
 assert(view.includes('if(race3D(k,w,h))')&&!/sprite\(|exit\(/.test(view));
 assert(!/roadBackup|adaptiveLow|gpLite|distantKart|canvas-recovery/.test(src));
 const options=src.slice(src.indexOf('let detail=3,weatherOn='),src.indexOf("gpPreview",src.indexOf('let detail=3,weatherOn=')));
 const config=options.slice(0,options.lastIndexOf("$('route')"));
 for(const saved of [null,'0','1','2','3','-3','x']){
  const fields={botPref:{insertAdjacentHTML(){}},gpWeather:{},gpQuality:{}};
  const storage={getItem:key=>key==='gp.detail'?saved:null,setItem(){}};
  const read=new Function('$','localStorage','preview',config+';return ()=>detail')(id=>fields[id],storage,()=>{});
  assert(read()===(saved==='2'?2:3));
  for(const n of [2,3]){fields.gpQuality.value=String(n);fields.gpQuality.onchange();assert(read()===n)}
 }
 const tier=src.slice(src.indexOf('function selectGuardianTier('),src.indexOf('function guardianAction('));
 for(const quality of [2,3])assert(new Function('detail','photo',tier+'return selectGuardianTier(4,1500)')(quality,null)===quality);
 assert(new Function(simulation+view+`
const play={dataset:{}},depth={width:820,height:410},cv={before(){}},document={createElement:()=>({style:{},getContext:()=>ctx})},screen={style:{setProperty(){},getPropertyValue(){return ''}}},$=id=>id==='play'?play:id==='gp-depth'?depth:screen;
const frameMeter={draw:0,scene:0},peer=null,gridLoad=null,clear=()=>{};
let fxCamera,now=0,count=0,photo=false,restored=false;
const performance={now:()=>now},ctx=new Proxy({}, {get:()=> (...args)=>{if(args.some(x=>typeof x==='number'&&!Number.isFinite(x)))throw Error('invalid coordinate');count++}});
const noop=()=>{},atmosphere=noop,raceLighting=noop,effects=noop,broadcast=noop,sentinelHUD=noop,reactionInset=noop,raceInfo=noop;
function race3D(){if(restored){fxCamera={};depth.hidden=false}return restored}
for(let id=0;id<18;id++){
 grid=[{d:1,c:1},{d:2,c:2}];
 begin(id%12,id>=12,2,id%6,0,0);
 let k=W.k[0];W.time=2;
 const saved=W;
 if(!W.bowl){k.q=loopStage.end+12;Object.assign(k,path[k.q]);W.volley={q:k.q+4,move:id%4,lane:0};}
 restored=true;drawWorld(k,820,410);restored=false;
 for(const delta of [0,100,3000,12000]){
  now+=delta;drawWorld(k,820,410);
  if(!restoring3D||play.inert||heldFrame.hidden||depth.hidden||W!==saved||W.time!==2)throw Error('recovery lost race')
 }
 restored=true;now+=18000;drawWorld(k,820,410);if(restoring3D||!heldFrame.hidden||depth.hidden||W!==saved)throw Error('restore');
 if(!W.bowl){
  W.volley=null;k.end=W.finish=W.playerFinish=W.time;const other=W.k[1];other.bot=true;other.rejoinUntil=W.time+60;
  step(1/60,[]);if(W.done)throw Error('premature finish');
  other.bot=false;delete other.rejoinUntil;step(1/60,[]);if(W.done)throw Error('lost seat');
  other.end=W.time;step(1/60,[]);if(!W.done)throw Error('cannot finish')
 }
}
return count
 `)()>0);
}
// Verify actual ramp launches and touchdown in the fixed-step simulation.
new Function('assert',simulation+`
for(let site=0;site<6;site++){
 begin(0,true,1,site);W.time=1;
 const t=arenaDeck.towers[0],k=W.k[0];W.k=[k];
 const ramps=site?arenaDeck.banks.flatMap(b=>['x','z'].flatMap(axis=>[-1,1].map(dir=>{
   const p={x:b.x,z:b.z,y:b.h,axis,dir};
   p[axis]-=dir*((axis==='x'?b.w:b.l)-b.run);return p
 }))):[{x:t.x+54,z:t.z-40.5,y:14,dir:1,axis:'x'},{x:t.x-54,z:t.z+54,y:28,dir:-1,axis:'x'},{x:-54,z:0,y:2.4,dir:1,axis:'x'}];
 for(const p of ramps){
   let prior=0;
   for(const v of [10,24,40]){
     Object.assign(k,{x:p.x,z:p.z,air:0,battleLaunch:false,battleLanded:false,v,vy:0,battlePad:0,h:p.axis==='x'?p.dir*Math.PI/2:p.dir>0?0:Math.PI});
     k[p.axis]-=p.dir*1.45;
     k.battleY=arenaDeck.surface(k.x,k.z,p.y+.1).y;
     let peak=p.y,frames=0;
     for(let i=0;i<150;i++){
       const prev={...k};k[p.axis]+=p.dir*v/60;rampFlight(k,1/60,prev);
       if(k.air){frames++;peak=Math.max(peak,k.battleY)}
       else if(frames||i>14)break
     }
     if(v===10){assert(!frames,'slow launch');continue}
     assert(frames>12&&k.battleLanded&&!k.air&&peak>p.y+prior,'crest '+site+JSON.stringify(p));
     prior=peak-p.y
   }
 }
}
`)(assert);
new Function('assert',simulation+`
let stats=[];for(let id=0;id<6;id++){begin(0,true,1,id);W.time=1;let k=W.k[0],b=arenaDeck.banks?.[0],x=id?b.x-b.w+b.run-3:-57;W.k=[k];Object.assign(k,{bot:false,v:37,h:Math.PI/2,x,z:id?b.z:0,battleY:id?b.h:2.4});k.battleY=arenaDeck.surface(k.x,k.z,k.battleY+.1).y;let air=0,taken=false,launch=0,land=0;for(let i=0;i<110;i++){let was=k.air;step(1/60,[{g:1}]);if(k.air&&!was)launch++;if(!k.air&&was)land++;if(k.air)air++;if(k.cache)taken=true;if(land)break}stats.push([id,launch,land,air,taken])}for(const [site,up,down,frames,taken] of stats){
 assert(up===1&&down===1&&frames>20,'jump cycle '+site);
 assert(!site||taken,'missed raised pickup '+site)
}
`)(assert);
// Validate the same material assignments used by previews and gameplay.
new Function('assert',simulation+`
for(let id=1;id<=5;id++){
 const site=courtyard(id),counts=[0,0,0];
 site.mesh({quad(a,b,c,d,color,n){
   assert(/^#[0-9a-f]{6}$/i.test(color)&&[...a,...b,...c,...d,...n].every(Number.isFinite))
 },finish(a,b,c,d,n,layer){
   counts[layer]++;
   assert(Math.abs(Math.hypot(...n)-1)<.001);
   for(const [x,y,z] of [a,b,c,d]){
     if(layer===0)assert(y===0);
     if(layer===1)assert(Math.abs(site.surface(x,z).y-y)<.04);
     if(layer===2)assert(Math.max(Math.abs(x),Math.abs(z))>=200||site.cover.some(p=>Math.abs(x-p.x)<=p.w&&Math.abs(z-p.z)<=p.l))
   }
 }});
 assert(counts[0]===100&&counts[1]===site.banks.length*5&&counts[2]===5*(4+site.cover.length))
}
`)(assert);

// Stadium clock, sweep collision, occupancy, and host state.
new Function('assert',simulation+`
begin(0,true,1,1);
W.time=1;
const a={x:0,y:2,z:-44},b={x:0,y:2,z:-25};
assert.equal(arenaCameraHit(a,b).gate,0);
W.shots=[{owner:0,i:5,effect:0,speed:120,life:2,age:0,x:0,y:1.12,z:-36,h:0,floor:0}];
moveArms(.033);
assert.equal(wireState(W).barriers[0],10);
assert(!arenaCameraHit(a,b));
W.time=10;
Object.assign(W.k[0],{x:0,z:-34,battleY:0});syncLocks();
assert(!arenaCameraHit(a,b));
W.k[0].x=20;W.time=11;syncLocks();
assert.equal(arenaCameraHit(a,b).gate,0);
begin(0,true,1,2);W.time=6;
const kart=Object.assign(W.k[0],{x:-90,z:0,v:30,shield:0});
arenaDeck.update(kart,1/60,kart);assert(!kart.air);
W.time=8;arenaDeck.update(kart,1/60,kart);assert(kart.air&&kart.v<30);
begin(0,true,1,3);W.time=3;arenaDeck.setLocks();assert(!arenaDeck.locks.length);
W.time=9;arenaDeck.setLocks();assert.equal(arenaDeck.locks.length,2);
begin(0,true,1,4);
for(const time of [0,7.4,8,9,10,11]){
 W.time=time;
 for(const x of [-82,-77,-68])for(const z of [0,2,7]){
   const h=arenaDeck.surface(x,z).y,hit=arenaDeck.raycast({x,y:12,z},{x,y:-1,z});
   if(h>0)assert(hit&&Math.abs(hit.y-h)<.001);
   else assert(!hit)
 }
}
begin(0,true,1,5);W.time=1;
const flyer=Object.assign(W.k[0],arenaDeck.zones[0]);
arenaDeck.update(flyer,1/60,flyer);assert(flyer.air);
for(let i=0;i<60;i++)arenaDeck.update(flyer,1/60,flyer);
assert(flyer.battleY>10);
// A stationary vehicle must be allowed to land and drive off the pad.
for(let i=0;i<240;i++){flyer.battleLaunch=false;arenaDeck.update(flyer,1/60,flyer);assert(!flyer.battleLaunch)}
assert(!flyer.air);
flyer.x+=17;arenaDeck.update(flyer,1/60,flyer);flyer.x-=17;arenaDeck.update(flyer,1/60,flyer);
assert(flyer.battleLaunch);
begin(0,true,1,1);W.time=1;
const shooter=Object.assign(W.k[4],{x:0,z:-36.81,h:0});
collectArm(shooter,24);deployTech(shooter,24);moveArms(1/60);
assert.equal(W.barriers[0],10);assert.equal(W.shots[0].life,0);
W.time=12;
const stale=Object.assign(W.k[1],{x:0,z:-34});
arenaDeck.resolve(stale,{...stale});
assert(Math.abs(stale.z+34)>=2.8);
begin(0,true,1,3);W.time=6.4;
Object.assign(W.k[0],{x:0,z:-74});
for(let i=0;i<240;i++){W.time+=1/60;syncLocks();arenaDeck.setLocks();assert(!arenaDeck.locks.some(b=>b.gate===0))}
W.k[0].x=20;W.time+=.5;syncLocks();arenaDeck.setLocks();assert(arenaDeck.locks.some(b=>b.gate===0));

`)(assert);

if(process.argv.includes('--steering')){
 console.log('Manual steering checks passed');
 return;
}

new Function('assert',simulation+`

// Give each shot a different leader. Exercise standard and mirrored courses.
for(let bonus=0;bonus<2;bonus++)for(let id=0;id<12;id++){
 begin(id,false,2,0,0,bonus);W.time=1;



 const {first,end}=loopStage;
 assert(end-first>=90);
 // Check the actual world-space pursuit route, including lap seams.
 let visible=0,sampled=0;
 for(let j=end;j<N+end;j+=.5){
   const eye=loopMark(j,0),site=pursuitSite(pursuitMetres(j),id,1);
   assert(site.lift>site.size*.5||roadRoom(site,site.size*.6),'guardian clearance '+id);
   if(!openRoad({q:Math.floor(j)}))continue;
   sampled++;
   if(Math.abs(wrap(angle(eye,site)-eye.h))<.82)visible++
 }
 assert(visible>.8*sampled,'guardian forward coverage '+id+' '+bonus);
 let pieces=0;
 const check=(...a)=>{assert(a.flat().every(v=>typeof v==='string'||Number.isFinite(v)));pieces++};
 GPScenery.geometry('guardian-'+id,{block:check,orb:check,quad:check});assert(pieces>15);
 const pose=(k,q,lane)=>{const p=loopMark(q,lane);Object.assign(k,{q:Math.floor(q),x:p.x,z:p.z,h:p.h,railT:null,lane,v:MAX,immune:0})};
 for(let lap=0;lap<3;lap++){
   pose(W.k[0],lap*N+first+6,0);guardLoop();assert(!W.volley||W.volley.lap<lap);
   let n=0;const selectedMoves=new Set();
   for(let i=end;i<N-1&&n<3;i++){
     const leader=W.k[n],q=lap*N+i;
     const run=pursuitMetres(i),site=pursuitSite(run,id,W.time);
     assert(site.lift>site.size*.5||roadRoom(site,site.size*.6),'clearance '+id);
     pose(leader,q,1);W.time=10+lap*100+run/MAX;guardLoop();
     const s=W.volley;if(!s||s.result)continue;
     selectedMoves.add(s.move);assert.equal(selectedMoves.size,n+1);assert.equal(s.move===3,lap===2&&n===2);
     assert(s.count===n+1&&s.slot===n&&s.lap===lap&&s.q>q&&s.q<(lap+1)*N);
     assert(Object.values(loopMark(s.q,s.lane)).every(Number.isFinite));
     W.time+=s.flight+.001;pose(leader,s.q,n===0?-5:1);leader.shield=n===1?2:0;
     guardLoop();assert.equal(W.volley.result,['Dodged','Blocked','Hit'][n]);
     assert.equal(leader.shield,0);assert.equal(leader.v,n===2?MAX*.78:MAX);
     assert(Math.abs(giantTime(leader)-(n===2?3:0))<1e-6);
     if(n===2){const start=W.time;W.time=start+2.99;assert(giantTime(leader)>0);W.time=start+3;assert.equal(giantTime(leader),0)}
     i=Math.floor(s.q)-lap*N;n++
   }
   assert.equal(n,3,'three shots '+id+' lap '+lap);
 }
 begin(id,false,0);W.trial=true;pose(W.k[0],loopStage.end+12,0);guardLoop();assert(!W.volley)
}























// A repeat hit extends the clock, never stacks the slowdown.
begin(6,false,1);W.time=4;
{
 const a=W.k[0],q=loopStage.end+5,p=path[q];
 Object.assign(a,{q,railT:null,lane:0,bot:false,v:MAX,h:p.h,...offset(p,0)});

 for(let i=0;i<2;i++){
  W.time=4+i;W.volley={slot:0,lap:0,count:i+1,time:W.time-1,flight:1,lane:0,q:a.q};a.immune=0;
  guardLoop();assert.equal(W.volley.result,'Hit');assert.equal(a.v,MAX*.78);assert.equal(giantTime(a),3)
 }
 const top=cruise(a.c)+12*grade(a.x,a.z,a.h);a.v=cruise(a.c)*.78;
 for(let j=1;j<180;j++){W.time=5+j/60;driveSpeed(a,{g:1},1/60,top,false);assert(a.v<=cruise(a.c)*.78+.001)}
 W.time=8;driveSpeed(a,{g:1},1/60,top,false);assert(a.v>cruise(a.c)*.78);
 assert.equal(giantTime(a),0)
}

// Open edges on both levels, solid support columns, ramps and launch pads.
{
 const d=GPBattleDecks,S=d.scale;
 assert.equal(d.rails.length,0);
 for(const t of d.towers){
   for(const [y,u,sign] of [[14,40,1],[28,-24,-1]]){
     const x=t.x+u*S,z=t.z-8*S,prev={x:x-sign*3,z};
     const k={x:x+sign*3,z,battleY:y,h:sign*Math.PI/2,v:45};
     d.update(k,1/60,prev);
     assert(!k.battleBlocked&&k.air===3,'open deck drop');
     assert(!d.shotBlocked({x,z,y:y+1}),'invisible shot barrier');
     assert(!arenaCameraHit({...prev,y:y+1},{x:k.x,y:y+1,z}),'invisible camera barrier');
     for(let i=0;i<100&&k.air;i++)d.update(k,1/60,{...k});
     assert(!k.air&&k.battleY<y,'land below edge');
   }
   const x=t.x+20*S,z=t.z+12*S,k={x:x+6,z,battleY:14,v:55};
   d.resolve(k,{x:x-6,z});
   assert(k.battleBlocked&&k.x<x&&d.shotBlocked({x,z,y:16}),'solid pillar');
 }
 for(const t of d.towers)for(const level of [1,2]){
   const dir=level===1?1:-1;
   for(const lane of [-3,0,3]){
     const k={x:t.x-dir*28*S,z:t.z+((level===1?-18:24)+lane)*S,battleY:14*(level-1),h:dir*Math.PI/2,v:60};
     for(let n=0;n<112;n++){
       const prev={...k};k.x+=dir*S*.5;d.update(k,1/60,prev);
       assert(!k.battleBlocked&&!k.air,'ramp snag '+JSON.stringify({t,k,n}));
     }
     assert.equal(k.battleY,level*14);
   }
 }
 for(const p of d.pads){
   const k={x:p.x,z:p.z,battleY:28,v:60,h:Math.atan2(p.dx,p.dz)};
   d.update(k,1/60,{x:k.x-p.dx,z:k.z-p.dz});
   assert(k.battleLaunch&&!k.battleBlocked,'blocked pad');
 }
}
// Cross the entire raised floor in both directions, including the bevels.
{
 const d=GPBattleDecks,top=d.surface(0,0).y;
 assert(top>0&&d.surface(d.half,0).y===top);
 for(let n=0;n<8;n++){
   const h=n*Math.PI/4,u=Math.sin(h),v=Math.cos(h);
   const k={x:-77*u,z:-77*v,battleY:d.surface(-77*u,-77*v,4).y,v:60,h,air:0};
   for(let i=-76;i<=77;i++){
     const prev={...k};k.x=u*i;k.z=v*i;d.update(k,1/60,prev);
     assert(!k.air&&!k.battleBlocked&&Math.abs(k.battleY-prev.battleY)<.19,'ramp step');
     assert(Math.abs(k.battleY-d.surface(k.x,k.z,4).y)<1e-6);
     if(i===0)assert.equal(k.battleY,top);
   }
   const hit=d.raycast({x:80*u,z:80*v,y:1},{x:0,z:0,y:1});
   assert(hit&&Math.abs(d.surface(hit.x,hit.z,4).y-1)<1e-5);
 }
 for(const p of d.boxes.filter(p=>p.y<=top))assert.equal(d.surface(p.x,p.z,p.y+.01).y,p.y);
 let panels=0;
 d.mesh({quad(){},block(){},dance(points){
   panels++;
   for(const [x,y,z] of points)assert.equal(d.surface(x,z,y+.01).y,y);
 }});
 assert.equal(panels,75);
 for(let x=54;x<76.5;x+=.125){
   const y=d.danceY(x,0);
   assert(y>0&&y<=top);
   assert(Math.abs(d.raycast({x,z:0,y:4},{x,z:0,y:-1}).y-y)<1e-6);
 }
 assert(d.danceY(55,0)>top-.03&&d.danceY(75.5,0)<.03);
}
// Exercise real launch data for each mode, including offset hardpoints.
for(const bowl of [false,true])for(const h of [0,Math.PI/4,Math.PI/2,Math.PI,-Math.PI/3]){
 begin(0,bowl,1);W.time=1;W.k.length=1;
 const k=W.k[0];Object.assign(k,{bot:false,h});
 if(bowl){k.x=k.z=0;k.battleY=GPBattleDecks.surface(0,0).y;collectArm(k,2);armStep(k,{u:true})}
 else{k.item=2;fire(k)}
 const s=W.shots[0],origin={...s};
 step(1/60,[{}]);
 assert(Math.abs(dist(origin,s)*60-(bowl?112:MAX+42))<1e-6);
 assert(Math.abs(wrap(angle(origin,s)-h))<1e-6);
}
// A shot can cross the entire hit zone between updates. Ignore upper decks.
for(const upper of [true,false]){
 begin(0,false,1);W.k.length=2;
 const [a,b]=W.k;a.item=2;fire(a);
 const s=W.shots[0];
 Object.assign(b,{q:a.q,x:s.x+sin(s.h)*3.23,z:s.z+cos(s.h)*3.23,air:1,airY:s.y+(upper?12:0),vy:0});
 moveRaceShots(1/30);
 assert.equal(s.life>0,upper);assert.equal(b.immune>0,!upper);
}
{
 const duel=(id,shield=0,c=0)=>{
   begin(0,true,1);W.time=1;W.k.length=2;
   const [a,b]=W.k;
   Object.assign(a,{x:0,z:0,h:0,c,battleY:2.4,bot:false});
   Object.assign(b,{x:0,z:15,h:Math.PI,battleY:2.4,bot:false,shield});
   assert(collectArm(a,id));armStep(a,{sight:2,u:true});
   assert.equal(a.rack[a.selected].ammo,2);return [a,b]
 };
 for(let c=0;c<8;c++)for(const id of techArms)for(const shield of [0,5]){
   const [a,b]=duel(id,shield,c);
   for(let n=0;n<90;n++){W.time+=1/60;moveArms(1/60)}
   if(id===25)assert(a.decoy&&!sightClear(b,a,3));
   else if(id===20)assert(a.reflect);
   else {
     assert.equal(b.hp<100,!shield,arsenal[id]+' '+c);
     if(!shield){
       if(id===19)assert(b.emp);
       if(id===21)assert(W.shots[0].field);
       if(id===23)assert(b.ice);
       if(id===24)assert(a.link&&a.linkTo===1);
       if(id===26||id===28)assert(b.air===3);
       if(id===27)assert.equal(W.shots.length,6)
     }
   }
 }
 const [shooter,enemy]=duel(3);enemy.reflect=4;
 for(let n=0;n<90;n++){W.time+=1/60;moveArms(1/60)}
 assert(shooter.hp<100&&enemy.hp===100,'reflect');
 const [gun,victim]=duel(2);
 for(let n=0;n<20;n++){W.time+=1/60;moveArms(1/60)}
 assert.equal(victim.hp,96);
 begin(0,true,1);W.time=2;
 const k=W.k[0];assert(!k.rack.some(Boolean)&&!k.superReady);
 const stations=boxes.map((_,i)=>supply(i));assert.equal(stations.filter(id=>id===15).length,36);
 for(let i=0;i<4;i++)assert.equal(stations.slice(i*33,i*33+33).filter(id=>id===15).length,9);
 awardBox(k,stations.indexOf(15));assert(k.cache);W.time+=.99;combatTick(k,.01);assert(k.item<0&&!k.superReady);
 W.time+=.01;combatTick(k,.01);assert(!k.cache&&(k.item>=0||k.superReady));
}
{
 begin(0,true,1);W.time=1;const [a,b]=W.k;
 Object.assign(a,{x:0,z:-20,battleY:2.4,h:0,bot:false});
 Object.assign(b,{x:0,z:24,battleY:16.4,h:Math.PI,bot:false});
 assert(sightClear(a,b,3),'open elevation');
 Object.assign(a,{x:-108,z:-190,battleY:0,h:0});
 Object.assign(b,{x:-108,z:-108,battleY:28});
 assert(!sightClear(a,b,3),'blocked deck');
 for(const id of techArms){
   assert(takeSupply(a,id));assert(!collectArm(a,id));
   assert(a.rack.filter(Boolean).length<=3);
   if(defensive(id))continue;
   deployTech(a,id);
 }
 assert(a.rack.every(w=>w.ammo===3));assert(W.drops.length===7);
}
// Test actual mounted weapons, including mine arming and the three-hit gun.
for(let c=0;c<8;c++)for(const id of classicArms)for(const shield of [0,5]){
 begin(0,true,1);W.time=1;W.k.length=2;
 const [a,b]=W.k;
 Object.assign(a,{x:0,z:0,h:0,c,battleY:GPBattleDecks.surface(0,0).y,bot:false});
 Object.assign(b,{x:0,z:15,h:0,battleY:GPBattleDecks.surface(0,0).y,bot:false,shield});
 assert(collectArm(a,id));
 for(let n=0;n<(id===2?3:1);n++){
   armStep(a,{sight:2,u:true});
   const s=W.shots.at(-1);assert(s&&s.i===id);
   if(id===4){b.x=s.x;b.z=s.z}
   for(let i=0;i<120&&s.life>0;i++){W.time+=1/60;moveArms(1/60)}
   assert(Number.isFinite(s.x+s.y+s.z)&&s.life<=0);
   W.time+=.5;b.immune=0;
 }
 assert.equal(b.hp<100,!shield,arsenal[id]+' on '+cars[c]);
 assert.equal(a.score,shield?0:1);
}
{
 begin(0,false,1);W.k.length=2;W.time=1;
 const [a,b]=W.k;a.bot=b.bot=false;
 Object.assign(b,{q:a.q,x:a.x,z:a.z,h:a.h});
 step(1/60,[{},{}]);assert(dist(a,b)>2.79,'overlapping karts');
}
// Reversing out of a chase warning cancels it without rerolling the attack.
begin(0,false,1);W.time=1;
{
 const a=W.k[0];
 for(let q=loopStage.end;q<N-1&&!W.volley;q++){Object.assign(a,{q,...offset(path[q],0),v:MAX});guardLoop()}
 assert(W.volley&&!W.volley.result);
 Object.assign(a,{q:loopStage.end-1,railT:null});
 guardLoop();assert.equal(W.volley.result,'Miss');assert.equal(W.volley.count,1)
}








// Check both edges of every ordinary road join, including banked tunnels.
for(let id=0;id<12;id++){
 begin(id,false,1);
 for(let i=0;i<N;i++){
   const a=path[i],b=path[(i+1)%N];
   if(stunt(a)||stunt(b)||a.lip||b.lip)continue;
   for(const side of [-1,1]){
     const k={...W.k[0],q:i,...offset(b,side*11*b.width*cos(b.bank||0)),h:b.h};
     const before=poseRoad(k).y;
     k.q++;
     assert(Math.abs(before-poseRoad(k).y)<.0001,'road step '+[id,i,side])
   }
 }
}
{
 let rewards=0,late=0;
 for(let id=0;id<12;id++){
   begin(id,false,1);W.time=1.25;
   assert(path.filter(p=>p.brakeMark).length>=15);
   assert(path.some(p=>p.softPost));
   const deck=path.filter(p=>p.spanT!=null);
   assert.equal(deck.length,24);
   assert.equal(deckLift(deck[0]),0);
   assert.equal(deckLift(deck[12])!==0,[0,4,8].includes(id));
   for(const [index,c] of shortcuts.entries()){
     const k={...W.k[0],bot:false,q:c.start,cutBase:c.start,cutIndex:index,v:MAX,shield:0};
     const move=j=>{const p=c.pts[j];Object.assign(k,{x:p.x,z:p.z,h:p.h,cutT:j});bypass(k,1/600,{g:1,s:0})};
     if(c.nextTurn&&c.nextTurn.entry-path[c.end].floorMetres<110){
       k.cutT=71.99;assert(raceGuide(k,'')[0].includes('MPH'),c.name);late++
     }
     move(72);assert.equal(k.shield,0);
     move(36);move(72);assert.equal(k.shield,c.extraRows?3.5:0,c.name);
     if(c.extraRows)rewards++;
     k.shield=0;move(72);assert.equal(k.shield,0)
   }
 }
 assert.equal(rewards,30);assert(late>0)
}

// Cycle all driver/chassis pairings across the calendar. The driver is cosmetic.
// Compare clean laps from the same grid slot. A win here is a pace
// comparison, independent of collisions, pickup luck or starting position.
const lapTotals=cars.map(()=>0),leaders=new Set();
for(const field of ['response','yaw','fast','drift']){
 assert.equal(new Set(handling.map(t=>t[field])).size,cars.length,field)
}
for(const [i,t] of handling.entries()){
 assert(cruise(i)===t.mph*MPH&&cruise(i)<=MAX);
}
for(let id=0;id<courses.length;id++){
 begin(id,false,2);
 const starter=W.k[0];
 const lapTimes=[];
 for(let c=0;c<cars.length;c++){
   const d=(id+c)%names.length,label=courses[id]+' / '+names[d]+' / '+cars[c];
   const kart={...starter,...offset(path[N-1],0),c,d,bot:true};
   W={...W,k:[kart],time:0,trial:true,done:false,finish:null,fx:[],shots:[]};
   while(!W.done&&kart.end==null&&W.time<150){
     step(1/60,[]);
     assert(!kart.fall&&!kart.wallHits&&!kart.spinUntil,label+' off line at '+kart.q);
   }
   assert(kart.end!=null&&kart.q>=N,label+' unfinished');
   lapTimes.push(kart.end);lapTotals[c]+=kart.end;
   // Enter every branch at 80 m/s using only throttle and steering, with no heading resets.
   for(const [index,cut] of shortcuts.entries()){
     const a=cut.pts[0],k={...starter,c,d,x:a.x+.3*sin(a.h),z:a.z+.3*cos(a.h),h:a.h,q:N+cut.start,v:80,bot:false};
     for(let j=0;j<1800;j++){
       let i=Math.floor(k.cutT||0)+1;
       while(i<cut.pts.length-1&&dist(k,cut.pts[i])<22)i++;
       const s=lim(4.5*wrap(angle(k,cut.pts[i])-k.h),-1,1);
       assert(bypass(k,1/60,{g:80/cruise(c),s})&&k.cutIndex===index,label+' entry '+cut.name);
       if(k.cutT==null)break;
     }
     assert(k.cutT==null&&Math.abs(k.q-N-cut.end)<=1&&!k.wallHits,label+' merge '+cut.name);
   }
 }
 const best=Math.min(...lapTimes);
 assert(Math.max(...lapTimes)<=best*1.035,'pace spread '+courses[id]+' '+lapTimes);
 lapTimes.forEach((v,c)=>{if(v===best)leaders.add(c)});
}
assert(Math.max(...lapTotals)<=Math.min(...lapTotals)*1.01,'season pace '+lapTotals);
assert.equal(leaders.size,cars.length,'each chassis should lead or tie on at least one course');

{
 begin(0,false,1);W.k.length=2;W.time=1;
 const [a,b]=W.k,p=path[2],n=path[3];
 const place=(k,f)=>Object.assign(k,{q:2,x:p.x+(n.x-p.x)*f,z:p.z+(n.z-p.z)*f,v:40});
 place(a,.2);place(b,.5);checkPasses();
 place(a,.53);checkPasses();assert(!W.fx?.length);
 place(a,.62);checkPasses();assert(W.fx[0][2]==='pass'&&W.fx[0][4]===0&&W.fx[0][5]===1);
 place(b,.76);checkPasses();assert(W.fx[1][4]===1);
 place(a,.9);checkPasses();assert.equal(W.fx.length,2);
 W.time+=3;b.fall=1;checkPasses();b.fall=0;place(a,.15);checkPasses();
 assert.equal(W.fx.length,2);
 place(a,.95);checkPasses();assert.equal(W.fx.length,3);
}
for(let id=0;id<12;id++){
 begin(id,false,1);W.time=1;
 assert(shortcuts.length===5);
 for(const [index,c] of shortcuts.entries()){
   assert(Math.abs(c.lengthRatio-1)<.16,'branch distance '+id+' '+index);
   assert(c.pickups.length===(c.lengthRatio>1?6:3));
   for(let i of c.pickups){
    let b=boxes[i],k=W.k[0];Object.assign(k,{x:b.x,z:b.z,item:-1,cutT:b.at,cutIndex:index});
    collectBranch(k);assert(k.item>=0&&W.cool[i]>1,'pickup '+id+' '+index)
   }
 }
 begin(id,false,1);W.k.length=1;W.trial=true;W.time=1;boxes=[];W.cool=[];
 let k=W.k[0];k.bot=false;step(1/60,[{g:1,s:0}]);assert(Number.isFinite(k.v));
 k.q=N;markLap(k);assert(k.split===W.time&&k.laps===1);
}
for(let i=0;i<13;i++){begin(i%12,i===12,1);
 const staged=JSON.stringify(W.k),held=W.k.map(()=>({g:1,d:true,s:1,u:true}));
 for(let tick=0;tick<480;tick++){
   assert.strictEqual(startSignal(W.time),tick<300?null:Math.ceil((480-tick)/60));
   step(1/60,held);
 }
 assert.strictEqual(W.time,0);assert.strictEqual(startSignal(W.time),0);
 assert.equal(JSON.stringify(W.k),staged,'grid must stay locked through countdown');
 if(i<12){assert(exhibits.length>=200);assert(exhibits.every(a=>clearSite(a,a.r)));for(let z=0;z<5;z++)assert(exhibits.some(a=>Math.floor(a.i*5/N)===z))}assert.equal(new Set(scenery.map(a=>a.tile)).size,30);for(let s of scenery){assert.equal(Math.floor(s.index/(N/5)),Math.floor(s.tile/6));assert(dist(s,path[s.index])>=(i===12?8:16))}}for(let id=0;id<12;id++){begin(id,false,1);let length=path.reduce((v,p,i)=>v+dist(p,path[(i+1)%N]),0);assert(length>=3*[1427,1616,1633,1526,1744,1633,1721,1690,1652,1737,1785,1909][id]-2)}
for(let ch=0;ch<8;ch++){begin(0,false,1);path=path.map((p,i)=>({x:0,z:i*15,h:0,width:1}));Object.assign(W.k[0],{x:0,z:0,h:0,q:0});shortcuts=[];W.time=0;for(let k of W.k.slice(1)){k.end=0;k.x=5000+k.slot*5}let car=W.k[0];car.bot=false;car.c=ch;let sustained=0;
 for(let i=0;i<600;i++){if(i===360){car.item=8;fire(car)}let goal=path[(car.q+3)%N],s=lim(wrap(angle(car,goal)-car.h)*3,-1,1),prev={...car};step(1/60,[{s,g:1}]);assert(car.v<=340*.44704+1e-8);if(Math.abs(dist(car,prev)*60/.44704-340)<.001)sustained++;}assert(sustained>=60,'340 mph displacement chassis '+ch+' frames '+sustained)}
for(let id=0;id<12;id++){
 begin(id,false,1);assert.equal(new Set(path.map(p=>p.type).filter(Boolean)).size,7);
 for(let type of ['jump','glider','loop','bridge','hairpin','screw','tunnel']){
 begin(id,false,1);W.time=0;for(let k of W.k.slice(1)){k.end=0;k.x=6000+k.slot*5}
 let i=path.findIndex(p=>p.type===type),k=W.k[0];Object.assign(k,{x:path[i].x,z:path[i].z,h:path[i].h,q:i,assist:['loop','screw'].includes(type)?1:0,v:type==='loop'?MAX:type==='hairpin'?46:85});
 let high=0,frames=0,inverted=false,land=false;
 for(let j=0;j<2100;j++){let prev=k.air;step(1/60,[]);let p=poseRoad(k);high=Math.max(high,p.y);if(cos(p.pitch)<-.95)inverted=true;if(k.air){frames++;assert.equal(k.air,type==='glider'?2:1);if(!prev)assert(path[k.q].lip)}if(prev&&!k.air){land=true;assert(k.v>4)}if(path[k.q].type!==type&&!k.air)break}
 assert(path[k.q].type!==type,'stuck '+id+type);if(type==='loop')assert(inverted&&high>=67);if(type==='bridge')assert(high>=15);
 if(type==='glider'||type==='jump')assert(land&&frames>(type==='glider'?130:38),'landing '+id+type+frames);
 }}
for(let id=0;id<12;id++){
 begin(id,false,1);let i=path.findIndex(p=>p.type==='loop');assert(!path.some(p=>p.turbo));for(let j=1;j<N;j++)if(['loop','screw'].includes(path[j].type)&&path[j-1].type!==path[j].type)assert.equal(path[j-1].magnet,path[j].type);
 W.time=1;for(let a of W.k.slice(1)){a.end=0;a.x=9000+a.slot*5}
 for(const type of ['screw','loop']){
   const j=path.findIndex(a=>a.magnet===type),p=path[j],k=W.k[0];
   Object.assign(k,{q:j,...offset(p,12*p.width+1),h:p.h,v:45,assist:0,railT:null,bot:false,turn:0,slide:0});
   step(0,[]);assert(!k.assist);Object.assign(k,offset(p,0),{q:j,h:p.h,v:45,wallSide:0});step(0,[]);assert(k.assist&&k.v===45);
   const start=j+1,a=path[start];Object.assign(k,{q:start,x:a.x,z:a.z,h:a.h,v:MAX,bot:true});
   let high=0;for(let n=0;n<2400&&path[k.q%N].type===type;n++){assert(k.assist&&!k.fall);step(1/60,[]);high=Math.max(high,poseRoad(k).y)}
   assert(!k.assist&&!k.fall&&k.q>start&&path[k.q%N].type!==type,'charged '+type+' '+id);
   if(type==='loop')assert(high>=347);
 }
 const k=W.k[0],a=path[i];Object.assign(k,{q:N+i,x:a.x,z:a.z,h:a.h,v:MAX,railT:null,assist:0,turn:0,slide:0});
 for(let j=0;j<1200&&!k.fall;j++)step(1/60,[]);
 assert(k.fall);const retry=k.retry;for(let j=0;j<130&&k.fall;j++)step(1/60,[]);
 assert(!k.fall&&k.q===retry&&retry===N+i-1&&!k.assist,'retry '+id);
 }








for(let i=0;i<10;i++){
 const bowl=false;
 begin(0,bowl,1);W.time=1;for(let a of W.k){a.bot=false;a.item=-1;if(a.slot>1)a.end=0}
 let [a,b]=W.k;Object.assign(b,{x:a.x,z:a.z,q:a.q});a.item=i;fire(a);assert(W.fx.some(e=>e[2]==='use'&&e[3]===i));step(1/120,[]);
 let attack=[2,3,4,5,6,9].includes(i);assert.equal(W.fx.some(e=>e[2]==='hit'&&e[3]===i&&e[4]===1&&e[5]===0),attack);
 W.fx=[];b.immune=0;b.shield=1;let score=a.score;hit(b,0,i);hit(b,0,i);assert.equal(a.score,score);assert.equal(W.fx.length,1);assert.equal(W.fx[0][2],'block');
 W.fx=[];b.x+=400;b.immune=0;W.shots=[];a.item=i;fire(a);step(1/120,[]);assert(!W.fx.some(e=>e[2]==='hit'));
 for(let n=0;n<80;n++)emitFX('pickup',10,b);assert.equal(W.fx.length,32);W.time+=2;step(1/60,[]);assert(!W.fx.some(e=>e[1]<2));
}
for(let id=0;id<12;id++){
 begin(id,false,1);assert(scenery.every(a=>clearSite(a,a.ht*.51)));assert.equal(exhibits.filter(a=>a.kind==='mural').length,5);
 let screw=path.filter(a=>a.type==='screw');assert(Math.abs(screw.at(-1).bank)>6.28);assert(path.some(a=>a.type==='hairpin'&&a.bank>.3));
 assert.equal(shortcuts.length,5);
 for(const p of path)assert(Math.hypot(p.x,p.z)*mapScale<39);
 for(const [index,c] of shortcuts.entries()){
   for(const p of c.pts)assert(Math.hypot(p.x,p.z)*mapScale<39);
   for(let i=c.start;i<c.start+5;i++)for(const ratio of [0,.18,.25,.35]){
     const a=path[i],b=path[i+1],p=offset(a,12*a.width*ratio*c.side),q=offset(b,12*b.width*ratio*c.side);
     assert(!enterPath({...p,h:angle(p,q),v:MAX,q:i},i),'main lane captured by '+c.name);
   }
   // The shared pavement must stay level over the full overlap, even on banked turns.
   let separated=false;
   for(const p of c.pts){
     let shared=false;
     for(let i=c.start;i<c.end;i++){
       const a=path[i],b=path[i+1];
       for(const side of [-1,-.5,0,.5,1]){
         const sample=roadSample(offset(p,p.roadHalf*side),a,b);
         if(!sample||Math.abs(sample.lane)>13*(a.width+(b.width-a.width)*sample.u))continue;
         shared=true;
         const surface=(a.y||0)*(1-sample.u)+(b.y||0)*sample.u+sample.lane*Math.tan((a.bank||0)+sample.u*wrap((b.bank||0)-(a.bank||0)));
         assert(Math.abs(p.y-surface)<.02,'uneven split '+id+' '+c.name+' '+(p.y-surface))
       }
     }
     if(!shared)separated=true
   }
   assert(separated,'overlapping alternate road '+c.name);
   let prev=-Infinity;
   for(let j=0;j<c.pts.length;j++){
     const progress=raceProgress({cutIndex:index,cutBase:N+c.start,cutT:j});
     assert(progress>prev);prev=progress;
   }
   assert.equal(prev,N+c.end);
 }

 for(const [index,cut] of shortcuts.entries()){
   for(const ratio of [-.35,0,.85]){
     const start=cut.pts[0],end=cut.pts.at(-1);
     const entry=offset(start,ratio*cut.side*(start.roadHalf-1.1));
     const car={...W.k[0],q:N+cut.start-1,v:MAX,boost:1,bot:false,h:start.h,x:entry.x+.2*sin(start.h),z:entry.z+.2*cos(start.h)};
     assert(bypass(car,1/60,{g:1}));assert.equal(car.cutIndex,index);assert.equal(car.cutBase,N+cut.start);
     assert(car.cutT!=null&&!car.wallHits);
     const merge=offset(end,ratio*cut.side*(end.roadHalf-1.1));
     Object.assign(car,{cutT:cut.pts.length-1.2,h:end.h,x:merge.x-.5*sin(end.h),z:merge.z-.5*cos(end.h)});
     bypass(car,1/60,{g:1});assert(car.cutT==null&&!car.wallHits);assert.equal(car.q,N+cut.end);
   }
   for(const j of [0,cut.pts.length-2]){
     const p=cut.pts[j],q=cut.pts[j+1],h=p.h+wrap(q.h-p.h)*.5;
     const pos=offset({x:(p.x+q.x)*.5,z:(p.z+q.z)*.5,h},-cut.side*((p.roadHalf+q.roadHalf)*.5-.85));
     const car={...W.k[0],...pos,h:h-cut.side*.35,bot:false,v:60,cutT:j+.5,cutIndex:index,cutBase:N+cut.start};
     bypass(car,1/120,{g:1});assert(car.cutT==null&&!car.wallHits);
     assert(Math.abs(car.q-N-(j?cut.end:cut.start))<=2);
   }
   const a=cut.pts[0],k={...W.k[0],...path[cut.start],q:N+cut.start,v:MAX,bot:false,boost:1};
   assert(!bypass(k,1/60,{}));Object.assign(k,a,{x:a.x+.3*sin(a.h),z:a.z+.3*cos(a.h)});
   for(let j=0;j<800;j++){
     const at=Math.floor(k.cutT||0);let goal=cut.pts[Math.min(72,at+1)];
     if(dist(k,goal)<MAX/60&&at<71)goal=cut.pts[at+2];k.h=angle(k,goal);
     assert(bypass(k,1/60,{g:1}));assert.equal(k.cutIndex,index);if(k.cutT==null)break;
   }
   assert.equal(k.q,N+cut.end);assert(dist(k,cut.pts.at(-1))<MAX/60+.01);assert.equal(k.v,MAX)
 }
}for(let bowl of [false,true]){begin(0,bowl,1);for(let k of W.k.slice(1)){k.end=0;k.x=5000+k.slot*5}let k=W.k[0];k.bot=false;W.time=0;for(let j=0;j<540;j++)step(1/60,[{}]);assert.equal(k.v,0);for(let j=0;j<40;j++)step(1/60,[{g:1}]);let v=k.v;assert(v>10);step(1/60,[{}]);let drag=v-k.v;assert(drag>0&&drag<.25);v=k.v;step(1/60,[{g:1,b:true}]);assert(v-k.v>drag*2)}
assert(validCheckpoint(-15)&&validCheckpoint(-300)&&!validCheckpoint(1.5)&&!validCheckpoint(Infinity));
{
 begin(0,false,1);W.time=80;W.finish=10;
 const [a,b]=W.k;a.bot=b.bot=false;
 for(const k of W.k.slice(2))k.end=10;
 const completed=W.k[2];completed.x=a.x+.8;completed.z=a.z;
 const saved={...a};step(1/60,[]);
 assert(!W.done&&dist(saved,a)<.001,'finished kart must not block or end a solo run');
 const p=path[N-1],q=path[0],h=angle(p,q);
 Object.assign(a,{q:3*N-1,v:60,x:q.x-.25*sin(h),z:q.z-.25*cos(h),h});
 step(1/60,[{g:1}]);assert(a.end!=null&&W.playerFinish===a.end&&!W.done);
 W.time=W.playerFinish+60;step(1/60,[]);assert(W.done);
}
let seed=42;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let id=0;id<12;id++)for(let level=0;level<3;level++){begin(id,false,level);
 let previous=-1,hits=0,attacks=0;
 for(let frame=0;frame<13500&&!W.done;frame++){
   step(1/30,[]);
   if(frame%30===0)assert(W.k.every(a=>Number.isFinite(a.x+a.z+a.v+a.q)),'invalid racer on '+id);
   const shot=W.volley;
   if(shot?.result&&previous!==shot.time){
     previous=shot.time;attacks++;hits+=Number(shot.result==='Hit')
   }
 }
 assert(W.done&&attacks>2&&hits>0,'guardian endurance '+id+' level '+level);
 assert(W.finish && W.finish<405,'course '+id+' tier '+level);assert(W.k.filter(k=>k.q>1.5*N).length>=9,'bot progress '+id)}
begin(0,true,1);while(!W.done)step(1/60,[]);assert(order()[0].score>0);
begin(0,false,1);W.time=0;let k=W.k[0];k.bot=false;k.v=30;for(let i=0;i<36;i++)step(1/60,[{s:i>=20&&i<28?-1:1,d:true}]);assert(k.charge>.55);step(1/60,[{}]);assert(k.boost>0);
`)(assert)
{let s=fs.readFileSync('assets/gp.js','utf8'),bank=new Function(s.slice(s.indexOf('const pitSounds='),s.indexOf('const pitMixer='))+'return pitSounds')(),hashes=new Set();assert.equal(bank.keys.length,105);for(let key of bank.keys){let a=bank.pcm(key),peak=0,sum=0;for(let v of a){assert(Number.isFinite(v));peak=Math.max(peak,Math.abs(v));sum+=v*v}assert(peak<.8&&peak>.7&&sum/a.length>.0001&&a[0]===0&&a.at(-1)===0,key);hashes.add(require('crypto').createHash('sha256').update(Buffer.from(a.buffer)).digest('hex'))}assert.equal(hashes.size,105);for(let i=0;i<12;i++){const impact=bank.pcm("guardian"+i);assert(impact.length>12000&&impact.reduce((e,v)=>e+v*v,0)/impact.length>.035)}}


assert(!/\b(?:voiceCue|nextCheer|speechSynthesis)\b/.test(fs.readFileSync('assets/gp.js','utf8')),'driver speech re-enabled');

{
 const s=fs.readFileSync('assets/gp.js','utf8');
 const renderer=s.slice(s.indexOf('const runningGear ='),s.indexOf('// Grip height'))+
   s.slice(s.indexOf('// Capture drivable'),s.indexOf('function make(fn)'));
 const noDraw='let groundCells=[];const foundation=()=>{},mesh={length:0,push(){}},aqua=1,silver=1,gold=1,white=1,dark=1,quad=()=>{},block=()=>{},orb=()=>{},groundFace=()=>{};';
 new Function('assert',s.split('const $=')[0]+noDraw+renderer+`

// Independent wheel check. Project the bottom half of each tread into the
// actual rendered triangles, then compare its height with the pavement.
function verifyContact(k){
 const pose=poseRoad(k),h=chassisBearing(k),y=height(k.x,k.z)+pose.y,
   pitch=pose.pitch+grade(k.x,k.z,h)*cos(pose.pitch),
   roll=bankOf(k)+grade(k.x,k.z,h+Math.PI/2)+(k.c===5?-.19:0),
   yaw=wrap(k.h-h),steer=.12;
 const ride=contactRide(k,y,h,pitch,roll,yaw,steer);
 assert(ride.every(Number.isFinite));
 const [track,rear,front,r,w]=runningGear[k.c];
 const [cp,sp,cr,sr]=rideFrame;
 let covered=0;
 for(let a=0;a<4;a+=track?1:2){
   let x=a%2?track:-track,z=a<2?rear:front;
   const samples=[];
   for(const side of [-w,0,w])for(const angle of [-.4,-.2,0,.2,.4]){
     const t=a>=2?steer:0,l=r*sin(angle);
     let X=x+side*cos(t)+l*sin(t),Y=ride[a]+r*(1-cos(angle)),Z=z+l*cos(t)-side*sin(t);
     [X,Y]=[X*cr-Y*sr,Y*cr+X*sr];[Y,Z]=[Y*cp+Z*sp,Z*cp-Y*sp];
     [X,Z]=[X*cos(yaw)+Z*sin(yaw),Z*cos(yaw)-X*sin(yaw)];
     [X,Y]=[X*cos(roll)-Y*sin(roll),Y*cos(roll)+X*sin(roll)];
     [Y,Z]=[Y*cos(pitch)+Z*sin(pitch),Z*cos(pitch)-Y*sin(pitch)];
     samples.push([k.x+X*cos(h)+Z*sin(h),y+Y,k.z+Z*cos(h)-X*sin(h)])
   }
   let nearest=Infinity;
   const onBranch=k.cutT!=null,segmentId=onBranch?Math.floor(k.cutT):k.q;
   for(let i=segmentId-1;i<=segmentId+1;i++)for(const face of contactDeck.get(onBranch?'b'+k.cutIndex+'/'+i:trackIndex(i))||[]){
     if(k.x<face.x0-3||k.x>face.x1+3||k.z<face.z0-3||k.z>face.z1+3||y<face.y0-5.5||y>face.y1+5.5)continue;
     const pts=face.lift?face.points.map(([x,y,z])=>{
       const a=path[trackIndex(i)],b=path[trackIndex(i+1)];
       const d=Math.abs((x-a.x)*sin(a.h)+(z-a.z)*cos(a.h));
       const e=Math.abs((x-b.x)*sin(b.h)+(z-b.z)*cos(b.h));
       return [x,y+bridgePose(a,b,d/(d+e||1)),z]
     }):face.points;
     for(let j=1;j<3;j++){
       const A=pts[0],B=pts[j],C=pts[j+1];
       const u=B.map((b,n)=>b-A[n]),v=C.map((c,n)=>c-A[n]);
       const dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2];
       const normal=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]];
       const len=Math.hypot(...normal),uu=dot(u,u),vv=dot(v,v),uv=dot(u,v);
       if(len<.0001)continue;
       for(const pt of samples){
         const d=[pt[0]-A[0],pt[1]-A[1],pt[2]-A[2]],du=dot(d,u),dv=dot(d,v);
         const l=(vv*du-uv*dv)/(len*len),m=(uu*dv-uv*du)/(len*len);
         if(l<0||m<0||l+m>1)continue;
         // Left-side curb strips can wind in reverse. Split roads are upright.
         const gap=dot(d,normal)/len*((onBranch||face.lift)&&normal[1]<0?-1:1);
         nearest=Math.min(nearest,gap)
       }
     }
   }
   assert(nearest>-.002,'tire under pavement '+[W.id,k.c,k.q,a,nearest]);
   if(nearest<.12)covered++
 }
 assert(covered>0,'no wheel support '+[W.id,k.c,k.q])
}
for(let id=0;id<12;id++){
 begin(id,false,2);build();
 if([0,4,8].includes(id)){
   const first=path.findIndex(p=>p.spanT!=null);
   for(const time of [1,3.7,6.5])for(const j of [2,6,12,18,22]){
     W.time=time;
     const q=first+j,p=path[q],b=path[q+1];
     for(const side of [-1,0,1]){
       const a0=offset(p,side*12.16*p.width),a1=offset(b,side*12.16*b.width);
       verifyContact({...W.k[0],q,x:a0.x*.62+a1.x*.38,z:a0.z*.62+a1.z*.38,h:p.h,c:(j+side)%8})
     }
   }
 }
 for(const [index,c] of shortcuts.entries()){
   for(const j of [0,1,70,71]){
     const a=c.pts[j],b=c.pts[j+1];
     const p={x:(a.x+b.x)/2,z:(a.z+b.z)/2,h:a.h+.5*wrap(b.h-a.h)};
     for(const lane of [-.5,0,.5]){
       const k={...W.k[0],...offset(p,a.roadHalf*lane),h:p.h,c:(id+j+index)%8,
          q:j<2?c.start:c.end-1,cutIndex:index,cutBase:c.start,cutT:j+.5};
       verifyContact(k)
     }
   }
 }
 for(const kind of ['loop','screw']){
   let i=path.findIndex(p=>p.type===kind),j=i;
   while(path[j].type===kind)j++;
   for(let c=0;c<8;c++)for(const phase of [.13,.25,.48,.63,.75,.91]){
     const q=i+Math.floor((j-i-1)*phase),p=path[q],b=path[q+1],u=.37;
     const k={...W.k[0],bot:false,c,q,railT:u,lane:(c%3-1)*6,h:p.h+wrap(b.h-p.h)*u,assist:1};
     stuntDrive(k,0);verifyContact(k)
   }
 }
}

`)(assert)
}

{
 // Exercise the actual vertex encoder for the guardians and their projectiles.
 const source=fs.readFileSync('assets/gp.js','utf8');
 const meshCode=source.slice(source.indexOf('const cache=new Map();function vert'),source.indexOf('function decal('));
 const drawCode=source.slice(source.indexOf('let titanMap=null'),source.indexOf('function render(k,w,h){'));
 new Function('assert',source.split('const $=')[0]+'const weatherOn=true,frameMeter={relief:0},performance={now:()=>1};let frustum=null,mesh=[],fxCamera={x:50,y:6,z:90};const giants=new Map(),giantLoads=new Map([[0,1],[1,1],[2,1]]);'+meshCode+drawCode+`
let pieces=0,bursts=0,tails=0,casts=0,launch;
function model(key,fn){mesh=[];fn();let idx=mesh.findIndex(v=>!Number.isFinite(v));assert(mesh.length&&mesh.length%27===0&&idx===-1,key);return key}
function place(name,...p){assert(p.every(Number.isFinite));pieces++;if(name.startsWith('burst-'))bursts++;if(name.startsWith('loop-tail-'))tails++;if(name.startsWith('loop-cast-')){casts++;launch=p.slice(0,3)}}
for(let id=0;id<12;id++){
 begin(id,false,2);const k=W.k[0],i=loopStage.first,p=path[i];
 const site=loopStage.site,H=site.size;
 assert(roadRoom(site,site.room));assert(dist(site,p)<950);
 // A camera at the far end of every course must still submit the guardian.
 const distant=path.reduce((far,p)=>dist(p,site)>dist(far,site)?p:far);
 assert(dist(distant,site)>1250);
 const before=pieces;
 drawSentinel(distant,model,0);
 assert.equal(pieces,before+1);
 const pixels=new Uint8Array(64*64*4).fill(255);
 model('solid giant',()=>titanBody(id,{width:64,height:64,getContext:()=>({getImageData:()=>({data:pixels})})},H));
 let bottom=Infinity,top=-Infinity,near=Infinity,far=-Infinity;
 for(let i=0;i<mesh.length;i+=9){
   bottom=Math.min(bottom,mesh[i+1]);top=Math.max(top,mesh[i+1]);
   near=Math.min(near,mesh[i+2]);far=Math.max(far,mesh[i+2])
 }
 assert(Math.abs(top-bottom-2*p.radius)<.001&&far-near>H*.15);
 const [,,, ,u,v]=giantRig[id];
 const weights=giantWeights(id,u,v);
 assert(weights.every(w=>w===(id===8||id===9?0:1)));
 // Rest pose must preserve both sides of the entire uncut artwork.
 assert(mesh.length===(112*112*2+112*4)*54);
 // Approach gestures follow race order, including an overtake and a new lap.
 const saved=W.k.slice(0,2).map(k=>({...k}));
 W.time=4;
 const put=(k,q,lane)=>Object.assign(k,{q,...offset(path[trackIndex(q)],lane),lane});
 put(k,i-challengeSpan[id],0);assert(!challenge(loopStage,id,4));
 put(k,i-6,-3);put(W.k[1],i-7,3);
 const pose=challenge(loopStage,id,4);
 assert(pose.slot===0&&Object.values(pose).every(Number.isFinite));
 assert(!challenge(loopStage,id,0));
  // The pose holds steady until the leader moves. The tip follows lane changes and overtakes.
  assert.equal(JSON.stringify(pose),JSON.stringify(challenge(loopStage,id,4.3)));
  assert(Math.abs(wrap(pose.yaw-angle(k,site)))<1e-6);
  assert(Math.abs(wrap(pose.heading-angle(k,{x:pose.px,z:pose.pz})))<1e-6);
  put(k,i-6,4);assert(Math.abs(challenge(loopStage,id,4).heading-pose.heading)>1e-6);
  put(k,i-6,-3);
 put(W.k[1],i-5,3);assert(challenge(loopStage,id,4).slot===1);
  put(k,i-1,0);assert.equal(challenge(loopStage,id,4).weight,1);
  put(k,i,0);assert(!challenge(loopStage,id,4));
 put(k,N+i-6,-3);assert(challenge(loopStage,id,4).slot===0);
 W.trial=true;assert(!challenge(loopStage,id,4));W.trial=false;
 W.k[0]=Object.assign(k,saved[0]);W.k[1]=saved[1];
 const idle=giantPose(id,loopStage,2,site.face);
 assert(idle.yaw===site.face&&idle.up===0&&idle.bend===0);
 for(let i=0;i<mesh.length;i+=9){
   assert(mesh[i+6]>=0&&mesh[i+6]<=1&&mesh[i+7]>=0&&mesh[i+7]<=1);
   assert(Math.abs(mesh[i+1]/H+mesh[i+7]-.5)<1e-6)
 }
  model('pointing tip',()=>pointingTip(id,H,sentinels[id][1]));
 model('elemental aura',()=>titanAura(id,H));
 for(let j=0;j<=105;j++){
   const arm=giantPose(id,loopStage,j*.01,site.face+.7);
   for(const pos of [arm.elbow,arm.wrist,arm.socket])assert(Math.hypot(pos[0]-site.x,pos[2]-site.z)<site.room)
 }
 W.time=2;Object.assign(k,{...offset(p,0),q:i,v:MAX,h:p.h,railT:0,lane:0,assist:1,bot:false}); W.k=W.k.slice(0,2);W.k[1].bot=false;
 let checks=[];
 for(let t=0;t<1200&&k.q<loopStage.end;t++)step(1/60,[{g:1},{}]);
 assert(!k.fall&&!W.volley);
 strideAssets(model,id,H,sentinels[id][1]);
 for(let j=loopStage.end;j<N-1&&checks.length<3;j++){
   Object.assign(k,{q:j,...offset(path[j],0),railT:null,v:MAX,immune:0});W.time=20+pursuitMetres(j)/MAX;guardLoop();
   const s=W.volley;if(!s||s.result)continue;
   for(const age of [0,.24,.54,.91]){
     W.time=s.time+age;drawSentinel(k,model,W.time);
     if(age<=.54){
       const grip=chaseRig(id,pursuitFrame(),age,s.bearing,W.time).socket;
       assert(launch.every((n,i)=>Math.abs(n-grip[i])<.00001))
     }
   }
   W.time=s.time+s.flight+.001;const mark=loopMark(s.q,s.lane);
   Object.assign(k,{q:Math.floor(s.q),x:mark.x,z:mark.z});guardLoop();drawSentinel(k,model,W.time);
   checks.push(W.volley.result);j=k.q
 }
 assert(checks.join()==='Hit,Hit,Hit','impacts '+id+' '+checks);
}
assert.equal(casts,144);assert.equal(tails,324);assert.equal(bursts,792);assert.equal(pieces,2244)
// Exercise each finish formation, panel and debris transform.
const formations=new Set();
for(let id=0;id<12;id++){
 const points=[],ink=sentinels[id][1];
 const shift=(b,x,y,z)=>{points.push([x,y,z]);return [x,y,z]};
 signatureStorm(model,id,{finale:true},ink,[0,0,0],{h:0},.38,1,false,shift,()=>{});
 assert(points.length>=8&&points.flat().every(Number.isFinite));
 formations.add(JSON.stringify(points.slice(0,8)));
 for(const kind of ['wall','shop','mural','hall','garden']){
   for(let n=0;n<6;n++)facadePanel(model,id,kind,n)
 }
 footDust(model,id);windowShard(model,id);
 const e={p:{x:0,z:0,angle:0},building:true,ground:0,H:32,id,seed:id,
   source:[0,16,0],mark:{x:5,y:0,z:25,h:.4},breakAt:.21,hit:1.12};
 for(const now of [.28,.59,1.12,1.6,2.7]){
   parcelFX(model,e,now-e.breakAt,ink,false,true);
   for(let j=0;j<21;j++){
     const point=debrisPoint(e,j,now);
     if(point)assert(point.every(Number.isFinite));
   }
 }
}
assert.equal(formations.size,12)
















 `)(assert)
}

{
 const s=fs.readFileSync('assets/gp.js','utf8');
 const geom=s.slice(s.indexOf('const cache=new Map();function vert'),s.indexOf('function decal('));
 const show=s.slice(s.indexOf('function festival('),s.indexOf('function circuitShow('));
 new Function('assert',simulation+'let mesh=[],frustum=null;'+geom+show+`
 const detail=2,adaptiveLow=false,calm=()=>false;
 const seen=new Set();
 function model(key,fn){
   if(!seen.has(key)){mesh=[];fn();assert(mesh.length>0&&mesh.length%27===0&&mesh.every(Number.isFinite),key);seen.add(key)}
   return key
 }
 function place(key,...args){assert(args.every(Number.isFinite),key)}
 for(let id=0;id<12;id++){
   begin(id,false,1);W.time=3.25;
   for(const p of path)if(p.softPost||p.type==='tunnel'||p.spanT!=null)festival({...W.k[0],x:p.x,z:p.z},model)
 }
 for(const name of ['foam','reef-fish0','falls','water','glowbug7'])assert(seen.has(name),name)
 `)(assert)
}

{
 // Stress all eight vehicle signatures in both render budgets and both modes.
 const s=fs.readFileSync('assets/gp.js','utf8');
 const section=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
 const effects=section('const vehicleThemes=', 'function paintCrest(')+section('const runningGear =','// Grip height')+section('const wakeData=', 'function render(k,w,h){');
 new Function('assert',simulation+effects+`
const fxCamera={x:0,y:4,z:-7,cs:1,sn:0,tips:new Map()};
let peak=0;
for(const bowl of [false,true])for(const low of [true,false]){
 begin(0,bowl,1);
 for(let i=0;i<50;i++){
   wakeSize=0;W.time=1+i/20;
   for(const a of W.k){
     const c=a.slot%8;
     Object.assign(a,{c,h:0,x:a.slot*2,z:i*.6,v:bowl?36:145,boost:i>10?1:0,charge:1.35,shield:1,down:i===37?W.time+2.35:0,air:i===34?2:0,rough:i<6,touchAt:2.2,returnAt:2.94,liftAt:1.1,castAt:2.4,castId:3,castSlot:0,battleY:2.4});
     chassisWake(a,a.slot===0,a.x,2.4,a.z,0,.1,.04,0,low)
   }
   assert(wakeSize>0&&wakeSize%54===0&&wakeSize<wakeData.length,'wake capacity '+wakeSize);
   for(let j=0;j<wakeSize;j++)assert(Number.isFinite(wakeData[j]),'invalid wake '+j);
   peak=Math.max(peak,wakeSize/54)
 }
}
// Check all twelve effects, including upside-down travel and reduced motion.
const looks=new Set();
for(let id=0;id<12;id++){
 begin(id,false,1);
 for(const low of [true,false])for(const quiet of [true,false])for(let c=0;c<8;c++){
  const a=W.k[0];Object.assign(a,{c,giantAt:1,v:105});
  for(const age of [0,.25,1.4,2.98,3]){
   wakeSize=0;W.time=1+age;
   chassisWake(a,true,0,4,0,.4,Math.PI,.07,.09,low,quiet);
   assert(wakeSize%54===0&&wakeSize<wakeData.length);
   if(quiet&&age===3)assert.equal(wakeSize,0);
   if(age<3)assert(wakeSize>0);
   for(let j=0;j<wakeSize;j++)assert(Number.isFinite(wakeData[j]),'guardian geometry '+id);
   if(!low&&!quiet&&!c&&age===1.4)looks.add(wakeData.slice(0,wakeSize).join(','))
  }
 }
}
assert.equal(looks.size,12);
return peak;
`)(assert);
}

{
 const s=fs.readFileSync('assets/gp.js','utf8');
 const section=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
 const parts=section('const paints=[',';',)+ ';'+section('const vehicleThemes=', 'function paintCrest(')+section('const runningGear =','// Grip height')+section('const cache=new Map();function vert','function decal(')+section('function curvedQuad(', 'function rollingRubber(')+section('function coachRod(', 'function bikeLegs(')+section('function coachAccessories(', 'function kart(');
 new Function('assert',simulation+parts+`
 let mesh=[];
 for(let id=0;id<8;id++)for(const far of [true,false])for(let kit=0;kit<3;kit++){
   mesh=[];
   coachAccessories(id,id,{kit,plate:89,badge:kit,trim:3},paints[id],true,far);
   assert(mesh.length%27===0&&mesh.every(Number.isFinite),'invalid accessories '+id);
   if(!far)assert(mesh.length>400);
 }
 `)(assert)
}

// A tile has a 15-second rainbow cycle, shared by all wheels touching it.
{
 const src=fs.readFileSync('assets/gp.js','utf8');
 const clocks=src.slice(src.indexOf('function tileClocks('),src.indexOf('const floorClocks='));
 const gear=src.slice(src.indexOf('const runningGear ='),src.indexOf('// Grip height'));
 new Function('assert',simulation+gear+clocks+`
 for(const n of [12,24])for(let c=0;c<8;c++){
   const floor=tileClocks(n),center=n/2*n+n/2;
   const a={x:2,z:2,h:0,c,battleY:2.4};
   const step=(time,...k)=>floor.update({time,k},runningGear,false);
   step(-8);const idle=floor.revision;
   step(-4);step(0,a);assert.equal(floor.revision,idle);
   step(1,a,{...a});assert(floor.revision>idle);
   const changed=floor.revision;step(1,a);assert.equal(floor.revision,changed);
   assert.equal(floor.phase[center]+1,3);
   assert.equal(floor.phase.filter(Boolean).length,1);
   step(2,a);assert.equal(floor.phase[center],4);
   step(2.18,{...a,air:3});
   assert(Math.abs(floor.phase[center]-4-.36*(1-Math.exp(-1)))<1e-8);
   step(4);step(5);assert(Math.abs(floor.phase[center]-4.36)<.001);
   const old=floor.phase[center];step(6);assert.equal(old,floor.phase[center]);
   step(-2);step(0,{...a,hop:1},{...a,down:1},{...a,battleY:14},{...a,x:61});
   step(1,{...a,air:1},{...a,x:52,z:52});
   assert(!floor.phase.some(Boolean));
   step(2,{...a,x:0,z:0});
   assert.equal(floor.phase.filter(Boolean).length,runningGear[c][0]?4:2);
   floor.update({time:2.5,k:[a]},runningGear,true);
   assert(!floor.pixels.some(Boolean));
   const reset=floor.revision;floor.update({time:3,k:[a]},runningGear,true);
   assert.equal(floor.revision,reset);
   step(4,a);
   if(n===12){
     const base=GPBattleDecks.danceTiles(4),lit=GPBattleDecks.danceTiles(4,floor.phase);
     assert.equal(lit.filter((f,i)=>f.color!==base[i].color).length,1);
   }else{
     const j=center*4;
     assert(Math.abs((floor.pixels[j]*256+floor.pixels[j+1])/65536-2/15)<.00002)
   }
 }
 `)(assert)
}

{
 const src=fs.readFileSync('assets/gp.js','utf8');
 const section=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
 const body=section('const vehicleThemes=','function paintCrest(')+section('const paints=[',';')+';'+section('const cache=new Map();function vert','function sculpture(')+section('function indexedMesh(','function place(m,');
 const counts=new Function('assert',simulation+body+`
 let mesh=[],painted=true,legacyPreview=false;
 const counts=[];
 for(let c=0;c<8;c++){
   let row=[];
   for(let tier=0;tier<3;tier++){
     mesh=[];playKart({c,d:c},tier===2,false,tier);
     assert(geometryTier===0&&mesh.every(Number.isFinite),'vehicle detail');
     const data=new Float32Array(mesh),packed=indexedMesh(data);
     for(let repeat=0;repeat<2;repeat++){
       const reused=indexedMesh(data,true);
       assert.deepStrictEqual(reused.indices,packed.indices);
       assert.deepStrictEqual(reused.vertices,packed.vertices)
     }
     assert(packed&&packed.indices.length*9===data.length);
     for(let i=0;i<packed.indices.length;i++)
       for(let j=0;j<9;j++)if(packed.vertices[9*packed.indices[i]+j]!==data[9*i+j])throw Error('changed geometry');
     row.push(packed.vertices.length/9)
   }
   assert(row[2]<row[1]&&row[1]<row[0]);
   counts.push(row)
 }
 return counts
 `)(assert);
}

// Use the real reticle and the authoritative lock checks together.
{
 const src=fs.readFileSync('assets/gp.js','utf8');
 const reticle=src.slice(src.indexOf('function sightFrame('),src.indexOf('function screenPoint('));
 new Function('assert',simulation+reticle+`
 begin(0,true,1);W.time=1;
 const [k,b,c]=W.k;
 for(const a of W.k)a.down=1;
 Object.assign(k,{down:0,x:0,z:-20,battleY:2.4,h:0,bot:false,item:3});
 Object.assign(b,{down:0,x:4,z:30,battleY:2.4,c:0});
 const cam={x:0,y:5,z:-27,F:600};
 const scan=()=>sightFrame(k,1280,720,cam,a=>({x:640+a.x*12,y:300,s:12})).marks.has(b.slot);
 assert(scan(),'acquire near edge');
 lockArm(k,false,2);assert.equal(k.lock,1);
 b.x=7;assert(scan(),'retain just outside ring');
 k.lock=-1;assert(!scan(),'no new lock outside ring');
 b.x=4;k.lock=1;Object.assign(c,{down:0,x:3,z:30,battleY:2.4});
 lockArm(k,false,6);assert.equal(k.lock,1);
 lockArm(k,true,6);assert.equal(k.lock,2);
 c.jam=1;lockArm(k,false,6);assert.equal(k.lock,1);
 b.x=16;lockArm(k,false,2);assert.equal(k.lock,-1);
 b.x=5;k.bot=true;lockArm(k,false,null);assert.equal(k.lock,-1);
 `)(assert)
}

// Motor Club regression coverage
new Function('assert',simulation+`
for(let id=0;id<12;id++){
 begin(id,false,1);W.practice=true;W.k.length=1;W.time=1;const a=W.k[0];for(let q=loopStage.end;q<N-1&&!W.volley;q++){Object.assign(a,{q,...offset(path[q],0),v:100});guardLoop()}assert(W.volley);
 for(let n=1;n<=3;n++){W.volley={slot:0,time:W.time-1,flight:1,count:n,lap:0,q:a.q,lane:5};guardLoop();assert.equal(W.volley.result,'Dodged')}assert(a.cleanLoop&&a.boost);
}
begin(0,false,1);W.time=-.3;let a=W.k[0];a.bot=false;step(.3,[{g:1}]);step(.016,[{g:1}]);assert(a.perfect);
begin(0,false,1);W.time=5;let [p,b]=W.k;Object.assign(p,{h:0,v:70,x:1,z:1,q:12});Object.assign(b,{h:0,x:1,z:15,v:70,q:13});for(let i=0;i<50;i++)raceSkill(p,{}, {},1/60,false);assert(p.boost);
p.boost=0;p.air=1;p.airY=8;for(let i=0;i<3;i++){W.time+=.5;raceSkill(p,{d:true},{},.01,false)}p.air=0;p.touchAt=W.time;raceSkill(p,{},{},.01,false);assert.equal(p.trickBest,3);
for(let site=0;site<6;site++){
 begin(0,true,1,site,1);W.time=1;impact(W.k[2],{owner:0,i:5,power:1,h:0});assert.equal(W.k[2].hp,100);
 W.rule=2;W.k[2].down=4;W.time=6;assert(!combatTick(W.k[2],.1));W.rule=3;
 Object.assign(W.k[0],flagHomes[1]);battleTick(.1);assert.equal(W.flags[1],0);
 Object.assign(W.k[0],flagHomes[0]);battleTick(.1);assert.equal(W.teams[0],1);
 W.rule=4;Object.assign(W.k[0],{x:0,z:0});battleTick(.1);assert(W.k[0].hold);
 W.rule=5;W.time=101;battleTick(.01);assert.equal(supply(1),5);
 W.rule=6;W.k[11].down=120;battleTick(.1);assert(W.decided)
}
return 'skills and objectives passed'
`)(assert);

// Exercise the actual animation rig without a GPU, including counter damage,
// the first approach, a feint, and a shortcut rejoin on every circuit.
{
 const workshop=require('../assets/gp-guardian-workshop.js');
 const code=fs.readFileSync('assets/gp.js','utf8');
 const arrive=code.slice(code.indexOf('function guardianArrival('),code.indexOf('function drawSentinel('));
 new Function('assert','workshop',simulation+arrive+`
 for(let id=0;id<12;id++){
   begin(id,false,2);
   const shape=workshop.sculpt(id,1);
   const pose=(a,age)=>{
     const grip=workshop.animate(shape,id,{...a,speech:[.68,.31,.4],pressure:1,eyeLead:.22,shoulderAim:-.33},a.face,W.time,age,.15,0,.17,height,false);
     assert(shape.pose.every(Number.isFinite)&&grip.every(Number.isFinite),'guardian pose '+id)
   };
   for(const t of [.04,1.36,2.96,4.2]){
     W.time=t;pose(guardianArrival(loopStage,t).site,99)
   }
   const k=W.k[0];W.time=15;
   const c=shortcuts.find(c=>c.start>loopStage.end);
   assert(c);
   const cutT=Math.floor(c.pts.length/2);
   Object.assign(k,c.pts[cutT],{q:c.start,cutT,cutIndex:shortcuts.indexOf(c),cutBase:c.start,v:75});
   const site=pursuitFrame();assert(site.watch>.3);pose(site,99);
   k.cutT=null;
   W.siege={phase:2,stun:-1,turn:-9,wounds:0,misses:0};
   const s=W.volley={slot:0,weak:1,move:2,flight:1.5,finale:true,feint:1,time:15,serial:0};
   W.time=15.12;
   const strike=bossPose(pursuitSite(100,id,W.time),s,.12,W.time,k);
   assert(strike.feint>.9&&strike.lastStand>0);pose(strike,.12);
   assert(counterFire(k,3));assert(W.siege.dents[1]>.6);
   assert(wireState(W).siege.dents[1]>.6);
   W.siege.escape=-.92;W.siege.escapedAt=W.time;
   const react=dt=>bossPose(pursuitSite(100,id,W.time+dt),s,.12+dt,W.time+dt,k);
   assert(react(.12).startle>.4&&react(.12).frustrated===0);
   assert(react(.45).frustrated>.35&&react(.45).startle<.001);
   assert(react(2).dents[1]>.6&&react(2).frustrated===0);
   pose(react(.13),.25);pose(react(.55),.67);
   W.siege.defeat=W.time;
   const exit=react(.7);assert(Number.isFinite(exit.exitBank+exit.exitBow));
   pose(exit,2.8);pose(react(2),4);
   const memory=observeLeader(k,k.q);
   memory.bias=.91;
   const next=planMove(k,k.q,2,1,s,memory);
   assert(next.feint===1&&Math.abs(next.lane-memory.lane)<=1.751);
 }
 `)(assert,workshop)
}

// Item events must arrive even if the matching full snapshot was skipped.
{
 const source=fs.readFileSync('assets/gp.js','utf8');
 const bridge=source.slice(source.indexOf('const itemInbox='),source.indexOf('function gpRosterStatus('));
 assert.equal(new Function(simulation+`
const slotOK=x=>Number.isInteger(x)&&x>=0&&x<12,clients=new Map(),guest=false,active=true,now=100;
let messages=[];const send=(c,m)=>messages.push(JSON.parse(JSON.stringify(m)));
${bridge}
grid=Array.from({length:12},(_,i)=>({d:i%8,c:0}));
for(let i=1;i<=11;i++)clients.set({open:true},i);
begin(0,false,1);W.gridRun=123;W.time=3;
const missing=wireState(W);W.k[0].item=1;fire(W.k[0]);const snapshot=wireState(W);
if(messages.length!==11||snapshot.k[0].shield!==7)throw Error('missing dispatch');
mergeItemEvents(missing,now,messages[0].useEvent);mergeItemEvents(missing,now,messages[0].useEvent);
if(missing.fx.length!==1)throw Error('duplicate');
mergeItemEvents(snapshot,now+100);
if(snapshot.fx.length!==1)throw Error('duplicate snapshot');
const late={fx:[]};mergeItemEvents(late,now+2000);if(late.fx.length)throw Error('old event replayed');
if(mergeItemEvents({fx:[]},now,[77,3,'use',1,44,0])||itemInbox.size)throw Error('bad slot');
return messages.length
`)(),11);
}

// Keep rank, pickup order, and the complete Ultra draw radius identical.
{
 const source=fs.readFileSync('assets/gp.js','utf8');
 const bounds=source.slice(source.indexOf('let lotSource='),source.indexOf('function nearCasters('));
 new Function('assert',simulation+bounds+`
 for(let id=0;id<12;id++){
   begin(id,false,1);
   const lots=cityLots();
   for(let q=0;q<N;q++){
     const reference=[];
     boxes.forEach((b,i)=>{
       if(b.branch==null&&Math.min(trackIndex(q-b.at),trackIndex(b.at-q))<=4)reference.push(i)
     });
     assert.deepStrictEqual(pickupRows(q)||[],reference);
     const k=path[q],local=nearbyLots(lots,k);
     if(q%7===0)for(const o of lots)if(dist(o,k)<400)assert(local.includes(o))
   }
   for(const [i,k] of W.k.entries()){
     if(i%4===0)k.end=3;
     else if(i%3===0)Object.assign(k,{q:0,x:path[0].x,z:path[0].z})
   }
   order().forEach((k,i)=>assert.equal(racePosition(k),i+1))
 }
 `)(assert)
}

// High-speed motion must stay continuous across refresh rates and delayed packets.
{
 const src=fs.readFileSync('assets/gp.js','utf8');
 const camera=src.slice(src.indexOf('function followAngle('),src.indexOf('function render(k,w,h){'));
 const scenery=src.slice(src.indexOf('function sceneryLead('),src.indexOf('let pendingScenery='));
 new Function('assert',simulation+camera+scenery+`
const start=3.05;
for(const rate of [10,11,29]){
 for(const hz of [30,60,90,120,144]){
  let angle=start;
  for(let i=1;i<=hz;i++)angle=followAngle(angle,wrap(start+i*1.8/hz),wrap(start+(i-1)*1.8/hz),1/hz,rate,false);
  assert(Math.abs(angle-(start+1.8-1.8*(1-Math.exp(-rate))/rate))<1e-6,'camera drift')
 }
}
let gates=0,changes=0,sections=0;
for(let id=0;id<12;id++){
 begin(id,false,2);
 const k=W.k[0];
 for(let q=0;q<N;q++){
   const first=path[q],last=path[trackIndex(q+2)];
   const look=sceneryLead({q},245+MAX*1.6);
   assert(look&&Number.isFinite(look.x+look.z),'main lookahead');
   sections++;
   if(first.type||path[trackIndex(q+1)].type||last.type||dist(first,last)>MAX*.16)continue;
   const b={...k,q,x:first.x,z:first.z,v:MAX,h:first.h,railT:null};
   const a={...b,q:q+2,x:last.x,z:last.z,h:last.h};
   let prev=b;
   for(let i=1;i<=8;i++){
     const mid=tweenKart(b,a,i/8,.16);
     assert(dist(mid,prev)<=MAX*.16/8+.001,'speed jump');
     assert(mid.q>=prev.q&&mid.q<=prev.q+1,'gate jump');
     if(i===1)assert(mid.q===q,'early gate');
     prev=mid;gates++
   }
 }
 for(const [cutIndex,c] of shortcuts.entries()){
   for(let t=0;t<c.pts.length;t+=4){
     const p=sceneryLead({q:c.start,cutIndex,cutT:t},470);
     assert(p&&Number.isFinite(p.x+p.z),'branch lookahead');changes++
   }
 }
}
assert(gates>0&&changes>0);

 `)(assert)
}

// A congested channel must recover without a second guest invitation.
{
 const src=fs.readFileSync('assets/gp.js','utf8');
 const sendScene=src.slice(src.indexOf('function sendGridScene('),src.indexOf('function remoteAssets('));
 new Function('assert',sendScene+`
 const c={open:true,metadata:{stageGrid:true}},W={k:[]},performance={now:()=>42};
 let gridLoad=null,sent=0,ready=false;
 const timers=[],setTimeout=fn=>{timers.push(fn);return timers.length};
 const send=(peer,m)=>{assert(peer===c&&m.gpStage===9);sent++;return ready};
 const ticket=()=>({number:9,built:true,waiting:new Set([c])});
 gridLoad=ticket();sendGridScene(c,gridLoad);ready=true;timers.shift()();
 assert.equal(sent,2);sendGridScene(c,gridLoad);assert.equal(sent,2);
 ready=false;gridLoad=ticket();sendGridScene(c,gridLoad);gridLoad=null;timers.shift()();assert.equal(sent,3);
 gridLoad=ticket();sendGridScene(c,gridLoad);gridLoad.waiting.clear();timers.shift()();assert.equal(sent,4);
 gridLoad=ticket();sendGridScene(c,gridLoad);while(timers.length)timers.shift()();assert.equal(sent,10)
 `)(assert)
}
