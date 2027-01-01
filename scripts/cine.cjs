const {chromium}=require('playwright-core'),fs=require('fs'),cp=require('child_process');
(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
try{
const p=await b.newPage({viewport:{width:1152,height:648}});
p.on('pageerror',e=>console.log('ERR',e.message.slice(0,140)));
p.on('console',m=>{if(['error','log'].includes(m.type()))console.log('WEB',m.text().slice(0,250))});
await p.route('**/assets/gp.js*',r=>r.fulfill({contentType:'application/javascript',body:fs.readFileSync('assets/gp.js','utf8').replace('gl.uniform3f(u.eye,fxCamera.x',`
if(window.cam){
 const d=window.cam;sn=sin(d.a);cs=cos(d.a);si=sin(d.p);co=cos(d.p);roll=d.r||0;F=h*d.f;
 Object.assign(fxCamera,{sn,cs,si,co,F,roll,x:k.x-sn*d.b+cs*d.s,y:targetY+d.y,z:k.z-cs*d.b-sn*d.s});
 gl.uniform2f(u.horizon,cos(roll),sin(roll));
}
gl.uniform3f(u.eye,fxCamera.x`)}));
console.log("started");await p.goto('http://127.0.0.1:9011/pawtopia-grand-prix.html',{waitUntil:'domcontentloaded'});console.log('page');
await p.evaluate(async()=>{
 panel='off';$('play').hidden=false;$('menu').hidden=true;
 window.setupFilm=async id=>{
 begin(id,false,1);await Promise.race([gridAssets(id),new Promise(r=>setTimeout(r,9000))]);W.time=7;
 console.log(JSON.stringify([N,path[0].width,dist(path[0],path[1]),loopStage?.end,path.findIndex(o=>o.type==='loop'),path.filter(o=>o.type==='loop').length,path.findIndex(o=>o.lip),names]));
 };
 window.shoot=(t,w=960)=>{
 const h=w*9/16,pi=Math.PI;
 let k=W.k[0],a=pi,b=5,y=1.3,s=0,f=1.15,r=0,H=1.15,pitch;
 
 function place(o,q,l=0){
 let i=Math.floor(q),j=trackIndex(i),m=q-i,A=path[j],B=path[(j+1)%N],head=A.h+wrap(B.h-A.h)*m;
 Object.assign(o,offset({x:A.x+(B.x-A.x)*m,z:A.z+(B.z-A.z)*m,h:head},l),{q:i,h:head,lane:l,v:MAX,railT:stunt(A)?m:null,air:0,boost:0,slide:0,turn:0});
 }

 W.k[1].c=1;W.time=10+t;W.volley=null;
 const ease=x=>x*x*(3-2*x);
 W.k.forEach((o,i)=>{place(o,-1-i,(i%2?1:-1)*2);o.v=0});
 if(t<3||t>=27){
  const u=t<3?t/3:(t-27)/3;
  place(W.k[1],-1,2);
  b=t<3?8-2*ease(u):6.5+3*ease(u);s=-2;y=t<3?.56+.39*u:1.5;H=t<3?1.34:2.38;f=1.06;
  if(t>=27){place(k,12+u*17,-2);place(W.k[1],12+u*17,2)}
 }else if(t<5){
  let u=t%1;k=W.k[t<4?0:1];b=2.64-.47*ease(u);y=2.11;H=2.03;a=pi+(t<4?1:-1)*(.34-.29*u);f=1.45;
 }else if(t<6){a=1.42+.64*(t-5);b=3.4;y=.54;H=.74;k.v=MAX*(t-5)}
 else if(t<8){
  const u=(t-6)/2;
  W.k.forEach((o,i)=>place(o,-4-Math.floor(i/2)*1.22,i%2?2:-2));
  k=W.k[11];a=-.17+.34*u;b=13;y=10-6*u;H=5-2*u;s=-2;f=.85;pitch=-.26+.13*u;
 }else if(t<10){
  const u=(t-8)/2;
  W.k.forEach((o,i)=>{place(o,-4-Math.floor(i/2)*1.35+16*u*u,(i%2?2:-2));o.boost=1});
  a=pi+.45-.75*u;b=9-3*u;y=1.05;H=1.36;s=-2;f=1;
 }else if(t<14){
  let u=(t-10)/4;place(k,9+u*30,1.4*Math.sin(u*pi));k.h+=.33*Math.sin(u*pi);k.boost=.95;k.slide=.8;k.turn=1;
  a=-1.35+1.25*ease(u);b=6.5+2*u;y=.87+2*u;H=1.38;f=1.09;r=-.07*Math.sin(u*pi)
 }else if(t<21){
  k=W.k[1];const start=loopStage.end+14,age=t<18?(t-14)*.23:.92+(t-18)*.32;
  W.time=15+age;W.practice=true;place(k,start+age*9,4.8*ease(lim((age-1.13)/.53,0,1)));bossStep(k,start);
  W.volley={move:0,lane:0,serial:5,count:2,slot:1,weak:1,lap:0,start,time:15,flight:1.6,run:pursuitMetres(start),speed:60,q:start+14.4,bearing:0,elevation:0};
  let g=pursuitFrame();
  a=angle(k,g)-k.h;b=7;y=.92;f=.77;
  pitch=.52+.15*sin(age*3);
  if(t>=18){a=.38-.6*(t-18)/3;b=10;y=1.05;pitch=.33-.27*ease((t-18)/3);f=.94;k.boost=.7}
 }else if(t<24){
  let start=path.findIndex(o=>o.type==='loop'),u=(t-21)/3;
  place(k,start+path.filter(o=>o.type==='loop').length*(.04+.91*u));k.boost=.5;
  const p=poseRoad(k).pitch;a=0;b=10*cos(p)+4*sin(p);y=4*cos(p)-10*sin(p);pitch=p+.04;f=.91;r=.1*sin(u*2*pi)
 }else{
  let u=(t-24)/3;place(k,path.findIndex(o=>o.lip)+3+u*16);k.air=2;k.airY=45+15*sin(u*pi);k.vy=8*cos(u*pi);b=11+4*u;y=2+2*u;a=.63-.96*u;k.turn=.6*sin(u*2*pi);r=.1*k.turn;
 }
 window.cam={a:k.h+a,b,y,s,p:pitch??Math.atan2(H-y,b),f,r};
 if(!race3D(k,w,h))throw Error('render '+race3D.problem);
 const c=window.filmFrame||(window.filmFrame=document.createElement('canvas'));c.width=w;c.height=h;
 const ctx=c.getContext('2d');ctx.drawImage($('gp-depth'),0,0,w,h);
 return c.toDataURL('image/jpeg',.95).split(',')[1]
 }
});
let prev;const times=[2,3.6,4.5,6.5,8.7,11,13.8,15,17,18.6,19.8,21.25,22.5,25,28];
for(let i=0;i<times.length;i++){let id=times[i]>=14&&times[i]<24?4:0;if(id!==prev){await p.evaluate(id=>setupFilm(id),id);prev=id}
 const frame=await p.evaluate(t=>shoot(t,640),times[i]);
 console.log('FRAME',i,frame.length);fs.writeFileSync('/tmp/img'+i+'.jpg',Buffer.from(frame,'base64'));
}
console.log('SHEET_'+cp.execFileSync(process.env.FF,['-loglevel','error','-i','/tmp/img%d.jpg','-vf','scale=288:162,tile=3x5','-frames:v','1','-f','mjpeg','-']).toString('base64'));
}finally{await b.close()}
})()