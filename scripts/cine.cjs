const {chromium}=require('playwright-core'),fs=require('fs'),cp=require('child_process');
(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']});
try{
const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message.slice(0,140)));
p.on('console',m=>{if(['error','log'].includes(m.type()))console.log('WEB',m.text().slice(0,250))});
await p.route('**/assets/gp.js*',r=>r.fulfill({contentType:'application/javascript',body:fs.readFileSync('assets/gp.js','utf8').replace('const ratio=photo?renderDpr:', 'const ratio=window.cam?1:photo?renderDpr:').replace('const act=expression(a,W,!sw);',`const act=expression(a,W,!sw);
 if(window.cam){
 const t=window.cam.T,u=(t-3)%1.5,duel=t>=3&&t<6;
 if(duel||t>=15&&t<24||t>=39){
 act.blink=Math.max(0,1-Math.abs((duel?u:(t+a.d*.34)%2)-.46)*13);
 act.glance=(a.d%2?-1:1)*.61*Math.sin(Math.PI*(duel?u/1.5:t*.65));
 act.joy=duel?lim((u-.52)*2.4,0,1):.8;act.focus=1-act.joy*.65;
 act.mouth=act.joy*.43;act.nod=.05*Math.sin(t*7);
 }}`).replace('gl.uniform3f(u.eye,fxCamera.x',`
if(window.cam){
 const d=window.cam;sn=sin(d.a);cs=cos(d.a);si=sin(d.p);co=cos(d.p);roll=d.r||0;F=h*d.f;
 Object.assign(fxCamera,{sn,cs,si,co,F,roll,x:k.x-sn*d.b+cs*d.s,y:targetY+d.y,z:k.z-cs*d.b-sn*d.s});
 gl.uniform2f(u.horizon,cos(roll),sin(roll));
}
gl.uniform3f(u.eye,fxCamera.x`)}));
console.log("started");await p.goto('http://127.0.0.1:9011/pawtopia-grand-prix.html',{waitUntil:'domcontentloaded'});console.log('page');
await p.evaluate(async()=>{
 titleFilm.stop();panel='off';$('play').hidden=false;$('menu').hidden=true;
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
const T=window.cam.T;
 if(T>=9&&T<24||T>=32&&T<40){
   c.save();c.globalCompositeOperation='source-over';
   for(let i=1;i<=3;i++){const d=i*.87;
    c.globalAlpha=.082;
    c.drawImage($('gp-depth'),-d*1.8,-d,800+3.6*d,450+d*2)
   }
   c.restore()
 }
 function smoke(x,y,a,scale){
  c.globalCompositeOperation='source-over';
  for(let i=0;i<28;i++){
   let u=fract(a*.93+rand(i)),dx=-u*(82+rand(i+3)*102)*scale,dy=-scale*u*(30+rand(i+13)*65);
   glow(x+dx+sin(i*48)*u*25,y+dy,(6+u*46)*scale,'#dae4ed',.33*(1-u))
  }
  c.globalCompositeOperation='lighter'
 }
 if(T<3){
   for(let j of [-1,1]){
    let power=sat((T-(j<0?1.1:.66))*7),x=400+j*954/window.cam.b,Y=225+155/window.cam.b;
    for(let m of [-1,1]){
     let X=x+m*395/window.cam.b;
     c.save();c.translate(X,Y+42);c.scale(1,3.6);
     glow(0,12,18,m*j>0?'#ffb257':'#87cfff',power*.45);c.restore();
     let grad=c.createLinearGradient(X,Y,X,403);grad.addColorStop(0,'#d9eeff75');grad.addColorStop(1,'#96dbff00');
     c.globalAlpha=power*.44;c.fillStyle=grad;c.beginPath();c.moveTo(X,Y);c.lineTo(X-72,398);c.lineTo(X+74,398);c.fill();c.globalAlpha=1
    }
   }
 }
 if(T>=6&&T<7.5){
  let u=(T-6)/1.5;
  for(let side of [-1,1]){
   let x=410+side*197-19*u,y=231-14*u;
   glow(x,y,78,'#ff3c06',.55*sin(u*Math.PI));
   c.save();c.translate(x,y);c.rotate(T*66);c.globalAlpha=.52*sin(u*Math.PI);c.strokeStyle='#fe7421';c.lineWidth=4;c.beginPath();c.arc(0,0,38,0,tau);c.stroke();c.restore()
  }smoke(201,284,T,1.3)
 }
 if(T>=11&&T<14.55)smoke(340,309,T,1);
 if(T>=7.5&&T<9){
  const u=(T-7.5)/1.5;
  c.save();c.globalCompositeOperation='source-over';
  for(let j of [-1,1])for(let i=0;i<40;i++){
    const x=400+j*(227+rand(i)*160+u*120),y=62+rand(i+23)*46+u*16+6*sin(i*2+T*12);
    c.save();c.translate(x,y);c.scale(.63+rand(i+6)*.51,.7+rand(i+6)*.51);
    const shade=['#243571','#20153b','#714237','#281f40','#695045'][i%5];
    line(-5,3,-11,-6+sin(T*11+i)*6,shade,3);line(5,3,10,-6+cos(T*16+i)*6,shade,3);
    c.fillStyle=shade;c.fillRect(-5,0,10,10);c.beginPath();c.arc(0,-4,6,0,tau);c.fill();c.beginPath();c.moveTo(-6,-4);c.lineTo(-6,-13);c.lineTo(0,-6);c.lineTo(6,-13);c.lineTo(6,-4);c.fill();line(-5,1,5,1,['#ffcb52','#72dbff','#ff7947'][i%3],1.7);c.restore()
  }c.restore()
 }
 if(T>=24&&T<33){
  const u=(T-26.26)/2.42;
  if(u>=0&&u<1){
   c.save();c.globalCompositeOperation='source-over';
   for(let i=0;i<62;i++){
    let d=rand(i+5),x=390+u*(rand(i+16)-.5)*920,y=212-u*(145+380*d)+u*u*598;
    c.save();c.translate(x,y);c.rotate(i+u*14);c.fillStyle=['#251527','#803524','#d95812'][i%3];let z=1+rand(i)*u*12;c.fillRect(-z,-z,z*2,z*1.22);line(-z,-z,z,-z,'#ff9b43',1.2);c.restore()
   }c.restore()
  }
  if(T>=30.9&&T<32.05){sparks(256,276,T,128,440,false);glow(110,169,320,'#fe5e11',sin((T-30.9)/1.15*Math.PI))}
 }
 if(T>=15&&T<24){
  const tint=['#ffa930','#7eefff','#ffb5f4'][Math.floor((T-15)/3)];
  glow(760-174*(T%3),26,212,tint,.25);glow(720-170*(T%3),30,24,tint,.53)
 }
 if(t<3){
 c.globalCompositeOperation='source-over';fade('#01051a',.95-.78*sat((t-.72)/2.26));c.globalCompositeOperation='lighter';
 for(let i=0;i<2;i++){
 let k=sat((t-.65-i*.46)*12),cx=400+(i?1:-1)*954/window.cam.b;
 for(let j of [-1,1]){
 const x=cx+j*395/window.cam.b,Y=225+155/window.cam.b;
 glow(x,Y,54,i?'#86dfff':'#ffab5e',k*.76);glow(x,Y,17,'#fff',k);c.globalAlpha=k*.52;line(x-65,Y,x+65,Y,'#ffeecc',1);c.globalAlpha=1
 }}}
 if(T>=39&&T<42)for(let i=0;i<6;i++)sparks(80+rand(i+29)*640,34+rand(i+3)*62,(T-39-i*.34),68,89,true);
 if(t>=6&&t<10)for(let i=0;i<7;i++)sparks(80+rand(i+7)*620,37+rand(i+90)*102,(t-6-i*.44)*.84,54,94,true);
 if(t>=5&&t<6)sparks(364,344,t,65,200,false);
 if(T>=11&&T<15){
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
 let X=400+side*(T<34.75?130:48),Y=T<34.75?411:290;glow(X,Y,56,'#08beff',.64);
 for(let j=0;j<16;j++){let x=400+side*((T<34.75?130:48)+j*12),y=T<34.75?411-j*8:291+j*6+rand(Math.floor(t*16)+j)*24;line(X,Y,x,y,'#22bbff',5);line(X,Y,x,y,'white',1.4);X=x;Y=y}
 }
 if(t>=24&&t<27){glow(600-105*(t-24),116,296,'#ff6d17',.62);glow(600-105*(t-24),116,68,'#ffde89',.84)}
 for(const q of [3,6,8,14,19.61,21,24,27])fade('#ffd3a2',.45*sat(1-Math.abs(t-q)*6));
 c.globalCompositeOperation='source-over';
 if(T>=41.65){
 const z=1+.19*(1-sat((T-42.1)*4))**3;
 c.save();c.translate(400,89);c.scale(z,z);c.transform(1,-.035,-.15,1,0,0);c.textAlign='center';c.lineJoin='round';
 function word(label,Y,size,colors,offset){
 c.font='900 '+size+'px DejaVu Sans';
 const w=c.measureText(label).width,g=c.createLinearGradient(0,Y-size*.76,0,Y);
 colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a));c.fillStyle=g;
 for(let i=0;i<label.length;i++){
 const u=sat((T-41.65-offset-i*.026)*3.2),d=1-u;
 if(!u)continue;
 c.save();const x=c.measureText(label.slice(0,i)).width+c.measureText(label[i]).width*.5-w*.5;
 c.globalAlpha=u;c.translate(x*(1+d*d),d*d*(i%2?160:-245));c.rotate(d*d*(i%2?.65:-.8));
 for(let j=9;j>=0;j-=1){c.strokeStyle=j>6?'#061433':j>2?'#20529d':'#0b2658';c.lineWidth=size*.16;c.strokeText(label[i],0,Y+j)}
 c.strokeStyle='#dbfbff';c.lineWidth=1.6;c.strokeText(label[i],0,Y);c.fillText(label[i],0,Y);c.restore()
 }}
 word('PAWTOPIA',0,58,['#fff','#aeedff','#5598f6','#fff'],0);
 word('GRAND PRIX',55,64,['#fffbd2','#ffe757','#ff8422','#fff28e'],.11);
 word('SUPER PAW HEROES',-51,15,['white','#9bfaff'],.2);c.restore();
 c.globalCompositeOperation='lighter';
 if(T<42.6){
  for(let side of [-1,1]){
   let x=400,y=96;
   for(let j=1;j<=24;j++){
    let X=400+side*j*15,Y=92+rand(j+side*20+Math.floor(T*20))*42;
    line(x,y,X,Y,'#1875fa',6);line(x,y,X,Y,'white',1.4);x=X;y=Y
   }
  }
  sparks(400,88,(T-41.9)*1.3,152,395,true)
 }
 glow(66+(T-42)*329,78,75,'#c8ffff',.82);c.globalCompositeOperation='source-over'
 }
 fade('#01051a',Math.max(1-T*3,(T-44.42)/.58));c.restore()
}
 window.shoot=(t,w=640)=>{
 const h=w*9/16,pi=Math.PI;
 let k=W.k[0],a=pi,b=5,y=1.3,s=0,f=1.15,r=0,H=1.15,pitch;
 
 function place(o,q,l=0){
 let i=Math.floor(q),j=trackIndex(i),m=q-i,A=path[j],B=path[(j+1)%N],head=A.h+wrap(B.h-A.h)*m;
 Object.assign(o,offset({x:A.x+(B.x-A.x)*m,z:A.z+(B.z-A.z)*m,h:head},l),{q:i,h:head,lane:l,v:MAX,railT:stunt(A)?m:null,air:0,boost:0,slide:0,turn:0});
 }

 const T=t,part=Math.floor(T/3),v=(T%3)/3;
 t=T<3?T:T<6?3+(T-3)/1.5:T<7.5?5+(T-6)/1.5:T<9?6+(T-7.5)/.75:T<15?T-1:T<24?12:T<33?14+(T-24)*7/9:T<39?T-12:27+(T-39)*.5;
 window.clock=T;
 W.k.forEach((o,i)=>{o.d=i%8;o.c=i%8});W.time=10+T;W.volley=null;
 const ease=x=>x*x*(3-2*x);
 W.k.forEach((o,i)=>{place(o,-1-i,(i%2?1:-1)*2);o.v=0});
 if(T>=39){
  let u=(T-39)/6,z=ease(u);W.k.length=8;
  W.k.forEach((o,i)=>{let row=Math.floor(i/2);place(o,3+16*u-row*(.89+.11*z), (i%2?1:-1)*(1.77+row*1.87));o.boost=1;o.turn=.11*sin(u*pi*3+i)});
  s=-1.77;y=6.9-4.3*z;b=17-9.9*z;H=T<42?1.35+1.1*ease(2*u):2.45+.82*ease(2*u-1);f=1.08;a=pi;
 }else if(T>=15&&T<24){
  const d=2*(part-4),side=part===6?-1:1;
  k=W.k[d];const Q=3+v*10;
  place(k,Q,side*-2);place(W.k[d+1],Q-.62+1.24*ease(v),side*2);
  k.boost=1;W.k[d+1].boost=1;
  f=1.19;b=7.7+1.3*sin(v*pi);a=pi+side*(.36-.7*v);s=side*-2;y=part===6?3.26-2.48*v:.88+1.12*v;H=1.54;r=side*.055*sin(v*pi*2);
 }else if(t<3){
  const u=t<3?t/3:(t-27)/3;
  place(W.k[1],-1,2);
  b=t<3?8-2*ease(u):6.5+3*ease(u);s=-2;y=t<3?.56+.39*u:1.5;H=t<3?1.34:3.21;f=1.06;
  if(t>=27){place(k,6+u*15,-2);place(W.k[1],6+u*15,2)}
 }else if(t<5){
  let u=t%1;k=W.k[t<4?0:1];b=2.64-.47*ease(u);y=2.11;H=2.03;a=pi+(t<4?1:-1)*(.34-.29*u);f=1.45;
 }else if(t<6){a=1.64+.22*(t-5);b=3.4;y=.54;H=.76;k.v=MAX*(t-5)}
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
  const p=poseRoad(k).pitch;a=0;const chase=ease(lim((u-.58)/.32,0,1)),D=-1.33+chase*11.33,L=1.86+2.14*chase;
  b=D*cos(p)+L*sin(p);y=L*cos(p)-D*sin(p);pitch=p+.055;f=.85;r=.1*sin(u*2*pi)
 }else{
  let u=(t-24)/3;place(k,path.findIndex(o=>o.lip)+3+u*16);k.air=2;k.airY=45+15*sin(u*pi);k.vy=8*cos(u*pi);b=12+3*u;y=9-8.8*ease(u);a=.67-1.12*u;k.turn=.6*sin(u*2*pi);r=.1*k.turn;
 }
 window.cam={T,t,a:k.h+a,b,y,s,p:pitch??Math.atan2(H-y,b),f,r};
 if(!race3D(k,w,h))throw Error('render '+race3D.problem);
 const c=window.filmFrame||(window.filmFrame=document.createElement('canvas'));c.width=w;c.height=h;
 const ctx=c.getContext('2d');ctx.drawImage($('gp-depth'),0,0,w,h);
 gradeFilm(ctx,w,window.cam.t);return c.toDataURL('image/jpeg',.97).split(',')[1]
 }
});
const part=+process.env.PART,offset=part*3,fps=60;
await p.evaluate(id=>setupFilm(id),[0,0,0,0,0,1,5,8,4,4,4,4,0,0,0][part]);
const enc=cp.spawn(process.env.FF,['-v','error','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-','-c:v','libx264','-threads','2','-pix_fmt','yuv420p','-crf','16','-preset','fast','-movflags','+faststart','clip'+part+'.mp4'],{stdio:['pipe','inherit','inherit']});
const done=new Promise((res,rej)=>enc.on('exit',n=>n?rej(Error('ffmpeg '+n)):res()));
for(let i=0;i<3*fps;i++){
 
 const frame=await p.evaluate(t=>shoot(t,1920),(part*180+i)/fps);
 if(!enc.stdin.write(Buffer.from(frame,'base64')))await new Promise(r=>enc.stdin.once('drain',r));
 if(i%12===0)console.log('FRAME',part,i,frame.length)
}
enc.stdin.end();await done;
}finally{await b.close()}
})()