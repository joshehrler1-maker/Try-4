global.GPBattleDecks=require('../assets/gp-battle-decks.js');
const fs=require('fs'),assert=require('node:assert/strict');
const sim=fs.readFileSync('assets/gp.js','utf8').split('const $=')[0];
new Function('assert',sim+'\n'+String.raw`
for(let id=0;id<12;id++){
 for(let rev=0;rev<=1;rev++){
 grid=[{d:0,c:0}];begin(id,false,2,0,0,rev?id+3:0);W.time=1;
 const gate=path.filter((p,i)=>feature(i)==='gate').length;
 console.log("STAT",id,rev,gate,shortcuts.length,path.filter(p=>p.lip).map(p=>p.y),shortcuts.filter(c=>path[c.start].glideExit).length,courseTurns.length,loopStage.first,loopStage.end);
 assert(path.every(p=>[p.x,p.z,p.h,p.y??0,p.width].every(Number.isFinite)));
 assert(shortcuts.every(c=>c.start<c.end&&c.pts.every(p=>[p.x,p.z,p.h].every(Number.isFinite))));
 assert.equal(shortcuts.length,5);assert(shortcuts.find(c=>c.hiddenCut)?.lengthRatio<1);assert.equal(shortcuts.filter(c=>c.hiddenCut).length,1);
 for(let lap=0;lap<3;lap++)assert.equal(shortcuts.filter(c=>routeOpen(c,{q:lap*N,laps:lap})).length,lap?4:5);assert(!shortcuts.some(c=>path[c.start].glideExit));W.clearSky=true;assert.equal(raceWeather(),0);W.clearSky=false;
 if(path.transit){W.time=4;const t=trafficAt(path,id,W.time),kart={...W.k[0],...offset(t,t.d),v:100};checkTransit(kart,t);assert(kart.v<100);W.time=1}
 assert.equal(path.filter(p=>p.magnet).length,2);
 const starter=W.k[0]; const failed=[];
 for(let car=0;car<8;car++){
  const kart={...starter,...offset(path[N-1],0),c:car,d:car,bot:true};
  W={...W,k:[kart],time:0,trial:true,done:false,finish:null,fx:[],shots:[]};
  let hit=-1;
  while(!W.done&&kart.end==null&&W.time<175){step(1/60,[]);if(hit<0&&(kart.fall||kart.wallHits||kart.spinUntil)){hit=kart.q;console.log('CHECK CONTACT',id,rev,car,kart.q,kart.cutT,kart.v,kart.x,kart.z,path[kart.q].width)}}
  if(!kart.end||hit>=0)failed.push([car,hit,kart.q,!!kart.end])
 }
 if(failed.length)console.log('CHECK',id,rev,JSON.stringify(failed));
 if(!gate)console.log("CHECK no gate",id,rev);
 const k=W.k[0];W.trial=false;
 for(let j=0;j<3;j++){
   const p=path.find(p=>p.spanT!=null&&Math.abs(p.spanT-.5)<.01);
   Object.assign(k,{q:N*j+path.indexOf(p),...offset(p,bridgeLane(j,id)),v:95,cutT:null,fall:0,air:0,boost:0});
   bridgeChallenge(k,p);assert(k.boost>0)
 }
 for(const i of path.gates){Object.assign(k,featurePos(i));assert(hitsCourseHazard(k,i));breakGate(i,k);assert(!hitsCourseHazard(k,i));W.time+=5;assert(!smashed(i))}
 
 assert(W.k.every(k=>Number.isFinite(k.x+k.z+k.h+k.v)));
 }
}
console.log('PASS 24 courses')
`) (assert)
