const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
try{for(const [width,height] of [[1280,800],[390,844],[740,360]]){
const p=await b.newPage({viewport:{width,height},hasTouch:width<1000});p.setDefaultTimeout(17000);
const errors=[];p.on('pageerror',e=>{console.log('ERROR',e.stack.slice(0,450));errors.push(e.message)});
await p.goto('http://127.0.0.1:9011/pawtopia-grand-prix.html',{waitUntil:'domcontentloaded'});
const click=async s=>{await p.locator(s).first().click()},snap=async name=>{
await p.waitForTimeout(780);console.log('VIEW',width,name,await p.evaluate(()=>[panel,document.body.scrollWidth,document.body.scrollHeight,document.querySelector('#'+panel+'Panel').scrollWidth]));
if(width===1280||name==='home'||name==='fleet')console.log('LOOK'+width+name+'@'+(await p.screenshot({type:'jpeg',quality:72})).toString('base64'))};
await click('#enter');await snap('home');await click('[data-play="0"]');await snap('events');await click('[data-format="1"]');await click('[data-pace="1"]');await snap('drivers');await click('#gpConfirm');await p.locator('#take').waitFor();await click('#rightCar');await snap('fleet');await click('#take');await snap('venue');await click('#pitReady');await snap('setup');assert.deepEqual(errors,[]);console.log("PASS",width);await p.close()}
}finally{await b.close()}})()