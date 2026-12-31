(function(root){
'use strict';
const scale=2.25,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),TAU=Math.PI*2;
const hubs=['TIDAL HUB','TWILIGHT HUB','SUNBURST HUB','ROSELIGHT HUB'];
const sections=['NORTH • TIDAL','EAST • TWILIGHT','SOUTH • SUNBURST','WEST • ROSELIGHT'];
const aisles=Array.from({length:6},(_,n)=>-87.5+n*9*(175/53));
const ink=['#4ce9db','#ba8dff','#ffd36f','#ff86bd'];
const locate=(side,u,r,y)=>{u*=scale;r*=scale;return side===0?{x:u,z:-r,y}:side===1?{x:r,z:u,y}:side===2?{x:-u,z:r,y}:{x:-r,z:-u,y};};
const fans=[];
for(let side=0;side<4;side++)for(let row=0;row<5;row++)for(let n=0;n<54;n++){
 if(n%9===0)continue; // Six clear aisle breaks per stand.
 fans.push({...locate(side,-87.5+n*(175/53),102+row*4.3,8.9+row*3.65),side,row,kind:(n+row*3+side)%4,seed:n*.71+row*1.3+side*2.1});
}
const rigs=Array.from({length:4},(_,side)=>[-72,0,72].map(u=>({...locate(side,u,94,49.7),side,color:ink[side]}))).flat();
function pose(f,time,levels,quiet){
 if(quiet)return {frame:0,bob:0};
 return {frame:Math.sin(time*(1.35+f.row*.11)+f.x*.11+f.z*.17)+(levels?.bass||0)*.8>.6?1:0,bob:.09*Math.sin(time*(2.1+f.row*.12)+f.x*.19+f.z*.14)+.08*(levels?.bass||0)};
}
function beams(time,levels,quiet,raycast){
 const active=!!levels?.active&&!quiet,t=active?time:0,b=active?clamp(levels.bass||0,0,1):0,m=active?clamp(levels.mid||0,0,1):0,h=active?clamp(levels.treble||0,0,1):0;
 const mix=(a,b,u)=>a+(b-a)*u,smooth=u=>u*u*(3-2*u);
 const color=(a,b,u)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),u)).toString(16).padStart(2,'0')).join('');
 const pattern=(mode,i)=>{const a=t*.12+i*TAU/12,hub=i%4,tx=[-72,72,72,-72][hub],tz=[-72,-72,72,72][hub];
   if(mode===1)return {x:tx+11*Math.cos(a),z:tz+11*Math.sin(a)};
   if(mode===2)return {x:Math.cos(a)*(38+18*b)*scale,z:Math.sin(a*2)*24*scale};
   return {x:Math.cos(a)*(36+16*b)*scale,z:Math.sin(a)*(36+16*b)*scale};
 };
 const phrase=t/24,mode=Math.floor(phrase)%3,u=smooth(phrase%1);
 return rigs.map((rig,i)=>{
   const a=pattern(mode,i),next=pattern((mode+1)%3,i),target={x:mix(a.x,next.x,u),z:mix(a.z,next.z,u),y:0};
   const hit=raycast(rig,target)||target,len=Math.hypot(rig.x-hit.x,rig.y-hit.y,rig.z-hit.z)||1,inset=.04/len,end={x:hit.x+(rig.x-hit.x)*inset,z:hit.z+(rig.z-hit.z)*inset,y:hit.y+(rig.y-hit.y)*inset},hue=t/20+i/3,idx=Math.floor(hue)%4;
   return {from:rig,to:end,contact:hit,target,color:color(ink[idx],ink[(idx+1)%4],smooth(hue%1)),power:active?.19+.23*b+.055*h:.075,width:active?1.05+.70*m:1.25};
 });
}
function mesh({block,quad,orb,tile}){
 for(let side=0;side<4;side++){
   const B=(u,r,y,w,h,l,c)=>{const p=locate(side,u,r,y);block(p.x,p.y,p.z,(side%2?l:w)*scale,h,(side%2?w:l)*scale,c);};
   // Tiered risers, illuminated aisles, rear concourse and acoustic fascia.
   for(let row=0;row<5;row++){
     const radius=102+row*4.3,y=8+row*3.65;
     B(0,radius,y/2,94,y/2,2.15,row%2?'#243953':'#30455e');
     B(0,radius-2.05,y+.12,94,.12,.14,ink[side]);
     for(const aisle of aisles)for(let s=0;s<4;s++)B(aisle,radius-1.6+s*.95,y+s*.22,1.35,.16,.48,'#a6b5c9');
   }
   // Handrails follow actual audience aisle gaps; no rail crosses a seated fan.
   for(const aisle of aisles)for(const edge of [-1,1])for(let row=0;row<5;row++){
     const u=aisle+edge*1.25,rad=102+row*4.3,y=8+row*3.65;
     B(u,rad,y+.7,.10,.7,.10,'#9ba9b5');B(u,rad,y+1.4,.10,.10,2,'#e3c890');
   }
   B(0,126,14,95,14,1.8,'#19283f');B(0,127,28.8,96,.8,5,'#516983');
   if(tile)for(let u=-90;u<90;u+=12)tile([locate(side,u,124.1,12),locate(side,u+11.7,124.1,12),locate(side,u+11.7,124.1,26),locate(side,u,124.1,26)],3);
   for(let u=-88;u<=88;u+=8){B(u,130,35,2.7,4,.35,u%16?'#263b56':'#3d526f');B(u,129.5,38.6,1.7,.16,.18,ink[side]);}
   // An open-roof canopy surrounds the arena without blocking jump space.
   B(0,117,52.2,140,1.1,24,'#1a2c46');B(0,94,50.9,94,.65,.75,'#d2deea');
   B(0,140,53.6,140,.5,.65,ink[side]);
   for(let u=-84;u<=84;u+=28){B(u,117,50.7,.32,.32,22,'#758ba3');B(u,132,27.2,.8,25,.8,'#344c67');}
   for(const u of [-72,-36,0,36,72]){const p=locate(side,u,103,49.4);B(u,103,49.8,1.2,.35,1.2,'#1c2c40');orb(p.x,p.y,p.z,1.3,.12,1.3,'#ffe0a6',8,3);}
   // Original fabric pennants, lit tunnel surrounds and overhead destination bands.
   for(let u=-78;u<=78;u+=26){B(u,123,33,.16,6,.16,'#b2c4d7');const a=locate(side,u,122.8,38),b=locate(side,u+7,122.8,38),c=locate(side,u+6,122.8,30),d=locate(side,u+1,122.8,28);quad([a.x,a.y,a.z],[b.x,b.y,b.z],[c.x,c.y,c.z],[d.x,d.y,d.z],ink[side]);}
   // Original entrance portals and paw medallions around the perimeter.
   for(const u of [-45,45]){B(u,95,4,7,4,.55,'#142238');B(u,94.3,8.6,7.5,.55,.8,ink[side]);for(const v of [-7,7])B(u+v,94.3,4,.38,4,.6,'#e4c885');}
   for(const u of [-45,45]){B(u,97,4,6.5,3.5,2,'#0d1a2b');B(u,94.1,1,5.8,.16,.35,'#ad925c');}
   const p=locate(side,0,95,9);block(p.x,p.y,p.z,side%2?.3:4,2,side%2?4:.3,ink[side],.74);
 }
 for(const f of fans){
   const p={x:f.x,y:f.y-.5,z:f.z};
   block(p.x,p.y,p.z,f.side%2?1.3:1.8,.34,f.side%2?1.8:1.3,'#234c68',.92);
   block(p.x+(f.side===1?.7:f.side===3?-.7:0),p.y+1.05,p.z+(f.side===0?-.7:f.side===2?.7:0),f.side%2?.3:1.8,.8,f.side%2?1.8:.3,ink[f.side],.88);
   if(tile){const u=(f.side<2?1:-1)*(f.side%2?f.z:f.x)/scale,r=102+f.row*4.3;tile([locate(f.side,u-1.65/scale,r-1.1/scale,f.y-.13),locate(f.side,u-1.65/scale,r+1.1/scale,f.y-.13),locate(f.side,u+1.65/scale,r+1.1/scale,f.y-.13),locate(f.side,u+1.65/scale,r-1.1/scale,f.y-.13)],2);}
 }
 for(const p of rigs){block(p.x,51.2,p.z,1.8,.5,1.15,'#142238',.78);block(p.x,50.3,p.z,.82,.45,.82,'#455d78');orb(p.x,49.8,p.z,.53,.15,.53,p.color,10,4);}
 // Four floating stadium scoreboards hang outside the playable bounds.
 for(let side=0;side<4;side++){
   const p=locate(side,0,126,39);block(p.x,p.y,p.z,side%2?1.4:17,7,side%2?17:1.4,'#d0b779',.96);
   block(p.x+(side===1?-1.5:side===3?1.5:0),p.y,p.z+(side===0?1.5:side===2?-1.5:0),side%2?.2:16,6,side%2?16:.2,'#0b1b34');
 }
}
let cache;
function faces(){
 if(cache)return cache;cache=[];
 const addBox=(x,y,z,w,h,l,c,material)=>{
   w*=scale;l*=scale;const r=[[-w,-l],[-w,l],[w,l],[w,-l]],top=r.map(([u,v])=>({x:x+u,y:y+h,z:z+v}));cache.push({points:top,color:c,top:true});
   for(let i=0;i<4;i++){const j=(i+1)%4;cache.push({points:[top[i],top[j],{...top[j],y:y-h},{...top[i],y:y-h}],color:i%2?c:'#1c3049',material,uvAxis:i%2?'x':'z'});}
 };
 // Reduced mesh for Canvas: retain all tiers, canopy and support beams.
 for(let side=0;side<4;side++){
   for(let row=0;row<5;row++){const p=locate(side,0,102+row*4.3,(8+row*3.65)/2);addBox(p.x,p.y,p.z,side%2?2.15:94,p.y,side%2?94:2.15,row%2?'#3a526e':'#2c405b');}
   const roof=locate(side,0,117,52.2);addBox(roof.x,roof.y,roof.z,side%2?24:140,1.1,side%2?140:24,'#192c48',3);
   for(let u=-84;u<=84;u+=28){const p=locate(side,u,132,27.2);addBox(p.x,p.y,p.z,.8,25,.8,'#415976');}
   const back=locate(side,0,126,14);addBox(back.x,back.y,back.z,side%2?1.8:95,14,side%2?95:1.8,'#263e5b',3);
 }
 return cache;
}
function createAudioMeter(){
 let context=null,source=null,analyser=null,element=null,data=null,last=0,levels={bass:0,mid:0,treble:0,active:false};
 function unlock(audio,Ctor){
   try{
     if(!context&&Ctor){context=new Ctor();element=audio;analyser=context.createAnalyser();analyser.fftSize=512;analyser.smoothingTimeConstant=.58;source=context.createMediaElementSource(audio);source.connect(analyser);analyser.connect(context.destination);data=new Uint8Array(analyser.frequencyBinCount);}
     if(context?.state==='suspended')context.resume().catch(()=>{});
   }catch{try{source?.connect(context.destination);}catch{}analyser=null;}
 }
 function read(now,enabled){
   let active=!!(enabled&&analyser&&context.state==='running'&&element&&!element.paused&&!element.muted&&element.volume>0);
   const dt=clamp((now-last)/1000,0,.12);last=now;
   let bass=0,mid=0,treble=0;
   if(active){try{analyser.getByteFrequencyData(data);const sum=(a,b)=>{let s=0;for(let i=a;i<b;i++)s+=data[i]||0;return s/(Math.max(1,b-a)*255);};const hz=context.sampleRate/analyser.fftSize;bass=sum(1,Math.max(2,Math.ceil(280/hz)));mid=sum(Math.ceil(280/hz),Math.ceil(2300/hz));treble=sum(Math.ceil(2300/hz),Math.min(data.length,Math.ceil(11000/hz)));}catch{active=false;}}
   const u=1-Math.exp(-dt*9);levels={bass:clamp(levels.bass+(bass-levels.bass)*u,0,1),mid:clamp(levels.mid+(mid-levels.mid)*u,0,1),treble:clamp(levels.treble+(treble-levels.treble)*u,0,1),active};return levels;
 }
 return {unlock,read,status:()=>({connected:!!source,analysing:!!analyser,state:context?.state||'unavailable'})};
}
const api={version:5,scale,hubs,sections,aisles,ink,fans,rigs,pose,beams,mesh,faces,createAudioMeter};
if(typeof module==='object'&&module.exports)module.exports=api;else root.GPStadium=api;
})(typeof window==='object'?window:globalThis);
