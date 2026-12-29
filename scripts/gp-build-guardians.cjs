// Run from the repository root with Node. --verify never writes assets.
'use strict';
const fs=require('node:fs');
const rig=require('../assets/gp-guardian-workshop.js');
const motionBank=[
[["Gear Throw","cast","cog",2.65],["Wing Gust","wing","gust",3.65],["Talon Strike","dive","claws",3.1],["Mechanical Tornado","storm","cyclone",4.2]],
[["Fireball","cast","flame",2.65],["Tail Sweep","tail","ribbon",3.65],["Petal Whirlwind","spin","petals",3.65],["Nine-Tail Firestorm","storm","fox",4.2]],
[["Tentacle Slam","lash","arm",3.1],["Water Cannon","breath","jet",3.65],["Boulder Throw","lift","stone",2.65],["Tidal Wave","surge","surf",4.2]],
[["Sonic Scream","breath","sonic",3.65],["Crystal Barrage","wing","shards",3.65],["Diving Strike","dive","fangs",3.1],["Shattering Shockwave","storm","prism",4.2]],
[["Molten Boulder","lift","magma",2.65],["Flaming Fist","punch","fist",3.1],["Lava Eruption","slam","lava",3.65],["Volcanic Meteor Storm","storm","meteor",4.2]],
[["Solar Beam","focus","sun",2.65],["Wing Blast","wing","flare",3.65],["Burning Disc","cast","disc",2.65],["Solar Explosion","storm","eclipse",4.2]],
[["Ice Spear","cast","spear",2.65],["Antler Strike","charge","antler",3.1],["Freezing Breath","breath","frost",3.65],["Avalanche","surge","snow",4.2]],
[["Root Eruption","slam","roots",3.65],["Spore Cloud","breath","pollen",3.65],["Mushroom Barrage","cast","caps",2.65],["Forest Awakening","surge","forest",4.2]],
[["Lightning Strike","focus","bolt",2.65],["Electric Wave","wing","current",3.65],["Diving Swoop","dive","swoop",3.1],["Thunderstorm","storm","thunder",4.2]],
[["Laser Sweep","spin","laser",3.65],["Rocket Barrage","focus","rockets",2.65],["Magnetic Pulse","surge","magnet",3.65],["Orbital Laser","storm","orbital",4.2]],
[["Lightning Spear","cast","javelin",2.65],["Thunderclap","clap","clap",3.65],["Chain Lightning","punch","chain",3.1],["Wrath of the Heavens","storm","wrath",4.2]],
[["Meteor Throw","lift","comet",2.65],["Gravity Pulse","focus","gravity",2.65],["Cosmic Beam","punch","cosmos",3.1],["Meteor Shower","storm","rain",4.2]]
];
function buildGuardian(G,id){
 const name=['Clockwork Owl','Sakura Fox','Reef Kraken','Prism Bat','Furnace Titan','Sun Scarab','Glacier Stag','Spore Monarch','Storm Manta','Neon Drone','Zeus','Nova Comet'][id];
 const m=G.sculpt(id,3,false),base=G.bodies.get(id),D=Array.from(m.data),I=[],J=m.joints,C=G.palette[id];
 const [width,depth,R,Y]=G.form[id],skinStart=(D.length-base.data.length)/12,detailStart=D.length/12;
 const {cos,sin,PI,hypot,exp}=Math,T=PI*2,sub=(a,b)=>a.map((v,k)=>v-b[k]),add=(a,b)=>a.map((v,k)=>v+b[k]),mul=(a,s)=>a.map(v=>v*s),unit=a=>mul(a,1/(hypot(...a)||1)),dot=(a,b)=>a.reduce((t,x,k)=>t+x*b[k],0),cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a],lerp=(a,b,t)=>add(mul(a,1-t),mul(b,t));
 const bone=n=>{const k=J.findIndex(x=>x.name===n);if(k<0)throw Error(n);return k};
 let seed=id*719+151;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
 // Use the original joint pivots; reshape the envelope without changing bone lengths.
 const bell=x=>exp(-x*x),stock=[.4,-.8,.76,-.86,1,.12,-.37,.67,0,0,.35,.85][id];
 for(let i=0;i<detailStart;i++){
   const k=i*12,x=D[k],y=D[k+1],z=D[k+2],u=Math.abs(x),part=J[Math.floor(D[k+9])].name;
   const core=i>=skinStart,fur=id===1||id===6;
   if(id!==8&&id!==9){
     const chest=bell((y-.117)/.091)*bell(u/(width*.94)),waist=bell((y+.041)/.074)*bell(u/.117);
     const arm=bell((u-width-.04)/.057)*bell((y-.049)/.081);
     const leg=bell((y+.21)/.07)*bell((u-.083)/.062);
     const scale=stock*(.16*chest+.19*waist+.09*arm)+.067*leg;
     D[k]=x*(1+scale);
     D[k+2]=z*(1+.58*scale);
     if(core){
       const tension=bell((u-.048)/.036)*bell((y+.035)/.084);
       const contour=(.0036*cos((y+.4*u)*116)*tension+.004*arm+.0045*leg)*Math.max(0,-D[k+5]);
       for(let a=0;a<3;a++)D[k+a]+=D[k+a+3]*contour
     }
   }
   const variation=(.5*sin(x*81+y*38+sin(z*63))+.3*cos(y*133-z*54)+.2*sin(254*z+x*213));
   const shade=core?.94+.16*variation+.09*D[k+4]:.98+.052*variation;
   for(let a=0;a<3;a++)D[k+6+a]*=shade;
   if(core&&fur&&z<0){
     const bib=bell(x/.067)*bell((y-.13)/.111)*.85;
     for(let a=0;a<3;a++)D[k+6+a]=D[k+6+a]*(1-bib)+C[3][a]*bib
   }
 }
 // Retain the skin as a separate index range for the distance meshes.
 const surfaceEnd=m.indices.length-base.indices.length;
 for(let j=0;j<surfaceEnd;j+=3){
   let a=m.indices[j],b=m.indices[j+1],c=m.indices[j+2];
   const pos=i=>D.slice(i*12,i*12+3),p=pos(a),v=cross(sub(pos(b),p),sub(pos(c),p));
   if(hypot(...v)<1e-11)continue;
   if(dot(v,D.slice(a*12+3,a*12+6))<0)[b,c]=[c,b];
   I.push(a,b,c)
 }
 const skinIndex=I.length;
 for(let j=surfaceEnd;j<m.indices.length;j++)I.push(m.indices[j]);
 const detailIndex=I.length;
 function vertex(p,n,col,b,kind,alt=b,blend=0){
   D.push(...p,...unit(n),...col,b,alt+kind/16,blend);return D.length/12-1
 }
 function grid(nx,ny,at){
   const start=D.length/12;
   for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
     const a=at(i/nx,j/ny),b=a+nx+1;
     if(i<nx&&j<ny)I.push(a,a+1,b,a+1,b+1,b)
   }
 }
 // Curved tapered vanes, sinews, and ridged armour splines.
 function ribbon(b,p,h,q,r,c,kind=4,flat=.55,steps=6,alt=b,rootWeight=null){
   const axis=unit(sub(q,p)),u=unit(cross(axis,Math.abs(axis[2])>.91?[0,1,0]:[0,0,1])),v=cross(axis,u);
   grid(6,steps,(f,t)=>{
     const center=lerp(lerp(p,h,t),lerp(h,q,t),t),theta=T*f;
     const w=r*(.045+.955*Math.pow(sin(PI*(.15+.85*t)),.72))*(1.14-.35*t);
     const radial=add(mul(u,cos(theta)),mul(v,sin(theta)*flat));
     const normal=add(add(mul(u,cos(theta)),mul(v,sin(theta)/flat)),mul(axis,(t-.36)*.7));
     return vertex(add(center,mul(radial,w)),normal,mul(C[c],.77+.28*t+.08*cos(theta*2)),b,kind,alt,rootWeight??(alt===b?0:t*t*(3-2*t)))
   })
 }
 function arc(b,p,rx,ry,r,c,kind=2,turn=0,n=18){
   grid(n,4,(f,t)=>{
     const a=f*T,beta=t*T,normal=[cos(a)*cos(beta),sin(a)*cos(beta),sin(beta)];
     const local=[rx*cos(a)+r*normal[0],ry*sin(a)+r*normal[1],r*normal[2]];
     const rotate=([x,y,z])=>[x,y*cos(turn)-z*sin(turn),y*sin(turn)+z*cos(turn)];
     return vertex(add(p,rotate(local)),rotate(normal),C[c],b,kind)
   })
 }
 const head=bone('head'),spine=bone('spine'),eyes=bone('eyes'),crest=bone('crest');
 for(const s of [-1,1]){
   if(id!==8&&id!==9){
     const eye=[s*R*.405,Y+.01,-R*.92-.042];
     arc(eyes,eye,.0108,.0108,.0013,2,7,0,20);
     const brow=bone('brow'+s);
     for(let j=0;j<3;j++){
       const f=j*.004;
       ribbon(brow,[s*.011,Y+.026+f,-R-.026],[s*.041,Y+.046+f,-R-.044],[s*.081,Y+.044+f,-R+.003],.0034,j===0?0:1,4,.58)
     }
     const h=bone('hand'+s),p=J[h].p;
     for(let i=-2;i<2;i++){
       const e=add(p,[(i+.5)*.021,.031-.004*Math.abs(i),-.011]);
       ribbon(h,add(p,[i*.009,.023,.04]),add(e,[0,.01,.016]),e,.0034,id===4?2:1,4,.55,5)
     }
   }
   if([0,3,5,8].includes(id)){
     const b=bone('wing'+s),tip=bone('tip'+s),p=J[b].p,q=J[tip].p;
     const edge=u=>[s*(.196+.348*u),id===8?-.105+.197*u:id===3?-.18+.45*u:-.135+.582*u*u,.195+.067*sin(u*PI)];
     if(id===8||id===3){
       grid(60,16,(f,t)=>{
         const rib=cos(T*f*10),loc=lerp(lerp(p,q,f),edge(f),t);
         loc[2]-=.022+.057*sin(PI*t)+.009*rib*sin(PI*t);
         const shade=.56+.21*t+.22*Math.pow(.5+.5*rib,6);
         return vertex(loc,[s*.36*sin(T*f*10)*sin(PI*t),-.5*cos(t*PI),-1],lerp(mul(C[5],shade),C[4],.16*Math.pow(t,6)),b,5,tip,t*t*(3-2*t))
       })
     }
     for(let j=0;j<19;j++){
       const u=j/18,a=lerp(p,q,u),c=edge(u),h=add(lerp(a,c,.52),[s*.022,.005,-.055]);
       ribbon(b,a,h,c,id===0?.021:id===5?.013:.004,j%4?2:3,2,.32,8,tip);
       if(id===0)for(let k=1;k<=4;k++){
         const v=k*.16,root=lerp(lerp(a,h,v),lerp(h,c,v),v);
         ribbon(b,root,add(root,[s*.012,-.026,0]),add(root,[s*.018,-.041,.017]),.0027,2,2,.5,3,tip,v*v*(3-2*v))
       }
     }
   }
   if(id===1||id===6){
     for(let j=0;j<13;j++){
       const t=j/12,p=[s*(.048+t*.019),Y+.014-t*.069,-.079+.013*t];
       ribbon(head,p,add(p,[s*.066,-.008,-.027]),add(p,[s*(.085-.026*t),-.025-.065*t,.015]),.009+rand()*.005,j%3?1:3,5,.42)
     }
     if(id===6)for(let j=1;j<=4;j++){
       const p=[s*(.12+.042*j),Y+.059+.005*j*j,.022*j];
       ribbon(head,p,add(p,[s*.024,.05,-.014]),add(p,[s*.006,.115+.032*sin(j*3),-.029]),.012,3,3,.82)
     }
   }
   if(id===4||id===11){
     const b=bone('arm'+s),p=J[b].p;
     for(let i=0;i<11;i++){
       const a=i*.31,f=sin(a),r=add(p,[s*(.02+.056*cos(a)),.05,-.054*f]);
       const end=add(r,[s*(.046+.04*rand()),.048+.081*rand(),-.029*f]);
       ribbon(b,r,add(r,[s*.037,.049,-.016*f]),end,.026,i%3?0:2,1,.76,5);
       ribbon(b,add(r,[0,0,-.009]),add(r,[s*.032,.045,-.033*f]),end,.0034,4,6,.68,5)
     }
   }
   if(id===7)for(let j=0;j<24;j++){
     const a=j*PI/24,p=[s*.035*sin(a),Y+.082,.026+.027*cos(a)];
     ribbon(crest,p,[s*.136*sin(a),Y+.039,.026+.094*cos(a)],[s*.207*sin(a),Y+.093,.026+.156*cos(a)],.008,j%4?2:4,j%4?2:6,.49,5)
   }
   if(id===9)for(let j=0;j<2;j++){
     const b=bone('rotor'+s+':'+j),p=J[b].p;
     for(let i=0;i<3;i++)arc(b,add(p,[0,(i-1)*.017,0]),.112+i*.006,.112+i*.006,.003,i===1?4:2,i===1?6:2,PI/2,40);
     for(let i=0;i<9;i++){
       const t=i*T/9;
       ribbon(b,p,add(p,[.071*sin(t-.4),.024,.071*cos(t-.4)]),add(p,[.112*sin(t),0,.112*cos(t)]),.017,1,2,.25)
     }
   }
   if(id===10){
     for(let j=0;j<24;j++){
       const f=j/24,p=[s*(.014+.075*f),Y-.046-.027*f,-.121+.042*f],q=[s*(.01+.081*f),Y-.21+.077*f+.015*rand(),-.163+.012*sin(j*4)];
       ribbon(bone('jaw')+.75,p,[s*(.033+.09*f),Y-.116,-.179],q,.006+rand()*.005,j%4?5:3,5,.54,8,bone('jaw'))
     }
   }
 }

 if(id===2)for(let i=0;i<8;i++)for(let j=0;j<4;j++){
   const b=bone('tail'+i+':'+j),p=J[b].p;
   for(let k=0;k<3;k++){
     const q=j===3?p:J[b+1].p,t=k/3;
     if(j===3&&k)continue;
     arc(b,add(lerp(p,q,t),[0,0,-.039*(1-[.26,.52,.655,.78][j])-.004]),.009,.011,.0024,2,2,0,9)
   }
 }
 if(id===11)for(let j=0;j<3;j++)arc(crest,[0,Y+.068,.149],.197+j*.026,.197+j*.026,.003,j===1?4:2,j===1?6:2,.28*j,48);
 if(id===0||id===5||id===9){
   const b=bone('wheel'),r=id===0?.091:.064;
   for(let j=0;j<2;j++)arc(b,[0,.103,-depth-(id===0?.113:.084)],r+(j?.007:-.007),r+(j?.007:-.007),.002,j?2:0,2,0,48)
 }
 // Attach individual guard hairs, scales, bark, cooled plates or fluted
 // shell ridges with the exact same pair of weights as their root vertex.
 const desired=[540,2200,860,640,1120,380,2050,990,1300,350,550,1020][id];
 let added=0;
 const coat=[1,6,10].includes(id),metal=[0,5,9].includes(id);
 for(let i=0;i<desired*6&&added<desired&&D.length/12<64600&&I.length<298800;i++){
   const k=(skinStart+Math.floor(rand()*(detailStart-skinStart)))*12;
   const p=D.slice(k,k+3),n=D.slice(k+3,k+6),b=D[k+9],alt=D[k+10],w=D[k+11],joint=J[b].name;
   if(/hand|foot|eyes|digits/.test(joint)||p[1]>Y-.054&&p[2]<-.035&&Math.abs(p[0])<.089)continue;
   if(id===10&&p[1]<Y-.061)continue;
   const dir=unit([.21*Math.sign(p[0])+rand()*.26-.13,-1,.19+rand()*.24]);
   const tangent=unit(sub(dir,mul(n,dot(n,dir)))),side=unit(cross(n,tangent));
   if(hypot(...side)<.9)continue;
   const length=(coat?.028:metal?.021:.016)*(.52+.95*rand()),broad=length*(coat?.11:metal?.19:.41);
   const lift=length*(coat?.43:metal?.19:.32);
   const color=mul(D.slice(k+6,k+9),.78+rand()*.46);
   const kind=coat?5:metal?2:1;
   const start=D.length/12;
   for(let j=0;j<3;j++)for(let l=-1;l<=1;l++){
     const t=j*.5,offset=l*broad*(j===1?1:j===0?.56:.025);
     const loc=add(add(add(p,mul(tangent,length*t)),mul(side,offset)),mul(n,-.0016+lift*(j===0?0:j===1?.81:1.07)-.002*Math.abs(l)*(1-t)));
     const normal=add(add(n,mul(side,l*.47)),mul(tangent,j===0?-.27:.12));
     vertex(loc,normal,mul(color,.75+.37*t+.07*(1-Math.abs(l))),b,kind,alt,w)
   }
   for(let j=0;j<2;j++)for(let l=0;l<2;l++){
     const a=start+j*3+l;I.push(a,a+3,a+1,a+1,a+3,a+4)
   }
   added++
 }
 if(D.length/12>65535||I.length>300000)throw Error('capacity '+id+' '+D.length/12+' '+I.length);
 const close=G.closeDetails({data:new Float32Array(D),indices:new Uint16Array(I),detailStart,joints:J},id);
 return {name,m,D:close.data,I:close.indices,J,skinStart,detailStart,skinIndex,detailIndex,added}
}

function pack(G,model,id){
 const {name,m,D,I,J,skinStart,detailStart,skinIndex,detailIndex}=model,N=D.length/12;
 const root={asset:{version:'2.0',generator:'Pawtopia Grand Prix • Guardian Studio'.replace('•','-')},scene:0,scenes:[{name,nodes:[0,J.length]}],nodes:[],skins:[],meshes:[],materials:[],animations:[],bufferViews:[],accessors:[],buffers:[],extras:{id,revision:75,heroDetails:79,anatomy:82,skinStart,detailStart,skinIndex,detailIndex,releaseSeconds:.54}};
 const chunks=[];let len=0;
 function accessor(a,type,size,info={},target=0){
   const view={buffer:0,byteOffset:len,byteLength:a.byteLength};if(target)view.target=target;
   const access={bufferView:root.bufferViews.length,componentType:a instanceof Uint16Array?5123:a instanceof Float32Array?5126:5121,count:a.length/size,type,...info};
   chunks.push(new Uint8Array(a.buffer,a.byteOffset,a.byteLength));len=(len+a.byteLength+3)&~3;
   root.bufferViews.push(view);return root.accessors.push(access)-1
 }
 const xyz=new Float32Array(N*3),norm=new Float32Array(N*3),color=new Uint8Array(N*4),joint=new Uint8Array(N*4),weights=new Uint8Array(N*4),info=new Uint8Array(N*4),min=[1,1,1],max=[-1,-1,-1];
 for(let i=0;i<N;i++){
   let k=i*12,a=D[k+9]|0,b=D[k+10]|0;
   if(!J[a]||!J[b])throw Error('bone index '+i);
   const w=a===b?0:Math.round(255*D[k+11]);
   joint[4*i]=w===255?b:a;joint[4*i+1]=w&&w!==255?b:0;
   weights[4*i+1]=w===255?0:w;weights[4*i]=255-weights[4*i+1];
   info[i*4]=Math.round((D[k+9]-a)*8);info[i*4+1]=Math.round((D[k+10]-b)*16);
   const l=Math.hypot(D[k+3],D[k+4],D[k+5]);
   for(let d=0;d<3;d++){
     const x=xyz[3*i+d]=D[k+d];
     min[d]=Math.min(min[d],x);max[d]=Math.max(max[d],x);
     norm[3*i+d]=l?D[k+3+d]/l:+(d===1);
     color[i*4+d]=Math.round(255*Math.min(1,Math.max(0,D[k+6+d])))
   }
   color[i*4+3]=255
 }
 const att={POSITION:accessor(xyz,'VEC3',3,{min,max},34962),NORMAL:accessor(norm,'VEC3',3,{},34962),COLOR_0:accessor(color,'VEC4',4,{normalized:true},34962),JOINTS_0:accessor(joint,'VEC4',4,{},34962),WEIGHTS_0:accessor(weights,'VEC4',4,{normalized:true},34962),_SURFACE:accessor(info,'VEC4',4,{},34962)};
 const metal=[0,5,9].includes(id),rough=[.38,.78,.27,.24,.86,.32,.71,.91,.18,.27,.54,.64][id];
 for(const [part,metallicFactor,roughnessFactor] of [['Hide',metal?.64:.035,rough],['Rim',.82,.28],['Inlay',.15,.24],['Fibre',.025,.83]]){
   const material={name:name+' / '+part,doubleSided:true,pbrMetallicRoughness:{metallicFactor,roughnessFactor}};
   if(part==='Inlay')material.emissiveFactor=G.palette[id][4].map(x=>x*.39);
   root.materials.push(material)
 }
 const primitives=[];
 function segment(from,to){
   const groups=[[],[],[],[]];
   for(let i=from;i<to;i+=3){
     const tag=info[I[i]*4+1],group=tag===6?2:tag===2?1:tag===5?3:0;
     groups[group].push(I[i],I[i+1],I[i+2])
   }
   groups.forEach((g,material)=>{if(g.length)primitives.push({attributes:att,material,indices:accessor(new Uint16Array(g),'SCALAR',1,{},34963)})})
 }
 segment(0,skinIndex);segment(skinIndex,detailIndex);segment(detailIndex,I.length);
 root.meshes.push({name,primitives});
 const invBind=new Float32Array(J.length*16),diff=(a,b)=>a.map((x,i)=>x-b[i]);
 for(let i=0;i<J.length;i++){
   const j=J[i],node={name:j.name,translation:j.parent<0?j.p:diff(j.p,J[j.parent].p)};
   const children=J.map((v,k)=>v.parent===i?k:-1).filter(k=>k>=0);
   if(children.length)node.children=children;
   root.nodes.push(node);invBind.set([1,0,0,0,0,1,0,0,0,0,1,0,...j.p.map(x=>-x),1],i*16)
 }
 root.nodes.push({mesh:0,skin:0,name});
 root.skins.push({name:name+' skeleton',skeleton:0,joints:J.map((_,i)=>i),inverseBindMatrices:accessor(invBind,'MAT4',16)});
 // Convert the game's bind-space skin transforms back into local TRS curves.
 function clip(label,frames,seconds,action,attack=null){
   const track=J.map(()=>({translation:[],rotation:[]})),time=new Float32Array(frames+1);
   for(let i=0;i<=frames;i++){
     const t=seconds*i/frames;time[i]=t;
     const a={attack,x:0,y:123,z:0,size:260,phase:action?1.3:t/seconds*Math.PI*2,weight:action?.43:1,lift:0};
     G.animate(m,id,a,0,action?t:id===9?i/frames*Math.PI*4/9:t,action?t:99,0,0,0,()=>0,false);
     J.forEach((j,k)=>{
       const parent=J[j.parent],p=G.local(j,j.p);
       let rot=parent?G.product(G.inv(parent.q),j.q):j.q;
       let trans=parent?diff(G.rotate(G.inv(parent.q),diff(p,parent.v)),parent.p):p;
       const data=track[k];
       if(!action&&i>frames*.76){
         const u=(i/frames-.76)/.24,f=u*u*(3-2*u);
         const sign=rot.reduce((v,x,d)=>v+x*data.rotation[d],0)<0?-1:1;
         const q=rot.map((x,d)=>x*(1-f)+sign*data.rotation[d]*f);
         rot=q.map(x=>x/Math.hypot(...q));
         trans=trans.map((x,d)=>x*(1-f)+data.translation[d]*f)
       }
       if(i>0&&rot.reduce((v,x,d)=>v+x*data.rotation[(i-1)*4+d],0)<0)rot=rot.map(x=>-x);
       data.rotation.push(...rot);data.translation.push(...trans)
     })
   }
   const input=accessor(time,'SCALAR',1,{min:[0],max:[time[frames]]}),clip={name:label,channels:[],samplers:[],extras:{attack}};
   track.forEach((item,node)=>{for(const path of ['translation','rotation']){
     const a=item[path],rot=path==='rotation',size=rot?4:3;
     if(a.every((x,i)=>Math.abs(x-(rot?[0,0,0,1]:root.nodes[node].translation)[i%size])<.000001))continue;
     if(!a.every(Number.isFinite))throw Error('bad animation');
     clip.channels.push({sampler:clip.samplers.length,target:{node,path}});
     clip.samplers.push({input,output:accessor(new Float32Array(a),rot?'VEC4':'VEC3',size),interpolation:'LINEAR'})
   }});
   root.animations.push(clip)
 }
 clip('Pursuit',40,1.6,false);clip('Cast',50,1.5,true);
 for(const [label,style] of motionBank[id])clip(label,60,1.8,true,style);
 root.buffers=[{byteLength:len}];let json=JSON.stringify(root);while(json.length%4)json+=' ';
 const bytes=new Uint8Array(28+json.length+len);
 new Uint32Array(bytes.buffer,0,5).set([0x46546c67,2,bytes.length,json.length,0x4e4f534a]);
 for(let i=0;i<json.length;i++)bytes[20+i]=json.charCodeAt(i);
 new Uint32Array(bytes.buffer,20+json.length,2).set([len,0x004e4942]);
 chunks.forEach((v,i)=>bytes.set(v,28+json.length+root.bufferViews[i].byteOffset));
 return bytes.buffer
}

function audit(G,id,buf){
 const check=(x,e)=>{if(!x)throw Error(id+' '+e)};
 const original=G.sculpt(id,1),body=G.decodeBody(buf,id);
 const start=20+new DataView(buf).getUint32(12,true),doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,start-20)));
 const read=i=>{const a=doc.accessors[i],v=doc.bufferViews[a.bufferView];return new Float32Array(buf,start+8+v.byteOffset,v.byteLength/4)};
 G.bodies.set(id,body);let max=0,jump=0;
 for(let t=0;t<5;t++){
   let m=G.sculpt(id,t);
   check(m.data.length/12<=65535&&m.indices.length<=300000&&m.data.every(Number.isFinite)&&m.indices.every(i=>i<m.data.length/12),'mesh');
   check(m.joints.every((j,i)=>j.name===original.joints[i].name&&j.parent===original.joints[i].parent&&Math.hypot(...j.p.map((v,d)=>v-original.joints[i].p[d]))<1e-6),'rig');
   const terrain=(x,z)=>Math.sin(x*.041)*3+Math.cos(z*.003)*4;
   for(let age of [0,.18,.33,.539,.54,.59,.95,1.3,3]){
     const args=[id,{x:0,y:123,z:0,size:260,phase:age*4.1,weight:1,contact:(p,x,z)=>({x:x*260,z:z*260,face:.2})},.2,age,age,.35,0,.24,terrain,false];
     const a=G.animate(m,...args),b=G.animate(original,...args);
     jump=Math.max(jump,Math.hypot(...a.map((x,k)=>x-b[k])));
     check(m.pose.every(Number.isFinite)&&jump<.001,'pose');
   }
 }
 for(const clip of doc.animations){
   const channels=clip.channels.map(c=>({...c.target,values:read(clip.samplers[c.sampler].output)}));
   const time=read(clip.samplers[0].input),action=clip.name!=='Pursuit';
   for(let frame=0;frame<time.length;frame++){
     const second=time[frame],loc=doc.nodes.map(n=>({rotation:[0,0,0,1],translation:n.translation}));
     for(const c of channels){
       const l=c.path==='rotation'?4:3,v=Array.from(c.values.subarray(frame*l,frame*l+l));
       check(v.every(Number.isFinite)&&(l===3||Math.abs(Math.hypot(...v)-1)<.00001),'animation');
       if(!action&&frame===time.length-1)check(Math.min(...[1,-1].map(s=>Math.hypot(...v.map((x,i)=>x-s*c.values[i]))))<1e-5,'loop');
       loc[c.node][c.path]=v
     }
     if(!action)continue;
     G.animate(original,id,{attack:clip.extras?.attack,x:0,y:123,z:0,size:260,phase:1.3,weight:.43,lift:0},0,second,second,0,0,0,()=>0,false);
     original.joints.forEach((j,i)=>{
       const q=loc[i],parent=loc[j.parent];q.p=parent?G.rotate(parent.q,q.translation).map((v,d)=>v+parent.p[d]):q.translation;q.q=parent?G.product(parent.q,q.rotation):q.rotation;
       const expected=G.local(j,j.p);
       max=Math.max(max,Math.hypot(...q.p.map((x,d)=>x-expected[d])));
     })
   }
 }
 check(max<.0001,'animation mismatch '+max);
 return [id,body.full.data.length/12,body.full.indices.length/3,body.names.length,max,jump]
}

const read=file=>Uint8Array.from(fs.readFileSync(file)).buffer;
for(let id=0;id<12;id++){
 const path='assets/guardians/rig-'+id+'.glb';
 rig.bodies.clear();
 rig.bodies.set(id,rig.decodeBody(read('assets/guardians/body-'+id+'.glb'),id));
 const verify=process.argv.includes('--verify');
 const bytes=verify?read(path):pack(rig,buildGuardian(rig,id),id);
 const [i,vertices,faces,bones,clipError,releaseError]=audit(rig,id,bytes);
 if(!verify)fs.writeFileSync(path,new Uint8Array(bytes));
 console.log({i,vertices,faces,bones,clipError,releaseError})
}
