const a=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const arena=require(process.argv[2]||require('node:path').join(__dirname,'../assets/gp-battle-decks.js'));
const close=(x,y,msg)=>a.ok(Math.abs(x-y)<1e-6,msg||`${x} != ${y}`);
a.equal(arena.towers.length,4);a.equal(arena.pads.length,8);
for(const t of arena.towers){
 close(arena.surface(t.x,t.z,1).y,0);close(arena.surface(t.x,t.z,15).y,14);close(arena.surface(t.x,t.z,30).y,28);
 for(let u=-24;u<=24;u+=.5){close(arena.surface(t.x+u*arena.scale,t.z-20*arena.scale,14).y,(u+24)*14/48);close(arena.surface(t.x+u*arena.scale,t.z+20*arena.scale,14+(24-u)*14/48+.1).y,14+(24-u)*14/48);}
}
let landings=[];
for(const pad of arena.pads){
 const k={x:pad.x,z:pad.z,battleY:28,h:Math.atan2(pad.dx,pad.dz),v:35,slot:0};
 arena.update(k,1/60,{...k});a.equal(k.air,3);a.equal(k.v,55*arena.scale);a.equal(k.battleLaunch,true);
 let max=28,frames=0;
 while(k.air&&frames++<180){const prev={...k};k.x+=Math.sin(k.h)*k.v/60;k.z+=Math.cos(k.h)*k.v/60;arena.update(k,1/60,prev);max=Math.max(max,k.battleY);a.ok(Number.isFinite(k.battleY));}
 a.ok(frames<180);close(k.battleY,28);a.notEqual(arena.surface(k.x,k.z,29).tower,pad.tower);a.ok(max>34);landings.push([pad.tower,k.x,k.z,frames]);
 // A backwards approach does not trigger the forward launch.
 const back={x:pad.x,z:pad.z,battleY:28,h:k.h+Math.PI,v:35};arena.update(back,1/60,{...back});a.ok(!back.air);
}
// A kart below a platform must not teleport to its roof.
const under={x:arena.towers[0].x,z:arena.towers[0].z,battleY:0,h:0,v:20};arena.update(under,1/60,{...under});close(under.battleY,0);
// Skydeck roofs are open. Only pillars and the outer boundary are solid.
const edge={x:arena.bound+4,z:0,battleY:0,h:Math.PI/2,v:20};
arena.update(edge,1/60,{x:arena.bound-.2,z:0});
a.ok(edge.x<=arena.bound-1.8+1e-6&&edge.x>=arena.bound-2,'outer wall must clear the chassis');
const roof=arena.towers[0],free={x:roof.x+arena.half+1,z:roof.z,battleY:28,h:Math.PI/2,v:20};
arena.update(free,1/60,{x:free.x-2,z:free.z});
a.equal(free.air,3,'open roof must permit drops');
const drop={x:0,z:0,battleY:28,h:0,v:0};arena.update(drop,1/60,{...drop});a.equal(drop.air,3);for(let i=0;i<180;i++)arena.update(drop,1/60,{...drop});close(drop.battleY,arena.surface(0,0,3).y);a.equal(drop.air,0);
// Mesh and physics stay finite, with original color-coded deck geometry.
let faces=0,blocks=0;arena.mesh({quad:(...args)=>{faces++;args.slice(0,4).forEach(p=>p.forEach(v=>a.ok(Number.isFinite(v))));},block:(...args)=>{blocks++;args.slice(0,6).forEach(v=>a.ok(Number.isFinite(v)));}});a.ok(faces>3000);a.equal(blocks,141,'open deck structural mesh');
console.log('PASS four hubs, continuous ramps, eight rooftop jump landings, reverse pads, underpasses, edge rails, falls and finite mesh');
console.log(JSON.stringify({landings,faces,blocks}));

// A rising ramp can be above the eye on average while its near side faces the camera.
a.equal(arena.below([{x:-4,y:0,z:5},{x:-4,y:14,z:53},{x:4,y:14,z:53}],4),false);
a.equal(arena.below([{x:-4,y:14,z:5},{x:-4,y:14,z:53},{x:4,y:14,z:53}],4),true);

a.equal(arena.scale,2.25);a.equal(arena.bound,207);a.equal(arena.half,54);a.ok(arena.towers.every(t=>Math.abs(t.x)===108&&Math.abs(t.z)===108));

// Presentation stays on roofs, animates without growing buffers and freezes for reduced motion.
const quiet=arena.presentation(2,true);a.deepEqual(quiet,arena.presentation(20,true));
a.notDeepEqual(arena.presentation(2,false),arena.presentation(2.5,false));a.equal(quiet.length,256);
for(const f of quiet)for(const p of f.points){a.ok([p.x,p.y,p.z].every(Number.isFinite));close(arena.surface(p.x,p.z,29).y,28);a.ok(p.y>28&&p.y<29.1);}
console.log('PASS bounded animated launch arrows and roof landing targets, including reduced motion');

// Courtyard and soffits have explicit independent material assignments.
const materials=new Map();arena.mesh({block(){},quad(){},tile(points,index){materials.set(index,(materials.get(index)||0)+1);points.forEach(p=>a.ok([p.x,p.y,p.z].every(Number.isFinite)));}});
a.equal(materials.get(4),1);a.ok(materials.get(5)>20);
const ground=arena.faces().find(f=>f.material===4);a.ok(ground&&ground.top);a.ok(ground.points.every(p=>p.y===0));
const soffits=arena.faces().filter(f=>f.material===5);a.ok(soffits.length>20);a.ok(soffits.every(f=>!f.top&&f.points.every(p=>p.y<28)));
console.log('PASS independent courtyard/soffit materials and finite architectural finish');

// Tall launch decoration stays outside a wide, unobstructed central flight lane.
const housing=arena.faces().filter(f=>f.part==='launch-housing');a.equal(housing.length,48);
for(const f of housing){const center=f.points.reduce((p,q)=>({x:p.x+q.x/4,z:p.z+q.z/4}),{x:0,z:0}),pad=arena.pads.reduce((a,b)=>Math.hypot(a.x-center.x,a.z-center.z)<Math.hypot(b.x-center.x,b.z-center.z)?a:b);
 for(const p of f.points){const across=-(p.x-pad.x)*pad.dz+(p.z-pad.z)*pad.dx;a.ok(Math.abs(across)>=4.8*arena.scale);a.ok(p.y>=28&&p.y<=29.1);}}
const aGlobal=a;let shaded=0;arena.mesh({block(){},quad(a,b,c,d,color,n){if(n){shaded++;n.forEach(v=>aGlobal.ok(Number.isFinite(v)));aGlobal.ok(Math.abs(Math.hypot(...n)-1)<1e-6);}}});

a.ok(shaded>2000);console.log('PASS sculpted launch housings preserve clear lanes and architectural normals stay finite/unit length');
