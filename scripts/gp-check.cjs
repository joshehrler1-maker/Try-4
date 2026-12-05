const fs=require('fs'),assert=require('assert');new Function('assert',fs.readFileSync('assets/gp.js','utf8').split('const $=')[0]+`
let seed=42;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let id=0;id<12;id++)for(let level=0;level<3;level++){begin(id,false,level);while(!W.done)step(1/30,[]);assert(W.finish && W.finish<310,'course '+id+' tier '+level);assert(W.k.filter(k=>k.q>200).length>=9,'bot progress '+id)}
begin(0,true,1);while(!W.done)step(1/60,[]);assert(order()[0].score>0);
begin(0,false,1);W.time=0;let k=W.k[0];k.bot=false;k.v=30;for(let i=0;i<36;i++)step(1/60,[{s:1,d:true}]);step(1/60,[{}]);assert(k.boost>0);
`)(assert)