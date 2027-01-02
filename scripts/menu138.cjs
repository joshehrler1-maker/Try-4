const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
try{for(const [width,height] of [[1280,800],[390,844],[740,360]]){
if(width!==Number(process.env.WIDTH))continue;const p=await b.newPage({viewport:{width,height},hasTouch:width<1000});p.setDefaultTimeout(35000);
const errors=[];p.on('console',m=>{if(m.text().includes('Menu 3D fallback')){console.log('ERROR',m.text().slice(0,300));errors.push(m.text())}});p.on('pageerror',e=>{console.log('ERROR',e.stack.slice(0,450));errors.push(e.message)});
await p.goto('http://127.0.0.1:9011/pawtopia-grand-prix.html',{waitUntil:'domcontentloaded'});
const click=async s=>{await p.locator(s).first().click()},snap=async name=>{
await p.waitForTimeout(name==='fleet'?2300:name==='venue'?1900:930);console.log('VIEW',width,name,await p.evaluate(()=>[panel,document.body.scrollWidth,document.body.scrollHeight,document.querySelector('#'+panel+'Panel').scrollWidth]));
if(name!=='events'||width===1280)console.log('LOOK'+width+name+'@'+(await p.screenshot({type:'jpeg',quality:72})).toString('base64'))};
await p.evaluate(()=>{window.calls=0;const play=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(this.src.startsWith('data:audio/mpeg'))window.calls++;return play.call(this)}});if(width===740)await p.keyboard.press('Space');else await click('#enter');await click('#pitRecords');await snap('records');assert(await p.evaluate(()=>$('silverware').clientWidth>.8*$('leagueShelf').clientWidth));console.log("PASS trophy gallery");
await p.evaluate(()=>openPanel('home'));await click('#pitShop');await p.locator('#take').waitFor();
await p.evaluate(()=>{if(spinOn)$('spin').click()});
for(let i=0;i<8;i++){
 const result=await p.evaluate(i=>{pick(i);const c=$('podium');const rendered=race3D.studio(c,i,Math.PI*.69,val('driver'));return [rendered,$('modelName').textContent,document.querySelectorAll('#specs div').length]},i);
 console.log("PASS preview",i,result);assert(result[0]&&result[2]===4)
}
await p.evaluate(()=>{openPanel('drivers');for(let i=0;i<8;i++){gpSelect(i);if($('gpName').textContent!==names[i])throw Error('Driver '+i)}});
console.log("PASS eight driver selections");assert.deepEqual(errors,[]);await p.close()}
}finally{await b.close()}})()