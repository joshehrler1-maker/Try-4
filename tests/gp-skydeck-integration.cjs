const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const arena=require(process.argv[2]||require('node:path').join(__dirname,'../assets/gp-battle-decks.js'));
const source=fs.readFileSync(process.argv[3]||require('node:path').join(__dirname,'../assets/gp.js'),'utf8');
const end=source.indexOf('const $=id=>document.getElementById');assert.ok(end>0);
for(const GPBattleDecks of [undefined,{version:1},{version:10},{version:11}]){
 const cached={GPBattleDecks,assert};vm.createContext(cached);vm.runInContext(source.slice(0,end)+"\nassert.equal(GPBattleDecks.version,12);begin(0,true,1);W.time=0;step(1/60,[]);assert.ok(W.k.every(k=>Number.isFinite(k.battleY)));",cached);
}
console.log('PASS standalone runtime and stale-module cache recovery');
const context={GPBattleDecks:arena,console,assert};vm.createContext(context);vm.runInContext(source.slice(0,end),context);
vm.runInContext(`
begin(0,true,1);W.time=0;
assert.ok(cityLots().every(o=>Math.max(Math.abs(o.x),Math.abs(o.z))>140*GPStadium.scale+32),'exterior buildings must clear the expanded canopy');
let maxima=Array(12).fill(0),launches=0;
for(let n=0;n<18001;n++){
 step(1/60,[]);
 W.k.forEach((k,i)=>{maxima[i]=Math.max(maxima[i],k.battleY);if(k.air===3&&k.vy>20)launches++;assert.ok([k.x,k.z,k.battleY,k.h,k.v].every(Number.isFinite));assert.ok(Math.max(Math.abs(k.x),Math.abs(k.z))<=GPBattleDecks.bound+1.5);});
}
assert.ok(W.done);assert.ok(maxima.filter(y=>y>=28).length>=10);assert.ok(launches>5);
console.log('PASS five-minute twelve-bot battle',JSON.stringify({rooftops:maxima.filter(y=>y>=28).length,launchFrames:launches}));
// Exercise the real step(), acceleration, collision and pose paths on all chassis.
let jumps=0;
for(let c=0;c<8;c++)for(const pad of GPBattleDecks.pads){
 begin(0,true,1);W.time=0;W.k=W.k.slice(0,1);let k=W.k[0];Object.assign(k,{bot:false,x:pad.x,z:pad.z,battleY:28,c,h:Math.atan2(pad.dx,pad.dz),v:35,item:-1});
 const input=[{s:0,g:1,d:false,b:false,u:false}];step(1/60,input);assert.equal(k.air,3);
 let n=0;while(k.air&&n++<180)step(1/60,input);assert.ok(n<180);assert.equal(k.battleY,28);assert.notEqual(GPBattleDecks.surface(k.x,k.z,29).tower,pad.tower);jumps++;
}
console.log('PASS',jumps,'real-physics rooftop transfers across all eight chassis');
for(const level of [0,14,28]){
 begin(0,true,1);W.time=0;W.k=W.k.slice(0,1);let k=W.k[0];Object.assign(k,{bot:false,x:-72,z:-72,battleY:level,item:-1,v:0});step(1/60,[{}]);
 const claimed=W.cool.map((t,i)=>t>0?i:-1).filter(i=>i>=0);assert.equal(claimed.length,1);assert.equal(boxes[claimed[0]].y,level);
}
begin(0,true,1);W.time=0;W.k=W.k.slice(0,2);Object.assign(W.k[0],{x:0,z:0,battleY:0,item:6});Object.assign(W.k[1],{x:0,z:0,battleY:28});fire(W.k[0]);assert.equal(W.k[1].stun,0);assert.equal(W.k[0].score,0);
W.k[0].item=6;W.k[1].battleY=0;fire(W.k[0]);assert.ok(W.k[1].stun>0);assert.equal(W.k[0].score,1);
console.log('PASS height-separated pickups and area attacks');
begin(0,true,1);W.time=0;W.k=W.k.slice(0,2);
Object.assign(W.k[0],{bot:false,x:-72,z:-72,battleY:0,v:0,item:-1});Object.assign(W.k[1],{bot:false,x:-72,z:-72,battleY:28,v:0,item:-1});
W.shots=[{x:-73,z:-72,y:.8,h:Math.PI/2,i:2,owner:0,life:1}];step(1/60,[{},{}]);assert.equal(W.k[1].stun,0);assert.equal(W.k[0].score,0);
W.k[1].battleY=0;W.shots=[{x:-73,z:-72,y:.8,h:Math.PI/2,i:2,owner:0,life:1}];step(1/60,[{},{}]);assert.ok(W.k[1].stun>0);assert.equal(W.k[0].score,1);
console.log('PASS projectiles hit their own floor and miss separate decks');
for(const tower of GPBattleDecks.towers)for(const level of [1,2]){
 begin(0,true,1);W.time=0;W.k=W.k.slice(0,1);let k=W.k[0];Object.assign(k,{bot:false,x:tower.x+(level===1?-24:24)*GPBattleDecks.scale,z:tower.z+(level===1?-20:24)*GPBattleDecks.scale,battleY:(level-1)*14,h:(level===1?1:-1)*Math.PI/2,v:10,item:-1});
 for(let n=0;n<360&&Math.abs(k.x-tower.x)<24.1*GPBattleDecks.scale;n++)step(1/60,[{g:1,s:0}]);assert.ok(k.battleY>=level*14-.5);
}
console.log('PASS real-physics ground-to-lower and lower-to-roof ramp ascents at all four hubs');
for(let id=0;id<12;id++){begin(id,false,1);W.time=0;for(let n=0;n<120;n++)step(1/60,[]);assert.ok(W.k.every(k=>[k.x,k.z,k.h,k.v].every(Number.isFinite)));}
console.log('PASS twelve race circuits initialize and simulate without nonfinite poses');
`,context,{timeout:20000});

vm.runInContext(`
{
 begin(0,true,1);
 assert.equal(boxes.length,73);
 assert.ok(W.k.every(k=>k.item===-1));
 const distances=[];
 for(const a of W.k){
   const separation=W.k.filter(b=>a!==b).map(b=>dist(a,b));
   distances.push(Math.min(...separation));
   assert.equal(separation.filter(d=>Math.abs(d-87)<1e-6).length,2);
   assert.ok(Math.max(Math.abs(a.x),Math.abs(a.z))+7.3<=GPBattleDecks.bound);
   assert.ok(Math.abs(wrap(a.h-angle(a,{x:0,z:0})))<1e-6);
   assert.ok(Math.abs(Math.min(...boxes.filter(b=>b.y===0).map(b=>dist(a,b)))-12)<1e-6);
 }
 assert.ok(distances.every(d=>Math.abs(d-87)<1e-6));
 const drive=W.k.map(()=>({g:1,s:0,u:false}));
 for(const k of W.k)k.bot=false;
 step(8,drive);
 assert.ok(W.k.every(k=>k.item===-1),'empty through countdown');
 for(let frame=0;frame<180&&W.k.some(k=>k.item<0);frame++)step(1/60,drive);
 assert.ok(W.k.every(k=>k.item>=0&&k.item<10),'each row can drive straight to a pickup');
 assert.equal(W.cool.filter(v=>v>0).length,12);
 begin(0,true,1);W.time=1;W.k.length=1;
 const k=W.k[0];k.bot=false;
 for(const [i,b] of boxes.entries()){
  assert.ok(Math.abs(GPBattleDecks.surface(b.x,b.z,b.y+.01).y-b.y)<1e-6);
  Object.assign(k,{x:b.x,z:b.z,battleY:b.y,v:0,item:-1,air:0});
  step(1/60,[{}]);
  assert.ok(W.cool[i]>W.time&&k.item===-1&&k.rollUntil===W.time+1,'collectible '+i);
  delete k.rollUntil;
  k.item=-1;awardBox(k,i);assert.equal(k.item,-1,'respawn delay');
 }
 Object.assign(k,{x:0,z:0,v:0,battleY:0,item:-1});W.time+=2;
 awardBox(k,0);const due=k.rollUntil,other=W.cool[1];
 awardBox(k,1);assert.equal(W.cool[1],other);assert.equal(k.rollUntil,due);
 for(let n=1;n<=59;n++){
  step(1/60,[{u:true}]);assert.equal(k.item,-1);assert.equal(k.rollUntil,due);
 }
 assert.equal(wireState(W).k[0].item,-1);
 step(1/60,[{u:true}]);assert.ok(k.item>=0&&k.item<10);assert.equal(k.rollUntil,undefined);
 assert.ok(!W.fx.some(e=>e[2]==='use'));
 const random=Math.random;
 try{
  for(let i=0;i<10;i++){
    Math.random=()=> (i+.5)/10;
    W.time+=2;k.item=-1;awardBox(k,0);assert.equal(k.item,-1);step(1,[{}]);assert.equal(k.item,i);
    awardBox(k,1);assert.equal(k.item,i,'held item cannot be overwritten');
  }
 }finally{Math.random=random;}
 begin(0,true,1);assert.ok(W.k.every(k=>k.item===-1)&&W.cool.every(t=>!t));
}
`,context);
console.log('PASS 12 empty starts, lane pickups, all 73 locations, cooldowns, ten draws and restart');
