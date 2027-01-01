const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||require('node:path').join(__dirname,'../assets/gp.js'),'utf8');
function extract(name){const start=source.indexOf('function '+name+'(');assert.ok(start>=0);let brace=source.indexOf('{',start),depth=1,end=brace+1;while(depth){const c=source[end++];if(c==='{')depth++;if(c==='}')depth--;}return source.slice(start,end);}
const start=source.indexOf('const entering=!active,changed=entering||staged||');
const end=source.indexOf('lastSnap=received',start)+'lastSnap=received'.length;
assert.ok(start>=0&&end>start);
const receive='{'+source.slice(start,end)+'}';
let clock=0,layouts=0;
const ctx={GPBattleDecks:require('../assets/gp-battle-decks.js'),Math,lim:(v,a,b)=>Math.max(a,Math.min(b,v)),dist:(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),wrap:a=>Math.atan2(Math.sin(a),Math.cos(a)),cos:Math.cos,sin:Math.sin,performance:{now:()=>clock},active:true,staged:false,toggleGear:()=>{},itemInbox:new Map(),MAX:152,old:null,netBlendMs:50,lastSnap:0,playing:-1,mode:2,raceFormat:0,me:1,loadGiant:()=>{},configure:()=>{},circuit:()=>layouts++,show:()=>{},resetTiming:()=>{},raceAudio:()=>{},score:()=>{},watchLap:()=>{},$:()=>({}),segment:k=>({a:{x:0,z:0,h:0},b:{x:0,z:10,h:0},t:k.railT}),stunt:()=>true,bankOf:()=>0};
vm.createContext(ctx);vm.runInContext(extract('tweenPosture')+'\n'+extract('tweenShots')+'\n'+extract('tweenKart')+'\n'+extract('guestView'),ctx);
function frame(x,time=.1,id=0){return {id,bowl:false,time,k:Array.from({length:12},(_,slot)=>({slot,x,z:slot,h:0,q:0,v:20,railT:null,lane:0}))};}
ctx.W=frame(0,0);ctx.m=frame(5,.05);clock=50;vm.runInContext(receive,ctx);
clock=75;const midway=ctx.guestView(clock).k[1].x;assert.equal(midway,2.5);
ctx.m=frame(10,.1);vm.runInContext(receive,ctx);
assert.equal(ctx.guestView(clock).k[1].x,midway,'new packet must not jump to previous authoritative position');
assert.equal(ctx.W.k[1].x,10,'authoritative world must remain intact');
assert.equal(ctx.guestView(clock+50).k[1].x,10,'blend must converge');
// Packet bursts and delayed arrivals keep ordinary movement continuous.
for(const gap of [16,48,70,32,100,48]){clock+=gap;const before=ctx.guestView(clock).k[1].x;ctx.m=frame(ctx.W.k[1].x+1,ctx.W.time+.048);vm.runInContext(receive,ctx);assert.equal(ctx.guestView(clock).k[1].x,before);}
for(const gap of [.5,0]){
 const prior=ctx.netBlendMs;
 ctx.m=frame(13,ctx.W.time+gap);vm.runInContext(receive,ctx);
 assert.equal(ctx.netBlendMs,.62*prior+.38*(gap?120:32));
 assert.ok(ctx.netBlendMs>=32&&ctx.netBlendMs<=120)
}
ctx.m=frame(1000,0,1);vm.runInContext(receive,ctx);assert.equal(ctx.old,null);assert.equal(ctx.netBlendMs,54);assert.equal(layouts,1);assert.equal(ctx.guestView(clock).k[1].x,1000);
const a={x:100,z:0,h:0,q:0,railT:null},b={...a,x:0};assert.equal(ctx.tweenKart(b,a,.5),a,'respawn must snap rather than sweep across track');
const railA={x:0,z:1,h:0,q:0,railT:.1,lane:0},railB={...railA,z:0,railT:0};assert.equal(ctx.tweenKart(railB,railA,.5).railT,.05);
assert.ok(source.includes('finally{W=next}'),'drawing must restore authoritative state');
console.log('PASS guest continuity, burst/jitter timing, span bounds, course reset, respawn and rail interpolation');

const wireCtx={};vm.createContext(wireCtx);vm.runInContext(extract('gpRound')+'\n'+extract('wireState'),wireCtx);const state=wireCtx.wireState({time:1.23456,k:[{x:2.34567,bot:false}],fx:[[1,1.23456,'use',6,0,0]]});assert.equal(state.time,1.235);assert.equal(state.k[0].x,2.346);assert.equal(state.k[0].bot,false);assert.equal(state.fx[0][2],'use');
assert.ok(source.includes('if(active)send(c,wireState(W))'),'reclaimed seat receives a fresh authoritative state immediately');assert.ok(/if\(reclaiming\)\{[\s\S]*?return\s*\}\s*if\(document.hidden\|\|!up\)return;[\s\S]*?now-lastSnap>3000/.test(source),'snapshot timeout must not compete with active reclaim retries');
console.log('PASS immediate reclaim snapshots, compatible wire serialization and reconnect watchdog exclusion');

assert.ok(source.includes('},connected?15000:8000)'),'active reclaim must allow the full host handshake deadline');
