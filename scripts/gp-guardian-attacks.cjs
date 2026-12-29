// Run from the repository root. Exercise the real skin rigs and the game's vertex encoder.
const fs=require('node:fs'),assert=require('node:assert/strict'),G=require('../assets/gp-guardian-workshop.js');
const g=fs.readFileSync('assets/gp.js','utf8');
for(let id=0;id<12;id++){
 const bytes=Uint8Array.from(fs.readFileSync('assets/guardians/rig-'+id+'.glb'));
 G.bodies.set(id,G.decodeBody(bytes.buffer,id))
}
const simulation=g.split('const $=')[0];
const meshCode=g.slice(g.indexOf('const cache=new Map();function vert'),g.indexOf('function decal('));
const art=g.slice(g.indexOf('function guardianStrike('),g.indexOf('function impactCrown('));
const count=new Function('G','assert',simulation+';let mesh=[];'+meshCode+art+`
for(let id=0;id<12;id++){
 const shape=G.sculpt(id,2),signatures=new Set();
 for(const [label,attack] of guardianMoves[id]){
  for(const age of [0,.18,.31,.45,.54,.61,.9,1.25,2]){
    const a={attack,x:0,y:90,z:0,size:210,weight:1,phase:1.52,lookLag:.18};
    const pose=aim=>G.animate(shape,id,a,.75,age+1,age,aim,0,0,()=>0,false);
    const p=pose(.38);
    assert(p.every(Number.isFinite)&&shape.pose.every(Number.isFinite),label);
    if(age===.54){
      a.lookLag=0;assert(pose(0).every((v,i)=>Math.abs(v-p[i])<.001),label+' jump');
      signatures.add(Array.from(shape.pose,x=>x.toFixed(3)).join(','));
      if(['lift','slam','clap'].includes(attack)){
        const hands=shape.joints.filter(j=>j.name.startsWith('hand')).map(j=>G.local(j,j.p));
        const gap=Math.hypot(...hands[0].map((v,i)=>v-hands[1][i]));
        assert(gap<.13,label+' grip '+gap)
      }
    }
  }
 }
 assert(signatures.size===4,'pose overlap '+id+' '+signatures.size)
}
const u={titan:1,castStretch:2},gl={uniform2f(){},uniform1f(_,v){stretch=v}};let stretch=0;
const models=new Map(),model=(key,fn)=>{if(models.has(key))return models.get(key);mesh=[];fn();assert(mesh.length>0&&mesh.length%27===0&&mesh.every(Number.isFinite),key);models.set(key,{key});return models.get(key)},place=(m,...p)=>assert(p.every(Number.isFinite),m.key+' '+p);
for(let id=0;id<12;id++){
 begin(id,false,2);const m=G.sculpt(id,1);
 for(let move=0;move<4;move++){
 const [label,attack]=guardianMoves[id][move];
 const s={q:loopStage.end+6,lane:0,move,run:130,time:1,speed:110,bearing:0,flight:1.48};
 for(const age of [0,.18,.33,.54,.55,.8,1.12,1.3,1.47]){
 const a={...pursuitSite(s.run+s.speed*age,id,1+age),attack,lookLag:.21};
 const socket=G.animate(m,id,a,0,1+age,age,.33,0,0,()=>0,false);
 guardianStrike(model,id,s,{socket},age,1,false);assert(stretch===0,label);
 guardianStrike(model,id,s,{socket},age,0,true);assert(stretch===0,label);
 }
 }
}

// Sampling at 30, 60 and 120 Hz must agree at identical instants, including after
// changing attack type. Test slopes and planted feet with the production route.
for(let id=0;id<12;id++){
 begin(id,false,2);
 const m=G.sculpt(id,2),route=loopStage.run,frames=[];
 let lastTravel=-1;
 for(let j=0;j<=180;j++){
   const site=pursuitSite(route.length*j/180,id,j/60);
   assert(site.travel>=lastTravel-.001&&Number.isFinite(site.y),'motion reversal '+id);
   assert(site.lift>site.size*.5||roadRoom(site,site.size*.6),'body clearance '+id);
   lastTravel=site.travel
 }
 for(const hz of [30,60,120]){
   for(let i=0;i<=hz*2;i++){
     const time=i/hz,a=pursuitSite(route.length*(.1+.32*time),id,time);
     a.attack=guardianMoves[id][2][1];a.variant=5;
     const p=G.animate(m,id,a,a.face,time,time,.23,0,0,height,false);
     assert(m.pose.every(Number.isFinite)&&p.every(Number.isFinite),'motion '+id);
     if(i%(hz/30)===0){
       const f=i*30/hz;
       if(hz===30)frames.push(m.pose.slice());
       else assert(m.pose.every((x,k)=>Math.abs(x-frames[f][k])<.0001),'frame drift '+id)
     }
   }
 }
}

// Check clearance in chest space even when the whole character turns or banks.
for(let id=0;id<12;id++){
 const m=G.sculpt(id,2),bones=m.joints,chest=bones[1];
 const arms=bones.filter(j=>j.name.startsWith('fore'));
 const tentacles=id===2?bones.filter(j=>j.name.startsWith('tail')):[];
 if(id===2)assert(tentacles.length===24);
 for(const attack of [null,...guardianMoves[id].map(move=>move[1])]){
   for(let t=0;t<132;t++){
     const age=attack?t%44/24:99;
     const site={attack,size:200,x:0,y:100,z:0,bank:Math.sin(t*.3),weight:1,variant:Math.floor(t/44),phase:t*.48,lookLag:.28*Math.cos(t*.27)};
     G.animate(m,id,site,.3,t*.105,age,.56*Math.sin(t*.16),attack?0:Math.max(0,Math.sin(t*.21)),Math.sin(t*.13),()=>0,false);
     const relative=(j,p=j.p)=>G.rotate(G.inv(chest.q),G.local(j,p).map((x,i)=>x-chest.v[i]));
     for(const elbow of arms){
       const side=elbow.name.includes('-')?-1:1,shoulder=bones[elbow.parent];
       assert(side*(relative(elbow)[0]-relative(shoulder)[0])>.011,'inward elbow '+id+' '+attack+' '+t)
     }
     for(const link of tentacles){
       if(!link.name.endsWith(':0'))assert(relative(link)[2]<-.235,'Kraken link '+link.name+' '+attack+' '+t);
       if(link.name.endsWith(':2')){
         const f=Number(link.name[4])/3.5-1;
         assert(relative(link,[f*.365,-.308+.28*Math.abs(f),-.143])[2]<-.23,'Kraken tip '+link.name+' '+attack+' '+t)
       }
     }
   }
 }
}
for(let id=0;id<12;id++){
 assert(G.bodies.get(id).full.enhanced,'updated mesh '+id);
 for(const kind of ['foot','call','air','breath','joint']){
   const pcm=G.guardianPCM(id,kind);
   assert(pcm.every(x=>Number.isFinite(x)&&Math.abs(x)<=1)&&pcm.some(x=>Math.abs(x)>.04),'creature sound '+kind+' '+id)
 }
}
return models.size;
`)(G,assert);
console.log('48 guardian attacks passed with '+count+' mesh variants');
