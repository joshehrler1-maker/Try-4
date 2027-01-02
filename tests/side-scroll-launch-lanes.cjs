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
window.qa={beatReplay(){
  // Stage-local jump thresholds and a pulse every 31 physics ticks.
  const thresholds=[[389,693,1069,1475],[724,1638],[418,809,1147,1443,1689],
    [775,1708],[739,1684],[440,824,1222,1769]].flatMap((a,i)=>a.map(x=>x+stageStarts[i]));
  reset();
  phase='playing';
  const runner=player;
  let next=0;
  for(let frame=0;frame<7500;frame++){
    if(runner.x>=thresholds[next]-8)keys.delete('jump');
    if(runner.on&&runner.x>=thresholds[next]){
      keys.add('jump');
      jump();
      next++;
    }
    if(frame%31===0)action();
    step(tick);
    if(runner!==player)throw Error('Unexpected respawn at '+runner.x);
    if(phase==='won')return [chapter+1,runner.health,next];
  }
  throw Error('Stage Beat did not finish');
},launchChecks(){
 const speeds={spring:-565,lift:-560,pogo:-590,barrel:-610};
 let count=0;
 for(const pad of platforms){
   if(!(pad.kind in speeds))continue;
   for(const offset of [0,.65,1.5,3.25]){
     phase='playing';chapter=Math.min(sections-1,stageAt(pad.x));respawn();
     clock=offset;
     enemies.forEach(e=>{e.dead=false;e.shotAt=0;e.bashed=null;});
     player.x=pad.x+pad.w/2;player.y=pad.y-52;player.vy=90;
     keys.add(pad.kind==='lift'?'jump':'technique');
     for(let f=0;f<200;f++){
       step(tick);
       if(player.vy<0||player.on)break;
     }
     if(player.vy!==speeds[pad.kind]||Math.abs(player.y+22-pad.y)>.01)
       throw Error([name,pad.kind,pad.x,pad.y,offset,player.y,player.vy].join(' '));
     count++;
   }
 }
 return count;
},paths(){
const crossings=platforms.filter(p=>p.balcony&&['lift','pogo','barrel'].includes(p.kind)).map(p=>{const stage=stageAt(p.x);return [stage,p.kind,null,null,p.x-stageStarts[stage],p.y]});
return [...(launchLanes[index]||[]),...crossings].map(([stage,kind,,,u,y])=>{
 const x=stageStarts[stage]+u,pad=platforms.find(p=>p.x===x&&p.y===y&&p.kind===kind);
 if(!pad)throw Error([name,stage,kind,u,y].join(' '));
 const sources=platforms.filter(p=>p!==pad&&['floor','lift','pogo','spring','belt'].includes(p.kind)&&p.x<=x+pad.w+100&&p.x+p.w>=x-230&&p.y>=y-40&&p.y<=y+150);
 for(const src of sources)for(const fraction of [.5,.25,.75,.1,.9,.98,.02,.65,.85])for(const duration of [0,12,24,36,48,64,82,100]){
   phase='playing';chapter=stage;respawn();let px=src.x+src.w*fraction;
   player.x=px;player.y=src.y-22;player.on=true;
   if(src.kind==='spring'){
     player.on=false;player.y-=1;player.vy=160;step(tick);
     if(player.vy!==-565)continue;
   }
   keys.add('jump');if(src.kind!=='spring')jump();let dir=px<x+pad.w/2?'right':'left';
   if(duration)keys.add(dir);
   for(let f=0;f<235;f++){
     if(pad.balcony&&kind==='lift'&&player.vy>0){keys.delete('jump');if(player.y+22>=y-16)keys.add('jump');}
     if((kind==='pogo'||kind==='barrel')&&player.vy>0)keys.add('technique');if(f===duration)keys.delete(dir);
     step(tick);
     if(player.vy<=-550&&Math.abs(player.y-y+22)<.01&&player.x>x+3&&player.x<x+pad.w-3)
       return [stage,kind,u,y,px-stageStarts[stage],src.y,dir,duration,f+1,player.x-stageStarts[stage]];
     if(player.on||player.y>350||player.health!==3)break;
   }
 }
 return [stage,kind,u,y,false]
})},name,reference,stageStarts,platforms,sections,enemies,crystals,chapters,probe(i){phase='playing';chapter=i;respawn();for(let f=0;f<48;f++)step(tick);let start={px:player.x,py:player.y,on:player.on,hp:player.health};jump();for(let f=0;f<24;f++)step(tick);return {...start,jy:player.y}}};
})();`);
await p.route('**/*',r=>{let u=new URL(r.request().url()).pathname.slice(1);
if(u.endsWith('no-badges-v2.js'))return r.fulfill({body:src,contentType:'application/javascript'});
if(u==='pawcade-side-scroll.html'||u==='assets/platform-worlds.js')return r.fulfill({path:u});
return r.abort()});
let out=[];
for(let i=0;i<25;i++){
await p.goto('http://localhost/pawcade-side-scroll.html?game='+i);
if(i===8){
  assert.deepEqual(await p.evaluate(()=>qa.beatReplay()),[6,3,19]);
  console.log('PASS Stage Beat from opening to victory with three hearts');
  await p.reload();
}
let d=await p.evaluate(()=>{let {name,reference,stageStarts,platforms,sections,enemies,crystals,chapters}=qa;
let probes=chapters.slice(0,sections).map((_,i)=>qa.probe(i));
return {name,reference,stageStarts,sections,probes,paths:qa.paths(),drops:qa.launchChecks()}});
assert.equal(d.probes.length,d.sections);
for(const a of d.probes)assert.ok(a.on&&a.hp===3&&a.jy<a.py,d.name+' checkpoint '+a.px);
for(const a of d.paths)assert.ok(a[4]!==false,d.name+' pad '+a.join(','));
out.push(d);
}
assert.deepEqual(errors,[]);
assert.equal(out.reduce((n,g)=>n+g.drops,0),972);
console.log('PASS 243 launch surfaces at four patrol times');
assert.equal(out.flatMap(g=>g.paths).length,34);
console.log('PASS',out.length,'games,',out.flatMap(g=>g.probes).length,'checkpoint jumps and 34 local launches');
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
