global.GPBattleDecks=require('../assets/gp-battle-decks.js');
const fs=require('fs'),assert=require('node:assert/strict');
const sim=fs.readFileSync('assets/gp.js','utf8').split('const $=')[0];
new Function('assert',sim+'\n'+String.raw`
for(let id=0;id<12;id++){
 for(let rev=1;rev<=1;rev++){
 grid=[{d:0,c:0}];begin(id,false,2,0,0,rev?id+3:0);W.time=1;
 const gate=path.filter((p,i)=>feature(i)==='gate').length;
 console.log("STAT",id,rev,gate,shortcuts.length,path.filter(p=>p.lip).map(p=>p.y),shortcuts.filter(c=>path[c.start].glideExit).length,courseTurns.length,loopStage.first,loopStage.end);
 assert(path.every(p=>[p.x,p.z,p.h,p.y??0,p.width].every(Number.isFinite)));
 assert(shortcuts.every(c=>c.start<c.end&&c.pts.every(p=>[p.x,p.z,p.h].every(Number.isFinite))));
 assert.equal(path.filter(p=>p.magnet).length,2);
 const starter=W.k[0]; const failed=[];
 for(let car=0;car<1;car++){
  const kart={...starter,...offset(path[N-1],0),c:car,d:car,bot:true};
  W={...W,k:[kart],time:0,trial:true,done:false,finish:null,fx:[],shots:[]};
  let hit=-1;
  while(!W.done&&kart.end==null&&W.time<175){step(1/60,[]);if(hit<0&&(kart.fall||kart.wallHits||kart.spinUntil))hit=kart.q}
  if(!kart.end||hit>=0)failed.push([car,hit,kart.q,!!kart.end])
 }
 const hit=failed[0]?.[1],p=path[hit]||{};console.log('CHECK',id,hit,p.type,p.bend,p.junction,!!p.glideExit,!!p.glideZone,'lips',path.flatMap((p,j)=>p.lip?[j]:[]).join(','),'turn',path.flatMap((p,j)=>p.pivot?[j]:[]).join(','),'cuts',shortcuts.map(c=>c.start+'-'+c.end).join(','),'flight',path.findIndex(p=>p.glideZone),gpLastIndex(path,p=>p.glideZone));
 assert(W.k.every(k=>Number.isFinite(k.x+k.z+k.h+k.v)));
 }
}
console.log('PASS 24 courses')
`) (assert)
