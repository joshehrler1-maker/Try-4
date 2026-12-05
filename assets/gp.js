'use strict';
const names=['Whisker','Luna','Onyx','Clover','Nimbus','Mochi','Saffron','Domino'],cars=['Comet','Moon Skiff','Volt','Honeybee','Glacier','Ribbon','Copper GT','Midnight'],courses=['Clocktower Run','Petal Switchback','Tideport Loop','Amethyst Hollow','Foundry Rush','Sphinx Dunes','Frostbell Pass','Sporewood Trail','Beacon Headland','Neon Crossing','Cloud Citadel','Orbit Gardens'],items=['Turbo','Shield','Pulse','Seeker','Slick','Triple','Nova','Magnet','Rocket','Frost'],colors=['#58bea1','#f192b2','#39bcc3','#a883ed','#f58244','#edbe63','#abddff','#97c95c','#75a4c6','#ee62cf','#ffbd84','#8186ff'];
const TAU=Math.PI*2,cos=Math.cos,sin=Math.sin,lim=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),angle=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),wrap=a=>Math.atan2(sin(a),cos(a)),N=120;
let path=[],boxes=[],W,grid=[],me=0,settings,points=[],round=0;
function circuit(id,bowl){
 const specs=[[240,190,2,.14,3],[195,255,4,.19,2],[290,165,3,.22,4],[215,220,5,.14,2],[270,200,3,.29,5],[285,185,2,.25,4],[190,280,4,.20,3],[220,220,3,.32,6],[310,170,2,.23,5],[235,245,4,.18,6],[260,230,5,.16,3],[245,270,3,.28,5]][id];
 const [rx,rz,n,amp,m]=specs;
 path=Array.from({length:N},(_,i)=>{let t=i*TAU/N,r=1+amp*cos(n*t+id)+.075*sin(m*t+.5*id);return {x:cos(t)*(bowl?72:rx*r),z:sin(t)*(bowl?72:rz*r)}});
 path.forEach((p,i)=>p.h=angle(path[(i+N-1)%N],path[(i+1)%N]));
 boxes=bowl?Array.from({length:17},(_,i)=>({x:cos(i*TAU/8)*(i===16?0:i<8?48:23),z:sin(i*TAU/8)*(i===16?0:i<8?48:23)})):path.flatMap((p,i)=>i%15===9?[-7,0,7].map(d=>offset(p,d)):[]);
}
const islands=Array.from({length:4},(_,i)=>({x:32*cos(i*Math.PI/2+.38),z:32*sin(i*Math.PI/2+.38)}));
function feature(i){let n=(i+W.id*3)%30;return n===16?'pad':n===24?'gate':''}
function featurePos(i){return offset(path[i],feature(i)==='pad'?((i+W.id)%3-1)*6:7*sin(W.time*(.7+.04*W.id)+i))}
function offset(p,d){return {x:p.x+cos(p.h)*d,z:p.z-sin(p.h)*d}}
function begin(id,bowl,difficulty){
 circuit(id,bowl);W={id,bowl,difficulty,time:-3,shots:[],cool:boxes.map(()=>0),done:false,finish:null,round,k:Array.from({length:12},(_,i)=>{
 let q=bowl?i*10:-Math.floor(i/3),p=path[(N+q)%N],pos=bowl?{x:p.x*.72,z:p.z*.72}:offset(p,(i%3-1)*5);
 return {...pos,h:bowl?angle(pos,{x:0,z:0}):p.h,v:0,slide:0,turn:0,q,score:0,boost:0,shield:0,stun:0,immune:0,charge:0,item:bowl?3:-1,mag:0,slot:i,d:grid[i]?.d??i%8,c:grid[i]?.c??(i*3)%8,bot:!grid[i],end:null,stall:0}})};
}
function target(k){let best=null,s=Infinity;for(let a of W.k)if(a!==k&&a.end==null){let n=dist(k,a)*(W.bowl||Math.abs(wrap(angle(k,a)-k.h))<1.5?1:4);if(n<s){best=a;s=n}}return best}
function hit(k,owner){if(k.immune>0||k.end!=null)return;if(k.shield>0){k.shield=0;k.immune=.7;return}k.stun=.61;k.v*=.46;k.immune=2;W.k[owner].score++}
function fire(k){
 let i=k.item;if(i<0)return;k.item=-1;
 if(i===0||i===8){k.boost=i===0?1.5:2.6;return}
 if(i===1){k.shield=7;return}if(i===7){k.mag=8;return}
 if(i===6||i===9){for(let a of W.k)if(a!==k&&dist(a,k)<(i===6?18:30)){hit(a,k.slot);if(i===9&&a.stun>0)a.stun=.97}return}
 for(let dh of i===5?[-.17,0,.17]:[0])W.shots.push({x:k.x,z:k.z,h:k.h+dh,i,owner:k.slot,life:i===4?12:2.2});
}
function order(){return [...W.k].sort((a,b)=>W.bowl?b.score-a.score:(a.end??1e6)-(b.end??1e6)||b.q-a.q||dist(a,path[(a.q+1+N)%N])-dist(b,path[(b.q+1+N)%N]))}
function step(dt,inputs){
 if(W.done)return;W.time+=dt;if(W.time<0)return;
 for(let k of W.k){
 if(k.end!=null)continue;
 let q=(k.q+N)%N,p=path[q],next=path[(q+1)%N],a=inputs[k.slot]||{},top=37+k.c*.65;
 if(k.bot){let goal=W.bowl?(k.item>=0?target(k):boxes.reduce((a,b,i)=>W.cool[i]<=W.time&&dist(k,b)<dist(k,a)?b:a,{x:999,z:999})):offset(path[(q+2)%N],(k.slot%3-1)*2);
 let err=wrap(angle(k,goal||next)-k.h);a={s:lim(err*2.8,-1,1),u:!W.bowl||dist(k,target(k)||k)<42};top*=[.69,.85,1][W.difficulty]*(1-.17*Math.min(1,Math.abs(err)))}
 for(let key of ['boost','shield','stun','immune','mag'])k[key]=Math.max(0,k[key]-dt);
 if(a.u)fire(k);
 let drift=a.d&&k.v>16&&Math.abs(a.s)>.1;
 if(drift)k.charge=Math.min(2,k.charge+dt);else{if(k.charge>.55)k.boost=Math.max(k.boost,k.charge*.6);k.charge=0}
 let off=!W.bowl&&Math.abs((k.x-p.x)*cos(p.h)-(k.z-p.z)*sin(p.h))>12;
 let cap=k.stun?6:a.b?-10:k.boost?56:off?16:top;
 k.v+=lim(cap-k.v,-38*dt,(k.boost?44:19-k.c*.8)*dt);
 k.turn+=((a.s||0)-k.turn)*(1-Math.exp(-dt*10));
 k.h+=k.turn*(2.02-.045*k.c)*(drift?1.32:1)*lim(k.v/9,-1,1)*dt;
 k.slide+=((drift?-.42:-.06)*k.turn-k.slide)*(1-Math.exp(-dt*(drift?4:8)));
 k.x+=sin(k.h+k.slide)*k.v*dt;k.z+=cos(k.h+k.slide)*k.v*dt;
 if(W.bowl){for(let a of islands){let d=dist(k,a);if(d<6&&d>.001){k.x=a.x+(k.x-a.x)*6.1/d;k.z=a.z+(k.z-a.z)*6.1/d;k.h+=.13;k.v*=.91}}let r=Math.hypot(k.x,k.z);if(r>70){k.x*=69/r;k.z*=69/r;k.h=angle(k,{x:0,z:0})+.4;k.v*=.65}}
 else{let dx=next.x-p.x,dz=next.z-p.z;k.stall+=dt;
 if((k.x-next.x)*dx+(k.z-next.z)*dz>=0&&dist(k,next)<24){k.q++;k.stall=0}
 else if(dist(k,p)>50||k.stall>7){Object.assign(k,{x:p.x,z:p.z,h:angle(p,next),v:4,stall:0})}
 if(k.q>=3*N){k.end=W.time;W.finish??=W.time}}
 if(!W.bowl)for(let i of [q,(q+1)%N]){let kind=feature(i);if(kind&&dist(k,featurePos(i))<3){if(kind==='pad')k.boost=Math.max(k.boost,.85);else if(!k.immune&&!k.shield){k.v*=.57;k.immune=1;k.stun=.28}}}
 if(k.item<0)boxes.forEach((b,i)=>{if(k.item<0&&W.cool[i]<=W.time&&dist(b,k)<(k.mag?12:4)){k.item=W.bowl?[2,3,3,4,5,6,9][Math.floor(Math.random()*7)]:Math.floor(Math.random()*10);W.cool[i]=W.time+1.6}});
 }
 for(let k of W.k)for(let j=k.slot+1;j<12;j++){let b=W.k[j],d=dist(k,b);if(d>0&&d<2.8){let v=(2.8-d)*.5/d,x=(k.x-b.x)*v,z=(k.z-b.z)*v;k.x+=x;k.z+=z;b.x-=x;b.z-=z}}
 for(let s of W.shots){s.life-=dt;if(s.i===3){let a=W.k.filter(k=>k.slot!==s.owner&&k.end==null).sort((a,b)=>dist(a,s)-dist(b,s))[0];if(a)s.h+=lim(wrap(angle(s,a)-s.h),-3*dt,3*dt)}if(s.i!==4){s.x+=sin(s.h)*68*dt;s.z+=cos(s.h)*68*dt}if(W.bowl&&islands.some(a=>dist(a,s)<5))s.life=0;for(let k of W.k)if(s.life>0&&k.slot!==s.owner&&dist(k,s)<3.2){hit(k,s.owner);s.life=0}}
 W.shots=W.shots.filter(s=>s.life>0);
 W.done=W.bowl?W.time>=90:W.k.every(k=>k.bot||k.end!=null)&&W.finish!=null||W.time>360||W.finish!=null&&W.time-W.finish>60;
}
const $=id=>document.getElementById(id),cv=$('view'),ctx=cv.getContext('2d'),bg=new Image(),sheet=new Image(),sprites=document.createElement('canvas');let ready=false;
bg.src='assets/gp-world.jpg';sheet.onload=()=>{sprites.width=768;sprites.height=384;let c=sprites.getContext('2d');c.drawImage(sheet,0,0,768,384);let im=c.getImageData(0,0,768,384),d=im.data;for(let i=0;i<d.length;i+=4){let excess=d[i+1]-Math.max(d[i],d[i+2]);if(excess>15){d[i+3]=lim(255-(excess-15)*5,0,255);d[i+1]-=excess}}c.putImageData(im,0,0);ready=true;garage()};sheet.src='assets/gp-karts.jpg';
const props=document.createElement('canvas'),landmark=new Image();landmark.onload=()=>{props.width=props.height=512;let c=props.getContext('2d');c.drawImage(landmark,0,0,512,512);let im=c.getImageData(0,0,512,512),d=im.data;for(let i=0;i<d.length;i+=4){if(d[i]>148&&d[i+2]>133&&d[i+1]<85)d[i+3]=0}c.putImageData(im,0,0)};landmark.src='assets/gp-props.jpg';
function sprite(c,d,ch,x,y,w){if(!ready)return;let sx=d%4*192,sy=Math.floor(d/4)*192;let ht=w*.93;let cut=98,part=ht*cut/192;c.drawImage(sprites,sx,sy,192,cut,x-w/2,y-ht,w,part);c.drawImage(sprites,ch%4*192,Math.floor(ch/4)*192+cut,192,192-cut,x-w/2,y-ht+part-.2,w,ht-part+.2)}
function draw(){
 let w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 let k=W.k[me],id=W.bowl?8:W.id,theme=colors[id],F=Math.min(w*.86,h*.91),H=h*.42,head=k.h+k.slide*.52,cs=cos(head),sn=sin(head),back=9,high=(h*.77-H)*back/F;
 ctx.fillStyle='#7186ab';ctx.fillRect(0,0,w,h);if(bg.naturalWidth){let bw=bg.naturalWidth/3,bh=bg.naturalHeight/4;ctx.drawImage(bg,bw*(id%3)+5,bh*Math.floor(id/3)+5,bw-10,bh-10,-w*(.12+.10*sn),0,w*1.24,H+5)}
 ctx.fillStyle=W.bowl?'#505778':theme;ctx.fillRect(0,H,w,h);
 function local(p){let x=p.x-k.x,z=p.z-k.z;return {x:x*cs-z*sn,z:x*sn+z*cs+back}}
 function project(p){return [w/2+F*p.x/p.z,H+high*F/p.z,F/p.z]}
 function strip(a,b,l,r,col){let ps=[offset(a,l),offset(a,r),offset(b,r),offset(b,l)].map(local),ls=[];ps.forEach((v,i)=>{let u=ps[(i+3)%4];if((v.z>1)!==(u.z>1))ls.push({x:u.x+(v.x-u.x)*(1-u.z)/(v.z-u.z),z:1});if(v.z>1)ls.push(v)});if(ls.length<3)return;ctx.beginPath();ls.forEach(v=>{let [x,y]=project(v);ctx.lineTo(x,y)});ctx.closePath();ctx.fillStyle=col;ctx.fill()}
 let objects=[];function add(a,type,o){let v=local(a);if(v.z>3&&v.z<250)objects.push({v,type,o})}
 for(let i=0;i<N;i++){let a=path[i],b=path[(i+1)%N],v=local(a);if(v.z< -28||v.z>260)continue;if(!W.bowl){strip(a,b,-13,13,i%2?'#fbebca':'#ee586a');strip(a,b,-12,12,i%2?'#46465e':'#494961');if(i%2)strip(a,b,-.09,.09,'#b0abc0');if(i===0){let t={...a,x:a.x+(b.x-a.x)*.16,z:a.z+(b.z-a.z)*.16};for(let j=-12;j<12;j+=2)strip(a,t,j,j+2,j%4?'white':'#191925')}}
 else strip(a,b,-2,2,i%2?'#ffda65':'#ec7560');
 if(!W.bowl&&feature(i))add(featurePos(i),feature(i),i);
 if(i%4===1)for(let side of W.bowl?[1]:[-1,1])add(offset(a,side*(19+i%9)),'prop',i);
 if(i%3===0)for(let side of W.bowl?[1]:[-1,1])add(offset(a,W.bowl?0:side*16),'flag',i)}
 if(W.bowl)islands.forEach(a=>add(a,'island',0));
 let grad=ctx.createLinearGradient(0,H,0,h);grad.addColorStop(0,'#fff4e785');grad.addColorStop(.22,'#ffffff00');grad.addColorStop(1,'#12142b63');ctx.fillStyle=grad;ctx.fillRect(0,H,w,h-H);
 boxes.forEach((b,i)=>{if(W.cool[i]<=W.time)add(b,'box',i)});W.shots.forEach(s=>add(s,'shot',s));W.k.forEach(a=>add(a,'kart',a));
 for(let {v,type,o} of objects.sort((a,b)=>b.v.z-a.v.z)){let [x,y,s]=project(v);if(x< -s*4||x>w+s*4)continue;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 if(type==='island'){ctx.fillStyle='#183558';ctx.fillRect(-5,-2,10,2);ctx.fillStyle='#6bfde2';ctx.fillRect(-5,-2,10,.25);if(props.width===512)ctx.drawImage(props,0,340,128,170,-3,-10,6,8)}
 if(type==='prop'&&props.width===512){let ht=11+(o%7)*1.4;ctx.drawImage(props,(id%4)*128,Math.floor(id/4)*170,128,170,-ht*.38,-ht,ht*.76,ht)}
 if(type==='pad'){ctx.fillStyle='#22cfcc';ctx.fillRect(-2.6,-.26,5.2,.52);ctx.fillStyle='#ffef88';ctx.fillRect(-1.6,-.12,3.2,.18)}
 if(type==='gate'){ctx.fillStyle='#e65c43';ctx.beginPath();ctx.moveTo(-1.3,0);ctx.lineTo(0,-2.7);ctx.lineTo(1.3,0);ctx.fill();ctx.fillStyle='#fff3c6';ctx.fillRect(-.65,-1.3,1.3,.37)}
 if(type==='flag'){ctx.fillStyle='#333451';ctx.fillRect(-.07,-6,.14,6);ctx.fillStyle=o%2?theme:'#ffcd59';ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(2,-5.4);ctx.lineTo(0,-4.6);ctx.fill()}
 if(type==='box'){ctx.translate(0,-1.65-.18*sin(W.time*3+o));ctx.rotate(.785);ctx.fillStyle='#76ffed';ctx.fillRect(-.86,-.86,1.72,1.72);ctx.fillStyle='#533bac';ctx.fillRect(-.70,-.70,1.4,1.4);ctx.rotate(-.785);ctx.fillStyle='white';ctx.font='bold 1.3px system-ui';ctx.fillText('?',-.33,.48)}
 if(type==='shot'){ctx.fillStyle=o.i===4?'#15122b':'#ff9044';ctx.beginPath();ctx.arc(0,-.6,.78,0,TAU);ctx.fill()}
 if(type==='kart'){ctx.fillStyle='#14142677';ctx.beginPath();ctx.ellipse(0,0,1.55,.30,0,0,TAU);ctx.fill();ctx.rotate(o.stun?.24:-o.turn*.075);sprite(ctx,o.d,o.c,0,.34,4.15);if(o.shield){ctx.strokeStyle='#59ffff';ctx.lineWidth=.06;ctx.beginPath();ctx.arc(0,-1.3,2,0,TAU);ctx.stroke()}if(o.charge||o.boost)for(let sign of [-1,1]){ctx.fillStyle=o.boost?'#ffc74c':'#65faff';ctx.beginPath();ctx.moveTo(sign*.9,-.35);ctx.lineTo(sign*1.2,.6+.18*sin(W.time*26));ctx.lineTo(sign*1.3,-.26);ctx.fill()}}
 ctx.restore()}
 let sc=W.bowl?.46:.105,mx=w-52,my=103;ctx.fillStyle='#16183399';ctx.beginPath();ctx.arc(mx,my,43,0,TAU);ctx.fill();ctx.strokeStyle='#fefefe99';ctx.lineWidth=3;ctx.beginPath();path.forEach(a=>ctx.lineTo(mx+a.x*sc,my+a.z*sc));ctx.closePath();ctx.stroke();for(let a of [...W.k,k]){ctx.fillStyle=a===k?'#ffce47':'#293043';ctx.beginPath();ctx.arc(mx+a.x*sc,my+a.z*sc,a===k?4:2,0,TAU);ctx.fill()}
 $('hud').textContent=W.bowl?k.score+' hits · '+Math.ceil(90-Math.max(0,W.time))+'s':(order().indexOf(k)+1)+'/12 · Lap '+lim(1+Math.floor(k.q/N),1,3)+'/3 · '+Math.round(k.v*3.6)+' km/h';$('use').textContent=items[k.item]||'Item';$('msg').textContent=W.time<0?Math.ceil(-W.time):W.time<.65?'GO!':k.end?'Finished':k.charge>.55?'Boost ready':'';
}
for(let [id,list] of [['driver',names],['car',cars],['track',courses]])list.forEach((v,i)=>$(id).add(new Option(v,i)));
const val=id=>$(id).selectedIndex,choice=()=>({d:val('driver'),c:val('car')});
function garage(){let c=$('garage').getContext('2d');c.clearRect(0,0,160,140);sprite(c,val('driver'),val('car'),80,138,145);$('info').textContent=(133+Math.round(val('car')*2.34))+' km/h · Grip '+(8-val('car'));$('track').disabled=val('eventMode')===2}
$('driver').onchange=()=>{$('car').selectedIndex=val('driver');garage()};$('car').onchange=$('eventMode').onchange=garage;garage();
let active=false,keys=new Set(),touch=new Map(),peer=null,up=null,clients=new Map(),inputs=[],stamp=[],guest=false,room='',seq=0,lastNet=0,pending=false,connected=false,lastSnap=0,old=null;
function clear(){keys.clear();touch.clear()}window.onblur=clear;
for(let btn of document.querySelectorAll('[data-k]')){btn.onpointerdown=e=>{btn.setPointerCapture(e.pointerId);touch.set(e.pointerId,btn.dataset.k)};btn.onlostpointercapture=btn.onpointercancel=btn.onpointerup=e=>touch.delete(e.pointerId)}
window.onkeydown=e=>{if(active&&['ArrowLeft','ArrowRight','ArrowDown',' ','Shift'].includes(e.key)){keys.add(e.key);e.preventDefault()}};window.onkeyup=e=>keys.delete(e.key);
function input(){let has=k=>keys.has(k)||[...touch.values()].includes(k);return {s:+has('ArrowRight')-has('ArrowLeft'),d:has('Shift'),b:has('ArrowDown'),u:has(' ')}}
function show(v){if(active!==v)clear();active=v;$('play').hidden=!v;$('menu').hidden=v}
const say=s=>$('status').textContent=s,send=(c,m)=>{if(c?.open&&(c.dataChannel?.bufferedAmount||0)<64000)c.send(m)},all=m=>clients.forEach((i,c)=>send(c,m));
function lobby(){say('Room '+room+' · '+grid.filter(Boolean).length+' drivers · remaining seats use bots')}
function exit(reason){seq++;let p=peer;peer=null;clients.clear();up=null;guest=pending=connected=false;grid=[];inputs=[];me=0;old=null;show(false);p?.destroy();say(reason);$('start').disabled=false;$('driver').disabled=$('car').disabled=false}
$('leave').onclick=$('quit').onclick=()=>exit('Event closed');
function launch(){begin(settings.id+round,settings.bowl,settings.level);show(true);lastNet=0}
$('start').onclick=()=>{if(guest||pending||!ready||!bg.naturalWidth){say('Waiting for artwork or room');return}let mode=val('eventMode'),id=val('track');grid[0]=choice();settings={id:mode===1?id-id%4:id,bowl:mode===2,cup:mode===1,level:val('level')};points=Array(12).fill(0);round=0;launch()};
function result(str){show(false);$('heading').textContent='Standings';$('result').textContent=str}
function finish(){let sorted=order();sorted.forEach((k,i)=>points[k.slot]+=12-i);if(settings.cup&&round<3){round++;launch();return}
 if(settings.cup)sorted.sort((a,b)=>points[b.slot]-points[a.slot]);let str=(W.bowl?'Beacon Bowl':settings.cup?'Cup final':courses[W.id])+'\n'+sorted.map((a,i)=>(i+1)+'. '+names[a.d]+' #'+(a.slot+1)+(a.bot?' CPU':'')+' · '+(W.bowl?a.score+' hits':settings.cup?points[a.slot]+' pts':a.end?a.end.toFixed(2)+'s':'DNF')).join('\n');clients.forEach((i,c)=>{if(c.open)c.send({result:str})});result(str)}
async function network(join){
 if(peer||pending)return;
 room=join?$('code').value.trim().toLowerCase():crypto.randomUUID().slice(0,8);if(!/^[0-9a-f]{8}$/.test(room)){say('Enter the eight-character host code');return}
 let token=++seq,live=()=>token===seq,fail=()=>{if(live())exit('Room unavailable or disconnected. Retry or play solo.')};pending=true;say('Connecting…');$('start').disabled=true;setTimeout(()=>{if(live()&&pending)fail()},18000);
 try{if(!window.Peer)await new Promise((res,rej)=>{let s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js';s.onload=res;s.onerror=rej;document.head.append(s)});if(!live())return;
 let id='pawtopia-gp-v1-'+room;peer=new Peer(join?undefined:id,{config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}});guest=join;peer.on('error',fail);peer.on('disconnected',fail);
 peer.on('connection',c=>{if(!live()||join||active||clients.size>=11){c.close();return}
 let i=1;while([...clients.values()].includes(i))i++;clients.set(c,i);
 function remove(){if(!live()||!clients.has(c))return;clients.delete(c);grid[i]=null;inputs[i]=null;if(active)W.k[i].bot=true;lobby()}
 c.on('close',remove);c.on('error',remove);setTimeout(()=>{if(live()&&clients.has(c)&&!grid[i]){remove();c.close()}},12000);
 c.on('data',m=>{if(!live()||!clients.has(c)||!m)return;if(!grid[i]){if(active||![m.d,m.c].every(n=>Number.isInteger(n)&&n>=0&&n<8)){remove();c.close();return}grid[i]={d:m.d,c:m.c};send(c,{slot:i});lobby()}else if([-1,0,1].includes(m.s)){inputs[i]={s:m.s,d:m.d===true,b:m.b===true,u:m.u===true};stamp[i]=performance.now()}})});
 peer.on('open',()=>{if(!live())return;if(!join){pending=false;grid[0]=choice();$('start').disabled=false;lobby();return}
 up=peer.connect(id,{reliable:true,serialization:'json'});up.on('open',()=>send(up,choice()));up.on('error',fail);up.on('close',fail);up.on('data',m=>{if(!live()||!m)return;if(Number.isInteger(m.slot)&&m.slot>0&&m.slot<12){me=m.slot;pending=false;connected=true;$('driver').disabled=$('car').disabled=true;say('Seat #'+(me+1)+' · waiting for host');return}
 if(!connected)return;if(typeof m.result==='string'){result(m.result.slice(0,800));return}
 if(!Array.isArray(m.k)||m.k.length!==12||!Number.isInteger(m.id)||!courses[m.id]||!Array.isArray(m.shots)||!Array.isArray(m.cool)||!m.k.every(a=>a&&[a.x,a.z,a.h,a.q,a.d,a.c].every(Number.isFinite)&&Number.isInteger(a.q)&&a.q>=-4))return;
 if(!active||m.id!==W.id||m.bowl!==W.bowl){circuit(m.id,m.bowl);show(true);old=null}else old=W;W=m;lastSnap=performance.now()})});
 }catch{fail()}}
$('host').onclick=()=>network(false);$('join').onclick=()=>network(true);
let prev=performance.now(),acc=0;
function frame(now){requestAnimationFrame(frame);let dt=lim((now-prev)/1000,0,.12);prev=now;if(!active)return;
 if(!guest){inputs[0]=input();clients.forEach(i=>{if(now-stamp[i]>600)inputs[i]=null});acc+=dt;while(acc>=1/60){step(1/60,inputs);acc-=1/60}if(W.done){finish();return}}
 if(now-lastNet>=48){lastNet=now;if(guest)send(up,input());else if(clients.size)all(JSON.parse(JSON.stringify(W,(k,v)=>typeof v==='number'?Math.round(v*1000)/1000:v)))}
 if(guest&&now-lastSnap>12000){exit('Host stopped responding');return}
 if(guest&&old){let next=W,u=lim((now-lastSnap)/54,0,1);W={...next,k:next.k.map((a,i)=>{let b=old.k[i];return {...a,x:b.x+(a.x-b.x)*u,z:b.z+(a.z-b.z)*u,h:b.h+wrap(a.h-b.h)*u}})};draw();W=next}else draw()}
requestAnimationFrame(frame);

let audio,motor,gain,enabled=false;
$('sound').onclick=()=>{try{if(!audio){audio=new AudioContext();motor=audio.createOscillator();gain=audio.createGain();gain.gain.value=0;motor.type='triangle';motor.connect(gain).connect(audio.destination);motor.start()}audio.resume();enabled=!enabled;$('sound').textContent=enabled?'Sound on':'Sound off'}catch{}};
let lastItem=-1,lastBoost=false,lastStun=false;
function tone(f,end){let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+.17);g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(audio.destination);o.start();o.stop(t+.21)}
setInterval(()=>{if(!audio)return;let on=active&&enabled&&!document.hidden;gain.gain.setTargetAtTime(on?.042:0,audio.currentTime,.05);if(!on)return;let k=W.k[me];motor.frequency.setTargetAtTime(46+Math.abs(k.v)*2.1,audio.currentTime,.06);if(k.item>=0&&lastItem<0)tone(490,980);if(k.boost&&!lastBoost)tone(180,630);if(k.stun&&!lastStun)tone(210,48);lastItem=k.item;lastBoost=k.boost;lastStun=k.stun},70);

const cups=['Pawprint Cup','Wildlight Cup','Starlight Cup'],meters=[1427,1616,1633,1526,1744,1633,1721,1690,1652,1737,1785,1909];
function preview(){garage();let mode=val('eventMode'),id=mode===2?8:val('track'),cup=id>>2;document.querySelector('header').style.backgroundPosition='center,'+(id%3*50)+'% '+(Math.floor(id/3)*100/3)+'%';$('route').textContent=mode===2?'Beacon Bowl · 90 seconds · use lighthouse islands for cover':mode===1?cups[cup]+' · '+courses.slice(cup*4,cup*4+4).join(' → '):cups[cup]+' · '+meters[id]+' m × 3 laps'}
$('track').onchange=$('eventMode').onchange=preview;preview();
