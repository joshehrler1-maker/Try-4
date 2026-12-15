const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=fs.readFileSync('assets/gp.js','utf8'),ctx={assert};vm.createContext(ctx);vm.runInContext(s.slice(0,s.indexOf('const $=id=>document.getElementById')),ctx);
vm.runInContext(`
assert.equal(BATTLE_SECONDS,300);assert.equal(battleClock(-8),'5:00');assert.equal(battleClock(0),'5:00');assert.equal(battleClock(90),'3:30');assert.equal(battleClock(290),'0:10');assert.equal(battleClock(300),'0:00');assert.equal(battleClock(310),'0:00');
begin(0,true,1);W.k=W.k.slice(0,1);W.time=89.99;step(.02,[]);assert.equal(W.done,false,'battle continues beyond old limit');W.time=299.97;step(.01,[]);assert.equal(W.done,false);step(.03,[]);assert.equal(W.done,true,'battle ends at five minutes');
`,ctx);
assert.ok(!/90 seconds|90 SECONDS|90 SEC/.test(s));assert.ok(!fs.readFileSync('pawtopia-grand-prix.html','utf8').includes('90 seconds'));console.log('PASS five-minute boundary, countdown formatting and consistent battle labels');
