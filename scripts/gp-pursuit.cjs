// node scripts/gp-pursuit.cjs
const g=require('node:fs').readFileSync('assets/gp.js','utf8');
const simulate=g.split('const $=')[0];
const effects=g.slice(g.indexOf('const guardianRuins='),g.indexOf('function guardianWreckage('));
new Function('assert','report',simulate+effects+`
let shots=0,early=0,buildings=0,art=0,marks=0;
for(let bonus=0;bonus<2;bonus++)for(let id=0;id<12;id++){
 begin(id,false,2,0,0,bonus);
 const city=cityLots(), {end,run}=loopStage;
 const pose=(k,q,lane)=>{const p=loopMark(q,lane);Object.assign(k,{q:Math.floor(q),x:p.x,z:p.z,h:p.h,railT:null,lane,v:MAX,immune:0})};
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
   types.add(s.move);shots++;total++;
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
report({shots,early,buildings,art,marks})
`)(require('node:assert/strict'),console.log);
