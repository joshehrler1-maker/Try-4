// node scripts/gp-pursuit.cjs
const g=require('node:fs').readFileSync('assets/gp.js','utf8');
const simulate=g.split('const $=')[0];
const effects=g.slice(g.indexOf('const guardianRuins='),g.indexOf('function guardianWreckage('));
new Function('assert','report',simulate+effects+`
let finales=0,shots=0,early=0,buildings=0,art=0,marks=0;
for(let bonus=0;bonus<2;bonus++)for(let id=0;id<12;id++){
 begin(id,false,2,0,0,bonus);
 const city=cityLots(), {end,run}=loopStage;
 const pose=(k,q,lane)=>{const p=loopMark(q,lane);Object.assign(k,{q:Math.floor(q),x:p.x,z:p.z,h:p.h,railT:null,lane,v:MAX,immune:0})};
 for(let m=0;m<run.length;m+=3){
   const p=pursuitSite(m,id,2),q=pursuitSite(m+3,id,2);
   assert(p.lift>=p.size*.5||roadRoom(p,p.size*.6),'road clearance '+[id,m]);
   assert(dist(p,q)<30,'abrupt pursuit movement '+[id,m])
 }
 const k=W.k[0];W.time=1;pose(k,end-2,0);assert(!pursuitFrame(),'early');
 let last=-1,before=0,types=new Set(),total=0,seen=new Set();
 for(let i=end;i<3*N;i++){
   pose(k,i,0);const m=pursuitMetres(i);
   W.time=3+m/MAX;
   const a=pursuitFrame();assert(a&&Number.isFinite(a.x+a.z+a.phase),'lost chase '+[id,i]);
   assert(m>=last,'route reversed');last=m;
   if(i%N===0){
     const previous=pursuitSite(pursuitMetres(i-.0001),id,W.time);
     const next=pursuitSite(m,id,W.time);
     assert(dist(previous,next)<.1,'lap jump '+id);
   }
   guardLoop();const s=W.volley;if(!s||s.result)continue;
   if(seen.has(s.time))continue;seen.add(s.time);
   assert(s.move>=0&&s.move<=3&&s.slot===0,'bad assignment');
   if(s.finale)finales++;types.add(s.move);shots++;total++;
   if(i%N<end){before++;early++}
   const state=ruinState();updateDemolition(state,city,exhibits);
   const e=state.events.get(s.time);
   assert(e,'missing target '+[id,i]);
   if(e.building)buildings++;else art++;
   const p=debrisPoint(e,0,e.hit);
   assert(Math.hypot(p[0]-e.mark.x,p[2]-e.mark.z)<.001,'drifting marker');
   for(let j=0;j<21;j++)for(const dt of [0,.2,.55,.8,1.3,2.5]){
     const piece=debrisPoint(e,j,e.breakAt+dt);
     if(piece)assert(piece.every(Number.isFinite),'bad debris '+id)
   }
   if(s.flank!=null)marks++;
   W.time=s.time+s.flight+.001;pose(k,s.q,s.flank??s.lane);
   updateDemolition(state,city,exhibits);
   assert(state.broken.has(e.p),'undamaged');guardLoop();
   assert(W.volley.result==='Hit','impact '+[id,i,W.volley.result]);
   i=Math.floor(s.q)
 }
 assert(types.size===4&&total>9,'rotation '+[id,total,types.size]);
 // A short starting straight may not have time for a throw before the stunt.
 if(loopStage.first>60)assert(before>0,'no attacks before next loop '+id);
 W.finish=W.time;W.time+=5;const saved=W.volley;guardLoop();assert(saved===W.volley,'post finish');
}
assert(buildings&&art&&marks,'damage variety');
let passes=0;
for(let bonus=0;bonus<2;bonus++)for(let id=0;id<12;id++){
 begin(id,false,2,0,0,bonus);W.time=1;
 const city=cityLots(),state=ruinState(),[a,b]=W.k;
 const pose=(k,q,lane)=>{const p=loopMark(q,lane);Object.assign(k,{q:Math.floor(q),x:p.x,z:p.z,h:p.h,railT:null,lane,v:MAX,immune:0})};
 const end=loopStage.end;
 for(let i=end;i<N*2;i++){
   const current=passes%2?b:a;
   pose(current,i,0); W.time=10+pursuitMetres(i)/MAX;
   guardLoop();const s=W.volley;if(!s||s.result)continue;
   assert(s.slot===current.slot,'stale target');
   updateDemolition(state,city,exhibits);
   W.time=s.time+s.flight+.001;
   if(current===a){pose(b,s.q,0);pose(a,s.q-2,0)}
   else{pose(b,s.q,s.lane);b.shield=1}
   guardLoop();updateDemolition(state,city,exhibits);
   assert(W.volley.result===(current===a?'Miss':'Blocked'),'incorrect resolution '+W.volley.result);
   passes++;if(current===b)break;
   i=Math.floor(s.q)
 }
 assert(state.broken.size===2,'damage missing '+id);
 W.time+=80;assert(ruinState().broken.size===2,'ruin reset');
 begin(id,false,2,0,0,bonus);assert(ruinState().broken.size===0,'persisted between races')
}
assert(passes===48,'overtake and shield checks');

// Try each counter timing with the actual item input. An interrupt consumes one
// item. Two accurate counters stun. A late response is caught and returned.
for(let id=0;id<12;id++){
 begin(id,false,2);
 const lead=W.k[0],q=loopStage.end+4;
 Object.assign(lead,loopMark(q,0),{q,v:MAX,railT:null,immune:0,boost:0});
 const b=bossStep(lead,q);
 for(let j=0;j<3;j++){
   W.time=4+6*j;
   const s=W.volley={time:W.time,slot:0,serial:j,move:1,weak:0,lap:0,count:j+1,
     q:q+15,lane:0,start:q,flight:1.48,run:120,speed:130,bearing:0};
   lead.item=2;W.time+=j===2?.73:.21;
   fire(lead);
   assert(lead.item===-1&&s.reply?.slot===0,'counter not consumed');
   if(j===2)assert(s.reply.caught&&!s.result,'late catch');
   else assert(s.interrupted&&lead.boost>0,'no interrupt');
   if(j===1)assert(b.stun>W.time,'stun missing')
 }
 W.volley=null;W.time=25;lead.item=2;fire(lead);
 assert(W.shots.length===1,'ordinary weapon consumed');
 W.finish=W.time;guardLoop();assert(b.defeat===W.time,'finish response');
}
assert(finales===24,'final strikes '+finales);
report({finales,shots,early,buildings,art,marks,passes})
`)(require('node:assert/strict'),console.log);
