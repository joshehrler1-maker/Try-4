// Pawtopia guardian bodies. Run node scripts/bake-guardians.cjs from the project root.
const fs=require('fs'),vm=require('vm');
const workshop=vm.runInNewContext(fs.readFileSync('assets/gp-guardian-workshop.js','utf8')+';GuardianWorkshop');
function bake(workshop,id){
 const rig=workshop.sculpt(id,0),joints=rig.joints;
 const {abs,min,max,hypot,sqrt,sin,cos,exp}=Math;
 const [width,depth,R,Y]=workshop.form[id],col=workshop.palette[id],parts=[];
 const mech=id===9,manta=id===8,beast=[1,3,6].includes(id),thick=[2,4,6,10,11].includes(id)?1.13:.87;
 const bone=n=>joints.findIndex(b=>b.name===n);
 for(let i=1;i<joints.length;i++)if(/^(spine|head|arm|fore|hand|thigh|shin|foot|wing)/.test(joints[i].name))(joints[joints[i].parent].children??=[]).push(i);
 const byName=n=>joints[bone(n)].p;
 const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
 // Sculpt in a narrow band around tilted ellipsoids, then extract a single surface.
 const step=.010, W=88,H=111,D=62,size=W*H*D;
 const index=(x,y,z)=>x+W*(y+H*z),point=(x,y,z)=>[(x-43.5)*step,(y-53.5)*step,(z-29.5)*step];
 const field=new Float32Array(size).fill(.1),owner=new Uint8Array(size);
 function volume(b,p,r,v=[0,1,0],k=.023,material=1){
   const joint=bone(b);if(joint<0)throw Error(b);
   const axis=v.map(a=>a/hypot(...v)),l=hypot(axis[0],axis[1])||1;
   const u=[axis[1]/l,-axis[0]/l,0],w=[-axis[0]*axis[2]/l,-axis[1]*axis[2]/l,l];
   const rad=r.map((_,i)=>(abs(axis[i])*r[1]+abs(u[i])*r[0]+abs(w[i])*r[2]+k+.025)/step);
   const center=p.map((x,i)=>x/step+[43.5,53.5,29.5][i]),lo=center.map((x,i)=>max(0,Math.floor(x-rad[i]))),hi=center.map((x,i)=>min([W,H,D][i],Math.ceil(x+rad[i])+1));
   const tag=parts.push({joint,material})-1;
   for(let z=lo[2];z<hi[2];z++)for(let y=lo[1];y<hi[1];y++)for(let x=lo[0];x<hi[0];x++){
     const a=(x-center[0])*step,b=(y-center[1])*step,c=(z-center[2])*step,i=index(x,y,z);
     const d=(sqrt(((u[0]*a+u[1]*b)/r[0])**2+((axis[0]*a+axis[1]*b+axis[2]*c)/r[1])**2+((w[0]*a+w[1]*b+w[2]*c)/r[2])**2)-1)*min(...r);
     const h=max(0,k-abs(d-field[i]));
     if(d<field[i])owner[i]=tag;
     field[i]=min(d,field[i])-h*h/(4*k)
   }
 }
 function muscle(name,a,b,x,z,c=1,k=.02){
   const d=b.map((f,i)=>f-a[i]);volume(name,mix(a,b,.5),[x,hypot(...d)*.59,z],d,k,c)
 }
 if(manta||mech){
   volume('spine',[0,.078,0],[width,manta?.122:.153,depth]);
   if(manta)volume('spine',[0,.118,.036],[.215,.083,.139],[0,1,-.23],.033);
   volume('hips',[0,-.062,.035],[width*.57,.134,depth*.74],[0,1,-.45],.036,0);
   for(const s of [-1,1]){
     if(manta)muscle('wing'+s,[0,.12,.015],[s*.34,.153,.077],.057,.085);
     else for(let j=0;j<2;j++)muscle('spine',[0,.11,0],[s*(j?.33:.257),j?.015:.25,j?-.035:.044],.036,.044,0,.009)
   }
 }else{
   const bulk=[.94,.8,1.05,.86,1.12,.89,1,.97,1,1,1.03,1.06][id];
   // Set rib cage, pelvis, shoulder and forearm proportions separately.
   const [waist,pelvis,rib,limb]=[
     [.71,.72,1.09,.93],[.58,.78,.87,.78],[.76,.76,1.04,1.03],[.57,.65,.89,.81],
     [.68,.74,1.04,1.09],[.61,.65,.93,.85],[.57,.64,.92,.9],[.74,.83,1,.94],
     [],[],[.61,.69,.98,.97],[.58,.64,.97,.94]
   ][id];
   volume('hips',[0,-.118,.009],[width*pelvis,.086,.094]);
   volume('spine',[0,-.013,0],[width*waist,.149,depth*.74],[0,1,0],.052);
   volume('spine',[0,.098,.009],[width*.96,.128,depth*rib],[0,1,-.12],.04);
   muscle('head',[0,.152,.021],[0,Y,-.018],R*.685,R*.71);
   volume('head',[0,Y,-.012],[R*(beast?.964:1.01),R*(id===10?1.18:1.084),R*.99],[0,1,.12],.025,[0,5].includes(id)?0:1);
   for(const s of [-1,1]){
     const shoulder=byName('arm'+s),elbow=byName('fore'+s),hand=byName('hand'+s);
     muscle('spine',[s*.018,Y-.049,.028],[s*width,.144,0],.048,.064);
     volume('spine',[s*width*.42,.114,-depth*.835],[width*.48,.056*bulk,.047],[s*.18,1,.13],.026);
     // Collarbone, obliques, latissimus and neck tendons.
     muscle('spine',[s*.018,.158,-depth*.87],[s*width*.89,.167,-.036],.019,.022,1,.013);
     muscle('spine',[s*width*.67,.068,-.033],[s*width*.48,-.085,-.049],.033*bulk,.041,1,.023);
     muscle('head',[s*.016,.164,-.071],[s*R*.65,Y-.018,-.012],.024,.021,1,.015);
     muscle('spine',[s*width*.77,.133,.068],[s*.058,-.071,.046],.056,.052);
     for(let j=0;j<3;j++)volume('spine',[s*.037,.041-.045*j,-depth*(.9-j*.065)],[.039,.027,.023],[s*.16,1,.05],.014);
     volume('head',[s*R*.54,Y-.024,-R*.65],[R*.394,.038,.047],[s*.19,1,.17],.016);
     muscle('head',[s*.012,Y+.025,-R],[s*R*.85,Y+.046,-R*.62],.019,.024);
     if(id!==0&&id!==2)volume('head',[s*.015,Y-.023,-(beast?.116:.094)],[.031,.028,beast?.043:.031],[0,1,.2],.014);
     volume('arm'+s,shoulder,[.078*thick*limb,.081*thick,.078*thick*limb],[s*.27,-1,0],.032);
     muscle('arm'+s,shoulder,elbow,.054*thick*limb,.057*thick*limb);
     muscle('arm'+s,[shoulder[0],.126,-.044],[elbow[0],-.008,-.048],.043*thick*limb,.042*thick*limb);
     muscle('arm'+s,[shoulder[0],.131,.038],[elbow[0],.012,.019],.042*thick*limb,.041*thick*limb);
     volume('fore'+s,elbow,[.049*thick,.058,.054]);
     muscle('fore'+s,elbow,hand,.039*thick*limb,.039*thick*limb);
     muscle('fore'+s,elbow,mix(elbow,hand,.74),.054*thick*limb,.052*thick*limb);
     volume('hand'+s,hand,[.051,.047,.044]);
     for(let j=0;j<(id===5?3:1);j++){
       const key=s+':'+j;if(bone('thigh'+key)<0)continue;
       const a=byName('thigh'+key),b=byName('shin'+key),c=byName('foot'+key),r=id===5?.032:id===6?.049:.062;
       muscle('thigh'+key,a,b,r*1.08,r*1.19);
       muscle('thigh'+key,a,[b[0]+s*r*.45,b[1]+.023,b[2]-.018],r*.8,r*.87);
       muscle('shin'+key,[b[0],b[1]-.024,b[2]+r*.59],c,r*.59,r*.68,1,.016);
       volume('shin'+key,b,[r,r,r],[0,1,0],.014,2);
       muscle('shin'+key,b,c,r*.76,r*.78,0);
       muscle('shin'+key,b,mix(b,c,.69),r*.91,r*.94);
       volume('foot'+key,[c[0],c[1]-.019,c[2]-.024],[r,.039,.081],[0,1,.16],.014,0)
     }
   }
 }
 const pos=[],nor=[],rgb=[],bones=[],weights=[],idx=[],cells=new Int32Array(size).fill(-1);
 const strides=[1,W,W*H],offs=Array.from({length:8},(_,i)=>(i&1)+((i>>1)&1)*W+((i>>2)&1)*W*H);
 const bounds=[Array(3).fill(1),Array(3).fill(-1)];
 const norm=a=>a.map(x=>x/(hypot(...a)||1));
 for(let z=1;z<D-2;z++)for(let y=1;y<H-2;y++)for(let x=1;x<W-2;x++){
   const i=index(x,y,z);let mask=0;
   for(let a=0;a<8;a++)if(field[i+offs[a]]<0)mask|=1<<a;
   if(mask===0||mask===255)continue;
   const p=[0,0,0],n=[0,0,0],votes=new Map();let count=0;
   for(let a=0;a<8;a++){
     const k=i+offs[a],tag=parts[owner[k]],joint=tag.joint;
     votes.set(joint,(votes.get(joint)||0)+1);
     for(let d=0;d<3;d++){
       if(a&(1<<d))continue;
       const f=field[k],g=field[k+strides[d]];n[d]+=g-f;
       if((f<0)===(g<0))continue;
       count++;p[0]+=a&1;p[1]+=(a>>1)&1;p[2]+=(a>>2)&1;p[d]+=f/(f-g)
     }
   }
   const v=point(x+p[0]/count,y+p[1]/count,z+p[2]/count);
   const N=norm(n),tag=parts[owner[i]];
   let a=tag.joint,b=a,t=0;
   const pair=[...votes].sort((a,b)=>b[1]-a[1]);
   a=pair[0][0];b=pair[1]?.[0]??a;
   t=(pair[1]?.[1]||0)/(pair[0][1]+(pair[1]?.[1]||0));
   let nearest=1;
   for(const joint of [a,b,...(joints[a].children||[])]){
     const j=joints[joint];if(j.parent<0)continue;
     const d=v.map((q,k)=>q-j.p[k]),r=hypot(...d);
     if(r>.103||r>nearest)continue;
     const axis=norm(j.p.map((q,k)=>q-joints[j.parent].p[k]));
     const q=d.reduce((val,f,k)=>val+axis[k]*f,0);
     if(abs(q)<.056){nearest=r;a=j.parent;b=joint;t=min(1,max(0,.5+q*10));t=t*t*(3-2*t)}
   }
   cells[i]=pos.length/3;
   for(let d=0;d<3;d++){const f=Math.fround(v[d]);pos.push(f);bounds[0][d]=min(bounds[0][d],f);bounds[1][d]=max(bounds[1][d],f)}
   nor.push(...N);bones.push(a,b,0,0);const w=Math.round(t*255);weights.push(255-w,w,0,0);
   const pigment=.95+.04*sin(53*v[1]+id+17*v[0])+.02*cos(73*v[2]-v[1]*34);
   rgb.push(...col[tag.material].map(q=>min(255,Math.round(q*255*pigment))),255);
   for(let d=0;d<3;d++){
     const u=strides[(d+1)%3],v=strides[(d+2)%3];
     if((field[i]<0)===(field[i+strides[d]]<0))continue;
     const A=cells[i],B=cells[i-u],C=cells[i-u-v],D=cells[i-v];
     if(min(A,B,C,D)<0)throw Error('open edge');
     if(field[i]<0)idx.push(A,B,C,A,C,D);else idx.push(A,D,C,A,C,B)
   }
 }
 if(pos.length/3>65535)throw Error('body overflow');
 // Relax the extracted surface and diffuse weights across shared edges.
 const countV=pos.length/3,neighbors=Array.from({length:countV},()=>new Set());
 for(let i=0;i<idx.length;i+=3)for(let k=0;k<3;k++){
   const u=idx[i+k],v=idx[i+(k+1)%3];neighbors[u].add(v);neighbors[v].add(u)
 }
 function relax(values,stride,alpha){
   const prev=values.slice();
   for(let i=0;i<countV;i++){
     const edges=neighbors[i];if(!edges.size)continue;
     for(let d=0;d<3;d++){
       let sum=0;for(const j of edges)sum+=prev[j*stride+d];
       values[i*stride+d]+=alpha*(sum/edges.size-prev[i*stride+d])
     }
   }
 }
 for(const strength of [.52,-.38,.53,-.31,.37])relax(pos,3,strength);
 for(let pass=0;pass<3;pass++){
   const old=bones.slice(),wg=weights.slice();
   for(let i=0;i<countV;i++){
     const totals=new Map();
     function contribute(j,k){for(let d=0;d<2;d++){
       const n=old[j*4+d];totals.set(n,(totals.get(n)||0)+k*wg[j*4+d])
     }}
     contribute(i,neighbors[i].size*.7);for(const j of neighbors[i])contribute(j,1);
     const pair=[...totals].sort((a,b)=>b[1]-a[1]),a=pair[0],b=pair[1]||[a[0],0];
     bones[i*4]=a[0];bones[i*4+1]=b[0];
     weights[i*4]=Math.round(255*a[1]/(a[1]+b[1]));weights[i*4+1]=255-weights[i*4]
   }
 }
 for(const q of [.55,.43,.31])relax(nor,3,q);
 bounds[0].fill(1);bounds[1].fill(-1);
 for(let i=0;i<pos.length;i+=3){
   const normal=norm(nor.slice(i,i+3));
   for(let d=0;d<3;d++){
     const f=Math.fround(pos[i+d]);pos[i+d]=f;nor[i+d]=normal[d];
     bounds[0][d]=min(bounds[0][d],f);bounds[1][d]=max(bounds[1][d],f)
   }
 }
 // Bake short-range occlusion along a cone of six rays through the signed field.
 for(let i=0;i<pos.length;i+=3){
   const x=pos[i]/step+43.5,y=pos[i+1]/step+53.5,z=pos[i+2]/step+29.5;
   let oc=0;
   for(let d=0;d<3;d++)for(const sign of [-1,1]){
     for(const t of [2,4,7]){
       const p=Math.round(x+t*(nor[i]*.61+(d===0?sign:0))),q=Math.round(y+t*(nor[i+1]*.61+(d===1?sign:0))),r=Math.round(z+t*(nor[i+2]*.61+(d===2?sign:0)));
       if(p<0||q<0||r<0||p>=W||q>=H||r>=D)break;
       if(field[index(p,q,r)]<-.004){oc+=1-t*.072;break}
     }
   }
   const ao=1-.101*oc;
   for(let d=0;d<3;d++)rgb[i/3*4+d]=Math.round(rgb[i/3*4+d]*ao)
 }
 relax(rgb,4,.52);relax(rgb,4,.38);
 const json={asset:{version:'2.0',generator:'Pawtopia Guardian Foundry'},scene:0,scenes:[{nodes:[0,joints.length]}],nodes:joints.map((j,i)=>{
   const p=joints[j.parent],children=joints.map((b,k)=>b.parent===i?k:-1).filter(k=>k>=0);
   return {name:j.name,translation:j.p.map((x,k)=>x-(p?p.p[k]:0)),...(children.length?{children}:{})}
 }),accessors:[],bufferViews:[],buffers:[{}],extras:{id,revision:70}};
 json.nodes.push({mesh:0,skin:0});
 const pieces=[];let length=0;
 function pack(data,componentType,type,count,extra={}){
   const bufferView=pieces.length;pieces.push(new Uint8Array(data.buffer));
   json.bufferViews.push({buffer:0,byteOffset:length,byteLength:data.byteLength});
   length=(length+data.byteLength+3)&~3;
   return json.accessors.push({bufferView,componentType,type,count,...extra})-1
 }
 const count=pos.length/3,attributes={POSITION:pack(new Float32Array(pos),5126,'VEC3',count,{min:bounds[0],max:bounds[1]}),NORMAL:pack(new Float32Array(nor),5126,'VEC3',count),COLOR_0:pack(new Uint8Array(rgb),5121,'VEC4',count,{normalized:true}),JOINTS_0:pack(new Uint8Array(bones),5121,'VEC4',count),WEIGHTS_0:pack(new Uint8Array(weights),5121,'VEC4',count,{normalized:true})};
 json.meshes=[{primitives:[{attributes,indices:pack(new Uint16Array(idx),5123,'SCALAR',idx.length),material:0}]}];
 json.materials=[{pbrMetallicRoughness:{metallicFactor:[0,5,9].includes(id)?.78:.08,roughnessFactor:[.31,.8,.24,.28,.86,.35,.45,.89,.25,.33,.57,.46][id]}}];
 json.skins=[{skeleton:0,joints:joints.map((_,i)=>i),inverseBindMatrices:pack(new Float32Array(joints.flatMap(j=>[1,0,0,0,0,1,0,0,0,0,1,0,...j.p.map(x=>-x),1])),5126,'MAT4',joints.length)}];
 json.buffers[0].byteLength=length;
 const doc=JSON.stringify(json),l=(doc.length+3)&~3,bytes=new Uint8Array(28+l+length);
 new Uint32Array(bytes.buffer,0,5).set([0x46546c67,2,bytes.length,l,0x4e4f534a]);bytes.fill(32,20,20+l);
 for(let i=0;i<doc.length;i++)bytes[20+i]=doc.charCodeAt(i);
 new Uint32Array(bytes.buffer,20+l,2).set([length,0x004e4942]);
 pieces.forEach((part,i)=>bytes.set(part,28+l+json.bufferViews[i].byteOffset));
 return bytes
}
fs.mkdirSync('assets/guardians',{recursive:true});
for(let id=0;id<12;id++)fs.writeFileSync('assets/guardians/body-'+id+'.glb',bake(workshop,id));
