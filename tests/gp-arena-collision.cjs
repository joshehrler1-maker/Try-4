const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const arena=require('../assets/gp-battle-decks.js');
const rail=arena.rails.find(r=>r.y===28&&r.w<1&&r.l>4),margin=1.8;
for(const [label,dx,dz] of [['rail',12,0],['reverse',-12,0]]){
 const from={x:rail.x-(dx>0?6:-6),z:rail.z},k={...from,x:from.x+dx,z:from.z+dz,battleY:28,h:Math.atan2(dx,dz),v:84,slot:0};
 arena.update(k,1/60,from);
 assert.ok(dx>0?k.x<=rail.x-rail.w-margin+1e-5:k.x>=rail.x+rail.w+margin-1e-5,label+' must not tunnel');
}
const from={x:arena.bound-2,z:0},k={x:arena.bound+5,z:1,battleY:0,h:Math.PI/2,v:84};arena.update(k,1/60,from);assert.ok(k.x<=arena.bound-margin+1e-6,'whole kart inside stadium');
console.log('PASS swept rails in both directions and stadium chassis clearance');
const source=fs.readFileSync('assets/gp.js','utf8'),ctx={assert,console};vm.createContext(ctx);vm.runInContext(source.slice(0,source.indexOf('const $=id=>document.getElementById')),ctx);
vm.runInContext(`
begin(0,true,1);W.time=0;W.k=W.k.slice(0,2);const r=GPBattleDecks.rails.find(r=>r.y===28&&r.w<1&&r.l>4);Object.assign(W.k[0],{bot:false,x:r.x-r.w-1.81,z:r.z,battleY:28,v:0,item:-1});Object.assign(W.k[1],{bot:false,x:r.x-r.w-3,z:r.z,battleY:28,v:0,item:-1});step(1/60,[{},{}]);assert.ok(W.k[0].x<=r.x-r.w-1.8+1e-5,'kart push must not embed another kart in rail');
`,ctx);
console.log('PASS kart-to-kart pushes preserve barrier clearance');

const t=arena.towers[0],bot={x:t.x-15*arena.scale,z:t.z-4*arena.scale,battleY:0,deckTower:0,deckRoute:0,slot:0,h:0,v:10};
const goal=arena.goal(bot,null,0),direct={x:t.x-25*arena.scale,z:t.z-20*arena.scale};assert.ok(Math.hypot(goal.x-direct.x,goal.z-direct.z)>1,'bot routes around a column instead of aiming through it');
for(let i=0;i<=100;i++){const x=bot.x+(goal.x-bot.x)*i/100,z=bot.z+(goal.z-bot.z)*i/100;for(const u of [-20,20])for(const v of [-12,12])assert.ok(Math.abs(x-t.x-u*arena.scale)>=.85*arena.scale+1.8||Math.abs(z-t.z-v*arena.scale)>=.85*arena.scale+1.8,'bot detour clears its chassis footprint');}
console.log('PASS grounded bot column detour has a clear chassis-sized approach');
vm.runInContext(`
let rng=741;Math.random=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296);
for(const difficulty of [0,1,2]){
 begin(0,true,difficulty);W.time=0;let frames=0,roof=new Set(),launches=0,stuck=Array(12).fill(0),worst=0;
 while(!W.done&&frames++<5402){step(1/60,[]);for(const k of W.k){stuck[k.slot]=Math.abs(k.v)<1.5?stuck[k.slot]+1:0;worst=Math.max(worst,stuck[k.slot]);assert.ok(Number.isFinite(k.x)&&Number.isFinite(k.z));if(k.battleY>=28)roof.add(k.slot);if(k.battleLaunch||k.air===3&&k.vy>20)launches++;
 for(const r of GPBattleDecks.rails)if(k.battleY>=r.y-.45&&k.battleY<r.y+1.9)assert.ok(Math.abs(k.x-r.x)>=r.w+1.8-.001||Math.abs(k.z-r.z)>=r.l+1.8-.001,'bot embedded in rail');
 if(k.battleY<27)for(const t of GPBattleDecks.towers)for(const u of [-20,20])for(const v of [-12,12])assert.ok(Math.abs(k.x-t.x-u*1.5)>=.85*1.5+1.8-.001||Math.abs(k.z-t.z-v*1.5)>=.85*1.5+1.8-.001,'bot embedded in column');
 }}assert.ok(!W.done,'90-second collision sample must not end a five-minute battle');assert.ok(roof.size>=10,'bots still reach rooftops');assert.ok(launches>5,'bots still jump between hubs');console.log('PASS 90-second battle difficulty',difficulty,'rooftops',roof.size,'launch frames',launches,'longest low-speed seconds',worst/60);assert.ok(worst<300,'bots must not remain stalled for five seconds');
}
`,ctx,{timeout:60000});

vm.runInContext(`
const rail=GPBattleDecks.rails.find(r=>r.y===28&&r.w<1&&r.l>4),left=rail.x-rail.w-1.8,front=rail.z+rail.l+1.8,b={x:left-.1,z:front-2,h:0,v:20,battleY:28},a={x:left+2,z:front+.1,h:0,v:20,battleY:28};const original={...a},sample=tweenKart(b,a,.5);assert.ok(Math.abs(sample.x-rail.x)>=rail.w+1.8-.001||Math.abs(sample.z-rail.z)>=rail.l+1.8-.001,'render interpolation must not cut through a barrier corner');assert.deepEqual(a,original,'render collision must not mutate authoritative state');
`,ctx);
console.log('PASS network/render interpolation clears rail corners without changing authoritative state');
