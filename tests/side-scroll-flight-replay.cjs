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
checkLift(){
 clearInput();reset();phase='playing';
 action();
 for(let f=0;f<25;f++)step(tick);
 const v=player.vy;
 action();
 if(!player.liftUsed||v!==player.vy)throw Error('duplicate lift');
 for(let f=0;f<240&&!player.on;f++)step(tick);
 if(!player.on||player.liftUsed)throw Error('missing recharge');
 action();
 if(player.vy>=0||!player.liftUsed)throw Error('failed relaunch');
},
resume(){
 const saved=readCheckpoint();
 startRun(saved);cancelAnimationFrame(frame);
 return [chapter,player.x===stageStarts[chapter]+100,taken===saved.crystals.length];
},
run(edge,lift){
 clearInput();reset();phase='playing';
 const runner=player,seen=new Set(),log=[];
 const set=(key,on)=>on?keys.add(key):keys.delete(key);
 let last=-500;
 for(let f=0;f<24000;f++){
  const k=player;
  set('right',true);
  seen.add(chapter);
  if(index===2){
   set('right',!(k.x>finish+115&&boss.health>0)&&escape===null);
   set('left',escape!==null);
   set('up',k.x<finish-200&&k.y>52);
   set('down',k.x>=finish-200&&k.y<255);
   if(f%31===0){action();releaseAction(true);}
  }else if(k.on){
   keys.delete('jump');
   const support=localPlatforms(k.x).filter(a=>k.x>=a.x-8&&k.x<a.x+a.w+8&&Math.abs(a.y-(k.y+22))<1);
   const remaining=Math.max(...support.map(a=>a.x+a.w-k.x));
   if((remaining<edge)&&k.x<finish-40||k.x>finish+440&&finale==='summit'){
     log.push(['j',Math.round(k.x),k.y]);keys.add('jump');jump();
   }
  }else if(!k.liftUsed&&k.vy>0&&k.y>lift&&k.x<finish){
    log.push(['a',Math.round(k.x),Math.round(k.y)]);action();
  }
  if(index!==2&&f%22===0){
   if(index===10 || k.vy>0)useTechnique();
  }
  step(tick);
  if(index!==2&&k.y<42)throw Error('above playfield');
  if(phase==='won'&&runner!==player)throw Error('runner changed');
  if(k.health<3&&f-last>150){log.push(['h',Math.round(k.x),k.health]);last=f}
  if(phase==='won'||runner!==player||k.x>finish+740)return {ok:phase==='won',x:Math.round(runner.x),chapter,hp:runner.health,f,seen:seen.size,taken,log:log.slice(-5)};
 }
 return {ok:false,x:Math.round(runner.x),chapter,stuck:true};
}
};
})();`);
await p.route('**/*',r=>{let u=new URL(r.request().url()).pathname.slice(1);
if(u.endsWith('no-badges-v2.js'))return r.fulfill({body:src,contentType:'application/javascript'});
if(u==='pawcade-side-scroll.html'||u==='assets/platform-worlds.js')return r.fulfill({path:u});
return r.abort()});


for(const [i,count,edge,lift] of [[10,12,20,250],[15,6,50,205],[2,6,0,0]]){
 await p.goto('http://localhost/pawcade-side-scroll.html?game='+i);
 if(i!==2)await p.evaluate(()=>qa.checkLift());
 const r=await p.evaluate(args=>qa.run(...args),[edge,lift]);
 assert.ok(r.ok&&r.hp>0&&r.seen===count&&r.chapter===count-1,JSON.stringify(r));
 console.log('PASS game',i,'stages',r.seen,'ticks',r.f+1,'hearts',r.hp,'crystals',r.taken);
 assert.deepEqual(await p.evaluate(()=>qa.resume()),[count-1,true,true]);
}
assert.deepEqual(errors,[]);
console.log('PASS lift limits, recharges and final checkpoint resumes');
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
