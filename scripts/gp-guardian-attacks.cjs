// Run from the repository root. Exercise the real skin rigs and the game's vertex encoder.
const fs=require('node:fs'),assert=require('node:assert/strict'),G=require('../assets/gp-guardian-workshop.js');
const g=fs.readFileSync('assets/gp.js','utf8');
for(let id=0;id<12;id++){
 const bytes=Uint8Array.from(fs.readFileSync('assets/guardians/rig-'+id+'.glb'));
 G.bodies.set(id,G.decodeBody(bytes.buffer,id))
}
const simulation=g.split('const $=')[0];
const meshCode=g.slice(g.indexOf('const cache=new Map();function vert'),g.indexOf('function decal('));
const art=g.slice(g.indexOf('function guardianStrike('),g.indexOf('function impactCrown('));
const count=new Function('G','assert',simulation+';let mesh=[];'+meshCode+art+`
for(let id=0;id<12;id++){
 const shape=G.sculpt(id,2),signatures=new Set();
 for(const [label,attack] of guardianMoves[id]){
  for(const age of [0,.18,.31,.45,.54,.61,.9,1.25,2]){
    const a={attack,x:0,y:90,z:0,size:210,weight:1,phase:1.52,lookLag:.18};
    const pose=aim=>G.animate(shape,id,a,.75,age+1,age,aim,0,0,()=>0,false);
    const p=pose(.38);
    assert(p.every(Number.isFinite)&&shape.pose.every(Number.isFinite),label);
    if(age===.54){
      a.lookLag=0;assert(pose(0).every((v,i)=>Math.abs(v-p[i])<.001),label+' jump');
      signatures.add(Array.from(shape.pose,x=>x.toFixed(3)).join(','));
      if(['lift','slam','clap'].includes(attack)){
        const hands=shape.joints.filter(j=>j.name.startsWith('hand')).map(j=>G.local(j,j.p));
        const gap=Math.hypot(...hands[0].map((v,i)=>v-hands[1][i]));
        assert(gap<.13,label+' grip '+gap)
      }
    }
  }
 }
 assert(signatures.size===4,'pose overlap '+id+' '+signatures.size)
}
const u={titan:1,castStretch:2},gl={uniform2f(){},uniform1f(_,v){stretch=v}};let stretch=0;
const models=new Map(),model=(key,fn)=>{if(models.has(key))return models.get(key);mesh=[];fn();assert(mesh.length>0&&mesh.length%27===0&&mesh.every(Number.isFinite),key);models.set(key,{key});return models.get(key)},place=(m,...p)=>assert(p.every(Number.isFinite),m.key+' '+p);
for(let id=0;id<12;id++){
 begin(id,false,2);const m=G.sculpt(id,1);
 for(let move=0;move<4;move++){
 const [label,attack]=guardianMoves[id][move];
 const s={q:loopStage.end+6,lane:0,move,run:130,time:1,speed:110,bearing:0,flight:1.48};
 for(const age of [0,.18,.33,.54,.55,.8,1.12,1.3,1.47]){
 const a={...pursuitSite(s.run+s.speed*age,id,1+age),attack,lookLag:.21};
 const socket=G.animate(m,id,a,0,1+age,age,.33,0,0,()=>0,false);
 guardianStrike(model,id,s,{socket},age,1,false);assert(stretch===0,label);
 guardianStrike(model,id,s,{socket},age,0,true);assert(stretch===0,label);
 }
 }
}

// Sampling at 30, 60 and 120 Hz must agree at identical instants, including after
// changing attack type. Test slopes and planted feet with the production route.
for(let id=0;id<12;id++){
 begin(id,false,2);
 const m=G.sculpt(id,2),route=loopStage.run,frames=[];
 let lastTravel=-1;
 for(let j=0;j<=180;j++){
   const site=pursuitSite(route.length*j/180,id,j/60);
   assert(site.travel>=lastTravel-.001&&Number.isFinite(site.y),'motion reversal '+id);
   assert(site.lift>site.size*.5||roadRoom(site,site.size*.6),'body clearance '+id);
   lastTravel=site.travel
 }
 for(const hz of [30,60,120]){
   for(let i=0;i<=hz*2;i++){
     const time=i/hz,a=pursuitSite(route.length*(.1+.32*time),id,time);
     a.attack=guardianMoves[id][2][1];a.variant=5;
     const p=G.animate(m,id,a,a.face,time,time,.23,0,0,height,false);
     assert(m.pose.every(Number.isFinite)&&p.every(Number.isFinite),'motion '+id);
     if(i%(hz/30)===0){
       const f=i*30/hz;
       if(hz===30)frames.push(m.pose.slice());
       else assert(m.pose.every((x,k)=>Math.abs(x-frames[f][k])<.0001),'frame drift '+id)
     }
   }
 }
}

// Check clearance in chest space even when the whole character turns or banks.
for(let id=0;id<12;id++){
 const m=G.sculpt(id,2),bones=m.joints,chest=bones[1];
 const arms=bones.filter(j=>j.name.startsWith('fore'));
 const tentacles=id===2?bones.filter(j=>j.name.startsWith('tail')):[];
 if(id===2)assert(tentacles.length===32);
 if(id===1||id===6)assert(bones.filter(j=>j.name.startsWith('paw')).length===2);
 for(const attack of [null,...guardianMoves[id].map(move=>move[1])]){
   for(let t=0;t<132;t++){
     const age=attack?t%44/24:99;
     const site={attack,size:200,x:0,y:100,z:0,bank:Math.sin(t*.3),weight:1,variant:Math.floor(t/44),phase:t*.48,lookLag:.28*Math.cos(t*.27)};
     G.animate(m,id,site,.3,t*.105,age,.56*Math.sin(t*.16),attack?0:Math.max(0,Math.sin(t*.21)),Math.sin(t*.13),()=>0,false);
     const relative=(j,p=j.p)=>G.rotate(G.inv(chest.q),G.local(j,p).map((x,i)=>x-chest.v[i]));
     for(const elbow of arms){
       const side=elbow.name.includes('-')?-1:1,shoulder=bones[elbow.parent];
       assert(side*(relative(elbow)[0]-relative(shoulder)[0])>.011,'inward elbow '+id+' '+attack+' '+t)
     }
     for(const link of tentacles){
       if(!link.name.endsWith(':0'))assert(relative(link)[2]<-.235,'Kraken link '+link.name+' '+attack+' '+t);
       if(link.name.endsWith(':3')){
         const f=Number(link.name[4])/3.5-1;
         assert(relative(link,[f*.365,-.308+.28*Math.abs(f),-.143])[2]<-.23,'Kraken tip '+link.name+' '+attack+' '+t)
       }
     }
   }
 }
}
for(let id=0;id<12;id++){
 assert(G.bodies.get(id).full.enhanced,'updated mesh '+id);
 for(const kind of ['foot','call','air','breath','joint','pulse']){
   const pcm=G.guardianPCM(id,kind);
   assert(pcm.every(x=>Number.isFinite(x)&&Math.abs(x)<=1)&&pcm.some(x=>Math.abs(x)>.04),'creature sound '+kind+' '+id)
 }
}

// Verify all selections against the actual imported skeleton, including counterparts
// without arms or legs. Sampled signatures catch buttons that replay the same take.
let motionCount=0;
for(let id=0;id<12;id++){
 const shape=G.sculpt(id,2),seen=new Set();
 for(const [mode,takes] of Object.entries(G.motionNames)){
   for(let move=0;move<(mode==='Throw'?4:1);move++)for(let choice=0;choice<takes.length;choice++){
     let hash=2166136261;
     for(const t of [.16,.31,.44,.54,.66,.93,1.31,1.65,2.07]){
       const {site,age,aim,point,response}=G.previewMotion(id,mode,choice,move,guardianMoves[id],t);
       const socket=G.animate(shape,id,site,.2,t,age,aim,point,response,()=>0,false);
       assert(socket.every(Number.isFinite)&&shape.pose.every(Number.isFinite),'invalid '+id+' '+mode);
       for(let j=0;j<shape.joints.length;j++){
         const b=shape.joints[j];
         assert(Math.abs(Math.hypot(...b.q)-1)<.0001,'rotation '+id+' '+mode);
         for(const v of b.q)hash=Math.imul(hash^Math.round(v*2000),16777619)
       }
     }
     assert(!seen.has(hash),'duplicate take '+[id,mode,move,choice]);seen.add(hash);motionCount++
   }
 }
 assert(seen.size===56,'motion count '+id)
}
assert(motionCount===672,'motion library');
{
const terrain=(x,z)=>.04*x+.027*z;
for(const id of [1,4,5,6,7,10]){
 const m=G.sculpt(id,2),feet=m.joints.filter(j=>j.name.startsWith('foot'));
 const plant=(x,z)=>({x:x*200,z:z*200,face:0});
 let worst=0,anchor=null;
 for(let tick=0;tick<=20;tick++){
   const age=.44+tick*.01,a={size:200,weight:1,phase:2.1+tick*.003,x:(tick-10)*.05,y:93,z:0,attack:guardianMoves[id][0][1],variant:1,plant,contact:(_,x,z)=>plant(x,z)};
   G.animate(m,id,a,.02,1+age,age,0,0,0,terrain,false);
   const positions=feet.map(j=>{const [x,y,z]=G.local(j,j.p);return [a.x+200*(x*Math.cos(.02)+z*Math.sin(.02)),200*(z*Math.cos(.02)-x*Math.sin(.02))]});
   if(!anchor)anchor=positions;
   positions.forEach(([x,z],i)=>worst=Math.max(worst,Math.hypot(x-anchor[i][0],z-anchor[i][1])))
 }
 assert(feet.length===(id===5?6:2)&&worst<.001,'foot plant '+id+' '+worst)
}
for(let id=0;id<12;id++){
 let prev=0;
 for(let i=0;i<=100;i++){
   const t=i/100,u=strikeClock(t,id);
   assert(u>=prev&&u<=1,'reverse motion '+id);
   if(i===54)assert(Math.abs(u-t)<1e-6,'release shift '+id);
   prev=u
 }
}
}
return models.size;
`)(G,assert);
console.log('672 guardian motions and 48 attacks passed with '+count+' mesh variants');

// Sample the decoded voice independently of playback and exercise both
// sides of the hand-to-projectile transition with the actual city mesh.
const speech=g.slice(g.indexOf('function speechEnvelope('),g.indexOf('function silenceVoice('));
const carried=g.slice(g.indexOf('function splitCityMesh('),g.indexOf('function guardianStrike('));
const city=g.slice(g.indexOf('function house('),g.indexOf('function courseBuffer('));
const damage=g.slice(g.indexOf('function ruinState('),g.indexOf('function debrisPoint('));
const roofs=g.slice(g.indexOf('function planRoofClearance('),g.indexOf('function buildPatches('));
new Function('G','assert',simulation+speech+roofs+city+carried+damage+meshCode+`
begin(4,false,2);
const data=new Float32Array(24000);
for(let i=4500;i<12000;i++)data[i]=.3*Math.sin(i*.07);
const ac={currentTime:2},lipTrack={...speechEnvelope({sampleRate:24000,getChannelData:()=>data}),start:2};
let spoken=true,paused=false,enabled=true,dialogue={path};
assert(speechPose()[0]===0);ac.currentTime=2.35;assert(speechPose()[0]>.5);
const shape=G.sculpt(4,2),site={x:0,y:175,z:0,phase:.6,size:350,weight:1,attack:'lift'};
function pose(speech){
 G.animate(shape,4,{...site,speech},0,2,.54,0,0,0,()=>0,false);
 return shape.joints.find(j=>j.name==='jaw').q.slice()
}
const closed=pose([0,0]),open=pose(speechPose());
assert(open.some((x,i)=>Math.abs(x-closed[i])>.04));
paused=true;assert(speechPose()===null);
const lots=cityLots();planRoofClearance(loopStage.run,lots,4);
const history={claimed:new Set(),events:new Map(),broken:new Map()};
let mesh=[],found=0;
const model=(k,fn)=>{mesh=[];fn();assert(mesh.length&&mesh.every(Number.isFinite),k);return k};
function place(k,...coords){assert(coords.every(Number.isFinite),k)}
for(let i=loopStage.end+6;i<N-10;i+=11){
 const run=pursuitMetres(i),a=pursuitSite(run,4,1);
 const s=W.volley={run,speed:82,time:i,move:0,lane:0,count:1,lap:0,flight:1.48,q:i+6,serial:1,bearing:angle(path[i],a)};
 W.time=i+.3;updateDemolition(history,lots,[]);
 const e=history.events.get(i);if(!e?.lifted)continue;
 assert(lots.includes(e.p)&&history.broken.has(e.p));
 for(let age of [.04,.22,.54,.77,1.14,1.46]){
   carriedTower(model,e,s,[a.x,155,a.z],[e.mark.x,e.mark.y,e.mark.z],age,lim((age-.54)/.94,0,1),false)
 }
 found++
}
assert(found>0,'missing tower grab');
{
 const q=path.findIndex((p,q)=>q>10&&openRoad({q}));assert(q>0);
 const k={...loopMark(q,0),v:100,q,slot:1};
 W.scars=[{slot:0,q,lane:0,until:W.time+4}];
 for(const extra of [{slot:0},{immune:1},{shield:1},{air:1}]){
  const safe={...k,...extra};brokenSurface(safe);assert(safe.v===100)
 }
 brokenSurface(k);brokenSurface(k);assert(Math.abs(k.v-94.7)<.001);
}
for(const bonus of [0,1])for(let id=0;id<12;id++){
 begin(id,false,2,0,0,bonus);
 const blocks=cityLots();planRoofClearance(loopStage.run,blocks,id);
 let ok=false;
 for(let i=loopStage.end+6;i<N-10;i+=11){
  const run=pursuitMetres(i),a=pursuitSite(run,id,1);
  const s=W.volley={run,speed:82,start:i,q:i+7,time:i,move:breachMove[id],serial:2,slot:0,lane:0,count:1,lap:0,flight:1.48,bearing:angle(path[i],a)};
  const h={events:new Map(),claimed:new Set(),broken:new Map()};
  W.time=i+.93;updateDemolition(h,blocks,[]);
  const e=h.events.get(i);if(!e?.split&&!e?.lifted)continue;
  if(e.split)for(let f of [.26,.42,.56,.78,.96])throwSection(model,e,s,[0,210,0],[e.mark.x,e.mark.y,e.mark.z],.54+.94*f,f,false);
  ok=true;break
 }
 assert(ok,'no demolition '+id+' '+bonus)
}
`)(G,assert);
