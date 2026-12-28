const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const arena=require('../assets/gp-battle-decks.js');
assert.equal(arena.rails.length,0,'open upper decks');
const column=d=>({x:d.towers[0].x-20*d.scale,z:d.towers[0].z+12*d.scale,w:.85*d.scale,l:.85*d.scale});
const pillar=column(arena),margin=1.8;
for(const [label,dx,dz] of [['pillar',12,0],['reverse',-12,0]]){
 const from={x:pillar.x-(dx>0?6:-6),z:pillar.z},k={...from,x:from.x+dx,z:from.z+dz,battleY:0,h:Math.atan2(dx,dz),v:84,slot:0};
 arena.update(k,1/60,from);
 assert.ok(dx>0?k.x<=pillar.x-pillar.w-margin+1e-5:k.x>=pillar.x+pillar.w+margin-1e-5,label+' must not tunnel');
}
const from={x:arena.bound-2,z:0},k={x:arena.bound+5,z:1,battleY:0,h:Math.PI/2,v:84};arena.update(k,1/60,from);assert.ok(k.x<=arena.bound-margin+1e-6,'whole kart inside stadium');
console.log('PASS swept pillars in both directions and stadium chassis clearance');
const source=fs.readFileSync('assets/gp.js','utf8'),ctx={assert,console,column};vm.createContext(ctx);vm.runInContext(source.slice(0,source.indexOf('const $=id=>document.getElementById')),ctx);
vm.runInContext(`
begin(0,true,1);W.time=0;W.k=W.k.slice(0,2);const r=column(GPBattleDecks);Object.assign(W.k[0],{bot:false,x:r.x-r.w-1.81,z:r.z,battleY:0,v:0,item:-1});Object.assign(W.k[1],{bot:false,x:r.x-r.w-3,z:r.z,battleY:0,v:0,item:-1});step(1/60,[{},{}]);assert.ok(W.k[0].x<=r.x-r.w-1.8+1e-5,'kart push must not embed another kart in pillar');
`,ctx);
console.log('PASS kart-to-kart pushes preserve barrier clearance');

for(const p of arena.pads){
 const kart={x:p.x,z:p.z,battleY:28,v:45,h:Math.atan2(p.dx,p.dz)};
 arena.update(kart,1/60,{x:p.x,z:p.z});
 assert.ok(kart.battleLaunch&&kart.vy>20,'each roof pad launches a kart');
}
const t=arena.towers[0],bot={x:t.x-15*arena.scale,z:t.z-4*arena.scale,battleY:0,deckTower:0,deckRoute:0,slot:0,h:0,v:10};
const goal=arena.goal(bot,null,0),direct={x:t.x-25*arena.scale,z:t.z-20*arena.scale};assert.ok(Math.hypot(goal.x-direct.x,goal.z-direct.z)>1,'bot routes around a column instead of aiming through it');
for(let i=0;i<=100;i++){const x=bot.x+(goal.x-bot.x)*i/100,z=bot.z+(goal.z-bot.z)*i/100;for(const u of [-20,20])for(const v of [-12,12])assert.ok(Math.abs(x-t.x-u*arena.scale)>=.85*arena.scale+1.8||Math.abs(z-t.z-v*arena.scale)>=.85*arena.scale+1.8,'bot detour clears its chassis footprint');}
console.log('PASS grounded bot column detour has a clear chassis-sized approach');
vm.runInContext(`
let rng=741;Math.random=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296);
for(const difficulty of [0,1,2]){
 begin(0,true,difficulty);W.time=0;let frames=0,roof=new Set(),launches=0,stuck=Array(12).fill(0),worst=0;
 while(!W.done&&frames++<5402){step(1/60,[]);for(const k of W.k){stuck[k.slot]=Math.abs(k.v)<1.5?stuck[k.slot]+1:0;worst=Math.max(worst,stuck[k.slot]);assert.ok(Number.isFinite(k.x)&&Number.isFinite(k.z));if(k.battleY>=28)roof.add(k.slot);if(k.liftAt===W.time&&k.air===3&&k.vy>0)launches++;

 if(k.battleY<27)for(const t of GPBattleDecks.towers)for(const u of [-20,20])for(const v of [-12,12])assert.ok(Math.abs(k.x-t.x-u*GPBattleDecks.scale)>=.85*GPBattleDecks.scale+1.8-.001||Math.abs(k.z-t.z-v*GPBattleDecks.scale)>=.85*GPBattleDecks.scale+1.8-.001,'bot embedded in column');
 }}assert.ok(!W.done,'90-second collision sample must not end a five-minute battle');assert.ok(roof.size>=10,'bots still reach rooftops');assert.ok(launches>5,'bots still launch from ramps and pads');console.log('PASS 90-second battle difficulty',difficulty,'rooftops',roof.size,'launch events',launches,'longest low-speed seconds',worst/60);assert.ok(worst<300,'bots must not remain stalled for five seconds');
}
`,ctx,{timeout:60000});

vm.runInContext(`
const pillar=column(GPBattleDecks),left=pillar.x-pillar.w-1.8,front=pillar.z+pillar.l+1.8,b={x:left-.1,z:front-2,h:0,v:20,battleY:0},a={x:left+2,z:front+.1,h:0,v:20,battleY:0};const original={...a},sample=tweenKart(b,a,.5);assert.ok(Math.abs(sample.x-pillar.x)>=pillar.w+1.8-.001||Math.abs(sample.z-pillar.z)>=pillar.l+1.8-.001,'render interpolation must not cut through a barrier corner');assert.deepEqual(a,original,'render collision must not mutate authoritative state');
`,ctx);
console.log('PASS network/render interpolation clears pillar corners without changing authoritative state');
