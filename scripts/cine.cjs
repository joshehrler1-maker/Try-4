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
 function gradeFilm(ctx,w,t){
 const c=ctx,h=450;c.save();c.scale(w/800,w/800);
 const sat=a=>Math.min(1,Math.max(0,a)),fract=x=>x-Math.floor(x),rand=i=>fract(Math.sin(i*720.75)*12073),tau=2*Math.PI;
 function fade(col,a){c.globalAlpha=sat(a);c.fillStyle=col;c.fillRect(0,0,800,h);c.globalAlpha=1}
 function glow(x,y,r,col,k=1){
  let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');c.globalAlpha=sat(k);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.globalAlpha=1
 }
 const v=c.createRadialGradient(400,210,120,400,210,460);v.addColorStop(0,'#00000000');v.addColorStop(1,'#01041b99');fade(v,1);
 c.globalCompositeOperation='lighter';
 function line(x,y,X,Y,color,l){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=l;c.stroke()}
 function sparks(x,y,a,count,size,fire){
 for(let i=0;i<count;i++){
 const u=fire?a:fract(rand(i+42)+a*2),angle=rand(i+19)*tau,d=(.35+.65*rand(i+9))*size;
 if(u<0||u>1)continue;
 const dx=fire?Math.cos(angle)*d:-d,dy=fire?Math.sin(angle)*d:-rand(i+2)*d*.5;
 const px=x+dx*u,py=y+dy*u+u*u*size*.35;
 c.globalAlpha=1-u;line(px,py,px-dx*.038,py-dy*.038-u*size*.026,['#ff812d','#ffde6b',fire?'#5ae1ff':'#fb3b0a'][i%3],1.6)
 }c.globalAlpha=1
 }
 if(t<3){
 c.globalCompositeOperation='source-over';fade('#01051a',.95-.78*sat((t-.72)/2.26));c.globalCompositeOperation='lighter';
 for(let i=0;i<2;i++){
 let k=sat((t-.65-i*.46)*12),cx=400+(i?1:-1)*954/window.cam.b;
 for(let j of [-1,1]){
 const x=cx+j*395/window.cam.b,Y=225+155/window.cam.b;
 glow(x,Y,54,i?'#86dfff':'#ffab5e',k*.76);glow(x,Y,17,'#fff',k);c.globalAlpha=k*.52;line(x-65,Y,x+65,Y,'#ffeecc',1);c.globalAlpha=1
 }}}
 if(t>=6&&t<10)for(let i=0;i<7;i++)sparks(80+rand(i+7)*620,37+rand(i+90)*102,(t-6-i*.44)*.84,54,94,true);
 if(t>=5&&t<6)sparks(364,344,t,65,200,false);
 if(t>=10&&t<14){
 sparks(353,309,t,70,270,false);
 c.save();c.translate(680,314);c.transform(1,0,-.18,1,0,0);c.textAlign='right';c.shadowColor='#041427';c.shadowBlur=10;c.fillStyle='#fff';c.font='900 56px sans-serif';c.fillText(String(Math.round(264+76*sat((t-10)/2))),0,0);c.font='bold 15px sans-serif';c.fillStyle='#ffce61';c.fillText('M P H',-5,21);c.restore()
 }
 if(t>=8&&t<14||t>=20&&t<24){
 for(let i=0;i<78;i++){
 let u=fract(t*2+rand(i+310)),a=rand(i+17)*tau,x=Math.cos(a)*400,y=Math.sin(a)*225;
 c.globalAlpha=Math.sin(u*Math.PI)*.26;line(400+x*(.73+.54*u),225+y*(.73+.54*u),400+x*(.81+.57*u),225+y*(.81+.57*u),t<21?'#ffd288':'#5efaff',1+rand(i))
 }c.globalAlpha=1
 }
 if(t>=21&&t<24)for(let side of [-1,1]){
 let X=400+side*48,Y=273;glow(X,Y,56,'#08beff',.64);
 for(let j=0;j<16;j++){let x=400+side*(48+j*12),y=276+j*6+rand(Math.floor(t*16)+j)*24;line(X,Y,x,y,'#22bbff',5);line(X,Y,x,y,'white',1.4);X=x;Y=y}
 }
 if(t>=24&&t<27){glow(600-105*(t-24),116,296,'#ff6d17',.62);glow(600-105*(t-24),116,68,'#ffde89',.84)}
 for(const q of [3,6,8,14,19.61,21,24,27])fade('#ffd3a2',.45*sat(1-Math.abs(t-q)*6));
 c.globalCompositeOperation='source-over';
 if(t>=27){
 c.save();const z=1+.73*(1-sat((t-27)*4))**3;c.translate(400,97);c.scale(z,z);c.transform(1,-.04,-.15,1,0,0);c.textAlign='center';c.lineJoin='round';
 function word(label,Y,size,colors){
 c.font='1000 '+size+'px DejaVu Sans';const g=c.createLinearGradient(0,Y-size*.76,0,Y);colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));c.fillStyle=g;
 for(let j=8;j>=0;j-=2){c.strokeStyle=j?'#061436':'#123676';c.lineWidth=10;c.strokeText(label,0,Y+j)}
 c.strokeStyle='#c7faff';c.lineWidth=2;c.strokeText(label,0,Y);c.fillText(label,0,Y)
 }
 word('PAWTOPIA',0,62,['#fff','#aeedff','#619bfd','#fff']);word('GRAND PRIX',57,66,['#fffbd2','#ffe757','#ff8422','#fff28e']);word('SUPER PAW HEROES',-54,16,['white','#9bfaff']);c.restore();
 c.globalCompositeOperation='lighter';glow(66+(t-27)*350,78,75,'#c8ffff',.8);c.globalCompositeOperation='source-over'
 }
 fade('#01051a',Math.max(1-t*4,(t-29.45)/.55));c.restore()
}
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
  b=t<3?8-2*ease(u):6.5+3*ease(u);s=-2;y=t<3?.56+.39*u:1.5;H=t<3?1.34:3.21;f=1.06;
  if(t>=27){place(k,6+u*15,-2);place(W.k[1],6+u*15,2)}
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
  let u=(t-10)/4;place(k,5+u*19,1.4*Math.sin(u*pi));k.h+=.33*Math.sin(u*pi);k.boost=.95;k.slide=.8;k.turn=1;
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
 gradeFilm(ctx,w,t);return c.toDataURL('image/jpeg',.95).split(',')[1]
 }
});
const part=+process.env.PART,offset=part*3,fps=24;
await p.evaluate(id=>setupFilm(id),[0,0,0,0,0,4,4,4,0,0][part]);
const enc=cp.spawn(process.env.FF,['-v','error','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-','-c:v','libx264','-threads','2','-pix_fmt','yuv420p','-crf','17','-preset','fast','-movflags','+faststart','clip'+part+'.mp4'],{stdio:['pipe','inherit','inherit']});
const done=new Promise((res,rej)=>enc.on('exit',n=>n?rej(Error('ffmpeg '+n)):res()));
for(let i=0;i<3*fps;i++){
 if(part===4&&i===48)await p.evaluate(()=>setupFilm(4));
 const frame=await p.evaluate(t=>shoot(t,1152),offset+i/fps);
 if(!enc.stdin.write(Buffer.from(frame,'base64')))await new Promise(r=>enc.stdin.once('drain',r));
 if(i%12===0)console.log('FRAME',part,i,frame.length)
}
enc.stdin.end();await done;
}finally{await b.close()}
})()