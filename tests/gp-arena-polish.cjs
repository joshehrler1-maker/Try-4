const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),source=fs.readFileSync('assets/gp.js','utf8');
function extract(name){const start=source.indexOf('function '+name+'(');assert.ok(start>=0,name);let brace=source.indexOf('{',start),depth=1,end=brace+1;while(depth){const c=source[end++];if(c==='{')depth++;if(c==='}')depth--;}return source.slice(start,end);}
const ctx={assert,console};vm.createContext(ctx);vm.runInContext(source.slice(0,source.indexOf('const $=id=>document.getElementById')),ctx);
vm.runInContext(`
const cameraTarget={x:-72,y:1.35,z:-72},eye={x:-72,y:34,z:-85},clear=arenaCamera(cameraTarget,eye);assert.ok(clear.fraction<1);assert.equal(GPBattleDecks.raycast(cameraTarget,clear),null,'camera remains on hero side of deck');assert.equal(arenaCamera({x:-72,y:29.35,z:-72},{x:-72,y:35,z:-83}).fraction,1);
const columnTarget={x:-105.5,y:1.35,z:-54},columnEye={x:-98.2,y:3,z:-54},columnClear=arenaCamera(columnTarget,columnEye);assert.ok(columnClear.fraction<1,'camera avoids support columns');assert.ok(Math.hypot(columnClear.x-columnTarget.x,columnClear.y-columnTarget.y,columnClear.z-columnTarget.z)>5,'camera must not enter the kart');assert.equal(arenaCameraHit(columnTarget,columnClear),null);
const quiet=arenaRampMarks(0,true);assert.equal(quiet.length,24);assert.deepEqual(quiet,arenaRampMarks(100,true));assert.notDeepEqual(arenaRampMarks(1,false),arenaRampMarks(2,false));assert.ok(quiet.every(f=>f.points.every(p=>[p.x,p.y,p.z].every(Number.isFinite))));
assert.equal(arenaLanding({slot:0},2,[[1,1,'land',12,0,0]]),0);assert.ok(arenaLanding({slot:0},1.15,[[1,1,'land',12,0,0]])>0);assert.equal(arenaPulse(3,[[1,1,'hit',2,0,1]]),0);assert.ok(arenaPulse(1.1,[[1,1,'hit',2,0,1]])>.5);
const verts=[];for(let i=0;i<30;i++)for(let j=0;j<3;j++)verts.push(i*10+j,0,j*4,0,1,0,.2,.4,-7);const chunks=arenaChunks(verts);assert.equal(chunks.vertices.length,verts.length);assert.ok(chunks.ranges.length>1);assert.equal(chunks.ranges[0].start,0);assert.equal(chunks.ranges.at(-1).end,verts.length/9);const triangles=v=>Array.from({length:v.length/27},(_,i)=>v.slice(i*27,i*27+27).join(',')).sort();assert.deepEqual(triangles(chunks.vertices),triangles(verts),'culling retains every triangle and attribute');
begin(0,true,1);W.time=2;W.k=W.k.slice(0,3);for(const [i,k] of W.k.entries())Object.assign(k,{x:i*3,z:0,battleY:0,immune:0,shield:0});W.k[0].item=6;fire(W.k[0]);assert.equal(W.k[0].score,2);assert.deepEqual(arenaStats(W.k[0]),{hits:2,blocks:0,attacks:1,accuracy:100});W.k[1].shield=7;W.k[1].immune=0;W.k[0].item=2;fire(W.k[0]);hit(W.k[1],0,2,W.k[0].lastCast);assert.equal(arenaStats(W.k[1]).blocks,1);assert.equal(arenaStats(W.k[0]).accuracy,50);W.k[0].item=0;fire(W.k[0]);assert.equal(arenaStats(W.k[0]).attacks,2,'boosts do not distort accuracy');
W.k[0].nextItemAt=0;W.k[0].item=2;W.k[0].h=Math.PI/2;Object.assign(W.k[1],{x:20,z:0,battleY:0});assert.equal(arenaBotUse(W.k[0],W.k[1]),true);W.k[0].h=-Math.PI/2;assert.equal(arenaBotUse(W.k[0],W.k[1]),false);W.k[0].item=6;assert.equal(arenaBotUse(W.k[0],W.k[1]),false);
Object.assign(W.k[0],{x:-118,z:-54,battleY:0,item:2,h:Math.PI/2,nextItemAt:0});Object.assign(W.k[1],{x:-84,z:-54,battleY:0});assert.equal(arenaBotUse(W.k[0],W.k[1]),false,'bots must not fire through a thin support between samples');

for(const item of [6,9]){
 begin(0,true,1);W.time=2;W.k=W.k.slice(0,2);
 Object.assign(W.k[0],{x:-106,z:-54,battleY:0,item,nextItemAt:0});
 Object.assign(W.k[1],{x:-98,z:-54,battleY:0,immune:0,shield:0});
 assert.equal(arenaBotUse(W.k[0],W.k[1]),false,'burst bot must respect support cover');
 fire(W.k[0]);assert.equal(W.k[0].score,0,'burst must not damage through support');
 assert.equal(W.k[1].immune,0,'cover must not consume immunity');
 W.k[0].item=item;W.k[0].nextItemAt=0;W.k[0].x=-112;W.k[1].x=-106;
 assert.equal(arenaBotUse(W.k[0],W.k[1]),true,'nearby clear burst remains usable');
 fire(W.k[0]);assert.equal(W.k[0].score,1,'clear burst still hits');
}

`,ctx);
const voiceCtx={W:{time:1,k:[{slot:0,d:0,x:0,z:0},{slot:1,d:1,x:1,z:0}]},me:0,dist:()=>1};vm.createContext(voiceCtx);vm.runInContext(extract('voiceCue')+'\n'+extract('react'),voiceCtx);assert.equal(voiceCtx.voiceCue([[1,1,'bump',13,0,0]],0,voiceCtx.W.k[0]),null);voiceCtx.react({},'bump');assert.equal(voiceCtx.voiceCue([[2,1,'hit',2,1,0]],0,voiceCtx.W.k[0])[1],'strike','item-hit cheers retained');
console.log('PASS camera obstruction, ramp cues, landing/crowd reactions, lossless culling, attack/block statistics, bot aim decisions and silent wall voices');

vm.runInContext(`
const ramps=GPBattleDecks.patches.filter(p=>p.ramp);
for(const time of [-1,0,.4,2.7]){
 const cues=arenaRampMarks(time,false);
 cues.forEach((cue,i)=>{
  const p=ramps[Math.floor(i/3)];
  for(const v of cue.points){
   const u=(v.x-p.t.x-p.x0)/(p.x1-p.x0);
   assert.ok(Math.abs(v.y-p.y-14*(p.level===1?u:1-u)-.12)<1e-6,'ramp marking hugs incline');
  }
 });
}
for(const [i,p] of ramps.entries()){
 const x=t=>arenaRampMarks(t,false)[i*3].points[1].x;
 assert.ok((x(.2)-x(.1))*(p.level===1?1:-1)>0,'marking travels uphill');
}
`,ctx);
console.log('PASS uphill ramp markings and covered bursts');

vm.runInContext(`
begin(0,true,1);
assert.deepEqual([239,240,270,290,299.7,300].map(championshipPhase),['','FINAL MINUTE','GOLD RUSH','10','1','FINISH']);
const testKart=W.k[0];
Object.assign(testKart,{x:-52,z:-72,h:Math.PI/2,battleY:28});
W.time=34;
const before=JSON.stringify(W),fullShow=championshipLights(testKart,false,false),smallShow=championshipLights(testKart,false,true);
assert.ok(fullShow.length>smallShow.length);
assert.ok(fullShow.some(f=>f.points.some(p=>p.y>37)),'aerial gates');
for(const f of fullShow)assert.ok(f.points.length===4&&f.points.every(p=>[p.x,p.y,p.z].every(Number.isFinite)));
assert.equal(JSON.stringify(W),before,'presentation does not mutate simulation');
const frozen=championshipLights(testKart,true,false);
W.time=44;assert.deepEqual(championshipLights(testKart,true,false),frozen);
`,ctx);
console.log('PASS championship clock, gates, geometry, reduced motion and state isolation');

vm.runInContext(`
{
 let prev=null;
 for(const dt of [1/60,1/30,.08]){
  for(let i=0;i<=20;i++){
   const target={x:0,y:1.35,z:-20+4*Math.min(i,20-i)};
   const eye={x:0,y:3,z:target.z-7};
   prev=followArenaEye(target,eye,prev,dt);
   assert.equal(prev.eye.z,eye.z,'boom length remains constant in forward and reverse');
   assert.equal(prev.eye.y,eye.y);
  }
 }
 prev=followArenaEye(columnTarget,columnEye,null,1/60);
 assert.ok(prev.eye.fraction<1);
 assert.equal(arenaCameraHit(columnTarget,prev.eye),null);
 const target={...columnTarget,z:-46},eye={...columnEye,z:-46};
 for(let i=0;i<90;i++){
  const next=followArenaEye(target,eye,prev,1/60);
  assert.equal(arenaCameraHit(target,next.eye),null);
  assert.ok(Math.abs(Math.hypot(next.eye.x-target.x,next.eye.z-target.z)-7.3)<1e-6);
  if(i===0)assert.ok(Math.abs(next.turn)+next.lift>0,'smooth recovery');
  prev=next;
 }
 assert.equal(prev.turn,0);
 assert.equal(prev.lift,0);
}
`,ctx);
console.log('PASS follow camera translation, reversing and pillar recovery');

vm.runInContext(`
{
 begin(0,true,1);W.time=120;
 const k=W.k[0];
 Object.assign(k,{x:0,z:0,v:0,h:0,battleY:0});
 const incoming={x:-1,z:24,y:.8,h:Math.PI,owner:1,i:3,life:1};
 W.shots=[incoming];
 assert.equal(stadiumThreat(k,W).side,-1);
 for(const change of [{owner:0},{h:0},{y:14.8},{life:.1},{i:4},{x:15}]){
   W.shots=[{...incoming,...change}];assert.equal(stadiumThreat(k,W),null);
 }
 W.k=W.k.slice(0,2);
 Object.assign(k,{x:-72,z:-72,battleY:28,deckTower:0,deckRoute:6});
 Object.assign(W.k[1],{x:-72,z:72,battleY:28});
 assert.ok(chaseGoal(k).z>k.z,'north/south pursuit');
 for(let id=0;id<10;id++){
   W.fx=[[1,W.time-.2,'use',id,0,0],[2,W.time-.23,'block',id,0,1]];
   const before=JSON.stringify(W);
   const fx=championshipLights(k,false,false);
   assert.equal(JSON.stringify(W),before);
   assert.ok(fx.every(f=>f.points.every(p=>[p.x,p.y,p.z].every(Number.isFinite))));
 }
}
`,ctx);
console.log('PASS directional warnings, cross-roof pursuit and ten item responses');
