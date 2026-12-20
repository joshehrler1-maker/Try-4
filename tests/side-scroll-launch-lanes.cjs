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
window.qa={paths(){
return (launchLanes[index]||[]).map(([stage,kind,,,u,y])=>{
 const x=stageStarts[stage]+u,pad=platforms.find(p=>p.x===x&&p.y===y&&p.kind===kind);
 const sources=platforms.filter(p=>p!==pad&&['floor','lift','pogo','spring','belt'].includes(p.kind)&&p.x<=x+pad.w+100&&p.x+p.w>=x-230&&p.y>=y-40&&p.y<=y+150);
 for(const src of sources)for(const fraction of [.5,.25,.75,.1,.9,.98,.02,.65,.85])for(const duration of [0,12,24,36,48,64,82,100]){
   phase='playing';chapter=stage;respawn();let px=src.x+src.w*fraction;
   player.x=px;player.y=src.y-22;player.on=true;
   keys.add('jump');jump();let dir=px<x+pad.w/2?'right':'left';
   if(duration)keys.add(dir);
   for(let f=0;f<235;f++){
     if(kind==='pogo'&&player.vy>0)keys.add('technique');if(f===duration)keys.delete(dir);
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
let d=await p.evaluate(()=>{let {name,reference,stageStarts,platforms,sections,enemies,crystals,chapters}=qa;
let probes=chapters.slice(0,sections).map((_,i)=>qa.probe(i));
return {name,reference,stageStarts,sections,probes,paths:qa.paths()}});
assert.equal(d.probes.length,d.sections);
for(const a of d.probes)assert.ok(a.on&&a.hp===3&&a.jy<a.py,d.name+' checkpoint '+a.px);
for(const a of d.paths)assert.ok(a[4]!==false,d.name+' pad '+a.join(','));
out.push(d);
}
assert.deepEqual(errors,[]);
assert.equal(out.flatMap(g=>g.paths).length,16);
console.log('PASS',out.length,'games,',out.flatMap(g=>g.probes).length,'checkpoint jumps and 16 local launches');
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
