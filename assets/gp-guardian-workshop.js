// Guardian workshop. Bind-space measurements are fractions of loop height.
// Front is -Z. A mesh carries two joint indices and a blend weight per vertex.
const GuardianWorkshop=(()=>{
'use strict';
const {sin,cos,PI,hypot,atan2}=Math,T=2*PI,sat=x=>Math.max(0,Math.min(1,x)),ease=x=>sat(x)**2*(3-2*sat(x));
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,f)=>a.map(x=>x*f),cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a],unit=a=>mul(a,1/(hypot(...a)||1));
const palette=[
 '43251a b96b28 f9c361 ffe49b ff9306 40271d',
 'b04876 fff0ec e7aa9c fff8e4 ff479f ec78ab',
 '072b35 16665e bc925c 81e3c4 19ffe0 17656e',
 '241335 583975 d4a6ff f4dfff d661ff 864ae3',
 '2c1519 553233 a47658 ffd96a ff5b0b a9290c',
 '102058 2645a0 f8b740 ffffaa ffcd20 2241a3',
 '274678 a9d2ed 4cabe7 f3ffff 81faff d7effd',
 '34271a 745740 9aab45 e8ffa7 caff50 50803d',
 '0e1646 173e8a 4facf8 c1edff 40cbff 28529d',
 '18132a 413957 a76898 ffe5ff ff238c 9b2774',
 '382946 bb7652 eab249 fff7d3 8beaff fff0da',
 '241842 644a86 d58b55 f0cbff d896ff 9854ca'
].map(row=>row.split(' ').map(c=>[0,2,4].map(i=>parseInt(c.slice(i,i+2),16)/255)));
const wings=[0,3,5,8,9],ground=[1,4,5,6,7,10],right=[0,1,3,5,7],form=[
 [.171,.13,.108,.27],[.134,.114,.093,.30],[.195,.14,.117,.28],[.142,.117,.10,.275],
 [.21,.154,.096,.32],[.15,.114,.088,.26],[.19,.13,.097,.286],[.172,.137,.096,.28],
 [.255,.115,.075,.205],[.14,.128,.097,.14],[.179,.127,.096,.298],[.188,.136,.11,.32]];
// GLB 2.0 bodies use the same bind space and joint order as the accessory rig.
const bodies=new Map(),pending=new Map();
// Shape the continuous skin once, before generating the distance tiers.
// Project smoothing along the surface normal so uneven triangle density
// cannot drag a joint or slide the skin across its attachment.
function finishBody(data,indices,id){
 const size=data.length/12,delta=new Float32Array(size),count=new Uint16Array(size);
 const [width,depth]=form[id],organic=id!==8&&id!==9;
 const bell=x=>Math.exp(-x*x);
 function contours(k){
   const x=Math.abs(data[k]),y=data[k+1],z=data[k+2],u=x/width;
   if(!organic){
     if(id===9)return 0;
     return .012*bell((x-.12)/.08)*bell((z+.02)/.15)-.006*bell((x-.21)/.05);
   }
   const front=ease(.5-z/depth),back=1-front;
   // Collarbone, breast, sternum, flank, shoulder blade and lumbar groove.
   const trunk=.009*bell((y-.109+.024*u)/.058)*bell((u-.45)/.39)*front
      -.004*bell(x/.021)*bell((y-.075)/.098)
      +.008*bell((y-.163+.019*u)/.017)*bell((u-.47)/.41)*front
      +.012*back*bell((u-.57)/.31)*bell((y-.105)/.086)
      -.009*bell((y+.049)/.058)*bell((u-.6)/.34)
      +.006*bell((y+.115)/.041)*bell((u-.54)/.38);
   const shoulder=.013*bell((x-width)/.059)*bell((y-.129)/.062);
   const upper=.008*bell((x-width-.044)/.056)*bell((y-.057)/.049);
   const lower=.007*bell((x-width-.094)/.046)*bell((y+.064)/.044)
       -.004*bell((x-width-.11)/.045)*bell((y+.119)/.024);
   let leg=0;
   if((ground.includes(id)||id===11)&&id!==5){
     leg=bell((x-.089)/.064)*(.013*bell((y+.201)/.066)*front
       +.016*bell((y+.333)/.054)*back-.005*bell((y+.4)/.03)
       +.005*bell((y+.277)/.024)*front);
   }
   const axilla=.009*bell((y-.072)/.03)*bell((u-.76)/.25)*front;
   const flank=.008*bell((u-.48)/.26)*bell((y+.017)/.084);
   const haunch=.009*bell((x-.074)/.061)*bell((y+.14)/.056)*back;
   const wrist=-.005*bell((x-width-.106)/.043)*bell((y+.102)/.028);
   return (trunk+shoulder+upper+lower+leg+axilla+flank+haunch+wrist)*[.59,.74,.5,.68,1.15,.52,.82,.94,0,0,1.08,1][id]
 }
 function laplace(){
   delta.fill(0);count.fill(0);
   for(let t=0;t<indices.length;t+=3)for(let a=0;a<3;a++){
     const i=indices[t+a],k=i*12,b=indices[t+(a+1)%3]*12,c=indices[t+(a+2)%3]*12;
     for(let d=0;d<3;d++)delta[i]+=(data[b+d]+data[c+d]-2*data[k+d])*data[k+3+d];
     count[i]+=2
   }
   for(let i=0;i<size;i++)delta[i]/=count[i]||1
 }
 for(const strength of [.54,.41,-.27,.39]){
   laplace();
   for(let i=0,k=0;i<size;i++,k+=12){
     const move=strength*Math.max(-.003,Math.min(.003,delta[i]))+(strength===.54?contours(k):0);
     for(let d=0;d<3;d++)data[k+d]+=move*data[k+3+d]
   }
 }
 // Area-weighted normals. Orient each face using the original gradient.
 const normals=new Float32Array(size*3);
 for(let t=0;t<indices.length;t+=3){
   const a=indices[t]*12,b=indices[t+1]*12,c=indices[t+2]*12;
   const x=data[b]-data[a],y=data[b+1]-data[a+1],z=data[b+2]-data[a+2];
   const u=data[c]-data[a],v=data[c+1]-data[a+1],w=data[c+2]-data[a+2];
   const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u;
   const sign=nx*data[a+3]+ny*data[a+4]+nz*data[a+5]<0?-1:1;
   for(let j=t;j<t+3;j++){
     const k=indices[j]*3;
     normals[k]+=sign*nx;normals[k+1]+=sign*ny;normals[k+2]+=sign*nz
   }
 }
 for(let i=0,k=0;i<size;i++,k+=12){
   const j=i*3,len=hypot(normals[j],normals[j+1],normals[j+2])||1;
   let l=0;
   for(let d=0;d<3;d++){
     const v=data[k+3+d]=.38*data[k+3+d]+.62*normals[j+d]/len;l+=v*v
   }
   for(let d=0;d<3;d++)data[k+3+d]/=Math.sqrt(l)||1
 }
 laplace();
 for(let i=0,k=0;i<size;i++,k+=12){
   const recess=sat(delta[i]*410);
   for(let d=6;d<9;d++)data[k+d]*=1-.32*recess
 }
}
function decodeBody(bytes,id){
 const header=new DataView(bytes),u=i=>header.getUint32(i,true),start=28+u(12);
 if(u(0)!==0x46546c67||u(4)!==2||u(8)!==bytes.byteLength||u(16)!==0x4e4f534a||u(start-4)!==0x004e4942)throw Error('Guardian GLB header');
 const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,u(12))));
 if(![70,75].includes(doc.extras.revision)||doc.extras.id!==id)throw Error('Guardian GLB revision');
 const prim=doc.meshes[0].primitives[0],read=(i,Type)=>{
   const v=doc.bufferViews[doc.accessors[i].bufferView];
   return new Type(bytes,start+v.byteOffset,v.byteLength/Type.BYTES_PER_ELEMENT)
 };
 const at=prim.attributes,p=read(at.POSITION,Float32Array),n=read(at.NORMAL,Float32Array),c=read(at.COLOR_0,Uint8Array),j=read(at.JOINTS_0,Uint8Array),w=read(at.WEIGHTS_0,Uint8Array);
 const full=doc.extras.revision===75,tags=full?read(at._SURFACE,Uint8Array):null;
 const parts=doc.meshes[0].primitives.map(part=>read(part.indices,Uint16Array));
 const data=new Float32Array(p.length*4),indices=new Uint16Array(parts.reduce((a,v)=>a+v.length,0));
 let cursor=0;for(const v of parts){indices.set(v,cursor);cursor+=v.length}
 const names=doc.skins[0].joints.map(i=>doc.nodes[i].name);
 if(p.length!==n.length||!indices.every(i=>i<p.length/3)||!p.every(Number.isFinite)||!n.every(Number.isFinite))throw Error('Guardian mesh');
 for(let i=0;i<p.length/3;i++){
   const k=i*12;
   for(let d=0;d<3;d++){data[k+d]=p[i*3+d];data[k+d+3]=n[i*3+d];data[k+d+6]=c[i*4+d]/255}
   if(j[i*4]>=names.length||j[i*4+1]>=names.length||w[i*4]+w[i*4+1]!==255)throw Error('Guardian skin weights');
   data[k+9]=j[i*4]+(full?tags[i*4]/8:0);data[k+10]=j[i*4+1]+(full?tags[i*4+1]/16:0);data[k+11]=w[i*4+1]/255
 }
 if(full){
   const {skinStart,detailStart,skinIndex,detailIndex}=doc.extras;
   const joints=doc.skins[0].joints.map((i,k)=>({name:names[k],parent:-1,p:doc.nodes[i].translation.slice()}));
   for(let i=0;i<joints.length;i++)for(const child of doc.nodes[i].children||[]){
     if(child<=i||child>=joints.length)throw Error('Guardian hierarchy');
     joints[child].parent=i;
     joints[child].p=add(joints[i].p,joints[child].p)
   }
   if(joints.length>56||joints.some((j,i)=>i&&j.parent<0||!j.p.every(Number.isFinite))||
      !(skinStart<detailStart&&detailStart<data.length/12&&skinIndex<detailIndex&&detailIndex<=indices.length)||
      indices.length>300000||!doc.animations?.some(c=>c.name==='Cast'))throw Error('Guardian rig');
   const reduced=indices.slice(skinIndex,detailIndex);
   if(!reduced.every(i=>i>=skinStart&&i<detailStart))throw Error('Guardian body range');
   for(let i=0;i<reduced.length;i++)reduced[i]-=skinStart;
   return {data:data.subarray(skinStart*12,detailStart*12),indices:reduced,names,
     full:{data,indices,joints,detailStart,detailIndex,enhanced:doc.extras.heroDetails===79}}
 }
 finishBody(data,indices,id);
 return {data,indices,names:doc.skins[0].joints.map(i=>doc.nodes[i].name)}
}
function preload(id){
 if(bodies.has(id))return Promise.resolve(true);
 if(pending.has(id))return pending.get(id);
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),16000);
 const load=async path=>{
   const response=await fetch(path,{signal:controller.signal});
   if(!response.ok)throw Error('HTTP '+response.status);
   return decodeBody(await response.arrayBuffer(),id)
 };
 const job=load('assets/guardians/rig-'+id+'.glb?v=82')
   .catch(err=>{
     if(controller.signal.aborted)throw err;
     console.warn('Guardian using base skin',id,err.message);
     return load('assets/guardians/body-'+id+'.glb?v=70')
   }).then(body=>{
     bodies.set(id,body);
     const capacity=typeof navigator!=='undefined'&&navigator.deviceMemory<=4?2:3;
     if(bodies.size>capacity)bodies.delete([...bodies.keys()].find(key=>key!==previous&&key!==id));
     return true
   }).catch(e=>{console.warn('Using local guardian geometry',id,e.message);return false})
   .finally(()=>{clearTimeout(timer);pending.delete(id)});
 pending.set(id,job);return job
}
function bodyTier(body,lod){
 if(lod>1)return body;
 const tier=lod?'medium':'far';
 if(body[tier])return body[tier];
 const scale=lod?74:39,counts=[],influence=[];
 const map=new Map(),remap=[],data=[],idx=[];
 for(let k=0;k<body.data.length;k+=12){
   const v=body.data,key=Math.round(v[k]*scale)*16384+Math.round(v[k+1]*scale)*128+Math.round(v[k+2]*scale);
   if(!map.has(key)){map.set(key,data.length/12);counts.push(0);influence.push(new Map());for(let j=0;j<12;j++)data.push(0)}
   const i=map.get(key),weights=influence[i];counts[i]++;remap.push(i);
   for(let j=0;j<9;j++)data[i*12+j]+=v[k+j];
   for(let j=0;j<2;j++){
     const b=v[k+9+j];weights.set(b,(weights.get(b)||0)+(j?v[k+11]:1-v[k+11]))
   }
 }
 for(let i=0;i<counts.length;i++){
   const k=i*12;
   for(let j=0;j<9;j++)data[k+j]/=counts[i];
   const l=hypot(...data.slice(k+3,k+6))||1;
   for(let j=3;j<6;j++)data[k+j]/=l;
   const [a,b]=[...influence[i]].sort((a,b)=>b[1]-a[1]);
   data[k+9]=a[0];data[k+10]=b?b[0]:a[0];data[k+11]=b?b[1]/(a[1]+b[1]):0;
 }
 for(let i=0;i<body.indices.length;i+=3){
   const a=remap[body.indices[i]],b=remap[body.indices[i+1]],c=remap[body.indices[i+2]];
   if(a!==b&&b!==c&&a!==c)idx.push(a,b,c)
 }
 return body[tier]={data:new Float32Array(data),indices:new Uint16Array(idx)}
}
// Refine shared curved edges with a tangent-plane midpoint. Both adjacent
// faces split the same edge, including at the boundary of the detail budget.
function closeSkin(body,room){
 const d=body.data,faces=body.indices,edges=new Map(),points=[],tri=[];
 const key=(a,b)=>Math.min(a,b)*65536+Math.max(a,b);
 const limit=Math.min(room,12000);
 if(limit<=0)return body;
 function mid(a,b){
   const code=key(a,b);
   if(edges.has(code))return edges.get(code);
   if(edges.size>=limit)return -1;
   const i=a*12,j=b*12;
   if(d[i+9]!==d[j+9]||d[i+10]!==d[j+10])return -1;
   let dot=0,da=0,db=0;
   for(let k=0;k<3;k++){
     dot+=d[i+k+3]*d[j+k+3];
     da+=(d[j+k]-d[i+k])*d[i+k+3];
     db+=(d[j+k]-d[i+k])*d[j+k+3]
   }
   if(dot>.985||dot<.12)return -1;
   const index=(d.length+points.length)/12;
   edges.set(code,index);
   for(let k=0;k<3;k++)points.push((d[i+k]+d[j+k])*.5+(db*d[j+k+3]-da*d[i+k+3])*.125);
   for(let k=3;k<6;k++)points.push((d[i+k]+d[j+k])/Math.sqrt(2+2*dot));
   for(let k=6;k<12;k++)points.push((d[i+k]+d[j+k])*.5);
   return index
 }
 for(let i=0;i<faces.length;i+=3){
   let a=faces[i],b=faces[i+1],c=faces[i+2],u=mid(a,b),v=mid(b,c),w=mid(c,a);
   if(u<0&&v<0&&w<0){tri.push(a,b,c);continue}
   if(u>=0&&v>=0&&w>=0){tri.push(a,u,w,u,b,v,w,v,c,u,v,w);continue}
   while(u<0||w>=0){[a,b,c]=[b,c,a];[u,v,w]=[v,w,u]}
   if(v<0)tri.push(a,u,c,u,b,c);
   else tri.push(a,u,c,u,b,v,u,v,c)
 }
 const data=new Float32Array(d.length+points.length);
 data.set(d);data.set(points,d.length);
 return {data,indices:new Uint16Array(tri)}
}
// Add close-range features to the existing indexed skin without changing its skeleton.
// This pass runs once per GPU mesh and never edits the downloaded bind pose.
function closeDetails(src,id){
 const {joints}=src,[width,depth,R,Y]=form[id],C=palette[id],extra=[],faces=[];
 const start=src.data.length/12;
 function ell(name,center,radius,color,material,digit=0,N=7,M=4,tilt=0){
   const bone=joints.findIndex(j=>j.name===name);
   if(bone<0)return;
   const base=start+extra.length/12,ct=cos(tilt),st=sin(tilt);
   for(let y=0;y<=M;y++)for(let x=0;x<N;x++){
     const a=T*x/N,b=PI*y/M,u=sin(b)*cos(a),v=cos(b),w=sin(b)*sin(a);
     const X=u*radius[0],V=v*radius[1],Z=w*radius[2];
     const normal=unit([u/radius[0],v/radius[1],w/radius[2]]);
     extra.push(center[0]+X,center[1]+ct*V-st*Z,center[2]+st*V+ct*Z,
       normal[0],ct*normal[1]-st*normal[2],st*normal[1]+ct*normal[2],...color,bone+digit/8,bone+material/16,0);
     if(y<M){
       const i=base+y*N+x,k=base+y*N+(x+1)%N;
       if(y)faces.push(i,k,i+N);
       if(y<M-1)faces.push(k,k+N,i+N)
     }
   }
 }
 for(const s of [-1,1]){
   const hand=joints.find(j=>j.name==='hand'+s);
   if(hand)for(let j=-2;j<2;j++){
     const which=(j===(s===1?-2:1)?'index':'digits')+s;
     const knuckle=add(hand.p,[(j+.5)*.021,.004-.005*Math.abs(j),-.014]);
     const tip=add(knuckle,[j*.006,-.03,-.053+.004*Math.abs(j)]);
     ell(which,add(knuckle,[j*.002,.007,-.012]),[.010,.007,.011],C[1],1,j+3,6,3);
     ell(which,add(tip,[0,.006,-.005]),[.0068,.0034,.010],id===10?[.72,.48,.38]:C[2],id===10?1:2,j+3,6,3,-.43)
   }
   const eye=id===8?[s*.087,.177,-.133]:[s*R*.405,Y+.01,-R*.92-.043];
   if(id!==9)ell(id===8?'head':'eyes',eye,[.012,.011,.005],C[4],7,0,12,5);
   if(id===1||id===6||id===10){
     const d=id===10?.12:.145;
     ell('jaw',[s*.012,Y-.059,-d+.001],[.015,.005,.008],[.47,.095,.085],1);
     ell('head',[s*.014,Y-.041,-d],[.005,.003,.004],C[0],1)
   }
   if(id===0||id===5)for(let k=0;k<5;k++)
     ell('wing'+s,[s*(.138+.042*k),.186+.043*k,.057],[.009,.012,.009],C[2],2);
   if(id===9)for(let k=0;k<8;k++){
     const a=T*k/8;
     ell('rotor'+s+':0',[s*.257+.086*cos(a),.25,.044+.086*sin(a)],[.011,.012,.011],C[k%2?2:4],k%2?2:6)
   }
   if(id===2)for(let k=0;k<5;k++)ell('head',[s*(.086+.005*k),Y+.01*k,-.055],[.006,.008,.006],C[3],3);
   if(id===4||id===7||id===11)for(let k=0;k<5;k++)
     ell('arm'+s,[s*(width+.009+.013*k),.218-.004*k,-.014],[.015,.019+.012*sin(k*2),.021],C[k%3===0?2:1],k%3===0?2:1);
   if(id===3||id===8)for(let k=0;k<4;k++)
     ell('wing'+s,[s*(.119+k*.044),.15+k*(id===3?.045:.006),.04],[.014,.021,.013],C[5],5)
 }
 if([1,3,6,10].includes(id))ell('jaw',[0,Y-.056,id===1||id===6?-.145:-.12],[.017,.004,.008],[.64,.174,.172],1);
 if(start+extra.length/12>65535)throw Error('Close detail capacity '+id);
 const data=new Float32Array(src.data.length+extra.length),indices=new Uint16Array(src.indices.length+faces.length);
 data.set(src.data);data.set(extra,src.data.length);indices.set(src.indices);indices.set(faces,src.indices.length);
 // Shape the clavicle, deltoid, knee and paired back muscles on the continuous skin.
 const bell=x=>Math.exp(-x*x),strength=[.38,.64,.78,.48,.98,.32,.7,.91,.28,0,1,.8][id];
 for(let i=0;i<src.detailStart*12;i+=12){
   const x=Math.abs(data[i]),y=data[i+1],z=data[i+2],part=Math.floor(data[i+9]);
   if(y>.207||y<-.412||x>width+.18||!strength||part>1&&part<9)continue;
   const shoulder=bell((x-width)/.072)*bell((y-.139)/.064);
   const collar=bell((y-.122-.17*x)/.013)*bell((x-.082)/.073)*ease(-z/depth);
   const back=bell((x-.067)/.047)*bell((y-.052)/.117)*ease(z/depth);
   const knee=bell((y+.282)/.029)*bell((x-.091)/.046)*ease(-z/.064);
   // Paired masses separated by a shallow sternum and spinal groove.
   const front=ease(-z/depth),rear=ease(z/depth);
   const pec=bell((x-width*.43)/(.37*width))*bell((y-.077+x*.13)/.048);
   const lower=bell((x-.04)/.029)*bell((y+.033)/.077);
   const shoulderBlade=bell((x-.077+.19*y)/.043)*bell((y-.109)/.063);
   const groove=bell(x/.012)*bell((y-.039)/.133);
   const flank=bell((x-width*.68)/.035)*bell((y+.013)/.074);
   const chest=[.42,.58,.21,.52,.93,.44,.79,.62,.15,0,1,.82][id];
   const delta=strength*(.006*shoulder+.0045*collar+.006*back+.005*knee+
     front*(.009*pec+.004*lower*(.72+.28*cos(155*y))+.0035*flank)*chest+
     rear*.008*shoulderBlade-.0035*groove*(front+rear));
   // Redistribute two-bone influences without changing joint or material tags.
   const weight=data[i+11];
   if(weight>0&&weight<1&&Math.floor(data[i+10])!==part)
     data[i+11]=weight+.29*(ease(weight)-weight);
   for(let d=0;d<3;d++)data[i+d]+=delta*data[i+d+3]
 }
 return {data,indices,joints}
}
function sculpt(id,lod,refine=true){
 const body=bodies.get(id);
 if(body?.full&&lod>=2){
   const {data,indices,joints}=body.full.enhanced?body.full:closeDetails(body.full,id);
   // Pose state belongs to this draw cache, independent of the immutable bind pose.
   return {data,indices,joints:joints.map(({name,parent,p})=>({name,parent,p})),side:right.includes(id)?1:-1,imported:true,complete:true}
 }
 const data=[],indices=[],joints=[],C=palette[id],fine=lod>=2,mid=lod>0,N=[7,11,15,19,26][lod]+(lod===4&&[0,4,6,9,10,11].includes(id)?3:0),M=[4,7,9,12,17][lod]+(lod===4&&[0,4,6,9,10,11].includes(id)?2:0);
 const [width,depth,R,Y]=form[id],drone=id===9,manta=id===8,side=right.includes(id)?1:-1;
 const bone=(name,parent,p)=>{joints.push({name,parent,p});return joints.length-1};
 const root=bone('hips',-1,[0,-.137,0]),spine=bone('spine',root,[0,-.07,0]),head=bone('head',spine,[0,Y-.074,0]),jaw=bone('jaw',head,[0,Y-R*.27,-R*.6]),eyes=bone('eyes',head,[0,Y,-R]);
 function surface(n,m,point,c,b,r=0,alt=b,blend=0){
   const base=data.length/12;
   // Keep material IDs constant on each primitive, including the moving details.
   const name=joints[b].name;
   const kind=name==='eyes'?7:c===4?6:c===2?2:c===3?3:c===5?5:c===0?1:4;
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
     const [p,v]=point(i/n*T,j/m),k=base+j*(n+1)+i;
     data.push(...p,...v,...C[c],b,alt+kind/16,typeof blend==='function'?blend(j/m):blend);
     if(i<n&&j<m)indices.push(k,k+1,k+n+1,k+n+1,k+1,k+n+2)
   }
 }
 function oval(b,p,r,c,n=N,m=M){
   surface(n,m,(a,t)=>{let f=sin(t*PI),v=[cos(a)*f,cos(t*PI),sin(a)*f];return [v.map((x,i)=>p[i]+x*r[i]),unit(v.map((x,i)=>x/r[i]))]},c,b)
 }
 function limb(b,p,q,w,d,c,n=[6,8,10,12,14][lod],other=b){
   const axis=sub(q,p),axisN=unit(axis),u=unit(cross(axisN,Math.abs(axisN[1])>.95?[1,0,0]:[0,1,0])),v=cross(axisN,u);
   surface(n,other===b?1:4,(a,t)=>{
     const radial=add(mul(u,cos(a)),mul(v,sin(a)));
     return [add(add(p,mul(axis,t)),mul(radial,w+(d-w)*t)),unit(add(radial,mul(axisN,(w-d)/(hypot(...axis)||1))))];
   },c,b,0,other,t=>ease(t))
 }
 function ring(b,p,r,t,c,flat=false){
   surface(N*2,[3,4,5,8,11][lod],(a,f)=>{const g=f*T,v=[cos(a)*cos(g),sin(a)*cos(g),sin(g)],o=[r*cos(a),r*sin(a),0];
     if(flat){v.push(v.splice(1,1)[0]);o.push(o.splice(1,1)[0])}return [add(p,add(o,mul(v,t))),v]},c,b)
 }
 const dot=(b,p,r,c)=>oval(b,p,[r,r,r],c,[4,5,7,11,15][lod],[3,4,5,7,9][lod]);
 const blade=(b,p,q,w,c)=>limb(b,p,q,w,.0006,c,[5,7,8,9,10][lod]);
 const both=fn=>{fn(-1);fn(1)};
 // Sweep a curved, tapered section with elliptical cross sections.
 function sweep(b,p,h,q,rx,ry,c,segments=6){
   const axis=unit(sub(q,p)),u=unit(cross(axis,Math.abs(axis[2])<.92?[0,0,1]:[0,1,0])),v=cross(axis,u);
   surface(fine?10:6,segments,(a,t)=>{
     const center=add(add(mul(p,(1-t)**2),mul(h,2*t*(1-t))),mul(q,t*t));
     const radius=.025+Math.pow(sin(Math.PI*t),.58)*(1.28-.62*t);
     const side=add(mul(u,rx*cos(a)),mul(v,ry*sin(a)));
     const normal=unit(add(add(mul(u,cos(a)/rx),mul(v,sin(a)/ry)),mul(axis,(2*t-1)*.61/rx)));
     return [add(center,mul(side,radius)),normal]
   },c,b)
 }
 const torso=.14;
 // Continuous chest, waist and back, with a weighted transition into the pelvis.
 if(!body){
 if(!manta&&!drone){
   const rings=[[-.169,.51,.47],[-.129,.67,.72],[-.082,.59,.72],[-.036,.64,.8],[.035,.79,.92],[.10,.98,1.11],[.145,1.02,1.05],[.18,.88,.85],[.213,.47,.62],[.241,.32,.48]];
   const profile=(a,u)=>{
     const j=Math.min(rings.length-2,Math.floor(u*(rings.length-1))),t=u*(rings.length-1)-j;
     const [y,w,d]=rings[j].map((v,k)=>{
       const next=rings[j+1][k],a=rings[Math.max(0,j-1)][k],b=rings[Math.min(rings.length-1,j+2)][k];
       return v+.5*t*(next-a+t*(2*a-5*v+4*next-b+t*(3*(v-next)+b-a)))
     });
     const x=width*w*cos(a),front=Math.max(0,-sin(a)),midline=Math.exp(-Math.abs(x)*115);
     const pec=.031*Math.exp(-((y-.119)**2)/.0026)*(.8-.55*midline);
     const core=.009*(.64+.36*cos(y*143))*Math.exp(-((y+.012)**2)/.006)*(1-midline);
     return [x,y,depth*d*sin(a)-front*(pec+core)+.016*(1-front)]
   };
   surface(N*2,M*2,(a,t)=>{
     const p=profile(a,t),u=sub(profile(a+.007,t),profile(a-.007,t)),v=sub(profile(a,sat(t+.003)),profile(a,sat(t-.003)));
     return [p,unit(cross(v,u))]
   },1,root,0,spine,t=>ease((t-.07)/.37));
   both(s=>{
     limb(spine,[s*width*.86,.16,.012],[s*.034,Y-.041,.018],.052,.04,1,N,head);
     limb(spine,[s*width*.8,.126,.049],[s*.066,-.065,.053],.068,.044,1,N,root);
   })
 }else{
   oval(root,[0,-.082,0],[width*.59,.106,depth*.7],0);
   oval(spine,[0,.069,0],[width,torso,depth],1);
   oval(spine,[0,.013,.051],[width*.9,torso,.095],0)
 }
 }
 if(!manta&&!drone){
 if(!body){
   limb(spine,[0,.159,0],[0,Y,0],R*.84,R*.79,1,N,head);
 }
   ring(root,[0,-.119,0],width*.66,.013,2,true);
 }
 const crown=bone('crest',head,[0,Y+.04,0]);
 if(!drone&&!manta){
 if(!body){
   oval(head,[0,Y,-.013],[R,R*1.08,R*.95],id===0||id===5?0:1);
 }
   // The stag has a high nasal bridge, split upper lip and a mane of swept ice.
   if(id===6)both(s=>{
     sweep(head,[s*.036,Y+.052,-.069],[s*.023,Y-.004,-.124],[s*.012,Y-.024,-.153],.021,.018,1);
     oval(head,[s*.018,Y-.034,-.135],[.022,.017,.024],5,10,6);
     sweep(head,[s*.052,Y+.051,0],[s*.134,Y+.09,.006],[s*.199,Y+.13,.077],.029,.012,0);
     for(let i=0;i<(mid?9:4);i++){
       const f=i/9,p=[s*(.056+.041*f),Y-.018-.085*f,-.056-.038*f];
       sweep(head,p,add(p,[s*.043,-.053,-.034]),add(p,[s*(.025+.026*f),-.114+.018*cos(i*2+s),-.077]),.017,.012,i%3?5:2)
     }
     if(mid)for(let i=0;i<6;i++){
       const p=[s*(.07+i*.038),Y+.054+.0038*i*i,i*.019];
       sweep(head,p,add(p,[s*.02,.035,.019]),add(p,[s*.07,.074+.034*sin(i*3+s),.075]),.011,.009,i%2?2:3)
     }
   });
   const animal=[0,1,3,6].includes(id);
   both(s=>{
     if(animal){
       const p=[s*.64*R,Y+.038,.006],q=[s*R*(id===6?1.66:1.14),Y+(id===6?.075:id===0?.131:.173),.024];
       blade(head,p,q,.046,id===0?2:1);blade(head,add(p,[0,0,-.026]),add(q,[0,-.014,-.015]),.026,id===1?5:0)
     }
     const x=s*R*.405,z=-R*.92-.017;
     const brow=bone('brow'+s,head,[x,Y+.025,z]);
     if(mid){
       for(const top of [-1,1])sweep(brow,[x-.029,Y+.008,z-.012],[x,Y+.011+top*.032,z-.024],[x+.029,Y+.01,z-.012],.004,.004,0);
       if(id===0)ring(head,[x,Y+.01,z-.006],.038,.005,2);
     }
     oval(head,[x,Y+.012,z],[R*.333,R*.252,.016],0);
     oval(eyes,[x,Y+.01,z-.013],[R*.241,.014,.011],4);
     if(mid){
       oval(eyes,[x,Y+.01,z-.023],[.011,.011,.004],2,12,6);
       oval(eyes,[x,Y+.01,z-.026],[id===6?.009:.005,id===6?.004:.009,.003],0,12,6);
       dot(eyes,[x-.003,Y+.015,z-.029],.003,3);
       for(let i=0;i<2;i++)sweep(brow,[s*.013,Y+.038+i*.008,z],[x,Y+.065+i*.007,z-.009],[s*.083,Y+.036+i*.012,z+.041],.004,.005,i?1:0)
     }
     limb(brow,[s*.009,Y+.021,z-.014],[s*R*.87,Y+.048,z+.015],.014,.008,id===0||id===5?2:1);
     if(mid)for(let j=0;j<5;j++)blade(head,[s*R*.72,Y+.013-j*.015,-.06],[s*R*(1.24-j*.087),Y-.023-j*.019,-.077],.018,id===4?0:1)
   });
   if(id===0)blade(head,[0,Y,-.114],[0,Y-.077,-.161],.026,2);
   else if(id!==2){
     const nose=animal?.145:.12;
     oval(head,[0,Y-.024,-nose+.037],[.039,.028,animal?.046:.028],1);
     oval(head,[0,Y-.019,-nose],[.021,.014,.014],animal?0:1,8,5);
     both(s=>dot(head,[s*.01,Y-.023,-nose-.012],.004,0));
     oval(head,[0,Y-.052,-nose+.023],[.041,.027,.019],0);
     oval(jaw,[0,Y-.066,-nose+.02],[.046,.025,.024],1);
     both(s=>blade(head,[s*.026,Y-.04,-nose+.001],[s*.023,Y-(id===3?.076:.055),-nose-.005],.007,3));
   }
   if([4,7,10,11].includes(id))for(let j=-5;j<=5;j++){
     const f=j/5,beard=jaw,c=id===10?5:id===4?0:id===7?2:1;
     blade(beard,[.059*f,Y-.061,-.095+.012*f*f],[.082*f,Y-.202+.075*f*f,-.16+.025*Math.cos(j*3)],.022,c)
   }
   
 }
 const wheel=id===7?spine:bone('wheel',spine,[0,.103,-depth]);
 if([0,3,5,9,11].includes(id)){
   const p=[0,.103,-depth-.029],r=id===0?.091:.064;
   dot(spine,p,r,0);ring(wheel,add(p,[0,0,-.047]),r,.011,2);
   dot(spine,add(p,[0,0,-.057]),r*.57,4);
   if(id===0){
     oval(spine,add(p,[0,0,-.076]),[.084,.084,.012],2);
     for(let j=0;j<12;j++)limb(spine,[.068*sin(j*T/12),.103+.068*cos(j*T/12),p[2]-.09],[.08*sin(j*T/12),.103+.08*cos(j*T/12),p[2]-.09],.003,.003,0);
     limb(wheel,[0,.103,p[2]-.093],[.044,.15,p[2]-.093],.005,.002,0);limb(wheel,[0,.103,p[2]-.093],[-.039,.125,p[2]-.093],.006,.002,0)
   }
 }
 if(id===5||id===11){
   const p=[0,Y+.07,.148];dot(crown,p,.142,id===5?4:5);
   ring(crown,p,id===5?.156:.278,.012,2,id===11);if(mid)ring(crown,p,id===5?.163:.302,.004,3,id===11)
 }
 if(id===7){
   oval(crown,[0,Y+.107,.026],[.22,.071,.164],0);
   oval(crown,[0,Y+.088,.026],[.219,.029,.161],4);
   for(let j=0;j<18;j++)blade(crown,[0,Y+.09,0],[.221*cos(j*T/18),Y+.08,.16*sin(j*T/18)],.012,2)
 }
 if(id===10){
   ring(head,[0,Y+.052,0],.102,.014,2,true);
   for(let j=-3;j<=3;j++)blade(head,[j*.029,Y+.049,-.098+.005*j*j],[j*.032,Y+.125-.013*Math.abs(j),-.093+.005*j*j],.017,2)
 }
 if(id===6||id===5||id===8)both(s=>{
   let p=[s*.06,Y+.046,0];
   for(let j=0;j<5;j++){
     const q=[s*(.12+.042*j),Y+.059+.005*j*j,.022*j];
     limb(head,p,q,.024-j*.004,.02-j*.004,2);
     if(id===6){blade(head,p,[p[0]+s*.033,p[1]+.088+.019*sin(j),p[2]-.018],.016,3);if(j>1)blade(head,p,[p[0]+s*.066,p[1]+.061,p[2]+.04],.012,2)}p=q
   }
 });
 if(manta)both(s=>{dot(head,[s*.087,.177,-.116],.019,4);for(let j=0;j<6;j++)blade(spine,[s*.03,.113-.029*j,-.122],[s*.2,.176-.03*j,-.061],.011,2)});
 both(s=>{
   if(!manta&&!drone){
     const shoulder=[s*width*.93,.138,0],elbow=[s*(width+.084),-.018,-.022],palm=[s*(width+.11),-.14,-.162];
     const arm=bone('arm'+s,spine,shoulder),fore=bone('fore'+s,arm,elbow),hand=bone('hand'+s,fore,palm);
     const thick=[.9,.71,1.13,.74,1.18,.84,1.01,.91,1,1,1.02,1.06][id];
 if(!body){
     dot(arm,shoulder,.084*thick,1);
     limb(arm,shoulder,elbow,.072*thick,.047*thick,1,N,fore);
     oval(arm,add(mul(add(shoulder,elbow),.5),[0,0,-.022]),[.071*thick,.087,.067*thick],1);
     if(mid){
       sweep(arm,add(shoulder,[s*.025,.022,.035]),add(shoulder,[s*.092,-.072,.071]),add(elbow,[0,0,.014]),.04*thick,.025,1);
       for(let i=-1;i<=1;i++)sweep(fore,add(elbow,[i*.027,0,-.036]),add(elbow,[i*.041,-.042,-.129]),add(palm,[i*.013,.016,0]),.016,.013,i?1:0);
       for(let j=0;j<3;j++){
         const p=[s*.021,.153-j*.033,-depth*1.08];
         sweep(spine,p,add(p,[s*width*.49,-.028,-.041]),[s*width*.91,.148-j*.046,-.039],.024-j*.003,.019,1)
       }
     }
     dot(fore,elbow,.053*thick,0);
     limb(fore,elbow,palm,.069*thick,.036*thick,1,N);
 }
     for(let j=0;j<3;j++){
       let p=add(elbow,mul(sub(palm,elbow),.36+.19*j));
       limb(fore,p,add(p,[s*.003,-.018,-.02]),.066*thick-j*.007,.062*thick-j*.007,j===1?0:2,N)
     }
 if(!body){
     oval(hand,palm,[.051,.049,.04],1);
 }
     const grip=bone('digits'+s,hand,add(palm,[0,0,-.019])),index=bone('index'+s,hand,palm);
     const thumb=bone('thumb'+s,hand,add(palm,[-s*.036,0,0]));
     const pad=add(palm,[-s*.064,-.017,-.039]);
     limb(thumb,add(palm,[-s*.024,0,0]),pad,.021,.014,1);dot(thumb,pad,.014,1);
     sweep(thumb,pad,add(pad,[s*.006,-.019,-.014]),add(pad,[s*.028,-.027,-.023]),.013,.011,2);
     for(let j=-2;j<2;j++){
       const base=add(palm,[(j+.5)*.021,.004-.005*Math.abs(j),-.014]),tip=add(base,[j*.006,-.03,-.053+.004*Math.abs(j)]),b=j===(s===1?-2:1)?index:grip;
       const start=data.length;
       limb(b,base,tip,.012,.009,1);dot(b,tip,.009,1);blade(b,tip,add(tip,[-.006*j,-.023,-.013]),.009,id===10?1:2);
       // Fractional joint tag controls distal finger flexion without extra uniforms.
       for(let k=start;k<data.length;k+=12)data[k+9]+=(j+3)/8
     }
     oval(arm,add(shoulder,[s*.014,.043,0]),[.092*thick,.057,.096],id===1?1:0);
     for(let j=0;j<(mid?7:4);j++){
       let p=add(shoulder,[s*(.012+.058*cos(j*2.4)),.073,.057*sin(j*2.4)]);
       if(id===7||id===1){limb(arm,p,add(p,[0,.046,0]),.008,.006,3);oval(arm,add(p,[0,.05,0]),[.034,.021,.033],j%2?2:5,7,4)}
       else if(id===3||id===4||id===6||id===11)blade(arm,p,add(p,[s*.032,.021+.039*(.5+.5*sin(j*37)),.023]),.019,j%3?2:4);
       else if(id===0||id===5||id===10){
         const a=add(shoulder,[s*(.016+.009*j),.073-.009*j,-.04]);
         sweep(arm,a,add(a,[s*.065,.012,-.047]),add(a,[s*.104,-.055,-.028]),.012,.009,j%2?2:1,4)
       }
     }
   }
   if(ground.includes(id)||id===11){
     const legs=id===5?3:1;
     for(let j=0;j<legs;j++){
       const z=legs===3?(j-1)*.101:0,x=legs===3?.19:.092,key=s+':'+j;
       const hip=[s*.069,-.115,z],knee=[s*x,-.277,z-.038],ankle=[s*x,-.442,z];
       const thigh=bone('thigh'+key,root,hip),shin=bone('shin'+key,thigh,knee),foot=bone('foot'+key,shin,ankle),r=id===5?.033:id===6?.045:.062;
 if(!body){
       limb(thigh,hip,knee,r*1.24,r,1,N);dot(shin,knee,r*1.06,2);limb(shin,knee,ankle,r*.94,r*.62,0,N,foot);
       if(mid){
         sweep(thigh,add(hip,[s*r*.53,0,0]),[s*(x+r),-.21,z-.034],knee,r*.55,r*.77,1);
         sweep(shin,knee,add(knee,[s*.01,-.063,r*1.66]),ankle,r*.62,r*.5,1);
       }
       dot(foot,ankle,r*.72,2);
       oval(foot,add(ankle,[0,-.024,-.024]),[r,.037,.086],0);
 }
       if(id===6)both(d=>oval(foot,add(ankle,[d*.021,-.034,-.079]),[.021,.028,.049],2,9,6));
       else for(let i=-1;i<=1;i++)blade(foot,add(ankle,[i*r*.56,-.029,-.074]),add(ankle,[i*r*.66,-.046,-.13]),r*.29,2)
     }
   }else if(!manta&&!drone){
     for(let j=0;j<6;j++)blade(root,[s*(.02+j*.014),-.095,.02],[s*(.068+j*.014),-.32+.022*j,.142],.044,j%2?0:5)
   }
   if(wings.includes(id)){
     if(drone){
       for(let j=0;j<2;j++){
         const p=[s*(j?.33:.257),j?.015:.25,j?-.035:.044],b=bone('rotor'+s+':'+j,spine,p);
         limb(spine,[0,.12,0],p,.059,.037,0);
         ring(spine,p,.122,.024,1,true);ring(spine,add(p,[0,-.014,0]),.119,.008,4,true);
         dot(spine,p,.034,2);
         for(let k=0;k<5;k++)blade(b,p,add(p,[.11*sin(k*T/5),0,.11*cos(k*T/5)]),.018,0);
         blade(spine,add(p,[0,-.019,0]),add(p,[0,-.153,0]),.027,4)
       }
     }else{
       const p=[s*.102,.14,.069],q=[s*.339,manta?.18:.399,.076],b=bone('wing'+s,spine,p),d=bone('tip'+s,b,q);
       limb(b,p,q,.045,.022,2,N);
       const count=[8,12,16,22,31][lod];
       for(let j=0;j<count;j++){
         const f=j/(count-1),base=add(p,mul(sub(q,p),f)),tip=[s*(.196+.348*f),manta?-.105+.197*f:id===3?-.18+.45*f:-.135+.582*f*f,.195+.067*sin(f*PI)];
         limb(b,base,tip,.041,.002,j%4===0?2:j%3?5:1,mid?7:4,d);
         if(mid)limb(b,add(base,[0,0,-.038]),add(tip,[0,0,-.002]),.007,.001,j%3===0?4:2,4,d)
       }
     }
   }
 });
 const tails=[0,9,8,0,0,0,0,6,1,0,0,0][id];
 for(let i=0;i<tails;i++){
   const f=tails===1?0:i/(tails-1)*2-1,fox=id===1,kraken=id===2;
   let p=kraken?[f*.06,.26,-.11]:[f*.11,-.083,.073],parent=kraken?head:root;
   const count=kraken?4:tails>6?3:5;
   for(let j=0;j<count;j++){
     const u=kraken?[1/3,2/3,.84,1][j]:(j+1)/count,angle=f*1.43;
     const q=fox?[sin(angle)*(.137+.336*u),-.14+u*(.55-.26*Math.abs(f)),.165+.12*u]:kraken?[f*(.067+.298*u),.254-.562*u+.28*u*u*Math.abs(f),-.143-.073*sin(u*PI)]:[f*(.106+.096*u)+.039*sin(u*6),-.08-.39*u,.102+.18*u];
     const b=bone('tail'+i+':'+j,parent,p),r=fox?.06:.039*(1-u*.78);
     limb(b,p,q,r,j===count-1?.002:r*.88,j===count-1?3:fox?5:1,N);
     dot(b,p,r,fox?5:1);
     if(kraken&&mid)for(let n=0;n<(lod===1?2:4);n++){
       const rim=add(add(p,mul(sub(q,p),n/4)),[0,0,-r]);
       oval(b,rim,[.009,.01,.005],3,7,4);oval(b,add(rim,[0,0,-.004]),[.006,.006,.002],0,6,3)
     }
     p=q;parent=b
   }
 }
 if(mid)for(let j=0;j<[0,28,64,110,174][lod];j++){
   const a=j*2.4,v=(j*.38197)%1,r=Math.sqrt(1-v*v),p=[width*.98*cos(a)*r,.071+.171*v,depth*sin(a)*r];
   if(id===4||id===11)limb(spine,p,add(p,[.016*sin(j),-.041,.006]),.005,.001,4,5);
   else if(!manta&&!drone)blade(spine,p,add(p,[.013*cos(a),-.042,.026*sin(a)]),.013,j%5?1:2)
 }
 // Layered flight membranes, mantle, fitted greaves and individual insignia.
 if(!drone&&!manta){
 if(!body){
   oval(root,[0,-.102,0],[width*.73,.091,.098],1);
 }
   
   for(let j=-3;j<=3;j++){
     const f=j/3,z=-.1+.037*f*f;
     limb(root,[f*width*.62,-.12,z],[f*width*.81,-.224+.045*Math.abs(f),z-.018],.027,.015,j%2?0:2);
     blade(root,[f*width*.61,-.13,z-.024],[f*width*.84,-.258+.046*Math.abs(f),z-.032],.019,id===10?0:5)
   }
   dot(root,[0,-.121,-.121],.034,2);dot(root,[0,-.121,-.14],.018,4);
   if(id===10||id===11||id===6)for(let j=-3;j<=3;j++){
     const f=j/3;limb(spine,[f*.153,.183,.067],[f*.233,-.364+.064*f*f,.17],.037,.046,id===10?0:5);
     if(id===10)limb(spine,[.049*f+.103,.175,-.136],[-.098+.04*f,-.119,-.121],.015,.013,j===3||j===-3?2:0)
   }
   both(s=>{
     const arm=joints.findIndex(j=>j.name==='arm'+s);
     for(let j=0;j<3;j++){
       const p=[s*(width+.024+j*.019),.18-.025*j,-.019];
       oval(arm,p,[.075,.028,.097],j%2?2:0,9,4);
       for(let i=-2;i<=2;i+=lod===0?2:1)dot(arm,add(p,[i*.021,.002,-.097+.005*i*i]),.006,j===1?0:2)
     }
     if(id===4||id===11||id===6){
       for(let j=0;j<8;j++){
         let p=[s*(.025+j*.014),.182-j*.017,-depth*1.15-.01];
         limb(spine,p,add(p,[s*(j%2?.028:-.006),-.026,-.002]),.004,.002,4,4)
       }
     }
     if([1,4,5,6,7,10,11].includes(id)){
       const b=joints.findIndex(j=>j.name==='shin'+s+':0'),p=joints[b].p;
       limb(b,add(p,[0,0,-.017]),add(p,[0,-.149,.032]),.052,.038,2,N,b+1);
       blade(b,add(p,[0,0,-.068]),add(p,[0,-.164,-.012]),.024,0);
       dot(b,add(p,[0,-.011,-.087]),.012,4)
     }
   })
 }
 if([0,3,5,8].includes(id))both(s=>{
   const b=joints.findIndex(j=>j.name==='wing'+s),d=b+1;
   surface(N*2,M+2,(a,f)=>{
     const u=a/T,bottom=manta?-.125:id===3?-.19:-.154,peak=manta?.159:.398;
     const x=(.094+.23*u)*(1-f)+(.159+.345*u)*f;
     const y=(.12+(peak-.12)*u)*(1-f)+(bottom+(manta?.205:.434)*u*u+.022*sin(18*u))*f;
     return [[s*x,y,.101+.116*f+.03*sin(17*u)],unit([s*.26*sin(17*u),.31,-1])]
   },id===3?5:0,b,0,d,t=>t);
   if(id===0||id===5){
     ring(b,[s*.267,.23,.032],.062,.011,2);dot(b,[s*.267,.23,.032],.023,2);
     for(let j=0;j<6;j++)blade(b,[s*.267,.23,.032],[s*.267+.072*sin(j*T/6),.23+.072*cos(j*T/6),.032],.01,2)
   }
 });
 if(id===1)for(let j=0;j<9;j++){
   const b=joints.findIndex(k=>k.name==='tail'+j+':2'),p=joints[b].p,f=(j-4)/4;
   const q=[sin(f*1.43)*.48,.396-.23*Math.abs(f),.235];
   limb(b,p,q,.084,.016,5,N);blade(b,q,add(q,[.024,.08,.016]),.029,3)
 }
 if(id===7){
   limb(crown,[0,Y-.025,0],[0,Y+.104,0],.072,.116,1,N);
   for(let j=0;j<26;j++)dot(crown,[.19*cos(j*2.4),Y+.135+.015*sin(j),.115*sin(j*2.4)],.014,j%2?2:4)
 }
 if(manta)both(s=>{limb(head,[s*.025,.148,0],[s*.084,.263,0],.074,.029,1);oval(head,[0,.171,-.036],[.16,.062,.102],1);dot(head,[s*.094,.19,-.128],.019,4)});
 if(drone)both(s=>{for(let j=0;j<2;j++){
    const p=[s*(j?.33:.257),j?.015:.25,j?-.035:.044];ring(spine,add(p,[0,.015,0]),.119,.009,2,true);
    for(let n=-3;n<=3;n++)dot(spine,add(p,[.122*sin(n*.4),0,-.14*cos(n*.4)]),.009,4)
 }});
 if([4,6,7,10,11].includes(id))both(s=>{
   for(let j=0;j<(fine?14:7);j++){
     const f=j/(fine?14:7),p=[s*(.057+.036*cos(f*3)),Y+.056-.099*f,-.014+.062*f];
     blade(head,p,[s*(.124+.086*f),Y-.048-.095*f,.048+.1*f],.026,id===10?5:id===4?0:id===6?3:1);
     if(id===4||id===11)blade(head,p,[s*(.12+.09*f),Y+.112-.087*f,.09+.1*f],.011,j%3?5:4)
   }
 });
 // Sculpt details in bind space, with the same parent bones as the underlying anatomy.
 if(!drone&&!manta&&mid)both(s=>{
   const x=s*R*.405,z=-R*.92-.016;
   oval(head,[s*.55*R,Y-.021,z+.019],[R*.38,.028,.025],1);
   const brow=joints.findIndex(j=>j.name==='brow'+s);
   for(let i=0;i<6;i++){
     const t=i/6;
     limb(brow,[x+s*(t-.5)*.053,Y+.021+.008*sin(t*PI),z-.012],[x+s*(t-.33)*.053,Y+.023+.008*sin((t+.17)*PI),z-.012],.004,.004,0,5);
   }
   if(id===1||id===6||id===3)for(let i=0;i<5;i++){
     const p=[s*.021,Y-.024-i*.004,-.14];
     blade(head,p,[s*(.121+.017*i),Y-.006-i*.017,-.161+i*.007],.0019,3)
   }
   if(id!==0&&id!==2){
     const d=[1,3,6].includes(id)?.145:.12;
     for(let j=0;j<3;j++){
       const p=[s*(.005+.008*j),Y-.042,-d];
       blade(head,p,add(p,[0,-.008-.003*j,-.003]),.004,3)
     }
     limb(jaw,[0,Y-.061,-d-.002],[s*.036,Y-.056,-d+.006],.005,.003,0)
   }
   const hand=joints.findIndex(j=>j.name==='hand'+s),palm=joints[hand].p;
   for(let i=-2;i<2;i++){
     const p=add(palm,[(i+.5)*.021,.027-.004*Math.abs(i),-.011]);
     dot(hand,p,.011,1);
     limb(hand,p,add(p,[-i*.009,.005,.048]),.005,.002,id===0||id===5?2:1,5)
   }
 });
 if(mid&&(id===0||id===5))both(s=>{
   const b=joints.findIndex(j=>j.name==='wing'+s);
   for(let i=0;i<20;i++){
     const a=i*T/20;limb(b,[s*.267+.055*cos(a),.23+.055*sin(a),.025],[s*.267+.075*cos(a),.23+.075*sin(a),.025],.007,.006,2,5)
   }
 });
 if(id===9)both(s=>{
   for(let j=0;j<2;j++){
     const p=[s*(j?.33:.257),j?.015:.25,j?-.035:.044];
     for(let i=0;i<9;i++){
       const f=i/9,q=add(mul(p,f),[0,.12*(1-f),-.062+.012*sin(i)]);
       limb(spine,q,add(mul(p,f+1/9),[0,.12*(1-f-1/9),-.062+.012*sin(i+1)]),.006,.006,i%3?2:4,6)
     }
     for(let i=0;i<8;i++){const a=i*T/8;dot(spine,add(p,[.125*sin(a),.029,.125*cos(a)]),.011,2)}
   }
   for(let i=0;i<5;i++){
     const p=[s*.083,.13-.035*i,-.101];
     limb(spine,p,add(p,[s*.042,.023,.043]),.018,.012,i%2?2:0,N);
   }
 });
 if(id===8)both(s=>{
   const b=joints.findIndex(j=>j.name==='wing'+s);
   for(let i=0;i<11;i++){
     const p=[s*(.11+.027*i),.126-.013*i,.047];
     blade(b,p,add(p,[s*.134,.069,.046]),.007,i%3?2:4)
   }
 });
 if(id===2&&mid)both(s=>{
   const b=joints.findIndex(j=>j.name==='arm'+s);
   for(let i=0;i<(fine?27:10);i++){
     const a=i*2.4,p=[s*(width+.03+.07*cos(a)),.201+.023*sin(i*3),.067*sin(a)];
     limb(b,p,add(p,[.004,.023,-.003]),.011,.008,i%2?2:3,5);
     dot(b,add(p,[.004,.023,-.003]),.005,0)
   }
 });
 if(id===7&&mid)both(s=>{
   for(let i=0;i<19;i++){
     const p=[s*(.071+.007*i),.258-.003*i,.012+.044*cos(i*2.4)];
     blade(spine,p,add(p,[.018*sin(i),-.09-.095*(.5+.5*cos(i*3)),.016]),.012,i%3?5:2)
   }
 });
 if(id===1||id===6||id===3||id===10||id===7||id===11||id===4){
   const count=[14,35,76,145,225][lod];
   for(let i=0;i<count;i++){
     const a=i*2.39996,u=(i+.5)/count,r=Math.sqrt(1-u*u),dir=[cos(a)*r,u,sin(a)*r];
     const p=[R*dir[0],Y+.96*R*dir[1],-.013+R*.87*dir[2]];
     if(p[2]<-.058&&p[1]<Y+.043)continue;
     const len=.022+.036*(.5+.5*sin(i*53));
     blade(head,p,add(p,[dir[0]*len,-.013+.02*u,len]),.013,id===10?5:id===6?3:id===4?0:i%4?1:5)
   }
 }
 if(fine&&(id===1||id===6||id===3))both(s=>{
   const arm=joints.findIndex(j=>j.name==='arm'+s);
   for(let i=0;i<(lod>2?100:50);i++){
     const a=i*2.4,t=(i*.618)%1,p=[s*(width+.059*cos(a)+t*.077),.129-.135*t,.064*sin(a)-.012];
     blade(arm,p,add(p,[s*(.02+.018*cos(a)),-.068,.026*sin(a)]),.01,i%4?1:3)
   }
 });
  if(manta||drone)both(s=>{
   const b=manta?joints.findIndex(j=>j.name==='wing'+s):spine;
   const pieces=(manta?[4,9,17,19,22]:[2,5,18,20,23])[lod];for(let i=0;i<pieces;i++){
     const u=(i+.5)/pieces;
     if(manta){
       const p=[s*(.109+.266*u),.144-.055*u,.052];
       surface(N,M,(a,f)=>{
         const w=.017*sin(PI*f),q=[p[0]+s*(.097*f+w*cos(a)),p[1]-.211*f*(1-.54*u)+.063*u,p[2]-.038*sin(f*PI)+w*sin(a)];
         return [q,unit([cos(a),.47,sin(a)])]
       },i%3?1:2,b,0,b+1,t=>t);
       if(lod>1)dot(b,p,.006,4)
     }else{
       const a=T*u;
       const p=[s*.257+.103*cos(a),.252,.044+.103*sin(a)];
       oval(spine,p,[.013,.026,.013],i%3?0:2,Math.ceil(N*.72),Math.ceil(M*.72))
     }
   }
 });
 // Species-specific silhouettes. Keep large forms at racing distance.
 both(s=>{
   if(id===0){
     for(let i=0;i<(mid?16:8);i++){
       const a=T*i/(mid?16:8),p=[s*(.044+.024*cos(a)),Y+.01+.019*sin(a),-.125];
       sweep(head,p,add(p,[s*.034*cos(a),.037*sin(a),-.009]),add(p,[s*(.042*cos(a)+.011),.051*sin(a)-.012,.032]),.012,.008,i%4?1:2)
     }
   }else if(id===1){
     sweep(head,[s*.043,Y+.024,.001],[s*.094,Y+.121,.023],[s*.114,Y+.195,-.01],.038,.027,5);
     for(let i=0;i<8;i++)sweep(head,[s*.056,Y+.019-i*.009,-.061],[s*.119,Y-.011-i*.007,-.079],[s*(.154-.007*i),Y-.037-i*.012,-.026],.018,.013,i%3?1:3)
   }else if(id===2){
     sweep(head,[s*.039,Y-.045,.024],[s*.135,Y+.123,.081],[s*.034,Y+.169,.148],.068,.082,1);
     for(let i=0;i<5;i++)sweep(head,[s*.084,Y-.046+i*.024,0],[s*.131,Y+.011+i*.027,-.01],[s*(.19-i*.012),Y+.019+i*.034,.027],.021,.012,i%2?2:5)
   }else if(id===3){
     sweep(head,[s*.049,Y+.007,0],[s*.138,Y+.113,.026],[s*.115,Y+.218,.065],.052,.017,5);
     sweep(head,[s*.073,Y+.03,-.013],[s*.122,Y+.081,.002],[s*.116,Y+.181,.043],.026,.012,0)
   }else if(id===4||id===11){
     const high=id===4?.17:.105;
     sweep(head,[s*.061,Y+.01,.023],[s*.19,Y+.044,.009],[s*(.128+s*.011),Y+high+s*.014,-.049],.038,.037,id===4?0:2,11);
     for(let i=0;i<5;i++)sweep(head,[s*.025,Y+.031,-.089],[s*.081,Y+.083,.007],[s*.13,Y+.064+i*.022,.088+i*.026],.024,.013,i%2?1:5)
   }else if(id===5){
     sweep(jaw,[s*.043,Y-.009,-.068],[s*.09,Y-.068,-.161],[s*.008,Y-.037,-.182],.019,.021,2);
     sweep(head,[s*.042,Y+.03,0],[s*.12,Y+.173,.012],[s*.192,Y+.128,-.057],.009,.008,0)
   }else if(id===7){
     for(let i=0;i<10;i++){
       const p=[s*(.032+.013*i),Y+.073,-.087+.004*i];
       sweep(crown,p,add(p,[s*.029,-.043,-.086]),add(p,[s*.041,.011,-.065]),.013,.012,i%2?2:3)
     }
   }else if(id===8){
     sweep(head,[s*.112,.164,-.069],[s*.205,.081,-.213],[s*.11,.188,-.256],.035,.018,1);
     for(let i=0;i<5;i++)sweep(head,[s*.051,.167-i*.012,-.118],[s*.103,.152-i*.012,-.132],[s*.145,.165-i*.012,-.063],.006,.009,i%2?0:2)
   }else if(id===9){
     sweep(spine,[s*.042,.023,-.063],[s*.161,.107,-.071],[s*.078,.205,-.026],.046,.049,2);
     for(let i=0;i<5;i++)limb(spine,[s*.032,.048+i*.022,-.096],[s*.129,.062+i*.023,-.087],.011,.006,i%2?5:0)
   }else if(id===10){
     for(let i=0;i<10;i++)sweep(jaw,[s*.006,Y-.03,-.123],[s*.048,Y-.051,-.159],[s*(.056+.004*i),Y-.095+.006*i,-.117],.011,.007,5)
   }
 });
 if(mid)both(s=>{
   if(id===0){
     const wing=joints.findIndex(b=>b.name==='wing'+s);
     for(let row=0;row<3;row++)for(let i=0;i<9;i++){
       const f=i/9,p=[s*(.126+.197*f+.04*row),.17+.209*f-.065*row,.052+.023*row];
       sweep(wing,p,add(p,[s*.089,-.028,-.032]),add(p,[s*(.109+.041*f),-.14+.201*f,.03]),.024,.008,(i+row)%3?1:2)
     }
   }
   if(id===9)for(let i=0;i<2;i++){
     const a=[s*.067,.104,.025],b=[s*(i?.304:.24),i?.006:.247,i?-.071:.008],c=add(a,mul(sub(b,a),.48));
     limb(spine,a,c,.024,.024,0);limb(spine,c,b,.013,.013,3);dot(spine,c,.024,2)
   }
   if(id===7)for(let i=0;i<11;i++){
     const p=[s*(.023+.011*i),.139+.021*cos(i),-.104+.004*i];
     sweep(spine,p,add(p,[s*.016,-.062,-.031]),add(p,[s*.023,-.09+.023*sin(i*4),-.031]),.01,.008,i%3?2:5)
   }
   if(id===10||id===1||id===6)for(let i=0;i<14;i++){
     const p=[s*(.019+.004*i),Y-.048+.011*sin(i),-.115+.002*i];
     sweep(jaw,p,add(p,[s*.017,-.055,-.039]),add(p,[s*.026,-(id===10?.14:.058)+.024*sin(i*7),-.023]),.008,.006,i%4?5:3)
   }
 });
 if(drone){
   oval(spine,[0,.103,-.107],[.083,.087,.074],0);
   ring(spine,[0,.103,-.159],.063,.011,2);
   oval(eyes,[0,.103,-.179],[.047,.045,.017],4);
   dot(eyes,[0,.103,-.191],.024,0)
 }
 // Fine relief follows the actual skin instead of floating over it.
 if(mid&&!manta&&!drone){
   const soft=[1,3,6].includes(id),d=soft?.145:.12;
   if(id!==0&&id!==2){
     const start=data.length;
     oval(jaw,[0,Y-.055,-d+.002],[.026,.006,.008],0,12,5);
     for(let k=start;k<data.length;k+=12){
       data[k+6]=.52;data[k+7]=.115;data[k+8]=.14
     }
     both(s=>{
       for(let i=0;i<3;i++){
         const x=s*(.006+.008*i);
         limb(jaw,[x,Y-.06,-d-.003],[x,Y-.054-i*.001,-d-.004],.0036,.002,3,6)
       }
     })
   }
   both(s=>{
     const x=s*R*.405,z=-R*.92-.017;
     // Lid margin and a lower tear line.
     const brow=joints.findIndex(j=>j.name==='brow'+s);
     sweep(brow,[x-.024,Y+.01,z-.017],[x,Y+.036,z-.028],[x+.024,Y+.01,z-.017],.003,.0035,0,6);
     sweep(head,[x-.021,Y+.008,z-.016],[x,Y-.01,z-.025],[x+.021,Y+.008,z-.016],.0015,.002,2,5);
     if(fine&&soft){
       for(let i=0;i<8;i++){
         const p=[s*(.05+.004*i),Y-.012-i*.005,-.087+.002*i];
         sweep(head,p,add(p,[s*.038,.007,-.018]),add(p,[s*.067,-.013-.004*i,.012]),.005,.004,i%3?1:5,4)
       }
     }
   });
   if(fine&&[4,7,10,11].includes(id)){
     const start=data.length;
     for(let i=-16;i<=16;i++){
       const u=i/16,j=sin(i*41),p=[u*.053,Y-.061+.006*j,-.12+.016*u*u];
       const end=[u*.076+.004*j,Y-.197+.063*u*u+.014*j,-.169+.014*cos(i*7)];
       sweep(jaw,p,[u*.061+.014*cos(i),Y-.115,-.174+.009*j],end,
         .0065,.008,id===10?(i%4?5:3):id===7?2:i%5?0:4,6)
     }
     for(let k=start;k<data.length;k+=12)data[k+9]+=.75
   }
 }
 if([0,3,5,8,9].includes(id))both(s=>{
   const wing=joints.findIndex(j=>j.name==='wing'+s),trunk=wing<0?spine:wing;
   const count=id===3?4:id===0?5:2;
   for(let i=0;i<count;i++){
     const f=(i+.5)/count;
     const p=id===9?[s*.16,.143,.036]:[s*(.102+.237*f),.14+(id===8?.04:.259)*f,.069];
     const b=bone('fan'+s+':'+i,trunk,p);
     const tip=id===9?[s*(.205+.065*f),.075,.145]:[s*(.196+.348*f),id===8?-.105+.197*f:id===3?-.18+.45*f:-.135+.582*f*f,.147];
     if(id===3||id===8)limb(b,p,tip,.011,.004,id===3?3:4,6);
     else if(id===5||id===9)oval(b,add(p,[s*.017,0,.031]),[.061,.117,.033],2,8,5);
     else blade(b,p,tip,.03,2)
   }
 });
 if(id===1||id===6)both(s=>{
   const hand=joints.findIndex(j=>j.name==='hand'+s),p=add(joints[hand].p,[0,-.025,-.026]);
   const paw=bone('paw'+s,hand,p);
   oval(paw,p,id===6?[.04,.038,.049]:[.047,.031,.056],id===6?0:1,8,4);
   for(const d of [-1,1])oval(paw,add(p,[d*.016,-.009,-.036]),[.015,.021,.023],id===6?2:3,5,3)
 });
 if(body){
   if(!joints.every((j,i)=>body.names[i]===j.name||(!body.full&&(j.name.startsWith('fan')||j.name.startsWith('paw')||id===2&&i>=21))))throw Error('Guardian skeleton mismatch');
   const base=data.length/12;
   // One interior edge adds two triangles. Respect both the index budget
   // and the 16-bit vertex limit even with the most detailed accessories.
   const skin=refine&&lod>=3?closeSkin(body,Math.min(64800-base-body.data.length/12,Math.floor((299400-indices.length-body.indices.length)/6))):bodyTier(body,lod);
   for(const x of skin.data)data.push(x);
   for(const i of skin.indices)indices.push(base+i)
   if(body.full&&lod===1){
     const {detailStart,detailIndex,data:verts,indices:faces}=body.full;
     const offset=data.length/12-detailStart;
     for(let i=detailStart*12;i<verts.length;i++)data.push(verts[i]);
     for(let i=detailIndex;i<faces.length;i++)indices.push(faces[i]+offset)
   }
 }
 if(joints.length>56||data.length/12>65535)throw Error('Guardian mesh capacity '+id);
 return {data:new Float32Array(data),indices:new Uint16Array(indices),joints,side,imported:!!body}
}
const quat=(x,y,z)=>{const a=cos(x/2),b=sin(x/2),c=cos(y/2),d=sin(y/2),e=cos(z/2),f=sin(z/2);return [b*c*e-a*d*f,a*d*e+b*c*f,a*c*f-b*d*e,a*c*e+b*d*f]};
const product=([x,y,z,w],[a,b,c,d])=>[x*d+w*a+y*c-z*b,y*d+w*b+z*a-x*c,z*d+w*c+x*b-y*a,w*d-x*a-y*b-z*c];
const rotate=(q,p)=>add(p,mul(cross(q,add(cross(q,p),mul(p,q[3]))),2));
const local=(j,p)=>add(rotate(j.q,p),j.v);
const styles=[
 [1.86,.26,.09,.17,.19],[2.07,.11,.23,.31,-.25],[1.56,.5,.19,.24,.32],
 [2.23,.33,.18,.35,-.29],[1.74,.44,.11,.16,.36],[1.81,.21,.08,.12,-.17],
 [2.09,.16,.16,.22,.23],[1.69,.37,.22,.38,-.32],[1.4,.25,.3,.41,.37],
 [1.1,.17,.07,.08,-.18],[2.37,.25,.15,.21,-.28],[2.14,.42,.25,.46,.3]
];
// Solve two bones against a route-space target. No previous frame needed.
function align(a,b){
 const u=unit(a),v=unit(b),d=u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
 return d<-.9999?[1,0,0,0]:unit([...cross(u,v),1+d])
}
const inv=q=>[-q[0],-q[1],-q[2],q[3]];
function stance(joints,i,a,yaw,terrain,amount,step,plant=0){
 const thigh=joints[i],shin=joints[i+1],foot=joints[i+2],base=joints[thigh.parent];
 const H=a.size,ca=cos(yaw),sa=sin(yaw),P=local(base,thigh.p);
 let goal=a.contact(step,foot.p[0],foot.p[2]);
 if(a.plant&&plant>0){
   const fixed=a.plant(foot.p[0],foot.p[2]);
   const delta=fixed.face-goal.face;
   goal={x:goal.x+(fixed.x-goal.x)*plant,z:goal.z+(fixed.z-goal.z)*plant,
     face:goal.face+atan2(sin(delta),cos(delta))*plant}
 }
 const dx=(goal.x-a.x)/H,dz=(goal.z-a.z)/H;
 // Fit the whole sole, using the planted yaw rather than the moving torso.
 const toe=H*.071,edge=H*.043,sf=sin(goal.face),cf=cos(goal.face);
 const sample=(x,z)=>terrain(goal.x+x*cf+z*sf,goal.z+z*cf-x*sf);
 const front=sample(0,-toe),back=sample(0,toe),left=sample(-edge,0),right=sample(edge,0);
 // Support plane through the entire sole including diagonal banks.
 const pitchGrade=Math.max(-.365,Math.min(.365,(back-front)/(2*toe)));
 const rollGrade=Math.max(-.331,Math.min(.331,(right-left)/(2*edge)));
 const floor0=Math.max(sample(0,0),front+pitchGrade*toe,back-pitchGrade*toe,
   left+rollGrade*edge,right-rollGrade*edge);
 let floor=floor0;
 for(let u=-1;u<=1;u+=2)for(let v=-1;v<=1;v+=2){
   const x=u*edge*.78,z=v*toe*.81;
   floor=Math.max(floor,sample(x,z)-x*rollGrade-z*pitchGrade)
 }
 floor=Math.min(floor,floor0+H*.024);
 const ankle=[ca*dx-sa*dz,(floor-terrain(a.x,a.z)-7-a.y)/H+.061,ca*dz+sa*dx];
 const A=sub(shin.p,thigh.p),B=sub(foot.p,shin.p),U=hypot(...A),V=hypot(...B);
 const delta=sub(ankle,P),dir=unit(delta),len=Math.max(.12,Math.min(U+V-.0005,hypot(...delta)));
 const along=(U*U-V*V+len*len)/(2*len),pole=unit(cross([1,0,0],dir));
 const upper=add(mul(dir,along),mul(pole,Math.sqrt(Math.max(0,U*U-along*along))));
 const q=align(A,upper),knee=align(B,sub(mul(dir,len),upper));
 const slope=Math.max(-.35,Math.min(.35,atan2(back-front,2*toe)));
 thigh.goal=product(inv(base.q),q);
 shin.goal=product(inv(q),knee);const swing=(a.phase-step),roll=(1-plant)*Math.sign(swing)*.19*ease((Math.abs(swing)-.19)/.65);
 const crossSlope=atan2(right-left,2*edge);
 foot.goal=product(inv(knee),quat(-slope+roll,goal.face-yaw,Math.max(-.32,Math.min(.32,crossSlope))));
 const stretch=mul(dir,.5*Math.max(0,Math.min(.064,hypot(...delta)-len)));
 shin.shift=rotate(inv(q),stretch);foot.shift=rotate(inv(knee),add(stretch,[0,Math.abs(roll)*.064,0]));
 thigh.mix=shin.mix=foot.mix=amount
}
// Gait parameters in rig space: load, lateral balance, trunk twist, breath frequency,
// stroke frequency, wing excursion, delay to tip, and forward inclination.
const gait=[
 [.62,.018,.09,1.07,2.82,.48,.69,.08], // owl
 [.73,.022,.21,1.93,0,0,0,.21],         // fox
 [.78,.034,.18,.83,1.18,.21,.82,.04],   // kraken
 [.54,.018,.18,2.14,5.08,.62,.98,.16],  // bat
 [1.36,.041,.19,.76,0,0,0,.105],        // volcanic
 [.54,.011,.08,1.78,10.4,.24,.42,.12],  // scarab
 [.87,.018,.13,1.64,0,0,0,.16],         // stag
 [1.21,.036,.17,.92,0,0,0,.09],         // forest
 [.49,.017,.12,1.01,1.83,.31,1.42,.04], // manta
 [.28,.006,.04,1.25,0,0,0,.11],         // drone
 [.91,.027,.25,1.43,0,0,0,.19],         // thunder
 [.42,.012,.09,.71,0,0,0,.025]          // cosmic
];
function breathPhase(id,t){return t*gait[id][3]+.18*sin(t*.69+id)+id*.49}
function blinkAt(id,t){
 if(id===8||id===9)return 0;
 // One blink per irregular interval, sometimes a second smaller one.
 const k=Math.floor(t/4),seed=sin(k*78.17+id*4.32),u=t-4*k-1.77-1.25*seed;
 const close=v=>ease(v/.057)*ease((.192-v)/.118);
 return Math.max(close(u),seed>.62?.78*close(u-.274):0)
}
function stroke(id,t){
 const rate=gait[id][4],p=t*rate+id*.74;
 return p+.14*sin(.71*t+id)+.09*sin(2*p)
}
// Keep the elbow on its own side of the rib cage, including during FK/IK blends.
// Work in shoulder space so a bank or twist cannot reverse the bend direction.
function keepElbowOut(q,upper,side){
 const arm=rotate(q,upper),out=arm[0]*side;
 if(out>=.037)return q;
 const clearance=.012+.025*Math.exp((out-.037)/.025);
 const scale=Math.sqrt(Math.max(0,(hypot(...upper)**2-clearance**2)))/Math.max(.00001,hypot(arm[1],arm[2]));
 const safe=[side*clearance,arm[1]*scale,arm[2]*scale];
 return product(align(arm,safe),q)
}
// The mouth is the attachment point, but the chest defines the clearance plane.
// Aim each rigid segment in chest space instead of accumulating head and tail Euler angles.
// Keep the fox's nine tails behind the lumbar spine while preserving link lengths.
function tailClearance(joints,i,q){
 const j=joints[i],base=joints[0],parent=joints[j.parent];
 const strand=Number(j.name[4]),k=Number(j.name[6]),f=strand/4-1;
 const end=k===2?[sin(f*1.43)*.473,.41-.26*Math.abs(f),.285]:joints[i+1].p;
 const root=rotate(inv(base.q),sub(local(parent,j.p),base.v));
 const frame=product(inv(base.q),parent.q),axis=rotate(frame,rotate(q,sub(end,j.p))),r=hypot(...axis);
 const dz=Math.min(.91*r,.174-root[2]);
 if(axis[2]>=dz)return q;
 const scale=Math.sqrt(Math.max(0,r*r-dz*dz))/Math.max(.00001,hypot(axis[0],axis[1]));
 const goal=[axis[0]*scale,axis[1]*scale,dz];
 return product(inv(frame),product(align(axis,goal),product(frame,q)))
}
function krakenLink(joints,i,beat,time,wind,snap,style,quiet){
 const j=joints[i],parent=joints[j.parent],chest=joints[1];
 const [strand,k]=j.name.slice(4).split(':').map(Number),f=strand/3.5-1;
 const end=k<3?joints[i+1].p:[f*.365,-.308+.28*Math.abs(f),-.143];
 const bind=sub(end,j.p),len=hypot(...bind);
 const start=rotate(inv(chest.q),sub(local(parent,j.p),chest.v));
 const wave=quiet?0:sin(beat+strand*.56-k*.85),curl=quiet?0:sin(time*2.1+strand*.47-k*.93);
 const cast=style==='lash'?(1-strand/7)**3:style==='surge'?.65:style==='lift'?.36:0;
 const sweep=cast*(snap-.43*wind);
 const grip=k===3?cast*.68*wind+.19*curl:0;
 // Limit lateral travel at the root. Adjacent strands spread progressively.
 const fan=f*(.49+k*.13)+(.026+.012*k)*wave;
 // Keep adjacent tips in angular order even at maximum curl.
 const direction=[fan,-1+.49*Math.abs(f)+.24*curl+.78*sweep+grip,-.26+.32*wave-.96*sweep+.22*k];
 // Reserve space for suckers, the underside of the jaw and the animated chest.
 const front=[-.284,-.321,-.303,-.266][k]-.008*Math.abs(sweep);
 // Constrain the whole span against the chest plane, including the midpoint.
 const midPlane=k===0?front:(front+[-.284,-.321,-.303][k-1])*.5;
 const z=Math.max(-.985,Math.min(unit(direction)[2],(front-start[2])/len,
   k===0?1:2*(midPlane-start[2])/len));
 const r=Math.sqrt(1-z*z)/Math.max(.00001,hypot(direction[0],direction[1]));
 const goal=[r*direction[0],r*direction[1],z];
 return product(inv(parent.q),product(chest.q,align(bind,goal)))
}
// Runtime motion library. Each row controls several linked parts of the skeleton.
// Explicit selection is used by Studio, otherwise time, travel and race events choose the rows.
const motionNames={
 Idle:['Deep breath','Look left','Look right','Shoulder stretch','Lower guard','Listen','Stand tall','Shake out'],
 Walk:['Measured','Cautious','Long stride','Heavy step'],
 Chase:['Sprint','Bounding','Driving forward','Braking'],
 Turn:['Ease left','Ease right','Bank left','Bank right','Pivot left','Pivot right'],
 Throw:['High windup','Side windup','Quick release','Heavy follow-through'],
 React:['Surprised','Furious','Winced','Disappointed','Proud','Amused','Triumphant','Determined'],
 Taunt:['Point','Beckon','Challenge','Dismiss','Salute','Double dare'],
 Recover:['Regain balance','Catch breath','Shake off','Brace and rise']
};
// Pitch, yaw, roll, shoulder lift, jaw opening, brow, pelvis height.
const resting=[
 [.043,0,0,.035,.07,.03,.003],[.02,.46,.07,.08,0,-.07,0],[.036,-.44,-.072,.062,.024,.035,0],
 [.18,.047,.025,.51,.13,.08,.012],[-.24,.05,0,.12,.033,.17,-.028],[-.03,.14,.23,.045,0,-.19,0],
 [.14,.01,.01,.15,.025,-.05,.017],[-.047,.04,.035,.26,.031,.045,-.008]
];
const expressions=[
 [.18,.06,.08,.21,.45,-.38,.009],[-.19,.11,.02,.24,.32,.35,-.021],
 [-.12,-.18,.17,.17,.08,.34,-.023],[-.32,.07,.09,-.08,.06,.07,-.019],
 [.25,-.09,0,.12,.14,-.14,.016],[.08,.16,-.17,.06,.26,-.086,.004],
 [.33,.045,.06,.73,.51,-.21,.019],[-.115,-.025,-.045,.18,.013,.25,-.012]
];
const challenges=[
 [-.09,.05,0,.05,.02,.11,0],[-.08,.12,-.11,.22,.19,-.14,0],
 [.16,.025,0,.52,.43,.25,.01],[.04,-.32,.14,.17,.08,-.12,.005],
 [.18,.06,-.13,.39,.03,-.17,.009],[-.19,.04,.035,.68,.34,.31,-.021]
];
const recoveries=[
 [-.14,-.15,.15,.34,.14,.14,-.024],[-.28,.035,.036,.08,.34,.09,-.032],
 [.05,.18,-.11,.24,.08,.19,-.014],[-.21,.05,-.015,.38,.19,-.11,-.042]
];
// Step reach, knee lift, forward drive, vertical travel, shoulder swing.
const strides=[[.71,.78,.035,.009,.64],[.54,1.13,.092,.005,.47],[1.06,.86,.067,.014,.89],[.82,1.08,.11,.022,.73],
 [1.14,1.21,.19,.014,1.2],[1.03,1.36,.13,.036,1.07],[1.19,1.02,.245,.009,1.31],[.77,1.18,-.092,.023,.85]];
// Shoulder elevation, torso coil, windup duration, recoil, hand spread.
const strikes=[[.37,.24,.31,.12,.06],[-.13,.57,.27,.21,.42],[.06,.12,.195,.075,.13],[.22,.46,.35,.39,.29]];
function sequence(a,id,time,phase,age,weight,emotion,pointing,quiet){
 const mode=a.motion,choice=a.choice||0,shot=a.attack,variant=(a.variant||0)&3;
 const ramp=(u,d)=>ease(u/d)*ease((1-u)/d);
 const t=a.motionTime??time,cycle=(t%3)/3,near=shot?ease(age/.24)*ease((1.74-age)/.58):0;
 const row=[0,0,0,0,0,0,0];
 function addPose(p,f){for(let i=0;i<7;i++)row[i]+=p[i]*f}
 const idleIndex=mode==='Idle'?choice:(Math.floor((time+id*.71)/4.6)+id*3)%8;
 const idleU=mode==='Idle'?cycle:((time+id*.71)%4.6)/4.6;
 const relax=quiet?0:mode==='Idle'?ramp(idleU,.32):mode?0:(1-weight)*(1-pointing)*(1-near)*ramp(idleU,.28);
 if(relax>0){
   addPose(resting[idleIndex],relax);
   if(idleIndex===7){row[1]+=.21*sin(4*T*idleU)*relax;row[3]+=.12*cos(3*T*idleU)*relax}
 }
 const react=mode==='React'?choice:emotion>0?4+((id+variant)%4):(id+variant)%4;
 const strength=quiet?0:mode==='React'?ramp(cycle,.36):Math.abs(emotion);
 addPose(expressions[react],strength);
 if(react===5||react===2)row[0]+=.081*strength*sin(14*t);
 const taunt=mode==='Taunt'?choice:(a.taunt??id%6);
 const dare=quiet?0:mode==='Taunt'?ramp(cycle,.31):pointing;
 addPose(challenges[taunt],dare);
 const recover=mode==='Recover'?choice:variant;
 const u=mode==='Recover'?cycle:sat((age-.55)/1.36);
 const rest=quiet?0:mode==='Recover'?ramp(u,.29):shot?ramp(u,.32)*(.57+.31*(a.ultimate?1:0)):0;
 addPose(recoveries[recover],rest);
 if(recover===2)row[1]+=.17*sin(3*T*u)*rest;
 const raw=Math.abs(a.bank||0),sign=(a.bank||0)<0?-1:1;
 const bank=mode==='Turn'?(choice%2?1:-1)*[.27,.62,.99][choice>>1]*ramp(cycle,.29):sign*raw*weight;
 const bankLoad=quiet?0:bank*(1-.74*near);
 row[1]+=.27*bankLoad;row[2]-=.14*bankLoad;row[6]-=.023*bankLoad*bankLoad;
 const selected=mode==='Walk'?choice:mode==='Chase'?4+choice:null;
 const q=phase/T+id*.71,k=Math.floor(q),blend=ease((q-k-.68)/.32);
 const speed=selected==null?ease(((a.pace??.78)-.21)/.65):0;
 const gaitIndex=n=>((n%4)+4)%4;
 const gaitAt=(n,j)=>strides[gaitIndex(n)][j]*(1-speed)+strides[4+gaitIndex(n)][j]*speed;
 const locomotion=selected==null?strides[0].map((_,j)=>gaitAt(k,j)*(1-blend)+gaitAt(k+1,j)*blend):strides[selected];
 return {row,dare,taunt,bankLoad,locomotion,force:shot?strikes[variant]:[0,0,.29,0,0]}
}
// Character beats: head cant, response tempo, nod depth and brow lift.
const attentionStyle=[
 [.11,3.8,.04,.004],[-.14,2.7,.065,.008],[.045,1.35,.11,.003],
 [-.16,4.2,.044,.009],[.025,1.2,.14,-.005],[.09,3.6,.055,-.004],
 [-.055,2.2,.087,.005],[.12,1.45,.072,.007],[-.065,2.6,.052,.004],
 [.018,5.2,.022,-.002],[-.03,1.8,.12,-.006],[.085,3.15,.057,.008]
];
function animate(shape,id,a,yaw,time,age,aim,pointing,emotion,terrain,quiet){
 const {joints,side}=shape,H=a.size,weight=a.weight||0,phase=quiet?0:(a.phase||0),g=sin(phase),sway=cos(phase);
 const {row,dare,taunt,bankLoad,locomotion,force}=sequence(a,id,time,phase,age,weight,emotion,pointing,quiet);
 const [reachStep,kneeLift,drive,bounce,swing]=locomotion;
 const [liftArm,coil,windTime,kick,flareOut]=force;
 const wind=ease(age/windTime)*ease((.54-age)/(.54-windTime)),snap=ease((age-.27)/.27)*ease((1.4-age)/.75),free=1-ease(age/.22)*ease((1.5-age)/.85);
 const style=a.attack,lock=style?ease(age/.3)*ease((1.22-age)/.47):0;
 aim*=1-lock;
 const [mass,balance,twist,rate,frequency,amplitude,delay,leanRun]=gait[id];
 const limit=(v,r)=>Math.max(-r,Math.min(r,v)),idle=quiet?0:1,turn=limit(a.bank||0,1)*weight*idle;
 const variant=sin((a.variant||0)*2.39+id*.83),beat=stroke(id,time);
 const rest=idle*(1-lock)*(.64*sin(time*.93+id)+.36*sin(time*1.49+id*.61));
 // Phase-locked harmonics let exertion rise without resetting the chest.
 const lungs=breathPhase(id,time);
 const fatigue=idle*(a.fatigue||0);
 const obstacle=idle*(a.clearance||0),lastLap=idle*(a.ascend||0);
 const crest=lastLap*sin(time*(1.7+.14*id)+id);
 const effort=idle*Math.min(1,.29*fatigue+.27*weight+.34*(a.rage||0)+.3*(a.pressure||0)+.36*(a.stagger||0));
 const breath=idle*(sin(lungs)*(1-.18*effort)+effort*(.42*sin(2*lungs-.41)+.09*sin(3*lungs)));
 const roar=Math.max(wind,Math.abs(emotion)),blink=blinkAt(id,time);shape.breath=breath;
 shape.blink=quiet||id===8||id===9?0:Math.max(blink,.34*wind,.27*Math.abs(emotion));
 const ca=cos(yaw),sa=sin(yaw),world=([x,y,z])=>[a.x+H*(ca*x+sa*z),terrain(a.x,a.z)+a.y+H*y,a.z+H*(ca*z-sa*x)];
 const bank=quiet?0:Math.sin(time*1.4)*weight*(id===8?.22:id===9?.127:.024);
 const stride=weight*(1-ease((a.lift||0)/75)),air=ease((a.lift||0)/86);
 const landing=(a.landing||0)*idle;
 const elapsed=Math.max(0,age-.54),settling=age<1.95?sin(elapsed*12)*Math.exp(-4.6*elapsed)*ease((1.95-age)/.35)*idle:0;
 const pulse=(start,peak,end)=>style?ease((age-start)/(peak-start))*ease((end-age)/(end-peak)):0;
 const hipDrive=pulse(.13,.38,.82),chestDrive=pulse(.21,.47,.94),armDrive=pulse(.32,.54,1.02);
 const plant=a.plant&&!quiet?ease((age-.14)/.30)*ease((1.05-age)/.41)*(1-air):0;
 const braceLoad=pulse(.035,.32,.91),follow=kick*pulse(.5,.71,1.42);
 const settleBack=follow+kick*settling,brake=Math.max(0,-drive)*7;
 const support=cos(phase-.13)*stride*(1-.67*braceLoad);
 const heel=stride*Math.max(0,cos(2*phase-.17))**8;
 const lagWave=idle*(stride*sin(phase*2-1.87)*.54+settling*.8+.37*sin(time*2.7+id));
 // A weight-bearing forelimb becomes a throwing arm when the guardian rears.
 const quad=(id===1||id===6)?stride*(1-ease(age/.31)*ease((1.77-age)/.64))*(1-pointing):0;
 const bound=sin(phase*2-.5),gallop=id===6?.73:.48;
 // Broad stop gesture. Grounded beasts lower their shoulders while the
 // flyers flare their wings. Keep the wrist and elbow constraints below.
 const guard=(a.guard||0)*idle;
 // Match the tower travelling to the palms, then release at the socket time.
 const tower=id===4&&style==='lift';
 const grip=idle*(style==='lift'||style==='cast'?ease((age-(tower?.18:.055))/(tower?.18:.19))*ease((.62-age)/.086):0);
 const inertia=idle*(.54*stride*sin(phase-.77)+.31*turn+.46*landing-.33*settling);
 const snapBack=idle*(age>.54&&age<1.6?sin(15*(age-.54))*Math.exp(-4*(age-.54)):0);
 const exitBeat=idle*(a.defeat||0),flourish=sin(PI*exitBeat);
 const retreat=idle*(a.exitBank||0),entry=idle*(a.entryTwist||0);
 const voice=idle*(a.speech?.[0]||0),hiss=idle*(a.speech?.[1]||0);
 const [cant,tempo,nod,browLift]=attentionStyle[id];
 const accent=idle*(a.speech?.[2]||0),intent=idle*(1-lock)*(1-(a.defeat||0));
 const urgency=intent*(a.pressure||0),attention=intent*(a.shoulderAim||0);
 const beatWeight=intent*(.5-.5*cos(time*tempo+id))**4*(.23+.41*voice+.36*urgency);
 // Follow-through after heel contact without changing the planted foot targets.
 const compression=idle*stride*mass*(.008+.004*urgency)*Math.max(0,cos(2*phase-.54))**6;
 const dragLoad=idle*(.46*turn+.38*landing+.16*settling);
 const shock=idle*(a.startle||0),scowl=idle*(a.frustrated||0);
 const delight=idle*(a.celebrate||0),focusLoad=idle*(a.lastStand||0);
 if(id!==8&&id!==9)shape.blink=Math.max(blink*idle,Math.min(.91,shape.blink*(1-.84*shock)+.24*scowl+.13*focusLoad+.085*fatigue));
 const arrive=(a.arrive||0)*idle,feint=(a.feint||0)*idle,finish=(a.lastStand||0)*idle;
 const resolve=idle*Math.max(guard*.63,finish,.57*(a.read||0),(a.temper||0)*free,(a.watch||0)*.75);
 const recoilLoad=idle*(landing+.72*(a.touchdown||0));
 const sneer=idle*Math.max(0,emotion)*(1-lock);
 const hold=guard*(.86+.10*sin(time*1.73+id)+.04*breath);
 const spread=hold*(id===4||id===10?1.12:id===2?.55:.86);
 const bones=shape.pose||(shape.pose=new Float32Array(112*4));
 let socket,tip;

 // Cast style: reach, elbow flare, side bend, lag, reaction.
 const [reach,flare,lean,lag,mood]=styles[id];
 const recoil=ease((age-.54)/.17)*ease((1.32-age)/.61),miss=Math.max(0,-emotion);
 const power=Math.max(wind,snap,lock);
 const load=wind-.68*snap,brace=sin(phase-.47)*stride;
 const impact=stride*Math.max(0,cos(2*phase-.31))**6;
 const settle=stride*sin(2*phase-.65)*Math.max(0,cos(phase*2-1.1))**2;
 // The same clock drives the chest, the exhale and the secondary motion.
 const interest=idle*(1-lock)*(a.interest||0),temper=idle*(1-lock)*(a.temper||0);
 const windowTime=(time+id*1.317)%9.8;
 const stretch=ease((windowTime-3.1)/.82)*ease((5.57-windowTime)/1.16)*idle*(1-lock)*(1-interest)*(1-pointing)*(1-weight*.84);
 const glance=.12*sin(time*2.3+id)*stretch;
 const offset=Math.max(0,age-1.23);
 const triumph=Math.max(0,emotion)*sin(offset*7.6+id*.83);
 const flinch=miss*sin(offset*11.2)*Math.exp(-offset*.78);
 shape.blink=Math.max(shape.blink,quiet?0:.22*wind+.13*temper+.14*miss);
 for(let i=0;i<joints.length;i++){
   const j=joints[i],n=j.name,s=n.includes('-')?-1:1,cast=s===side,walk=s*g*stride;
   let x=0,y=0,z=0,dx=0,dy=0,dz=0;
   if(n.startsWith('thigh')){
     const off=(s<0?PI:0)+Number(n.split(':')[1])*PI;
     const p=atan2(sin(phase+off),cos(phase+off));
     const baseContact=1-ease((Math.abs(p)-.48-.06*mass)/.74);
     const mix=a.contact&&!quiet?stride*(baseContact+(1-baseContact)*plant):0;
     j.mix=joints[i+1].mix=joints[i+2].mix=0;
     if(mix>0)stance(joints,i,a,yaw,terrain,mix,phase-p,plant)
   }
   if(n==='hips'){y=.084*g*weight+side*(.17*wind-.14*snap);z=bank+.041*brace;dy=-.021*wind-.012*snap-.014*stride*Math.pow(Math.max(0,cos(phase*2)),5);dx=.017*sway*stride;dy-=.006*impact}
   else if(n==='spine'){x=-.083*weight-.17*snap+.12*wind+.02*breath;y=side*(.37*wind-.32*snap)-.14*g*weight;z=-side*lean*load-.048*brace+mood*miss*.46;dy=.006*breath-.013*recoil;x+=.064*recoil+.11*miss+.035*settle;z-=.023*brace}
   else if(n==='head'){y=(a.lookLag||0)*(1-lock)*.78+aim*.78+.052*sin(time*1.1)-side*(.33*wind-.31*snap);x=-.16+.19*roar+.04*breath+.07*weight;z=-bank*.6+mood*miss+.048*brace;x-=.16*miss+.06*recoil+.028*settle;y+=.13*miss*sin(time*8+id)}
   else if(n==='eyes'){dx=-aim*.017-.0022*intent*Math.tanh(5*sin(time*2.91+id))+.003*feint;dz=(id===9?.004:.019)*shape.blink;dy=.002*breath-.003*wind}
   else if(n==='jaw'){x=.044+.41*roar+.038*breath+.064*roar*sin(time*16);dy=-.006*roar;dx=.009*Math.max(0,emotion);z=emotion*.094}
   else if(n.startsWith('brow')){z=s*(.12+.31*roar);dy=.008*emotion*s-.006*wind-.012*shape.blink}
   else if(n==='crest'){z=.036*sin(time*2)+.07*g*weight;x=.026*breath+lag*(.27*recoil-.23*wind+.14*brace+.058*settle);z+=.028*brace}
   else if(n==='wheel')z=time*(id===0?.54:1.4);
   else if(n.startsWith('arm')){
     x=.33*walk*(cast?free:1)+.02*breath;
     if(cast)x+=wind*reach+snap*(.89+.13*lean)+pointing*.82-.21*recoil;else x+=.37*snap-.28*wind;
     z=s*(.035+flare*wind+.07*roar+lag*recoil);y=s*.092*walk+(cast?.17*s*wind-.23*s*snap:0);if(!cast)z+=s*miss*.42
   }else if(n.startsWith('fore')){x=.15+Math.max(0,-walk)*.39;if(cast)x+=.69*wind-.17*snap-.16*pointing}
   else if(n.startsWith('hand')){x=cast?.29*wind-.3*snap+.105*recoil:.055*walk;y=-s*.17;z=s*.069*settle}
   else if(n.startsWith('thumb')){y=-s*(.19+(cast?.68*wind-.44*snap:0));x=cast?-.41*wind+.23*snap:-.27}
   else if(n.startsWith('digits')||n.startsWith('index')){
     x=-.27-.09*breath-.077*walk;
     if(cast)x+=-.79*ease(age/.19)*ease((.576-age)/.056)+.49*ease((age-.49)/.05)*ease((.93-age)/.36)+(n.startsWith('index')?.86:-.72)*pointing
   }else if(/^(thigh|shin|foot)/.test(n)){
     const ph=phase+(s<0?PI:0)+Number(n.split(':')[1])*PI;
     const f=sin(ph)*stride*reachStep*(1-.48*braceLoad),h=ease(Math.max(0,-cos(ph)))*stride*kneeLift*(1-.68*braceLoad);
     
     const bend=.19+.82*h+.58*air+.29*wind+.17*heel+.32*landing;
     if(id===5&&n.startsWith('thigh'))z+=s*(.18+.24*h+.065*sin(ph));
     if(n.startsWith('thigh'))x=.53*f+.5*bend;
     if(n.startsWith('shin'))x=-bend;
     if(n.startsWith('foot')){
       x=.5*bend-.53*f-.28*h;
       // Correct contact in parent space after hip and knee rotation.
       const shin=joints[j.parent],ankle=local(shin,j.p),pt=world(ankle);
       const target=(terrain(pt[0],pt[2])-terrain(a.x,a.z)-7)/H+.06-a.y/H;
       const plant=(1-h)*(1-air);
       x+=plant*Math.atan2(terrain(pt[0]+sa*6,pt[2]+ca*6)-terrain(pt[0]-sa*6,pt[2]-ca*6),12);
       const correction=rotate([-shin.q[0],-shin.q[1],-shin.q[2],shin.q[3]],[0,Math.max(-.072,Math.min(.072,target-ankle[1]))*plant,0]);
       dx=correction[0];dy=correction[1];dz=correction[2]+.053*f*plant
     }
   }else if(n.startsWith('rotor'))y=s*time*9;
   else if(n.startsWith('wing')){z=s*(.37*sin(time*(id===3?4.5:id===5?6:2.9))+.19*wind);y=-s*.13*breath+.065*settle;x=.047*brace-.045*recoil}
   else if(n.startsWith('tip')){z=s*(.3*sin(time*(id===3?4.5:id===5?6:2.9)-1.1)+lag*(wind-recoil));x=.18*breath+miss*mood+.081*settle+.094*recoil}
   else if(id!==2&&n.startsWith('tail')){
     const [u,v]=n.slice(4).split(':').map(Number),f=time*(id===2?2.6:1.86)+u*.69-v*.74;
     z=(id===1?.105:.19)*sin(f);x=.186*cos(f)+.12*wind;y=.11*sin(f*1.31)+.067*brace*sin(v+.6)+.051*recoil
   }
   if(n.startsWith('arm')||n.startsWith('fore')||n.startsWith('hand')){
     if(n.startsWith('arm'))j.mix=joints[i+1].mix=joints[i+2].mix=0
   }
   // Torso leads a change of direction. Appendages trail it in their own phase.
   if(n==='hips'){
     dx+=balance*stride*cos(phase-.24);dy-=mass*(.015*impact+.017*landing);
     z+=.064*stride*cos(phase-.18)*mass+.11*turn;
     y+=.052*stride*sin(phase+.18)+.058*variant*wind;
     if(id===9){z+=.18*turn;x-=.09*stride;dy+=.006*sin(time*3.72)*idle}
     if(id===11){dy+=.021*sin(time*1.21)*idle;z+=.034*sin(time*.85)*idle}
   }else if(n==='spine'){
     x+=(.083-leanRun)*stride-.075*landing+.04*settling+.032*variant*wind;
     y+=(.14-twist)*g*stride+.12*turn+.044*rest;
     z-=.045*stride*cos(phase-.18)*mass+.075*turn;
     if(id===1||id===6)x+=.077*stride*sin(2*phase-.39);
     if(id===7)z+=.028*stride*sin(phase*.5+.63);
     if(id===2||id===8)y+=.089*sin(beat-.33)*idle;
     if(id===10)y+=.075*side*wind-.084*side*snap
   }else if(n==='head'){
     x+=.029*rest-.049*settling+.041*stride*sin(2*phase-.81)*mass;
     y+=.07*rest+.068*turn+.052*variant*wind;
     z+=.034*emotion+.032*stride*cos(phase+.18);
     if(id===2){y=.46*Math.tanh(y/.58);x=.27*Math.tanh(x/.31)}
     if(id===0){y+=.145*idle*Math.tanh(4*sin(time*.61))*(1-lock);z-=.11*turn}
     if(id===6)x+=.091*stride*sin(2*phase-1.04);
     if(id===9)z-=.22*turn;
     x=limit(x,.84);y=limit(y,id===0?1.36:.98);z=limit(z,.48)
   }else if(n==='eyes'){
     dx-=.0035*idle*sin(time*5.01+id)*cos(time*1.68);dy+=.003*emotion-.002*wind
   }else if(n==='jaw'){x+=.07*Math.max(0,emotion)+.022*rest}
   else if(n.startsWith('brow')){z+=s*(.12*miss-.09*Math.max(0,emotion));dy+=s*.003*emotion}
   else if(n==='crest'){
     x+=.09*settling+.04*landing+.05*stride*sin(phase*2-1.37);z-=.15*turn;
     if(id===6)x+=.069*stride*sin(phase*2-1.96)
   }else if(n.startsWith('arm')){
     x+=.074*rest+.092*variant*wind+(cast?.048:-.046)*settling;
     z+=s*(.024*breath+.087*variant*wind+.054*landing)
   }else if(n.startsWith('fore')){x+=.12*stride*Math.max(0,-s*sin(phase-.69))+.065*wind*variant}
   else if(n.startsWith('hand')){z+=s*.053*settling;x+=.069*stride*sin(phase-.87)}
   else if(n.startsWith('digits')||n.startsWith('thumb')||n.startsWith('index')){
     x+=.051*sin(time*1.56+s+(n.startsWith('thumb')?1:0))*idle+.064*stride*sin(phase-.96);
     if(style==='lift'||style==='clap')x-=.24*wind
   }else if(n.startsWith('wing')||n.startsWith('tip')){
     const tip=n.startsWith('tip'),angle=beat-(tip?delay:0);
     z=s*(amplitude*(tip?.76:1)*sin(angle)+.17*wind)+turn*(tip?.26:.17);
     x+=.14*cos(angle)*idle;y+=s*.19*cos(angle-.21)*idle;
     if(id===8)z+=s*.135*sin(angle-.57)*idle;
     if(id===3&&tip)y-=s*.19*Math.max(0,cos(angle))*idle
   }else if(id!==2&&n.startsWith('tail')){
     const [branch,segment]=n.slice(4).split(':').map(Number),lag=segment*.42+branch*.24;
     y+=.092*stride*sin(phase-lag)-.129*turn*cos(lag*.41);
     x+=.045*settling*cos(lag)+.09*landing*sin(lag);

     if(id===1)z+=.118*sin(time*(1.16+branch*.052)-lag)*idle
   }
   if(n==='head'){
     x+=.12*stretch-.15*interest-.058*temper+.108*triumph;
     y+=glance+.107*flinch;z+=.065*interest*sin(time*1.27+id);
     if(id===2){x=limit(x,.27);y=limit(y,.46)}
   }else if(n==='spine'){
     x+=.09*stretch-.072*interest+.058*triumph-.049*flinch;
     y+=.061*stretch*cos(id+time)
   }else if(n.startsWith('brow')){
     z+=s*(.156*temper+.091*interest-.062*triumph);dy+=.003*stretch
   }else if(n==='jaw'){
     x+=.082*temper+.18*stretch+.075*triumph;dx+=.003*flinch
   }else if(n.startsWith('arm')){
     z+=s*(.27*stretch+.125*triumph);x+=.19*stretch+.127*flinch
   }else if(n.startsWith('wing'))z+=s*(.23*stretch+.19*triumph);
   if(style&&power){
     const two=style==='lift'||style==='slam'||style==='clap';
     if(n==='hips'){dy-=(two?.043:.021)*wind;z+=side*.057*load;dx+=side*.022*load}
     if(n==='spine'){
       if(two){y*=1-power;x+=style==='clap'?.11*load:.32*load}
       if(style==='dive'||style==='charge'){x+=.22*wind-.49*snap;dz-=.052*snap}
       if(style==='tail'||style==='spin')y+=side*(.69*wind-.96*snap+.22*recoil);
       if(style==='breath'||style==='focus')x+=.23*wind-.09*snap;
       if(style==='surge'||style==='storm'){x+=.36*wind-.17*snap;dy+=.037*snap}
     }
     if(n==='jaw'&&style==='breath')x+=.49*snap;
     if(n==='head'&&['breath','charge','focus','storm'].includes(style)){y*=1-power;x+=.17*wind-(style==='charge'?.41:.17)*snap}
     if(n.startsWith('wing')||n.startsWith('tip')){
       const flap=style==='wing'||style==='storm'||style==='surge';
       z+=s*(flap?.74*load:style==='dive'?-.54*snap:.12*wind);y+=s*(flap?.54*snap:.08*load)
     }
     if(n.startsWith('tail')){
       const seg=Number(n.split(':')[1]);
       if(style==='tail')y+=side*(.42*wind-.6*snap)/(1+.36*seg);
       if(style==='lash'||style==='lift'||style==='surge')x+=(.62*wind-.52*snap)/(1+.33*seg)
     }
     if(n.startsWith('arm')){
       if(style==='storm'||style==='surge'){x+=.84*snap;z+=s*.81*power}
       if(style==='punch'&&cast){x+=.46*snap;y-=s*.28*snap}
       if(two){
         // Two-link arm in chest space. Keep the elbow outside the rib cage.
         const fore=joints[i+1],hand=joints[i+2],clap=style==='clap';
         const target=[s*(clap?.012+.26*wind:.047),clap?.15:.12+.24*wind-(style==='slam'?.13:0)*snap,-(clap?.221:.244)+.079*wind+(style==='slam'?.056*snap:0)];
         const A=sub(fore.p,j.p),B=sub(hand.p,fore.p),U=hypot(...A),V=hypot(...B);
         const d=sub(target,j.p),axis=unit(d),length=Math.max(.04,Math.min(U+V-.001,hypot(...d)));
         const h=(U*U-V*V+length*length)/(2*length),pole=unit(cross(axis,cross([s,-.24,.08],axis)));
         const upper=add(mul(axis,h),mul(pole,Math.sqrt(Math.max(0,U*U-h*h))));
         j.goal=align(A,upper);fore.goal=product(inv(j.goal),align(B,sub(mul(axis,length),upper)));
         hand.goal=inv(product(j.goal,fore.goal));j.mix=fore.mix=hand.mix=power
       }
     }
   }
   // Balance over the loaded foot, then drive from pelvis to chest to wrist.
   const [pitch,look,tilt,raise,open,brow,sink]=row;
   if(n==='hips'){
     dx+=(.026+.009*braceLoad)*support-.022*bankLoad;
     dy-=.012*fatigue*free+.006*compression;
     dy+=sink+stride*(bounce*sin(phase)**2-.009*mass*heel)-.029*braceLoad;
     z+=.043*support-.054*bankLoad;
     y+=side*coil*(.53*wind-.36*hipDrive);
     x+=.057*stride*brake+.054*settleBack;
   }else if(n==='spine'){
     x+=.072*fatigue*free-.046*lastLap+.09*obstacle*free+.028*breath*fatigue+.035*wind*mass;
     x+=pitch*.48+stride*(leanRun-drive)-.13*hipDrive+.14*settleBack;
     y+=look*.37+side*coil*(wind-.48*chestDrive)+.17*bankLoad;
     z+=tilt*.44-.061*support+.065*bankLoad;
     if(id===1||id===6)x+=stride*(id===6?.076:.106)*sin(2*phase-1.23);
     if(id===4||id===7)x-=.063*heel;
     if(id===10)y+=side*.14*chestDrive;
   }else if(n==='head'){
     x+=pitch*.68+.064*braceLoad-.068*settleBack;
     y+=look*.78+.048*support+.025*intent*sin(time*1.93+id);
     x+=.044*fatigue*free-.065*shock+.07*exitBeat;z+=tilt*.77-.097*bankLoad;
     if(id===0)z-=.13*turn;
     if(id===6)x-=.113*stride*sin(phase*2-1.78);
     if(id===2){x=limit(x,.27);y=limit(y,.46);z=limit(z,.37)}
     else{x=limit(x,.92);y=limit(y,id===0?1.42:1.04);z=limit(z,.55)}
   }else if(n==='eyes'){dx-=.008*look;dy+=.006*pitch}
   else if(n==='jaw')x=Math.max(.01,Math.min(.94,x+open));
   else if(n.startsWith('brow')){z+=s*brow;dy-=.037*brow}
   else if(n==='crest'){z+=.28*tilt-.081*bankLoad;x+=.091*follow+.052*lagWave}
   else if(n.startsWith('arm')){
     z+=s*(raise+flareOut*wind+.095*bankLoad);
     x+=(swing-1)*.41*walk+raise*.49+liftArm*wind-.18*follow;
     if(id===1||id===6)x+=stride*.36*sin(phase+PI*(s<0?1:0)-.72);
     if(id===4)x-=.16*stride*cos(phase)*s;
     if(cast)x+=.17*armDrive;
     if(cast&&dare){
       x+=dare*[.28,.16,.24,-.35,.56,-.18][taunt];
       y+=s*dare*[0,-.28,.17,.53,-.38,.32][taunt]
     }
   }else if(n.startsWith('fore')){
     x+=.108*stride*sin(phase-.91)*s+.14*follow;
     if(cast&&dare)x+=dare*[0,.69+.38*sin(8*time),.32,.12,1.03,.74][taunt]
   }else if(n.startsWith('hand')){
     x+=.17*follow+.135*lagWave;
     if(cast&&dare)z+=s*dare*(taunt===1?.38*sin(9*time):taunt===3?.64:.21)
   }else if(n.startsWith('digits')||n.startsWith('index')||n.startsWith('thumb')){
     x+=.18*armDrive-.15*follow;
     if(cast&&taunt===1)x+=dare*.45*sin(8*time-.64)
   }else if(n.startsWith('wing')||n.startsWith('tip')){
     const tip=n.startsWith('tip'),span=tip?1:.43;
     z+=s*(raise*.72+wind*flareOut+span*(.1*lagWave+.13*follow));
     x+=span*(.23*bankLoad+liftArm*wind);
     if(id===8){z+=s*.19*idle*sin(beat-2.24*span);y+=s*.14*idle*cos(beat-1.64*span)}
     if(id===3)y+=s*span*.21*idle*Math.max(0,-cos(beat-.87));
     if(id===0)x+=span*.13*idle*sin(beat-.75)
   }else if(n.startsWith('rotor')){
     x+=.11*drive*stride+.09*s*bankLoad;z+=s*(.15*raise+.09*wind)+.14*tilt
   }else if(n.startsWith('tail')&&id!==2){
     const [strand,k]=n.slice(4).split(':').map(Number);
     const ripple=sin(phase-.69*k+strand*.33);
     x+=stride*.068*ripple+.089*follow*cos(.66*k);
     y-=bankLoad*.21/(1+k)+.046*lagWave;
     if(id===1){z+=.087*idle*sin(time*(1.41+strand*.037)-k*.8+strand);x=limit(x,.55);y=limit(y,.73)}
   }
   if(n==='jaw'){x+=.042*sin(time*14+id)*roar+.047*breath;dy-=.003*open}
   if(n.startsWith('digits')||n.startsWith('index')||n.startsWith('thumb')){
     if(style==='lift'||style==='cast'&&cast){
       const grasp=ease(age/.18)*ease((.55-age)/.078);
       x-=(n.startsWith('thumb')?.29:.42)*grasp;y-=s*.102*grasp
     }
   }
   // Damped follow-through with phase offsets along the kinetic chain.
   const elapsed=Math.max(0,age-.54);
   const fallBack=a.stagger||0,loss=a.defeat||0,temperament=(id%4)*.07;
   if(n==='spine'){
     x+=.31*fallBack-.37*loss+.07*(a.rage||0)*wind;
     z+=.19*(a.stumble||0)+.1*(a.hurtSide||0);
     x+=.13*idle*Math.abs(a.catchStep||0);
     y+=.16*(a.challengeTurn||0)
   }
   if(n==='head'){x+=.23*fallBack-.48*loss+.16*(a.celebrate||0);z+=.12*loss*sin(time*5+id)}
   if(n==='jaw')x+=.32*(a.challengeTurn||0)+(.19+temperament)*(a.celebrate||0);
   if(n.startsWith('arm')){
     x-=.27*fallBack+.24*loss;
     z+=s*.31*idle*Math.abs(a.catchStep||0)*free;
     if(a.mode==='Twin slam'||a.mode==='Grab')x+=.48*wind+.31*snap;
     if(a.mode==='Sweep')y+=side*(.57*wind-.62*snap);
     if(a.mode==='Uproot'||a.mode==='Salvage')x-=.44*wind;
     z+=s*(.22*(a.challengeTurn||0)+.14*(a.rage||0)*wind)
   }
   if(n.startsWith('wing'))z+=s*(.18*(a.rage||0)-.38*loss-.25*fallBack);
   if(n.startsWith('fore')&&a.mode==='Grab')x+=.29*wind;
   if(n.startsWith('hand')&&a.mode==='Sweep')y+=s*.36*snap;
   if(n.startsWith('thigh')&&a.mode==='Stomp'&&cast)x+=.36*wind;
   const spring=idle*Math.exp(-4.8*elapsed)*sin(elapsed*12)*ease(elapsed/.11)*(a.ultimate?1.32:1);
   const braceDrop=idle*impact*(1-lock);
   if(n==='hips'){dy-=.004*braceDrop;dx-=side*.009*wind}
   if(n==='spine'){x+=.092*spring+.026*braceDrop;y-=side*.085*spring}
   if(n==='head'){x-=.066*spring+.017*braceDrop;z+=.027*flinch}
   if(n==='jaw')x+=.026*spring+.042*miss;
   if(n==='eyes'){
     const focus=idle*(1-shape.blink)*(1-lock);
     dx+=focus*.0019*Math.tanh(7*sin(time*2.21+id));
     dy+=focus*.0012*sin(time*3.13+id)
   }
   if(n.startsWith('arm')){dx+=s*.005*wind;dz-=.011*(cast?snap:wind);dy+=.006*spring}
   if(n.startsWith('hand'))x+=.13*spring*(cast?1:.32);
   if(n.startsWith('tip'))z+=s*(.12*spring+.056*idle*sin(time*3.8-1.2+s*.15));
   if(n.startsWith('wing')&&id===5)y+=s*(.29*wind+.19*snap);
   if(n==='crest'&&id===7)x+=.062*idle*sin(time*1.85+.8);
   if(guard){
     const near=limit((a.guardSide||0)*s*1.6,.62);
     if(n==='hips')dy-=.019*guard;
     if(n==='spine'){x-=.16*guard;y-=.21*hold*a.guardSide}
     if(n==='head'){x+=.105*hold;y+=.14*hold*a.guardSide}
     if(n.startsWith('arm')){z+=s*spread*(.79+.29*near);x+=hold*(.48+.22*near)}
     if(n.startsWith('fore'))x+=.31*hold;
     if(n.startsWith('hand')){x-=.35*hold;y-=s*.28*hold}
     if(n.startsWith('wing')){z+=s*.35*hold;y-=s*.24*guard}
   }
   // Counter-rotate hips and shoulders before the release. At contact
   // flex the trunk first, letting the neck catch up with the pelvis.
   if(n==='hips'){
     dy-=.026*recoilLoad;
     z+=(a.entryRoll||0)*idle;
     y+=.13*feint
   }
   if(n==='spine'){
     x-=.19*recoilLoad+.12*finish;
     y-=.53*feint;z+=.12*feint
   }
   if(n==='head'){
     x+=.11*recoilLoad-.14*resolve+.14*sneer;
     y+=.21*feint;
     if(id===6||id===5)x-=.27*guard
   }
   if(n.startsWith('brow')){
     z+=s*(.27*resolve-.15*sneer)+.09*feint;
     dy-=.007*resolve;dy+=.006*s*sneer
   }
   if(n==='eyes'){dx-=.008*feint;dy-=.0026*resolve}
   if(n==='jaw')x+=.18*finish+.12*arrive+.074*sneer;
   if(n.startsWith('arm')){
     z+=s*(.31*arrive+.21*finish+.23*recoilLoad);
     x+=s*feint*.38
   }
   if(n.startsWith('wing'))z+=s*(.46*arrive+.32*finish+.14*recoilLoad);
   // Follow the escaping kart, then recoil through the shoulders.
   const snatch=(a.reachBack||0)*idle,overrun=(a.followThrough||0)*idle;
   const frustration=Math.abs(snatch);
   const missRecoil=(a.recoil||0)*idle;
   if(n==='hips'){dx+=.012*overrun-.009*missRecoil;dy-=.008*frustration}
   if(n==='spine')z-=.16*missRecoil;
   if(n==='head')z+=.12*missRecoil;
   if(n.startsWith('brow'))dy+=.006*s*missRecoil;
   if(n==='jaw'&&!a.speech)x+=.09*Math.abs(missRecoil);
   if(n==='spine'){y-=.31*snatch;z+=.14*overrun;x-=.09*frustration}
   if(n==='head'){y-=.24*snatch;x+=.17*frustration-.07*overrun}
   if(n.startsWith('brow')){dy-=.009*frustration;z+=s*.25*frustration}
   if(n==='jaw')x+=.27*frustration;
   if(n.startsWith('arm')){x+=.41*Math.max(0,s*snatch);z+=.18*overrun}
   if(n.startsWith('wing'))z+=s*.21*frustration-.17*overrun;
   if(n==='eyes'){
     dx-=.007*snatch+.003*side*snapBack;
     dy+=.003*shock-.0025*scowl+.0018*lastLap*sin(beat)
   }
   // Surprise precedes the scowl. Give recorded dialogue priority over the jaw.
   if(n.startsWith('brow')){
     dy+=.011*shock-.006*scowl+.005*delight*(s===side?1:.45);
     z+=s*(.17*scowl-.12*shock+.085*focusLoad+.046*lastLap)+.052*side*delight;
   }
   if(n==='head'){x+=.09*shock-.068*scowl+.029*breath*effort;z+=.074*delight*side}
   if(n==='jaw'&&!a.speech)x+=.21*shock+.042*effort*Math.max(0,-breath)+.083*Math.max(0,snapBack)+.056*lastLap*Math.max(0,breath);
   if(n==='spine'){x+=.023*breath*effort+.052*snapBack+.024*inertia;dy+=.0027*breath-.17*compression}
   if(n==='hips'){x-=.027*snapBack;dz+=.006*inertia}
   if(n.startsWith('hand'))x+=.117*snapBack;
   if(n==='hips'){dy-=compression;y+=entry*.58;z+=retreat*.38}
   if(n==='spine'){y+=entry*.42+retreat*.6;x+=(a.exitBow||0)*idle}
   if(n==='head'){y-=entry*.49;z+=retreat*.36;x+=.09*flourish}
   if(n==='crest'){x+=.12*inertia+.13*snapBack;z-=.08*turn}
   if(n.startsWith('wing'))z+=s*(.12*inertia+.27*retreat+.13*flourish);
   if(n.startsWith('tip'))x+=.11*inertia+.16*snapBack;
   if(n.startsWith('tail')&&id!==2)y+=.1*snapBack+.13*retreat;
   if(n==='wheel')z+=.34*flourish;
   if(n.startsWith('arm'))z+=s*(.11*flourish+retreat*.25);
   if(n==='spine'){y+=.19*attention;x-=.052*urgency+compression;z+=cant*.22*beatWeight}
   if(n==='eyes')dx-=.019*intent*(a.eyeLead||0);
   if(n==='head'){
     y-=.12*attention;z+=cant*beatWeight;
     x+=nod*(beatWeight+.42*accent)-.036*urgency;
   }
   if(n.startsWith('brow'))dy+=browLift*(beatWeight+.44*accent)-.003*urgency;
   if(n==='jaw'&&a.speech){
     x=limit(x*.29+.61*voice+.095*hiss+.064*accent,.91);
     dy-=.01*voice;dz-=.005*hiss
   }
   if(n==='head')x+=.028*voice+.052*obstacle*free+.035*crest;
   if(n==='jaw'&&!a.speech)x+=.036*fatigue*(1-breath);
   if(n.startsWith('wing'))z+=s*(.13*lastLap+.049*crest+.12*obstacle);
   if(n.startsWith('arm')&&!cast)z+=s*(.084*obstacle+.043*crest)*free;
   if(n.startsWith('brow'))dy+=.004*voice;
   if(n.startsWith('thumb')||n.startsWith('digits')||n.startsWith('index')){
     const thumb=n.startsWith('thumb');
     if(cast||style==='lift'){
       const delay=thumb?.048:n.startsWith('index')?.023:0;
       const release=idle*ease((age-.535-delay)/.066)*ease((.89+delay-age)/.21);
       x+=release*(thumb?.098:.19);
       y+=s*release*(thumb?.15:n.startsWith('index')?-.081:.042);
       const squeeze=grip*ease((age-(tower?.18:.06)-delay)/.105);
       const tension=squeeze*ease((age-.25-delay)/.12)*ease((.55-age)/.065);
       if(a.mode==='Grab'||a.mode==='Uproot')y-=s*.092*tension;
       x-=tension*(thumb?.14:n.startsWith('index')?.075:.17);
       z+=s*(thumb?.09:-.054)*tension;
       const open=idle*ease((age-.04)/.09)*ease((.31-age)/.12);
       x+=(thumb?-.28:-.23)*squeeze+.11*open;
       y+=s*((thumb?-.39:.065)*squeeze+(thumb?.17:-.035)*open);
       z+=s*(thumb?.16:-.055)*squeeze
     }
   }
   if(n.startsWith('tip')){x-=.23*dragLoad;z+=s*.088*dragLoad*sin(beat-.74)}
   if(n.startsWith('tail')&&id!==2)y+=.17*dragLoad*sin(phase-j.p[2]*11);
   if(n==='spine'){x=limit(x,1.02);y=limit(y,1.18);z=limit(z,.61)}
   if(n.startsWith('fore'))x=Math.max(.024,Math.min(2.23,x));
   if(n.startsWith('shin'))x=Math.max(-2.21,Math.min(0,x));
   if(n.startsWith('hand')){x=limit(x,.98);y=limit(y,.82)}
   const parent=joints[j.parent];let q=quat(x,y,z),shift=[dx,dy,dz];
   if(j.mix){
     const f=j.mix,sign=q.reduce((d,c,k)=>d+c*j.goal[k],0)<0?-1:1;
     q=unit(add(mul(q,1-f),mul(j.goal,f*sign)));
     shift=add(mul(shift,1-f),mul(j.shift||[0,0,0],f))
   }
   if(n.startsWith('fan')){
     const index=Number(n.split(':')[1]),flutter=sin(beat-.32*index);
     q=quat(.085*flutter+.18*wind,s*(id===5?.74*power:id===9?.36*turn:.079*flutter),s*(id===0?.14*flutter+.21*wind:.058*flutter))
   }
   if(quad>0){
     const blend=(from,to)=>unit(add(mul(from,1-quad),mul(to,quad*(from.reduce((v,x,k)=>v+x*to[k],0)<0?-1:1))));
     if(n==='hips'){shift[1]-=quad*(.043-.016*bound);shift[2]+=quad*.104}
     if(n==='spine')q=blend(q,quat(-1.43+.096*bound,.092*sin(phase),.057*cos(phase)));
     if(n==='head')q=blend(q,quat(1.29-.074*bound,.054*aim,.41*aim));
     if(n.startsWith('arm')){
       const fore=joints[i+1],hand=joints[i+2],P=local(parent,j.p);
       const ph=phase+(s<0?PI:0)+PI+gallop,step=atan2(sin(ph),cos(ph));
       const lift=ease(Math.max(0,-cos(ph))),plant=1-ease((Math.abs(step)-.39)/.83);
       const goal=[s*(form[id][0]+.013),-.439+.115*lift,-.181+.129*sin(ph)];
       if(a.contact&&plant>0){
         const mark=a.contact(phase-step,goal[0],-.181);
         const dx=(mark.x-a.x)/H,dz=(mark.z-a.z)/H;
         const target=[ca*dx-sa*dz,(terrain(mark.x,mark.z)-terrain(a.x,a.z)-7-a.y)/H+.061,ca*dz+sa*dx];
         for(let k=0;k<3;k++)goal[k]+=(target[k]-goal[k])*plant
       }
       const U=sub(fore.p,j.p),V=sub(hand.p,fore.p),u=hypot(...U),v=hypot(...V),d=sub(goal,P),axis=unit(d);
       const len=Math.max(.09,Math.min(u+v-.001,hypot(...d))),h=(u*u-v*v+len*len)/(2*len);
       const pole=unit(cross(axis,cross([s*.54,0,1],axis)));
       const upper=add(mul(axis,h),mul(pole,Math.sqrt(Math.max(0,u*u-h*h))));
       const first=align(U,upper),second=align(V,sub(mul(axis,len),upper));
       q=blend(q,product(inv(parent.q),first));
       fore.gait=product(inv(first),second);hand.gait=inv(second)
     }
     if(n.startsWith('fore')||n.startsWith('hand'))q=blend(q,j.gait);
     if(n.startsWith('paw'))q=blend(q,quat(.19*sin(phase+s),0,0))
   }
   if(n.startsWith('arm'))q=keepElbowOut(q,sub(joints[i+1].p,j.p),s);
   if(n.startsWith('fore')&&quad<.01&&!(j.mix>=1)){
     // Project a curling wrist away from the torso without changing bone length.
     const spine=joints[1],arm=product(inv(spine.q),parent.q);
     const elbow=rotate(inv(spine.q),sub(local(parent,j.p),spine.v));
     const segment=rotate(arm,rotate(q,sub(joints[i+1].p,j.p)));
     const wrist=add(elbow,segment),radius=form[id][0]+.033;
     const middle=elbow[2]+segment[2]*.5;
     const midGap=radius*Math.sqrt(Math.max(0,1-(middle/(form[id][1]+.041))**2));
     const margin=Math.max(0,midGap-s*(elbow[0]+segment[0]*.5));
     const gap=Math.max(s*wrist[0]+Math.min(.031,2*margin),radius*Math.sqrt(Math.max(0,1-(wrist[2]/(form[id][1]+.051))**2)));
     if(gap>s*wrist[0]&&gap>0&&wrist[1]<.2){
       const correct=ease((.20-wrist[1])/.065)*(1-(j.mix||0));
       const goal=[segment[0]+correct*(s*gap-wrist[0]),segment[1],segment[2]];
       q=product(inv(arm),product(align(segment,goal),product(arm,q)))
     }
   }
   if(id===7&&n.startsWith('tail'))q=product(q,quat(.15*snap,.061*sin(time*2.6+j.p[0]*32),.08*wind));
   if(id===1&&n.startsWith('tail'))q=tailClearance(joints,i,q);
   if(id===2&&n.startsWith('tail'))q=krakenLink(joints,i,beat,time,wind,snap,style,quiet);
   const o=sub(add(j.p,shift),rotate(q,j.p));
   j.q=parent?product(parent.q,q):q;j.v=parent?local(parent,o):o;
   bones.set(j.q,i*8);bones.set(j.v,i*8+4);
   if(n==='hand'+side){socket=world(local(j,add(j.p,[0,-.023,-.078])));tip=j}
 }
 if(!tip)socket=world(local(joints[1],[0,.105,-.226]));
 if(style){
   const part=(name,offset=[0,0,0])=>{const b=joints.find(j=>j.name===name);return b&&world(local(b,add(b.p,offset)))};
   const both=()=>{const l=part('hand-1',[0,-.023,-.078]),r=part('hand1',[0,-.023,-.078]);return l&&r&&mul(add(l,r),.5)};
   const end=prefix=>{const list=joints.filter(j=>j.name.startsWith(prefix));return list.length&&part(list[list.length-1].name)};
   if(['clap','lift','slam'].includes(style))socket=both()||end('tail')||socket;
   if(['tail','lash'].includes(style))socket=end(style==='tail'?'tail4:':'tail0:')||socket;
   if(style==='breath')socket=part('jaw',[0,0,-.104])||socket;
   if(['focus','charge','dive','spin'].includes(style))socket=part('eyes',[0,0,-.094])||socket;
   if(style==='wing')socket=part('tip'+side,[side*.149,0,0])||socket;
   if(style==='storm'||style==='surge')socket=part('crest')||part('head',[0,.164,0])||socket
 }
 return socket
}
// Short nonverbal creature calls, impact transients and air movement.
function guardianPCM(id,type){
 if(type==='pulse'){
   const out=new Float32Array(14400),base=[74,60,37,69,32,81,49,41,45,93,38,34][id];
   for(let i=0;i<out.length;i++){
     const t=i/24000;
     for(const onset of [0,.164+id*.002]){
       const u=t-onset;if(u<0)continue;
       const pitch=base*(onset?1.29:1);
       out[i]+=(onset?.49:.81)*ease(u*104)*ease((.60-t)*16)*Math.exp(-16*u)*
         (.8*sin(T*pitch*(u+.009*(1-Math.exp(-36*u))))+.2*sin(T*2*pitch*u))
     }
   }
   return out
 }
 const rate=24000,voice=type==='call',gust=type==='air',breathing=type==='breath',joint=type==='joint';
 const length=breathing?Math.min(2.24,PI/gait[id][3]):joint?.46:voice?1.56:gust?.82:.68;
 const mechanical=id===0||id===9||id===5,water=id===2||id===8,heavy=id===4||id===7||id===10;
 let band=0,box=0;
 const base=[103,176,46,214,39,91,86,57,66,153,53,43][id];
 const out=new Float32Array(Math.round(rate*length));
 let seed=73+id*2317,phase=0,low=0,rumble=0;
 for(let i=0;i<out.length;i++){
   const t=i/rate,u=t/length;
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const noise=seed/2147483648-1;
   low+=.141*(noise-low);rumble+=.033*(noise-rumble);
   const f=voice?base*(.92+.34*sin(u*4.5)+.045*sin(t*(31+id))):gust?57:36+71*Math.exp(-t*23);
   phase+=T*f/rate;
   const body=sin(phase)+.37*sin(phase*2.017)+.21*sin(phase*3.09);
   const grain=voice?(id===9||id===0?.32*sin(phase*5.02):.65*low+.28*sin(phase*.531)):.82*rumble+low*Math.exp(-t*16);
   const env=voice?ease(u*10)*ease((1-u)*2.1):gust?sin(PI*u)**2:ease(t*170)*Math.exp(-t*8)*ease((1-u)*10);
   if(breathing||joint){
     band+=(.022+.04*u)*(noise-band);box+=.009*(low-box);
     const envelope=breathing?sin(u*PI)**1.6:ease(t*83)*Math.exp(-5*t)*ease((1-u)*6);
     const rasp=mechanical?.18*sin(phase*3.1)+.055*sin(phase*6.3):water?.13*sin(phase*.71+3*sin(t*21)):.11*sin(phase*.51);
     const breath=(band-box)*2.3+(low-band)*(.74+id*.032)+rasp;
     const click=mechanical?sin(phase*4.8)*Math.exp(-t*17)+.43*sin(phase*2.7):water?low*(1+sin(t*86)):(heavy?.41:.18)*sin(phase*.52)+.6*rumble;
     const movement=click+low*(.14+.67*Math.max(0,cos(t*(68+id)))**6);
     out[i]=.76*Math.tanh((breathing?breath:movement)*1.97)*envelope+(i>3384?.12*out[i-3385]*(1-u):0);
     continue
   }
   const dry=gust?low-rumble+.44*rumble:body*.48+grain+(voice?0:(heavy?.34:.14)*sin(t*T*(26+id*.8)));
   out[i]=.72*Math.tanh(dry*1.7)*env+(i>5350?.18*out[i-5351]*(1-u):0)
 }
 const echo=2900+id*173;
 if(voice||type==='foot')for(let i=echo;i<out.length;i++)
   out[i]=Math.max(-1,Math.min(1,out[i]+.111*(1-i/out.length)*out[i-echo]));
 return out
}
// One indexed draw for all rigid and blended joints. Quaternions keep the
// full palette within the WebGL 1 minimum vertex uniform budget.
// Tileable packed surface map: tangent slopes, roughness and cavity height.
// Reuse one mip chain for the active track. No network texture dependency.
// A second, tileable field controls surface structure independently of height.
// Its lower frequencies survive mip filtering on the approach to a loop.
function materialField(id,u,v,f,r){
 const bend=sin(T*v*2+f*6),ridge=x=>Math.pow(.5+.5*cos(T*x),6);
 const strand=u*47+1.3*bend+f*9;
 switch(id){
   case 0:return .26*sin(T*v*85+f*4)-.58*ridge(v*8+.04*bend)+.39*f;
   case 1:return .26*sin(T*strand)+.19*sin(T*(u*87+2*bend+f*12))+.32*f;
   case 2:return .47*ridge(u*11+.38*bend)*ridge(v*13+f)-.15+.42*f;
   case 3:return .35*Math.abs(sin(T*(8*u-5*v)+f*2))-.39*ridge(u*6+v*9+f);
   case 4:return .54*f+.28*r-.58*ridge(f*2.2+.3)+.12*sin(T*v*15+f*24);
   case 5:return .27*sin(T*(u*18+v*3)+bend*5)-.41*ridge(v*7+f*.2)+.19*r;
   case 6:return .26*sin(T*(strand+v*6))-.51*ridge(f*2.8+.2)+.32*f;
   case 7:return .42*f-.55*ridge(u*19+f*3+.36*bend)+.16*sin(T*strand);
   case 8:return .3*sin(T*(u*9+v*4)+3*bend)+.23*ridge(v*26+f*3)+.25*f;
   case 9:return .18*r-.52*Math.max(ridge(u*6),ridge(v*8))+.12*sin(T*v*94);
   case 10:return .27*r+.28*f+.13*sin(T*strand)-.16*ridge(v*9+f*2);
   default:return .52*f+.23*r-.49*ridge(3*f+.32)+.21*sin(T*(u*3+v*7)+f*11)
 }
}
function relief(id,n=256){
 const out=new Uint8Array(n*n*4),field=new Float32Array(n*n);
 const sample=(x,y)=>field[(y&(n-1))*n+(x&(n-1))];
 let seed=571+id*7919;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 for(const cells of [4,8,16,32,64,128]){
   const knots=Float32Array.from({length:cells*cells},random);
   const value=(x,y)=>knots[(y%cells)*cells+x%cells];
   for(let j=0;j<n;j++)for(let i=0;i<n;i++){
     const u=i*cells/n,v=j*cells/n,x=u|0,y=v|0,a=ease(u-x),b=ease(v-y);
     field[j*n+i]+=((value(x,y)*(1-a)+value(x+1,y)*a)*(1-b)+(value(x,y+1)*(1-a)+value(x+1,y+1)*a)*b-.5)*1.32/Math.sqrt(cells)
   }
 }
 const frac=x=>x-Math.floor(x);
 for(let j=0,k=0;j<n;j++)for(let i=0;i<n;i++,k++){
   const u=i/n,v=j/n,f=field[k],wave=sin(T*v*2+f*4),line=Math.abs(frac(v*4+f*.04)-.5);
   let h=f;
   switch(id){
     case 0:h=.28*f+.047*sin(T*61*v+f*5)-.35*ease(1-line*22);break;
     case 1:h=.54*f+.18*sin(T*36*u+wave*4+f*19)+.07*sin(T*71*u+f*20);break;
     case 2:{
       const x=frac(u*13+wave*.16)-.5,y=frac(v*12+f*.35)-.5;
       h=.46*f+.19*ease(1-(x*x+y*y)*6)+.065*sin(T*(u*17+v*7)+f*8);break
     }
     case 8:{
       const row=Math.floor(v*10),x=frac(u*9+.5*row)-.5,y=frac(v*10);
       h=.33*f+.39*(1-x*x*2-y*.5)-.26*ease(1-Math.abs(y-.82+1.5*x*x)*11);break
     }
     case 3:h=.42*f+.24*Math.abs(sin(T*(5*u+4*v)+f*3))+.18*Math.abs(sin(T*(7*u-5*v)));break;
     case 4:h=.86*f-.52*ease(1-Math.abs(f+.02)*23)+.11*random();break;
     case 5:h=.36*f+.17*sin(T*15*u+wave*3)-.2*ease(1-line*12);break;
     case 6:h=.35*f-.39*ease(1-Math.abs(f-.08)*26)+.08*wave+.074*sin(T*u*53+wave*3+f*11);break;
     case 7:h=.7*f+.22*sin(T*11*u+wave+f*11)+.065*sin(T*41*u+f*14);break;
     case 9:h=.14*f-.31*ease(1-Math.min(line,Math.abs(frac(u*3)-.5))*28)+.025*random();break;
     case 10:h=.47*f+.13*sin(T*28*u+wave*3+f*13)+.12*random();break;
     case 11:h=.51*f+.17*sin(T*(4*u+3*v)+f*14)-.38*ease(1-Math.abs(f)*19);break
   }
   const structure=materialField(id,u,v,f,random()-.5);
   out[k*4+2]=255*sat(.5+.81*structure-.19*h);
   field[k]=h+.083*structure
 }
 for(let j=0,k=0;j<n;j++)for(let i=0;i<n;i++,k++){
   const h=field[k];
   out[k*4]=255*sat(.5+1.6*(sample(i-1,j)-sample(i+1,j)));
   out[k*4+1]=255*sat(.5+1.6*(sample(i,j-1)-sample(i,j+1)));

   out[k*4+3]=255*sat(.5+.94*h)
 }
 return out
}
// Single-channel microstructure, generated away from the render thread.
// Each texel modulates both pigmentation and roughness. Keep a neutral
// texture bound while building, or if workers are unavailable.
function bakeGrain(id,n){
 const out=new Uint8Array(n*n),mask=n-1;
 let state=0x1728345+id*1337;
 const rand=()=>((state=Math.imul(state,1664525)+1013904223|0)>>>0)/4294967296;
 const tau=Math.PI*2,phase=new Float32Array(n),band=new Float32Array(n);
 for(let i=0;i<n;i++){
   phase[i]=Math.sin(i*tau/n);
   band[i]=rand()-.5
 }
 for(let y=0,k=0;y<n;y++){
   const warp=Math.round(n*(.004*phase[y*7&mask]+.002*phase[y*23&mask]));
   const scratch=band[y],bend=phase[y*3&mask],line=phase[y*113&mask];
   for(let x=0;x<n;x++,k++){
     const a=band[(x+warp)&mask],b=band[(y+(x>>4))&mask],p=rand()-.5;
     const curl=phase[(x*37+y*19+warp*7)&mask],cross=phase[(x*79-y*31)&mask];
     let v;
     switch(id){
       case 0:v=.61*scratch+.32*p+.12*line-.31*(b<-.47);break;
       case 1:v=.62*a+.21*curl+.19*p+.11*phase[((x+warp)*121)&mask];break;
       case 2:v=.29*p+.19*curl+.36*(cross+curl>1.33)-.21*(p<-.45);break;
       case 3:v=.18*cross+.13*curl+.23*p-.32*(Math.abs(cross+curl)<.053);break;
       case 4:v=.74*p+.16*curl+.11*cross-.38*(p<-.34&&curl<0);break;
       case 5:v=.19*line+.16*cross+.32*a+.22*p;break;
       case 6:v=.53*a+.21*phase[((x+warp)*187+y*9)&mask]+.39*p;break;
       case 7:v=.38*a+.24*curl+.35*p-.28*(curl<-.83);break;
       case 8:v=.16*phase[(y*63+x*7+warp)&mask]+.11*cross+.32*p+.17*(curl>.84);break;
       case 9:v=.22*phase[(x*87+y*87)&mask]*phase[(x*87-y*87)&mask]+.34*scratch+.2*p;break;
       case 10:v=.61*p+.08*curl-.32*(p<-.42)+.09*a;break;
       default:v=.49*p+.14*cross+.13*curl+.39*(p>.46&&bend>.21)
     }
     out[k]=Math.max(0,Math.min(255,128+v*206))
   }
 }
 return out
}
let grainJob=null,grainTexture=null;
function finishSurface(job){
 if(!job)return;
 job.terminate();
 if(grainJob===job)grainJob=null;
 job.done?.()
}
function surfaceReady(id){
 return previous===id&&grainJob?grainJob.ready:Promise.resolve()
}
// The sky and shop atlas share units 3 and 4 with the guardian. A worker
// can finish during another scene, so save the binding at upload time.
function withUpload(gl,unit,fn){
 const active=gl.getParameter(gl.ACTIVE_TEXTURE);
 gl.activeTexture(unit);
 const saved=gl.getParameter(gl.TEXTURE_BINDING_2D);
 try{fn()}finally{
   gl.bindTexture(gl.TEXTURE_2D,saved);
   gl.activeTexture(active)
 }
}
function surfaceProgram(id,n){
 const support='const {sin,cos,PI}=Math,T=PI*2,sat=x=>Math.max(0,Math.min(1,x)),ease=x=>sat(x)**2*(3-2*sat(x));';
 return [support,materialField,relief,bakeGrain,
   'const a=bakeGrain('+id+','+n+');postMessage(a,[a.buffer]);',
   n>=2048?'const b=relief('+id+',1024);postMessage(b,[b.buffer]);':''].join('\n')
}
function prepareGrain(gl,id){
 finishSurface(grainJob);
 withUpload(gl,gl.TEXTURE4,()=>{
   if(!grainTexture)grainTexture=gl.createTexture();
   gl.bindTexture(gl.TEXTURE_2D,grainTexture);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,1,1,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,new Uint8Array([128,0,0,0]));
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 });
 if(typeof Worker==='undefined')return;
 const nav=window.navigator,cores=nav.hardwareConcurrency||4,ram=nav.deviceMemory||4;
 const mobile=window.matchMedia?.('(pointer:coarse)').matches;
 const limit=gl.getParameter(gl.MAX_TEXTURE_SIZE);
 const n=Math.min(limit,mobile||ram<4||cores<4?512:ram>=8&&cores>=8?4096:2048);
 let url;
 try{
   url=URL.createObjectURL(new Blob([surfaceProgram(id,n)],{type:'text/javascript'}));
   const job=grainJob=new Worker(url);
   job.ready=new Promise(resolve=>{job.done=resolve});
   job.onerror=job.onmessageerror=()=>finishSurface(job);
   job.onmessage=e=>{
     if(grainJob!==job||gl!==device||previous!==id||gl.isContextLost()){finishSurface(job);return}
     const packed=job.grainReady;
     if(packed||n<2048)finishSurface(job);
     if(packed){
       withUpload(gl,gl.TEXTURE3,()=>{
         gl.bindTexture(gl.TEXTURE_2D,skin);
         gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1024,1024,0,gl.RGBA,gl.UNSIGNED_BYTE,e.data);
         gl.generateMipmap(gl.TEXTURE_2D)
       });
       return
     }
     job.grainReady=true;
     withUpload(gl,gl.TEXTURE4,()=>{
       gl.bindTexture(gl.TEXTURE_2D,grainTexture);
       gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,n,n,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,e.data);
       gl.generateMipmap(gl.TEXTURE_2D);
       gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
     })
   }
 }catch(e){console.warn('Using base guardian relief',e.message)}
 finally{if(url)URL.revokeObjectURL(url)}
}
let skin;
function uploadSkin(gl,id){
 withUpload(gl,gl.TEXTURE3,()=>{
   if(!skin)skin=gl.createTexture();
   gl.bindTexture(gl.TEXTURE_2D,skin);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,512,512,0,gl.RGBA,gl.UNSIGNED_BYTE,relief(id,512));
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
   gl.generateMipmap(gl.TEXTURE_2D)
 })
}
const vs=`precision highp float;
attribute vec3 p,n,c,j;
uniform vec4 joints[112],rotation,view;
uniform vec3 offset;
uniform vec4 lens;
uniform mediump vec4 action;
uniform mediump vec4 tissue,finish;
uniform mediump vec2 atmosphere119;
uniform mediump vec4 faceRig;
varying mediump vec3 color,normal,ray,object;
varying mediump float mist,finishPart;
varying mediump vec3 posed;
varying mediump vec3 bindNormal;
varying mediump vec4 frame;
uniform mediump vec4 life;
uniform mediump vec2 fury;
uniform mediump vec4 impactMarks;
vec3 turn(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){
 int a=int(j.x)*2,b=int(j.y)*2;
 finishPart=fract(j.y)*16.;
 bindNormal=n;
 frame=mix(joints[a],joints[b]*mix(-1.,1.,step(0.,dot(joints[a],joints[b]))),j.z);
 frame=vec4(rotation.w*frame.xyz+frame.w*rotation.xyz+cross(rotation.xyz,frame.xyz),rotation.w*frame.w-dot(rotation.xyz,frame.xyz));
 vec3 bindPoint=p;
 if(fury.x>0.){
   float crestGrowth=smoothstep(.32,.48,p.y)*smoothstep(.033,.09,abs(p.x));
   float shoulders=smoothstep(.07,.18,abs(p.x))*(1.-smoothstep(.055,.16,abs(p.y-.11)));
   bindPoint.y+=.032*crestGrowth*fury.x;
   bindPoint+=n*.009*shoulders*fury.x*(1.-.55*fury.y);
   float mantle124=shoulders*smoothstep(.35,1.2,fury.x);
   bindPoint.xy+=vec2(sign(p.x)*.013,.016)*mantle124;
 }
 float digit=fract(j.x)*8.;
 if(digit>5.5){
   float tip=smoothstep(.065,.149,faceRig.x-p.y);
   float lag=action.y*3.7+18.*p.y+7.*p.x;
   bindPoint.xz+=tip*tip*(vec2(.007*sin(lag)+.009*life.z,.005*cos(lag)+.023*action.x)+vec2(.003*sin(lag*2.),.0))*faceRig.w;
 }else if(digit>.5){
   float bend=(.18+.084*digit+.09*sin(action.y*2.+digit))*(1.-life.w*2.)*smoothstep(.193,.232,-p.z);
   bend+=smoothstep(.17,.231,-p.z)*action.z*(.21+.053*digit);
   bend+=smoothstep(.211,.243,-p.z)*action.z*action.z*(.13+.019*digit);
   bindPoint.yz=vec2(-.163,-.199)+mat2(cos(bend),-sin(bend),sin(bend),cos(bend))*(p.yz-vec2(-.163,-.199));
 }
 if(finishPart>6.5&&faceRig.x>.16){
   float lid=clamp(faceRig.y*(1.+.12*sign(p.x)*sin(action.y*19.))+.18*action.x,0.,1.);
   bindPoint.y=mix(bindPoint.y,faceRig.x+.01,.97*lid);
 }
 // Compression on the loaded leg and stretch on the opposite flank.
 float outsideLeg=smoothstep(.044,.082,abs(p.x))*(1.-smoothstep(.128,.19,abs(p.x)));
 float thigh=outsideLeg*(1.-smoothstep(.0,.083,abs(p.y+.209)));
 float ribs=(1.-smoothstep(.09,.18,abs(p.x)))*(1.-smoothstep(.018,.119,abs(p.y-.014)));
 float hem=(1.-smoothstep(.095,.161,abs(p.x)))*smoothstep(.103,.17,-p.y)*(1.-smoothstep(.20,.23,-p.y))*smoothstep(.063,.12,abs(p.z));
 bindPoint.z+=hem*faceRig.z*faceRig.w*(.009*life.z+.005*sin(action.y*4.2+p.x*28.));
 bindPoint+=n*(thigh*.004*max(0.,life.y+life.z*sign(p.x))+ribs*.0022*action.x*sin(131.*p.y+abs(p.x)*22.))*faceRig.z;
 // Model tendon tension, soft folds and opposing shoulder blade glide before skinning.
 if(finish.x>1.5 && faceRig.z>.5 && finishPart<2.5){
   float flex=clamp(action.x+.26*abs(life.z)+.49*impactMarks.w,0.,1.);
   float upper=smoothstep(.107,.17,abs(p.x))*(1.-smoothstep(.21,.31,abs(p.x)));
   float loadBand=upper*(1.-smoothstep(.015,.082,abs(p.y-.061)));
   float collar=(1.-smoothstep(.019,.081,abs(p.y-.106)))*(1.-smoothstep(.084,.158,abs(p.x)));
   float axilla=smoothstep(.086,.14,abs(p.x))*(1.-smoothstep(.161,.207,abs(p.x)));
   float deltoid=axilla*(1.-smoothstep(.018,.083,abs(p.y-.128)));
   float clavicle=(1.-smoothstep(.006,.021,abs(p.y-.142+.13*abs(p.x))))*smoothstep(.03,.09,-p.z);
   float kneecap=(1.-smoothstep(.017,.053,abs(p.y+.281)))*smoothstep(.015,.067,-p.z);
   bindPoint+=n*(deltoid*(.004+.004*flex)+.0028*clavicle+.0035*kneecap);
   float flexor=loadBand*(1.-smoothstep(.014,.061,abs(p.z+.028)));
   float tension=clamp(flex+.37*action.z,0.,1.);
   bindPoint+=n*((loadBand*.0064+collar*.0037)*flex+.005*flexor*tension);
   bindPoint.z+=.0036*loadBand*tension*sign(p.z+.02);
   bindPoint.y+=.0045*loadBand*flex;
   float forearm=smoothstep(.22,.265,abs(p.x))*(1.-smoothstep(.31,.39,abs(p.x)))*(1.-smoothstep(.018,.09,abs(p.y-.031)));
   float calf=(1.-smoothstep(.031,.085,abs(p.y+.355)))*smoothstep(.012,.059,p.z);
   float support=clamp(.43-.48*life.z*sign(p.x)+.34*action.x,0.,1.);
   bindPoint+=n*(forearm*(.004*tension+.003*action.z)+.005*support*(calf+.68*thigh));
   bindPoint.y+=collar*.0037*life.x;
   bindPoint.z+=.003*collar*flex*sin(63.*p.x);
   float blade=smoothstep(.035,.082,p.z)*(1.-smoothstep(.036,.091,abs(p.y-.096)))*(1.-smoothstep(.018,.069,abs(abs(p.x)-.083)));
   float crease=(1.-smoothstep(.006,.031,abs(p.y+.022)))*smoothstep(.195,.255,abs(p.x))*(1.-smoothstep(.04,.093,abs(p.z)));
   float waistBand=(1.-smoothstep(.015,.079,abs(p.y+.06)))*(1.-smoothstep(.103,.16,abs(p.x)));
   bindPoint.y+=blade*.014*life.z*sign(p.x);
   bindPoint+=n*(blade*.005*flex+crease*flex*(.0021*cos(256.*p.y)-.001)
     +waistBand*.0022*sin(p.y*174.+abs(p.x)*21.)*max(0.,-life.y));
 }
 // Deform in bind space so that moving tissue stays attached to its bone.
 float flank=sign(p.x);
 float browBand=(1.-smoothstep(.006,.032,abs(p.y-faceRig.x-.053)))*smoothstep(.043,.095,-p.z);
 bindPoint+=n*.0018*browBand*sin(590.*p.y+7.*abs(p.x))*(action.x+abs(tissue.z));
 float lipBand=(1.-smoothstep(.004,.014,abs(p.y-faceRig.x+.054)))*(1.-smoothstep(.012,.042,abs(p.x)))*smoothstep(.084,.115,-p.z);
 bindPoint.y+=lipBand*(.005*tissue.z+.002*life.x-.006*action.w);
 // Small tongue displacement inside the moving lower jaw. Enamel stays rigid.
 float tongue119=lipBand*step(c.g*1.65,c.r)*step(c.b*1.5,c.r);
 bindPoint.z-=tongue119*(.004*action.w+.002*action.x);
 bindPoint.y+=tongue119*.0028*faceRig.w*sin(action.y*13.);
 bindPoint.z-=lipBand*.004*action.w;
 if(abs(finish.z-1.)<.5&&p.y>.37){
   bindPoint.x+=.024*sign(p.x)*smoothstep(.37,.48,p.y)*pow(max(0.,sin(action.y*3.3+sign(p.x))),9.)*faceRig.w;
 }
 float cheek=(1.-smoothstep(.013,.048,abs(p.y-faceRig.x+.033)))*(1.-smoothstep(.04,.106,abs(p.x)))*smoothstep(.045,.091,-p.z);
 float muzzle=cheek*(1.-smoothstep(.013,.036,abs(p.x)));
 // Nasal flare, raised cheek and lip tension share the attack breath.
 float flareNose=abs(tissue.z)*.58+action.x*.41+action.w*.26+.37*max(0.,life.x);
 bindPoint.x+=flank*muzzle*(.0027*life.x+.0037*flareNose)*faceRig.z;
 bindPoint.y+=cheek*.0036*flareNose*faceRig.z;
 bindPoint.z-=muzzle*.0029*flareNose*faceRig.z;
 bindPoint.y+=lipBand*.0035*abs(tissue.z)*sign(p.x)*faceRig.z;
 bindPoint.y+=cheek*(.004*tissue.z+.0015*life.x)*faceRig.z;
 float gut=(1.-smoothstep(.018,.099,abs(p.y+.033)))*(1.-smoothstep(.066,.17,abs(p.x)))*smoothstep(.025,.092,-p.z);
 bindPoint.z-=gut*(.0052*life.x+.0014*sin(action.y*3.1-.65)*faceRig.w)*faceRig.z;
 float tendon=smoothstep(.135,.213,abs(p.x))*(1.-smoothstep(.007,.072,abs(p.y+.059)));
 bindPoint+=n*tendon*.0038*faceRig.z*(action.x+.3*abs(life.y));
 float push=smoothstep(.21,.96,-cos(tissue.x+1.1)*flank)*tissue.y;
 float sole=(1.-smoothstep(-.478,-.436,p.y))*smoothstep(.033,.087,-p.z);
 float curl=.55+.45*sin(abs(p.x)*184.+flank*.76);
 bindPoint.y+=sole*push*(.004+.006*curl);
 bindPoint.z+=sole*push*.004*curl;
 vec3 q=mix(turn(joints[a],bindPoint)+joints[a+1].xyz,turn(joints[b],bindPoint)+joints[b+1].xyz,j.z);
 float ripple=sin(p.y*47.+action.y*2.1+p.x*17.);
 float soft=smoothstep(.028,.102,abs(p.x))*(1.-smoothstep(.133,.224,abs(p.x)))*(1.-smoothstep(.045,.164,abs(p.y-.06)));
 q+=turn(joints[a],n)*soft*faceRig.z*(.0036*action.x+.0021*life.z*ripple);
 // Delay the skin behind the underlying bone. Rigid trim remains rigid.
 float flexMat=(1.-step(1.5,finishPart))*faceRig.w;
 float rebound=sin(tissue.x*2.-p.y*12.-1.6)*tissue.y;
 float triceps=smoothstep(.146,.202,abs(p.x))*(1.-smoothstep(.25,.34,abs(p.x)))*(1.-smoothstep(.016,.101,abs(p.y-.017)));
 float crease=1.-smoothstep(.002,.015,abs(p.y+.019));
 q+=turn(joints[a],n)*triceps*flexMat*(.0032*rebound-.005*crease*action.x);
 if(abs(finish.z-8.)<.5||abs(finish.z-3.)<.5){
   float span=smoothstep(.128,.55,abs(p.x));
   float wave=action.y*(finish.z>7.?1.83:5.08)-span*3.78-p.z*8.;
   q.y+=span*faceRig.w*sin(wave)*(.021+.018*abs(tissue.w));
   q.z+=span*.009*faceRig.w*cos(wave);
 }
 if(abs(finish.z-1.)<.5||abs(finish.z-6.)<.5||abs(finish.z-10.)<.5){
   float fibre=step(2.5,finishPart)*(1.-step(5.5,finishPart))*faceRig.w;
   q.z+=fibre*(.006*sin(action.y*5.1+p.y*33.+p.x*12.)+.008*tissue.y);
 }
 if(abs(finish.z-2.)<.5&&j.x>=21.){
   float suction=sin(3.3*action.y+31.*p.y+17.*p.x);
   q+=turn(joints[a],n)*faceRig.w*(.0016*suction+.0023*action.x);
 }
 float bicep=smoothstep(.15,.22,abs(p.x))*(1.-smoothstep(.28,.36,abs(p.x)))*(1.-smoothstep(.025,.12,abs(p.y-.068)));
 float flexion=clamp(action.x,0.,1.);
 float lowerFlex=smoothstep(.19,.27,abs(p.x))*(1.-smoothstep(.31,.41,abs(p.x)))*(1.-smoothstep(.03,.105,abs(p.y+.068)));
 float tendonRelief=lowerFlex*flexion*(.0024+.0008*cos(p.x*132.));
 q+=turn(joints[a],n)*(bicep*flexion*(.011-.002*flexion)+tendonRelief)*faceRig.w;
 float chest=(1.-smoothstep(.08,.18,abs(p.x)))*(1.-smoothstep(.06,.14,abs(p.y-.08)));
 q.xz+=chest*life.x*p.xz*.047;
 float wave119=atmosphere119.y;
 float travel119=length(p.xy-vec2(.0,.074));
 float muscle119=chest+.66*bicep+.39*lowerFlex;
 q+=turn(joints[a],n)*muscle119*.006*wave119*sin(travel119*74.-action.y*24.);
 float fracture119=smoothstep(.55,1.,impactMarks.y)*bicep*step(1.5,finishPart);
 q.y-=fracture119*.008;
 float ripple120=sin(48.*travel119-action.y*17.)*wave119;
 q.y+=.0035*ripple120*muscle119*(1.-flexion);
 float strain124=bicep*flexion*(.0038+.002*action.z);
 q+=turn(joints[a],n)*(strain124+.0023*muscle119*wave119*sin(37.*travel119-action.y*12.))*faceRig.w;
 q.xz-=p.xz*(.021*fracture119+.014*lowerFlex*flexion);
 float folds=sin(292.*p.y+8.*sin(31.*p.x))*flexion*bicep;
 q+=turn(joints[a],n)*(.00155*folds*faceRig.w);
 float noseBreath=(1.-smoothstep(.02,.065,abs(p.x)))*smoothstep(.17,.22,p.y)*(1.-smoothstep(-.14,-.04,p.z));
 q.x+=p.x*noseBreath*life.x*.064;
 float pad=smoothstep(.135,.2,abs(p.x))*(1.-smoothstep(.034,.082,abs(p.y-.18)));
 q.y+=life.y*pad*.008;
 float toe=smoothstep(.065,.114,-p.z)*(1.-smoothstep(-.49,-.454,p.y));
 q.y+=toe*max(0.,life.z)*.003;
 float loose=smoothstep(.09,.19,p.z)*(1.-smoothstep(-.19,.15,p.y));
 q.x+=loose*(.014*sin(action.y*3.8+p.y*14.)-.019*tissue.w)*faceRig.w;
 q.y+=loose*.009*cos(action.y*3.3+p.z*17.)*faceRig.w;
 q.z+=faceRig.w*(loose*.006*sin(4.7*action.y+21.*p.x)+pad*.004*life.y*cos(action.y*6.+13.*p.x));
 posed=turn(rotation,q);
 vec3 d=offset+posed*lens.z;
 float h=d.x*view.y+d.z*view.x,z=h*view.z+d.y*view.w;
 vec2 v=vec2(d.x*view.x-d.z*view.y,d.y*view.z-h*view.w);
 float r=cos(lens.w),s=sin(lens.w);
 gl_Position=vec4((v.x*r+v.y*s)*lens.x,(v.y*r-v.x*s)*lens.y+.19*z,1.00010*z-.55,z);
 normal=turn(rotation,mix(turn(joints[a],n),turn(joints[b],n),j.z));
 color=c;ray=-normalize(d);object=p;mist=smoothstep(450.,1750.,z);
}`;
const fs=`precision mediump float;
varying vec3 color,normal,ray,object;
varying float mist,finishPart;
varying vec3 bindNormal;
varying vec4 frame;
uniform vec4 life;
uniform vec2 fury;
uniform mediump vec4 impactMarks;
uniform sampler2D reliefMap,grainMap;
uniform vec3 spark,haze,sun;
varying vec3 posed;
uniform sampler2D skyProbe;
uniform float useProbe;
uniform vec4 blockers[4];
uniform vec3 palmLight;
float contactShade(vec4 blocker,vec3 light){
 vec3 v=blocker.xyz-posed;
 float along=dot(v,light);
 return smoothstep(.014,.084,along)*(1.-smoothstep(blocker.w*.52,blocker.w+.44*max(0.,along)+.002,length(v-along*light)));
}
vec3 sampleSky(vec3 r){
 vec2 coord=vec2(.5+atan(r.x,r.z+.0001)*.159155,.5-asin(clamp(r.y,-1.,1.))*.31831);
 return texture2D(skyProbe,coord).rgb;
}
uniform vec4 finish,faceLight;
uniform mediump vec2 atmosphere119;
uniform vec4 eyeMotion;
uniform mediump vec4 action;
float hash(vec2 p){
 vec3 f=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
 f+=dot(f,f.yzx+19.19);
 return fract((f.x+f.y)*f.z);
}
float noise(vec2 p){
 vec2 k=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(k),hash(k+vec2(1.,0.)),u.x),mix(hash(k+vec2(0.,1.)),hash(k+vec2(1.,1.)),u.x),u.y);
}
void main(){
 vec3 N=normalize(normal),V=normalize(ray),L=normalize(sun);
 vec3 P=object;
 vec2 uv=P.xy+P.z*vec2(.42,.28);
 float id=finish.z,t=finish.w,distFade=1.-mist;
 float part=floor(finishPart+.5);
 float trim=1.-step(.5,abs(part-2.)),ivory=1.-step(.5,abs(part-3.));
 float accent=1.-step(.5,abs(part-5.)),core=1.-step(.5,abs(part-6.));
 float optic=step(6.5,part);
 float mask=1.-smoothstep(.012,.11,distance(color,spark));
 if(finish.x<.5){
   float k=max(0.,dot(N,L));
   float mottling=texture2D(reliefMap,uv*4.).a;
   vec3 lit=color*(.47+.54*k+.12*N.y+.17*mottling)+spark*(mask*.57+pow(1.-clamp(dot(N,V),0.,1.),3.)*.17);
   gl_FragColor=vec4(mix(lit,haze,.53*mist),1.);return;
 }
 // Blend in bind space, then rotate the detail with the skinned surface.
 vec3 w=abs(bindNormal);w*=w;w*=w;w/=max(.001,w.x+w.y+w.z);
 vec3 uvw=P*vec3(5.8,4.6,5.8);
 vec4 xy=texture2D(reliefMap,uvw.xy),zy=texture2D(reliefMap,uvw.zy),xz=texture2D(reliefMap,uvw.xz);
 vec4 detail=xy*w.z+zy*w.x+xz*w.y;
 vec3 slope=vec3(xy.r-.5,xy.g-.5,0.)*w.z+vec3(0.,zy.g-.5,zy.r-.5)*w.x+vec3(xz.r-.5,0.,xz.g-.5)*w.y;
 vec4 rot=normalize(frame);
 slope+=2.*cross(rot.xyz,cross(rot.xyz,slope)+rot.w*slope);
 float speck=noise(uv*30.),grain=detail.a;
 // Two scales of pigmentation, directional fibre flow and polished edges.
 float broad=noise(uv*9.+id);
 float fade=distFade*(.26+.74*smoothstep(.5,2.5,finish.x));
 vec2 flow=vec2(abs(P.x)-.21*P.y+.009*speck,P.y+.12*P.z);
 vec4 fineMap=texture2D(reliefMap,flow*vec2(12.,4.));
 float hair=(fineMap.a-.5)*fade;
 float wear=smoothstep(.55,.85,grain)*smoothstep(.32,.85,speck);
 float soft=smoothstep(.12,.33,abs(P.x));
 float ridges=0.,rough=finish.y,metal=.03,trans=0.;
 vec3 base=color,glow=spark*mask*.49;
 if(id<.5||abs(id-5.)<.5||abs(id-9.)<.5){
   // Brushed metal, recessed panel cuts, gilding, oxidized edges.
   vec2 v=vec2(length(uv-vec2(0.,.06))*64.,uv.y*93.);
   float line=abs(fract(v.x)-.5);
   float engrave=1.-smoothstep(.02,.11,line);
   metal=.88;rough=.21+.18*speck;
   base*=.78+.24*grain+.12*sin(v.y*5.)-.22*engrave;
   base+=id<.5?vec3(.03,.125,.093)*smoothstep(.65,.94,speck):vec3(0.);
   if(id>8.5)glow+=spark*engrave*.55*(.5+.5*sin(15.*uv.y+t*4.));
   if(abs(id-5.)<.5)base+=.07*cos(uv.y*29.+vec3(0.,2.,4.)+dot(V,N)*7.);
   ridges=engrave-.5;
 }else if(abs(id-4.)<.5||abs(id-11.)<.5){
   vec2 cell=uv*12.+grain*.26;
   float veins=abs(noise(cell)+.23*noise(cell*3.)-.61);
   float cracks=1.-smoothstep(.006,.036,veins);
   if(id<5.){
     base*=.55+.43*speck;
     glow+=vec3(1.45,.31,.021)*(cracks+.21*exp(-veins*12.))*(.88+.12*sin(t*3.+uv.y*21.));
     ridges=grain-cracks;
   }else{
     float nebula=noise(uv*9.+vec2(t*.13,grain*.55));
     base*=.55+.82*nebula;
     glow+=vec3(.62,.28,.92)*cracks*nebula+.87*step(.957,grain)+.19*nebula*nebula;
     ridges=.3*grain;
   }
 }else if(abs(id-2.)<.5||abs(id-8.)<.5){
   float ripple=sin(uv.y*85.+noise(uv*14.+vec2(0.,t*.36))*9.);
   rough=.13;ridges=.5*ripple+speck-.5;base*=.83+.26*grain;
   if(id>7.)glow+=spark*(1.-smoothstep(.0,.037,abs(noise(uv*15.+vec2(.0,t*.25))-.54)))*(.48+.42*sin(5.*t));
 }else if(abs(id-7.)<.5){
   float groove=noise(vec2(uv.x*118.+speck*3.,uv.y*11.));
   ridges=groove-.45;base*=.53+.64*groove+.19*grain;
   base+=vec3(.077,.17,.011)*smoothstep(.34,.72,speck+N.y*.22);
 }else if(abs(id-3.)<.5||abs(id-6.)<.5&&color.b>color.r+.19){
   rough=.17;trans=.58;metal=.24;
   ridges=(grain-.5)*.8;
   base+=.11*cos(vec3(0.,2.,4.)+dot(N,V)*13.+ridges*3.);
   glow+=spark*pow(grain,7.)*.37;
 }else{
   float strand=fineMap.a;
   float fur=id<2.||id<7.||color.b>.65?1.:.14;
   base*=.92+fur*(strand-.41)*.34;
   trans=.23;ridges=fur*(strand-.5);
   if(abs(id-10.)<.5&&color.r>color.b+.22){metal=step(.7,color.r)*.46;trans=.37;}
 }
 // The underlying body and the fitted pieces respond to different light.
 if(id<.5){
   float feather=smoothstep(.17,.28,abs(P.x))*smoothstep(.018,.135,P.z);
   float barbs=sin(uv.y*301.+abs(P.x)*191.+speck*4.);
   base=mix(base,base*vec3(.96,.79,.64)*(.96+.14*barbs*fade),feather);
   base+=vec3(.03,.17,.13)*smoothstep(.6,.88,broad)*(1.-trim);
   rough+=feather*.24;metal-=feather*.34;
 }else if(id<1.5){
   float cream=smoothstep(.43,.82,broad+.14*grain);
   base*=vec3(.97,.87,.91)+hair*.61;
   base=mix(base,vec3(1.,.89,.81),cream*.34*(1.-accent));
   trans=.23+.34*smoothstep(.33,.45,P.y);rough=.79;
 }else if(id<2.5){
   float spots=smoothstep(.61,.8,grain+speck*.15);
   base*=.78+.34*broad+.18*spots;
   base+=vec3(.05,.21,.17)*spots*(1.-trim);
   trans=.23;rough=.15+.21*(1.-grain);glow+=spark*spots*.088;
 }else if(id<3.5){
   float membrane=soft*smoothstep(.026,.111,P.z);
   float vein=1.-smoothstep(.008,.064,abs(.52-abs(sin(uv.x*53.+speck*3.+uv.y*18.))));
   base=mix(base,color*(.75+.34*broad-.21*vein),membrane);
   rough=mix(.19,.62,membrane);trans=.63+.28*membrane;metal=.04;
 }else if(id<4.5){
   float ash=smoothstep(.1,.92,N.y)*smoothstep(.33,.83,speck);
   base+=vec3(.19,.17,.15)*ash;
   rough=.68+.23*broad;glow*=.84+.27*grain;
 }else if(id<5.5){
   float coat=1.-trim;
   base+=coat*.086*cos(vec3(.4,2.2,3.7)+dot(N,V)*9.+broad*4.);
   metal=.52+.4*trim;rough=.22+.17*grain;
 }else if(id<6.5){
   float fur=(1.-trim)*(1.-ivory)*(1.-core);
   base=mix(base,color*(.85+.23*broad+.54*hair),fur);
   rough=mix(.15,.81,fur);trans=mix(.78,.18,fur);metal=.02;
   base+=vec3(.1,.12,.14)*smoothstep(.23,.88,N.y)*speck;
 }else if(id<7.5){
   float cap=smoothstep(.34,.4,P.y);
   float moss=smoothstep(.45,.78,broad+.24*N.y);
   base=mix(base,vec3(.31,.46,.14)*(.65+.54*grain),moss*.57);
   base=mix(base,color*(.83+.45*grain),cap);
   rough=mix(.93,.39,cap);trans=.2*cap;
 }else if(id<8.5){
   float flank=smoothstep(.12,.37,abs(P.x));
   base+=vec3(.038,.097,.16)*flank*grain;
   rough=.19+.19*speck;trans=.36*flank;
   glow+=spark*.23*smoothstep(.68,.89,grain)*flank;
 }else if(id<9.5){
   float coat=1.-trim;
   base=mix(base,color*(.78+.4*wear+.08*grain),coat*.66);
   metal=.48+.46*trim;rough=.16+.28*wear;
 }else if(id<10.5){
   float beard=max(accent,ivory);
   base=mix(color*vec3(1.,.93,.88)*(.88+.21*broad+.14*grain),color*(.88+.46*hair+.16*speck),beard);
   rough=.54+.24*beard;trans=.35-.19*beard;metal=.02;
 }else{
   float dust=smoothstep(.31,.74,speck)*smoothstep(.05,.76,N.y);
   base+=dust*vec3(.157,.12,.22);
   rough=.63+.25*grain;metal=.14+.16*wear;
 }
 // Exposed trim, horn, cloth, teeth, enamel and lenses.
 if(trim>.5&&(id<.5||abs(id-2.)<.5||abs(id-5.)<.5||abs(id-9.)<.5||id>9.5)){
   base=color*(.72+.23*grain+.26*wear);
   rough=.22+.21*(1.-grain);metal=.91;trans=0.;glow*=.18;
 }else if(ivory>.5&&abs(id-6.)>.5&&abs(id-3.)>.5&&abs(id-10.)>.5){
   base=color*(.84+.25*broad);metal=.04;rough=.32+.24*speck;trans=.24;glow*=.12;
 }
 if(core>.5){base=color*.58;glow=spark*(.58+.21*grain);rough=.18;}
 if(optic>.5){base=color;glow=spark*mask*.29;rough=.11;metal=.02;trans=.08;}
 // Fine material variation follows the same joint frame as the surface.
 float nearDetail=fade*(1.-optic)*(1.-core);
 vec3 tex=P*vec3(1.9,1.45,1.9);
 float micro=texture2D(grainMap,tex.xy).r*w.z+texture2D(grainMap,tex.zy).r*w.x+texture2D(grainMap,tex.xz).r*w.y-.5;
 float structure=detail.b-.5+micro*.62;
 rough+=micro*nearDetail*.19;
 float edge=smoothstep(.57,.84,detail.b);
 float cavity=1.-smoothstep(.12,.44,detail.b);
 float alloy=metal*metal;
 float fibre=max(accent,ivory)*step(9.5,id)*step(id,10.5);
 if(abs(id-1.)<.5||abs(id-6.)<.5)fibre=max(fibre,(1.-trim)*(1.-ivory));
 float stone=step(.5,max(1.-abs(id-4.),1.-abs(id-11.)));
 float wet=step(.5,max(1.-abs(id-2.),1.-abs(id-8.)));
 float polish=alloy*.69+wet*.28+trim*.17;
 base*=1.+nearDetail*(structure*.39-.19*cavity+.24*fibre*(fineMap.b-.5));
 base+=nearDetail*edge*polish*vec3(.13,.12,.10);
 rough+=nearDetail*(cavity*.18-edge*polish*.23+stone*.06);
 glow+=nearDetail*stone*spark*cavity*cavity*.23;
 // Fine scratches run along worked edges, with softer relief on fur.
 vec3 brush=vec3(fineMap.r-.5,fineMap.g-.5,0.);
 brush+=2.*cross(rot.xyz,cross(rot.xyz,brush)+rot.w*brush);
 slope+=brush*nearDetail*(.29*alloy+.37*fibre+.14*stone);
 slope-=N*dot(slope,N);
 float eyeZone=length(vec3(abs(P.x)-faceLight.x,P.y-faceLight.y,P.z-faceLight.z));
 float skinMask=(1.-optic)*(1.-core)*smoothstep(.009,.029,eyeZone)*(1.-mask);
 if(finish.x>1.5){
   // Material grain follows the rig. Fade subpixel features at distance.
   float surfaceGrain=skinMask*fade;
   float seamPore=noise(P.xy*213.+P.z*53.);
   // Reuse the grain samples and the existing distance fade for close detail.
   float pores=smoothstep(.72,.94,seamPore)*smoothstep(.32,.75,grain);
   float scuff=surfaceGrain*smoothstep(.64,.9,grain)*(.36+.64*cavity);
   base*=1.-surfaceGrain*pores*(.17+.08*trans);
   rough+=scuff*(.09*alloy+.065*stone);
   slope+=brush*surfaceGrain*(.11*pores+.09*fibre);
   if(abs(id-2.)<.5||abs(id-8.)<.5){
     vec2 rows=vec2(P.x*72.+P.z*24.,P.y*84.);
     rows.x+=.5*mod(floor(rows.y),2.);
     vec2 scaleCell=fract(rows)-.5;
     float lip=(1.-smoothstep(.024,.086,abs(length(scaleCell)-.43)))*surfaceGrain;
     base*=1.-.13*lip;
     rough-=.057*lip;
   }
   // Surface features follow the undeformed skin. Preserve eye highlights.
   vec2 fibreUV=vec2(abs(P.x)+P.z*.37,P.y);
   float raking=smoothstep(.78,.99,abs(sin(318.*fibreUV.y+41.*fibreUV.x+2.2*grain)));
   float channels=abs(fract(fibreUV.x*24.)-.5);
   if(id<.5){
     float vane=sin(290.*fibreUV.y+channels*15.+P.z*53.);
     base*=1.+surfaceGrain*(.097*vane-.19*(1.-smoothstep(.0,.071,channels)));
   }else if(abs(id-2.)<.5||abs(id-8.)<.5){
     float bead=smoothstep(.67,.9,seamPore)*surfaceGrain;
     rough=mix(rough,.115,bead);
     base+=vec3(.024,.117,.115)*bead;
   }else if(abs(id-3.)<.5||abs(id-6.)<.5){
     float splitFacet=smoothstep(.68,.8,grain);
     vec3 prismRay=reflect(-V,normalize(N+.115*brush));
     base+=surfaceGrain*splitFacet*(.058+.061*cos(vec3(0.,2.,4.)+prismRay.y*12.));
   }else if(abs(id-7.)<.5){
     base*=1.-surfaceGrain*.17*smoothstep(.62,.84,seamPore)*raking;
   }
   rough+=surfaceGrain*(alloy*raking*.112+stone*.096*(1.-seamPore));
   glow+=surfaceGrain*stone*spark*.11*raking*cavity;
   float striation=sin(563.*P.x+67.*P.z+16.*seamPore+P.y*88.);
   float furrow=smoothstep(.63,.88,seamPore)*(.32+.68*cavity);
   base*=1.+surfaceGrain*(.074*fibre*striation-.18*furrow+.051*alloy*(grain-.5));
   rough=clamp(rough+surfaceGrain*(.087*furrow+.041*striation*fibre),.07,1.);
 }
 // Mix weathering into bind-space recesses. Keep the lens and moving plates clean.
 float folds=skinMask*fade*clamp(.44-.86*structure+.36*cavity,0.,1.);
 float moss=noise(P.xz*32.+P.y*13.);
 float upward=smoothstep(.12,.84,N.y);
 if(abs(id-0.)<.5||abs(id-9.)<.5){
   float oil=folds*(.25+.6*alloy);
   base=mix(base,base*vec3(.34,.45,.49),oil);
   rough=mix(rough,.13,oil);
   glow+=spark*trim*edge*.10*(.6+.4*sin(27.*P.y-t*3.));
 }else if(abs(id-1.)<.5||abs(id-6.)<.5){
   float hair=.5+.5*sin(460.*P.x+31.*P.z+micro*6.+P.y*57.);
   base*=1.+(.19*hair-.105)*fibre*fade;
   if(id>5.)base=mix(base,vec3(.84,.92,.99),upward*folds*smoothstep(.44,.79,moss));
 }else if(abs(id-2.)<.5){
   float film=sin(122.*P.x+4.*moss+sin(P.y*31.+t*2.));
   float drip=smoothstep(.89,1.,film)*smoothstep(.24,.8,sin(34.*P.y+t*3.+18.*P.x));
   rough=mix(rough,.105,drip*skinMask);
   base*=1.-.21*drip*skinMask;
 }else if(abs(id-3.)<.5||abs(id-8.)<.5){
   float branch=abs(sin(P.x*87.+3.*sin(P.y*41.+P.x*17.)+moss));
   float vein=(1.-smoothstep(.015,.106,branch))*smoothstep(.12,.28,abs(P.x))*fade;
   if(id<4.)base*=1.-.37*vein;
   else glow+=spark*vein*(.21+.75*pow(max(0.,cos(abs(P.x)*24.-t*5.)),6.));
 }else if(abs(id-4.)<.5){
   float lava=folds*pow(max(0.,sin(16.*P.y+t*1.7+grain*5.)),3.);
   glow+=vec3(.58,.11,.018)*lava;
 }else if(abs(id-5.)<.5||abs(id-11.)<.5){
   vec3 sheen=.5+.5*cos(vec3(0.,2.1,4.2)+9.*dot(N,V)+moss*2.4);
   base*=1.+(sheen-.5)*skinMask*(id<6.?.61:.32);
 }else if(abs(id-7.)<.5){
   base=mix(base,vec3(.095,.211,.043),folds*upward*smoothstep(.29,.68,moss));
 }else if(abs(id-10.)<.5){
   float lines=abs(sin(P.y*81.+P.x*45.+sin(P.x*48.)+2.*moss));
   base*=mix(vec3(1.),vec3(.68,.78,.91),folds*(1.-smoothstep(.03,.12,lines)));
 }
 float seam=1.-smoothstep(.025,.10,abs(P.y+.123));
 float patina=(1.-smoothstep(.19,.58,grain))*skinMask;
 rough=clamp(rough+skinMask*((detail.b-.5)*.18+.13*seam),.1,.94);
 base*=1.-patina*(.32+.14*seam);
 if(finish.x>1.5){
   float dirtBand=(1.-smoothstep(-.47,-.21,P.y+.056*(grain-.5)))*skinMask;
   base=mix(base,base*vec3(.59,.51,.43),dirtBand*(.44+.49*micro));
   rough=mix(rough,.83,dirtBand*.6);
   float wingBand=smoothstep(.13,.32,abs(P.x));
   if(abs(id-3.)<.5||abs(id-8.)<.5){
     float ribs=abs(sin(43.*abs(P.x)+P.y*17.+.32*sin(P.z*74.)));
     float veins=wingBand*(1.-smoothstep(.016,.16,ribs));
     base*=1.-.29*veins;
     trans=mix(trans,.72-.49*veins,wingBand);
     if(id>7.)glow+=spark*veins*(.24+.21*sin(t*6.-abs(P.x)*22.));
   }
   if(abs(id-2.)<.5){
     float beads=smoothstep(.66,.86,noise(vec2(137.*P.x,72.*P.y+t*1.9)+P.z*27.));
     rough=mix(rough,.1,beads*skinMask);
     base*=1.-.13*beads*skinMask;
   }
   if(abs(id-10.)<.5||abs(id-1.)<.5||abs(id-6.)<.5){
     float fibreFlow=sin(P.x*491.+P.z*217.+sin(P.y*57.)*2.5);
     base*=1.+nearDetail*skinMask*(.056*fibreFlow+.12*(micro-.5));
   }
   if(abs(id-4.)<.5||abs(id-11.)<.5)
     glow+=spark*seam*(.22+.14*sin(24.*P.y+2.3*t)+.39*action.x);
 }
 if(abs(id-6.)<.5&&(trim+ivory)>.5){
   float split=1.-smoothstep(.06,.31,grain);
   base=mix(base,vec3(.78,.95,1.),.29*smoothstep(.14,.81,N.y));
   glow+=spark*split*(.19+.55*action.x);
   trans=.8;
 }
 N=normalize(N+distFade*skinMask*(slope*(.28+.46*rough)+vec3(.16,-.09,.14)*ridges));
 float nd=dot(N,L),k=max(0.,nd),rim=pow(1.-clamp(dot(V,N),0.,1.),3.);
 float shade=max(max(contactShade(blockers[0],L),contactShade(blockers[1],L)),max(contactShade(blockers[2],L),contactShade(blockers[3],L)));
 // A second soft occlusion sample on the sky side of the animated body.
 float skyCover=0.;
 if(finish.x>1.5){
   vec3 upLight=normalize(vec3(.13,1.,.09)+N*.28);
   skyCover=max(max(contactShade(blockers[0],upLight),contactShade(blockers[1],upLight)),
     max(contactShade(blockers[2],upLight),contactShade(blockers[3],upLight)));
 }
 base*=1.-.22*skyCover;
 float key=1.-.59*shade;
 vec3 H=normalize(V+L);
 float NoH=clamp(dot(N,H),0.,1.),VoH=clamp(dot(V,H),0.,1.),NoV=clamp(dot(V,N),.055,1.);
 float a2=max(.006,pow(rough,4.)),f=NoH*NoH*(a2-1.)+1.;
 float distribution=a2/(3.14159*f*f+.00008);
 float remap=(rough+1.)*(rough+1.)*.125;
 float geometry=.25/((NoV*(1.-remap)+remap)*(k*(1.-remap)+remap));
 vec3 F0=mix(vec3(.048),base,metal);
 vec3 specular=F0+(1.-F0)*pow(1.-VoH,5.);
 float gloss=min(2.8,distribution*geometry*k)*key;
 vec3 reflectDir=reflect(-V,N);
 vec3 sky=mix(vec3(.11,.066,.07),haze,smoothstep(-.13,.29,reflectDir.y));
 if(useProbe>.5){
   vec3 env=sampleSky(reflectDir);
   sky=mix(sky,env,.89-.69*rough);
   if(abs(id-3.)<.5||abs(id-6.)<.5){
     vec3 through=refract(-V,N,.74);
     base=mix(base,sampleSky(through)*(.59+base*.48),trans*.32);
   }
 }
 float eyes=eyeZone;
 float occlusion=(.83+.17*smoothstep(-.65,.4,N.y))*(1.-.18*folds);
 vec3 lit=base*(.42+.68*k*key+.135*N.y+.16*NoV)*occlusion*(1.-.31*metal);
 lit+=specular*gloss+sky*mix(F0,vec3(1.),rim)*(.94-.44*rough);
 vec3 toPalm=palmLight-posed;
 float nearHand=1./(1.+dot(toPalm,toPalm)*72.);
 lit+=spark*nearHand*action.x*(.34+.66*max(0.,dot(N,normalize(toPalm))));
 lit+=trans*base*max(0.,-nd)*(.4+rim)+rim*(spark*.23+.13);
 lit+=glow+spark*exp(-eyes*89.)*faceLight.w*(.27+.36*action.x)*(1.-optic);
 // Wet highlights, grazing fibres, warm skin transmission and molten seams.
 float grazing=pow(1.-NoV,2.);
 float fuzz=fibre*(.4+.6*grain)*grazing;
 lit+=base*(fuzz*.43+trans*.19*max(0.,dot(-L,V)))*nearDetail;
 lit+=wet*nearDetail*(.12*rim*sky+.43*pow(NoH,92.)*key);
 if(abs(id-10.)<.5){
   float flesh=(1.-trim)*(1.-fibre)*(1.-optic)*(1.-core);
   lit+=vec3(.23,.063,.034)*flesh*max(0.,-nd)*grazing;
 }
 if(abs(id-4.)<.5){
   float molten=smoothstep(.19,.66,cavity+.34*patina);
   lit+=vec3(1.,.22,.018)*molten*nearDetail*(.22+.61*action.x)*(.84+.16*sin(t*4.+P.y*33.));
 }
 if(optic>.5)lit+=sky*(.08+.38*rim)+vec3(.76,.87,1.)*pow(NoH,104.);
 if(abs(id-6.)<.5){
   float frostLine=smoothstep(.51,.82,grain+.16*micro)*smoothstep(.05,.84,N.y);
   lit+=nearDetail*frostLine*vec3(.14,.18,.2)*(.44+.56*rim);
 }
 if(abs(id-7.)<.5){
   float spores=smoothstep(.82,.97,grain+.12*micro);
   lit+=spark*spores*nearDetail*(.16+.12*sin(t*2.+P.x*62.));
 }
 float pulse=abs(length(vec2(P.x,P.y-.1))-life.w);
 lit+=spark*action.x*(.075+.53*(1.-smoothstep(.012,.083,pulse))*(.28+patina+mask));
 float catchlight=pow(max(0.,dot(N,normalize(V+vec3(-.35,.56,-.2)))),48.);
 lit+=vec3(.75,.88,1.)*catchlight*(1.-smoothstep(.009,.022,eyes));
 lit+=sky*(.055+.31*rim)*(1.-rough);
 // Rounded optical shell with a radial iris, light response and a wet rim.
 if(optic>.5&&finish.x>1.5){
   vec2 lensXY=vec2(abs(P.x)-faceLight.x,P.y-faceLight.y)/(abs(id-9.)<.5?.024:.011);
   // Vergence during a close attack and a small independent iris movement.
   lensXY.x+=.078*action.x+.029*sin(t*3.7+sign(P.x)*.55);
   // The left and right halves of the atlas mirror one another.
   lensXY.x+=sign(P.x)*eyeMotion.x*.42+eyeMotion.z*.068;
   lensXY.y+=.046*life.x+eyeMotion.y*.37+.017*sin(4.1*t+sign(P.x)*1.8);
   float lid=smoothstep(.27,.78,eyeMotion.w);
   float rho=length(lensXY);
   float angle=atan(lensXY.y,lensXY.x+.0001);
   float radial=.54+.22*sin(angle*34.+rho*9.)+.19*cos(angle*51.-rho*11.);
   float pupil=.54-.19*clamp(dot(N,L)*.5+.5,0.,1.)+.071*action.x-.052*impactMarks.w+.084*lid-.038*eyeMotion.z;
   lensXY.x+=.016*sin(t*1.84)*sin(t*.73);
   vec2 axis=abs(id-1.)<.5?vec2(1.64,.72):abs(id-6.)<.5?vec2(.69,1.95):vec2(1.);
   float aperture=smoothstep(pupil-.046,pupil+.024,length(lensXY*axis));
   vec3 iris=mix(vec3(.009,.014,.021),mix(spark,base,.38)*(.31+radial),aperture);
   iris*=1.-.53*smoothstep(.78,1.,rho);
   float tearLine=(1.-smoothstep(.012,.085,abs(rho-.89)))*smoothstep(.22,.76,-lensXY.y);
   iris+=vec3(.32,.49,.61)*tearLine*(.42+.58*rim);
   iris+=vec3(.66,.79,.86)*(1.-smoothstep(.016,.085,length(lensXY-vec2(-.32,.24))));
   iris+=sky*(.115+.32*rim)+vec3(1.,.975,.89)*(.89*catchlight+.62*pow(NoH,90.));
   lit=mix(lit,iris,1.-smoothstep(.9,1.08,rho));
   lit+=vec3(.55,.76,.89)*smoothstep(.84,.98,rho)*(1.-smoothstep(.98,1.19,rho))*.19;
 }
 float vapor=smoothstep(.11,.21,P.y)*(1.-smoothstep(.22,.35,P.y))*(.42+.58*mist);
 if(abs(id-1.)<.5||abs(id-6.)<.5||abs(id-10.)<.5){
   float sheen=pow(1.-abs(clamp(dot(N,V),-1.,1.)),2.)*(.66+.34*grain);
   lit+=base*sheen*max(.12,dot(-N,L))*.5;
 }
 lit=mix(lit,haze,vapor*.52*smoothstep(.26,.77,noise(posed.xy*vec2(5.,21.)+vec2(.16*t,0.))));
 // Elemental light leaks through the existing material seams.
 if(fury.x>0.){
   float rupture=1.-smoothstep(.008,.048,abs(broad-.51+.14*(grain-.5)));
   float fissures=rupture*skinMask*smoothstep(.15,.92,fury.x);
   lit+=spark*(.49*optic*fury.x+.64*fissures+.14*rim*fury.x)*(.88+.12*sin(5.*t+P.y*31.));
   float surge=smoothstep(1.,1.35,fury.x);
   float bands=.5+.5*cos(P.y*(19.+finish.z*2.)+P.x*(finish.z-6.)*5.-t*2.2);
   lit+=spark*surge*(.37*rim+.29*bands*skinMask+.12*optic);
   lit*=1.-.26*fury.y;
 }
 // Anchor wear to the rest mesh so the marks flex with the skin.
 if(dot(impactMarks.xyz,vec3(1.))>0.){
   vec3 zone=vec3(length(P.xy-vec2(.018,.064)),
     length(vec2(abs(P.x)-.204,P.y-.052)),length(P.xy-vec2(-.04,.285)));
   vec3 wound=impactMarks.xyz*(1.-smoothstep(vec3(.01),vec3(.112,.087,.104),zone));
   float chip=max(wound.x,max(wound.y,wound.z))*skinMask;
   float fault=abs(broad-.52+.21*(grain-.5)+.047*sin(P.x*162.+P.y*80.));
   float broken=1.-smoothstep(.012,.083,fault);
   // Bind-space scratches remain attached through turns and hit reactions.
   float scrape=abs(fract(P.y*53.+P.x*23.+.19*grain)-.5);
   float scoring=(1.-smoothstep(.018,.098,scrape))*smoothstep(.12,.49,broad);
   lit*=1.-chip*(.21+.56*broken+.16*scoring);
   float plate119=smoothstep(.56,.91,max(wound.x,max(wound.y,wound.z)))*smoothstep(.16,.57,metal);
   lit*=1.-.81*plate119*broken;
   lit+=plate119*scoring*vec3(.26,.17,.09);
 lit+=plate119*broken*rim*vec3(.23,.16,.085)*(1.-.6*atmosphere119.x);
   float flake124=smoothstep(.25,.96,chip)*smoothstep(.31,.68,grain);
   lit*=1.-.33*flake124*scoring;
   lit+=spark*flake124*broken*(.23+.38*smoothstep(.4,1.3,fury.x));
   lit+=spark*chip*scoring*(.22+.37*impactMarks.w);
   lit+=spark*chip*(1.-smoothstep(.0,.024,fault))*(.5+.31*fury.x);
 }
 lit+=spark*rim*impactMarks.w*.123;
 float coat119=atmosphere119.x*(1.-optic)*smoothstep(-.52,.85,N.y);
 if(abs(id-6.)<.5||abs(id-10.)<.5)lit=mix(lit,vec3(.75,.88,.97),.41*coat119*smoothstep(.38,.78,grain));
 else if(abs(id-8.)<.5||abs(id-9.)<.5||abs(id-2.)<.5)
   {
     float runoff124=smoothstep(.71,.95,sin(P.x*189.+grain*2.))*smoothstep(.4,.93,sin(P.y*52.+t*6.+grain));
     lit=lit*(1.-.17*coat119)+sky*coat119*(.13*rim+.54*pow(NoH,42.)+.23*runoff124);
   }
 else lit+=coat119*(.04+.11*grain)*spark;
 // Roll bright highlights off gently to retain surface detail.
 vec3 excess=max(lit-.79,vec3(0.));
 lit=min(lit,vec3(.79))+excess/(1.+excess*4.9);
 gl_FragColor=vec4(mix(max(lit,vec3(.01)),haze,clamp(.55*mist+.08*smoothstep(.14,.56,P.y),0.,1.)),1.);
}`;
let device=null,shader=null,previous,cache=new Map(),loc={};
function reset(){finishSurface(grainJob);grainJob=grainTexture=skin=null;device=shader=previous=null;cache.clear()}
function bind(gl){
 if(device===gl&&shader)return;
 reset();device=gl;
 const pr=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
   const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
   gl.attachShader(pr,s);gl.deleteShader(s)
 }
 ;['p','n','c','j'].forEach((k,i)=>gl.bindAttribLocation(pr,i,k));gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
 for(const k of ['joints[0]','tissue','faceRig','rotation','offset','view','lens','spark','haze','finish','faceLight','eyeMotion','fury','impactMarks','atmosphere119','sun','action','life','reliefMap','grainMap','useProbe','skyProbe','palmLight','blockers[0]'])loc[k]=gl.getUniformLocation(pr,k);
 shader=pr
}
function prepare(gl,id,lod){
 bind(gl);
 // All close tiers share the complete rig. Lighting precision still follows lod.
 if(lod>=2&&bodies.get(id)?.full)lod=3;
 if(previous!==id){
   for(const m of cache.values()){gl.deleteBuffer(m.v);gl.deleteBuffer(m.i)}
   cache.clear();uploadSkin(gl,id);prepareGrain(gl,id);previous=id
 }
 if(cache.has(lod)&&!cache.get(lod).imported&&bodies.has(id)){
   const m=cache.get(lod);gl.deleteBuffer(m.v);gl.deleteBuffer(m.i);cache.delete(lod)
 }
 if(!cache.has(lod)){
   const m=sculpt(id,lod);
   m.v=gl.createBuffer();m.i=gl.createBuffer();
   gl.bindBuffer(gl.ARRAY_BUFFER,m.v);gl.bufferData(gl.ARRAY_BUFFER,m.data,gl.STATIC_DRAW);
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.indices,gl.STATIC_DRAW);
   m.count=m.indices.length;m.data=m.indices=null;cache.set(lod,m)
 }
 return cache.get(lod)
}
function previewMotion(id,mode,choice,move,attacks,clock,size=140){
 const travel=mode==='Walk'||mode==='Chase'||mode==='Turn';
 const fast=mode==='Chase',stride=[2.5,5.3,2.18,4.6,2.15,6.1,5.48,2.37,2.4,3.1,4.48,1.73][id];
 const bank=mode==='Turn'?(choice%2?1:-1)*[.27,.62,.99][choice>>1]*sin(PI*(clock%3)/3)**2:0;
 const rate=fast?[1.21,1.05,1.14,.85][choice]:mode==='Walk'?[.59,.46,.61,.53][choice]:.74;
 const phase=travel?clock*stride*rate:0,age=mode==='Throw'?clock%3:99;
 const envelope=sin(PI*(clock%3)/3)**2;
 const choicePose={motion:mode,choice,motionTime:clock,variant:choice,bank,attack:mode==='Throw'?attacks[move][1]:null,ultimate:move===3,
   x:0,y:size*.5-7,z:0,size,phase,weight:travel?1:0,lift:0};
 const response=mode==='React'?(choice<4?-1:1)*envelope:0;
 return {site:choicePose,age,aim:.29*sin(clock*.85),point:mode==='Taunt'?envelope:0,response}
}
// Studio crossfades from the last rendered local transforms. Rebuild the hierarchy
// afterwards so the blend never shortens the forearm or detaches a joint.
function transition(shape,state,time){
 const old=state.from;
 if(old&&old.length===shape.pose.length){
   const f=ease(time/.29);
   if(f<1){
     const poseAt=(arr,i)=>({q:Array.from(arr.subarray(i*8,i*8+4)),v:Array.from(arr.subarray(i*8+4,i*8+7))});
     const relative=(arr,j,i)=>{
       const bone=poseAt(arr,i),p=local(bone,j.p);
       if(j.parent<0)return {q:bone.q,p};
       const base=poseAt(arr,j.parent),back=inv(base.q);
       return {q:product(back,bone.q),p:rotate(back,sub(p,base.v))}
     };
     const target=shape.pose.slice();
     for(let i=0;i<shape.joints.length;i++){
       const j=shape.joints[i],k=i*8,parent=shape.joints[j.parent];
       const a=relative(old,j,i),b=relative(target,j,i);
       const sign=b.q.reduce((v,x,d)=>v+x*a.q[d],0)<0?-1:1;
       const q=unit(add(mul(b.q,f),mul(a.q,sign*(1-f))));
       const pivot=add(mul(b.p,f),mul(a.p,1-f));
       j.q=parent?product(parent.q,q):q;
       j.v=sub(parent?local(parent,pivot):pivot,rotate(j.q,j.p));
       shape.pose.set(j.q,k);shape.pose.set(j.v,k+4)
     }
   }else state.from=null
 }
 if(!state.last)state.last=new Float32Array(shape.pose.length);
 state.last.set(shape.pose)
}
function draw(gl,main,cam,bounds,id,lod,a,rig,time,age,aim,point,emotion,terrain,quiet){
 const shape=prepare(gl,id,lod),yaw=rig.yaw,origin=[a.x,terrain(a.x,a.z)+a.y,a.z];
 rig.socket=animate(shape,id,a,yaw,time,age,aim,point,emotion,terrain,quiet);
 if(a.transition)transition(shape,a.transition,a.motionTime);
 try{
   if(lod>=2&&!quiet){
     const mouth=shape.joints[3],lip=local(mouth,add(mouth.p,[0,-.015,-.082]));
     rig.lip=add(origin,mul(rotate(quat(0,yaw,0),lip),a.size));
     rig.exhale=Math.max(0,-cos(breathPhase(id,time)))
   }
   gl.useProgram(shader);gl.bindBuffer(gl.ARRAY_BUFFER,shape.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,shape.i);
   gl.enableVertexAttribArray(3);
   for(let i=0;i<4;i++)gl.vertexAttribPointer(i,3,gl.FLOAT,false,48,i*12);
   gl.uniform4fv(loc['joints[0]'],shape.pose);
   const rot=quat(0,yaw,0),oc=shape.shadows||(shape.shadows=new Float32Array(16));
   const anchors=shape.anchors||(shape.anchors=['head','arm-1','arm1','spine'].map(n=>shape.joints.find(j=>j.name===n)));
   for(let i=0;i<4;i++){
     const j=anchors[i]||shape.joints[1];
     const p=i===0?[0,form[id][3],-.013]:i===3?[0,.085,0]:anchors[i]?j.p:[(i===1?-1:1)*.126,.104,0];
     oc.set(rotate(rot,local(j,p)),i*4);oc[i*4+3]=i===0?form[id][2]*.87:i===3?.104:.068
   }
   gl.uniform4fv(loc['blockers[0]'],oc);gl.uniform3fv(loc.palmLight,mul(sub(rig.socket,origin),1/a.size));
   gl.uniform4fv(loc.rotation,rot);gl.uniform3fv(loc.offset,sub(origin,[cam.x,cam.y,cam.z]));
   gl.uniform4f(loc.view,cam.cs,cam.sn,cam.co,cam.si);const projection=shape.projection||(shape.projection=new Float32Array(4));projection[0]=1/bounds.tx;projection[1]=.81/bounds.up;projection[2]=a.size;projection[3]=cam.roll;gl.uniform4fv(loc.lens,projection);
   gl.uniform3fv(loc.spark,palette[id][4]);gl.uniform3fv(loc.haze,a.haze||[.63,.74,.93]);
   const drive=ease(age/.22)*ease((1.19-age)/.67),now=quiet?0:time;
   gl.uniform4f(loc.finish,lod,[.22,.71,.16,.21,.87,.25,.44,.93,.15,.27,.55,.39][id],id,now);
   const grasp=!quiet&&(a.attack==='cast'||a.attack==='lift')?ease((age-.06)/.18)*ease((.635-age)/.105):0;
   gl.uniform4f(loc.action,drive,now,grasp,quiet?0:a.speech?.[0]||0);
   gl.uniform2f(loc.fury,Math.min(1.36,(a.rage||0)+.36*(a.ascend||0)),a.stagger||0);
   const marks=a.dents;
   gl.uniform2f(loc.atmosphere119,a.weather||0,quiet?0:a.reactionWave||0);
   gl.uniform4f(loc.impactMarks,marks?.[0]||0,marks?.[1]||0,marks?.[2]||0,quiet?0:Math.max(a.guard||0,a.lastStand||0,a.landing||0));
   gl.uniform4f(loc.tissue,quiet?0:a.phase||0,quiet?0:a.weight||0,quiet?0:emotion,quiet?0:a.bank||0);
   gl.uniform4f(loc.life,shape.breath,sin((a.phase||0)*2-.7)*(a.weight||0)-drive,quiet?0:sin((a.phase||0)*2)*(a.weight||0),.46*ease(age/.54));
   gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,grainTexture);gl.uniform1i(loc.grainMap,4);
   gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,skin);gl.uniform1i(loc.reliefMap,3);
   gl.activeTexture(gl.TEXTURE0);
   gl.uniform1f(loc.useProbe,cam.probe?1:0);gl.uniform1i(loc.skyProbe,cam.probe?0:3);
   if(cam.probe)gl.bindTexture(gl.TEXTURE_2D,cam.probe);
   const [, ,R,Y]=form[id];
   gl.uniform4f(loc.faceRig,Y,shape.blink,id===9||id===8?0:1,quiet?0:1);
   gl.uniform4f(loc.eyeMotion,quiet?0:a.eyeLead||0,quiet?0:a.eyePitch||0,quiet?0:a.vergence||0,quiet?0:Math.max(a.startle||0,a.stagger||0));
   gl.uniform4f(loc.faceLight,id===8?.087:id===9?0:R*.405,id===8?.177:id===9?.103:Y+.01,id===9?-.21:id===8?-.133:-R*.92-.028,1.24);
   const az=id*2.4+time*.014;
   gl.uniform3f(loc.sun,cos(az),[.48,.86,1.3,.61,.36,1.5,.69,.55,.76,.38,.97,.43][id]+.1*sin(time*.014),sin(az));
   gl.drawElements(gl.TRIANGLES,shape.count,gl.UNSIGNED_SHORT,0)
 }finally{
   gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,cam.shopAtlas||null);
   gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,cam.probe||null);
   gl.activeTexture(gl.TEXTURE0);if(cam.probe)gl.bindTexture(gl.TEXTURE_2D,cam.restore);
   gl.disableVertexAttribArray(3);gl.useProgram(main)
 }
 return shape
}
// Project the same animated joints used by the renderer onto the driving surface.
function silhouette(id,a,yaw,t,age,terrain){
 let m=cache.get(0)||cache.get(1)||cache.get(3)||cache.get(2)||cache.get(4);
 if(!m||previous!==id)return null;
 animate(m,id,a,yaw,t,age,0,0,0,terrain,!t);
 const points=[],ca=cos(yaw),sa=sin(yaw);
 for(const n of ['hand-1','hand1','foot-1:0','foot1:0']){
   let j=m.joints.find(j=>j.name===n);
   const s=n.includes('-')?-1:1;
   if(!j)j=m.joints.find(j=>j.name==='tip'+s||j.name==='rotor'+s+':0')||m.joints[0];
   const [x,y,z]=local(j,j.p);
   points.push((ca*x+sa*z)*a.size,(ca*z-sa*x)*a.size)
 }
 return points
}
if(typeof module==='object'&&module.exports)module.exports={previewMotion,motionNames,guardianPCM,closeDetails,form,palette,sculpt,animate,bodies,decodeBody,rotate,product,inv,local};
return {local,product,inv,rotate,previewMotion,motionNames,breathPhase,downwash:(id,t)=>gait[id][5]*Math.max(0,-cos(stroke(id,t)))**2,form,palette,preload,waitForBody:id=>pending.get(id),surfaceReady,version:85,silhouette,guardianPCM,sculpt,animate,draw,prepare,reset}
})();