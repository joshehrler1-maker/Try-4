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
 const h=w*9/16,pi=Math.PI,u=t%1;
 let shot=Math.floor(t),k=W.k[0],a=pi+.32,b=5,y=1.3,s=0,f=1.15,r=0,H=1.15;
 function place(o,q,l=0){
 let i=Math.floor(q),j=trackIndex(i),m=q-i,A=path[j],B=path[(j+1)%N],head=A.h+wrap(B.h-A.h)*m;
 Object.assign(o,offset({x:A.x+(B.x-A.x)*m,z:A.z+(B.z-A.z)*m,h:head},l),{q:i,h:head,lane:l,v:MAX,railT:stunt(A)?m:null,air:0,boost:0,slide:0,turn:0});
 }
 W.time=10+t;W.k[1].c=1;W.k.forEach((o,i)=>place(o,-1-i,(i%2?1:-1)*2));
 if(shot===0){b=9;y=.7;H=1.3;s=2;a=pi}
 if(shot===1){b=2.6;y=1.7;H=1.65}
 if(shot===2){a=2;b=3;y=.48;H=.68}
 if(shot===3){a=pi+.55;b=28;y=19;H=-2;f=.76}
 if(shot===4){a=-.75;b=7;y=1.1;H=1.3;place(k,10+u*14);k.boost=1;k.slide=.7;k.turn=1}
 if(shot===5||shot===6){
 place(k,loopStage.end+14+u*6);W.practice=true;guardLoop();let g=pursuitFrame();
 console.log('TITAN '+JSON.stringify([g?.x-k.x,g?.z-k.z,g?.size,g?.y,dist(k,g),!!W.volley]));a=angle(k,g)-k.h;b=6;H=2;y=.6;f=.78;
 }
 if(shot===7){let start=path.findIndex(o=>o.type==='loop');place(k,start+path.filter(o=>o.type==='loop').length*u);b=12;y=7;f=.9;a=1.25}
 if(shot===8){place(k,path.findIndex(o=>o.lip)+2);k.air=2;k.airY=28;k.vy=0;b=11;y=3;a=.36}
 if(shot===9){place(W.k[1],-1,2);b=8;s=2;a=pi;y=1}
 window.cam={a:k.h+a,b,y,s,p:Math.atan2(H-y,b),f,r};
 if(!race3D(k,w,h))throw Error('render '+race3D.problem);
 const c=window.filmFrame||(window.filmFrame=document.createElement('canvas'));c.width=w;c.height=h;
 const ctx=c.getContext('2d');ctx.drawImage($('gp-depth'),0,0,w,h);
 return c.toDataURL('image/jpeg',.95).split(',')[1]
 }
});
await p.evaluate(()=>setupFilm(4));
for(let i=0;i<10;i++){
 const frame=await p.evaluate(t=>shoot(t),i+.42);
 console.log('FRAME',i,frame.length);fs.writeFileSync('/tmp/img'+i+'.jpg',Buffer.from(frame,'base64'));
}
console.log('SHEET_'+cp.execFileSync(process.env.FF,['-loglevel','error','-i','/tmp/img%d.jpg','-vf','scale=288:162,tile=2x5','-frames:v','1','-f','mjpeg','-']).toString('base64'));
}finally{await b.close()}
})()