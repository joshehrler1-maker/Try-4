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
function sculpt(id,lod){
 const data=[],indices=[],joints=[],C=palette[id],fine=lod===2,mid=lod>0,N=[6,9,13][lod],M=[4,6,8][lod];
 const [width,depth,R,Y]=form[id],drone=id===9,manta=id===8,side=right.includes(id)?1:-1;
 const bone=(name,parent,p)=>{joints.push({name,parent,p});return joints.length-1};
 const root=bone('hips',-1,[0,-.137,0]),spine=bone('spine',root,[0,-.07,0]),head=bone('head',spine,[0,Y-.074,0]),jaw=bone('jaw',head,[0,Y-R*.27,-R*.6]),eyes=bone('eyes',head,[0,Y,-R]);
 function surface(n,m,point,c,b,r=0,alt=b,blend=0){
   const base=data.length/12;
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
     const [p,v]=point(i/n*T,j/m),k=base+j*(n+1)+i;
     data.push(...p,...v,...C[c],b,alt,typeof blend==='function'?blend(j/m):blend);
     if(i<n&&j<m)indices.push(k,k+1,k+n+1,k+n+1,k+1,k+n+2)
   }
 }
 function oval(b,p,r,c,n=N,m=M){
   surface(n,m,(a,t)=>{let f=sin(t*PI),v=[cos(a)*f,cos(t*PI),sin(a)*f];return [v.map((x,i)=>p[i]+x*r[i]),unit(v.map((x,i)=>x/r[i]))]},c,b)
 }
 function limb(b,p,q,w,d,c,n=mid?7:5,other=b){
   const axis=sub(q,p),axisN=unit(axis),u=unit(cross(axisN,Math.abs(axisN[1])>.95?[1,0,0]:[0,1,0])),v=cross(axisN,u);
   surface(n,other===b?1:4,(a,t)=>{
     const radial=add(mul(u,cos(a)),mul(v,sin(a)));
     return [add(add(p,mul(axis,t)),mul(radial,w+(d-w)*t)),unit(add(radial,mul(axisN,(w-d)/(hypot(...axis)||1))))];
   },c,b,0,other,t=>ease(t))
 }
 function ring(b,p,r,t,c,flat=false){
   surface(N*2,mid?5:3,(a,f)=>{const g=f*T,v=[cos(a)*cos(g),sin(a)*cos(g),sin(g)],o=[r*cos(a),r*sin(a),0];
     if(flat){v.push(v.splice(1,1)[0]);o.push(o.splice(1,1)[0])}return [add(p,add(o,mul(v,t))),v]},c,b)
 }
 const dot=(b,p,r,c)=>oval(b,p,[r,r,r],c,mid?7:5,4);
 const blade=(b,p,q,w,c)=>limb(b,p,q,w,.0006,c,mid?6:4);
 const both=fn=>{fn(-1);fn(1)};
 const torso=manta||drone?.14:.205;
 oval(root,[0,-.111,0],[width*.66,.101,depth*.76],0);
 oval(spine,[0,.069,0],[width,torso,depth],1);
 oval(spine,[0,.013,.051],[width*.9,torso,.095],0);
 if(!manta&&!drone){
   limb(spine,[0,.159,0],[0,Y,0],R*.84,R*.79,1,N,head);
   ring(root,[0,-.119,0],width*.66,.013,2,true);
   for(let j=0;j<3;j++)both(s=>oval(spine,[s*width*.225,.032-.043*j,-depth*.85],[width*.24,.031,.025],id===4?0:1,7,4));
   both(s=>oval(spine,[s*width*.413,.124,-depth*.61],[width*.56,.083,depth*.56],1));
 }
 const crown=bone('crest',head,[0,Y+.04,0]);
 if(!drone&&!manta){
   oval(head,[0,Y,-.013],[R,R*1.08,R*.95],id===0||id===5?0:1);
   const animal=[0,1,3,6].includes(id);
   both(s=>{
     if(animal){
       const p=[s*.64*R,Y+.038,.006],q=[s*R*(id===6?1.66:1.14),Y+(id===6?.075:id===0?.131:.173),.024];
       blade(head,p,q,.046,id===0?2:1);blade(head,add(p,[0,0,-.026]),add(q,[0,-.014,-.015]),.026,id===1?5:0)
     }
     const x=s*R*.405,z=-R*.92-.017;
     const brow=bone('brow'+s,head,[x,Y+.025,z]);
     oval(head,[x,Y+.012,z],[R*.333,R*.252,.016],0);
     oval(eyes,[x,Y+.01,z-.013],[R*.241,.014,.011],4);
     if(mid){dot(eyes,[x,Y+.011,z-.024],.006,id===0?0:3);dot(eyes,[x-.003,Y+.015,z-.03],.0028,3)}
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
 const wheel=bone('wheel',spine,[0,.103,-depth]);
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
     const thick=[2,4,6,10,11].includes(id)?1.13:.87;
     dot(arm,shoulder,.084*thick,1);
     limb(arm,shoulder,elbow,.072*thick,.047*thick,1,N,fore);
     oval(arm,add(mul(add(shoulder,elbow),.5),[0,0,-.022]),[.071*thick,.087,.067*thick],1);
     dot(fore,elbow,.053*thick,0);
     limb(fore,elbow,palm,.069*thick,.036*thick,1,N);
     for(let j=0;j<3;j++){
       let p=add(elbow,mul(sub(palm,elbow),.36+.19*j));
       limb(fore,p,add(p,[s*.003,-.018,-.02]),.066*thick-j*.007,.062*thick-j*.007,j===1?0:2,N)
     }
     oval(hand,palm,[.051,.049,.04],1);
     const grip=bone('digits'+s,hand,add(palm,[0,0,-.019])),index=bone('index'+s,hand,palm);
     for(let j=-2;j<3;j++){
       const base=add(palm,[j*.018,.004-.005*Math.abs(j),-.014]),tip=add(base,[j*.006,-.03,-.053+.004*Math.abs(j)]),b=j===-s?index:grip;
       limb(b,base,tip,.012,.009,1);dot(b,tip,.009,1);blade(b,tip,add(tip,[-.006*j,-.023,-.013]),.009,id===10?1:2)
     }
     oval(arm,add(shoulder,[s*.014,.043,0]),[.092*thick,.057,.096],id===1?1:0);
     for(let j=0;j<(mid?7:4);j++){
       let p=add(shoulder,[s*(.012+.058*cos(j*2.4)),.073,.057*sin(j*2.4)]);
       if(id===7||id===1){limb(arm,p,add(p,[0,.046,0]),.008,.006,3);oval(arm,add(p,[0,.05,0]),[.034,.021,.033],j%2?2:5,7,4)}
       else blade(arm,p,add(p,[s*.039,.028+.048*(.5+.5*sin(j*37)),.023]),.022,j%3?2:4)
     }
   }
   if(ground.includes(id)||id===11){
     const legs=id===5?3:1;
     for(let j=0;j<legs;j++){
       const z=legs===3?(j-1)*.101:0,x=legs===3?.19:.092,key=s+':'+j;
       const hip=[s*.069,-.115,z],knee=[s*x,-.277,z-.038],ankle=[s*x,-.442,z];
       const thigh=bone('thigh'+key,root,hip),shin=bone('shin'+key,thigh,knee),foot=bone('foot'+key,shin,ankle),r=id===5?.033:id===6?.045:.062;
       limb(thigh,hip,knee,r*1.24,r,1,N);dot(shin,knee,r*1.06,2);limb(shin,knee,ankle,r*.94,r*.62,0,N,foot);
       dot(foot,ankle,r*.72,2);
       oval(foot,add(ankle,[0,-.024,-.024]),[r,.037,.086],0);
       for(let i=-1;i<=1;i++)blade(foot,add(ankle,[i*r*.56,-.029,-.074]),add(ankle,[i*r*.66,-.046,-.13]),r*.29,2)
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
       const count=mid?14:9;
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
   const count=tails>6?3:5;
   for(let j=0;j<count;j++){
     const u=(j+1)/count,angle=f*1.43;
     const q=fox?[sin(angle)*(.137+.336*u),-.14+u*(.55-.26*Math.abs(f)),.165+.12*u]:kraken?[f*(.067+.298*u),.254-.562*u+.28*u*u*Math.abs(f),-.143-.073*sin(u*PI)]:[f*(.106+.096*u)+.039*sin(u*6),-.08-.39*u,.102+.18*u];
     const b=bone('tail'+i+':'+j,parent,p),r=fox?.06:.039*(1-u*.78);
     limb(b,p,q,r,j===count-1?.002:r*.88,j===count-1?3:fox?5:1,N);
     dot(b,p,r,fox?5:1);
     if(kraken&&mid)for(let n=0;n<4;n++)dot(b,add(add(p,mul(sub(q,p),n/4)),[0,0,-r]),.0065,4);
     p=q;parent=b
   }
 }
 if(mid)for(let j=0;j<(fine?102:44);j++){
   const a=j*2.4,v=(j*.38197)%1,r=Math.sqrt(1-v*v),p=[width*.98*cos(a)*r,.071+.171*v,depth*sin(a)*r];
   if(id===4||id===11)limb(spine,p,add(p,[.016*sin(j),-.041,.006]),.005,.001,4,5);
   else if(!manta&&!drone)blade(spine,p,add(p,[.013*cos(a),-.042,.026*sin(a)]),.013,j%5?1:2)
 }
 // Layered flight membranes, mantle, fitted greaves and individual insignia.
 if(!drone&&!manta){
   oval(root,[0,-.102,0],[width*.73,.091,.098],1);
   oval(spine,[0,-.025,0],[width*.65,.124,.094],1);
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
       for(let i=-2;i<=2;i++)dot(arm,add(p,[i*.021,.002,-.097+.005*i*i]),.006,j===1?0:2)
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
   surface(mid?18:10,mid?9:5,(a,f)=>{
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
 if(joints.length>56||data.length/12>65535)throw Error('Guardian mesh capacity '+id);
 return {data:new Float32Array(data),indices:new Uint16Array(indices),joints,side}
}
const quat=(x,y,z)=>{const a=cos(x/2),b=sin(x/2),c=cos(y/2),d=sin(y/2),e=cos(z/2),f=sin(z/2);return [b*c*e-a*d*f,a*d*e+b*c*f,a*c*f-b*d*e,a*c*e+b*d*f]};
const product=([x,y,z,w],[a,b,c,d])=>[x*d+w*a+y*c-z*b,y*d+w*b+z*a-x*c,z*d+w*c+x*b-y*a,w*d-x*a-y*b-z*c];
const rotate=(q,p)=>add(p,mul(cross(q,add(cross(q,p),mul(p,q[3]))),2));
const local=(j,p)=>add(rotate(j.q,p),j.v);
function animate(shape,id,a,yaw,time,age,aim,pointing,emotion,terrain,quiet){
 const {joints,side}=shape,H=a.size,weight=a.weight||0,phase=quiet?0:(a.phase||0),g=sin(phase),sway=cos(phase);
 const wind=ease(age/.29)*ease((.54-age)/.25),snap=ease((age-.27)/.27)*ease((1.4-age)/.75),free=1-ease(age/.22)*ease((1.5-age)/.85);
 const breath=sin(time*(1.52+id*.091)),roar=Math.max(wind,Math.abs(emotion)),blink=Math.pow(Math.max(0,cos(time*1.98+id)),220);
 const ca=cos(yaw),sa=sin(yaw),world=([x,y,z])=>[a.x+H*(ca*x+sa*z),terrain(a.x,a.z)+a.y+H*y,a.z+H*(ca*z-sa*x)];
 const bank=quiet?0:Math.sin(time*1.4)*weight*(id===8?.22:id===9?.127:.024);
 const stride=weight*(1-ease((a.lift||0)/75)),air=ease((a.lift||0)/86);
 const bones=shape.pose||(shape.pose=new Float32Array(112*4));
 let socket,tip;
 for(let i=0;i<joints.length;i++){
   const j=joints[i],n=j.name,s=n.includes('-')?-1:1,cast=s===side,walk=s*g*stride;
   let x=0,y=0,z=0,dx=0,dy=0,dz=0;
   if(n==='hips'){y=.084*g*weight;z=bank;dy=-.021*wind-.012*snap;dx=.012*sway*stride}
   else if(n==='spine'){x=-.083*weight-.17*snap+.12*wind+.02*breath;y=side*(.37*wind-.32*snap)-.14*g*weight;z=-side*.1*wind;dy=.006*breath}
   else if(n==='head'){y=aim*.78+.052*sin(time*1.1)-side*(.33*wind-.31*snap);x=-.16+.19*roar+.04*breath+.07*weight;z=-bank*.6}
   else if(n==='eyes'){dx=-aim*.016;dz=.036*blink;dy=.002*breath}
   else if(n==='jaw'){x=.044+.41*roar+.038*breath;dy=-.006*roar;dx=.006*Math.max(0,emotion)}
   else if(n.startsWith('brow')){z=s*(.12+.31*roar);dy=.008*emotion*s-.006*wind}
   else if(n==='crest'){z=.036*sin(time*2)+.07*g*weight;x=.026*breath}
   else if(n==='wheel')z=time*(id===0?.54:1.4);
   else if(n.startsWith('arm')){
     x=.33*walk*(cast?free:1)+.02*breath;
     if(cast)x+=wind*(id===10?2.37:1.94)+snap*.89+pointing*.82;
     z=s*(.035+.17*wind+.07*roar);y=s*.092*walk
   }else if(n.startsWith('fore')){x=.15+Math.max(0,-walk)*.39;if(cast)x+=.69*wind-.17*snap-.16*pointing}
   else if(n.startsWith('hand')){x=cast?.29*wind-.3*snap:0;y=-s*.17}
   else if(n.startsWith('digits')||n.startsWith('index')){
     x=-.27-.09*breath;
     if(cast)x+=-.79*ease(age/.19)*ease((.576-age)/.056)+.49*ease((age-.49)/.05)*ease((.93-age)/.36)+(n.startsWith('index')?.86:-.72)*pointing
   }else if(/^(thigh|shin|foot)/.test(n)){
     const ph=phase+(s<0?PI:0)+Number(n.split(':')[1])*PI;
     const f=sin(ph)*stride,h=ease(Math.max(0,-cos(ph)))*stride;
     
     const bend=.19+.82*h+.58*air+.29*wind;
     if(n.startsWith('thigh'))x=.53*f+.5*bend;
     if(n.startsWith('shin'))x=-bend;
     if(n.startsWith('foot')){
       x=.5*bend-.53*f-.28*h;
       // Correct contact in parent space after hip and knee rotation.
       const shin=joints[j.parent],ankle=local(shin,j.p),pt=world(ankle);
       const target=(terrain(pt[0],pt[2])-terrain(a.x,a.z)-7)/H+.06-a.y/H;
       const plant=(1-h)*(1-air);
       const correction=rotate([-shin.q[0],-shin.q[1],-shin.q[2],shin.q[3]],[0,Math.max(-.072,Math.min(.072,target-ankle[1]))*plant,0]);
       dx=correction[0];dy=correction[1];dz=correction[2]
     }
   }else if(n.startsWith('rotor'))y=s*time*9;
   else if(n.startsWith('wing')){z=s*(.37*sin(time*(id===3?4.5:id===5?6:2.9))+.19*wind);y=-s*.13*breath}
   else if(n.startsWith('tip')){z=s*.3*sin(time*(id===3?4.5:id===5?6:2.9)-1.1);x=.18*breath}
   else if(n.startsWith('tail')){
     const [u,v]=n.slice(4).split(':').map(Number),f=time*(id===2?2.6:1.86)+u*.69-v*.74;
     z=(id===1?.105:.19)*sin(f);x=.186*cos(f)+.12*wind;y=.11*sin(f*1.31)
   }
   const parent=joints[j.parent],q=quat(x,y,z),o=sub(add(j.p,[dx,dy,dz]),rotate(q,j.p));
   j.q=parent?product(parent.q,q):q;j.v=parent?local(parent,o):o;
   bones.set(j.q,i*8);bones.set(j.v,i*8+4);
   if(n==='hand'+side){socket=world(local(j,add(j.p,[0,-.023,-.078])));tip=j}
 }
 if(!tip)socket=world(local(joints[1],[0,.105,-.226]));
 return socket
}
// Short nonverbal creature calls, impact transients and air movement.
function guardianPCM(id,type){
 const rate=24000,voice=type==='call',gust=type==='air',length=voice?1.56:gust?.82:.68;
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
   const dry=gust?low-rumble+.44*rumble:body*.48+grain;
   out[i]=.72*Math.tanh(dry*1.7)*env+(i>5350?.22*out[i-5351]*(1-u):0)
 }
 return out
}
// One indexed draw for all rigid and blended joints. Quaternions keep the
// full palette within the WebGL 1 minimum vertex uniform budget.
const vs=`precision highp float;
attribute vec3 p,n,c,j;
uniform vec4 joints[112],rotation,view;
uniform vec3 offset;
uniform vec4 lens;
varying mediump vec3 color,normal,ray,object;
varying mediump float mist;
vec3 turn(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){
 int a=int(j.x)*2,b=int(j.y)*2;
 vec3 q=mix(turn(joints[a],p)+joints[a+1].xyz,turn(joints[b],p)+joints[b+1].xyz,j.z);
 vec3 d=offset+turn(rotation,q)*lens.z;
 float h=d.x*view.y+d.z*view.x,z=h*view.z+d.y*view.w;
 vec2 v=vec2(d.x*view.x-d.z*view.y,d.y*view.z-h*view.w);
 float r=cos(lens.w),s=sin(lens.w);
 gl_Position=vec4((v.x*r+v.y*s)*lens.x,(v.y*r-v.x*s)*lens.y+.19*z,1.00010*z-.55,z);
 normal=turn(rotation,mix(turn(joints[a],n),turn(joints[b],n),j.z));
 color=c;ray=-normalize(d);object=p;mist=smoothstep(450.,1750.,z);
}`;
const fs=`precision mediump float;
varying vec3 color,normal,ray,object;
varying float mist;
uniform vec3 spark,haze;
uniform vec2 finish;
void main(){
 vec3 N=normalize(normal),V=normalize(ray),L=normalize(vec3(-.52,.76,-.42));
 float k=max(0.,dot(N,L)),rim=pow(1.-clamp(dot(V,N),0.,1.),3.);
 float glint=pow(max(0.,dot(N,normalize(V+L))),finish.x);
 float f=sin(object.x*431.+sin(object.y*96.))*sin(object.z*357.+object.y*174.);
 float fire=1.-smoothstep(.01,.095,distance(color,spark));
 vec3 albedo=color*(.55+.59*k+.11*N.y+finish.y*f);
 vec3 lit=albedo+glint*(.18+.007*finish.x)+rim*(spark*.24+.08)+fire*spark*.59;
 gl_FragColor=vec4(mix(lit,haze,.45*mist),1.);
}`;
let device=null,shader=null,previous,cache=new Map(),loc={};
function reset(){device=shader=previous=null;cache.clear()}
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
 for(const k of ['joints[0]','rotation','offset','view','lens','spark','haze','finish'])loc[k]=gl.getUniformLocation(pr,k);
 shader=pr
}
function prepare(gl,id,lod){
 bind(gl);
 if(previous!==id){
   for(const m of cache.values()){gl.deleteBuffer(m.v);gl.deleteBuffer(m.i)}
   cache.clear();previous=id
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
function draw(gl,main,cam,bounds,id,lod,a,rig,time,age,aim,point,emotion,terrain,quiet){
 const shape=prepare(gl,id,lod),yaw=rig.yaw,origin=[a.x,terrain(a.x,a.z)+a.y,a.z];
 rig.socket=animate(shape,id,a,yaw,time,age,aim,point,emotion,terrain,quiet);
 try{
   gl.useProgram(shader);gl.bindBuffer(gl.ARRAY_BUFFER,shape.v);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,shape.i);
   gl.enableVertexAttribArray(3);
   for(let i=0;i<4;i++)gl.vertexAttribPointer(i,3,gl.FLOAT,false,48,i*12);
   gl.uniform4fv(loc['joints[0]'],shape.pose);
   gl.uniform4fv(loc.rotation,quat(0,yaw,0));gl.uniform3fv(loc.offset,sub(origin,[cam.x,cam.y,cam.z]));
   gl.uniform4f(loc.view,cam.cs,cam.sn,cam.co,cam.si);gl.uniform4f(loc.lens,1/bounds.tx,.405/bounds.up,a.size,cam.roll);
   gl.uniform3fv(loc.spark,palette[id][4]);gl.uniform3f(loc.haze,.63,.74,.93);
   gl.uniform2f(loc.finish,[0,5,9,10].includes(id)?54:21,lod===2?.057:.018);
   gl.drawElements(gl.TRIANGLES,shape.count,gl.UNSIGNED_SHORT,0)
 }finally{gl.disableVertexAttribArray(3);gl.useProgram(main)}
 return shape
}
return {guardianPCM,sculpt,animate,draw,prepare,reset}
})();