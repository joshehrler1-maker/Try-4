// Run from repository root with Playwright Chromium. Scans generated platform geometry only.
// The instrumented game is served to an isolated tab. No request leaves the browser.
const assert=require('node:assert/strict');
const fs=require('fs'),{chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
const ctx=await b.newContext({isMobile:true,hasTouch:true,viewport:{width:844,height:390}}),p=await ctx.newPage();
const errors=[];p.on('pageerror',e=>errors.push(e.message));
const src=fs.readFileSync(process.env.BASELINE_RUNTIME||'assets/pawcade-side-scroll-no-badges-v2.js','utf8').replace('  reset();\n})();',`  reset();
window.qa=()=>{
 const surfaces=platforms.filter(a=>a.x<finish&&!['rail','ceilingSpikes','ceiling','hazard'].includes(a.kind));
 const conflicts=[];
 surfaces.forEach((a,i)=>{
   for(const b of surfaces.slice(i+1)){
     const overlap=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x);
     if(overlap<18||Math.abs(a.y-b.y)>=44)continue;
     const x=Math.max(a.x,b.x),stage=stageAt(x);
     conflicts.push([stage+1,x-stageStarts[stage],a.kind,a.y,b.kind,b.y,overlap]);
   }
 });
 return {index,name,reference,stageWidths,platforms:surfaces.length,enemies:enemies.length,conflicts};
};
})();`);
await p.route('**/*',r=>{let u=new URL(r.request().url()).pathname.slice(1);
if(u.endsWith('no-badges-v2.js'))return r.fulfill({body:src,contentType:'application/javascript'});
if(u==='pawcade-side-scroll.html'||u==='assets/platform-worlds.js')return r.fulfill({path:u});
return r.abort()});


const data=[];
for(let i=0;i<25;i++){
 await p.goto('http://localhost/pawcade-side-scroll.html?game='+i);
 data.push(await p.evaluate(()=>qa()));
}
assert.deepEqual(errors,[]);
console.log(JSON.stringify(data,null,2));
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
