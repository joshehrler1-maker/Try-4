global.GPBattleDecks=require('../assets/gp-battle-decks.js');
const fs=require('fs'),assert=require('node:assert/strict');
const sim=fs.readFileSync('assets/gp.js','utf8').split('const $=')[0];
new Function('assert',sim+'\n'+String.raw`
for(let id=0;id<12;id++){
 for(let rev=0;rev<=1;rev++){
 grid=[{d:0,c:0}];begin(id,false,2,0,0,rev?id+3:0);W.time=1;
 const gate=path.filter((p,i)=>feature(i)==='gate').length;
 console.log("STAT",id,rev,gate,shortcuts.length,path.filter(p=>p.lip).map(p=>p.y),shortcuts.filter(c=>path[c.start].glideExit).length,courseTurns.length,loopStage.first,loopStage.end);
 assert(path.every(p=>[p.x,p.z,p.h,p.y??0,p.width].every(Number.isFinite)));
 assert(shortcuts.every(c=>c.start<c.end&&c.pts.every(p=>[p.x,p.z,p.h].every(Number.isFinite))));
 assert.equal(path.filter(p=>p.magnet).length,2);
 for(let j=0;j<150;j++)step(1/60,[]);
 assert(W.k.every(k=>Number.isFinite(k.x+k.z+k.h+k.v)));
 }
}
console.log('PASS 24 courses')
`) (assert)
