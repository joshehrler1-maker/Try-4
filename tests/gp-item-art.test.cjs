const assert=require('node:assert/strict'),art=require('../assets/gp-item-art.js');
const shapes=new Set(),icons=new Set();
for(let id=0;id<10;id++){
 const calls=[],draw={block:(...a)=>calls.push(['block',a.slice(0,6)]),orb:(...a)=>calls.push(['orb',a.slice(0,6)]),quad:(...a)=>calls.push(['quad',a.slice(0,4)])};
 art.model('projectile',id,draw);assert.ok(calls.length>0);for(const [,values] of calls)assert.ok(values.flat().every(Number.isFinite));shapes.add(JSON.stringify(calls));
 const svg=art.icon(id);assert.ok(svg.startsWith('<svg')&&svg.endsWith('</svg>'));assert.ok(!/script|href=|onload=/.test(svg));icons.add(svg);
}
assert.equal(shapes.size,10);assert.equal(icons.size,10);
for(const h of [0,.8,Math.PI,Math.PI*1.5])for(let i=0;i<10;i++){
 const s={x:12,z:24,y:14.8,h,i},trail=art.trail(s,false,3);assert.ok(trail.length<=6);assert.deepEqual(art.trail(s,true,3),[]);assert.deepEqual(art.trail(s,false,0),[]);
 if(i===4)assert.equal(trail.length,0);
 for(const p of trail){assert.ok([p.x,p.y,p.z,p.scale].every(Number.isFinite));assert.ok((s.x-p.x)*Math.sin(h)+(s.z-p.z)*Math.cos(h)>0);assert.equal(p.y,s.y+.78);assert.ok(p.scale>0&&p.scale<=1);assert.ok(Math.hypot(p.x-s.x,p.z-s.z)<6);}
}
for(const kind of ['box','shield','jet','trail']){let n=0;art.model(kind,0,{block(){n++},orb(){n++},quad(){n++}});assert.ok(n>0);}
console.log('PASS ten distinct finite item models/icons, capsule/shield/boost geometry and bounded height-aware trails with quiet/detail limits');

const fs=require('node:fs'),vm=require('node:vm'),source=fs.readFileSync(require('node:path').join(__dirname,'../assets/gp.js'),'utf8'),end=source.indexOf('const $=id=>document.getElementById');assert.ok(end>0);
const context={assert};vm.createContext(context);vm.runInContext(source.slice(0,end),context);
vm.runInContext(`for(let id=0;id<10;id++){
 begin(0,true,1);W.time=1;W.k=W.k.slice(0,2);const k=W.k[0],foe=W.k[1];Object.assign(k,{x:0,z:0,battleY:0,item:id});Object.assign(foe,{x:2,z:0,battleY:0});fire(k);assert.equal(k.item,-1);assert.ok(W.fx.some(e=>e[2]==='use'&&e[3]===id));
 if(id===0||id===8){assert.ok(k.boost>0);assert.equal(k.jet,id);}else if(id===1)assert.equal(k.shield,7);else if(id===7)assert.equal(k.mag,8);else if(id===6||id===9){assert.equal(k.score,1);assert.ok(foe.stun>0);}else assert.equal(W.shots.length,id===5?3:1);
}`,context);
console.log('PASS all ten item activation roles and battle combat/reward events remain intact');

for(const id of [2,3,4,5]){
 let full;
 for(const small of [false,true]){
  let lo=Infinity,hi=-Infinity,cost=0;
  function point(x,y,z){
   assert.ok([x,y,z].every(Number.isFinite));
   lo=Math.min(lo,x,z);hi=Math.max(hi,x,z);
  }
  art.battleModel(id,{
   orb(x,y,z,w,h,l,color,slices,rings){
    point(x-w,y-h,z-l);point(x+w,y+h,z+l);cost+=2*slices*rings;
   },
   quad(a,b,c,d){for(const p of [a,b,c,d])point(...p);cost+=2}
  },small);
  assert.ok(hi-lo>=2.9&&hi-lo<=4.2);
  if(small)assert.ok(cost>0&&cost<full);else full=cost;
 }
}
console.log('PASS kart-scale arena meshes, finite vertices and reduced detail budgets');
