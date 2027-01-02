// Run from repository root with Playwright Chromium. Tests local physics only.
// The instrumented game is served to an isolated tab. No request leaves the browser.
const assert=require('node:assert/strict');
const fs=require('fs'),{chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
const ctx=await b.newContext({isMobile:true,hasTouch:true,viewport:{width:844,height:390}}),p=await ctx.newPage();
const errors=[];p.on('pageerror',e=>errors.push(e.message));
const src=fs.readFileSync('assets/pawcade-side-scroll-no-badges-v2.js','utf8')
 .replace('function drawBalcony({x,y,w}){','function drawBalcony({x,y,w}){window.painted?.add(x);')
 .replace('    if(index===4 && rolling){','    window.transforms=[ctx.getTransform().e,ctx.getTransform().f];if(index===4 && rolling){')
 .replace('    drawAtmosphere(true);','    window.transforms.push(ctx.getTransform().e,ctx.getTransform().f);drawAtmosphere(true);')
 .replace('  reset();\n})();',`  reset();
window.qa={
 cameraCheck(){
   clearInput();reset();phase='playing';
   camera=560;player.x=780;
   for(const y of [304,125,60,0,-156,304]){
     player.y=y;
     draw();
     const [worldX,worldY,uiX,uiY]=window.transforms;
     if(worldX!==-560||Math.abs(worldY-cameraRise(y))>.001||uiX!==0||uiY!==0)throw Error('camera '+index+' '+window.transforms);
     if(highJumpCamera&&y+worldY<71.99)throw Error('camera height');
   }
 },
 lanes(){
   const decks=platforms.filter(a=>a.balcony);
   for(const [i,target] of decks.entries()){
     const stage=stageAt(target.x);
     clearInput();reset();phase='playing';chapter=stage;
     camera=target.x-200;player.x=target.x;player.y=target.y-22;
     window.painted=new Set();draw();
     if(!window.painted.has(target.x))throw Error('missing fascia '+index+' '+target.x);
     if(platforms.some(a=>a!==target&&a.x<target.x+target.w&&a.x+a.w>target.x&&Math.abs(a.y-target.y)<64))
       throw Error('overlapping surfaces at '+target.x);
     const previous=decks[i-1];
     const starts=previous&&stageAt(previous.x)===stage?[previous]:
       platforms.filter(a=>a.x<target.x&&a.x+a.w>=target.x-190&&a.y>target.y&&a.kind!=='hazard');
     let landed=false;
     attempt:for(const source of starts)for(const inset of [5,20,60,105])for(const hold of [6,15,30,60,90,120,160]){
       clearInput();reset();phase='playing';chapter=stage;
       const runner=player;
       player.x=Math.max(source.x+12,Math.min(target.x-30,source.x+source.w-inset));
       player.y=source.y-22;player.on=true;
       keys.add('jump');keys.add('right');jump();
       for(let f=0;f<150;f++){
         if(index===6&&f<hold)keys.add('action');
         if(f===hold){keys.delete('jump');keys.delete('action');}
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
 run(wait,hold){
 clearInput();reset();phase='playing';
 const runner=player,seen=new Set();
 let landed=0,best=0,last=0,jumpAt=-100;
 let minY=999;
 for(let f=0;f<19000;f++){
  const k=player,atBoss=k.x>finish&&boss.health>0;
  if(k.x>best+10){best=k.x;last=f}
  if(escape===null&&f-last>1600)break;
  seen.add(chapter);
  if(k.on)landed++;else landed=0;
  const harborFight=index===12&&atBoss;
  const waitForCharge=harborFight&&boss.time*120<140;
  if(waitForCharge)keys.delete('jump');
  if(atBoss&&k.x>finish+(harborFight?324:150))keys.delete('right');else keys.add('right');
  if(!harborFight&&f-jumpAt>=(hold[chapter]??75))keys.delete('jump');
  if(!waitForCharge&&landed>(index===12&&chapter===5&&k.x>stageStarts[5]+430?0:(wait[chapter]??0))){
    keys.add('jump');jump();jumpAt=f;
  }
  if(harborFight&&k.vy>0&&k.y<boss.y-60&&Math.abs(boss.x-k.x)<47)useTechnique();
  if(index===1 && f%31===0){action();releaseAction(true);}
  if([13,17,21].includes(index)&&f%31===0)action();
  if([13,17,21].includes(index)&&f%(index===17?39:43)===0)useTechnique();
  if(index===6){
    if(f-jumpAt<hold[chapter])keys.add('action');else keys.delete('action');
  }
  if(index===11){
    if(f-jumpAt===[70,48,20,70,20,48][chapter])action();
    if(k.wall&&!k.on)jump();
  }
  if(index===14){
    if(f%34===0)action();
    if(!k.morphed)useTechnique();
  }
  if(index===20&&escape!==null){
    keys.delete('right');keys.add('left');
  }
  minY=Math.min(k.y,minY);
  step(tick);
  if(k.y+cameraRise(k.y)<71.99)throw Error('hero above view');
  if(phase==='won'||runner!==player)return {ok:phase==='won'&&runner===player,x:Math.round(runner.x),chapter,minY:Math.round(minY),hp:runner.health,f,seen:seen.size,taken,boss:boss.health};
 }
 return {ok:false,x:Math.round(runner.x),chapter,boss:boss.health,stuck:true};
}
};
})();`);
await p.route('**/*',r=>{let u=new URL(r.request().url()).pathname.slice(1);
if(u.endsWith('no-badges-v2.js'))return r.fulfill({body:src,contentType:'application/javascript'});
if(u==='pawcade-side-scroll.html'||u==='assets/platform-worlds.js')return r.fulfill({path:u});
return r.abort()});


const routes={
 3:[Array(6).fill(0),Array(6).fill(75)],
 4:[[12,0,4,0,12,0],[75,75,75,46,75,22]],
 11:[Array(6).fill(0),[100,31,100,100,13,100]],
 14:[[3,0,9,3,18,0],[43,75,75,33,75,75]],
 20:[Array(6).fill(0),[75,46,22,8,8,46]],
 12:[[0,0,0,20,28,5],[46,75,46,120,22,30]],
 5:[[4,0,0,0,0,0],[120,75,75,46,75,75]],
 6:[[0,0,4,8,0,0],[120,75,120,120,46,75]],
 23:[[0,4,4,0,0,0],[75,22,120,75,46,75]],
 1:[[1,1,1,9,9,1],[25,12,12,45,45,25]],
 13:[[0,52,0,0,0,0],[75,75,75,75,75,75]],
 17:[[3,40,27,51,40,8],[60,60,35,60,35,35]],
 22:[[2,16,16,0,0,0],[75,28,28,14,20,75]],
 21:[[1,1,1,1,1,1],[45,45,45,19,5,25]]
};
let count=0;
for(let i=0;i<25;i++){
 await p.goto('http://localhost/pawcade-side-scroll.html?game='+i);
 await p.evaluate(()=>qa.cameraCheck());
 count+=await p.evaluate(()=>qa.lanes());
 if(routes[i]){
   const r=await p.evaluate(args=>qa.run(...args),routes[i]);
   console.log(i,JSON.stringify(r));
   assert.ok(r.ok&&r.hp>0&&r.chapter===5&&r.seen===6&&r.boss===0);
 }
}
assert.equal(count,177);
assert.deepEqual(errors,[]);
console.log('PASS 25 camera checks at six heights and',count,'render and isolated landing checks');
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
