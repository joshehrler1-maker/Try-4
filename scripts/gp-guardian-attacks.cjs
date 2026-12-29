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
return models.size;
`)(G,assert);
console.log('48 guardian attacks passed with '+count+' mesh variants');
