// Run from repository root with Playwright Chromium. Tests local physics only.
// The instrumented game is served to an isolated tab. No request leaves the browser.
const assert=require('node:assert/strict');
const fs=require('fs'),{chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
const ctx=await b.newContext({isMobile:true,hasTouch:true,viewport:{width:844,height:390}}),p=await ctx.newPage();
const errors=[];p.on('pageerror',e=>errors.push(e.message));
const src=fs.readFileSync('assets/pawcade-side-scroll-no-badges-v2.js','utf8').replace('  reset();\n})();',`  reset();
window.qa={
 lanes(){
   const decks=platforms.filter(a=>a.firingDeck);
   for(const [i,target] of decks.entries()){
     const stage=stageAt(target.x);
     if(platforms.some(a=>a!==target&&a.x<target.x+target.w&&a.x+a.w>target.x&&Math.abs(a.y-target.y)<64))
       throw Error('overlapping surfaces at '+target.x);
     const previous=decks[i-1];
     const starts=previous&&stageAt(previous.x)===stage?[previous]:
       platforms.filter(a=>a.x<target.x&&a.x+a.w>=target.x-190&&a.y>target.y&&a.kind!=='hazard');
     let landed=false;
     attempt:for(const source of starts)for(const inset of [5,20,60,105])for(const hold of [6,15,30,60]){
       clearInput();reset();phase='playing';chapter=stage;
       const runner=player;
       player.x=Math.max(source.x+12,Math.min(target.x-30,source.x+source.w-inset));
       player.y=source.y-22;player.on=true;
       keys.add('jump');keys.add('right');jump();
       for(let f=0;f<150;f++){
         if(f===hold)keys.delete('jump');
         if(player.x>=target.x+target.w*.4)keys.delete('right');
         step(tick);
         if(player!==runner||player.health!==3)break;
         if(player.on){
           if(player.y===target.y-22&&player.x>target.x&&player.x<target.x+target.w){
             landed=true;break attempt;
           }
           break;
         }
       }
     }
     if(!landed)throw Error('unreached deck '+target.x);
   }
   return decks.length;
 },
 input(){
   clearInput();reset();phase='playing';
   keys.add('action');action();
   const initial=attacks.length;
   for(let n=0;n<35;n++)step(tick);
   const repeated=attacks.length;
   keys.delete('action');
   for(let n=0;n<35;n++)step(tick);
   const stopped=player.power===0;
   if(index===19){
     for(const direction of ['up','down']){
       keys.add(direction);action();
       if(Math.sign(attacks.at(-1).vy)!==(direction==='up'?-1:1))throw Error('incorrect aim');
       keys.delete(direction);
       for(let n=0;n<30;n++)step(tick);
     }
   }
   return [initial,repeated,stopped];
 },
 resume(){
   const saved=readCheckpoint();
   startRun(saved);cancelAnimationFrame(frame);
   return [chapter,player.x===stageStarts[chapter]+100,taken===saved.crystals.length];
 },
 // Wait on a surface and hold Jump for the specified number of 120 Hz ticks.
 run(wait,hold,stop){
 clearInput();reset();phase='playing';
 const runner=player,seen=new Set();
 let landed=0,best=0,last=0,jumpAt=-100;
 keys.add('action');action();
 if(index===19)useTechnique();
 for(let f=0;f<19000;f++){
  const k=player,atBoss=k.x>finish&&boss.health>0;
  if(k.x>best+10){best=k.x;last=f}
  if(f-last>1600)break;
  seen.add(chapter);
  if(k.on)landed++;else landed=0;
  if(atBoss&&k.x>finish+stop)keys.delete('right');else keys.add('right');
  if(f-jumpAt>=(hold[chapter]??75))keys.delete('jump');
  if(landed>(wait[chapter]??0)){
    keys.add('jump');jump();jumpAt=f;
  }
  if(index===24 && f%48===0)useTechnique();
  if(index===16 && !k.on && hazards.some(h=>h.parry&&close(k,h,50,50)))useTechnique();
  step(tick);
  if(player.y<42)throw Error('offscreen');
  if(phase==='won'||runner!==player)return {ok:phase==='won'&&runner===player,x:Math.round(runner.x),chapter,hp:runner.health,f,seen:seen.size,taken,boss:boss.health};
 }
 return {ok:false,x:Math.round(runner.x),chapter,boss:boss.health,stuck:true};
}
};
})();`);
await p.route('**/*',r=>{let u=new URL(r.request().url()).pathname.slice(1);
if(u.endsWith('no-badges-v2.js'))return r.fulfill({body:src,contentType:'application/javascript'});
if(u==='pawcade-side-scroll.html'||u==='assets/platform-worlds.js')return r.fulfill({path:u});
return r.abort()});


for(const [i,wait,hold,stop] of [
 [16,[],[],90],
 [19,[],[23,75,75,23,23,75],150],
 [24,[0,0,0,52,4,48],[15,75,75,75,23,8],150]
]){
 await p.goto('http://localhost/pawcade-side-scroll.html?game='+i);
 assert.equal(await p.evaluate(()=>qa.lanes()),i===16?0:i===19?7:10);
 assert.deepEqual(await p.evaluate(()=>qa.input()),[1,2,true]);
 const r=await p.evaluate(args=>qa.run(...args),[wait,hold,stop]);
 console.log(i,r);
 assert.ok(r.ok&&r.hp>0&&r.seen===6&&r.chapter===5&&r.boss===0);
 assert.deepEqual(await p.evaluate(()=>qa.resume()),[5,true,true]);
}
assert.deepEqual(errors,[]);
console.log('PASS 17 landing probes, held fire, aim, three no-respawn victories and final checkpoint resumes');
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
