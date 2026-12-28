'use strict';
function gpLastIndex(list,match){
 for(let i=list.length-1;i>=0;i--)if(match(list[i]))return i;
 return -1
}
function gpLatest(list,match){
 if(list){const i=gpLastIndex(list,match);if(i>=0)return list[i]}
}
function gpRoomId(){
 if(typeof crypto.randomUUID==='function')return crypto.randomUUID();
 const bytes=crypto.getRandomValues(new Uint8Array(16));
 bytes[6]=64|(bytes[6]&15);bytes[8]=128|(bytes[8]&63);
 return Array.from(bytes,(v,i)=>([4,6,8,10].includes(i)?'-':'')+v.toString(16).padStart(2,'0')).join('')
}

if(typeof GPItemArt==='undefined'||GPItemArt.version!==3){
(function(root){
'use strict';
const colors=['#4affc7','#61e8ff','#58caff','#ff789b','#cf93ff','#ffce52','#ff87dd','#85ffe4','#ff853a','#91eeff'],TAU=Math.PI*2;
['#53dfff','#4dffca','#c683ff','#fff049','#86fffa','#ff5569','#40f7ff','#a8ff61','#ff953c','#ff7bea'].forEach((ink,j)=>colors[19+j]=ink);
function model(kind,id,{block,orb,quad}){
 const c=colors[id]||'#80fff0',dark='#16273d',metal='#b4cbd5',cream='#fff3ce';
 const ring=(r,y,ink,n=12)=>{for(let j=0;j<n;j++){const a=j*TAU/n;orb(r*Math.cos(a),y,r*Math.sin(a),.12,.12,.12,ink,5,3);}};
 const paw=(z,y=1.5)=>{orb(0,y,z,.34,.26,.07,cream,8,4);for(const [x,v] of [[-.38,.38],[-.13,.53],[.14,.53],[.39,.35]])orb(x,y+v,z,.12,.16,.075,cream,6,3);};
 if(kind==='box'){
   orb(0,1.65,0,1.18,1.15,1.18,dark,8,5);orb(0,1.72,0,1.02,.92,1.02,'#6354ba',8,5);
   ring(1.22,1.12,metal);ring(1.17,2.25,'#84ffdf');ring(.9,.45,'#d7ba75');paw(-1.02,1.53);paw(1.02,1.53);
   orb(0,2.93,0,.34,.39,.34,cream,6,3);for(const s of [-1,1])block(s*.9,1.7,0,.12,.77,.12,'#92f9ef',.65);return;
 }
 if(kind==='shield'){
   for(let j=0;j<8;j++){const a=j*TAU/8,b=(j+.78)*TAU/8,P=(t,y)=>[2.04*Math.cos(t),y,2.04*Math.sin(t)];
     quad(P(a,.5),P(b,.5),P(b,.60),P(a,.60),c);quad(P(a,2.0),P(b,2.0),P(b,2.1),P(a,2.1),c);
     quad(P(a,.5),P(a+.035,.5),P(a+.035,2.1),P(a,2.1),cream);orb(...P(a,1.3),.10,.10,.10,c,5,3);
   }return;
 }
 if(kind==='jet'){
   for(const s of [-1,1]){orb(s*.71,.45,-1.6,.30,.30,.4,dark,8,4);orb(s*.71,.45,-2.2,.26,.26,.72,c,8,4);orb(s*.71,.45,-2.4,.13,.13,.95,cream,7,4);for(let n=0;n<3;n++)orb(s*.71,.45,-3.1-n*.43,.14-n*.03,.14-n*.03,.25,c,6,3);}return;
 }
 if(kind==='trail'){orb(0,0,0,.22,.22,.42,c,6,3);return;}
 if(id===4){orb(0,.06,0,1.5,.055,1.35,dark,14,3);orb(.1,.12,0,1.1,.035,.8,c,10,3);ring(1.3,.09,'#ac88dc',10);return;}
 if(id===3||id===8){orb(0,.8,0,.46,.42,1.05,dark,10,5);orb(0,.8,.35,.35,.32,.81,c,10,5);orb(0,.8,1.15,.19,.2,.44,cream,7,4);for(const s of [-1,1])block(s*.55,.76,-.54,.29,.08,.45,metal,.3);orb(0,.8,-1.05,.25,.25,.25,id===8?'#ffce66':'#ef8fce',7,4);if(id===8){block(0,.8,-.8,.49,.4,.16,metal,.6);orb(0,.8,-1.4,.19,.19,.6,'#ffd46c',7,4);}else{for(const s of [-1,1])orb(s*.48,1.32,.3,.17,.17,.17,c,6,3);}return;}
 if(id===2){orb(0,.8,0,.50,.5,.50,cream,10,5);for(const r of [.75,1.05])for(let j=0;j<12;j++){const a=j*TAU/12;orb(r*Math.cos(a),.8+r*Math.sin(a),0,.11,.11,.14,c,5,3);}return;}
 if(id===5){for(let j=0;j<3;j++){const a=j*TAU/3;orb(.67*Math.cos(a),.9+.67*Math.sin(a),0,.40,.40,.55,dark,8,5);orb(.67*Math.cos(a),.9+.67*Math.sin(a),.36,.28,.28,.27,c,7,4);}return;}
 if(id===7){for(const s of [-1,1]){block(s*.55,.9,0,.21,.65,.25,c);block(s*.55,1.5,0,.22,.18,.26,s<0?cream:'#fa8a9e');}orb(0,.26,0,.75,.32,.27,metal,10,4);return;}
 if(id===9){for(let j=0;j<6;j++){const a=j*TAU/6,x=Math.cos(a),y=Math.sin(a);quad([0,.8,0],[x*.7-y*.16,.8+y*.7+x*.16,0],[x*1.35,.8+y*1.35,0],[x*.7+y*.16,.8+y*.7-x*.16,0],j%2?c:cream);}orb(0,.8,0,.4,.4,.4,c,8,4);return;}
 if(id===0){for(let j=0;j<3;j++)for(const s of [-1,1])quad([s*.9,.4+j*.45,0],[s*.9,.6+j*.45,0],[0,1.05+j*.45,0],[0,.85+j*.45,0],j===2?cream:c);return;}
 if(id===1){model('shield',1,{block,orb,quad});return;}
 // Nova: spiked paw-energy core.
 orb(0,.9,0,.60,.6,.6,c,10,6);for(let j=0;j<8;j++){const a=j*TAU/8;quad([.6*Math.cos(a-.15),.9+.6*Math.sin(a-.15),0],[1.3*Math.cos(a),.9+1.3*Math.sin(a),0],[.6*Math.cos(a+.15),.9+.6*Math.sin(a+.15),0],[0,.9,.15],j%2?cream:c);}paw(-.54,.78);
}
// Local +Z faces the direction of travel. Mesh dimensions use the kart's world units.
function battleModel(id,{orb,quad},small=false){
 const navy='#142043',gold='#ffb32d',ice='#afffff',white='#fff8d5',n=small?10:20;
 const gem=(x,y,z,w,h,l,c)=>orb(x,y,z,w,h,l,c,small?6:10,small?3:6);
 // Turn a stepped enamel profile around the flight axis, with bevel normals.
 function shell(rows){
  for(let i=1;i<rows.length;i++){
   const [z,r]=rows[i-1],[Z,R,c]=rows[i],m=Math.hypot(Z-z,R-r)||1;
   for(let j=0;j<n;j++){
     const a=j*TAU/n,b=(j+1)*TAU/n,t=(a+b)*.5;
     const p=(v,d,h)=>[Math.cos(v)*d,Math.sin(v)*d,h];
     quad(p(a,r,z),p(b,r,z),p(b,R,Z),p(a,R,Z),c,p(t,(Z-z)/m,(r-R)/m));
   }
  }
 }
 function paw(z,r,c){
   gem(0,-.13*r,z,.39*r,.28*r,.047,c);
   for(const d of [-1,1]){
     gem(d*.41*r,.16*r,z,.12*r,.15*r,.05,c);
     gem(d*.15*r,.35*r,z,.13*r,.17*r,.05,c);
   }
 }
 if(id===4){
   // Iridescent slick with a raised warning tread and sculpted paw.
   gem(0,.035,0,1.87,.09,1.93,navy);
   for(let j=0;j<n;j++){
     const P=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];
     const a=TAU*j/n,b=TAU*(j+.89)/n;
     quad(P(a,1.4,.13),P(b,1.4,.13),P(b,1.82,.08),P(a,1.82,.08),j%2?'#c075ff':'#61e6ff');
   }
   gem(0,.12,-.32,.7,.085,.53,'#bd6eff');
   for(const d of [-1,1])for(const j of [0,1])gem(d*(.29+.54*j),.12,.7-.38*j,.22,.078,.28,'#f3caff');
   return;
 }
 if(id===3){
   // Comet cat, gold swept wings and a double exhaust.
   shell([[-1.58,0],[-1.58,.73,navy],[-1.4,.83,gold],[-1.25,.83,white],[-1.18,.76,navy],[.3,.99,'#ce1957'],[.46,1,gold],[.55,.98,white],[1.3,.67,'#ff4269'],[1.65,.22,'#ff9994'],[1.71,0,white]]);
   for(const d of [-1,1]){
     const p=(x,y,z)=>[d*x,y,z];
     quad(p(.55,.1,.6),p(1.77,.04,-1.1),p(1.64,.02,-1.56),p(.52,.08,-.96),gold);
     quad(p(.6,.14,.48),p(1.71,.07,-1.1),p(1.58,.06,-1.3),p(.55,.14,-.86),'#fa285d');
     gem(1.51*d,.04,-1.12,.18,.17,.56,white);
     quad(p(.24,.66,.3),p(.94,1.35,-.38),p(.97,.24,-.38),p(.46,.42,.38),'#f85076');
     quad(p(.22,.59,-.63),p(.94,1.35,-.38),p(.97,.24,-.38),p(.46,.42,-.83),gold);
     gem(d*.37,0,-1.57,.33,.36,.24,'#f74d8e');
     gem(d*.37,0,-1.75,.22,.23,.28,white);
   }
   gem(0,.13,1.18,.81,.42,.48,navy);
   for(const d of [-1,1])gem(d*.32,.14,1.61,.115,.19,.082,ice);
   return;
 }
 if(id===2){
   // A cobalt pulse core with separate front and rear gyro rims.
   shell([[-1.76,0],[-1.58,.46,ice],[-1.25,.67,'#1487ff'],[-.4,.94,'#083baf'],[.4,.94,navy],[1.27,.71,'#177dff'],[1.69,.34,ice],[1.77,0,white]]);
   for(const d of [-1,1]){
     const z=d*.62;
     shell([[z-.16,1.1],[z-.086,1.29,'#298aff'],[z+.086,1.29,ice],[z+.16,1.1,'#4088ff'],[z-.16,1.1,navy]]);
     paw(d*1.72,.8,white);
   }
   for(let j=0;j<6;j++){
     const a=j*TAU/6,x=1.19*Math.cos(a),y=1.19*Math.sin(a);
     gem(x,y,0,.16,.16,.47,gold);
   }
   return;
 }
 // Each Triple projectile is a spinning three-point star with a two-sided paw seal.
 shell([[-1.47,0],[-.45,.67,'#ef6a20'],[-.27,.81,gold],[.27,.81,navy],[.45,.67,white],[1.47,0,'#ff992b']]);
 for(let j=0;j<3;j++){
   const A=j*TAU/3;
   const p=(r,a,z)=>[r*Math.cos(A+a),r*Math.sin(A+a),z];
   for(const d of [-1,1]){
     quad(p(.49,-.8,.36*d),p(1.49,0,-.17),p(.68,.64,.36*d),p(.38,0,.41*d),gold);
     quad(p(.54,-.58,.38*d),p(1.34,0,-.1),p(.72,.18,.38*d),p(.57,0,.43*d),white);
   }
 }
 for(const d of [-1,1]){gem(0,0,d*1.28,.54,.54,.23,navy);paw(d*1.48,.81,gold);}
}
function trail(s,quiet=false,detail=2){
 if(quiet||s.i===4||detail===0)return [];
 return Array.from({length:Math.min(6,2+detail)},(_,j)=>{const d=.8+j*.85;return {x:s.x-Math.sin(s.h)*d,z:s.z-Math.cos(s.h)*d,y:(s.y||0)+.78,scale:1-j*.12,id:s.i};});
}
function icon(id){
 const c=colors[id]||'#8c9aad',shapes=[
 '<path d="M20 42 32 30 44 42M20 29 32 17 44 29"/>',
 '<path d="M32 12 49 20 46 39 32 52 18 39 15 20Z"/>',
 '<circle cx="32" cy="32" r="18"/><circle cx="32" cy="32" r="10"/>',
 '<path d="M16 47 32 12 48 47 32 39Z"/><circle cx="32" cy="27" r="3"/>',
 '<ellipse cx="32" cy="38" rx="19" ry="9"/><path d="M22 19 19 29M32 14 32 25M42 19 45 29"/>',
 '<circle cx="19" cy="40" r="8"/><circle cx="45" cy="40" r="8"/><circle cx="32" cy="20" r="8"/>',
 '<path d="m32 8 6 15 17-2-10 13 7 16-18-5-14 10 1-18L8 28l17-4Z"/>',
 '<path d="M17 15v23a15 15 0 0 0 30 0V15M17 24h9M38 24h9"/>',
 '<path d="M32 10Q48 24 40 42H24Q16 24 32 10ZM24 32l-9 12h10M40 32l9 12H39M28 46l4 10 4-10"/>',
 '<path d="M32 9v46M12 20l40 24M12 44l40-24M25 16l7 6 7-6M25 48l7-6 7 6"/>'
 ];
 const marks=['M33 10 16 34H30L26 54 49 28H35Z','M32 11 50 18 47 38 32 53 17 38 14 18ZM24 26H42L36 20M40 36H22L28 42','M19 30A14 14 0 1 1 32 46C8 52 6 40 21 32Q54 11 55 24Q55 32 43 36','M12 30Q7 18 22 19Q33 1 43 20Q57 20 52 31ZM34 32 24 43H35L28 55','M32 9V55M12 21 52 43M52 21 12 43M24 16 32 22 40 16M24 48 32 42 40 48','M16 13V37A16 16 0 0 0 48 37V13H37V37A5 5 0 0 1 27 37V13ZM16 23H27M37 23H48','M11 46 22 18H42L53 46ZM20 37H44M18 44H46M25 24H39M24 30H40','M11 15Q32 6 53 15Q33 27 16 23Q50 18 46 28L22 34 39 37 28 43 35 49 28 55','M32 10 42 26H22ZM19 30 29 47H9ZM45 30 55 47H35Z','M32 11V53M22 21 32 11 42 21M22 43 32 53 42 43M10 32H24M40 32H54'];
 if(id>=19&&id<=28)shapes[id]='<path d="'+marks[id-19]+'"/>';
 return '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="17" fill="#142438" stroke="'+c+'" stroke-width="3"/><g fill="none" stroke="'+c+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">'+(shapes[id]||'<circle cx="32" cy="32" r="14"/>')+'</g></svg>';
}
const api={version:3,colors,model,battleModel,trail,icon};root.GPItemArt=api;
})(typeof window==='object'?window:globalThis);

}
if(typeof GPBattleDecks==='undefined'||GPBattleDecks.version!==19){
(function(root){
'use strict';
const scale=2.25,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),half=24,step=14,bound=92;
const colors=['#ff5261','#bd8aff','#48bcff','#57e997'];
const towers=[[-48,-48],[48,-48],[48,48],[-48,48]].map(([x,z],id)=>({x,z,id,color:colors[id]}));
const point=(t,u,v,y=0)=>({x:t.x+u,z:t.z+v,y});
const patches=[];
for(const t of towers)for(let level=1;level<=2;level++){
 const z=level===1?-18:24,lo=level===1?-24:16,hi=level===1?-12:32;
 // The ramp replaces a lane of the deck rather than intersecting its floor.
 patches.push({t,level,x0:-24,x1:24,z0:-24,z1:lo,y:level*step});
 patches.push({t,level,x0:-24,x1:24,z0:hi,z1:32,y:level*step});
 patches.push({t,level,ramp:true,x0:-24,x1:24,z0:lo,z1:hi,y:(level-1)*step});
}
// The north/south rooftop launch lane bridges over the upper access ramp.
for(const t of towers)patches.push({t,level:2,x0:-6,x1:6,z0:16,z1:32,y:28});
// Turning aprons let heavy chassis leave each ramp without hanging a wheel
// over its outer edge while changing direction onto the deck.
for(const t of towers){patches.push({t,level:1,x0:24,x1:40,z0:-24,z1:34,y:14});patches.push({t,level:2,x0:-40,x1:-24,z0:0,z1:32,y:28});}
function patchHeight(p,x){return p.y+(p.ramp?(p.level===1?(x+24)/48:(24-x)/48)*step:0)}
// Clip the corners so the toes meet, but never cross, the tower access lanes.
const danceTop=2.4,danceEdge=half+10,cut=14;
// Ease the crest and toe. The mesh and ray planes share these quadratic samples.
const rampProfile=[0,.5,1,1.5,2,8,8.5,9,9.5,10].map(d=>{
 const s=Math.min(d,10-d),rise=.30*(s<2?s*s/4:s-1);
 return {r:half+d,y:d<=5?danceTop-rise:rise}
});
const slopes=rampProfile.slice(1).map(({r,y},i)=>{
 const a=rampProfile[i],slope=(a.y-y)/(r-a.r);
 return {lo:a.r,r,slope,start:y+r*slope}
});
const dancePlanes=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[1,1,cut],[-1,1,cut],[-1,-1,cut],[1,-1,cut]];
function danceHeight(x,z){
 x=Math.abs(x);z=Math.abs(z);
 const r=Math.max(x,z,x+z-cut);
 if(r>=danceEdge)return 0;
 if(r<=half)return danceTop;
 for(const band of slopes)if(r<=band.r)return band.start-r*band.slope;
 return 0;
}
function surface(x,z,ceiling=Infinity){
 const base=danceHeight(x,z);
 let hit={y:base,tower:-1,level:0,ramp:base>0&&base<danceTop,dance:base>0};
 for(const p of patches){const u=x-p.t.x,v=z-p.t.z;if(p.z1<=p.z0||u<p.x0||u>p.x1||v<p.z0||v>p.z1)continue;
 const y=patchHeight(p,u);if(y<=ceiling+1e-6&&y>=hit.y)hit={y,tower:p.t.id,level:p.level,ramp:!!p.ramp};}
 return hit;
}
function raycast(a,b){
 const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z;
 let hit=null;
 if(dy<0&&a.y>=0&&b.y<=0){const t=-a.y/dy;if(t>.001&&t<=1)hit={x:a.x+dx*t,y:0,z:a.z+dz*t,t};}
 if(Math.min(a.y,b.y)<=danceTop&&Math.max(a.y,b.y)>0&&Math.min(a.x,b.x)<danceEdge&&Math.max(a.x,b.x)>-danceEdge&&Math.min(a.z,b.z)<danceEdge&&Math.max(a.z,b.z)>-danceEdge){
   const test=(start,den)=>{
     if(Math.abs(den)<1e-8)return;
     const t=(start-a.y)/den;
     if(t<=.001||t>1||hit&&t>=hit.t)return;
     const x=a.x+dx*t,z=a.z+dz*t,y=a.y+dy*t;
     if(y>0&&Math.abs(y-danceHeight(x,z))<1e-6)hit={x,y,z,t};
   };
   test(danceTop,dy);
   const reach=Math.abs(dx)+Math.abs(dz);
   for(const [nx,nz,offset] of dancePlanes){
     const r=nx*a.x+nz*a.z-offset,delta=nx*dx+nz*dz;
     if(r+reach<half||r-reach>danceEdge)continue;
     for(const band of slopes){
       if(Math.max(r,r+delta)<band.lo||Math.min(r,r+delta)>band.r)continue;
       test(band.start-r*band.slope,dy+band.slope*delta);
     }
   }

 }
 for(const p of patches){if(p.z1<=p.z0)continue;
   const slope=p.ramp?(p.level===1?1:-1)*step/48:0,at=patchHeight(p,a.x-p.t.x),den=dy-slope*dx;if(Math.abs(den)<1e-8)continue;
   const t=(at-a.y)/den;if(t<=.001||t>1||hit&&t>=hit.t)continue;
   const x=a.x+dx*t,z=a.z+dz*t,u=x-p.t.x,v=z-p.t.z;
   if(u>=p.x0&&u<=p.x1&&v>=p.z0&&v<=p.z1)hit={x,y:a.y+dy*t,z,t};
 }
 return hit;
}
const pads=towers.flatMap(t=>[
 {...point(t,t.x<0?21:-21,0,28),dx:t.x<0?1:-1,dz:0,tower:t.id},
 {...point(t,0,t.z<0?21:-21,28),dx:0,dz:t.z<0?1:-1,tower:t.id}
]);
// Repeat one supply plan per quadrant. Deck positions follow the identical
// ramp orientation on each tower. Ground stations rotate around the center.
const boxes=[];
function depot(p,supply){boxes.push({...p,y:p.y||danceHeight(p.x,p.z),supply})}
for(const t of towers){
 const add=(u,v,y,id)=>depot(point(t,u,v,y),id);
 for(const [u,v,id] of [[-15,-5,3],[0,1,14],[15,-5,5],[-11,17,9],[12,17,4],[32,-16,8],[32,4,13],[32,23,6]])add(u,v,step,id);
 for(const [u,v,id] of [[-32,16,6],[-16,-15,9],[0,-14,8],[16,-15,3],[-14,6,4],[0,0,15],[15,6,5],[0,24,10]])add(u,v,2*step,id);
 // Climbing lanes, including the switchback between decks.
 add(0,-18,step/2,15);add(-12,24,step*1.75,12);
 for(const [x,z,id] of [[0,-18,3],[0,-43,8],[0,-66,6],[0,-86,13],
   [20,-19,10],[43,-20,5],[65,-19,11],[20,-42,4],[43,-43,9],
   [65,-43,16],[20,-62,15],[43,-61,14],[65,-61,12],[53,-84,17],[84,-52,18]]){
   const [X,Z]=[[x,z],[-z,x],[-x,-z],[z,-x]][t.id];depot({x:X,z:Z,y:0},id)
 }
}
function danceFaces(canvas=false,time=0,offsets){
 const out=[],pt=(x,z)=>({x,z,y:danceHeight(x,z)});
 const rim=r=>[[r,-cut],[cut,-r],[-cut,-r],[-r,-cut],[-r,cut],[-cut,r],[cut,r],[r,cut]].map(([x,z])=>pt(x,z));
 const a=rim(half);let inner=a;
 for(const {r} of rampProfile.slice(1)){
   const outer=rim(r);
 for(let i=0;i<8;i++){
   const j=(i+1)%8;
    out.push({points:[inner[i],outer[i],outer[j],inner[j]],color:i%2?'#394ca8':'#623ca6'});
   }
   inner=outer;
 }
 if(!canvas){
   for(let i=1;i<7;i+=2)out.push({points:[a[0],a[i],a[i+1],a[i+2]],color:'#502dbb'});
 }else{
   // Coarser tiles for the Canvas renderer. Clip boundary tiles to the bevels.
   for(let x=-24;x<24;x+=4)for(let z=-24;z<24;z+=4){
     const points=[],corners=[[x,z],[x,z+4],[x+4,z+4],[x+4,z]];
     for(let i=0;i<4;i++){
       const [u,v]=corners[i],[s,t]=corners[(i+1)%4],d=38-Math.abs(u)-Math.abs(v),e=38-Math.abs(s)-Math.abs(t);
       if(d>=0)points.push(pt(u,v));
       if(d*e<0)points.push(pt(u+(s-u)*d/(d-e),v+(t-v)*d/(d-e)));
     }
     if(points.length>=3)out.push({points,color:'hsl('+((time+(offsets?.[(z/4+6)*12+x/4+6]||0))*24+Math.hypot(x+2,z+2)*12+x*7+z*4)+' 98% 56%)'});
   }
 }
 return out;
}

// Four corners plus two trisection points per side. Reserve five units for the chase camera.
// Seat opposite pairs first so a smaller human group also starts spread out.
const edge=bound-5;
const starts=[0,6,3,9,1,7,4,10,2,8,5,11].map(index=>{
 const dir=Math.floor(index/3),along=edge*(2*(index%3)/3-1);
 const [x,z]=[[along,-edge],[edge,along],[-along,edge],[-edge,-along]][dir];
 const h=Math.atan2(-x,-z),deckTower=z<0?(x<0?0:1):(x<0?3:2);
 return {x,z,h,deckTower,battleY:0,deckRoute:0};
});
for(const p of starts)depot(point(p,8*Math.sin(p.h),8*Math.cos(p.h)),2);
const columns=towers.flatMap(t=>[-20,20].flatMap(u=>[-12,12].map(v=>point(t,u,v))));
// Open decks. Only support columns and the arena perimeter stop a chassis.
const kartRadius=1.8/scale;
const columnSolids=columns.map(p=>({...p,w:.85,l:.85})),openRoof=[];
function obstacles(y){return y<27?columnSolids:openRoof}
function segmentHit(a,b,r,margin=kartRadius){

 if(Math.max(a.x,b.x)<r.x-r.w-margin||Math.min(a.x,b.x)>r.x+r.w+margin||
    Math.max(a.z,b.z)<r.z-r.l-margin||Math.min(a.z,b.z)>r.z+r.l+margin)return null;
 const lo=[r.x-r.w-margin,r.z-r.l-margin],hi=[r.x+r.w+margin,r.z+r.l+margin],p=[a.x,a.z],d=[b.x-a.x,b.z-a.z];let enter=-Infinity,leave=Infinity,axis=0,sign=0;
 for(let i=0;i<2;i++){if(Math.abs(d[i])<1e-10){if(p[i]<=lo[i]||p[i]>=hi[i])return null;continue;}
 let near=(lo[i]-p[i])/d[i],far=(hi[i]-p[i])/d[i],n=-Math.sign(d[i]);if(near>far)[near,far]=[far,near];if(near>enter){enter=near;axis=i;sign=n;}leave=Math.min(leave,far);if(enter>leave)return null;}
 return enter>=-1e-8&&enter<=1&&leave>1e-8?{t:Math.max(0,enter),axis,sign,r}:null;
}
function resolve(k,previous){
 const endX=k.x,endZ=k.z,obs=obstacles(k.battleY||0),epsilon=.0001;let p={x:previous.x,z:previous.z},end={x:k.x,z:k.z},blocked=false;
 // Repair embedded snapshots/spawn pushes, including a zero-length move.
 for(let pass=0;pass<4;pass++){let moved=false;for(const r of obs){const w=r.w+kartRadius,l=r.l+kartRadius;if(Math.abs(p.x-r.x)>=w||Math.abs(p.z-r.z)>=l)continue;
 const faces=[{d:p.x-(r.x-w),x:r.x-w-epsilon,z:p.z},{d:r.x+w-p.x,x:r.x+w+epsilon,z:p.z},{d:p.z-(r.z-l),x:p.x,z:r.z-l-epsilon},{d:r.z+l-p.z,x:p.x,z:r.z+l+epsilon}].sort((a,b)=>a.d-b.d),f=faces[0],dx=f.x-p.x,dz=f.z-p.z;p={x:f.x,z:f.z};end.x+=dx;end.z+=dz;k.battleNormalX=Math.sign(dx);k.battleNormalZ=Math.sign(dz);blocked=moved=true;}if(!moved)break;}
 for(let pass=0;pass<4;pass++){let hit=null;for(const r of obs){const h=segmentHit(p,end,r,kartRadius);if(h&&(!hit||h.t<hit.t))hit=h;}if(!hit){p=end;break;}
 const dx=end.x-p.x,dz=end.z-p.z;p={x:p.x+dx*hit.t,z:p.z+dz*hit.t};if(hit.axis===0){p.x+=hit.sign*epsilon;end={x:p.x,z:p.z+dz*(1-hit.t)};}else{p.z+=hit.sign*epsilon;end={x:p.x+dx*(1-hit.t),z:p.z};}k.battleNormalX=hit.axis===0?hit.sign:0;k.battleNormalZ=hit.axis===1?hit.sign:0;blocked=true;}
 const edge=bound-kartRadius;k.x=clamp(p.x,-edge,edge);k.z=clamp(p.z,-edge,edge);if(k.x!==p.x){k.battleNormalX=-Math.sign(p.x);k.battleNormalZ=0;blocked=true;}if(k.z!==p.z){k.battleNormalX=0;k.battleNormalZ=-Math.sign(p.z);blocked=true;}
 if(blocked){const travel=Math.hypot(k.x-previous.x,k.z-previous.z),attempt=Math.hypot(endX-previous.x,endZ-previous.z);k.v*=attempt>.0001 ? .72+.28*Math.min(1,travel/attempt):1;k.battleBlocked=true;}return k;
}
function navigate(k,goal){
 if(k.air===3)return goal;const obs=obstacles(k.battleY||0),clear=(a,b)=>!obs.some(r=>segmentHit(a,b,r,kartRadius+.35));
 if(k.navGoal&&Math.hypot(k.x-k.navGoal.x,k.z-k.navGoal.z)>1.4&&!clear(k,goal)&&clear(k,k.navGoal))return k.navGoal;
 k.navGoal=null;if(clear(k,goal))return goal;
 let hit=null;for(const r of obs){const h=segmentHit(k,goal,r,kartRadius+.35);if(h&&(!hit||h.t<hit.t))hit=h;}
 if(!hit)return goal;const r=hit.r,candidates=[];for(const sx of [-1,1])for(const sz of [-1,1]){const p={x:r.x+sx*(r.w+kartRadius+1.2),z:r.z+sz*(r.l+kartRadius+1.2)};if(Math.max(Math.abs(p.x),Math.abs(p.z))>bound-kartRadius||!clear(k,p))continue;const floor=surface(p.x,p.z,(k.battleY||0)+.6);if((k.battleY||0)-floor.y>1)continue;candidates.push({p,score:Math.hypot(p.x-k.x,p.z-k.z)+Math.hypot(p.x-goal.x,p.z-goal.z)+(clear(p,goal)?0:8)});}
 candidates.sort((a,b)=>a.score-b.score);if(candidates.length)k.navGoal=candidates[0].p;return k.navGoal||goal;
}
function update(k,dt,previous){
 let y=k.battleY||0;k.battlePad=Math.max(0,(k.battlePad||0)-dt);
 k.battleBlocked=false;resolve(k,previous);
 if(k.air===3){
   const was=y;k.vy-=34*dt;y+=k.vy*dt;
   const floor=surface(k.x,k.z,was+.4);
   if(k.vy<=0&&y<=floor.y){y=floor.y;k.air=0;k.vy=0;k.deckRoute=floor.level===2?5:floor.level===1?2:0;k.battleLanded=true;}
 }else{
   const floor=surface(k.x,k.z,y+Math.max(.5,Math.abs(k.v||0)*dt*.34));
   if(y-floor.y>1){k.air=3;k.vy=0;}else y=floor.y;
 }
 k.battleY=Math.max(0,y);k.airY=k.battleY;
 if(!k.air&&!k.battlePad&&k.v>9){
   const pad=pads.find(p=>Math.abs(k.battleY-28)<.6&&Math.abs(k.x-p.x)<(p.dx?3.5:5)&&Math.abs(k.z-p.z)<(p.dz?3.5:5)&&Math.sin(k.h)*p.dx+Math.cos(k.h)*p.dz>.8);
   if(pad){k.air=3;k.vy=21;k.v=Math.max(55,k.v);k.boost=Math.max(k.boost||0,1.3);k.battlePad=1.8;k.battleLaunch=true;}
 }
 return k;
}
function pitch(k){
 if(k.air===3)return Math.atan2(k.vy||0,Math.max(20,Math.abs(k.v||0)))*.35;
 const a=surface(k.x+Math.sin(k.h),k.z+Math.cos(k.h),(k.battleY||0)+.5),b=surface(k.x-Math.sin(k.h),k.z-Math.cos(k.h),(k.battleY||0)+.5);
 return Math.abs(a.y-b.y)<1?Math.atan2(a.y-b.y,2):0;
}
function routeGoal(k,foe,time=0){
 if(k.air===3)return {x:k.x+Math.sin(k.h)*30,z:k.z+Math.cos(k.h)*30};
 const current=surface(k.x,k.z,(k.battleY||0)+.5);
 if(current.tower>=0)k.deckTower=current.tower;
 if(!Number.isInteger(k.deckTower))k.deckTower=k.slot%4;
 const t=towers[k.deckTower],route=k.deckRoute||0;
 // Reacquire the ramp entrance after a ground-level miss. Leave room to turn onto it.
 if((current.dance||k.battleY<1&&!current.ramp)&&(route>1||route===1&&k.x>t.x-21))k.deckRoute=0;
 if(k.battleY>27.4&&route<5)k.deckRoute=5;
 if(k.battleY>13&&k.battleY<15&&!current.ramp&&route>4)k.deckRoute=2;
 const r=k.deckRoute||0,waypoints=[[-30,-20],[22,-20],[33,5],[33,23],[-22,24],[0,0]];
 if(r<6){const [u,v]=waypoints[r],p=point(t,u,v);if(Math.hypot(k.x-p.x,k.z-p.z)<(r===3?1.6:4)&&(r!==1||k.battleY>13.2)&&(r!==4||k.battleY>27.2))k.deckRoute=r+1;return p;}
 if((time+k.slot*1.3)%14<5&&foe&&Math.abs((foe.battleY||0)-k.battleY)<2&&Math.hypot(foe.x-k.x,foe.z-k.z)<23)return foe;
 // Drive straight through the pad, not toward its lip and then brake/turn.
 if(Math.abs(k.z-t.z)>2.5)return point(t,0,0);
 return point(t,t.x<0?45:-45,0);
}
function goal(k,foe,time=0){return navigate(k,routeGoal(k,foe,time));}
function shotBlocked(s){
 const y=s.y||0;
 if(y<danceHeight(s.x,s.z))return true;
 if(Math.max(Math.abs(s.x),Math.abs(s.z))>bound)return true;

 if(y<27&&columns.some(p=>Math.abs(s.x-p.x)<(.85+.1/scale)&&Math.abs(s.z-p.z)<(.85+.1/scale)))return true;
 return patches.some(p=>s.x-p.t.x>=p.x0&&s.x-p.t.x<=p.x1&&s.z-p.t.z>=p.z0&&s.z-p.t.z<=p.z1&&Math.abs(y-patchHeight(p,s.x-p.t.x))<.55);
}
function mesh({quad,block,tile}){
 const Q=(a,b,c,d,col)=>quad([a.x,a.y,a.z],[b.x,b.y,b.z],[c.x,c.y,c.z],[d.x,d.y,d.z],col);
 block(0,-.55,0,94,.55,94,'#172c48');
 // Original Pawtopia courtyard inlay, between four colorful twin-deck hubs.
 if(tile)tile([{x:-94,z:-94,y:.012},{x:-94,z:94,y:.012},{x:94,z:94,y:.012},{x:94,z:-94,y:.012}],4);
 for(const p of patches){if(p.z1<=p.z0)continue;const t=p.t;
   const pt=(x,z,dy=0)=>point(t,x,z,patchHeight(p,x)+dy),color=p.ramp?'#f5bf64':p.level===2?'#50688c':'#394d6e';
   const face=[pt(p.x0,p.z0),pt(p.x0,p.z1),pt(p.x1,p.z1),pt(p.x1,p.z0)];
   const underside=[pt(p.x0,p.z0,-.68),pt(p.x1,p.z0,-.68),pt(p.x1,p.z1,-.68),pt(p.x0,p.z1,-.68)];
   if(tile)tile(underside,5);else Q(...underside,'#263444');
   if(tile)tile(face,p.ramp?1:0);else Q(...face,color);
   Q(pt(p.x0,p.z1,-.65),pt(p.x0,p.z1),pt(p.x1,p.z1),pt(p.x1,p.z1,-.65),'#172b49');
   Q(pt(p.x0,p.z0,-.65),pt(p.x1,p.z0,-.65),pt(p.x1,p.z0),pt(p.x0,p.z0),'#243653');
   if(p.ramp){
     for(let u=-22;u<24;u+=6){const d=p.level===1?1:-1;
       for(const s of [-1,1])Q(pt(u-1.7*d,(p.z0+p.z1)/2+s*2,.035),pt(u-2.3*d,(p.z0+p.z1)/2+s*2,.035),pt(u+.5*d,(p.z0+p.z1)/2,.035),pt(u+1.1*d,(p.z0+p.z1)/2,.035),t.color);
     }
   }else{
     // Narrow tile joints and illuminated perimeter trim add readable scale.
     for(let x=p.x0+6;x<p.x1;x+=6)Q(pt(x-.045,p.z0,.015),pt(x-.045,p.z1,.015),pt(x+.045,p.z1,.015),pt(x+.045,p.z0,.015),'#7891ae');
     if(p.z1-p.z0>8)for(let z=Math.ceil(p.z0/6)*6;z<p.z1;z+=6)Q(pt(p.x0,z-.045,.02),pt(p.x0,z+.045,.02),pt(p.x1,z+.045,.02),pt(p.x1,z-.045,.02),'#7891ae');
   }
 }
 for(const t of towers){
   for(const u of [-20,20])for(const v of [-12,12]){block(t.x+u,6.7,t.z+v,.85,6.7,.85,'#1a2a42');block(t.x+u,20.7,t.z+v,.7,6.7,.7,'#263755');for(const y of [2,12,16,26])block(t.x+u,y,t.z+v,.93,.18,.93,t.color);}
   // A five-part paw crest is original modeled geometry, not a borrowed logo.
   block(t.x,28.045,t.z,3,.045,2.2,t.color,.75);
   for(const [u,v] of [[-3,-3],[-1,-4],[1,-4],[3,-3]])block(t.x+u,28.06,t.z+v,.7,.06,.9,'#fff1d2',.65);
 }

 for(const p of pads){const t=towers[p.tower],v=(along,side,y)=>({x:p.x+p.dx*along-p.dz*side,z:p.z+p.dz*along+p.dx*side,y});
   Q(v(-3,-5,28.05),v(-3,5,28.05),v(3,5,28.65),v(3,-5,28.65),'#192b48');
   for(let a=-2;a<3;a+=1.5)for(const s of [-1,1])Q(v(a-1,s*3.8,28.72),v(a-.25,s*3.8,28.72),v(a+1.5,0,28.72),v(a+.75,0,28.72),a>0?'#fff4b8':t.color);
   for(const s of [-1,1])block(p.x-p.dz*s*5,29,p.z+p.dx*s*5,.22,1,.22,t.color);
 }
 for(const side of [-1,1]){block(side*94,1,0,.75,1,94,'#344c68');block(0,1,side*94,94,1,.75,'#344c68');block(side*94,2.1,0,.8,.12,94,'#60ddda');block(0,2.1,side*94,94,.12,.8,'#60ddda');}
}
let flatFaces;
function below(points,eyeY){
 const [a,b,c]=points,u={x:b.x-a.x,y:b.y-a.y,z:b.z-a.z},v={x:c.x-a.x,y:c.y-a.y,z:c.z-a.z};
 return (u.y*v.z-u.z*v.y)*-a.x+(u.z*v.x-u.x*v.z)*(eyeY-a.y)+(u.x*v.y-u.y*v.x)*-a.z<0;
}
function faces(){
 if(flatFaces)return flatFaces;
 flatFaces=[{points:[{x:-94,z:-94,y:0},{x:-94,z:94,y:0},{x:94,z:94,y:0},{x:94,z:-94,y:0}],color:'#354d67',material:4,top:true}];
 for(const p of patches){if(p.z1<=p.z0)continue;
   const v=(x,z,y=0)=>point(p.t,x,z,patchHeight(p,x)+y),pts=[v(p.x0,p.z0),v(p.x0,p.z1),v(p.x1,p.z1),v(p.x1,p.z0)];
   flatFaces.push({points:[pts[0],pts[3],pts[2],pts[1]].map(p=>({...p,y:p.y-.68})),color:'#293947',material:5});
   flatFaces.push({points:pts,color:p.ramp?'#efbd6c':p.level===2?'#566e91':'#405473',top:true,material:p.ramp?1:0});
   for(let i=0;i<4;i++){const j=(i+1)%4;flatFaces.push({points:[pts[i],pts[j],{...pts[j],y:pts[j].y-.65},{...pts[i],y:pts[i].y-.65}],color:'#233752'});}
   if(!p.ramp)for(const x of [p.x0+.3,p.x1-.3])flatFaces.push({points:[v(x-.16,p.z0,.04),v(x-.16,p.z1,.04),v(x+.16,p.z1,.04),v(x+.16,p.z0,.04)],color:p.t.color,decor:true});
 }
 const column=(x,z,w,l,y0,y1,color)=>{
   const ring=[{x:x-w,z:z-l},{x:x-w,z:z+l},{x:x+w,z:z+l},{x:x+w,z:z-l}];
   for(let i=0;i<4;i++){const a=ring[i],b=ring[(i+1)%4];flatFaces.push({points:[{...a,y:y0},{...b,y:y0},{...b,y:y1},{...a,y:y1}],color:i%2?color:'#263b55'});}
 };
 for(const p of columns)column(p.x,p.z,.85,.85,0,27.5,'#53748e');

 for(const p of pads){const v=(a,b)=>({x:p.x+p.dx*a-p.dz*b,z:p.z+p.dz*a+p.dx*b,y:28.8});flatFaces.push({points:[v(-2,-4),v(-2,4),v(3,0)],color:'#fff3a2',decor:true});}
 return flatFaces;
}
// Thin chamfer strips and recessed grip lanes are visual only: collision stays fixed.
function presentation(time=0,quiet=false){
 const out=[],Q=(points,color)=>out.push({points,color,decor:true}),P=(p,a,b,y)=>({x:p.x+p.dx*a-p.dz*b,z:p.z+p.dz*a+p.dx*b,y});
 for(const p of pads){
   const pulse=quiet?.65:.55+.45*Math.sin(time*4-p.tower),ink=pulse>.65?'#fff3b2':colors[p.tower];
   for(const side of [-1,1])Q([P(p,-2.6,side*5.4-.07,28.80),P(p,2.6,side*5.4-.07,29.02),P(p,2.6,side*5.4+.07,29.02),P(p,-2.6,side*5.4+.07,28.80)],ink);
   for(let j=0;j<3;j++){const a=-2+j*1.5;Q([P(p,a-1,-3.5,28.85),P(p,a+.1,-3.5,28.85),P(p,a+2,0,28.85),P(p,a+.9,0,28.85)],ink);Q([P(p,a-1,3.5,28.85),P(p,a+.1,3.5,28.85),P(p,a+2,0,28.85),P(p,a+.9,0,28.85)],ink);}
   const center=P(p,68,0,28.09),rad=3.2+(quiet?0:.3*Math.sin(time*3));
   for(let j=0;j<24;j++){const a=j*Math.PI/12,b=(j+.72)*Math.PI/12,v=(t,r)=>({x:center.x+r*Math.cos(t),y:center.y,z:center.z+r*Math.sin(t)});Q([v(a,rad),v(b,rad),v(b,rad+.22),v(a,rad+.22)],colors[p.tower]);}
 }
 return out;
}
function finishFaces(){
 const out=[],Q=(points,color)=>out.push({points,color,decor:true});
 for(const p of patches){if(p.z1<=p.z0)continue;const v=(x,z,d)=>point(p.t,x,z,patchHeight(p,x)+d);
   // Chamfered fascia creates a highlighted upper lip and a darker lower return.
   for(const z of [p.z0,p.z1]){const inset=z===p.z0?.16:-.16;Q([v(p.x0,z+inset,.03),v(p.x1,z+inset,.03),v(p.x1,z,-.18),v(p.x0,z,-.18)],'#a7b8c8');Q([v(p.x0,z,-.18),v(p.x1,z,-.18),v(p.x1,z,-.55),v(p.x0,z,-.55)],'#18263c');}
   if(p.ramp)for(const z of [p.z0+.7,p.z1-.7])Q([v(-23,z-.25,.03),v(-23,z+.25,.03),v(23,z+.25,.03),v(23,z-.25,.03)],'#34404c');
 }
 for(const t of towers)for(const y of [14.035,28.035])for(const z of [-4,4])Q([point(t,-18,z-.8,y),point(t,-18,z+.8,y),point(t,18,z+.8,y),point(t,18,z-.8,y)],'#243b4b');
 return out;
}
// Courtyard inlay, drainage, wear and support finish use the same shared faces in both renderers.
function courtyardFinish(){
 const out=[],Q=(points,color)=>out.push({points,color,decor:true}),rect=(x,z,w,l,y,c)=>Q([{x:x-w,z:z-l,y},{x:x-w,z:z+l,y},{x:x+w,z:z+l,y},{x:x+w,z:z-l,y}],c);
 const ring=(x,z,rx,rz,y,c,n=40)=>{for(let i=0;i<n;i++){const a=i*Math.PI*2/n,b=(i+1)*Math.PI*2/n;Q([{x:x+rx*Math.cos(a),z:z+rz*Math.sin(a),y},{x:x+rx*Math.cos(b),z:z+rz*Math.sin(b),y},{x:x+(rx-.22)*Math.cos(b),z:z+(rz-.22)*Math.sin(b),y},{x:x+(rx-.22)*Math.cos(a),z:z+(rz-.22)*Math.sin(a),y}],c);}};
 ring(0,0,11,11,.035,'#ba9a60');ring(0,0,10.4,10.4,.035,'#405b70');
 // Original five-piece paw inlay; matte brass sits flush with the courtyard.
 for(const [x,z,rx,rz] of [[0,2,4.3,3.5],[-4,-3,1.6,2.1],[-1.4,-5,1.4,1.9],[1.4,-5,1.4,1.9],[4,-3,1.6,2.1]]){
   const c={x,z,y:.04};for(let i=0;i<24;i++){const a=i*Math.PI/12,b=(i+1)*Math.PI/12;Q([c,{x:x+rx*Math.cos(a),z:z+rz*Math.sin(a),y:.04},{x:x+rx*Math.cos(b),z:z+rz*Math.sin(b),y:.04},c],'#b59c67');}
 }
 for(const side of [-1,1])for(let u=-80;u<=80;u+=16){
   for(const axis of [0,1]){const x=axis?side*89:u,z=axis?u:side*89;rect(x,z,axis?.65:3.8,axis?3.8:.65,.03,'#152333');for(let j=-3;j<=3;j++)rect(x+(axis?0:j),z+(axis?j:0),axis?.47:.11,axis?.11:.47,.045,'#65717b');rect(x+(axis?-side*1.6:0),z+(axis?0:-side*1.6),axis?.22:1.3,axis?1.3:.22,.05,'#9cc9ce');}
 }
 // Restrained tire scuffs at ramp approaches and landing zones.
 for(const t of towers)for(const y of [0.04,28.04])for(let i=0;i<8;i++){const x=t.x+(y<1?-26:-5)+i*.22,z=t.z+(y<1?-20:0);rect(x,z,.04,1.5+(.3*i%1),y,'#233344');}
 // Column foot collars and twin underside ribs use existing structural footprints.
 for(const t of towers)for(const x of [-20,20])for(const z of [-12,12]){const X=t.x+x,Z=t.z+z;rect(X,Z,.91,.91,.06,'#64717b');}
 for(const t of towers)for(const y of [13.2,27.2])for(const z of [-8,8]){
   Q([point(t,-23,z-.32,y),point(t,23,z-.32,y),point(t,23,z+.32,y),point(t,-23,z+.32,y)],'#536372');
   Q([point(t,-23,z-.32,y),point(t,-23,z-.32,y+.1),point(t,23,z-.32,y+.1),point(t,23,z-.32,y)],'#8f9da7');
 }
 return out;
}
// Original architectural skins. Everything above a deck remains outside the open driving lanes.
function architecture(){
 const out=[],Q=(points,color,part)=>out.push({points,color,part,decor:true});
 const box=(x,y,z,w,h,l,c,part)=>{const a=[[-w,-l],[-w,l],[w,l],[w,-l]].map(([u,v])=>({x:x+u,z:z+v,y:y-h})),b=a.map(p=>({...p,y:y+h}));Q(b,c,part);Q([...a].reverse(),'#263646',part);for(let i=0;i<4;i++){const j=(i+1)%4;Q([a[i],a[j],b[j],b[i]],i%2?c:'#344655',part);}};
 for(const t of towers){
   // Collars and connector plates remain inside the existing column collision footprint.
   for(const u of [-20,20])for(const v of [-12,12])for(const y of [1.1,12.5,15.1,26.5]){
     box(t.x+u,y,t.z+v,.83,.22,.83,'#83929b','column');
     for(const side of [-1,1])box(t.x+u+side*.75,y,t.z+v,.055,.08,.43,t.color,'column');
   }
   for(const y of [13,27]){
     for(const z of [-8,8]){box(t.x,y,t.z+z,22,.21,.22,'#3e5264','beam');box(t.x,y+.25,t.z+z,22,.08,.48,'#8d9da8','beam');}
     // Recessed cable trays and warm service lights below the soffit.
     box(t.x,y-.12,t.z,18,.10,.30,'#1d2c3b','cable');
     for(const x of [-12,0,12])box(t.x+x,y-.24,t.z,.85,.035,.20,'#dec590','service-light');
   }
   // Side fascia panel frames make the slab perimeter read as a built structure.
   for(const y of [28])for(let u=-18;u<=18;u+=12){
     const z=t.z-24-.025;
     box(t.x+u,28-.38,z,4.8,.20,.04,'#1d3041','fascia');
     box(t.x+u,28-.38,z-.05,4.5,.10,.015,t.color,'fascia');
   }
 }
 for(const p of patches.filter(p=>p.ramp)){
   const mid=(p.z0+p.z1)/2,width=(p.z1-p.z0)*.32,v=(x,z,d=.045)=>point(p.t,x,z,patchHeight(p,x)+d);
   Q([v(-23,mid-width),v(-23,mid+width),v(23,mid+width),v(23,mid-width)],'#263c44','grip');
   for(const side of [-1,1]){const z=mid+side*(width+.32);Q([v(-23,z-.10),v(-23,z+.10),v(23,z+.10),v(23,z-.10)],'#cbb27b','ramp-border');}
   const d=p.level===1?1:-1;
   for(const x of [-15,-3,9,21])for(const side of [-1,1])Q([v(x-1.7*d,mid+side*1.9,.065),v(x-.9*d,mid+side*1.9,.065),v(x+1.5*d,mid,.065),v(x+.7*d,mid,.065)],p.t.color,'ramp-arrow');
 }
 for(const p of pads){
   const P=(a,b,y)=>({x:p.x+p.dx*a-p.dz*b,z:p.z+p.dz*a+p.dx*b,y});
   // Chamfered flanges frame the launch lane without narrowing its clear centre.
   for(const side of [-1,1]){
     const b=side*5.35;
     Q([P(-3.5,b-.35,28.12),P(3.6,b-.35,28.12),P(3.2,b,29.0),P(-3.1,b,28.65)],'#899da9','launch-housing');
     Q([P(-3.1,b,28.65),P(3.2,b,29.0),P(3.1,b+.18,29.0),P(-3,b+.18,28.65)],colors[p.tower],'launch-housing');
     Q([P(-3.1,b+.18,28.65),P(3.1,b+.18,29.0),P(3.6,b+.50,28.12),P(-3.5,b+.50,28.12)],'#263a4d','launch-housing');
   }
   // Narrow enamel rim sits flush, with readable launch arrows retained above it.
   for(const b of [-4.5,4.5])Q([P(-3,b-.08,28.75),P(3,b-.08,28.75),P(3,b+.08,28.75),P(-3,b+.08,28.75)],'#ddc48a','launch-rim');
 }
 return out;
}
const world=p=>({...p,x:p.x*scale,z:p.z*scale}),local=p=>({...p,x:p.x/scale,z:p.z/scale});
// Keep full vehicle inventories, effects and input history out of the collision solver.
function moveLocal(k,previous,dt){
 const p={x:k.x/scale,z:k.z/scale,v:k.v/scale,h:k.h,battleY:k.battleY,battlePad:k.battlePad,
   air:k.air,vy:k.vy,boost:k.boost,deckRoute:k.deckRoute};
 const prev={x:previous.x/scale,z:previous.z/scale};
 if(dt==null)resolve(p,prev);else update(p,dt,prev);
 k.x=p.x*scale;k.z=p.z*scale;k.v=p.v*scale;
 if(p.battleNormalX!=null){k.battleNormalX=p.battleNormalX;k.battleNormalZ=p.battleNormalZ}
 if(p.battleBlocked!=null)k.battleBlocked=p.battleBlocked;
 if(dt!=null){
   k.battlePad=p.battlePad;k.battleY=p.battleY;k.airY=p.airY;k.air=p.air;k.vy=p.vy;
   k.boost=p.boost;k.deckRoute=p.deckRoute;
   if(p.battleLaunch)k.battleLaunch=true;
   if(p.battleLanded)k.battleLanded=true
 }
 return k
}
let wideFaces;const simpleFaces=[];
const api={version:19,starts:starts.map(world),scale,towers:towers.map(world),patches:patches.map(p=>({...p,t:world(p.t),x0:p.x0*scale,x1:p.x1*scale,z0:p.z0*scale,z1:p.z1*scale})),pads:pads.map(world),boxes:boxes.map(world),rails:[],
 surface:(x,z,ceiling)=>surface(x/scale,z/scale,ceiling),
 raycast:(a,b)=>{const hit=raycast(local(a),local(b));return hit?world(hit):null;},
 update:(k,dt,previous)=>moveLocal(k,previous,dt),
 resolve:(k,previous)=>moveLocal(k,previous,null),
 pitch:k=>{const p={x:k.x/scale,z:k.z/scale,h:k.h,battleY:k.battleY,air:k.air,v:k.v,vy:k.vy};return k.air===3?pitch(p):Math.atan(Math.tan(pitch(p))/scale);},
 roll:k=>{
   if(k.air||k.battleY>danceTop+.01)return 0;
   const x=k.x/scale,z=k.z/scale,u=Math.cos(k.h)/scale,v=-Math.sin(k.h)/scale;
   return Math.atan2(danceHeight(x+u,z+v)-danceHeight(x-u,z-v),2);
 },
 danceY:(x,z)=>danceHeight(x/scale,z/scale),
 danceTiles:(time,offsets)=>danceFaces(true,time,offsets).map(f=>({...f,points:f.points.map(world)})),
 goal:(k,foe,time)=>{const p={x:k.x/scale,z:k.z/scale,h:k.h,slot:k.slot,battleY:k.battleY,air:k.air,deckTower:k.deckTower,deckRoute:k.deckRoute,navGoal:k.navGoal},g=goal(p,foe?{x:foe.x/scale,z:foe.z/scale,battleY:foe.battleY}:null,time);k.deckTower=p.deckTower;k.deckRoute=p.deckRoute;k.navGoal=p.navGoal;return world(g);},
 shotBlocked:s=>shotBlocked(local(s)),
 mesh:draw=>{for(const f of danceFaces()){
   const points=f.points.map(p=>[p.x*scale,p.y,p.z*scale]);
   if(draw.dance)draw.dance(points);else draw.quad(...points,f.color,[0,1,0]);
 }
 const finish=[...finishFaces(),...courtyardFinish(),...architecture()];for(const f of finish){const p=f.points.map(p=>[p.x*scale,p.y,p.z*scale]),u=p[1].map((v,i)=>v-p[0][i]),v=p[2].map((v,i)=>v-p[0][i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n)||1;draw.quad(...p,f.color,n.map(x=>x/len));}return mesh({quad:(...args)=>draw.quad(...args.slice(0,4).map(p=>[p[0]*scale,p[1],p[2]*scale]),...args.slice(4)),block:(x,y,z,w,h,l,...args)=>draw.block(x*scale,y,z*scale,w*scale,h,l*scale,...args),tile:draw.tile?(points,i)=>draw.tile(points.map(world),i):undefined});},
 presentation:(time,quiet)=>presentation(time,quiet).map(f=>({...f,points:f.points.map(world)})),
 faces:(detail=2)=>{if(!wideFaces)wideFaces=[...faces(),...finishFaces(),...courtyardFinish(),...architecture()].map(f=>({...f,points:f.points.map(world)}));if(detail>1)return wideFaces;return simpleFaces[detail]||(simpleFaces[detail]=wideFaces.filter(f=>!f.part||['launch-housing','grip','ramp-arrow','beam'].includes(f.part)));},below,bound:bound*scale,half:half*scale,step,name:'Pawtopia Skydeck Arena'};
if(typeof module==='object'&&module.exports)module.exports=api;else root.GPBattleDecks=api;
})(typeof window==='object'?window:globalThis);

}
if(typeof GPStadium==='undefined'||GPStadium.version!==6){
(function(root){
'use strict';
const scale=2.25,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),TAU=Math.PI*2;
const hubs=['CRIMSON INFERNO','MOONLIGHT GALAXY','ELECTRIC SPEEDWAY','EMERALD RUSH'];
const sections=['NORTH • WHISKER','EAST • LUNA','SOUTH • BOLT','WEST • IVY'];
const aisles=Array.from({length:6},(_,n)=>-87.5+n*9*(175/53));
const ink=['#ff5261','#bd8aff','#48bcff','#57e997'];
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
 const pattern=(mode,i)=>{const a=t*.12+i*TAU/12,hub=i%4,tx=[-108,108,108,-108][hub],tz=[-108,-108,108,108][hub];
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
const api={version:6,scale,hubs,sections,aisles,ink,fans,rigs,pose,beams,mesh,faces,createAudioMeter};
root.GPStadium=api;
})(typeof window==='object'?window:globalThis);

}
let venueChoice=0,ruleChoice=0,careerRun=false,bonusRun=0,maskedPilot=0;
const bonusNames=['','Midnight Foundry','Frostfall Reflection'];
const pilotNames=['','Kestrel','Nova'];
function raceName(w){return w.bowl?grounds[w.site]:bonusNames[w.bonus]||courses[w.id]}
function pilotName(k){return pilotNames[k.hiddenPilot]||names[k.d]}
// Venue adapters share the same collision boxes between shots, navigation and rendering.
let arenaDeck=GPBattleDecks;
const grounds=['Skydeck Clash','Glacier Narrows','Cinder Forge','Bloom Circuit','Sunken Port','Orbital Yard'];
const eventsGP=['Hit battle','Team battle','Last kart','Capture the flag','King of the hill','Arsenal tour','Titan raid'];
const rulesGP=['Score the most hits','Sun vs Moon · combined hits','One life · survive the field','Grab their flag and drive home','Hold the gold circle alone','Three weapon rounds · most hits','Break the titan before time runs out'];
const siteInk=['#83ffeb','#83ecff','#ff8542','#ff97d3','#55f2cb','#bc9cff'];
// World stands use local coordinates along each sideline, with r measured
// outwards from the arena centre. The collision wall ends at radius 204.
const worldStyles=[null,
 ['Nordic ski lodge','#133951','#92eaff','#fff6df','#4483ba','#c16c43'],
 ['Roman amphitheater','#52243c','#ffad32','#ffe3af','#c74232','#bd8053'],
 ['Japanese garden pavilion','#29334a','#fca4c9','#ffeecc','#c53954','#28756c'],
 ['Mediterranean harbor','#174678','#31d4cf','#fff2ce','#227fc4','#ed7246'],
 ['Gulf pearl stadium','#292352','#55f8ee','#fff1d4','#9c6ee2','#ffbd59']
];
function standPoint(side,u,y,r){
 return side===0?[u,y,-r]:side===1?[r,y,u]:side===2?[-u,y,r]:[-r,y,-u]
}
function worldStands(id,emit,seats=true,mini=false){
 const [,deep,light,cream,accent,trim]=worldStyles[id],fans=[];
 const rows=[0,5,6,4,5,5][id],rise=[0,4.2,3.75,4.6,3.9,4.3][id];
 for(let side=0;side<4;side++){
   const P=(u,y,r)=>standPoint(side,u,y,r);
   function panel(c,a,b,d,e){emit(P(...a),P(...b),P(...d),P(...e),c)}
   function box(u,y,r,w,h,l,c){
     const a=u-w,b=u+w,f=r-l,g=r+l,t=y+h,v=y-h;
     panel(c,[a,v,f],[b,v,f],[b,t,f],[a,t,f]);
     panel(c,[a,t,f],[b,t,f],[b,t,g],[a,t,g]);
     if(!mini&&seats){
       panel(c,[a,v,g],[a,v,f],[a,t,f],[a,t,g]);
       panel(c,[b,v,f],[b,v,g],[b,t,g],[b,t,f])
     }
   }
   // Floor apron and a continuous light strip under the first tier.
   box(0,2,215,215,2,11,deep);
   box(0,4.2,212,211,.23,1,light);
   for(let bay=0;bay<8;bay++){
     const u=(bay-3.5)*50,alt=(bay+side)%2;
     const offset=id===2?Math.abs(u)*.069:id===4?alt*6:id===5?5*cos(bay*1.8):0;
     const start=222+offset;
     for(let row=0;row<rows;row++){
       const y=8+rise*row+(id===4?alt*2.4:0),r=start+row*8;
       const c=id===2?row%2?trim:cream:id===3?trim:id===4?cream:deep;
       box(u,y/2,r,25,y/2,4,c);
       box(u,y-.48,r-4.1,24.8,.36,.15,id===2?deep:light);
       if(mini)continue;
       if(seats)for(let j=0;j<4;j++)box(u-22,y-rise+(j+1)*rise/4,r-3+j*2,2.35,.22,1,cream);
       if(id===3||id===2)box(u+2,y+.4,r,20,.42,1.65,id===3?'#88443e':cream);
       for(let j=0;j<6;j++){
         const x=u-15.5+j*7,paint=[light,accent,cream,trim][(row+side+bay+Math.floor(j/3))%4];
         const [X,Y,Z]=P(x,y+1.1,r);
         fans.push({x:X,y:Y,z:Z,kind:(row*3+side+j+bay)%4,side,row});
         if(!seats)continue;
         const seat=id===3?2.75:id===4?2.35:2;
         box(x,y+.81,r,seat,.31,1.55,id===2?accent:paint);
         if(id===2||id===3)continue;
         const high=id===1?2.7:id===4?1.8:3.1;
         panel(paint,[x-seat,y+.7,r+1],[x+seat,y+.7,r+1],[x+seat*.84,y+high,r+1.6],[x-seat*.84,y+high,r+1.6]);
         if(id===5)box(x,y+3,r+1.6,1.66,.18,.26,light);
         if(id===1)box(x,y+2.7,r+1.6,1.8,.23,.4,cream)
       }
     }
     const roof=44+(id===4?alt*6:0);
     if(id===1){
       // Folded snow roofs, timber trusses and sawtooth mountains.
       for(const d of [-1,1]){
         const a=u+d*25;
         panel(cream,[a,roof,209],[u,roof+14,209],[u,roof+14,268],[a,roof,268]);
         panel(trim,[a,roof-2,209],[u,roof+12,209],[u,roof+14,209],[a,roof,209]);
         box(a-d*2,22,257,1,22,1,trim);
         for(let j=1;j<6;j++){
           const x=u+d*j*4,y=roof+12-j*2.24;
           panel(j%2?light:cream,[x-1.3,y,210],[x+1.3,y,210],[x+.12,y-3-j%3,210],[x-.12,y-3-j%3,210])
         }
       }
       const h=76+23*sin(bay*7+side);
       panel(accent,[u-48,0,279],[u-.1,h,279],[u+.1,h,279],[u+48,0,279]);
       panel(cream,[u-15,h*.68,278],[u-.1,h,278],[u+.1,h,278],[u+15,h*.68,278])
     }else if(id===2){
       // Two stone arches per bay with a red and gold festival awning.
       for(const dx of [-12.5,12.5]){
         const x=u+dx,r=268+offset;
         box(x-11,35,r,1.6,8,2,trim);
         for(let n=0;n<9;n++){
           const p=(i,l)=>[x+l*cos(i*Math.PI/9),42+l*sin(i*Math.PI/9),r-2];
           panel(n===4?light:n%2?cream:trim,p(n,9.5),p(n+1,9.5),p(n+1,12.4),p(n,12.4))
         }
         box(x,55,r,12.5,1,2,cream);
         panel(alt?accent:light,[x-12,56,r],[x+12,56,r],[x+9,46,215],[x-9,46,215]);
         panel(alt?light:accent,[x-9,46,215],[x+9,46,215],[x+1,41,215],[x-1,41,215])
       }
     }else if(id===3){
       // Layered upturned eaves with a ridge cap and vermilion columns.
       for(const d of [-1,1])box(u+d*20,21,254,1.5,21,2,accent);
       for(let tier=0;tier<2;tier++){
         const y=39+tier*12,w=24-tier*6,r=210+tier*9;
         box(u,y-1,r+21,w-3,2,16,accent);
         for(let j=-4;j<4;j++){
           const e=(n,l)=>[u+n*w/4*(l?.62:1),y+.26*n*n+l*9,r+l*23];
           panel(j%2?deep:trim,e(j,0),e(j+1,0),e(j+1,1),e(j,1));
           panel(cream,e(j,0),e(j+1,0),[u+(j+1)*w/4,y+.26*(j+1)**2-1,r],[u+j*w/4,y+.26*j*j-1,r])
         }
         box(u,y+9.4,r+23,w*.72,.78,1,light)
       }
     }else if(id===4){
       // Whitewashed harbor houses, shutters and striped canvas shades.
       for(let j=-1;j<=1;j++){
         const x=u+j*16,H=42+6*alt+7*sin(bay+j*2);
         box(x,H/2,269,7.9,H/2,9,cream);
         box(x,H,269,8,.75,9.5,j?accent:trim);
         for(const d of [-1,1])box(x+d*3,H-4,259.6,1.65,2.15,.5,d===1?light:deep);
         box(x,H-7,258,6.6,.5,2,trim)
       }
       for(let j=0;j<10;j++){
         const x=u-24+j*4.8;
         panel(j%2?cream:alt?trim:accent,[x,roof,259],[x+4.8,roof,259],[x+4.8,roof-8,227],[x,roof-8,227])
       }
       for(const d of [-1,1])box(u+d*23,roof/2,259,.62,roof/2,.62,deep)
     }else{
       // Pearl-white tensile sails and illuminated diamond lattice.
       const H=57+9*cos(bay*Math.PI/2);
       for(let j=-5;j<5;j++){
         const p=(n,d)=>[u+n*5,H-13+Math.abs(n)**2*.64+12*d,210+58*d];
         panel(j%2?cream:'#d5d9ff',p(j,0),p(j+1,0),p(j+1,1),p(j,1));
         panel(light,p(j,0),p(j+1,0),[u+(j+1)*5,p(j+1,0)[1]-1.2,210],[u+j*5,p(j,0)[1]-1.2,210])
       }
       box(u-24,36,269,1,36,1,trim);
       for(let j=-2;j<=2;j++){
         const x=u+j*10;
         panel(j%2?accent:light,[x-4,36,266],[x,43,266],[x+4,36,266],[x,29,266])
       }
     }
   }
   for(const d of [-1,1])box(d*16,18,218,.72,16,.75,trim);
   // Central scoreboard at the same position as the live texture.
   box(0,39,218,17,7,1.6,trim);
   box(0,39,216,16.4,6.4,.25,deep)
 }
 return fans
}

function standCanvas(deck,id){
 if(deck.flatStand)return deck.flatStand;
 const list=[];
 deck.standFans=worldStands(id,(a,b,c,d,color)=>list.push({color,points:[a,b,c,d].map(([x,y,z])=>({x,y,z}))}),false);
 return deck.flatStand=list
}
// Moving scenery derives from the host clock. Only the host changes break/hold timers.
function venueBeat(site,i,time){
 const p=(Math.max(0,time)+i*3)%14;
 return {p,warn:p>=5&&p<7,live:p>=7&&p<10,lift:ease01((p-7)/1.5)*ease01((11-p)/1.5)}
}
function venueLocks(id,time){
 if(id!==1&&id!==3)return [];
 const result=[];
 for(let j=0;j<2;j++){
   const z=(j?1:-1)*(id===1?34:74),p=venueBeat(id,j,time).p;
   const until=W?.site===id?(W.barriers?.[j]||0):0;
   const opening=until>0&&time<until?1:id===1?0:ease01((p-1)/1.5)*ease01((8-p)/1.5);
   result.push({j,z,opening,solid:id===1?!opening:opening<.91,warn:id===1?until>0&&until>time&&until-time<2:p>=4.5&&p<8})
 }
 return result
}
function syncLocks(){
 if(!W?.bowl||!(W.site===1||W.site===3))return;
 W.barriers??=[0,0];
 for(const g of venueLocks(W.site,W.time)){
   if(((W.barriers[g.j]>0&&W.time-W.barriers[g.j]<.12&&W.barriers[g.j]-W.time<.25)||W.site===3&&g.warn&&!g.solid)&&W.k.some(k=>!k.down&&Math.abs(k.x)<13&&Math.abs(k.z-g.z)<4))
     W.barriers[g.j]=Math.max(W.barriers[g.j],W.time+.3)
 }
}
function portLift(x,z,time){
 const i=x>0?1:0,dx=x-(i?82:-82),u=1-Math.abs(dx)/20,v=1-Math.abs(z)/10;
 if(u<=0||v<=0)return null;
 const h=6*venueBeat(4,i,time).lift;
 if(!h)return null;
 return {y:h*Math.min(u,v),ramp:true,tower:-1,gx:u<v?-Math.sign(dx)*h/20:0,gz:u<v?0:-Math.sign(z)*h/10}
}
function courtyard(id){
 if(!id)return GPBattleDecks;
 const tint=siteInk[id],base=['','#254565','#452535','#283d47','#133955','#211e48'][id];
 const cover=[],zones=[],faces=[],stations=[];
 const wall=(x,z,w,l,h)=>cover.push({x,z,w,l,h,lo:[x-w,0,z-l],hi:[x+w,h,z+l]});
 const rot=(x,z,j)=>[[x,z],[-z,x],[-x,-z],[z,-x]][j];
 // Half extents for solid cover and banked, driveable platforms.
 const banks=[],routes=[];
 const bank=(x,z,w,l,h,run)=>banks.push({x,z,w,l,h,run});
 const zone=(x,z)=>zones.push({x,z,r:15});
 const ring=(x,z,rx,rz)=>routes.push(Array.from({length:49},(_,i)=>[x+rx*cos(i*TAU/48),z+rz*sin(i*TAU/48)]));
 const pair=(x,z,w,l,h)=>{wall(x,z,w,l,h);wall(-x,-z,w,l,h)};
 if(id===1){
   // Two staggered glacial trenches with high passes across the ends.
   pair(38,64,9,54,19);pair(87,-36,12,65,25);pair(144,48,9,51,14);
   pair(110,143,39,8,12);pair(27,-137,11,14,16);
   for(const d of [-1,1]){
     bank(53*d,-66*d,20,44,5,16);bank(0,75*d,23,35,6,19);
     zone(116*d,8*d);zone(66*d,107*d)
   }
 }else if(id===2){
   // Smelters occupy the corners of four broad firing ramps.
   for(const i of [-1,1])for(const j of [-1,1]){
     bank(88*i,88*j,52,50,10,31);wall(155*i,154*j,11,12,23);
     wall(67*i,24*j,21,6,9);wall(21*i,124*j,6,23,14);
     zone(155*i,53*j)
   }
   ring(0,0,31,31)
 }else if(id===3){
   // Two garden loops cross in the healing plaza.
   for(const d of [-1,1]){
     ring(85*d,0,85,118);wall(86*d,0,33,34,6);
     for(const side of [-1,1]){
       wall(87*d,side*60,18,8,5);wall(145*d,139*side,17,10,9);
       bank(85*d,side*115,36,32,5,18);zone(26*d,53*side)
     }
   }
 }else if(id===4){
   // Quays along the water, market alleys and two elevated wharves.
   pair(107,48,49,10,12);pair(52,110,10,32,17);
   pair(117,133,26,14,9);pair(142,-18,15,11,16);
   pair(44,-32,11,14,10);pair(100,-94,13,17,8);
   for(const d of [-1,1]){
     bank(0,101*d,30,45,7,23);zone(99*d,84*d);zone(153*d,-94*d)
   }
 }else{
   // Split annulus with four radial transfer lanes.
   ring(0,0,52,52);ring(0,0,155,155);
   for(let j=0;j<4;j++){
     const solid=(x,z,w,l,h)=>wall(...rot(x,z,j),j%2?l:w,j%2?w:l,h);
     solid(47,99,24,10,12);solid(91,79,13,10,16);solid(105,44,10,22,9);
     solid(138,141,12,12,20);
     bank(...rot(0,102,j),j%2?35:19,j%2?19:35,5,16);
     zone(...rot(0,51,j))
   }
 }
 function surface(x,z){
   if(id===4&&W?.site===4){const lift=portLift(x,z,W.time);if(lift)return lift}
   for(const b of banks){
     const dx=x-b.x,dz=z-b.z,u=b.w-Math.abs(dx),v=b.l-Math.abs(dz);
     if(u<=0||v<=0)continue;
     const ramp=Math.min(u,v)<b.run,s=ramp?-b.h/b.run:0;
     return {y:b.h*Math.min(1,u/b.run,v/b.run),ramp,tower:-1,gx:u<v?s*Math.sign(dx):0,gz:u<v?0:s*Math.sign(dz)}
   }
   return {y:0,tower:-1,gx:0,gz:0}
 }
 function tilt(k,side){
   if(k.air)return side?0:Math.atan2(k.vy||0,Math.max(20,Math.abs(k.v)))*.55;
   const p=surface(k.x,k.z),h=k.h+(side?Math.PI/2:0);
   return Math.atan(p.gx*sin(h)+p.gz*cos(h))
 }
 // Clip the camera or shot against the same five planes as the ramp mesh.
 const bridges=id===4?[-82,82].map(x=>({x,z:0,w:20,l:10,run:20,h:0})):[],planes=banks.concat(bridges);
 function raycast(a,b){
   let hit=null;if(id===4&&W?.site===4)for(const p of bridges)p.h=6*venueBeat(4,p.x>0?1:0,W.time).lift;
   for(const p of planes){
     if(!p.h||Math.min(a.y,b.y)>p.h||Math.abs(a.x-p.x)>p.w+Math.abs(b.x-a.x)||Math.abs(a.z-p.z)>p.l+Math.abs(b.z-a.z))continue;
     let near=0,far=1;
     const clip=(u,v)=>{if(u>0&&v>0)far=-1;else if(u>0)near=Math.max(near,u/(u-v));else if(v>0)far=Math.min(far,u/(u-v))};
     clip(a.y-p.h,b.y-p.h);
     const m=p.run/p.h;
     for(const d of [-1,1]){
       clip(d*(a.x-p.x)+a.y*m-p.w,d*(b.x-p.x)+b.y*m-p.w);
       const s=p===bridges[0]||p===bridges[1]?m*.5:m;clip(d*(a.z-p.z)+a.y*s-p.l,d*(b.z-p.z)+b.y*s-p.l)
     }
     if(near>.0001&&near<=far&&(!hit||near<hit.t))hit={t:near,axis:'y',x:a.x+(b.x-a.x)*near,y:a.y+(b.y-a.y)*near,z:a.z+(b.z-a.z)*near}
   }
   return hit
 }
 const free=(p,m)=>!cover.some(v=>Math.abs(v.x-p.x)<v.w+m&&Math.abs(v.z-p.z)<v.l+m);
 const starts=GPBattleDecks.starts;
 for(const p of starts)stations.push({x:p.x+14*sin(p.h),z:p.z+14*cos(p.h),y:0,supply:2});
 for(let j=0;j<4;j++)for(let n=0;n<25;n++){
  let [x,z]=rot(18+36*(n%5),18+36*Math.floor(n/5),j),p={x,z,y:0,supply:[3,5,14,4,15,13,8,10,9,6,15,12,11,15,14][n%15]};
  if(free(p,6)&&!banks.some(b=>Math.abs(p.x-b.x)<b.w+3&&Math.abs(p.z-b.z)<b.l+3)&&!stations.some(b=>dist(b,p)<13))stations.push(p)
 }
 function face(color,...xyz){faces.push({color,points:xyz.map(([x,y,z])=>({x,y,z}))})}
 function coat(layer,color,...xyz){face(color,...xyz);faces[faces.length-1].finish=layer}
 function slab(x,z,w,l,y,h,c){
  const rim=t=>[[-w,-l],[-w,l],[w,l],[w,-l]].map(([u,v])=>[x+u,t,z+v]),a=rim(y),b=rim(h);
  coat(2,c,...b);for(let n=0;n<4;n++)coat(2,c,a[n],b[n],b[(n+1)%4],a[(n+1)%4])
 }
 for(let x=-200;x<200;x+=40)for(let z=-200;z<200;z+=40){
  const c=(x+z)%80?base:['','#2e506e','#522d3c','#304951','#19425c','#292653'][id];
  coat(0,c,[x,0,z],[x,0,z+40],[x+40,0,z+40],[x+40,0,z])
 }
 for(const sign of [-1,1]){slab(sign*202,0,2,204,0,5,tint);slab(0,sign*202,200,2,0,5,tint)}
 for(const b of cover){
  const {x,z,w,l,h}=b;
  slab(x,z,w,l,0,h,base)
 }
 // Inlaid center marks and contrasting rails painted onto the launch slopes.
 const [,inkDark,inkLight,ivory,paint,gilt]=worldStyles[id];
 const radial=(i,r,y=.046)=>[sin(i*TAU)*r,y,cos(i*TAU)*r];
 const blades=[0,6,12,5,8,8][id];
 for(let j=0;j<64;j++){
   const p=(k,r)=>radial(k/64,r);
   face(j%8?inkDark:ivory,p(j,11),p(j,12),p(j+1,12),p(j+1,11));
   if(j%4!==3)face(id===2||id===5?gilt:ivory,p(j,10.4),p(j,10.8),p(j+1,10.8),p(j+1,10.4))
 }
 for(let j=0;j<blades;j++){
   const p=(u,r)=>radial((j+u)/blades,r,.059);
   if(id===1){
     face(ivory,p(-.12,1),p(-.033,9),p(.033,9),p(.12,1));
     for(const s of [-1,1])face(ivory,p(0,4),p(s*.29,6.5),p(s*.29,7.2),p(0,5))
   }else if(id===3){
     for(const s of [-1,1])face(s<0?inkLight:ivory,p(0,1),p(s*.36,5.5),p(s*.16,9),p(0,8))
   }else{
     const tip=id===4&&j%2?6:9;
     for(const s of [-1,1])face(s<0?id===5?gilt:ivory:id===4?paint:inkDark,p(0,1),p(s*.47,3.6),p(0,tip),p(0,4))
   }
 }

 for(const b of banks){
   const rim=(r,y)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([i,j])=>[b.x+i*(b.w-r),y,b.z+j*(b.l-r)]);
   const top=rim(b.run,b.h);
   coat(1,['','#539ccb','#a74738','#439c81','#987452','#6762ac'][id],...top);
   const edge=rim(0,.035);
   for(let j=0;j<4;j++){
     const k=(j+1)%4;
     coat(1,['','#367bb4','#793640','#368276','#755641','#423881'][id],edge[j],edge[k],top[k],top[j]);
     const point=(f,u)=>edge[j].map((v,i)=>(1-f)*(v+(edge[k][i]-v)*u)+f*(top[j][i]+(top[k][i]-top[j][i])*u)+(i===1?.08:0));
     for(const u of [.08,.89]){
        face(inkDark,point(.02,u),point(.98,u),point(.98,u+.04),point(.02,u+.04));
        for(let n=0;n<7;n++){
          const f=.03+n*.137;
          face(n%2?ivory:paint,point(f,u+.04),point(f+.11,u+.04),point(f+.11,u+.07),point(f,u+.07))
        }
      }
      for(const f of [.25,.55,.85])face(id===1?inkDark:tint,point(f-.12,.36),point(f,.5),point(f-.12,.64),point(f-.1,.5));
     face(tint,point(.955,0),point(.955,1),point(1,1),point(1,0))
   }
   stations.push({x:b.x,z:b.z,y:b.h,supply:15})
 }
 for(const route of routes)for(let i=1;i<route.length;i++){
   const [x,z]=route[i-1],[X,Z]=route[i],a=Math.atan2(X-x,Z-z);
   for(const side of [-1,1]){
     const v=(x,z,r)=>[x+side*r*cos(a),.055,z-side*r*sin(a)];
     face(i%4?tint:'#fff5ba',v(x,z,9),v(x,z,9.65),v(X,Z,9.65),v(X,Z,9))
   }
 }
 // Local facade coordinates follow the four sides of each physical barrier.
 function facade(cx,cz,side,r,half,H,outer){
   const P=(u,y,d)=>standPoint(side,u,y,r+(outer?-d:d)).map((v,i)=>v+(i===0?cx:i===2?cz:0));
   const panel=(a,y,b,Y,d,c)=>face(c,P(a,y,d),P(b,y,d),P(b,Y,d),P(a,Y,d));
   function beam(a,y,b,Y,d,c){
     panel(a,y,b,Y,d,c);
     face(c,P(a,Y,d),P(b,Y,d),P(b,Y,0),P(a,Y,0));
     for(const u of [a,b])face(c,P(u,y,0),P(u,Y,0),P(u,Y,d),P(u,y,d))
   }
   const [,deep,light,cream,accent,trim]=worldStyles[id];
   const count=Math.max(1,Math.round(half*2/(outer?20:14))),span=half*2/count;
   beam(-half,.05,half,.52,.2,deep);
   beam(-half,H-.44,half,H+.02,.25,id===1?'#efffff':id===4?'#de6a47':id===5?trim:cream);
   for(let j=0;j<count;j++){
     const a=-half+j*span,b=a+span,m=(a+b)/2;
     const stripe=(u,y,U,Y,w,col,d=.15)=>face(col,P(u,y,d),P(U,Y,d),P(U,Y+w,d),P(u,y+w,d));
     if(id===1){
       beam(a,.45,a+.64,H-.35,.32,trim);
       beam(a+.64,H-1.03,b,H-.52,.28,'#784535');
       for(let k=1;k<=5;k++){
         const u=a+span*k/6,h=.65+(k*7+j*3)%5*.27;
         face(k%2?light:'#dbfaff',P(u-.4,H-1,.27),P(u+.4,H-1,.27),P(u+.06,H-1-h,.41),P(u-.05,H-1-h,.41))
       }
       stripe(a+.8,.58,b-.2,1.18,.3,light)
     }else if(id===2){
       beam(a,.42,a+1,H-.47,.38,trim);
       beam(a-.18,H-1.26,a+1.18,H-.51,.48,cream);
       const R=Math.min(span*.36,H*.34),y=H-R-1;
       panel(m-R,y*.22,m+R,y,.08,'#4e222d');
       for(let k=0;k<8;k++){
         const v=(i,s)=>P(m+R*s*cos(i*Math.PI/8),y+R*s*sin(i*Math.PI/8),.2);
         face('#4e222d',v(k,0),v(k,1),v(k+1,1),v(k+1,0));
         face(k%2?cream:trim,v(k,.98),v(k,1.16),v(k+1,1.16),v(k+1,.98))
       }
       for(let k=-2;k<=2;k++)panel(m+k*R*.32-.08,y*.22,m+k*R*.32+.08,y+R*.65,.24,'#ff9438')
     }else if(id===3){
       beam(a,.42,a+.52,H,.36,deep);
       beam(a+.52,H-.97,b,H-.55,.29,trim);
       panel(a+.75,1,b-.25,H-1.1,.08,cream);
       const cy=H*.49,R=Math.min(H*.24,span*.24);
       for(let k=0;k<5;k++){
         const petal=(i,s)=>P(m+R*s*sin(i*TAU/5),cy+R*s*cos(i*TAU/5),.16);
         face(k%2?accent:'#f07197',petal(k,0),petal(k-.42,.64),petal(k,1),petal(k+.42,.64))
       }
       for(const u of [a+1.3,b-.89])beam(u,.9,u+.19,H-1,.23,'#834136')
     }else if(id===4){
       beam(a,.42,a+.7,H,.34,'#654334');
       for(let k=0;k<4;k++)panel(a-.04,.6+k*.84,a+.74,1.02+k*.84,.38,k%2?cream:accent);
       if(outer){
         for(let k=0;k<16;k++){
           const v=(i,r)=>P(m+r*sin(i*TAU/16),2.58+r*cos(i*TAU/16),.34);
           face(k%4<2?cream:'#f45d38',v(k,1),v(k,1.65),v(k+1,1.65),v(k+1,1))
         }
       }else{
         panel(m-2.6,H*.28,m+2.6,H*.81,.12,deep);
         for(let k=0;k<6;k++)panel(m-2.4,H*(.3+.08*k),m+2.4,H*(.36+.08*k),.2,k%2?accent:'#259caa');
         beam(m-2.9,H*.23,m+2.9,H*.28,.42,cream)
       }
     }else{
       const y=H*.5;
       for(const s of [-1,1]){
         stripe(a,y,m,y+s*H*.36,.19,trim);
         stripe(m,y+s*H*.36,b,y,.19,trim)
       }
       for(let k=0;k<12;k++){
         const v=(i,r,d)=>P(m+r*sin(i*TAU/12),y+r*cos(i*TAU/12),d);
         face(k<6?'#fdf8de':'#a8bbdf',v(k,0,.55),v(k,1,.22),v(k+1,1,.22),v(k+1,0,.55));
         face(light,v(k,1.19,.18),v(k,1.36,.18),v(k+1,1.36,.18),v(k+1,1.19,.18))
       }
     }
   }
 }
 for(let s=0;s<4;s++){
   facade(0,0,s,200,200,5,true);
   for(const b of cover)facade(b.x,b.z,s,s%2?b.w:b.l,s%2?b.l:b.w,b.h,false)
 }







 for(const p of zones){
   for(let j=0;j<8;j++){
     const a=j*TAU/8,v=(u,r)=>[p.x+r*sin(u),.09,p.z+r*cos(u)];
     face(tint,v(a-.2,11),v(a,7),v(a+.2,11),v(a,9))
   }
 }
 for(const p of zones)for(let n=0;n<24;n++){
  const v=(i,r)=>[p.x+r*sin(i*TAU/24),.08,p.z+r*cos(i*TAU/24)];
  face(tint,v(n,13),v(n,15),v(n+1,15),v(n+1,13))
 }
 function presentation(time,quiet){
   // Lightweight silhouettes for the Canvas renderer.
   const out=[],t=quiet?0:time;
   for(let i=0;i<cover.length;i++){
     const b=cover[i],r=Math.min(6,b.w,b.l),h=[0,16,13,14,9,11][id];
     const pt=(u,y,v)=>({x:b.x+u,y:b.h+y,z:b.z+v});
     for(let j=0;j<5;j++){
       const a=j*TAU/5,c=a+TAU/5,s=id===1?.08:id===3?1.3:.65;
       out.push({color:j%2?tint:['','#b7ecff','#c75522','#fdc0cf','#fa865c','#767cf5'][id],points:[pt(r*cos(a),0,r*sin(a)),pt(r*cos(c),0,r*sin(c)),pt(s*r*cos(c),h,s*r*sin(c)),pt(s*r*cos(a),h,s*r*sin(a))]})
     }
     const y=h+4+2*sin(i+t*2),a=i+t;
     out.push({color:'#ffecac',points:[pt(-3*cos(a),y,-3*sin(a)),pt(0,y+3,0),pt(3*cos(a),y,3*sin(a)),pt(0,y-3,0)]})
   }
   const [,,glow,ivory]=worldStyles[id];
   for(let side=0;side<4;side++)for(const u of [-150,-50,50,150]){
     const a=t*[0,.6,3.4,1.4,1.8,.9][id]+side+u*.023;
     const p=(n,r)=>{const [x,y,z]=standPoint(side,u+r*cos(n+a),27+2*sin(a)+r*sin(n+a),212);return {x,y,z}};
     const count=[0,6,7,5,4,8][id];
     for(let j=0;j<count;j++){
       const v=j*TAU/count;
       out.push({color:j%2?glow:ivory,points:[p(v,2),p(v+.16,9),p(v+.44,8),p(v+.48,2)]})
     }
   }
   return out
 }
const locks=[];
 let lockTime,lockA,lockB;
 function setLocks(){
   if((id!==1&&id!==3)||!W||W.site!==id)return;
   const until=W.barriers;
   if(lockTime===W.time&&lockA===until?.[0]&&lockB===until?.[1])return;
   lockTime=W.time;lockA=until?.[0];lockB=until?.[1];
   locks.length=0;
   for(const g of venueLocks(id,W.time))if(g.solid){
     const h=id===1?6:6*(1-g.opening);
     locks.push({gate:g.j,x:0,z:g.z,w:10,l:1,h,lo:[-10,0,g.z-1],hi:[10,h,g.z+1]})
   }
 }
 function special(k,dt){
   if(k.down||k.air)return;
   if(id===1&&k.pod!==18&&k.pod!==16&&Math.abs(k.x)<11&&Math.abs(Math.abs(k.z)-34)<10){
     k.slide=lim(k.slide-.022*k.turn*dt*60,-.48,.48)
   }
   if(id===2)for(let i=0;i<2;i++){
     if(Math.hypot(k.x-(i?90:-90),k.z)<9&&venueBeat(id,i,W.time).live&&!k.shield&&W.time>=(k.ventUntil||0)){
        k.air=3;k.vy=14;k.v*=.68;k.battleLaunch=true;k.ventUntil=W.time+3.1
     }
   }
 }
 function resolve(k,prev){setLocks();
  let x=lim(prev.x,-198.19,198.19),z=lim(prev.z,-198.19,198.19),dx=k.x-prev.x,dz=k.z-prev.z;
  // A delayed snapshot may place the kart inside a newly closed gate.
  for(const b of locks){
   if(Math.abs(x)<11.8&&Math.abs(z-b.z)<2.8){
    if(11.8-Math.abs(x)<2.8-Math.abs(z-b.z))x=(Math.sign(x)||1)*11.81;
    else z=b.z+(Math.sign(z-b.z)||Math.sign(dz)||1)*2.81
   }
  }
  const steps=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/1.2));
  for(let i=0;i<steps;i++)for(const axis of [0,1]){
   const X=x+(axis?0:dx/steps),Z=z+(axis?dz/steps:0);
   if(Math.max(Math.abs(X),Math.abs(Z))<198.2&&!locks.some(b=>Math.abs(X-b.x)<11.8&&Math.abs(Z-b.z)<2.8)&&free({x:X,z:Z},1.8)){x=X;z=Z}
   else{k.battleBlocked=true;k.battleNormalX=axis?0:-Math.sign(dx);k.battleNormalZ=axis?-Math.sign(dz):0}
  }
  k.x=x;k.z=z;if(!k.air)k.airY=k.battleY=surface(x,z).y
 }
 function update(k,dt,prev){
  k.battleBlocked=false;resolve(k,prev);k.battlePad=Math.max(0,k.battlePad-dt);
  const ground=surface(k.x,k.z).y;
  if(k.air){k.vy-=(id===5&&k.battlePad>0?22:34)*dt;k.battleY=Math.max(ground,k.battleY+dt*k.vy);if(k.battleY<=ground){k.air=k.vy=0;k.battleLanded=true}}
  else k.battleY=ground;
  k.airY=k.battleY;special(k,dt);k.coating=lim((k.coating||0)+dt*(!k.air&&Math.abs(k.v)>14?.29:-.37),0,1);
  const inZone=zones.some(p=>dist(k,p)<p.r);
  if(id===5&&!inZone)k.onLaunchPad=false;
  if(!k.air&&inZone){
   if(id===1)k.v*=Math.exp(-.75*dt);
   if(id===2&&!k.battlePad){k.boost=1.15;k.battlePad=2}
   if(id===3&&!(W.rule===6&&k.slot===11))k.hp=Math.min(100,k.hp+Math.min(100-k.hp,Math.floor(W.time*6)-Math.floor((W.time-dt)*6)));
   if(id===4)k.v*=Math.exp(-1.4*dt);
   if(id===5&&!k.battlePad&&!k.onLaunchPad){k.onLaunchPad=true;k.air=3;k.vy=22;k.battleLaunch=true;k.battlePad=2}
  }
 }
 function goal(k,foe,time){setLocks();
  const task=objectiveGoal(k),p=task||foe||stations[k.slot],d=dist(k,p);
  if(d<5&&!task)return stations[(k.slot*5+Math.floor(time/3))%stations.length];
  const angle0=angle(k,p);
  for(let j=0;j<=12;j++){
   const h=angle0+(j%2?1:-1)*Math.ceil(j/2)*.46*(k.slot%2?1:-1);
   let end;for(let l=3;l<=24;l+=3){end={x:k.x+sin(h)*l,z:k.z+cos(h)*l};if(locks.some(b=>Math.abs(end.x)<12.3&&Math.abs(end.z-b.z)<3.3)||!free(end,2.3)||Math.max(Math.abs(end.x),Math.abs(end.z))>198){end=null;break}if(l>=d&&j===0)return p}
   if(end)return end
  }return {x:0,z:0}
 }
 return {...GPBattleDecks,boxes:stations,towers:[],pads:[],patches:[],cover,locks,setLocks,zones,starts,resolve,update,goal,
 banks,surface,roll:k=>tilt(k,true),pitch:k=>tilt(k,false),danceY:()=>0,danceTiles:()=>[],presentation,raycast,
 shotBlocked:s=>Math.max(Math.abs(s.x),Math.abs(s.z))>=200||s.y<surface(s.x,s.z).y||cover.some(b=>s.y<=b.h&&Math.abs(s.x-b.x)<b.w&&Math.abs(s.z-b.z)<b.l),
 faces:()=>faces,mesh:({quad,finish})=>{for(const f of faces){
    const [a,b,c,d]=f.points.map(p=>[p.x,p.y,p.z]);
    const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=d[0]-a[0],v=d[1]-a[1],w=d[2]-a[2];
    const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u,L=Math.hypot(nx,ny,nz)||1;
    const sign=ny<0?-1:1,normal=[sign*nx/L,Math.abs(ny)/L,sign*nz/L];if(f.finish!=null&&finish)finish(a,b,c,d,normal,f.finish);else quad(a,b,c,d,f.color,normal)
   }}}
}
let previousLeader=-1,leaderTime=-10,leaderClock=-10;
let stadiumVisual={time:0,crowdTime:0,quiet:true,levels:{bass:0,mid:0,treble:0,active:false},beams:[]};
const names=['Whisker','Luna','Onyx','Clover','Nimbus','Mochi','Saffron','Domino'],cars=['Comet','Moon Skiff','Volt','Honeybee','Glacier','Ribbon','Copper GT','Midnight'],courses=['Clocktower Run','Petal Switchback','Tideport Loop','Amethyst Hollow','Foundry Rush','Sphinx Dunes','Frostbell Pass','Sporewood Trail','Beacon Headland','Neon Crossing','Cloud Citadel','Orbit Gardens'],items=['Turbo','Shield','Pulse','Seeker','Slick','Triple','Nova','Magnet','Rocket','Frost'],colors=['#58bea1','#f192b2','#39bcc3','#a883ed','#f58244','#edbe63','#abddff','#97c95c','#75a4c6','#ee62cf','#ffbd84','#8186ff'];
const TAU=Math.PI*2,cos=Math.cos,sin=Math.sin,lim=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),angle=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),wrap=a=>Math.atan2(sin(a),cos(a));let N=120;
const MPH=.44704,MAX=340*MPH,cruise=ch=>handling[ch].mph*MPH;
let mapScale=.035,path=[],boxes=[],W,grid=[],me=0,settings,points=[],round=0;
const districts=[["Bell District","Windup Works","Butter Market","Jubilee Midway","Tram Square"],["Blossom Bank","Shrine Steps","Kite Festival","Tea Lane","Koi Crossing"],["Regatta Row","Rigger’s Dock","Coral Parade","Surf Beach","Catch Market"],["Geode Gallery","Prospector Line","Glow Grotto","Prism Studio","Crown Vault"],["Pouring Hall","Hammer Yard","Drive Works","Assembly Line","Dragon Stack"],["Sun Court","Oasis Bend","Spice Caravan","Fossil Camp","Royal Tomb"],["Rime Forest","Chalet Square","Ski Depot","Winter Fair","Ice Pavilion"],["Mushroom Ring","Acorn Hamlet","Dew Meadow","Beetle Parade","Honey Hollow"],["Lantern Point","Rescue Yard","Basalt Bluff","Weather Station","Keeper’s Cove"],["Marquee Mile","Token Alley","Midnight Market","Maglev Depot","Remix Plaza"],["Crown Terrace","Airship Docks","Rainbow Pasture","Choir Court","Sky Post"],["Lens Ridge","Launch Yard","Planet Walk","Alien Arboretum","Seed Station"],["Trophy Terrace","Cheer Section","Snack Stands","Broadcast Deck","Captain’s Stand"]];
const artPath=id=>'assets/gp-decor/venue-'+id+'.webp';
let scenery=[];
// Plan scenery in metres so long straights receive the same attention as bends.
const gardens=[
 ['#689987','#efb452','#813d48'],['#94ae88','#ffa8c3','#b64b61'],['#58afa9','#ffcd63','#197588'],
 ['#625083','#bc8fff','#614294'],['#855350','#ff943c','#874439'],['#deb37d','#ffc863','#b47845'],
 ['#bcd7e8','#efffff','#498698'],['#719966','#ff8560','#a34453'],['#72949d','#f47655','#365c75'],
 ['#4d426a','#55ffed','#a645b3'],['#b4b5d6','#ffe098','#827cb3'],['#564877','#9cf6ff','#a869eb']];
let exhibits=[];

// Shared neighborhood models. Reserve the full roof footprint plus camera clearance.
// Masonry, roof, metalwork and atmospheric haze for each venue.
const cityColors=[
 ['#467383','#30485d','#e8ac54','#f1d5ba'],['#cc899f','#673955','#ffd18f','#f5cfe0'],
 ['#729fa2','#254e66','#ff956b','#c4e8e6'],['#9079ab','#493b65','#a5f2e4','#d5ccf0'],
 ['#71808e','#384456','#f4a064','#e7ccbc'],['#d6ad76','#387f83','#ffcf73','#f3dfba'],
 ['#839caf','#465978','#ffca82','#d6ebf5'],['#879573','#483a55','#ed98ad','#d1e2ca'],
 ['#98a3ac','#36475e','#ef8568','#cadce6'],['#67648a','#35354f','#72efe4','#b9b9de'],
 ['#aba4c5','#635888','#f4cc79','#e2dbef'],['#74899c','#353c61','#88e4be','#c9d5eb'],
 ['#889da3','#384e69','#efb373','#d2e5f1']
];
const shopSign=['clock','fan','pennants','gem','hammerSign','spiceLamp','flake','cap','buoy','bolt','crown','orbit'];
function placeShops(id){
 for(let zone=0;zone<8;zone++){
   const end=Math.floor((zone+1)*N/8);
   for(let i=Math.floor(zone*N/8);i<end;i+=2){
     const p=path[i];if(p.type||p.magnet)continue;
     const side=zone%2?1:-1,h=p.h+side*Math.PI/2;
     const site=offset(p,side*(13.5*p.width+19));
     if(!clearSite(site,10)||exhibits.some(e=>dist(site,e)<10+e.r)||scenery.some(o=>dist(site,o)<10+o.ht*.5))continue;
     exhibits.push({...site,kind:'shop',size:12,r:10,i,h,seed:zone});
     const anchor=offset({...site,h},5.7);
     venueScene.pieces.push({...anchor,y:13,h,kind:'shop-'+shopSign[id],phase:zone*.93});
     break;
   }
 }
}
// Small trackside scenes repeat the local materials and silhouettes across all five districts.
function placePromenade(id){
 const put=(kind,p,h,phase)=>venueScene.pieces.push({...p,y:0,kind,h,phase});
 for(const cut of shortcuts){
   const p=path[cut.start],mouth=cut.pts[0];
   const side=Math.sign((mouth.x-p.x)*cos(p.h)-(mouth.z-p.z)*sin(p.h))||1;
   for(const step of [0,2]){
     const a=path[(cut.start-step+N)%N],site=offset(a,side*(13.5*a.width+3.8));
     if(clearSite(site,2.1))put('fork:'+id+':'+side,site,a.h,step);
   }
 }
 for(let district=0;district<5;district++){
   let count=0;
   for(let i=Math.floor(district*N/5);i<Math.floor((district+1)*N/5)&&count<9;i+=2){
     const a=path[i];if(a.type==='loop'||a.type==='screw'||a.type==='tunnel')continue;
     const side=(count+district)%2?1:-1,site=offset(a,side*(13.5*a.width+8+(i%3)*3));
     if(!clearSite(site,4)||exhibits.some(o=>dist(o,site)<o.r+4)||scenery.some(o=>dist(o,site)<o.ht*.5+4))continue;
     put('promenade:'+id+':'+(count%2),site,a.h+side*.30,count*.7);
     count++;i+=4;
   }
 }
}
// Keep a fan of open sightlines through the skyline approaching the magnet.
function masksGiant(o){
 const a=loopStage?.site;
 if(!a||dist(o,a)>1010)return false;
 for(let i=0;i<=13;i+=2){
   const p=path[trackIndex(loopStage.first-i)],dx=a.x-p.x,dz=a.z-p.z;
   const f=((o.x-p.x)*dx+(o.z-p.z)*dz)/(dx*dx+dz*dz);
   if(f>0&&f<1.08&&Math.hypot(o.x-p.x-f*dx,o.z-p.z-f*dz)<29+f*158)return true
 }
 return false
}
function cityLots(){
 let sites=new Map(),id=W.bowl?12:W.id;
 for(let a of path)for(let side of [-1,1])for(let d of [49,85,124,165,208]){
 let o=offset(a,d*side),u=Math.round(o.x/40),v=Math.round(o.z/40),key=u+','+v;
 if(sites.has(key))continue;
 let h=(Math.imul(u,73856093)^Math.imul(v,19349663)^Math.imul(id+1,83492791))>>>0;
 sites.set(key,{x:u*40+(h%5)-2,z:v*40+((h>>>4)%5)-2,t:(h>>>8)%12,angle:(h%4)*Math.PI/2});
 }
 return [...sites.values()].filter(o=>(!W.bowl||Math.max(Math.abs(o.x),Math.abs(o.z))>140*GPStadium.scale+32)&&clearSite(o,30)&&!masksGiant(o)&&!exhibits.some(e=>dist(e,o)<24));
}
// Static road envelopes for scenery placement. Keep the exact segment test
// after broad-phase rejection so intersections and alternate routes agree.
let siteIndex=null;
function indexRoads(){
 const cells=new Map();
 const add=(a,b,pad)=>{
   const dx=b.x-a.x,dz=b.z-a.z,seg={a,dx,dz,pad,len:dx*dx+dz*dz||1};
   for(let x=Math.floor((Math.min(a.x,b.x)-pad)/64);x<=Math.floor((Math.max(a.x,b.x)+pad)/64);x++)
   for(let z=Math.floor((Math.min(a.z,b.z)-pad)/64);z<=Math.floor((Math.max(a.z,b.z)+pad)/64);z++){
     const key=x*65536+z;
     if(!cells.has(key))cells.set(key,[]);
     cells.get(key).push(seg)
   }
 };
 for(let i=0;i<N;i++){const a=path[i],b=path[(i+1)%N];add(a,b,13.5*Math.max(a.width||1,b.width||1))}
 for(const c of shortcuts)for(let i=1;i<c.pts.length;i++)add(c.pts[i-1],c.pts[i],Math.max(c.pts[i-1].roadHalf,c.pts[i].roadHalf));
 siteIndex={path,cells}
}
function supporterSites(id,c){
 // Space the terraces by distance along the outside curb, not by path index.
 const rail=[];let length=0,centre=0;
 for(let i=c.a;i<=c.b;i++){
  const p=path[i],radius=13.5*p.width,edge=offset(p,c.side*radius*cos(p.bank||0));
  const v={...offset(p,c.side*(radius+10.6)),edge,h:p.h,rise:(p.y||0)+radius*c.side*sin(p.bank||0)};
  if(rail.length)length+=dist(v,rail[rail.length-1]);
  v.m=length;rail.push(v);
  if(i===c.j)centre=length
 }
 const seats=[],spacing=9.8;
 centre=lim(centre,spacing*4.5+2,length-spacing*4.5-2);
 for(let n=-1;n<=8;n++){
  const at=centre+(n-3.5)*spacing,i=Math.max(1,rail.findIndex(p=>p.m>=at)),a=rail[i-1],b=rail[i],u=(at-a.m)/(b.m-a.m);
  const mix=(v,w)=>v+(w-v)*u,point=(a,b)=>({x:mix(a.x,b.x),z:mix(a.z,b.z)});
  const h=a.h+wrap(b.h-a.h)*u;
  const o={...point(a,b),edge:point(a.edge,b.edge),rise:mix(a.rise,b.rise),index:n,h:h+c.side*1.105,
   driver:n<0||n>7?-1:(id+c.num*3+n*[1,3,7,5][(id+c.num)%4])%8};
  seats.push(o)
 }
 c.seats=seats;c.fans=seats.filter(o=>o.driver>=0);
 c.signs=[];
 for(let j=c.inlet-6;j>=Math.max(c.a+1,c.inlet-18);j-=5){
  const p=path[j],side=c.side,radius=13.5*p.width;
  const o={...offset(p,side*(radius+6)),h:p.h+side*.22,rise:p.y||0};
  if(seats.every(q=>dist(o,q)>11)&&roadRoom(o,4.7))c.signs.push(o)
 }
 if(!c.signs.length)for(let j=c.inlet-5;j>c.a;j--){
  const p=path[j],o={...offset(p,-c.side*(13.5*p.width+7)),h:p.h-c.side*.27,rise:p.y||0};
  if(roadRoom(o,4.8)){c.signs.push(o);break}
 }
}
function crowdClear(o,r){
 return courseTurns.every(c=>c.seats.every(q=>dist(o,q)>r+6.5)&&c.signs.every(q=>dist(o,q)>r+5))
}
function terraceVolume(k){
 let gain=0;
 for(const c of courseTurns)gain=Math.max(gain,ease01(1-dist(k,path[c.j])/115));
 return gain*(k.driftSide?.133:.097)
}
function clearSite(o,r){
 if(!crowdClear(o,r))return false;
 if(venueScene.pieces.some(p=>!(o.kind==='shop'&&p.kind.startsWith('shop-')&&p.phase===o.seed*.93)&&dist(o,p)<r+({ship:40,planet:18,cherry:9,elderCap:10}[p.kind]||6)))return false;
 return roadRoom(o,r)
}
function roadRoom(o,r){
 if(!siteIndex||siteIndex.path!==path)indexRoads();
 for(let x=Math.floor((o.x-r)/64);x<=Math.floor((o.x+r)/64);x++)
 for(let z=Math.floor((o.z-r)/64);z<=Math.floor((o.z+r)/64);z++){
   const list=siteIndex.cells.get(x*65536+z);if(!list)continue;
   for(const s of list){
     const dx=o.x-s.a.x,dz=o.z-s.a.z,t=lim((dx*s.dx+dz*s.dz)/s.len,0,1);
     if((dx-t*s.dx)**2+(dz-t*s.dz)**2<(s.pad+r)**2)return false
   }
 }
 return true;
}
function landscape(id,bowl){
 exhibits=[];if(bowl)return;let meters=0,beat=0;
 for(let i=0;i<N;i++){let p=path[i];meters+=dist(p,path[(i+1)%N]);if(meters<28||p.type==='loop')continue;meters=0;
 let seed=(i*47+id*23)%71,side=beat%2?1:-1;
 function add(kind,d,size,r){
   const base=13.5*p.width+r+Math.max(2,Math.abs(d)-r-15);
   for(const gap of [0,12,27,45]){
     const site=offset(p,Math.sign(d)*(base+gap));
     if(!clearSite(site,r)||exhibits.some(o=>dist(site,o)<r+o.r))continue;
     exhibits.push({...site,kind,size,i,seed,r});break
   }
 }
 add('garden',side*(21+seed%10),.76+seed%8*.095,6.7);
 if(beat%3===1)add('lamp',-side*16,1,1.4);
 if(beat%9===2)add('hall',-side*(43+seed%9),34+seed%15,24);
 if(beat%4===0)add('garden',-side*37,1.45,8);
 beat++}
}
function decorate(id,bowl){
 scenery=[];
 for(let zone=0;zone<5;zone++){
  let style=(id*3+zone)%5,beats=[[0,3,7,12,17,21],[0,5,7,13,16,21],[1,4,10,13,19,22],[0,3,6,14,17,20],[1,6,9,12,15,21]][style];
  for(let j=0;j<6;j++){
   let tile=zone*6+j,index=Math.ceil((zone*24+beats[j])*N/120),p=path[index],side=bowl?1:((j+zone+id)%2?1:-1);
   let size=bowl?(j===0?12:7):[16,8,11,9,12,8][j]*(.92+.06*((id+j)%4));
   function put(at,lane,ht,tile){scenery.push({...offset(path[at%N],lane),ht,tile,index:at%N})}
   put(index,side*(bowl?9:16+size*.5),size,tile);
   if(!bowl){
    // Pair small exhibits across the road and stagger a second row of larger landmarks.
    let partner=zone*6+(j+2+style%3)%6;
    put(index+5,-side*(17+(j%3)),6+(j+style)%4,partner);
    if((j+style)%2===0)put(index+3,side*(32+style),15+style,zone*6+(j+4)%6);
   }
  }
 }
}
// Lateral control points in metres, roof profile, and launch sweep per venue.
const profiles=[
 [[0,13,-12,6,0],.62,3],[[0,-19,-12,14,0],1.15,-4],[[0,9,22,-6,0],.44,2],
 [[0,-12,16,-9,0],1.65,-2],[[0,16,16,-14,0],.36,4],[[0,5,-22,-12,0],1.4,-3],
 [[0,-19,4,17,0],1.85,2.5],[[0,16,-6,-19,0],.82,-4.5],[[0,-8,-18,18,0],.54,3.5],
 [[0,15,-16,12,0],.30,-1.5],[[0,-6,21,13,0],1.25,4.5],[[0,-16,17,5,0],.97,-3.5]];
function sweep(id,t){
 let pts=profiles[id][0],j=Math.min(3,Math.floor(t*4)),u=t*4-j,a=pts[j],b=pts[j+1],m=j?(b-pts[j-1])*.5:0,n=j<3?(pts[j+2]-a)*.5:0;
 return a+(m+(3*(b-a)-2*m-n+(2*(a-b)+m+n)*u)*u)*u;
}
// Width is expressed as a fraction of the original 24-metre driving surface.
const turnPlans=[
 [1.22,[0,47,-15,0],[0,-84,-46,0]], [.88,[0,-65,54,0],[0,40,-76,0]],
 [1.38,[0,75,42,0],[0,-46,64,0]], [.84,[0,-41,76,0],[0,72,29,0]],
 [1.18,[0,90,-38,0],[0,-51,-86,0]], [1.42,[0,-102,-53,0],[0,44,91,0]],
 [.86,[0,51,-83,0],[0,-64,35,0]], [.93,[0,-54,73,0],[0,81,-45,0]],
 [1.05,[0,92,32,0],[0,-84,38,0]], [1.27,[0,-77,43,0],[0,37,-91,0]],
 [1.12,[0,45,88,0],[0,-63,-96,0]], [1.32,[0,-88,58,0],[0,104,-37,0]]
];
// Each circuit has its own pavement, shoulder, curb paint and inlaid markings.
const roadFinishes=[
 ['#735249','#583d38','#e0ad65','brick'], ['#685866','#544753','#ed9db6','petal'],
 ['#69777a','#485762','#f0c988','plank'], ['#52476a','#413858','#c3a0f0','diamond'],
 ['#565964','#3e414c','#ed9862','plate'], ['#aa8055','#8b6644','#f9d38a','sand'],
 ['#70869b','#536b82','#d9f4ff','ice'], ['#625e49','#444a38','#a7cb78','leaf'],
 ['#565e70','#3e495a','#f4af79','beacon'], ['#383752','#2c2a46','#88edf0','neon'],
 ['#777592','#5f5b77','#eddaab','tile'], ['#4c526e','#363d58','#b4c6f2','orbit']
];
// A ten-metre repeat shared by the mesh and software renderers. Only the active
// venue's two tiles are retained. Seams and relief use subdued values under race markings.
let floorVenue=-1,floorTiles=[];
function floorTile(id,cut){
 if(floorVenue!==id){floorTiles=[];floorVenue=id}
 const resolution=detail>=2?2:1,slot=Number(cut)+2*(resolution-1);if(floorTiles[slot])return floorTiles[slot];
 const c=document.createElement('canvas');c.width=c.height=256*resolution;
 const g=c.getContext('2d'),[base,edge,accent]=roadFinishes[id];g.scale(resolution,resolution);
 let seed=97531+id*83+slot*59;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const fill=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
 const line=(pts,color,width=1)=>{g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.strokeStyle=color;g.lineWidth=width;g.stroke()};
 const poly=(pts,color)=>{g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.closePath();g.fillStyle=color;g.fill()};
 const seam='rgba(13,17,28,.44)',shine='rgba(255,246,223,.22)';
 fill(0,0,256,256,cut?edge:base);
 const style=(cut?['grate','basket','timber','facet','tread','star','ice','timber','brick','circuit','star','hex']:
 ['brick','slate','timber','facet','plate','sand','ice','root','slate','circuit','marble','hex'])[id];
 if(style==='brick'||style==='slate'||style==='marble'){
   const w=style==='brick'?64:128,h=style==='marble'?64:32;
   for(let y=0;y<256;y+=h)for(let x=-(y/h%2)*w/2;x<256;x+=w){
     fill(x+1,y+1,w-2,h-2,'rgba(255,238,218,'+(.02+rand()*.08)+')');
     line([[x,y+h],[x,y],[x+w,y]],seam,2);line([[x+2,y+h-2],[x+2,y+2],[x+w-2,y+2]],shine);
     if(style==='marble')line([[x+8,y+32],[x+36,y+26],[x+53,y+12],[x+80,y+7]],'rgba(244,232,255,.14)',1.4);
   }
 }else if(style==='timber'||style==='root'){
   for(let x=0;x<256;x+=32){
     fill(x,0,32,256,'rgba(255,208,147,'+(.03+rand()*.11)+')');fill(x,0,2,256,seam);
     const joint=32+(x*3)%192;fill(x,joint,32,2,seam);
     for(let n=0;n<5;n++){const xx=x+5+n*5;line(Array.from({length:17},(_,j)=>[xx+2*Math.sin(j*Math.PI/8+n),j*16]),'rgba(34,27,30,.19)')}
     for(const dx of [5,25])fill(x+dx,joint+4,2,2,seam);
   }
   if(style==='root')for(let j=0;j<4;j++){const x=18+j*64;poly([[x,118],[x+6,103],[x+4,92],[x-4,109]],'rgba(145,172,96,.24)')}
 }else if(style==='plate'||style==='tread'||style==='grate'){
   for(let x=0;x<256;x+=64)for(let y=0;y<256;y+=64){
     line([[x,y+64],[x,y],[x+64,y]],seam,2);
     for(const u of [5,57])for(const v of [5,57]){fill(x+u,y+v,3,3,seam);fill(x+u,y+v,2,1,shine)}
     if(style==='plate')continue;
     for(let n=0;n<4;n++)for(let m=0;m<3;m++){const a=x+9+12*n,b=y+10+16*m;
       if(style==='grate'){fill(a,b,6,11,seam);fill(a,b+11,6,1,shine)}
       else{line([[a,b+6],[a+6,b]],shine,2.3);line([[a+1,b+7],[a+7,b+1]],seam)}}
   }
 }else if(style==='hex'||style==='facet'||style==='star'||style==='basket'){
   for(let y=-32;y<288;y+=32)for(let x=-32;x<288;x+=32){
     if(style==='hex'){if((x/32+y/32)%2)continue;line([[x-11,y-16],[x+11,y-16],[x+21,y],[x+11,y+16],[x-11,y+16],[x-21,y],[x-11,y-16]],shine)}
     else if(style==='star'){poly([[x+16,y+3],[x+19,y+13],[x+29,y+16],[x+19,y+19],[x+16,y+29],[x+13,y+19],[x+3,y+16],[x+13,y+13]],'rgba(240,206,139,.23)')}
     else if(style==='basket'){for(let n=0;n<4;n++){let a=n*8;line((x/32+y/32)%2?[[x+a,y],[x+a,y+32]]:[[x,y+a],[x+32,y+a]],shine)}}
     else{poly([[x,y],[x+32,y],[x+16,y+32]],'rgba(184,166,238,'+(.03+rand()*.16)+')');line([[x,y],[x+16,y+32],[x+32,y]],'rgba(222,201,255,.14)')}
   }
 }else if(style==='circuit'){
   for(let i=0;i<4;i++){let x=8+i*64;line([[x,0],[x,76],[x+16,92],[x+16,170],[x,186],[x,256]],seam,4);
     line([[x,0],[x,76],[x+16,92],[x+16,170],[x,186],[x,256]],i%2?'rgba(135,232,241,.27)':'rgba(193,125,225,.26)',1.3);fill(x+13,123,6,6,accent)}
 }else{
   for(let n=0;n<(style==='ice'?18:30);n++){let x=rand()*256,y=rand()*256;
     const pts=Array.from({length:17},(_,j)=>[x+j*5,y+(style==='ice'?-j*.9:Math.sin(j*.31)*3)]);
     for(const shift of [-256,0])line(pts.map(([a,b])=>[a+shift,b]),style==='ice'?'rgba(216,247,255,.25)':'rgba(246,209,154,.19)',1.2)}
 }
 for(let n=0;n<4200;n++)fill(rand()*256,rand()*256,1+rand(),1,rand()<.5?'rgba(255,254,241,.09)':'rgba(19,20,27,.10)');
 if(cut){
   const rim=g.createLinearGradient(0,0,256,0);
   for(const [u,alpha] of [[0,.7],[.07,.18],[.25,0],[.75,0],[.93,.18],[1,.7]])rim.addColorStop(u,'rgba(13,23,50,'+alpha+')');
   fill(0,0,256,256,rim);
   for(const side of [0,1]){
     g.save();if(side){g.translate(256,0);g.scale(-1,1)}
     fill(7,0,2,256,shine);fill(10,0,1,256,seam);
     for(let y=0;y<256;y+=64){
       poly([[12,y+4],[17,y+12],[17,y+40],[12,y+32]],accent);
       line([[12,y+7],[12,y+30]],'#fcffe7',1.4);
       poly([[12,y+40],[17,y+48],[17,y+56],[12,y+48]],shine);
     }
     g.restore();
   }
 }
 // Overlapping rubber lines and scattered aggregate, wrapped at the tile ends.
 for(let i=0;i<4;i++){
   const x=[62,86,170,194][i];
   for(let j=0;j<9;j++){
     const xx=x+j*.95,p=rand()*TAU;
     line(Array.from({length:33},(_,k)=>[xx+1.6*sin(p+k*TAU/32),k*8]),'rgba(11,17,29,.10)',.9)
   }
 }
 for(let i=0;i<1700;i++)fill(rand()*256,rand()*256,.75,1.4,i%2?'#fff3d521':'#16183131');
 if(resolution===2)for(let i=0;i<7000;i++)fill(rand()*256,rand()*256,.5,.5,i%2?'#ffffff16':'#1110201c');
 floorTiles[slot]=c;return c;
}
// Base, sunlit relief, scatter and border colors for the landscape beyond each circuit.
const surroundings=[
 ['#67645a','#a69c80','#c59e59','#5b574c'], // clockworks courtyard setts
 ['#536d50','#94a977','#edb2bc','#6d6261'], // orchard moss and fallen petals
 ['#a18c70','#d9c6a1','#bbdee0','#706f66'], // tidal sand, pebbles and shells
 ['#514c60','#8a7894','#b9a4da','#514557'], // fractured mineral shale
 ['#605b57','#978778','#bb8662','#574c48'], // cinder yard and iron plates
 ['#ad885c','#e7c286','#be915f','#846747'], // wind-rippled desert
 ['#a4bdcb','#e4eef2','#a6b8b9','#788b98'], // wind-packed alpine snow
 ['#516448','#919267','#c69565','#595645'], // woodland moss and leaf litter
 ['#676a72','#a3a8a8','#b8b4a4','#5b6067'], // storm-worn coastal slate
 ['#494a61','#77758d','#688d98','#454051'], // transit plaza paving
 ['#9c98a5','#d1c9cb','#c4ab76','#847785'], // pale palace courtyard
 ['#565f6d','#8d989a','#7fb4a6','#4d5962']  // observatory terrace panels
];
let groundCanvas,groundVenue=-1;
function terrainTile(id){
 if(groundVenue===id)return groundCanvas;
 const size=256,c=document.createElement('canvas');c.width=c.height=size;
 const ctx=c.getContext('2d'),[base,light,detail]=surroundings[id],im=ctx.createImageData(size,size);
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lo=rgb(base),hi=rgb(light);
 let seed=(id+1)*9479;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const field=n=>({n,data:Array.from({length:n*n},rand)}),cloud=field(4),patch=field(16),grit=field(64);
 function noise(f,x,y){
   const {n,data}=f,X=x*n/size,Y=y*n/size,i=Math.floor(X),j=Math.floor(Y);
   let u=X-i,v=Y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);
   const at=(a,b)=>data[((j+b)%n)*n+(i+a)%n];
   return (at(0,0)*(1-u)+at(1,0)*u)*(1-v)+(at(0,1)*(1-u)+at(1,1)*u)*v;
 }
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const broad=noise(cloud,x,y),small=noise(patch,x,y),fine=noise(grit,x,y);
   let blend=.42*broad+.24*small+.12*fine+.11*rand();
   if(id===2||id===5||id===6){const phase=TAU*(y*(id===6?4:9)/size+x*2/size+.5*broad);
     blend+=Math.pow(.5+.5*sin(phase),4)*(id===6?.18:.14)}
   const k=(y*size+x)*4;
   for(let j=0;j<3;j++)im.data[k+j]=lo[j]+(hi[j]-lo[j])*blend;
   im.data[k+3]=255;
 }
 ctx.putImageData(im,0,0);
 const stroke=(pts,col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(...pts[0]);for(const p of pts.slice(1))ctx.lineTo(...p);ctx.stroke()};
 const oval=(x,y,rx,ry,turn,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,rx,ry,turn,0,TAU);ctx.fill()};
 // Wrap motifs at the edges so the tile repeats continuously on both axes.
 const scatter=(count,margin,paint)=>{for(let i=0;i<count;i++){const x=rand()*size,y=rand()*size,t=rand(),a=rand()*TAU;
   for(const dx of [0,...(x<margin?[size]:x>size-margin?[-size]:[])])for(const dy of [0,...(y<margin?[size]:y>size-margin?[-size]:[])])paint(x+dx,y+dy,t,a)}};
 if([0,4,9,10,11].includes(id)){
   const w=id===0?32:id===9?64:128,h=id===0?16:id===10?64:32;
   for(let row=-1;row<=size/h;row++){
     const y=row*h,shift=(id===0||id===10)?(row&1)*w*.5:0;
     for(let x=-w+shift;x<size;x+=w){
       stroke([[x,y+h],[x,y],[x+w,y]],'rgba(24,25,34,.45)',2);
       stroke([[x+2,y+h-2],[x+2,y+2],[x+w-2,y+2]],'rgba(250,238,211,.22)',1);
       if(id===4){for(let u of [5,w-6])oval(x+u,y+5,1.7,1.7,0,'#51483e')}
       if(id===9||id===11)stroke([[x+6,y+6],[x+w*.32,y+6],[x+w*.32+4,y+10]],detail,1.4);
       if(id===10){ctx.fillStyle=detail;ctx.fillRect(x+5,y+5,3,3)}
     }
   }
 }
 if(id===1||id===7)scatter(270,8,(x,y,t,a)=>{
   stroke([[x-2,y+3],[x,y],[x+2,y-2]],t<.5?'#566649':'#819365',1);
   if(t>.76){oval(x,y+1,3,1.4,a,'rgba(40,42,36,.28)');oval(x,y,2.8,1.3,a,detail);stroke([[x-1,y+1],[x+1,y-1]],'rgba(255,235,200,.45)',.8)}
 });
 else if(id===3||id===8)scatter(125,10,(x,y,t,a)=>{
   ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=t>.8?detail:base;ctx.beginPath();ctx.moveTo(-5,0);ctx.lineTo(-1,-2-t);ctx.lineTo(6,0);ctx.lineTo(1,2);ctx.closePath();ctx.fill();stroke([[-5,0],[-1,-2-t],[4,-.4]],light,1);ctx.restore()
 });
 else scatter(id===2?110:80,7,(x,y,t,a)=>{
   oval(x+.7,y+1,1.5+t*1.8,.8+t,a,'rgba(30,33,38,.25)');
   oval(x,y,1.5+t*1.8,.8+t,a,t>.83?detail:light);
   if(id===2&&t>.72){stroke([[x-2,y],[x,y-1],[x+2,y]],'#f1e1c4',1)}
 });
 groundVenue=id;groundCanvas=c;return c;
}
function roadDetails(id,i,segment,mark){
 const [,edge,ink,style]=roadFinishes[id];


  if(segment.brakeMark)for(const s of [-1,1]){
   const tone=segment.brakeMark>100?'#ffdb58':'#ff593f';
   mark(.17,.34,s*7.9,s*11.7,tone);mark(.35,.41,s*7.9,s*11.7,'#fff8db')
  }
 if(segment.bend!=null){
 const c=courseTurns[segment.bend];
  if(segment.load>.1)for(const s of [-1,1]){
   mark(.01,.99,s*10.85,s*11.88,(i+c.num)%2?'#fff8df':s===c.side?'#ff6438':ink);
   mark(.01,.99,s*10.58,s*10.8,'#ffca4e')
  }
 }
 if(segment.gridSlot!=null){
   const lane=gridLane(segment.gridSlot);
   mark(0,.08,lane-1.25,lane+1.25,'#f9f3db');
   for(const d of [-1.25,1.1])mark(0,.46,lane+d,lane+d+.15,'#f9f3db');
 }
 if(segment.type||segment.gridZone)return;
 for(const side of [-1,1]){
   const band=(from,to,left,right,color)=>mark(from,to,side*left,side*right,color);
   if(style==='brick'||style==='tile'||style==='plank'||style==='plate'){
     band(.04,.07,0,11.5,edge);
     if(style!=='plank')band(.07,.95,i%2?4:7,(i%2?4:7)+.10,edge);
     if(style==='plate')band(.16,.25,10,10.4,ink);
   }else if(style==='neon'||style==='orbit'||style==='beacon'){
     band(.06,style==='neon'?.92:.52,10.4,10.58,ink);
     if(i%3===0)band(.08,.2,style==='orbit'?8.8:9.6,10.4,ink);
   }else if(i%3===0){
     const center=style==='sand'?10.6:9.8;
     const sizes=style==='ice'?[.12,.75,.12]:style==='leaf'?[.18,.44,.29]:style==='petal'?[.35,.48,.18]:style==='sand'?[.55,.34,.18]:[.18,.52,.18];
     sizes.forEach((w,j)=>band(.18+j*.10,.28+j*.10,center-w,center+w,ink));
   }
 }
}
// Lateral coordinates are in road units so the painted bays follow the grid width.
function gridLane(slot){return slot%2?4:-4}
function buildStartingGrid(points){
 const end=12,a=points[0],b=points[end],straight=[];
 for(let j=0;j<32;j++){
   const t=j/32,p={x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,gridZone:true};
   if(j>=2&&j<14)p.gridSlot=13-j;
   straight.push(p);
 }
 return [...straight.slice(14),...points.slice(end),...straight.slice(0,14)];
}
function addCircuitRamp(points,id){
 const total=points.length;
 let best=null;
 for(let i=Math.floor(total*.22);i<total-12;i++){
   let length=0,j=i;
   for(;j<total-1&&length<240;j++){
     const p=points[j];
     if(p.type||p.runway||p.gridZone||p.magnet||p.glideZone||p.glideExit)break;
     length+=dist(p,points[j+1]);
   }
   if(length<180)continue;
   const score=dist(points[i],points[j])/length;
   if(!best||score>best.score)best={i,score};
 }
 if(!best)return;
 const start=best.i,run=43+id%4*5;
 let length=0;
 for(let j=start;length<run;j++){
   const p=points[j];p.type='jump';p.y=(4.5+id%4*.7)*(length/run)**1.4;
   length+=dist(p,points[j+1]);
   if(length>=run){const lip=points[j+1];Object.assign(lip,{type:'jump',lip:true,y:4.5+id%4*.7});p.pad=true}
 }
}
const screwWidth=1.7;
function roundEdges(line){
 // Limit cross-section rotation by the distance available on the inside rail.
 for(let pass=0;pass<32;pass++){
   let changed=false;
   for(let n=0;n<line.length;n++){
     const i=pass%2?n:line.length-1-n,a=line[i],b=line[(i+1)%line.length];
     if(stunt(a)||stunt(b)||a.magnet||b.magnet)continue;
     const delta=wrap(b.h-a.h),limit=.52*dist(a,b)/(13.5*Math.max(a.width,b.width));
     if(Math.abs(delta)<=limit+1e-6)continue;
     const correction=delta-Math.sign(delta)*limit;
     a.h+=correction*.5;b.h-=correction*.5;changed=true;
   }
   if(!changed)break;
 }
}
function smoothLanding(points,id){
 // Ease the turn onto the flat apron before the ramp, leaving the jump profile intact.
 if(id===1||id===7){
   const entry=points.findIndex(p=>p.glideZone);
   const ramp=points.findIndex((p,i)=>i>entry&&p.glideZone&&p.y>0)-1;
   for(let pass=0;pass<19;pass++){
     const copy=points.slice();
     for(let i=entry-9;i<ramp;i++){
       const a=copy[i-1],p=copy[i],b=copy[i+1];
       points[i]={...p,x:(a.x+2*p.x+b.x)/4,z:(a.z+2*p.z+b.z)/4};
     }
   }
 }
 const exit=points.findIndex(p=>p.glideExit);
 // Spread the two steepest landing turns over a longer runout.
 const passes=id===1||id===2?90:16;
 for(let pass=0;pass<passes;pass++){
   const copy=points.slice();
   for(let n=(id===2?-16:-9);n<=(id===2?9:5);n++){
     const i=(exit+n+points.length)%points.length,p=copy[i],a=copy[(i+points.length-1)%points.length],b=copy[(i+1)%points.length];
     if(p.type||p.gridZone||p.runway)continue;
     const t=.5;
     points[i]={...p,x:.5*(p.x+a.x+(b.x-a.x)*t),z:.5*(p.z+a.z+(b.z-a.z)*t)};
   }
 }
}
function shapeGroundTurns(points,id){
 const runs=[];let first=0;
 for(let i=0;i<=points.length;i++){
   const p=points[i];
   if(p&&!p.glideZone&&!p.glideExit&&!p.gridZone&&!p.type&&!p.runway&&!p.magnet&&i>2&&i<points.length-3)continue;
   if(i-first>=15)runs.push({first:first+2,last:i-3});
   first=i+1;
 }
 const plan=turnPlans[id];
 for(const [k,run] of runs.sort((a,b)=>(b.last-b.first)-(a.last-a.first)).slice(0,2).entries()){
   const start=run.first,end=Math.min(run.last,start+22),controls=plan[k+1],original=points.slice(start-1,end+2).map(p=>({...p}));
   for(let j=start;j<=end;j++){
     const t=(j-start)/(end-start),u=t*3,n=Math.min(2,Math.floor(u)),v=u-n;
     const lateral=(controls[n]+(controls[n+1]-controls[n])*v*v*(3-2*v))*sin(Math.PI*t)**2;
     const h=angle(original[j-start],original[j-start+2]),p=points[j];
     p.x+=cos(h)*lateral;p.z-=sin(h)*lateral;
   }
   points[start].detour=end;
 }
 // Round sharp ground transitions while holding the grid, stunt geometry and flight corridor in place.
 for(let pass=0;pass<4;pass++){
   const next=points.map((p,i)=>{
     if(p.gridZone||p.type||p.glideZone||p.runway||p.magnet||p.lip)return p;
     const a=points[(i+points.length-1)%points.length],b=points[(i+1)%points.length];
     const left=dist(a,p),right=dist(p,b),t=left/Math.max(.001,left+right);
     return {...p,x:p.x*.5+(a.x+(b.x-a.x)*t)*.5,z:p.z*.5+(a.z+(b.z-a.z)*t)*.5};
   });
   for(let i=0;i<points.length;i++)points[i]=next[i];
 }
 smoothLanding(points,id);
 let length=0;
 const distance=points.map((p,i)=>{const at=length;length+=dist(p,points[(i+1)%points.length]);return at});
 const lastGrid=distance[points.findIndex(p=>!p.gridZone)-1];
 const firstGrid=distance[points.length-14];
 points.forEach((p,i)=>{
   if(p.type==='loop'||p.type==='screw'){p.width=p.type==='screw'?screwWidth:1;return}
   const t=distance[i]/length;
   const base=plan[0]*lim(1+.23*sin(TAU*t*(2+id%3)+id)+.13*cos(TAU*t*(5+id%2)-id),.72,1.42);
   const gap=Math.max(0,Math.min(distance[i]-lastGrid,firstGrid-distance[i]));
   const blend=lim(gap/85,0,1);
   p.width=2*plan[0]+(base-2*plan[0])*blend*blend*(3-2*blend);
   if(p.glideZone)p.width=Math.max(1.75,p.width);
   if(!p.gridZone&&!p.glideZone&&(!p.type||p.type==='hairpin'||p.type==='tunnel')){
     const before=points[(i-2+points.length)%points.length],after=points[(i+2)%points.length];
     const curvature=Math.abs(wrap(angle(p,after)-angle(before,p)))/Math.max(1,(dist(before,p)+dist(p,after))*.5);
     p.width+=lim((curvature-.002)/.012,0,1)*Math.max(0,1.95-p.width);
   }
 });
 const firstScrew=points.findIndex(p=>p.type==='screw'),lastScrew=gpLastIndex(points,p=>p.type==='screw');
 for(const [anchor,step] of [[firstScrew,-1],[lastScrew,1]]){
   let distance=0,i=anchor;
   while(distance<100){
     const next=(i+step+points.length)%points.length,p=points[next];
     if(p.gridZone||p.glideZone||p.type==='loop')break;
     distance+=dist(points[i],p);i=next;
     // Keep the first segment outside the twist flush with its full-width end.
     const t=lim((distance-25)/75,0,1),blend=t*t*(3-2*t);
     p.width+=Math.max(0,screwWidth-p.width)*(1-blend);
   }
 }
 // Spread abrupt width changes over the neighbouring pavement, including stunt approaches.
 const widths=points.map(p=>p.width);
 for(let i=0;i<points.length;i++){
   let expanded=Math.max(1,widths[i]);
   if(!points[i].gridZone&&!stunt(points[i]))for(const sign of [-1,1]){
     let n=i,metres=0;
     while(metres<90){const j=(n+sign+points.length)%points.length;
       metres+=dist(points[n],points[j]);expanded=Math.max(expanded,widths[j]-.012*metres);n=j;
     }
   }
   points[i].width=1.22*expanded;
 }
}
// Road stations in the authored layout, name, outside rail, pivot (%),
// sweep (degrees), steering profile, radius, crest and bank (% grade).
const raceBends=[
 [
  [151,168,"Bellringer",1,42,109,3,60,9,13],
  [226,239,"Clock Spring",-1,53,87,6,56,3,8],
  [240,255,"Gilded Chime",1,61,100,1,63,14,17],
  [334,357,"Pendulum Drop",-1,47,124,4,64,4,9],
  [429,445,"Tram Crown",1,36,89,7,58,7,12]
 ],
 [
  [75,86,"Lotus Fan",1,51,98,8,54,6,16],
  [87,98,"Koi Tail",1,56,90,2,58,2,7],
  [169,186,"Tea Blossom",-1,49,105,1,60,10,14],
  [517,527,"Lantern Rise",1,39,84,5,58,11,18],
  [528,538,"Kite Reel",-1,54,76,0,51,4,5]
 ],
 [
  [18,33,"Shell Bank",-1,42,77,4,59,5,8],
  [81,102,"Admiral Hook",1,67,137,5,75,18,15],
  [185,199,"Coral Curl",-1,59,94,7,56,8,11],
  [458,474,"Marlin Leap",-1,35,107,3,64,15,17],
  [513,536,"Breakwater",1,47,121,8,71,4,7]
 ],
 [
  [18,30,"Opal Fault",1,58,90,0,60,9,9],
  [102,120,"Geode Mouth",-1,42,114,2,63,5,15],
  [347,355,"Ruby Cut",1,51,74,3,51,2,6],
  [369,384,"Quartz Fang",-1,62,88,6,57,8,14],
  [423,450,"Prism Chasm",1,39,129,1,71,19,19]
 ],
 [
  [18,37,"Anvil Drop",1,59,116,7,62,5,11],
  [236,258,"Piston Snap",-1,34,96,0,58,13,6],
  [288,308,"Copper Coil",1,46,142,4,77,15,19],
  [347,377,"Firebox",-1,64,128,8,67,7,14],
  [454,468,"Smelter Gate",1,44,106,2,75,11,16]
 ],
 [
  [167,192,"Sun Dial",1,32,119,6,74,21,18],
  [255,270,"Mirage Hook",-1,63,97,1,56,9,7],
  [371,380,"Scarab Shell",1,54,71,7,55,9,11],
  [419,433,"Jackal Claw",1,57,128,0,62,13,16],
  [450,464,"Lotus Tomb",-1,45,91,5,59,6,14]
 ],
 [
  [18,31,"Fir Needle",1,63,101,2,58,10,17],
  [70,84,"Powder Bowl",-1,39,115,8,64,4,9],
  [85,104,"Ice Axe",1,56,133,3,79,16,18],
  [185,198,"Snow Globe",-1,52,85,1,59,7,13],
  [329,349,"Glacier Wall",1,30,98,4,63,11,6]
 ],
 [
  [80,96,"Toadstool Tap",-1,53,109,5,60,12,9],
  [278,287,"Acorn Bank",1,42,92,3,56,6,15],
  [288,296,"Dewdrop",1,62,83,6,55,4,5],
  [515,528,"Beetle Bend",1,37,113,1,67,14,11],
  [529,544,"Honey Spiral",1,61,127,7,73,9,19]
 ],
 [
  [18,35,"Fog Horn",-1,54,85,2,55,6,8],
  [96,110,"Life Ring",1,41,97,4,54,4,13],
  [241,263,"Basalt Point",1,31,116,0,68,14,17],
  [344,363,"Storm Eye",-1,58,108,8,60,7,15],
  [536,558,"Keeper Switch",1,69,115,6,70,16,10]
 ],
 [
  [18,32,"Star Marquee",-1,68,95,3,65,5,6],
  [129,139,"Token Slot",1,47,77,7,52,3,13],
  [178,198,"Laser Alley",1,43,133,2,74,17,11],
  [199,222,"Flux Rail",1,60,148,1,82,20,18],
  [436,458,"Bass Drop",-1,34,100,6,57,5,12]
 ],
 [
  [151,167,"Tiara Crest",1,55,111,5,68,13,17],
  [168,187,"Zeppelin Dive",-1,29,94,7,61,7,8],
  [282,290,"Rainbow Rim",1,44,88,1,53,9,15],
  [329,352,"Harp String",-1,70,107,0,65,19,12],
  [482,490,"Wingtip",1,59,79,4,57,5,9]
 ],
 [
  [75,87,"Lens Flare",1,49,97,6,60,11,13],
  [88,100,"Rocket Fin",-1,43,81,4,56,3,18],
  [221,231,"Saturn Ring",1,54,118,3,61,5,7],
  [442,466,"Comet Tail",1,35,134,7,70,18,15],
  [467,489,"Nova Bloom",-1,52,140,5,77,13,19]
 ]
];
let courseTurns=[];
// Integrate a continuous tangent. Solve for the bearing which returns
// to the old road, keeping the two adjoining headings fixed.
function cornerArc(points,spec,num){
 const [a,b,name,side,pivot,degrees,style,radius,rise,bank]=spec;
 const A=points[a],B=points[b],D=dist(A,B),h=angle(A,B);
 const h0=wrap(angle(points[a-1],A)-h),h1=wrap(angle(B,points[b+1])-h);
 const peak=pivot/100,sweep=side*degrees*Math.PI/180;
 const span=Math.min(1.48*Math.min(peak,1-peak),radius*Math.abs(sweep)/(D*1.11));
 const left=peak-span*.5,right=peak+span*.5;
 const [skew,notch,front,back,tilt]=[
  [0,0,.86,.76,0],[.44,.10,.59,.92,.18],[-.48,.06,.94,.64,-.2],
  [.12,-.48,.93,.89,-.32],[-.09,.52,.62,.75,.21],[.28,.56,.83,.58,-.1],
  [-.32,-.36,.74,.94,.28],[.49,-.22,.93,.81,-.16],[-.41,.54,.72,.72,.09]
 ][style];
 const curve=t=>style===3||style===6?t-.69*sin(2*TAU*t)/(2*TAU)+.08*skew*sin(Math.PI*t)**2:t-.29*sin(TAU*t)/TAU+.67*skew*sin(Math.PI*t)**2/Math.PI+.56*notch*sin(2*TAU*t)/(2*TAU);
 const heading=(t,bias)=>{
  const u=bias+sweep*.5,v=bias-sweep*.5;
  if(t<left)return h0+(u-h0)*ease01(t/(left*(.63+.37*front)));
  if(t>right)return h1+(v-h1)*ease01((1-t)/((1-right)*(.63+.37*back)));
  return u-sweep*curve((t-left)/span)
 };
 let lo=-1.6,hi=1.6;
 for(let s=0;s<22;s++){
  const mid=(lo+hi)*.5;let lateral=0;
  for(let j=0;j<120;j++)lateral+=sin(heading((j+.5)/120,mid));
  if(lateral>0)hi=mid;else lo=mid
 }
 const bias=(lo+hi)*.5;
 let advance=0;
 for(let j=0;j<120;j++)advance+=cos(heading((j+.5)/120,bias));
 const count=Math.max(28,Math.round(D*120/(advance*6.9)));
 let x=0,z=0;const steps=[];
 for(let j=1;j<=count;j++){
  const turn=heading((j-.5)/count,bias);
  x+=sin(turn);z+=cos(turn);steps.push([x,z])
 }
 const arc=[],width=1.53+.052*((style+num)%5);
 for(let j=1;j<count;j++){
  const t=j/count,u=(t-left)/span,[X,Z]=steps[j-1];
  const l=(X-x*t)*D/z,f=Z*D/z,load=ease01((u+.32)/.5)*ease01((1.32-u)/.5);
  const env=sin(Math.PI*t)**2,blend=ease01(Math.min(t,1-t)*4);
   // Shift the crest so a climbing entry can fall away through the apex.
   const crest=style===6||style===2?-.46:style===1||style===5?.4:tilt;
   const y=rise*env*(1+crest*sin(TAU*t))+(A.y||0)*(1-t)+(B.y||0)*t;
  arc.push({x:A.x+l*cos(h)+f*sin(h),z:A.z-l*sin(h)+f*cos(h),y,
   width:(A.width*(1-t)+B.width*t)*(1-blend)+blend*(width+.17*ease01((t-peak)*4)+.12*env*sin(TAU*t+style)),
   bank:side*bank*.01*load*(1+.16*sin(TAU*t+style)),bend:num,load,turnIn:j===Math.round(count*left),turnOut:j===Math.round(count*right),
   pivot:j===Math.round(count*peak)})
 }
 return arc
}
function layOutBends(points,id){
 const specs=raceBends[id],output=[];
 const endpoints=points.filter(p=>p.detour!=null).map(p=>[p,points[p.detour]]);
 // Keep the fourth fork independent of the finer samples through a turn.
 const split=extraFork(points,id,points.flatMap((p,i)=>p.type==='hairpin'&&points[i-1]?.type!=='hairpin'?[[i,i+48]]:p.detour!=null?[[i,p.detour]]:[]));
 const link=split.map(j=>points[j]);
 let from=0;
 specs.forEach((spec,num)=>{
  output.push(...points.slice(from,spec[0]+1),...cornerArc(points,spec,num));
  from=spec[1]
 });
 output.push(...points.slice(from));
 for(const [p,e] of endpoints)p.detour=output.indexOf(e);
 link[0].extraEnd=output.indexOf(link[1]);
 return output
}
function paceNotes(id){
 courseTurns=raceBends[id].map(([start,end,name,side,peak,degrees,style,radius],num)=>{
  const j=path.findIndex(p=>p.bend===num&&p.pivot),a=path.findIndex(p=>p.bend===num)-1,b=gpLastIndex(path,p=>p.bend===num)+1;
  const inlet=path.findIndex(p=>p.bend===num&&p.turnIn),exit=path.findIndex(p=>p.bend===num&&p.turnOut);
  const at=path[j].floorMetres,entry=path[inlet].floorMetres,release=path[exit].floorMetres;
   // Lower entry targets for tightening corners, with more speed on open banks.
   const speed=Math.round(lim(51+(radius-51)*1.08-(degrees-90)*.095+[2,4,-2,-2,3,1,-3,-1,0][style],48,81));
  for(let i=a+1;i<b;i++)path[i].safe=speed;
  return {a,b,j,num,name,side,style,degrees,inlet,exit,at,entry,release,speed}
 });
}
function extraFork(path,id,sites){
 const N=path.length;
 // Put a fourth decision in the widest gap between existing junctions.
 const flight=path.filter(p=>p.glideZone),nearFlight=path.map(p=>flight.some(q=>dist(p,q)<125));
 let extra=null,best=-1;
 for(let i=5;i<N-20;i++){
   const end=i+14+(id%4);
   if(nearFlight.slice(i,end+1).some(Boolean)||path.slice(i,end+1).some(p=>p.type||p.runway||p.gridZone||p.glideZone||p.glideExit)||sites.some(([a,b])=>i<=b+3&&end>=a-3))continue;
   const gap=Math.min(...sites.map(([a,b])=>Math.min(Math.abs(i-a),Math.abs(end-b),N-Math.abs(i-a),N-Math.abs(end-b))));
   if(gap>best){best=gap;extra=[i,end]}
 }
 return extra
}
function routePoints(id,bowl){const N=bowl?120:360;
 const specs=[[240,190,2,.14,3],[195,255,4,.19,2],[290,165,3,.22,4],[215,220,5,.14,2],[270,200,3,.29,5],[285,185,2,.25,4],[190,280,4,.20,3],[220,220,3,.32,6],[310,170,2,.23,5],[235,245,4,.18,6],[260,230,5,.16,3],[245,270,3,.28,5]][id];
 const [rx,rz,n,amp,m]=specs;
 const base=Array.from({length:N},(_,i)=>{let t=i*TAU/N,r=1+amp*cos(n*t+id)+.075*sin(m*t+.5*id);return {x:cos(t)*(bowl?72*arenaDeck.scale:4.35*rx*r),z:sin(t)*(bowl?72*arenaDeck.scale:4.35*rz*r)}});
 if(bowl)return base;
 const types=['loop','jump','bridge','hairpin','glider'],out=[];
 for(let district=0;district<5;district++){
  let type=types[(id+district*(1+Math.floor(id/5)))%5],start=district*72+(district===0?24:13)+(id*7+district*3)%10;
  out.push(...base.slice(district*72,start));
  let a=base[start],end=start+1,need=type==='loop'?32:type==='hairpin'?400:type==='bridge'?195+id%4*20:type==='jump'?52:96;
  while(dist(a,base[end])<need&&end<district*72+60)end++;
  let b=base[end],D=dist(a,b),h=angle(a,b),emit=(s,l,y,extra={})=>out.push({x:a.x+sin(h)*s+cos(h)*l,z:a.z+cos(h)*s-sin(h)*l,y,type,...extra});
  if(type==='loop'){let R=174+id*2,shift=(id%2?1:-1)*(38+id*1.7);for(let j=0;j<16;j++){let t=j/16,d=shift*(1-t*t*(3-2*t));base[end+j].x+=cos(h)*d;base[end+j].z-=sin(h)*d}for(let j=0;j<96;j++){let t=j/96,theta=TAU*t;emit(D*t+R*sin(theta),shift*t*t*(3-2*t),R*(1-cos(theta)),{radius:R,rail:h,pitch:Math.atan2(R*sin(theta),R*cos(theta)+D/TAU),phase:t})}}
  else if(type==='hairpin'){
   let r=D*(.24+.005*(id%4)),R=D/2-r,L=56+id%5*11;
   for(let j=0;j<8;j++){let t=j*Math.PI/16;emit(R*sin(t),R*(1-cos(t)),0)}
   for(let j=0;j<8;j++)emit(R,R+L*j/8,0);
   for(let j=0;j<16;j++){let t=j*Math.PI/16;emit(R+r*(1-cos(t)),R+L+r*sin(t),0)}
   for(let j=0;j<8;j++)emit(D-R,R+L*(1-j/8),0);
   for(let j=0;j<8;j++){let t=j*Math.PI/16;emit(D-R*cos(t),R*(1-sin(t)),0)}
  }else if(type==='bridge'){
   for(let j=0;j<24;j++){
     const t=j/24,crown=sin(Math.PI*t)**2;
     emit(D*t,0,(16+id%4*3)*crown*(1+[0,.17,-.13,.08,.21,-.2,.12,-.08,.18,-.16,.16,-.1][id]*sin(TAU*t)),{spanT:t})
   }
  }
  else if(type==='glider'){
   // Reserve the district chord through touchdown. The lowest speed can land anywhere along it.
   end=(district+1)*72-5;b=base[end];D=dist(a,b);h=angle(a,b);
   // Leave a longer, level approach for the tight turn on Sporewood Trail.
   const approach=id===7?140:28,ramp=68,high=23+id*.77,lip=approach+ramp;
   for(let m=0;m<approach;m+=id===7?14:7)emit(m,0,0,{glideZone:true});
   for(let j=0;j<=12;j++)emit(approach+ramp*j/12,0,high*(j/12)**1.45,{glideZone:true,pad:j>=10,lip:j===12});
   for(let m=lip+10;m<D-55;m+=10)emit(m,0,0,{type:'',glideZone:true,landingLight:(m-lip)%40===0});
   // Blend the final 55 metres into the outgoing road after the maximum-speed runout.
   const exit=angle(b,base[end+1]),x=b.x-55*sin(h),z=b.z-55*cos(h);
   for(let j=0;j<8;j++){
     const t=j/8,u=1-t;
     out.push({x:u*u*u*x+3*u*u*t*(x+18*sin(h))+3*u*t*t*(b.x-18*sin(exit))+t*t*t*b.x,
               z:u*u*u*z+3*u*u*t*(z+18*cos(h))+3*u*t*t*(b.z-18*cos(exit))+t*t*t*b.z,glideZone:true});
   }
  }
  else{let H=type==='jump'?7+id*.38:23+id*.77;for(let j=0;j<=12;j++)emit(D*j/12,profiles[id][2]*sin(Math.PI*j/12)**2,H*(j/12)**(1.28+.04*id),{lip:j===12,pad:j>=10});end++}
 // Shape the unused tail of two districts into signature sections.
 if(type==='bridge'||type==='hairpin'){
 let first=end+2,last=(district+1)*72-3,dir=id%2?-1:1;
 if(type==='bridge'){
   // A single smooth bend joins the two approach tangents. Spread the rotation by metres,
   // so the densest track samples do not produce a sudden roll at racing speed.
   const entry=base[first],exit=base[last],h0=angle(base[first-1],entry),h1=angle(exit,base[last+1]);
   const chord=dist(entry,exit),handle=chord*.29,arc=[0];
   for(let j=first;j<=last;j++){
     const t=(j-first)/(last-first),u=1-t;
     const axis=(a,b,f,g)=>u*u*u*a+3*u*u*t*(a+handle*f)+3*u*t*t*(b-handle*g)+t*t*t*b;
     base[j]={x:axis(entry.x,exit.x,sin(h0),sin(h1)),z:axis(entry.z,exit.z,cos(h0),cos(h1)),type:'screw'};
     if(j>first)arc.push(arc[j-first-1]+dist(base[j-1],base[j]));
   }
   for(let j=first;j<=last;j++){
     const t=arc[j-first]/arc[arc.length-1],ease=.16;
     const phase=t<ease?t*t/(2*ease):t>1-ease?1-ease-(1-t)**2/(2*ease):t-ease/2;
     const roll=TAU*phase/(1-ease);
     // Give each inversion its own cadence, crest position and slope.
     const [early,second,lift]=rollProfiles[id],u=roll/TAU;
     const phaseAngle=roll+early*sin(roll)**2+.5*second*sin(2*roll);
     base[j].bank=dir*phaseAngle;
     base[j].y=(15+id*.9)*(1-cos(phaseAngle))*(1+lift*sin(TAU*u)**3);
   }
 }else for(let j=first;j<=last;j++){
   const t=(j-first)/(last-first),e=sin(Math.PI*t)**2,v=base[j],heading=angle(v,base[j+1]);
   const wave=sweep(id,t)*Math.min(1,dist(base[first],base[last])/350);
   base[j]={...v,x:v.x+cos(heading)*wave,z:v.z-sin(heading)*wave,y:(7+id*.65)*e,bank:dir*.34*sin(TAU*t)*e,type:'tunnel'};
 }
 }
 out.push(...base.slice(end,(district+1)*72));
 }
 let hs=out.findIndex(a=>a.type==='hairpin');
 for(let j=0;j<48;j++){
   const t=lim((j-9)/30,0,1),arch=sin(Math.PI*t)**2;
   out[hs+j].bank=(.32+.022*id)*arch*arch;
   out[hs+j].y=(8+id)*arch*(1+(id===6?.56:id===10?.48:id===3?-.4:0)*sin(TAU*t))
 }
 let entry=out.findIndex(p=>p.type==='loop');
 for(let n=1;n<=9;n++){let a=out[entry-n];a.runway=n;}
 for(let j=1;j<out.length;j++)if(['loop','screw'].includes(out[j].type)&&out[j-1].type!==out[j].type){out[j-1].magnet=out[j].type;out[j-1].runway=1}
 const circuitPoints=buildStartingGrid(out);
 const exit=circuitPoints.findIndex((p,i)=>!p.glideZone&&circuitPoints[(i+circuitPoints.length-1)%circuitPoints.length].glideZone);
 for(let i=exit,d=0;d<230;i=(i+1)%circuitPoints.length){
   const p=circuitPoints[i],next=circuitPoints[(i+1)%circuitPoints.length];
   p.glideExit=true;d+=dist(p,next);
 }
 addCircuitRamp(circuitPoints,id);
 shapeGroundTurns(circuitPoints,id);
 // Align the final magnet strip to the actual entry tangent. A straight approach
 // must not acquire a steering error simply by crossing the seam.
 for(let i=1;i<circuitPoints.length;i++){
   const p=circuitPoints[i],m=circuitPoints[i-1];
   if(!m.magnet||!stunt(p))continue;
   const h=p.rail??angle(m,p),len=dist(m,p);
   m.x=p.x-len*sin(h);m.z=p.z-len*cos(h);m.rail=p.rail=h;
 }
 return layOutBends(circuitPoints,id);
}
const signatures=["Pendulum Spiral","Petal Ribbon","Regatta Wake","Prism Helix","Piston Twist","Scarab Ascent","Avalanche Curl","Fiddlehead Spin","Gale Roll","Voltage Coil","Crown Gyre","Orbital Transfer"];
const rollProfiles=[
 [.19,.24,.08],[-.26,-.18,-.14],[.12,.31,.16],[-.19,.23,-.2],
 [.32,-.26,.17],[-.31,.09,-.25],[.24,.12,.32],[-.13,-.32,.19],
 [.17,-.21,-.08],[-.21,.34,.12],[.28,.04,.27],[-.33,-.14,-.19]
];
const stageNames=['Clockwork Lift','Lantern Cascade','Reef Passage','Prism Switchback','Piston Lift','Sun Disc Slalom','Glacier Descent','Firefly Canopy','Storm Surge','Dynamo Run','Crown Descent','Orbital Locks'];
// Both the deck mesh and tyre contact use this same race clock.
function liftAt(id,t,time){
 if(id!==0&&id!==4&&id!==8)return 0;
 const wave=id===0?1.1:id===4?1.65:.84;
 return id===4?sin(Math.PI*t)**2*(.34*sin(time*wave+id)-5.5*ease01((time%13-6)/1.35)*ease01((12-time%13)/2)):(id===8?2.4:1.65)*sin(Math.PI*t)**2*sin(time*wave+id)
}
function deckLift(p){return p?.spanT==null?0:liftAt(W.id,p.spanT,W.time)}
function bridgePose(a,b,t){
 const left=deckLift(a),right=deckLift(b);
 return left+(right-left)*t
}
// Four lateral control points (metres), summit height and half-width define each route.
const alternatePlans=[
 [['Escapement Alley',19,38,12,5,2,5],['Bell Foundry Bend',8,26,49,19,5,6],['Minute Hand Viaduct',28,9,31,11,9,5],['Pendulum Promenade',15,44,38,9,3,7],['Tramworks Rise',12,22,8,25,6,6]],
 [['Lantern Canal',9,30,35,15,2,6],['Petal Terrace',26,50,20,7,7,5],['Koi Garden Walk',10,18,43,25,3,7],['Tea Garden Switch',29,17,37,12,4,5],['Shrine Ridge',18,35,12,6,10,6]],
 [['Boathouse Quay',8,21,34,30,1,7],['Dry Dock Cut',30,12,23,9,2,6],['Signal Pier',11,32,54,17,5,5],['Sail Loft Causeway',20,46,23,18,4,7],['Breakwater Run',24,35,29,8,2,6]],
 [['Prism Gallery',22,8,36,13,4,5],['Geode Rim',15,38,53,23,9,6],['Crystal Arcade',31,20,10,24,3,7],['Quartz Spiral',12,27,45,31,7,5],['Prospector Shelf',27,48,14,10,6,6]],
 [['Cooling Yard',24,38,9,15,1,7],['Furnace Gantry',10,35,44,18,10,5],['Copper Pipeway',28,16,35,5,6,6],['Casting Floor',8,22,42,32,2,7],['Rivet Bridge',17,46,28,6,8,5]],
 [['Caravan Court',25,41,18,8,2,7],['Sun Dial Ridge',13,29,51,21,9,6],['Oasis Crescent',33,45,28,7,3,7],['Spice Steps',11,36,13,26,5,5],['Scarab Causeway',21,14,44,17,7,6]],
 [['Chalet Lane',12,34,22,8,3,6],['Ice Shelf',24,51,35,12,10,5],['Cable Station Pass',32,18,28,15,7,6],['Snow Lantern Bowl',17,36,42,24,2,7],['Rime Crest',8,25,49,15,8,6]],
 [['Fern Gully',15,24,46,19,1,6],['Firefly Canopy',21,45,27,11,9,5],['Mushroom Market',31,36,12,20,2,7],['Dewdrop Boardwalk',12,39,16,31,5,6],['Acorn Hollow',22,11,37,14,3,5]],
 [['Rescue Yard',14,43,22,6,1,7],['Cliff Signal Road',25,39,49,19,10,6],['Beacon Jetty',30,14,19,29,3,5],['Foamline Sweep',9,21,41,34,2,7],['Lantern Bluff',18,46,13,17,7,6]],
 [['Pixel Plaza',26,31,10,18,2,7],['Maglev Deck',7,29,52,16,11,6],['Arcade Alley',27,13,38,21,4,5],['Marquee Bypass',17,48,30,8,7,6],['Afterglow Strip',12,20,42,28,3,7]],
 [['Crown Gallery',29,42,19,6,5,7],['Cloud Cloister',11,30,49,25,9,6],['Patissier Parade',19,13,35,27,2,7],['Gilt Balcony',26,53,29,10,10,5],['Royal Garden Rise',13,37,17,22,6,6]],
 [['Lunar Arboretum',21,47,32,12,4,7],['Observatory Spine',8,24,52,27,10,5],['Mintglass Walk',30,16,24,9,6,6],['Satellite Crescent',16,38,47,22,8,7],['Seed Vault Run',24,11,39,18,3,5]]
];
let shortcuts=[];
// Two residents per sky, each with its own silhouette and flight pattern.
const skyResidents=[
 ['mailplane','gyroscope'],['paperCrane','lanternTrain'],['floatplane','gullPair'],['prismRay','surveyPod'],
 ['tug','cargoCradle'],['carpet','ibis'],['cableCabin','snowGlider'],['wingSeed','fireflyCluster'],
 ['rescuePlane','weatherKite'],['skyTram','lightCycle'],['royalBarge','bannerSwan'],['solarProbe','seedCapsule']
];
function skyVisitors(id,time,emit){
 for(let j=0;j<6;j++){
   const v=j%2,phase=j*TAU/6+id*.46,t=time*(.13+.009*id+.04*v)+phase;
   let angle=phase+(v?-1:1)*time*(.021+.0018*((id+j)%7))+.09*sin(t);
   let lift=.19+.065*((j+id)%4)+(.025+.004*(id%4))*sin(t*(v?1.31:.8));
   let bank=.16*sin(t+.6*j);
   switch(id){
     case 0:angle+=v?.12*cos(2*t):.045*sin(3*t);lift+=v?.06*sin(2*t):.015*cos(t);break;
     case 1:lift+=v?.018*sin(t*.45):.07*Math.abs(sin(1.5*t));bank*=v?.18:1.65;break;
     case 2:lift+=v?.055*sin(2*t+j):-.065*cos(t*.82);angle+=.085*sin(t*.72);break;
     case 3:angle+=v?.12*cos(t):.15*sin(.7*t);lift+=v?.075*sin(t):.025*cos(2*t);break;
     case 4:lift+=v?.014*sin(t*2):.032*sin(t*.5);bank*=.35;break;
     case 5:angle+=v?.13*cos(.7*t):.09*sin(1.7*t);bank*=v?.85:1.7;break;
     case 6:lift+=v?.055*cos(t):.05*sin(t*.6);if(!v){angle=phase+.25*sin(t*.57);bank*=.12}break;
     case 7:angle+=v?.06*sin(3*t):.13*cos(t*1.2);lift+=.045*sin(t*(v?2.3:1.2));break;
     case 8:lift+=v?.045*sin(1.6*t):.09*cos(t);bank*=v?1.7:1.1;break;
     case 9:if(!v){lift=.23+.08*(j%3);bank=0}else{angle+=.14*sin(t*.8);lift+=.06*sin(2*t)}break;
     case 10:lift+=v?.06*sin(t*.8):.018*cos(t*.4);bank*=v?1.15:.28;break;
     case 11:angle+=v?.055*sin(t*.7):.18*cos(t);lift+=v?.065*sin(t*.65):.075*sin(t);break;
   }
   emit('sky-'+skyResidents[id][v],angle,lift,angle+(v?1:-1)*1.22+.26*sin(t),bank);
 }
}
function makeCut(id,bowl,points=path){
 const path=points,N=path.length,shortcuts=[];
 if(bowl)return shortcuts;
 const hair=path.findIndex(p=>p.type==='hairpin'),sites=[];
 for(let i=0;i<N;i++){const end=i===hair?i+48:path[i].detour;if(end!=null&&!path.slice(i,end+1).some(p=>p.glideZone||p.glideExit))sites.push([i,end])}
 const extra=path.findIndex(p=>p.extraEnd!=null);
 if(extra>=0)sites.push([extra,path[extra].extraEnd]);
 function branch(start,end,index,outer){
   const [name,...shape]=alternatePlans[id][index],a=path[start],b=path[end],h=angle(a,b),mid=path[(start+end)>>1];
   const inner=-Math.sign((mid.x-a.x)*cos(h)-(mid.z-a.z)*sin(h))||1,side=outer?-inner:inner;
   const joinHalf=p=>Math.min(12*p.width*.48,shape[5]*1.65),entry=offset(a,side*(12*a.width-joinHalf(a))),exit=offset(b,side*(12*b.width-joinHalf(b))),pts=[],span=dist(entry,exit),knots=[0,...shape.slice(0,4),0];
   for(let j=0;j<=24;j++){
     const t=j/24,u=1-t,pos=t*5,n=Math.min(4,Math.floor(pos)),f=pos-n,smooth=f*f*(3-2*f);
     const amp=(knots[n]*(1-smooth)+knots[n+1]*smooth)*Math.min(.8,(span/540)**2)+sin(Math.PI*t)**2*19;
     let x,z;
     if(outer){
       const at=start+(end-start)*t,k=Math.min(end-1,Math.floor(at)),v=at-k,p=path[k],q=path[k+1],heading=p.h+wrap(q.h-p.h)*v;
       const lateral=side*((12*a.width-joinHalf(a))*u+(12*b.width-joinHalf(b))*t+amp+36);
       x=p.x+(q.x-p.x)*v+cos(heading)*lateral;z=p.z+(q.z-p.z)*v-sin(heading)*lateral;
     }else{
       const handle=Math.min(span*.32,165),axis=(v,w,l,r)=>u*u*u*v+3*u*u*t*(v+handle*l)+3*u*t*t*(w-handle*r)+t*t*t*w;
       x=axis(entry.x,exit.x,sin(a.h),sin(b.h))+side*cos(h)*amp*sin(Math.PI*t);z=axis(entry.z,exit.z,cos(a.h),cos(b.h))-side*sin(h)*amp*sin(Math.PI*t);
     }
     if(!outer&&(start===hair||id===3&&index===2)){
        // Ease from the road tangent to a broad opposing arc, then mirror the transition.
        const first=t<=.5,p=first?entry:exit,road=first?a:b,sign=first?1:-1;
        const v=first?2*t:2*u,w=1-v,reach=span*(id===6?.38:.34),crest=span*(start===hair?.66+.015*(id%5):.29);
        function axis(x,y,forward,normal,tangent){
          const peak=(x+y)*.5+side*normal*crest;
          return w*w*w*x+3*w*w*v*(x+sign*reach*forward)+3*w*v*v*(peak-sign*span*.24*tangent)+v*v*v*peak;
        }
        x=axis(p.x,first?exit.x:entry.x,sin(road.h),cos(h),sin(h));
        z=axis(p.z,first?exit.z:entry.z,cos(road.h),-sin(h),cos(h));
      }
      if(!outer&&start!==hair){
        const t0=lim(Math.min(t,u)/.38,0,1),spread=t0*t0*(3-2*t0);
        // Additional lateral clearance in metres for the tighter city blocks.
        const clearance={2:[18,18,0],3:[0,0,0,0],6:[0,18,46],7:[46],11:[48,66]};
        const reach=(clearance[id]?.[index]??18)*spread;
        x+=side*cos(h)*reach;z-=side*sin(h)*reach;
      }
      const hill=sin(Math.PI*t)**2*(.8+.2*cos(TAU*t+index));
     pts.push({x,z,y:(a.y||0)*u+(b.y||0)*t+shape[4]*hill,roadHalf:shape[5]+1.3*sin(Math.PI*t+index)**2+1.8*(1-4*t*u)**3});
   }
   // Blend the mouth and merge onto the main-road tangent before subdividing the curve.
   const count=pts.length-1;
   for(let i=0;i<=count;i++){
     const k=i/count,inlet=k<.5,anchor=inlet?entry:exit,road=inlet?a:b;

     let f=lim(Math.min(k,1-k)/(outer?.255:.20),0,1);f=f*f*(3-2*f);
     if(outer){const travel=(inlet?i:i-count)*28;pts[i].x+=(anchor.x+travel*sin(road.h)-pts[i].x)*(1-f);pts[i].z+=(anchor.z+travel*cos(road.h)-pts[i].z)*(1-f)}

     pts[i].roadHalf=joinHalf(road)*(1-f)+(pts[i].roadHalf*1.65+.68)*f;
   }
   for(let pass=0;pass<(outer?5:start===hair?2:6);pass++){
     const copy=pts.map(p=>({...p}));
     for(let j=2;j<count-1;j++){
       const p=copy[j],a=copy[j-1],b=copy[j+1],t=outer ? .5 : dist(a,p)/Math.max(.001,dist(a,p)+dist(p,b));
       pts[j].x=.5*(p.x+a.x+(b.x-a.x)*t);pts[j].z=.5*(p.z+a.z+(b.z-a.z)*t);
     }
   }
   const refined=[];
   for(let j=0;j<count;j++){
     const p=pts[j],q=pts[j+1],prev=pts[Math.max(0,j-1)],next=pts[Math.min(count,j+2)],len=dist(p,q);
     const hp=j?angle(prev,q):a.h,hq=j+1===count?b.h:angle(p,next);
     for(let part=0;part<3;part++){
       const t=part/3,u=1-t,mix=(x,X,f,g)=>u*u*(1+2*t)*x+t*t*(3-2*t)*X+len*t*u*(u*f-t*g);
       refined.push({x:mix(p.x,q.x,sin(hp),sin(hq)),z:mix(p.z,q.z,cos(hp),cos(hq)),y:p.y*u+q.y*t,roadHalf:p.roadHalf*u+q.roadHalf*t});
     }
   }
   refined.push(pts[count]);refined.forEach((p,i)=>p.h=i===0?a.h:i===refined.length-1?b.h:angle(refined[i-1],refined[i+1]));
   // Hold both joins fixed while keeping the inner curb forward-facing.
   for(let pass=0;pass<16;pass++)for(let n=0;n<refined.length-1;n++){
     const j=pass%2?n:refined.length-2-n,p=refined[j],q=refined[j+1],delta=wrap(q.h-p.h),cap=.61*dist(p,q)/Math.max(p.roadHalf,q.roadHalf);
     const fix=delta-lim(delta,-cap,cap);
     if(j)p.h+=fix*(j===refined.length-2?1:.5);
     if(j<refined.length-2)q.h-=fix*(j===0?1:.5)
   }
   shortcuts.push({start,end,pts:refined,name,side,design:index});
 }
 // Keep the choice beyond the landing zone, even when a boost is active at takeoff.
 for(const site of sites){
   const [start,end]=site;if(start===hair)continue;
   let previous=start-1,run=0;
   while(previous>0&&!path[previous].type&&run<240){run+=dist(path[previous],path[previous+1]);previous--}
   const p=path[previous];
   const clearance=p.lip?MAX*(12+Math.sqrt(144+76*p.y))/38+30:p.type==='loop'?92:0;
   if(!clearance)continue;
   let j=previous,d=0;
   while(j<end-8&&d<clearance){d+=dist(path[j],path[j+1]);j++}
   site[0]=Math.max(j,start);
 }
 sites.forEach(([a,b],i)=>branch(a,b,i,false));
 branch(hair,hair+48,4,true);
 // Keep both decks at the same level wherever their pavement overlaps.
 // Sample each cross-section against the entire parent route, including long merges.
 function levelFork(c){
   const pts=c.pts,last=pts.length-1;
   const shared=pts.map(p=>{
     for(let i=c.start;i<c.end;i++){
       const a=path[i],b=path[i+1],dx=b.x-a.x,dz=b.z-a.z;
       const u=lim(((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz||1),0,1);
       const radius=13.5*(a.width+(b.width-a.width)*u)+p.roadHalf+2;
       if((p.x-a.x-u*dx)**2+(p.z-a.z-u*dz)**2<radius*radius)return true;
     }
     return false
   });
   // Leave one extra segment flush for the wheels straddling the seam.
   const free=pts.map((p,j)=>shared[j]||shared[j-1]||shared[j+1]?0:Infinity);
   for(let j=1;j<=last;j++)free[j]=Math.min(free[j],free[j-1]+dist(pts[j-1],pts[j]));
   for(let j=last-1;j>=0;j--)free[j]=Math.min(free[j],free[j+1]+dist(pts[j+1],pts[j]));
   for(let j=0;j<=last;j++){
     const f=lim(free[j]/105,0,1);
     pts[j].y*=f*f*(3-2*f)
   }
   return shared
 }
 // Use the actual travel distance of each approach rather than a fixed sample count.
 const bit=side=>side<0?1:2;
 function touches(a,b,c,d,w,v){
   const dx=d.x-c.x,dz=d.z-c.z,steps=Math.max(1,Math.ceil(dist(a,b)/2));
   for(let n=0;n<=steps;n++){
     const x=a.x+(b.x-a.x)*n/steps-c.x,z=a.z+(b.z-a.z)*n/steps-c.z;
     const t=lim((x*dx+z*dz)/(dx*dx+dz*dz||1),0,1);
     if((x-t*dx)**2+(z-t*dz)**2<=(w+(v-w)*t+1.15)**2)return true;
   }
   return false;
 }
 for(const c of shortcuts){
   const pts=c.pts,last=pts.length-1,shared=levelFork(c);
   for(const entry of [true,false]){
     const start=entry?c.start:c.end,dir=entry?1:-1;
     let distance=0,count=0;
     while(count<last/2-1&&(distance<108||shared[entry?count:last-count])){
       const j=entry?count:last-count,p=pts[j],q=pts[j+dir];
       distance+=dist(p,q);count++;
     }
     count=Math.min(last/2,count+1);
     const window={lo:entry?0:last-count,hi:entry?count:last,roads:[]};
     if(entry)c.inlet=window;else c.merge=window;
     let metres=0;
     for(let n=-1;n<c.end-c.start&&metres<distance+36;n++){
       const i=start+(entry?n:-1-n),p=path[i],q=path[i+1];
       if(!p||!q||stunt(p)||stunt(q)||p.lip)continue;
       if(n>=0)metres+=dist(p,q);
       window.roads.push(i);
       for(let j=window.lo;j<window.hi;j++){
         const a=pts[j],b=pts[j+1];
         for(const s of [-1,1]){
           if(touches(offset(p,s*12.5*p.width),offset(q,s*12.5*q.width),a,b,a.roadHalf+.65,b.roadHalf+.65))p.junction=(p.junction||0)|bit(s);
           if(touches(offset(a,s*a.roadHalf),offset(b,s*b.roadHalf),p,q,13.25*p.width,13.25*q.width))a.junction=(a.junction||0)|bit(s);
         }
       }
     }
   }
 }
 return shortcuts;
}
// Locate a car between the same two cross-sections used by the road mesh.
function roadSample(k,p,q){
 const from=(k.x-p.x)*sin(p.h)+(k.z-p.z)*cos(p.h);
 const to=(q.x-k.x)*sin(q.h)+(q.z-k.z)*cos(q.h);
 if(from<-.001||to<-.001)return null;
 const u=lim(from/Math.max(.001,from+to),0,1),h=p.h+wrap(q.h-p.h)*u;
 const lane=(k.x-p.x-(q.x-p.x)*u)*cos(h)-(k.z-p.z-(q.z-p.z)*u)*sin(h);
 return {u,h,lane};
}
function enterPath(k,i){
 if(k.v<=0||k.air||k.fall||k.cutT!=null)return false;
 let best=Infinity,index=-1,progress=0;
 for(let n=0;n<shortcuts.length;n++){
   const c=shortcuts[n];if(!c.inlet.roads.includes(i))continue;
   // Measure the actual lane at the car, including a just-crossed checkpoint.
   let road=path[i],sample=roadSample(k,road,path[i+1]),indexOnRoad=i;
   if(!sample){
     for(const next of [i+1,i-1]){
       if(!c.inlet.roads.includes(next))continue;
       sample=roadSample(k,path[next],path[next+1]);
       if(sample){indexOnRoad=next;road=path[next];break}
     }
   }
   if(!sample)continue;
   const width=road.width+(path[indexOnRoad+1].width-road.width)*sample.u;
   if(sample.lane*c.side<Math.max(4,12*width*.36,dist(path[c.start],c.pts[0])*.48))continue;
   for(let j=0;j<c.inlet.hi;j++){
     const a=c.pts[j],b=c.pts[j+1],sample=roadSample(k,a,b);
     if(!sample||Math.abs(wrap(k.h+(k.slide||0)-sample.h))>1.05)continue;
     const d=Math.abs(sample.lane),half=a.roadHalf+(b.roadHalf-a.roadHalf)*sample.u;
     if(d>half-1.1||d>=best)continue;
     // Late entries must still be on shared pavement, travelling toward the fork.
     if(j>3&&!(a.junction||b.junction))continue;
     if(d>half*.55&&sample.lane*c.side<0&&c.side*sin(k.h+(k.slide||0)-road.h)<=.015)continue;
     best=d;index=n;progress=j+sample.u;
   }
 }
 if(index<0)return false;
 k.cutIndex=index;k.cutT=progress;k.cutBase=k.q+shortcuts[index].start-i;k.cutLane=0;k.wallSide=0;k.stall=0;
 k.routeStamp=null;
 return true;
}
function sharedExit(k,c,j,y){
 const window=j<c.inlet.hi?c.inlet:j>=c.merge.lo?c.merge:null;
 if(!window)return false;
 for(const i of window.roads){
   const p=path[i],q=path[i+1],sample=roadSample(k,p,q);if(!sample)continue;
   const {lane,u}=sample,width=p.width+(q.width-p.width)*u,bank=(p.bank||0)+wrap((q.bank||0)-(p.bank||0))*u;
   const level=(p.y||0)*(1-u)+(q.y||0)*u+lane*Math.tan(bank);
   if(Math.abs(lane)>13.25*width*cos(bank)-1.4||Math.abs(y-level)>.7)continue;
   if(window===c.merge)routeReward(k,c);
   k.q=k.cutBase+i-c.start;k.cutT=null;k.wallSide=0;k.stall=0;
   return true;
 }
 return false;
}
function awardBox(k,i){
 if((k.air&&!rampPickup(k,boxes[i]))||W.trial||W.cool[i]>W.time)return;
 if(W.bowl){const id=supply(i);if(takeSupply(k,id))W.cool[i]=W.time+(id>=10?12:6);return}
 if(k.item>=0)return;
 W.cool[i]=W.time+1.6;

 k.item=Math.floor(Math.random()*10);
 emitFX('pickup',k.item,k);
}
function collectBranch(k){
 if(k.cutT==null||k.item>=0||W.trial)return;
 for(const i of shortcuts[k.cutIndex].pickups){
   const b=boxes[i];if(Math.abs(k.cutT-b.at)<4&&dist(k,b)<(k.mag?12:4))awardBox(k,i);
 }
}
function tactics(k,q,goal){
 const road=path[q],dir=road.h;
 let ahead=Infinity,behind=Infinity,near=Infinity,pass=0;
 for(const b of W.k){
   if(b===k||b.end!=null||b.fall||k.cutT!=null&&k.cutIndex!==b.cutIndex)continue;
   const dx=b.x-k.x,dz=b.z-k.z,d=dx*dx+dz*dz;if(d>80*80)continue;
   const f=dx*sin(dir)+dz*cos(dir),l=dx*cos(dir)-dz*sin(dir);
   near=Math.min(near,d);
   if(f>0&&Math.abs(l)<7&&f<ahead){ahead=f;pass=l<0?1:-1}
   if(f<0&&Math.abs(l)<5)behind=Math.min(behind,-f);
 }
 if(!road.type&&!road.junction&&!road.runway&&k.cutT==null&&ahead<[44,28,38,22,40,26,33,30][k.d]&&W.difficulty>0){
   const lane=(k.x-road.x)*cos(dir)-(k.z-road.z)*sin(dir);
   const space=lim(lane+pass*[6,4,5,3,6,4,5,3][k.d],-6,6);
   goal=offset(path[(q+3)%N],space);
 }
 // Rotate route preferences through the field. Only CPU racers receive a steering target.
 if(k.bot&&!k.air&&!stunt(road)&&k.cutT==null&&!road.magnet){
   const lap=Math.max(0,Math.floor(k.q/N));
   for(const c of shortcuts){
     const d=path[c.start].floorMetres-road.floorMetres;
     if(d>172||d< -34||(k.slot+lap*5+W.id*3+c.design*5)%12>=[3,5,2,4,1,5,2,4][k.d])continue;
     const lead=lim(k.v*.32+8,20,55);
     if(d<=lead){
       const at=lim(lead-d,3,59);
       goal=c.pts.find(p=>p.floorMetres>=at)||c.pts[0]
     }else{
       const aim=path[Math.min(c.start,q+3)],f=lim((180-d)/100,0,1);
       goal=offset(aim,c.side*Math.min(10.8*aim.width,dist(c.pts[0],path[c.start]))*f)
     }
     break
   }
 }
 const i=k.item;
 const use=i===1?!k.shield&&near<1800:i===4?behind<30:i===6?near<300:i===9?near<860:i===7?!k.mag:i===0||i===8?!k.boost&&!road.type&&Math.abs(wrap(dir-k.h))<.33:ahead<[78,50,66,45,69,53,81,62][k.d];
 return {goal,use};
}
function markLap(k){
 if(W.bowl||k.q<=0||k.q%N||k.q/N<=(k.laps||0))return;
 k.laps=k.q/N;k.split=W.time-(k.lapStart||0);k.lapStart=W.time;
 k.bestLap=Math.min(k.bestLap||Infinity,k.split);
}
// Chassis settings shared by the simulation, animation and vehicle selector.
// Rates in s^-1, yaw in rad/s, acceleration and braking in m/s².
const handling=[
 {name:'Comet',feel:"Quick turn-in, forgiving exits",mph:325,accel:32,brake:68,yaw:2.1,fast:2.48,response:18,grip:1.04,drift:0.415,rotate:1.31,shoulder:35,drag:4,roll:.067,pitch:.036},
 {name:'Moon Skiff',feel:"Loose rear, long power slides",mph:335,accel:30,brake:65,yaw:1.94,fast:2.26,response:15.8,grip:0.97,drift:0.54,rotate:1.46,shoulder:51,drag:3.6,roll:.084,pitch:.049},
 {name:'Volt',feel:"Tight low turns, best on dirt",mph:330,accel:30.5,brake:66,yaw:2.16,fast:2.24,response:17.2,grip:1.07,drift:0.385,rotate:1.26,shoulder:74,drag:4.8,roll:.094,pitch:.053},
 {name:'Honeybee',feel:"Planted rear, steady braking",mph:333,accel:29.5,brake:70,yaw:1.88,fast:2.22,response:15.4,grip:1.08,drift:0.35,rotate:1.24,shoulder:48,drag:3.9,roll:.085,pitch:.047},
 {name:'Glacier',feel:"Heavy turn-in, fastest straight",mph:340,accel:29,brake:63,yaw:1.78,fast:2.11,response:15,grip:0.96,drift:0.5,rotate:1.42,shoulder:68,drag:5.4,roll:.123,pitch:.065},
 {name:'Ribbon',feel:"Fastest launch, sharp lean",mph:320,accel:34,brake:71,yaw:2.32,fast:2.55,response:21,grip:1.13,drift:0.32,rotate:1.18,shoulder:24,drag:5,roll:-.47,pitch:.055},
 {name:'Copper GT',feel:"Late braking, tightest fast turns",mph:323,accel:31,brake:79,yaw:2.19,fast:2.58,response:19.5,grip:1.21,drift:0.295,rotate:1.2,shoulder:22,drag:4.5,roll:.032,pitch:.022},
 {name:'Midnight',feel:"Smooth lean, sweeping turns",mph:331,accel:30.5,brake:65,yaw:1.91,fast:2.3,response:16.4,grip:1.01,drift:0.405,rotate:1.29,shoulder:31,drag:3.3,roll:-.32,pitch:.041}
];
const drivePull=[.90,.90,.905,.905,.905,.905,.92,.895];
const launchRate=(t,bowl)=>t.accel*(bowl?.62:1),brakeRate=(t,bowl)=>t.brake*(bowl?.58:1);
// At speed, tire grip limits yaw. A hop into a drift lets the chassis
// rotate earlier. Neither action supplies steering or brake input.
function cornerGrip(k,drift){
 if(W.bowl||k.air||k.cutT!=null)return 1;
 const i=trackIndex(k.q),p=path[i],q=path[(i+1)%N],safe=p.safe||q.safe;
 if(!safe)return 1;
 const u=segment(k).t,load=(p.load||0)*(1-u)+(q.load||0)*u;
 const limit=safe*(drift?1.42:1)*Math.sqrt(handling[k.c].grip);
 const overspeed=ease01((Math.abs(k.v)/limit-1)/.78);
 // Overspeed still widens the line, but never takes away most of the wheel.
 return 1-(k.bot?.84:drift?.21:.36)*load*overspeed
}
function raceBotTurn(k,i,a,top){
 if(k.air||k.cutT!=null||k.assist||stunt(path[i]))return top;
 const p=path[i],m=p.floorMetres+dist(p,path[(i+1)%N])*segment(k).t;
 const brake=brakeRate(handling[k.c],false);
 for(const c of courseTurns){
  const d=c.entry-m;
  if(d>340||m>c.release+14)continue;
  const limit=c.speed*(.83+.045*W.difficulty)*Math.min(1,Math.sqrt(handling[k.c].grip));
  const target=Math.sqrt(limit*limit+2*brake*.86*Math.max(0,d-32));
  top=Math.min(top,target);
  if(k.v>target+2)a.b=true;
 }
 // CPU drivers brake before a split that bends sharply across the approach.
 if(path[(i+3)%N].junction&&Math.abs(wrap(path[(i+4)%N].h-p.h))>.65){
   const safe=Math.min(110,brake*1.62);
   if(k.v>safe)a.b=true;
   top=Math.min(top,safe)
 }
 if(p.bend!=null&&!p.junction){
  let j=i;const ahead=m+lim(k.v*.4,16,36);
  while(j<N-2&&path[j+1].floorMetres<ahead)j++;
  const u=path[j],v=path[j+1],t=lim((ahead-u.floorMetres)/(v.floorMetres-u.floorMetres),0,1);
  const aim=offset({x:u.x+(v.x-u.x)*t,z:u.z+(v.z-u.z)*t,h:u.h+wrap(v.h-u.h)*t},(k.slot%4-1.5)*2.6);
  a.s=lim(3.08*wrap(angle(k,aim)-k.h-k.slide*.6),-1,1)
 }
 return top
}
function steerKart(k,a,dt,drift){
 const t=handling[k.c],input=lim(a.s||0,-1,1),speed=Math.abs(k.v)/(W.bowl&&k.bot?1.5:1);
 // Keep each chassis's turn-in time. A released or reversed control must
 // never keep steering a human driver in the previous direction.
 const rate=t.response*(!input||input*k.turn<0?1.48:1);
 if(!k.bot){
   if(input*k.turn<0)k.turn=0;
   else if(Math.abs(input)<Math.abs(k.turn))k.turn=input
 }
 k.turn+=(input-k.turn)*(1-Math.exp(-dt*rate));
 const fast=W.bowl?0:lim((speed-45)/58,0,1);
 const yaw=t.yaw+(t.fast-t.yaw)*ease01(fast);
 // Drift changes grip and side slip. Yaw always follows the wheel.
 const steer=drift?k.turn*t.rotate:k.turn;
 // Let a driver turn away from a wall at a crawl, using only their own input.
 const tightTurn=k.bot?W.bowl&&k.battleY<1:(W.bowl?k.battleBlocked:k.wallSide);
 const turningSpeed=tightTurn&&!k.air?3:9;
 const yawStep=(k.air?.63:1)*steer*yaw*cornerGrip(k,drift)*lim(k.v/(turningSpeed*(W.bowl&&k.bot?1.5:1)),-1,1)*dt;
 k.h+=yawStep;
 const load=lim(speed/(W.bowl?40:MAX),0,1)*Math.abs(k.turn);
 const slip=drift?-t.drift*k.driftSide*Math.abs(k.turn):-.06*k.turn*(1+load*.36)/t.grip;
 const recovery=drift?4.6*t.grip:9*t.grip;
 const slipStep=(slip-k.slide)*(1-Math.exp(-dt*recovery));
 // Velocity uses heading + slide. Keep new slip from overpowering a turn
 // or flicking the kart back across the lane when the drift ends.
 if(!W.bowl&&!k.bot){
   const change=yawStep*slipStep<0?Math.sign(slipStep)*Math.min(Math.abs(slipStep),.48*Math.abs(yawStep)):slipStep;
   if(input&&Math.abs(k.v)>.01)k.slide+=change;
   else k.slide+=lim(slipStep,-dt*1.45,dt*1.45)
 }else k.slide+=slipStep;
 const lean=k.air?0:k.turn*lim(speed/(W.bowl?28:62),0,1);
 k.lean=(k.lean||0)+(lean-(k.lean||0))*(1-Math.exp(-dt*t.response*.62));
}
const giantSeconds=3,giantPace=.78;
function giantTime(k){
 return !W.bowl&&k.giantAt!=null&&W.time>=k.giantAt?Math.max(0,k.giantAt+giantSeconds-W.time):0
}
function driveSpeed(k,a,dt,top,off){
 const t=handling[k.c],oldSpeed=k.v,brake=brakeRate(t,W.bowl);
 const throttle=k.bot&&!(W.bowl&&W.time<(k.botEscapeUntil||0))?1:lim(Number(a.g)||0,0,1),coast=!throttle&&!a.b&&!k.boost;
 let cap=a.b?-10:k.stun?Math.min(6,Math.max(0,k.v)):coast?0:k.boost?(W.bowl?(k.battlePad>.4?56*arenaDeck.scale:84):MAX):off?t.shoulder:Math.min(MAX,top-12*grade(k.x,k.z,k.h));
 if(throttle&&!k.boost&&!a.b&&!k.stun)cap*=throttle;
 if(k.spinUntil)cap=Math.min(cap,38);
 const pace=giantTime(k)>0?giantPace:1;
 if(cap>0)cap*=pace;
 if(coast&&!k.stun){
   const drag=(off?22*32/t.shoulder:t.drag)+Math.abs(k.v)*.075;
   k.v+=lim(-k.v,-drag*dt,drag*dt)
 }else{
   // Preserve the first few metres of launch, then taper torque through the upper gears.
   const ratio=lim(k.v/(W.bowl?(37+k.c*.65)*(k.bot?1.5:1):cruise(k.c)),0,1);
   const pull=drivePull[k.c]-.34*ease01((ratio-.08)/.86);
   const accel=k.boost?(W.bowl?44*1.5:68):launchRate(t,W.bowl)*(W.bowl&&k.bot?1.5:1)*(k.v<0?1:pull);
   const decel=a.b?brake:off&&!k.stun&&!k.boost?66*Math.sqrt(32/t.shoulder):W.bowl?38*(k.bot?1.5:1):66;
   k.v+=lim(cap-k.v,-decel*dt,accel*dt*pace)
 }
 k.rough=!!off;
 k.dive=(k.dive||0)+(lim((oldSpeed-k.v)/Math.max(.01,dt*brake),-1,1)-(k.dive||0))*(1-Math.exp(-dt*9));
 return throttle;
}
function routeReward(k,c){
 if(c.extraRows&&k.v>0&&k.routeStamp===k.cutBase&&k.rewardLap!==k.cutBase){
   k.rewardLap=k.cutBase;k.shield=Math.max(k.shield,3.5);emitFX('use',1,k)
 }
}
function bypass(k,dt,input,drift=false){
 if(!shortcuts.length||k.air||k.fall)return false;
 if(k.cutT==null&&!enterPath(k,trackIndex(k.q)))return false;
 const {start,end,pts}=shortcuts[k.cutIndex];
 const last=pts.length-1;let j=Math.min(last-1,Math.floor(k.cutT));
 if(k.bot){
   const look=lim(Math.abs(k.v)*.28+5,15,51),distAhead=pts[j].floorMetres+look;
   let next=j+1;while(next<last&&pts[next].floorMetres<distAhead)next++;
   const target=next===last&&distAhead>pts[last].floorMetres+2?
     offset(path[trackIndex(end+1)],shortcuts[k.cutIndex].side*Math.min(5,dist(pts[last],path[end])*.45)):pts[next];
   input={...input,g:1,s:lim(2.8*wrap(angle(k,target)-k.h),-1,1)};
 }
 let cap=cruise(k.c);
 if(k.bot){
   cap*=[.69,.85,1,1.045][W.difficulty];
   // Allow braking distance for tight shortcut curves and the first turn after merging.
   const at=pts[j].floorMetres,remaining=pts[last].floorMetres-at;
   const brake=brakeRate(handling[k.c],false)*.84;
   for(let i=j;i<last;i++){
     const a=pts[i],b=pts[i+1],ahead=a.floorMetres-at;
     if(ahead>300)break;
     const curve=Math.abs(wrap(b.h-a.h))/Math.max(.1,b.floorMetres-a.floorMetres);
     if(curve>.012)cap=Math.min(cap,Math.sqrt(84**2+2*brake*Math.max(0,ahead-16)));
   }
   if(remaining<320)for(const turn of courseTurns){
     const gap=turn.entry-path[end].floorMetres;
     if(gap<0||gap+remaining>320)continue;
     const speed=turn.speed*(.83+.045*W.difficulty)*Math.min(1,Math.sqrt(handling[k.c].grip));
     cap=Math.min(cap,Math.sqrt(speed*speed+2*brake*Math.max(0,remaining+gap-32)));
   }
   if(k.v>cap+2)input.b=true;
 }
 driveSpeed(k,input,dt,cap,false);
 steerKart(k,input,dt,drift);
 k.x+=sin(k.h+k.slide)*k.v*dt;k.z+=cos(k.h+k.slide)*k.v*dt;
 // Use the same cross-sections as the pavement, including when travelling backwards.
 const forward=p=>(k.x-p.x)*sin(p.h)+(k.z-p.z)*cos(p.h);
 while(j>0&&forward(pts[j])<0)j--;
 while(j<last-1&&forward(pts[j+1])>=0)j++;
 const a=pts[j],following=pts[j+1],along=forward(a),remaining=-forward(following);
 const u=lim(along/Math.max(.001,along+remaining),0,1),t=j+u;
 const dir=a.h+wrap(following.h-a.h)*u;
 const d=(k.x-a.x-(following.x-a.x)*u)*cos(dir)-(k.z-a.z-(following.z-a.z)*u)*sin(dir);
 const edge=a.roadHalf+(pts[j+1].roadHalf-a.roadHalf)*u-1.1,over=Math.abs(d)-edge,side=Math.sign(d);
 if(over<-.75)k.wallSide=0;
 if(over>0){
   if(sharedExit(k,shortcuts[k.cutIndex],j,a.y+(following.y-a.y)*u))return true;
   k.x-=side*cos(dir)*over;k.z+=side*sin(dir)*over;
   contactEdge(k,side,dir,true)
 }
 if(along<-.15&&j===0){k.q=k.cutBase-1;k.cutT=null;return true}
 // Credit a longer road once per lap after actually travelling its middle.
 if(j===last-1&&remaining<=0)routeReward(k,shortcuts[k.cutIndex]);
 if(j>=32&&j<=40&&k.v>0)k.routeStamp=k.cutBase;
 k.q=k.cutBase+Math.floor((end-start)*t/last);k.cutT=j===last-1&&remaining<=0?null:t;k.stall=0;return true;
}
function bankOf(k){if(W.bowl)return arenaDeck.roll(k);if(k.cutT!=null||k.air||k.fall)return 0;let {a,b,t}=segment(k);return (a.bank||0)+wrap((b.bank||0)-(a.bank||0))*t}
const labels={screw:'Corkscrew',tunnel:'Gallery tunnel',loop:'Sky loop',jump:'Hop ramp',bridge:'Sky bridge',hairpin:'Carousel · brake',glider:'Wing launch'};
// Display the next decision in metres, accounting for uneven checkpoint spacing.
function raceGuide(k,district){
 const {a,b,t}=segment(k),v=Math.max(0,k.v),r=trackIndex(k.q);
 const metres=m=>Math.max(10,Math.round(m/10)*10)+' m';
 if(k.fall)return ['Rescue incoming','warn'];
 if(k.air){
   const gravity=k.air===2?18:38;
   const seconds=(k.vy+Math.sqrt(k.vy*k.vy+2*gravity*Math.max(0,k.airY)))/gravity;
   return [seconds<1?'Landing · '+metres(seconds*v):k.air===2?'Wings out · Glide':'Airborne','flight']
 }

 if(k.cutT!=null){
   const c=shortcuts[k.cutIndex],i=Math.min(c.pts.length-2,Math.floor(k.cutT));
   const p=c.pts[i],q=c.pts[i+1],m=c.pts[c.pts.length-1].floorMetres-p.floorMetres-(q.floorMetres-p.floorMetres)*(k.cutT-i);
   const turn=c.nextTurn;
   if(turn){
     const d=m+turn.entry-path[c.end].floorMetres;
     const brake=Math.max(0,(v*v-turn.speed*turn.speed)/(2*handling[k.c].brake));
     if(d<Math.max(116,brake+1.4*v)){
       const arrow=turn.side>0?'◀':'▶',slow=v>turn.speed*1.08&&d<=brake+Math.max(34,v*.65);
       return [(slow?'Brake':'Merge')+' · '+arrow+' '+Math.round(turn.speed/MPH)+' MPH · '+metres(d),'warn']
     }
   }
   if(m<lim(v*1.7,74,200))return [m>22?'Merge · '+metres(m):'Merge now','merge'];
   return [c.name+' · '+c.reward,'fork'];
 }
 if(k.assist)return ['Magnetic grip · '+(a.type==='screw'||a.magnet==='screw'?signatures[W.id]:'Sky loop'),'flight'];
 if(a.runway||a.magnet)return ['Magnet pad · Hold speed','flight'];
 if(stunt(a))return [a.type==='screw'?signatures[W.id]:'Sky loop · Hold speed','flight'];
 const m=a.floorMetres+Math.hypot(dist(a,b),(b.y||0)-(a.lip?0:a.y||0))*t;
 for(const c of courseTurns){
  const d=c.entry-m,arrow=c.side>0?'◀':'▶';
  const brake=Math.max(0,(v*v-c.speed*c.speed)/(2*handling[k.c].brake));
  if(m>c.release+7||d>Math.max(93,brake+v*1.4))continue;
  if(d>brake+Math.max(34,v*.65))return [arrow+' '+c.name+' · '+metres(d),'warn'];
  if(v>c.speed*1.08&&!k.driftSide)return [arrow+' Brake or drift · '+Math.round(c.speed/MPH)+' MPH','warn'];
  return [arrow+' '+c.name+' · '+(k.driftSide?'Drifting':Math.round(c.speed/MPH)+' MPH'),'merge']
 }
 const range=lim(2.12*v,98,263);
 let nearest=null,delta=Infinity;
 for(const c of shortcuts){
   const d=path[c.start].floorMetres-m;
   if(d>=-20&&d<delta){nearest=c;delta=d}
 }
 if(nearest&&delta<range){
   const paired=shortcuts.some(c=>c!==nearest&&c.start===nearest.start);
   const name=paired?((nearest.side<0)===nearest.extraRows?'← Shield   Cut →':'← Cut   Shield →'):(nearest.side<0?'← ':'→ ')+nearest.label;
   return [name+(delta>19?' · '+metres(delta):''),'fork',nearest.start]
 }
 if(a.spanT!=null&&[0,4,8].includes(W.id)||a.type==='tunnel'&&[1,2,5,7,9,11].includes(W.id)||a.type==='hairpin'&&[3,6,10].includes(W.id))return [stageNames[W.id]+(a.type==='hairpin'?' · Brake':''),'flight'];
 if(a.type)return [labels[a.type]||district,a.type==='hairpin'?'merge':''];
 for(let i=r+1;i<N&&path[i].floorMetres-m<range;i++){
   const p=path[i],d=p.floorMetres-m;
   if(p.runway||p.magnet)return ['Magnet pad · '+metres(d),'flight'];
   if(p.type&&labels[p.type])return [(p.type==='hairpin'?'Hairpin':labels[p.type])+' · '+metres(d),p.type==='hairpin'?'merge':''];
   if(feature(i)==='gate'&&d<Math.min(150,range))return ['Moving obstacle · '+metres(d),'warn']
 }
 return [district,'']
}
function stunt(p){return p.type==='loop'||p.type==='screw'}
// Reversing past the grid is legal. Reject invalid counters without freezing every guest.
function validCheckpoint(q){return Number.isSafeInteger(q)&&Math.abs(q)<=1000000}
function trackIndex(checkpoint){return (checkpoint%N+N)%N}
// The road joins on lines perpendicular to the authored heading. Project
// onto both end lines so the same wheel position has one height at a join.
function gateDistance(k,p){return (k.x-p.x)*sin(p.h)+(k.z-p.z)*cos(p.h)}
function segment(k){const i=trackIndex(k.q??0),a=path[i],b=path[(i+1)%N];
 let t;
 if(stunt(a)){
   const dx=b.x-a.x,dz=b.z-a.z;
   t=k.railT??lim(((k.x-a.x)*dx+(k.z-a.z)*dz)/(dx*dx+dz*dz||1),0,1)
 }else{
   const from=gateDistance(k,a),to=-gateDistance(k,b);
   t=from<=0?0:to<=0?1:from/(from+to)
 }
 return {a,b,t}}
function poseRoad(k){if(W.bowl)return {y:k.battleY||0,pitch:arenaDeck.pitch(k)};if(k.cutT!=null){const pts=shortcuts[k.cutIndex].pts,j=Math.min(pts.length-2,Math.floor(k.cutT)),a=pts[j],b=pts[j+1];return {y:a.y+(b.y-a.y)*(k.cutT-j),pitch:Math.atan2(b.y-a.y,dist(a,b))}}if(k.fall)return {y:k.dropY,pitch:k.dropPitch};let {a,b,t}=segment(k),y=a.lip?0:(a.y||0)+deckLift(a),Y=(b.y||0)+deckLift(b);
 if(stunt(a)&&k.railT!=null){
   const roll=(a.bank||0)+wrap((b.bank||0)-(a.bank||0))*t;
   return {y:y+(Y-y)*t+k.lane*sin(roll),pitch:(a.pitch||0)+wrap((b.pitch||0)-(a.pitch||0))*t};
 }
 const bearing=a.h+wrap(b.h-a.h)*t,lane=(k.x-a.x-(b.x-a.x)*t)*cos(bearing)-(k.z-a.z-(b.z-a.z)*t)*sin(bearing);return {y:k.air?k.airY:y+(Y-y)*t+lane*Math.tan(a.type==="screw"?0:bankOf(k)),pitch:k.air?Math.atan2(k.vy,Math.max(35,k.v))*.45:a.type==='loop'?a.pitch+wrap((b.pitch||0)-a.pitch)*t:Math.atan2(Y-y,dist(a,b))}}
function specials(k,dt){
 if(W.bowl)return;
 if(k.air){k.vy-=(k.air===2?18:38)*dt;k.airY+=k.vy*dt;if(k.airY<=0){k.impactScale=lim(Math.abs(k.vy)/24,.6,1.4);emitFX("land",12,k);k.air=0;k.airY=k.vy=0}}
}
function recoverFall(k,dt){
 k.fall+=dt;k.dropV-=35*dt;k.dropY+=k.dropV*dt;
 k.x+=sin(k.h)*k.dropF*dt;k.z+=cos(k.h)*k.dropF*dt;
 k.dropPitch+=wrap(-.62-k.dropPitch)*(1-Math.exp(-dt*2));
 if(k.fall>=1.8||k.dropY< -5){
   const p=path[trackIndex(k.retry)];
   Object.assign(k,{q:k.retry,x:p.x,z:p.z,h:p.h,v:36,turn:0,slide:0,charge:0,driftSide:0,counterStep:0,hop:0,wallSide:0,railT:null,fall:0,assist:0,boost:0,stun:0,immune:1.3,stall:0});
 }
}
function chassisBearing(k){
 if(k.railT==null||k.fall)return k.h;
 const {a,b,t}=segment(k);return a.h+wrap(b.h-a.h)*t;
}
// Keep position, wheel contact and camera roll at the same instant on
// both the local 60 Hz simulation and slower multiplayer snapshots.
function ease01(t){t=lim(t,0,1);return t*t*(3-2*t)}
// Draw one continuous pose between physics samples. Keep both simulation
// records immutable, including when a replay or guest is displaying them.
function tweenPosture(sample,b,a,u){
 for(const field of ['turn','slide','v','lean','dive']){
   if(Number.isFinite(b[field])&&Number.isFinite(a[field]))sample[field]=b[field]+(a[field]-b[field])*u;
 }
 if(a.hop||b.hop){
   // A hop starts at full duration, so easing it up from zero would
   // display a complete extra hop in one frame.
   const first=(a.hop||0)>(b.hop||0)?hopDuration:b.hop||0;
   sample.hop=first+((a.hop||0)-first)*u;
 }
 return sample
}
// Sample the route for the rendered suspension and pitch.
function viewRouteSample(k){
 const fork=k.cutT==null?null:shortcuts[k.cutIndex],line=fork?fork.pts:path;
 const i=fork?lim(Math.floor(k.cutT),0,line.length-2):trackIndex(k.q);
 return {line,i,t:fork?lim(k.cutT-i,0,1):segment(k).t}
}
// Round the rendered pitch at crests. The physical contact height,
// launch impulse and magnetic track frame still come from poseRoad.
function displayPose(k){
 const pose=poseRoad(k);
 if(W.bowl||k.air||k.fall||k.railT!=null)return pose;
 const {line,i,t}=viewRouteSample(k),a=line[i],b=line[i+1];
 if(!b||a.lip||stunt(a)||stunt(b))return pose;
 const edge=t<.5?line[i-1]:line[i+2];
 if(!edge||edge.lip||stunt(edge)||b.lip&&t>=.5)return pose;
 const d=dist(a,b),weight=.5*(1-ease01(Math.min(t,1-t)*d/Math.max(.001,Math.min(6,d*.5))));
 if(weight>0){
   const left=t<.5?edge:b,right=t<.5?a:edge;
   const slope=Math.atan2((right.y||0)+deckLift(right)-(left.y||0)-deckLift(left),dist(left,right));
   pose.pitch+=wrap(slope-pose.pitch)*weight
 }
 return pose
}
function tweenKart(b,a,u,span=0){
 if(!b)return a;
 // A fast kart covers over 15 metres during a delayed network update.
 // Only extend the blend for plausible motion along the same road.
 const limit=!W.bowl&&span>0&&span<=.2&&!a.fall&&!b.fall&&Math.abs(a.q-b.q)<=3&&a.cutIndex===b.cutIndex&&
   (a.cutT==null)===(b.cutT==null)?Math.max(15,Math.min(MAX,Math.max(Math.abs(a.v||0),Math.abs(b.v||0)))*span+2):15;
 if(dist(a,b)>limit)return a;
 const h=b.h+wrap(a.h-b.h)*u;
 if((a.railT!=null)!==(b.railT!=null)&&!a.fall&&!b.fall&&Math.abs(a.q-b.q)===1){
   // Crossing the first or last magnet: sample the side of the joint
   // occupied by the interpolated vehicle, including in reverse.
   const x=b.x+(a.x-b.x)*u,z=b.z+(a.z-b.z)*u;
   const j=Math.max(a.q,b.q),edge=path[trackIndex(j)];
   const q=(x-edge.x)*sin(edge.h)+(z-edge.z)*cos(edge.h)<0?j-1:j;
   const sample={...a,x,z,h,q,railT:null};
   if(stunt(path[trackIndex(q)])){
     const {a:p,b:r,t}=segment(sample),angle=p.h+wrap(r.h-p.h)*t;
     sample.railT=t;
     sample.lane=(x-p.x-(r.x-p.x)*t)*cos(angle)-(z-p.z-(r.z-p.z)*t)*sin(angle)
   }
   return tweenPosture(sample,b,a,u)
 }
 if(a.railT!=null||b.railT!=null){
   if(a.fall||b.fall||a.railT==null||b.railT==null||Math.abs(a.q-b.q)>3)return a;
   const r=b.railT+(a.q-b.q+a.railT-b.railT)*u,n=Math.floor(r);
   const k={...a,h,q:b.q+n,railT:r-n,lane:b.lane+(a.lane-b.lane)*u};
   const {a:p,b:q,t}=segment(k);
   if(!stunt(p))return a;
   const bearing=p.h+wrap(q.h-p.h)*t,side=k.lane*cos(bankOf(k));
   k.x=p.x+(q.x-p.x)*t+cos(bearing)*side;
   k.z=p.z+(q.z-p.z)*t-sin(bearing)*side;
   return tweenPosture(k,b,a,u)
 }
 const sample={...a,x:b.x+(a.x-b.x)*u,z:b.z+(a.z-b.z)*u,h};
 if(!W.bowl){
   if(b.cutT!=null&&a.cutT!=null&&b.cutIndex===a.cutIndex)sample.cutT=b.cutT+(a.cutT-b.cutT)*u;
   if(!b.air&&a.air&&!b.fall&&a.q===b.q+1&&path[trackIndex(a.q)].lip){
     const lip=path[trackIndex(a.q)];
     if((sample.x-lip.x)*sin(lip.h)+(sample.z-lip.z)*cos(lip.h)<0){
       sample.q=b.q;sample.air=0;sample.airY=sample.vy=0
     }
   }
   if(b.air&&!a.air&&!a.fall&&b.airY>0&&b.airY<4&&u<1){
     sample.air=b.air;sample.airY=b.airY*(1-u);sample.vy=(b.vy||0)*(1-ease01(u))
   }
   if(b.air&&a.air&&Number.isFinite(b.airY)){
     sample.airY=b.airY+(a.airY-b.airY)*u;
     if(Number.isFinite(b.vy)&&Number.isFinite(a.vy))sample.vy=b.vy+(a.vy-b.vy)*u
   }
   // Sample the crossing using the interpolated chassis, never the next segment's banking early.
   if(!a.fall&&a.cutT==null&&b.cutT==null&&a.q===b.q+1&&b.air===a.air){
     const q=path[trackIndex(a.q)];
     if(gateDistance(sample,q)<0)sample.q=b.q
   }else if(!a.fall&&a.cutT==null&&b.cutT==null&&a.q===b.q-1&&b.air===a.air&&gateDistance(sample,path[trackIndex(b.q)])>=0)sample.q=b.q;
 }
 if(a.battleY!=null&&b.battleY!=null){sample.battleY=b.battleY+(a.battleY-b.battleY)*u;
   if(b.air&&u<1){
     sample.air=b.air;
     sample.vy=(b.vy||0)+((a.vy||0)-(b.vy||0))*u
   }
   arenaDeck.resolve(sample,b);sample.airY=sample.battleY;}
 return tweenPosture(sample,b,a,u)
}
// Motion for race items shares the same clock as the driver, trails and wheels.
// Local projectiles keep their identity. Network volleys share a cast
// number, with a separate lane for each missile in the same salvo.
function tweenShots(from,to,u){
 if(!from?.length||!to?.length||u>=1)return to;
 const local=!!from[0].ref;
 const key=s=>local?s.ref??s:s.cast*16+(s.lane||0);
 const index=local||W.bowl?new Map():null,used=index?null:new Set();
 if(index)for(const s of from)index.set(key(s),s);
 return to.map(s=>{
   if(s.i===4&&!W.bowl)return s;
   let last=index?.get(key(s));
   if(!index){
     let best=Infinity;
     for(const old of from){
       if(used.has(old)||old.i!==s.i||old.owner!==s.owner||old.life<s.life-.002||old.life-s.life>.16)continue;
       const error=dist(old,s)+8*Math.abs(wrap(old.h-s.h));
       if(error<best&&error<36){best=error;last=old}
     }
   }
   if(!last||W.bowl&&(s.cast==null||last.cast!==s.cast||last.owner!==s.owner||last.i!==s.i||
     last.field!==s.field||last.child!==s.child||s.age<last.age||dist(last,s)>28))return s;
   if(used)used.add(last);
   const out={...s,x:last.x+(s.x-last.x)*u,z:last.z+(s.z-last.z)*u,
     y:(last.y||0)+((s.y||0)-(last.y||0))*u,h:last.h+wrap(s.h-last.h)*u};
   if(W.bowl&&Number.isFinite(last.age)&&Number.isFinite(s.age))out.age=last.age+(s.age-last.age)*u;
   return out
 })
}
function stuntDrive(k,dt,carry=0){
 let {a,b,t}=segment(k);
 if(k.railT==null){
   if(carry>0)t=0;
   k.railT=t;k.retry=k.q-1;
   while(stunt(path[trackIndex(k.retry)]))k.retry--;
   k.lane=(k.x-a.x-(b.x-a.x)*t)*cos(a.h)-(k.z-a.z-(b.z-a.z)*t)*sin(a.h);
 }
 // Integrate the ordinary driving velocity in longitudinal and lateral surface coordinates.
 const bearing=a.h+wrap(b.h-a.h)*t,relative=wrap(k.h+k.slide-bearing);
 // The magnetic pad supplies surface contact. Drivers have to follow
 // the curve themselves. Only bots track changes in its bearing.
 k.lane+=sin(relative)*k.v*dt;
 let travel=carry+cos(relative)*k.v*dt;
 while(Math.abs(travel)>1e-8){
   const len=Math.max(.001,Math.hypot(dist(a,b),(b.y||0)-(a.y||0)));
   const forward=travel>0,available=len*(forward?1-k.railT:k.railT);
   if(Math.abs(travel)<available){k.railT+=travel/len;break}
   travel-=Math.sign(travel)*available;
   const exitPoint=forward?b:a;
   k.q+=forward?1:-1;
   a=path[trackIndex(k.q)];b=path[trackIndex(k.q+1)];
   if(!stunt(a)){
     if(k.bot)k.h+=wrap(exitPoint.h-bearing);
     const p=offset(exitPoint,k.lane);
     k.x=p.x+sin(exitPoint.h)*travel;k.z=p.z+cos(exitPoint.h)*travel;
     k.railT=null;k.assist=0;k.stall=0;return;
   }
   k.railT=forward?0:1;
 }
 t=k.railT;const h=a.h+wrap(b.h-a.h)*t,roll=(a.bank||0)+wrap((b.bank||0)-(a.bank||0))*t;
 if(k.bot)k.h+=wrap(h-bearing);
 k.x=a.x+(b.x-a.x)*t+cos(h)*k.lane*cos(roll);
 k.z=a.z+(b.z-a.z)*t-sin(h)*k.lane*cos(roll);k.stall=0;
 if(Math.abs(k.lane)>13.4*(a.width+(b.width-a.width)*t)||(!k.assist&&cos(poseRoad(k).pitch)*cos(roll)<0)){
   const pose=poseRoad(k);k.fall=.001;k.dropY=pose.y;k.dropPitch=pose.pitch;
   k.dropV=k.v*sin(pose.pitch);k.dropF=k.v*cos(pose.pitch);k.assist=0;k.boost=0;
 }
}

'use strict';
// Landmark geometry uses the same metre scale and forward axis as the race.
const GPScenery = (() => {
  function layout(id,path,branches){
    const pieces=[],rail=[];
    const at=type=>path.findIndex(p=>p.type===type);
    const node=i=>path[(i+path.length)%path.length];
    const put=(kind,p,side=0,lift=0,phase=0,yaw=p.h)=>{
      const o={kind,x:p.x+Math.cos(p.h)*side,z:p.z-Math.sin(p.h)*side,y:(p.y||0)+lift,h:yaw,phase};
      pieces.push(o);return o;
    };
    const hair=at('hairpin'),loop=at('loop'),screw=at('screw'),tunnel=at('tunnel');
    const hairBranch=branches.find(b=>b.start===hair);
    const mouth=hairBranch?.pts[3];
    const bendSide=i=>Math.sign(Math.sin(node(i+1).h-node(i-1).h))||1;
    const verge=(p,extra=4)=>13.5*(p.width||1)+extra;
    switch(id){
      case 0:{
        const p=node(hair-3);put('clockBridge',p);put('pendulum',p,0,32);
        for(const side of [-1,1])put('gear',p,side*24,18,side);
        if(mouth)put('clockArch',mouth);
        for(let j=1;j<47;j+=3){let a=node(hair+j);put('amber',a,-bendSide(hair+j)*verge(a,1.4))}
        break;
      }
      case 1:
        for(let j=0;j<48;j+=5){const p=node(hair+j),side=-bendSide(hair+j);
          put('cherry',p,side*verge(p,4),0,j,p.h+(side===1?Math.PI:0));
          put('lantern',p,side*verge(p,1.8),0,j)}
        break;
      case 2:{
        const p=node(loop-4);put('ship',p,64,0,0,p.h+.12);
        if(mouth){put('crane',mouth);put('container',mouth,0,14)}break;
      }
      case 3:{
        const p=node(tunnel-1);put('geode',p,-verge(p,9));put('prism',p,-verge(p,9),15);
        for(let j=0;j<6;j++)put('crystal',node(tunnel+j*2),verge(node(tunnel+j*2),3),0,j);
        break;
      }
      case 4:{
        const p=node(at('bridge')-2);put('forge',p);put('hammer',p,0,20);break;
      }
      case 5:{
        const p=node(at('jump')-3);put('sphinx',p,verge(p,20));put('sun',p,verge(p,20),26);break;
      }
      case 6:{
        let end=tunnel;while(node(end+1).type==='tunnel')end++;
        for(let j=tunnel;j<=end;j+=2){const p=node(j);put('icewall',p,-verge(p,3),0,j);put('iceCrack',p,-verge(p,2.2),0,j)}
        put('aurora',node(end+2),0,38);break;
      }
      case 7:{
        const p=node(tunnel-2);put('elderCap',p,verge(p,8));put('fireflies',p,verge(p,8),15);
        break;
      }
      case 8:{
        const p=node(at('bridge')-1);put('lighthouse',p,-verge(p,15));put('beacon',p,-verge(p,15),29);break;
      }
      case 9:{
        const from=path.findIndex(p=>p.detour!=null),end=path[from].detour;
        for(let j=0;j<=14;j++){
          const p=node(from+Math.round((end-from)*j/14)),side=j<8?1:j>11?-1:1-(j-8)/2;
          const o=put('railJoint',p,side*(verge(p,9)),18);
          if(j<8||j>11)put('railPier',p,side*verge(p,9));
          rail.push(o);
        }
        break;
      }
      case 10:{
        const p=node(at('glider')-3);put('skyGate',p);put('airship',p,-34,34);break;
      }
      case 11:{
        let end=screw;while(node(end+1).type==='screw')end++;
        for(let j=screw;j<=end;j+=3)put('glassRib',node(j));
        const p=node((screw+end)>>1);put('planet',p,26,42);break;
      }
    }
    rail.forEach((p,i)=>{p.metres=i?rail[i-1].metres+Math.hypot(p.x-rail[i-1].x,p.z-rail[i-1].z):0});
    return {pieces,rail};
  }
  function geometry(kind,{block:B,orb:O,quad:Q}){
    const navy='#29374e',metal='#61778c',brass='#d4934d',gold='#ffe395',pink='#f99dbf',ice='#a6edff',white='#fff4de';
    const tau=2*Math.PI,C=Math.cos,S=Math.sin;
    const ball=(x,y,z,w,h,l,col)=>O(x,y,z,w,h,l,col,14,7);
    // Tapered six-sided bars join diagonal trusses, curved ribs and branches.
    function rod(a,b,r,col,tip=r){
      const delta=b.map((v,i)=>v-a[i]),len=Math.hypot(...delta);
      if(!len)return;
      const [x,y,z]=delta.map(v=>v/len),m=Math.hypot(x,z);
      const u=m?[z/m,0,-x/m]:[1,0,0],v=[y*u[2]-z*u[1],z*u[0]-x*u[2],x*u[1]-y*u[0]];
      const pt=(p,i,r)=>p.map((val,j)=>val+r*(u[j]*C(i*tau/6)+v[j]*S(i*tau/6)));
      for(let i=0;i<6;i++){const normal=u.map((n,j)=>n*C((i+.5)*tau/6)+v[j]*S((i+.5)*tau/6));Q(pt(a,i,r),pt(a,i+1,r),pt(b,i+1,tip),pt(b,i,tip),col,normal)}
    }
    const bar=(a,b,r,col)=>rod(a,b,r,col);
    function hoop(x,y,z,rx,ry,r,col,start=0,end=tau){
      for(let j=0;j<24;j++){const t=start+(end-start)*j/24,u=start+(end-start)*(j+1)/24;
        bar([x+rx*C(t),y+ry*S(t),z],[x+rx*C(u),y+ry*S(u),z],r,col)}
    }
    function dial(x,y,z,r){
      ball(x,y,z,r,r,1,navy);hoop(x,y,z-1,r,r,.38,brass);
      for(let j=0;j<12;j++){const t=j*tau/12;bar([x+r*.76*S(t),y+r*.76*C(t),z-1.2],[x+r*.9*S(t),y+r*.9*C(t),z-1.2],.17,gold)}
      bar([x,y,z-1.4],[x-.47*r,y+.27*r,z-1.4],.24,white);bar([x,y,z-1.4],[x+.20*r,y+.65*r,z-1.4],.16,white);
    }
    // Local front is -Z. The same meshes feed the live loop and its side-view indicator.
    if(kind.startsWith('guardian-')){
      const id=Number(kind.slice(9)),ink=sentinels[id][1],black='#171533',wine='#902746',sky='#2374cb',violet='#592e99',sea='#157d91',orange='#ef8628';
      const both=fn=>{for(const s of [-1,1])fn(s)};
      const bead=(x,y,z,r,c)=>O(x,y,z,r,r,r,c,r>=9?18:10,r>=9?10:6);
      const spike=(x,y,z,dx,dy,dz,r,c)=>rod([x,y,z],[x+dx,y+dy,z+dz],r,c,.15);
      function eyes(x,y,z,r){
        both(s=>{
          bead(s*x,y,z,r,black);bead(s*x,y,z-r*.55,r*.71,ink);
          bead(s*x,y-1,z-r*.96,r*.43,black);bead(s*x-r*.25,y+r*.22,z-r*1.32,r*.23,'#ffffff');bead(s*x+r*.17,y-r*.32,z-r*1.37,r*.105,ice)
        })
      }
      function ray(n,r,fn){for(let i=0;i<n;i++){const a=tau*i/n;fn(S(a)*r,C(a)*r,i)}}
      if(id===0){ // enamel owl with a working clock motif
        ball(0,-9,1,33,42,25,brass);ball(0,16,0,39,29,24,navy);
        both(s=>{
          spike(25*s,29,0,15*s,27,0,11,brass);
          hoop(s*17,17,-22,15,15,3,gold);
          for(let j=0;j<5;j++)spike(28*s,4-j*5,4,(46-j*6)*s,20-j*11,2,9,j%2?metal:brass);
          for(let j=0;j<3;j++)bead(s*(11+5*j),-46,-5,4,gold)
        });
        dial(0,-21,-24,19);eyes(17,17,-23,11);spike(0,11,-25,0,-15,-6,7,orange)
      }else if(id===1){ // nine-tailed festival fox
        ray(9,1,(x,y,i)=>{const a=(i-4)*.49,X=S(a),Y=C(a);
          rod([0,-21,13],[57*X,52*Y,13],6,i%2?wine:pink,13);
          spike(57*X,52*Y,13,16*X,19*Y,0,13,white)});
        ball(0,-17,0,23,28,17,wine);ball(0,8,-6,32,24,21,white);
        both(s=>{spike(19*s,19,-7,11*s,29,0,14,white);spike(19*s,19,-17,10*s,22,0,8,pink);
          spike(24*s,3,-22,-10*s,-7,-3,3,wine);bead(19*s,-24,-12,7,gold)});
        eyes(12,10,-25,6);bead(0,-1,-28,4,black);
        ray(5,6,(x,y)=>bead(x,y+23,-24,4,pink));bead(0,23,-26,3,gold)
      }else if(id===2){
        ball(0,19,0,34,39,28,sea);
        for(let i=0;i<8;i++){
          let a=[0,1,0];
          for(let j=1;j<=9;j++){
            const d=i-3.5,b=[d*(5+j*1.66)+8*S(j*.8+i),-j*6+Math.abs(d)*j*1.5+9*C(j*.66+i),S(i)*12-6];
            rod(a,b,9-j*.72,i%2?sea:'#33aba0',8.4-j*.72);
            if(j%2)bead(b[0],b[1],b[2]-8+j*.55,3,white);a=b
          }
        }
        eyes(14,17,-24,10);hoop(0,-1,-29,6,7,3,navy);
        for(let j=-2;j<=2;j++)bead(j*9,41-j*j,-19,3,ink)
      }else if(id===3){
        both(s=>{
          for(let i=0;i<5;i++){
            const a=[s*14,0,2],b=[s*(71-i*6),40-16*i,4],c=[s*(58-i*6),16-15*i,0];
            Q(a,b,c,[s*20,-14,1],i%2?violet:'#893dcc');rod(a,b,3,ink,1)
          }
          spike(s*13,14,-7,s*8,29,0,10,violet)
        });
        ball(0,5,-6,24,21,18,black);eyes(10,6,-22,6);
        both(s=>spike(s*5,0,-23,0,-8,0,2,white));
        rod([0,-12,0],[0,-33,0],4,ink,18);spike(0,-33,0,0,-26,0,18,violet)
      }else if(id===4){
        B(0,0,0,31,29,21,metal,.83);B(0,29,0,23,14,16,navy);
        B(0,28,-17,18,5,2,ink);B(0,28,-20,11,2,1,gold);
        both(s=>{
          B(s*36,8,0,11,29,11,navy);B(s*36,37,0,13,4,13,orange);
          for(let j=0;j<3;j++)bead(s*(36+j*2),47+j*7,2,7-j,ink);
          bead(s*50,2,0,14,brass);B(s*53,-17,-9,14,15,14,black);
          for(let j=0;j<3;j++)B(s*(44+j*9),-18,-24,3,11,4,orange)
        });
        hoop(0,-1,-22,19,19,4,black);bead(0,-1,-20,17,ink);bead(0,-1,-30,10,gold);
        for(let i=-1;i<=1;i++)spike(13*i,-27,0,0,-28+8*Math.abs(i),0,8,orange)
      }else if(id===5){
        both(s=>{for(let i=0;i<8;i++)spike(10*s,6-i*4,3,(69-i*5)*s,34-i*10,0,7,[sky,gold,sea][i%3]);
          rod([12*s,15,-9],[26*s,44,0],3,gold,1)});
        ball(0,-6,-5,26,38,19,sea);ball(0,14,-9,20,14,15,navy);
        eyes(9,15,-22,5);B(0,-19,-24,2,20,2,gold);
        hoop(0,47,0,18,18,3,gold);bead(0,47,0,15,orange);
        ray(12,22,(x,y)=>spike(x,47+y,0,x*.26,y*.26,0,2,gold))
      }else if(id===6){
        ball(0,-5,0,24,33,17,ice);ball(0,-23,-12,15,12,14,white);
        bead(0,-21,-24,7,navy);eyes(11,1,-15,6);
        both(s=>{
          spike(s*14,5,0,28*s,16,0,10,sky);
          let a=[11*s,17,0];for(let j=0;j<4;j++){
            const b=[s*(28+10*j),25+8*j,2];rod(a,b,5-j,white,4-j);
            spike(b[0],b[1],2,(j-2)*5*s,18,0,4,ink);a=b
          }
          for(let j=0;j<4;j++)spike(17*s,-j*6,0,(12-j*2)*s,-30,0,9,j%2?sky:ice)
        });bead(0,14,-16,5,sky)
      }else if(id===7){
        rod([0,-39,0],[0,17,0],22,white,14);
        ball(0,19,0,53,22,37,'#cb405e');ball(0,12,0,51,13,37,orange);
        for(let i=-3;i<=3;i++)bead(i*13,25-i*i,-31+i*i,6,white);
        eyes(9,-11,-17,5);
        both(s=>{rod([12*s,-25,0],[42*s,-8,-3],5,sea,2);bead(s*43,-4,-3,10,ink);
          for(let j=0;j<4;j++)spike(s*j*5,-35,0,s*(j*8+4),-21+j*4,0,6,sea)});
        for(let i=-2;i<=2;i++)spike(8*i,35,0,3*i,24-6*Math.abs(i),0,6,gold)
      }else if(id===8){
        ball(0,3,0,26,17,28,navy);
        both(s=>{
          Q([0,14,0],[78*s,41,10],[49*s,-8,9],[10*s,-25,0],sky);
          rod([0,10,0],[78*s,41,10],9,sea,.3);
          for(let i=1;i<6;i++)bead(s*(14+i*8),8+i*3,0,4,ice);
          spike(14*s,6,-12,14*s,21,-11,6,white)
        });
        eyes(12,3,-24,7);let a=[0,-6,4];
        for(let j=1;j<14;j++){const b=[18*S(j*.42),-j*4,6];rod(a,b,6-j*.38,sea,5.7-j*.38);a=b}
        bead(...a,6,ink)
      }else if(id===9){
        B(0,2,0,30,20,18,black,.88);B(0,3,-19,27,14,2,violet);
        both(s=>{
          for(let j=0;j<3;j++)B(s*(8+j*4),5-j*3,-22,2,4,2,ink);
          for(let j of [-1,1]){
            const x=47*s,y=31*j;bar([0,0,2],[x,y,2],5,navy);
            hoop(x,y,0,19,19,4,metal);hoop(x,y,-4,15,15,2,ink);
            for(let i=0;i<3;i++)spike(x,y,0,14*S(i*tau/3),14*C(i*tau/3),0,4,ice)
          }
        });B(0,-8,-22,7,1,1,ice);bar([0,18,0],[0,35,0],2,metal);bead(0,36,0,6,ink)
      }else if(id===10){
        const skin='#edaa72';
        // Laurel, swept curls, forked beard, storm mantle and raised thunderbolt.
        ball(0,-15,0,30,33,20,sky);rod([-19,5,-13],[15,-38,-14],8,white,12);
        ball(0,23,-3,23,24,19,skin);
        for(let j=-4;j<=4;j++){
          bead(22*S(j*.48),24+21*C(j*.48),-6,10,white);
          bead(j*5,6+Math.abs(j)*2,-18,8,white)
        }
        both(s=>{
          bead(27*s,-3,0,13,skin);rod([27*s,-3,0],[45*s,s*13,-5],10,skin,7);
          bead(46*s,s*13,-5,9,gold);
          spike(6*s,8,-19,3*s,-24,0,11,white);
          rod([s*3,27,-23],[s*17,32,-18],3,white,2);
          for(let i=0;i<5;i++)spike(s*(4+i*5),37-i,-19+i*2,s*7,9,0,4,gold)
        });
        eyes(9,22,-21,4);bead(0,15,-24,4,skin);bead(-20,2,-21,6,gold);
        const bolt=[[66,59,-8],[43,21,-8],[60,25,-8],[37,-14,-8]];
        for(let j=1;j<4;j++)rod(bolt[j-1],bolt[j],5,ink,j===3?.1:4);
        for(let j=-3;j<=3;j++)bead(j*13,-44+3*Math.abs(j),0,14-j%2*3,j%2?ice:white)
      }else{
        // A living ringed planet with a streaming comet tail and moons.
        for(let i=-2;i<=2;i++)spike(i*9,12,9,36+i*3,53-i*i*5,0,10,i%2?ink:pink);
        bead(0,0,0,34,violet);eyes(13,4,-31,7);
        for(let i=0;i<32;i++){
          const pt=j=>[64*C(j*tau/32),21*C(j*tau/32)+10*S(j*tau/32)-8,44*S(j*tau/32)];
          bar(pt(i),pt(i+1),3,i%2?pink:ice);if(i%7===0)bead(...pt(i),6,gold)
        }
        bead(-45,35,0,12,ice);bead(32,-44,0,8,pink)
      }
      // Silhouette trim, enamel inlays and highlights sized to survive the small loop view.
      const snow='#fffaff',aqua='#75fffb',ruby='#f1415a',deep='#13264a';
      function jewel(x,y,z,r,color){
        const point=j=>[x+r*C(j*tau/6),y+r*S(j*tau/6),z];
        for(let i=0;i<6;i++){
          const tip=[x-r*.16,y+r*.21,z-r*.72];
          Q(point(i),point(i+1),tip,tip,i===2?snow:i%2?color:ink)
        }
      }
      function spark(x,y,z,r,c){
        for(let i=0;i<4;i++)spike(x,y,z,r*C(i*tau/4),r*S(i*tau/4),0,.24*r,c)
      }
      if(id===0){
        hoop(0,-21,-26,19,19,2.2,gold);
        ray(12,16,(x,y,i)=>bead(x,-21+y,-27,i%3?1.05:1.85,white));
        bar([0,-21,-28],[-10,-14,-28],1.3,gold);bar([0,-21,-28],[4,-9,-28],1.25,snow);bead(0,-21,-29,2,ruby);
        both(s=>{spike(5*s,27,-28,30*s,11,1,4.5,gold);
          for(let j=0;j<4;j++)rod([32*s,5-6*j,-3],[s*(68-6*j),20-15*j,-4],2.4,j%2?ice:gold,.3)})
      }else if(id===1){
        both(s=>{
          for(let j=0;j<3;j++)spike(17*s,-j*3,-22,17*s,4-j*4,2,1.25,wine);
          hoop(s*19,-24,-16,6,6,1.5,wine);
          bead(s*19,-24,-20,2,black);
          for(let j=0;j<3;j++)bead(s*(34+j*8),32-j*13,-5,2.8,gold)
        });
        jewel(0,-18,-21,7,ruby);spark(0,23,-30,6,snow)
      }else if(id===2){
        hoop(0,-1,-31,6,7,1.6,ink);
        both(s=>{for(let j=0;j<4;j++)bead(s*(16+j*4),37-5*j,-24,2.6-j*.32,aqua);
          spike(s*17,42,-12,s*8,15,0,5,gold)});
        jewel(0,41,-25,8,sky);bar([-20,36,-19],[20,36,-19],2.1,gold)
      }else if(id===3){
        both(s=>{for(let i=0;i<4;i++){
          const x=s*(57-i*6),y=27-16*i;
          spike(20*s,0,-2,x-20*s,y,0,2.1,pink);bead(x,y,-2,2.4,ice)
        }
        spike(13*s,16,-14,7*s,21,0,4,pink)});
        jewel(0,16,-24,5,pink);jewel(0,-32,-16,10,ice)
      }else if(id===4){
        ray(12,19,(x,y,i)=>bead(x,y-1,-26,1.9,i%2?metal:gold));
        both(s=>{
          for(let i=0;i<3;i++)B(34*s,11+i*6,-12,7,1.3,1,gold);
          for(let i=0;i<4;i++)B((6+4*i)*s,19,-18,1,2,1,brass);
          B(10*s,35,-20,10,1,2,metal)
        });jewel(0,-1,-40,9,snow)
      }else if(id===5){
        both(s=>{for(let j=0;j<6;j++){
          const y=-5-j*5;bar([s*3,y,-25],[s*(24-j*1.8),y+8,-19],1.3,gold);
          bead(s*(52-5*j),22-13*j,-3,2.4,ice)
        }});
        jewel(0,-4,-27,6,aqua);spark(0,47,-16,10,snow)
      }else if(id===6){
        both(s=>{for(let i=0;i<4;i++)jewel(s*(28+10*i),25+8*i,-5,3.7,sky);
          for(let i=0;i<3;i++)bead(s*(13+i*3),-7+i,-16,1.7,snow);
          spike(s*9,-29,-13,s*5,-24,0,5,white)});
        for(let i=0;i<6;i++)spike(0,15,-23,10*C(i*tau/6),10*S(i*tau/6),0,1.65,snow)
      }else if(id===7){
        for(let j=-5;j<=5;j++)bead(j*8.6,10+j*j*.12,-37+j*j*.56,2.1,ink);
        both(s=>{ball(s*14,-18,-15,4,2,1,pink);spark(s*43,-4,-14,6,snow);
          spike(s*3,-31,-16,s*21,10,0,5,sea)});
        jewel(0,34,-35,7,gold)
      }else if(id===8){
        both(s=>{for(let i=0;i<4;i++){
          rod([s*(19+i*6),-9+i,-4],[s*(69-i*4),33-i*9,-3],2.1,i%2?ice:aqua,.3)
        }
        spike(s*7,13,-22,20*s,6,0,2.6,ice)});
        jewel(0,11,-28,5,aqua);spark(18*S(13*.42),-52,-2,7,snow)
      }else if(id===9){
        both(s=>{for(let y of [-31,31]){
          bead(s*47,y,-7,5,ink);bead(s*47,y,-11,2.5,snow);
          for(let i=0;i<8;i++)bead(s*47+18*C(i*tau/8),y+18*S(i*tau/8),-5,1.8,aqua)
        }
        for(let i=0;i<3;i++)B(s*(22-5*i),-17,-20,1.65,1,1,aqua)});
        spark(0,36,-7,7,snow)
      }else if(id===10){
        // Filigree, layered beard, gold clasps and a white-hot fork of lightning.
        both(s=>{
          for(let j=0;j<4;j++)spike(s*(3+j*4),8+j,-25,3*s,-24+5*j,1,4.5,j%2?white:snow);
          rod([s*2,14,-27],[s*16,10,-24],3.4,snow,1);
          hoop(26*s,0,-11,9,9,2,gold);jewel(26*s,0,-14,5,sky);
          for(let j=0;j<3;j++)bead(s*(16+10*j),-39+(j%2)*4,-15,8-j,white)
        });
        bar([-24,3,-23],[9,-39,-21],1.9,gold);bar([-12,7,-22],[20,-34,-20],1.9,gold);
        jewel(0,39,-21,5,sky);
        const flash=[[66,59],[43,21],[60,25],[37,-14]];
        for(let i=1;i<4;i++)bar([...flash[i-1].slice(0,2),-13],[...flash[i].slice(0,2),-13],1.8,snow);
        spark(65,58,-14,10,white)
      }else{
        both(s=>{for(let j=0;j<3;j++)spark(s*(6+j*8),24-j*3,-28,3+j*.8,j%2?pink:ice);
          ball(s*20,-5,-29,5,2,1,pink)});
        hoop(0,-2,-34,5,4,1.25,white,Math.PI,2*Math.PI);spark(-45,35,-13,7,snow);
        spike(-8,32,5,24,32,0,4,gold)
      }
      return
    }
    if(kind.startsWith('sky-')){
      const name=kind.slice(4),id=skyResidents.findIndex(pair=>pair.includes(name)),[body,trim,ink]=cityColors[id];
      const wing=(x,y,z,w,tip,depth,color)=>Q([x,y,z-depth],[x+w,tip,z],[x+w*.84,tip,z+depth*.5],[x,y,z+depth],color);
      const hull=(w,h,l,color)=>ball(0,0,0,w,h,l,color);
      const strut=(a,b,r=.55,c=brass)=>bar(a,b,r,c);
      const fin=(x,y,z,w,h,col)=>B(x,y,z,w,h,1.4,col,.08);
      const plane=(w,col)=>{hull(3,2.9,10,body);for(const side of [-1,1]){wing(0,0,0,side*w,1,4,col);wing(0,1,-8,side*5,2,2,trim)}fin(0,3,-8,1.5,3,col);ball(0,2.6,2,2,1.4,3,ice)};
      switch(name){
        case 'mailplane':plane(15,ink);for(const d of [-1,1]){wing(0,4.5,0,d*14,4.5,3.6,ink);strut([d*9,0,0],[d*9,4.5,0])}break;
        case 'gyroscope':hoop(0,0,0,10,10,1,brass);hoop(0,0,0,13,4,.65,gold);hull(4,5,4,body);break;
        case 'paperCrane':hull(2.5,2.3,6,white);wing(0,1,0,-12,8,4,pink);wing(0,1,0,12,8,4,white);strut([0,0,4],[0,5,9],1.1,white);strut([0,5,9],[0,4,13],.75,gold);break;
        case 'lanternTrain':for(let j=0;j<3;j++){const x=j*6-6,y=2*S(j);ball(x,y,0,3.1,4,3,j===1?gold:pink);B(x,y-4.2,0,2,.45,2,brass);strut([x,y-4,0],[x,y-7,0],.20,ink)}break;
        case 'floatplane':plane(14,white);for(const d of [-1,1]){ball(d*4,-4.1,0,1.3,1.2,8,ink);strut([d*4,-3,0],[d*2,0,1])}break;
        case 'gullPair':for(let j=0;j<2;j++){const x=j*10-5,y=j*3,z=j*3;ball(x,y,z,1.4,1.3,4,white);for(const d of [-1,1]){wing(x,y,z,d*5,y+2.4,1.9,white);wing(x+d*5,y+2.4,z,d*4,y+.9,1.2,metal)}}break;
        case 'prismRay':hull(3,2,6,'#a2dcdf');for(const d of [-1,1])wing(0,0,0,d*14,4.3,7,'#ad84dd');strut([0,0,-4],[0,1,-16],.65,ice);break;
        case 'surveyPod':hull(5,5,5,trim);for(const d of [-1,1]){strut([0,0,0],[d*9,1,0]);hoop(d*9,1,0,3.7,2.5,.7,ice)}ball(0,-3,3,2,2,2,ice);break;
        case 'tug':hull(4,4,12,'#ae724e');for(const d of [-1,1]){B(d*4,1,0,1,1,7,metal);B(d*3,5,-4,.9,3,1,brass)}B(0,-4,0,3,1.3,6,trim);break;
        case 'cargoCradle':ball(0,6,0,9,5,6,ink);for(const x of [-5,5])strut([x,4,0],[x,-5,0]);B(0,-6,0,6,2.8,3.8,metal);B(0,-6,0,1,2.9,3.9,brass);break;
        case 'carpet':for(let j=-3;j<3;j++){const h=S(j*.8)*1.6,H=S((j+1)*.8)*1.6;Q([-6,h,j*3],[6,h,j*3],[6,H,(j+1)*3],[-6,H,(j+1)*3],j%2?ink:trim)}for(const d of [-1,1])strut([d*5,1,-9],[d*5,-2,-12],.36,gold);break;
        case 'ibis':hull(1.8,2,5,white);for(const d of [-1,1])wing(0,0,0,12*d,3.4,3.4,white);strut([0,1,3],[0,3,9],.93,white);strut([0,3,9],[0,1.4,13],.55,brass);break;
        case 'cableCabin':B(0,-2,0,4.8,3.7,5.5,ink,.9);B(0,-1,0,4.85,1.5,5.58,ice);B(0,2,0,5.2,.56,6,trim);strut([0,2,0],[0,8,0]);hoop(0,8,0,2,2,.5,metal);break;
        case 'snowGlider':hull(1.6,1.5,8,body);for(const d of [-1,1]){wing(0,1,2,d*19,3,2.3,white);wing(0,0,-6,d*4,1.2,1.4,ink)}break;
        case 'wingSeed':ball(0,0,0,2.3,3.4,2,brass);for(const d of [-1,1]){wing(0,2,0,11*d,5,3.4,ink);strut([0,2,0],[d*10,4.8,0],.22,gold)}break;
        case 'fireflyCluster':for(let j=0;j<5;j++){const x=(j-2)*4,y=4*S(2*j),z=3*C(j);ball(x,y,z,1.35,1.2,2,gold);for(const d of [-1,1])wing(x,y+.5,z,d*2.4,y+2,1.5,ice)}break;
        case 'rescuePlane':plane(16,ink);for(const d of [-1,1]){ball(d*7,0,1,2,1.8,4,white);strut([d*7-3,0,5],[d*7+3,0,5],.32,metal)}break;
        case 'weatherKite':Q([0,7,0],[7,0,0],[0,-8,0],[-7,0,0],ink);strut([-7,0,0],[7,0,0],.25,white);for(let j=0;j<4;j++)strut([2*S(j),-8-2*j,0],[2*S(j+1),-10-2*j,0],.3,j%2?gold:white);break;
        case 'skyTram':B(0,0,0,4,3,11,trim,.85);B(0,1,0,4.1,1.4,10,ice);for(let z=-8;z<=8;z+=4)B(0,1,z,4.2,1.6,.24,body);B(0,-3.2,0,3.6,.32,10,ink);break;
        case 'lightCycle':hull(2,2,6,trim);for(const z of [-5,5]){ball(0,-1,z,2.7,2.7,1.5,ink);B(0,-1,z,1.3,1.3,1.6,metal)}wing(0,0,-2,6,1.5,2,pink);wing(0,0,-2,-6,1.5,2,pink);break;
        case 'royalBarge':B(0,0,0,4,2,11,brass,1.3);B(0,3,0,3,1.4,5,body);for(const d of [-1,1]){strut([d*3,1,0],[d*8,5,0]);ball(d*8,6,0,3.3,4.5,7,white)}break;
        case 'bannerSwan':hull(2.8,2.5,6,white);for(const d of [-1,1])wing(0,1,0,d*10,7,4,white);strut([0,0,4],[0,6,7],1.2,white);ball(0,6.5,8,1.4,1.3,2,gold);Q([0,0,-4],[0,-3,-4],[0,-5,-14],[0,-2,-14],ink);break;
        case 'solarProbe':B(0,0,0,3,3,4,brass);for(const d of [-1,1])for(let j=1;j<=3;j++){B(d*(2+j*3.5),0,0,1.6,.3,4,body);B(d*(2+j*3.5),.35,0,.15,.10,4,ice)}hoop(0,5,0,3.2,2,.4,white);break;
        case 'seedCapsule':hull(4,7,4,'#90c3b0');hoop(0,0,0,7.5,2.3,.62,gold);B(0,-7,0,2.4,1.1,2.4,metal);for(const d of [-1,1])wing(0,0,0,d*6,-4,2.5,ink);break;
      }return
    }
    if(kind==='course-warning'){
      B(0,2.9,0,.18,2.9,.18,navy);B(0,5.3,0,1.55,1.37,.15,navy);
      Q([-1.35,4.2,-.18],[1.35,4.2,-.18],[0,6.48,-.18],[0,6.48,-.18],'#ffcf51');
      B(0,5.36,-.23,.12,.47,.08,navy);B(0,4.60,-.23,.13,.13,.08,navy);return
    }
    if(kind.startsWith('hazard-')){
      const id=Number(kind.slice(7)),[wall,roof,trim]=cityColors[id];
      // The striped undercarriage identifies the collision footprint from either approach.
      B(0,.68,0,2.7,.42,1.43,roof);B(0,1.15,0,2.76,.16,1.49,trim);
      for(const x of [-2.35,2.35])for(const z of [-1.16,1.16]){
        ball(x,.47,z,.43,.46,.38,navy);B(x,1.42,z,.21,.23,.21,'#ffe582');
      }
      for(const z of [-1.46,1.46])for(let x=-2;x<=2;x+=1)B(x,.76,z,.25,.17,.05,white);
      switch(id){
        case 0: // Oversize escapement wheel on a clockmaker's dolly
          hoop(0,3.55,0,2.05,2.05,.32,brass);
          for(let j=0;j<12;j++){let x=C(j*tau/12),y=S(j*tau/12);bar([1.95*x,3.55+1.95*y,0],[2.4*x,3.55+2.4*y,0],.30,gold);if(j%2===0)bar([0,3.55,0],[1.95*x,3.55+1.95*y,0],.20,brass)}ball(0,3.55,0,.52,.52,.48,metal);break;
        case 1: // Flower-market tea cart
          B(0,1.92,0,2.28,.67,1.13,wall);for(const x of [-1.9,1.9])B(x,3.35,0,.13,1.45,.13,brass);
          B(0,4.85,0,2.65,.48,1.44,pink,.69);for(const x of [-1.55,0,1.55]){ball(x,3.91,-.85,.42,.57,.41,gold);ball(x,2.9,0,.68,.4,.60,'#e995ac')}break;
        case 2: // Sail loft freight crate, rope braces and signal pennant
          B(0,2.62,0,2.22,1.34,1.15,'#ac7651');for(const x of [-1.8,1.8])B(x,2.62,0,.13,1.38,1.18,trim);
          for(const z of [-1.18,1.18])bar([-2.12,1.4,z],[2.12,3.85,z],.14,white);
          B(1.9,4.62,0,.08,.82,.08,brass);Q([1.9,5.38,0],[.28,5.16,0],[1.9,4.75,0],[1.9,4.75,0],trim);break;
        case 3: // Faceted mine cart load
          B(0,1.92,0,2.28,.66,1.15,metal,1.14);for(const j of [-1,0,1]){const h=j?.85:1.45;B(j*1.24,2.6+h,0,.64,h,.71,j?'#74dbc9':'#c393ff',.77);B(j*1.24,2.94+h*2,0,.50,.40,.54,white,.035)}break;
        case 4: // Foundry crucible with glowing rim
          B(0,2.56,0,1.78,1.22,1.03,metal,1.2);B(0,3.85,0,2.22,.2,1.28,'#ffb957');B(0,4.03,0,1.9,.09,1.04,'#ff6b39');
          for(const x of [-2.38,2.38]){B(x,2.45,0,.23,1.21,.35,brass);bar([x,3.6,0],[x,4.76,0],.13,metal)}break;
        case 5: // Covered spice wagon with jars
          B(0,1.77,0,2.4,.48,1.2,wall);for(const x of [-2,2])B(x,3.1,0,.13,1.24,.13,brass);B(0,4.5,0,2.6,.44,1.46,'#55aba2',.75);
          for(const x of [-1.38,0,1.38]){ball(x,2.65,-.3,.59,.64,.57,x?'#c77b46':gold);B(x,3.22,-.3,.33,.13,.33,roof)}break;
        case 6: // Alpine rescue sled carrying blue ice
          for(const z of [-1.15,1.15])bar([-2.6,.33,z],[2.68,.65,z],.15,ice);
          for(const x of [-1.3,.35,1.52]){const h=x===.35?1.8:1.05;B(x,1.34+h,0,.79,h,.94,'#77c9e2',.62);B(x,1.68+2*h,0,.51,.37,.60,white,.06)}break;
        case 7: // Giant spotted mushroom delivery
          for(const x of [-1.25,1.02]){const y=x<0?3.2:4.05;B(x,(y+1.2)/2,0,.41,(y-1.2)/2,.48,'#f9dfbf');ball(x,y,0,1.43,1.02,1.28,x<0?'#d69b5e':'#bd6089');
          for(const d of [-.47,.47])ball(x+d,y+.61,-.68,.25,.14,.19,white)}break;
        case 8: // Coastal rescue dinghy on its trailer
          B(0,2.12,0,1.98,.78,.84,'#ed7759',1.32);B(0,2.94,0,2.6,.14,1.18,white);
          B(.28,3.38,0,1,.42,.69,roof,.72);hoop(-1.25,3.25,-.85,.54,.54,.16,gold);B(.53,4.15,0,.10,.43,.10,metal);ball(.53,4.66,0,.25,.23,.25,trim);break;
        case 9: // Two neon arcade cabinets on a delivery trolley
          for(const x of [-1.15,1.15]){B(x,2.97,0,1.02,1.65,1.04,roof);B(x,3.45,-1.05,.8,.61,.08,x<0?'#76e8ec':'#e996e2');B(x,2.38,-1.13,.94,.16,.22,wall);B(x,4.72,0,1.10,.21,1.14,trim)}break;
        case 10: // Royal carriage with crown finials
          B(0,2.56,0,2.14,1.21,1.1,wall,.92);for(const x of [-1.14,1.14])B(x,2.95,-1.08,.65,.56,.08,roof);
          B(0,3.9,0,2.26,.34,1.26,trim,.75);for(const x of [-1.48,0,1.48]){B(x,4.42,0,.38,.52,.38,gold,.08);ball(x,5,0,.19,.2,.19,pink)}break;
        case 11: // Observatory rover with armillary instrument
          B(0,1.81,0,1.96,.53,1.05,wall,.78);B(0,2.68,0,.38,.49,.4,metal);ball(0,4.05,0,1.04,1.04,1.04,trim);
          hoop(0,4.05,0,1.96,1.5,.15,gold);hoop(0,4.05,0,1.72,.56,.12,ice);ball(1.73,4.70,0,.3,.3,.3,white);break;
      }return
    }
    if(kind.startsWith('fork:')||kind.startsWith('promenade:')){
      const [family,venue,variant]=kind.split(':'),id=Number(venue),v=Number(variant),[wall,roof,trim]=cityColors[id];
      const post=(x,y,z,w,h,col)=>B(x,y,z,w,h,w,col);
      if(family==='fork'){
        post(0,2,0,.24,2.1,roof);B(0,4.2,0,1.65,1.48,.22,trim);
        B(0,4.2,-.24,1.47,1.31,.09,roof);
        for(const [x,y,X,Y] of [[0,-1,0,1],[0,-.35,v*.95,.65],[v*.95,.65,v*.48,.65],[v*.95,.65,v*.95,.17]]){
          bar([x,y+4.2,-.36],[X,Y+4.2,-.36],.13,white)
        }return
      }
      B(0,.2,0,2.1,.25,1.65,roof,.94);
      switch(id){
        case 0: // Enamel station clocks and brass flywheels
          post(0,2,0,.24,2,roof);if(!v)dial(0,4.8,0,1.65);
          else{hoop(0,4,0,1.55,1.55,.26,brass);for(let j=0;j<8;j++)bar([0,4,0],[1.7*C(j*tau/8),4+1.7*S(j*tau/8),0],.14,gold)}break;
        case 1: // Lantern garlands and planted blossom urns
          if(!v){for(const x of [-1.8,1.8])post(x,2.7,0,.13,2.7,roof);bar([-1.8,5.4,0],[1.8,5.4,0],.09,trim);
            for(const x of [-1.2,0,1.2]){bar([x,5.4,0],[x,4.65,0],.05,roof);ball(x,4.15,0,.48,.61,.48,x?pink:gold)}}
          else{B(0,1,0,1.28,1,.95,wall,.7);for(let j=0;j<5;j++){let x=(j-2)*.65,y=3.3+S(j);bar([0,1.5,0],[x,y,0],.12,brass);ball(x,y,0,.76,.6,.65,j%2?pink:white)}}break;
        case 2:case 8: // Sailmakers' pennants and rescue stations
          if(id===2&&!v){post(0,3,0,.14,3,brass);Q([0,5.9,0],[-1.8,2.1,0],[0,2.2,0],[0,2.2,0],white);Q([.16,5.1,0],[.16,2.2,0],[1.4,2.4,0],[1.4,2.4,0],trim)}
          else if(id===8&&!v){B(0,1.6,0,1.05,1.6,.96,white,.68);B(0,3.42,0,.76,.52,.76,trim);ball(0,4.3,0,.68,.58,.68,gold);B(0,5,0,.94,.27,.94,roof,.2)}
          else{post(0,1.9,0,.2,1.9,roof);hoop(0,2.8,-.3,1.35,1.35,.3,trim);for(let j=0;j<4;j++)hoop(0,2.8,-.3,1.35,1.35,.32,white,j*tau/4,j*tau/4+.36)}break;
        case 3:case 11: // Geode cases and observatory instruments
          if(id===3){B(0,.75,0,1.7,.55,1.1,wall,.84);for(let j=-1;j<=1;j++){let h=1.1+(j===0?.95:0);B(j,1+h,0,.56,h,.56,j?trim:'#ac83e9',.65);B(j,1+2*h+.32,0,.37,.35,.37,white,.02)}if(v)hoop(0,3,0,1.98,2.65,.12,gold)}
          else{post(0,1.8,0,.32,1.8,wall);ball(0,3.8,0,1.05,1.05,1.05,trim);hoop(0,3.8,0,1.95,v?.72:1.72,.11,gold);ball(1.74,4.4,0,.35,.35,.35,white)}break;
        case 4: // Foundry pressure gauges and copper pipe manifolds
          for(const x of [-1.2,1.2]){post(x,1.6,0,.48,1.6,brass);B(x,2.6,0,.57,.15,.57,metal)}bar([-1.2,3.15,0],[1.2,3.15,0],.42,brass);
          if(v)dial(0,4.15,0,1.08);else{hoop(0,3,-.6,1,1,.2,trim);bar([-1,3,-.6],[1,3,-.6],.1,gold)}break;
        case 5:case 10: // Tiled fountain bowls and gilded royal standards
          if(!v){B(0,.72,0,1.9,.5,1.5,wall,.85);B(0,1.25,0,1.65,.12,1.25,'#67cfc8');post(0,2,0,.35,.9,trim);ball(0,3.15,0,.7,.7,.7,gold)}
          else{post(0,3.2,0,.16,3.2,trim);bar([-1.6,5.9,0],[1.6,5.9,0],.13,gold);Q([-1.2,5.75,0],[1.2,5.75,0],[.85,3.1,0],[-.85,3.1,0],roof);ball(0,4.55,-.13,.48,.52,.1,trim);ball(0,6.56,0,.3,.3,.3,gold)}break;
        case 6: // Ski racks and snow-capped trail lamps
          if(!v){bar([-1.8,2,0],[1.8,2,0],.16,brass);for(let j=0;j<4;j++){let x=j*.76-1.3;bar([x,.55,-.3],[x+.48,3.7,.15],.21,j%2?trim:'#82bbdc')}}
          else{post(0,2.3,0,.28,2.3,roof);ball(0,4.6,0,.8,.94,.8,gold);B(0,5.6,0,1.1,.57,1.1,white,.06)}break;
        case 7: // Spores and curling fern fronds
          for(let j=0;j<3;j++){let x=j-1,h=2.3+(j===1?.8:0);if(!v){post(x,h/2,0,.21,h/2,white);ball(x,h,0,.94,.54,.8,j===1?trim:'#b27dd1');ball(x-.18,h+.45,-.1,.19,.1,.18,white)}
            else{bar([0,.5,0],[x*1.5,h,0],.13,wall);for(let n=1;n<=3;n++)ball(x*n*.46,h*n/3,0,.62,.30,.35,'#87bd88')}}break;
        case 9: // Neon arcade cabinets and split-height light pylons
          if(!v){B(0,1.9,0,1.2,1.7,.82,roof);B(0,2.45,-.86,.94,.63,.08,trim);B(0,1.46,-.94,1.16,.15,.3,'#c17ae5');B(0,3.68,0,1.3,.24,1,wall)}
          else for(const x of [-1,0,1]){const h=2.5+(x===0?1.2:0);post(x,h/2,0,.32,h/2,roof);B(x,h/2,-.33,.12,h*.43,.06,x?trim:'#ec89cb')}break;
      }return
    }
    if(kind.startsWith('shop-')){
      const motifs=kind.slice(5),id=shopSign.indexOf(motifs),[,rim,accent]=cityColors[id];
      const stick=(x,y,X,Y,r=.16,c=accent)=>bar([x,y,0],[X,Y,0],r,c);
      if(motifs==='clock'){dial(0,0,0,1.65);return}
      if(motifs==='fan'){for(let i=0;i<7;i++){const t=(i+1)*Math.PI/8;stick(0,-1.1,2*C(t),2*S(t),.27,i%2?pink:gold)}return}
      if(motifs==='pennants'){stick(-2,1.1,2,1.1,.08,white);for(let j=0;j<3;j++){let x=-2+j*1.4;Q([x,1,0],[x+1,1,0],[x+.22,-.55,0],[x+.22,-.55,0],[accent,white,'#38b7bd'][j])}return}
      if(motifs==='gem'){B(0,-.8,0,1.28,1,.85,accent,.03);B(0,.7,0,1.3,.65,.86,'#b993ef',.45);return}
      if(motifs==='hammerSign'){stick(-1.4,-1.5,.8,1,.34,brass);stick(-.35,1.7,1.7,.15,.58,metal);return}
      if(motifs==='spiceLamp'){ball(0,0,0,1.2,1.45,1.2,gold);B(0,1.45,0,1.16,.45,1.16,rim,.18);B(0,-1.45,0,.78,.22,.78,brass);return}
      if(motifs==='flake'){for(let j=0;j<6;j++){const x=C(j*tau/6),y=S(j*tau/6);stick(0,0,x*2,y*2,.14,ice);for(const d of [-1,1])stick(x,y,x*1.34-d*y*.52,y*1.34+d*x*.52,.11,white)}return}
      if(motifs==='cap'){B(0,-.7,0,.38,.9,.38,white,.75);ball(0,.45,0,1.8,1.15,1.4,accent);ball(-.55,1.3,-.3,.32,.18,.28,white);return}
      if(motifs==='buoy'){hoop(0,0,0,1.4,1.4,.35,accent);for(let j=0;j<4;j++)hoop(0,0,0,1.4,1.4,.37,white,j*tau/4,j*tau/4+.32);return}
      if(motifs==='bolt'){for(const [x,y,X,Y] of [[.9,1.9,-.7,.15],[-.7,.15,.65,.15],[.65,.15,-1,-1.8]])stick(x,y,X,Y,.23,accent);return}
      if(motifs==='crown'){B(0,-.65,0,1.55,.37,.62,gold);for(const j of [-1,0,1]){B(j,0,0,.48,.83-.20*Math.abs(j),.5,accent,.02);ball(j,.93-.20*Math.abs(j),0,.25,.25,.25,pink)}return}
      ball(0,0,0,.8,.8,.8,accent);hoop(0,0,0,2,.83,.12,gold);ball(1.7,.43,0,.35,.35,.35,ice);return
    }
    switch(kind){
      case 'clockBridge':
        for(const s of [-1,1]){B(s*27,13,0,2.8,16,3.5,navy);B(s*27,27,0,4,1.4,4,brass)}
        B(0,29,0,29,1.25,3,brass);dial(0,34,-2,6);break;
      case 'gear':
        hoop(0,0,0,5,5,.82,brass);for(let j=0;j<12;j++){let t=j*tau/12;bar([4.6*C(t),4.6*S(t),0],[6*C(t),6*S(t),0],.72,gold);if(j%2===0)bar([0,0,0],[4.7*C(t),4.7*S(t),0],.38,brass)}break;
      case 'pendulum':bar([0,0,-5],[0,-15,-5],.44,brass);ball(0,-16,-5,2.6,2.6,1.1,gold);break;
      case 'clockArch':
        for(const s of [-1,1])B(s*5.5,3,0,.4,3.8,.6,brass);
        hoop(0,5.8,0,5.5,3.1,.4,gold,0,Math.PI);dial(0,9,0,1.3);break;
      case 'amber':B(0,.42,0,.52,.45,.70,navy);B(0,.99,0,.43,.16,.58,'#ffbe45');break;
      case 'cherry':
        rod([0,-2,0],[1,7,0],1.25,'#674850',.83);
        for(let j=0;j<5;j++){const x=2+j*1.65,z=(j%2?1:-1)*(1+j*.65),y=9+1.4*S(j);
          rod([1,6,0],[x,y,z],.67,'#684452',.18);ball(x,y+1,z,3.5,2,3.2,j%2?pink:'#ffcedc')}
        break;
      case 'lantern':B(0,2.6,0,.16,3,.16,navy);ball(0,5.3,0,.83,1,.83,'#ffba7c');B(0,6.28,0,.82,.16,.82,brass,.48);break;
      case 'ship':
        B(0,3,0,9,4.2,37,'#253c59',1.14);B(0,7.5,0,10,.52,38,'#df9d73');
        for(let j=0;j<5;j++)for(const s of [-1,1]){let z=-18+j*8;B(s*4.3,10,z,3.8,2.1,3.6,['#e66556','#5db0ae','#eeb755'][(j+(s+1)/2)%3]);}
        B(0,13,27,6,5,6,white);B(0,17.7,27,6.4,.7,6.4,navy);B(1,21,29,1.5,2.8,2,brass);break;
      case 'crane':
        for(const s of [-1,1]){B(s*11,9,0,.58,10,.65,metal);bar([s*11,11,0],[s*5,21,0],.40,brass)}
        B(0,21,0,12,.78,1,brass);break;
      case 'container':
        B(0,0,0,4.8,1.8,2,'#be564a');for(let x=-4;x<=4;x++)B(x,0,-2,.08,1.66,.08,'#f18f65');
        for(const s of [-1,1])bar([s*4,1.8,0],[s*4,8,0],.09,metal);break;
      case 'geode':hoop(0,12,0,7,11,1.9,'#493569');hoop(0,12,-.8,5.6,8.8,.55,'#9882da');break;
      case 'prism':case 'crystal':
        for(let j=0;j<3;j++){let x=(j-1)*1.8,h=j===1?5:3;
          B(x,h*.5,0,1.2,h*.55,1.2,j%2?'#8af5ed':'#be98fd');B(x,h+1,0,1.2,1.2,1.2,'#dce9ff',.04)}break;
      case 'forge':
        for(const s of [-1,1]){B(s*26,9,0,3,12,4,navy);B(s*26,10,-4,1.8,4,.3,'#ff8b45');bar([s*26,16,0],[s*18,24,0],1.1,metal)}
        B(0,24,0,28,1.8,3,metal);break;
      case 'hammer':B(0,3,0,1.1,5,1.2,brass);B(0,-2,0,5,1.8,2.6,navy);B(0,-3.7,0,5,.2,2.6,'#ffac4d');break;
      case 'sphinx':
        ball(0,5,0,7,6,15,'#d7a260');for(const s of [-1,1]){ball(s*4,1,-12,2,2,6,brass);B(s*3.3,15,-7,1.15,3,1.2,'#e2b979',.08)}
        ball(0,12,-7,4.8,4.3,4,'#edc789');for(const s of [-1,1])ball(s*1.6,12.6,-10.7,.55,.22,.26,navy);break;
      case 'sun':hoop(0,0,0,6,6,.65,gold);for(let j=0;j<12;j++){let t=tau*j/12;bar([6.3*C(t),6.3*S(t),0],[8*C(t),8*S(t),0],.32,brass)}break;
      case 'icewall':
        for(let j=0;j<5;j++){const z=(j-2)*2.6,h=6+(j*3)%5;
          B(-1,h*.5,z,1.7,h*.65,1.55,j%2?'#5aaac6':'#84cbd9',.85);B(-.4,h+.9,z,1.38,1.65,1.44,ice,.12)}
        break;
      case 'iceCrack':bar([1,1,-3],[1,3,0],.13,white);bar([1,3,0],[1,5,-.7],.13,ice);bar([1,5,-.7],[1,8,2],.13,white);break;
      case 'aurora':
        for(let band=0;band<3;band++)for(let j=0;j<20;j++){const pt=(n,y)=>[(n-10)*5,band*3+5*S(n*.39+band)+y,12*S(n*.26)+band*5];
          Q(pt(j,0),pt(j+1,0),pt(j+1,2.4+S(j*.7)),pt(j,2.4+S(j*.7)),['#80e7cb','#87b8e4','#c59bd9'][band])}break;
      case 'elderCap':
        B(0,6,0,2.8,7,2.8,'#e9cb9d',.64);ball(0,13,0,10,4.4,9,'#cd625a');
        for(let j=0;j<8;j++)ball(6*C(j*tau/8),15.7,5*S(j*tau/8),1,.42,1,white);break;
      case 'fireflies':for(let j=0;j<10;j++)ball(8*C(j*2.4),3*S(j*1.9),7*S(j*2.4),.34,.34,.34,'#ffdf68');break;
      case 'lighthouse':
        B(0,12,0,4.5,14,4.5,white,.60);B(0,15,0,3.55,2.7,3.55,'#d86859',.90);B(0,25,0,4,.6,4,navy);
        B(0,27.3,0,2,1.9,2,gold);B(0,30,0,3.7,1.25,3.7,navy,.1);break;
      case 'beacon':rod([0,0,0],[0,0,17],1.05,'#ffe6a1',.16);break;
      case 'railJoint':B(0,-.5,0,2.4,.58,1.3,navy);break;
      case 'railPier':B(0,7,0,1.05,11,1.05,navy);B(0,16.8,0,2.5,.9,1.8,metal);break;
      case 'train':
        B(0,1.8,0,1.7,1.55,5.4,'#884b94',.92);B(0,3.48,0,1.65,.19,5,'#ff9ace');
        for(const s of [-1,1])for(let j=-3;j<=3;j+=2)B(s*1.64,2.05,j,.10,.56,.79,'#94efff');
        B(0,1.5,5.38,1.22,.18,.11,white);break;
      case 'skyGate':
        for(const s of [-1,1]){B(s*25,9,0,2,11,2,white);B(s*25,22,0,3.2,3.5,3.2,brass,.09)}
        hoop(0,14,0,25,13,.95,gold,0,Math.PI);break;
      case 'airship':ball(0,0,0,4.6,5.3,12,'#e0a774');ball(0,0,0,4.75,5.38,1.5,white);B(0,-6.5,0,2.1,.92,4.3,navy);break;
      case 'glassRib':
        hoop(0,0,0,27,32,.64,'#88b7c8',0,Math.PI);
        for(const s of [-1,1]){bar([s*27,-6,0],[s*27,0,0],.66,metal);
          Q([s*26,1,0],[s*24,13,0],[s*24,13,4],[s*26,1,4],'#9bccdc')}
        break;
      case 'planet':ball(0,0,0,10,10,10,'#bc8acd');hoop(0,0,-2,19,4.4,.85,'#ffe0ae');hoop(0,0,-2,17,3.9,.48,'#dcacc5');break;
    }
  }
  function animated(scene,time,ground,emit){
    for(const p of scene.pieces){
      let lift=0,roll=0,heading=p.h,slide=0;
      if(p.kind.startsWith("shop-"))roll=.13*Math.sin(time*1.27+p.phase);
      switch(p.kind){
        case 'ship':slide=4*Math.sin(time*.25);lift=.6*Math.cos(time*.84);roll=.022*Math.sin(time*.68);break;
        case 'cherry':roll=.022*Math.sin(time*1.4+p.phase);break;
        case 'pendulum':roll=.53*Math.sin(time*1.25);break;
        case 'gear':roll=time*.28*p.phase;break;
        case 'container':lift=.5*Math.sin(time*.48);break;
        case 'prism':case 'sun':heading+=time*.48;break;
        case 'hammer':lift=2.6*Math.cos(time*1.6);break;
        case 'iceCrack':if((Math.floor(time*5)-Math.floor(p.phase/2))%4!==0&&time!==0)continue;break;
        case 'aurora':roll=.035*Math.sin(time*.45);break;
        case 'fireflies':heading+=time*.28;lift=.66*Math.sin(time*1.3);break;
        case 'beacon':heading+=time*.75;break;
        case 'airship':slide=8*Math.sin(time*.23);lift=1.5*Math.sin(time*.45);break;
        case 'planet':roll=-.26+.06*Math.sin(time*.23);break;
      }
      emit(p.kind,p.x+slide*Math.sin(p.h),ground(p.x,p.z)+p.y+lift,p.z+slide*Math.cos(p.h),heading,roll);
    }
    const rail=scene.rail;
    if(rail.length<2)return;
    let distance=rail[rail.length-1].metres,lead=16+(distance-32)*(.5-.5*Math.cos(time*44/distance)),direction=Math.sin(time*44/distance)>=0?1:-1;
    for(let car=0;car<2;car++){
      const pos=lead-direction*car*12,j=rail.findIndex(p=>p.metres>=pos);
      if(j<1)continue;
      const a=rail[j-1],b=rail[j],u=(pos-a.metres)/(b.metres-a.metres),x=a.x+(b.x-a.x)*u,z=a.z+(b.z-a.z)*u;
      emit('train',x,(ground(a.x,a.z)+a.y)*(1-u)+(ground(b.x,b.z)+b.y)*u,z,Math.atan2(b.x-a.x,b.z-a.z)+(direction<0?Math.PI:0),0);
    }
  }
  return {layout,geometry,animated};
})();
let venueScene={pieces:[],rail:[]};
// A volley belongs to the loop, not to a particular kart. Only the host advances it.
const sentinels=[
 ['Clockwork Owl','#ffc64e','Gear'],
 ['Sakura Fox','#ff76ac','Petal'],
 ['Reef Kraken','#49f9d8','Pearl'],
 ['Prism Bat','#d498ff','Shard'],
 ['Furnace Titan','#ff732f','Magma'],
 ['Sun Scarab','#ffe473','Sun disc'],
 ['Glacier Stag','#83edff','Icicle'],
 ['Spore Monarch','#caff65','Spore'],
 ['Storm Manta','#63afff','Vortex'],
 ['Neon Drone','#ff55ed','Pulse'],
 ['Zeus','#ffdf43','Lightning'],
 ['Nova Comet','#9d9aff','Meteor']
];
const giantEffects=['Clockwork Jam','Sakura Swirl','Pearl Snare','Prism Cage','Magma Crust','Solar Eclipse','Deep Freeze','Spore Bloom','Storm Funnel','Pulse Glitch','Thunderstrike','Comet Dust'];
let loopStage=null;
function mapLoop(){
 const first=path.findIndex(p=>p.type==='loop');
 if(first<0)return null;
 let end=first;
 while(path[end]?.type==='loop')end++;
 const points=path.slice(first,end);
 const mid=f=>{const a=points.map(f);return (Math.max(...a)+Math.min(...a))/2};
 return {first,end,x:mid(p=>p.x),z:mid(p=>p.z),y:mid(p=>p.y||0)};
}
// The height is the measured vertical span of the loop, from the nominal rail profile.
// Reserve the thrower's complete swept radius, including an extended arm.
function giantSite(stage){
 const gate=path[stage.first],h=gate.h,H=stage.y*2;
 let best=null,score=Infinity;
 const room=H*.665+4;
 for(let r=room+3;r<=room+250;r+=24)for(const d of [340,395,450,500,545,602,280,208,110,0])for(const sign of [1,-1]){
   const o={x:gate.x+r*sign*cos(h)+d*sin(h),z:gate.z-r*sign*sin(h)+d*cos(h)};
   let cost=Math.abs(d-442)*.004+r*.003;
   for(const n of [11,7,5,3,0]){
     const p=path[trackIndex(stage.first-n)];
     const a=angle(p,o),delta=wrap(a-p.h),side=n?wrap(a-angle(p,gate)):delta;
     const returning=path[stage.end-6];
     if(n===5||n===7)cost+=Math.max(0,.48-Math.abs(wrap(a-angle(p,returning))))*12;
     cost+=Math.abs(Math.abs(delta)-.42)+Math.max(0,.43-Math.abs(side))*2+Math.max(0,Math.abs(delta)-.62)*5
   }
   if(cost<score&&roadRoom(o,room)){
     best={...o,y:H*.5,size:H,room,face:angle(path[trackIndex(stage.first-6)],o)};score=cost
   }
 }
 return best
}
function loopMark(q,lane){
 const i=Math.floor(q),a=path[trackIndex(i)],b=path[trackIndex(i+1)],t=q-i;
 const x=a.x+(b.x-a.x)*t+cos(a.h)*lane,z=a.z+(b.z-a.z)*t-sin(a.h)*lane;
 return {x,z,y:height(x,z)+(a.y||0)*(1-t)+(b.y||0)*t,pitch:a.pitch||0,h:a.h};
}
function loopLeader(){
 let leader=null,front=-Infinity;
 for(const k of W.k){
   if(k.q+1<=front&&k.cutT==null)continue;
   const q=raceProgress(k);
   if(q>front){front=q;leader=k}
 }
 return {front,leader}
}
// Distances are local to the loop exit. Build the chase once per course.
function pursuitRoute(stage,id){
 const home=stage.site,H=home.size,start=path[stage.end].floorMetres;
 const length=path[N-1].floorMetres-start,route=[{...home,m:0,travel:0}];
 const divisions=Math.max(5,Math.round(length/142));
 let j=stage.end;
 for(let n=1;n<=divisions;n++){
   const m=length*n/divisions;
   while(j<N-1&&path[j].floorMetres<start+m)j++;
   let ahead=j;while(ahead<N-1&&path[ahead].floorMetres<start+m+205)ahead++;
   const p={...path[j],h:ahead===j?path[j].h:angle(path[j],path[ahead])},prev=route[n-1],side=((id+Math.floor(2.8*m/length))%2?1:-1);
   let best=null,cost=Infinity;
   for(const r of [510,635,790,980,1250])for(const delta of [.56,-.56,.84,-.84,.38,-.38,1.2,-1.2,1.65,-1.65,2.25,-2.25,3.14]){
     const a=p.h+delta*side,o={x:p.x+r*sin(a),z:p.z+r*cos(a)};
     const score=dist(o,prev)*.42+Math.abs(delta-.56)*350+(r-510)*.6;
     if(score<cost&&roadRoom(o,home.room+78)){best=o;cost=score}
   }
   const o=best||{x:prev.x,z:prev.z},d=dist(o,prev);
   let leap=0;
   for(let b=1;b<Math.ceil(d/24);b++){
     const f=b/Math.ceil(d/24),a={x:prev.x+(o.x-prev.x)*f,z:prev.z+(o.z-prev.z)*f};
     if(!roadRoom(a,home.room+5))leap=Math.max(leap,H*.61+60)
   }
   route.push({...o,m,travel:prev.travel+d,leap,face:angle(p,o)})
 }
 stage.run={route,start,length,step:length/divisions}
}
function pursuitMetres(at){
 const i=Math.floor(at),a=path[i],b=path[Math.min(N-1,i+1)];
 return a.floorMetres-loopStage.run.start+(at-i)*(b.floorMetres-a.floorMetres)
}
function pursuitSite(m,id,time){
 const {route,step,length}=loopStage.run,u=lim(m,0,length)/step,i=Math.min(route.length-2,Math.floor(u)),a=route[i],b=route[i+1];
 const f=lim(u-i,0,1),t=f*.64+.36*ease01(f),mix=k=>a[k]+(b[k]-a[k])*t;
 const size=loopStage.site.size,travel=mix('travel'),phase=travel/size*[4,6,3,4,4.3,7,5.7,4.9,3,6,4.7,3.5][id];
 const weight=ease01(m/90),fly=[0,2,3,8,9,11].includes(id);
 const lift=b.leap*ease01(Math.min(t,1-t)*(b.travel-a.travel)/80),s=sin(phase),beat=fly?.16+.04*sin(time*2+id):.036*s*s;
 const y=-7*weight+size*(.5+weight*(beat+.006*sin(time*2.6)))+lift;
 return {x:mix('x'),z:mix('z'),y,size,face:a.face+wrap(b.face-a.face)*ease01(f),phase,weight,fly,lift,travel}
}
function pursuitLane(k,q){
 const c=loopMark(q,0);
 return (k.x-c.x)*cos(c.h)-(k.z-c.z)*sin(c.h)
}
function openRoad(k){
 const p=path[trackIndex(k.q)];
 return !k.air&&!k.fall&&k.cutT==null&&k.railT==null&&!stunt(p)&&!p.glideZone&&!p.runway&&!p.lip&&p.type!=='jump'&&p.type!=='tunnel'&&!(p.load>.65)
}
function pursuitFrame(){
 if(!loopStage?.run||W.trial||W.bowl||W.time<0)return null;
 const {front,leader}=loopLeader(),at=trackIndex(front);if(!leader||!Number.isFinite(front))return null;
 if(front<0)return null;
 if(at<loopStage.end){
   if(front<N||at>=loopStage.first-14)return null;
   const u=ease01(at/Math.max(1,Math.min(18,loopStage.first-14)));
   const from=pursuitSite(loopStage.run.length,W.id,W.time),home=loopStage.site;
   for(const axis of ["x","z","y"])from[axis]+=(home[axis]-from[axis])*u;
   from.y+=ease01(Math.min(u,1-u)*dist(loopStage.run.route[loopStage.run.route.length-1],home)/32)*(home.size*.6+95*u*(1-u));from.face+=wrap(home.face-from.face)*u;from.weight*=1-u;from.lift=from.y-home.y;return from
 }
 let m=pursuitMetres(at);
 const s=W.volley,age=s?W.time-s.time:99;
 if(s?.run!=null&&age>=0&&age<1&&!s.result){
   const blend=ease01((age-.54)/.46);
   m+=(s.run+s.speed*age-m)*(1-blend)
 }
 const site=pursuitSite(m,W.id,W.time);
 const heading=angle(leader,site);
 site.face+=wrap(heading-site.face)*site.weight*.69;
 if(s?.run!=null&&age>=0&&age<1&&!s.result)site.face+=wrap(s.bearing-site.face)*ease01(age/.32)*ease01((1-age)/.4);
 return site
}
// Course-specific release windows favour stretches with the guardian in the forward view.
const giantWindows=[[0.052,0.369,0.671],[0.052,0.29,0.53],[0.099,0.347,0.53],[0.055,0.421,0.53],[0.088,0.331,0.53],[0.052,0.29,0.593],[0.073,0.29,0.53],[0.052,0.302,0.632],[0.052,0.29,0.53],[0.052,0.343,0.53],[0.228,0.402,0.53],[0.187,0.383,0.675]];
function guardLoop(){
 if(!loopStage?.run||W.bowl||W.trial||W.k.length<2&&!W.practice)return;
 if(W.finish!=null){if(W.volley&&!W.volley.result)W.volley={...W.volley,result:"Miss",impact:W.time};return}
 const {front,leader}=loopLeader(),lap=Math.floor(front/N),at=trackIndex(front),shot=W.volley;
 if(shot&&!shot.result){
   const target=W.k[shot.slot],age=W.time-shot.time;
   if(age+1e-7<shot.flight&&front>=shot.start-1)return;
   const mark=loopMark(shot.q,shot.lane);
   let result='Miss';
   if(target===leader&&target.end==null&&openRoad(target)&&age+1e-7>=shot.flight&&Math.abs(front-shot.q)<5){
     const dx=target.x-mark.x,dz=target.z-mark.z;
     if(Math.abs(dx*sin(mark.h)+dz*cos(mark.h))<15){
       result='Dodged';
       if(Math.abs(dx*cos(mark.h)-dz*sin(mark.h))<2.65&&!target.immune){
         if(target.shield>0){result='Blocked';target.shield=0;target.immune=.7;emitFX('block',1,target)}
         else{
           result='Hit';if(!giantTime(target))target.v*=giantPace;
           target.giantAt=W.time;target.boost=0;target.immune=.65;emitFX('guardian',W.id,target)
         }
       }
     }
   }
   W.volley={...shot,result,impact:W.time};
   if(result==='Dodged'){
     target.evades=shot.count===1?1:target.evadeLap===lap&&target.evades===shot.count-1?shot.count:0;target.evadeLap=lap;
     if(target.evades===3){target.cleanLoop=true;target.rewardAt=W.time;target.boost=Math.max(target.boost,1.4)}
   }
   if(result==='Hit'||result==='Dodged'){
     W.scars=(W.scars||[]).filter(p=>p.until>W.time).slice(-2);
     W.scars.push({q:shot.q,lane:shot.lane,until:W.time+4,broken:result==='Dodged'})
   }
   return
 }
 if(lap<0||at<loopStage.end||!openRoad(leader)||leader.v<24||lap<(shot?.lap??0))return;
 const count=shot?.lap===lap?shot.count:0;
 if(count>=3||shot&&W.time-shot.impact<.96)return;
 const run=pursuitMetres(at),{length,start}=loopStage.run;
 if(run<Math.max(64,length*giantWindows[W.id][count]))return;
 // Predict longitudinal acceleration once. Steering never drags the landing marker.
 const flight=W.id===6?1.23:1.48;
 const projection={c:leader.c,x:leader.x,z:leader.z,v:leader.v,h:leader.h,boost:leader.boost||0,giantAt:leader.giantAt};
 let speed=0;
 for(let j=0;j<8;j++){
   const v=projection.v;
   driveSpeed(projection,{g:1},flight/8,cruise(leader.c),false);
   speed+=(v+projection.v)/16;
   projection.boost=Math.max(0,projection.boost-flight/8)
 }
 const stop=start+run+speed*flight;
 let i=Math.floor(at);
 while(i<N-1&&path[i+1].floorMetres<stop){
   const p=path[++i];
   if(stunt(p)||p.glideZone||p.runway||p.lip||p.type==='jump'||p.type==='tunnel')return
 }
 if(i>=N-2||path[i].load>.65||path[i+1].load>.65)return;
 const q=lap*N+i+(stop-path[i].floorMetres)/Math.max(.01,path[i+1].floorMetres-path[i].floorMetres);
 const lane=pursuitLane(leader,front),site=pursuitSite(run+speed*.54,W.id,W.time+.54);
 W.volley={lap,count:count+1,slot:leader.slot,lane,q,start:front,time:W.time,flight,run,speed,bearing:angle(loopMark(q,lane),site),elevation:0};
 emitFX('warning',W.id,leader)
}
function circuit(id,bowl,site=0,bonus=0){arenaDeck=courtyard(bowl?site:0);arenaCameraBoxes=null;path=routePoints(id,bowl);N=path.length;
 if(bonus)for(const p of path){p.x=-p.x;if(p.rail!=null)p.rail=-p.rail;if(p.bank)p.bank=-p.bank}
 path.forEach((p,i)=>p.h=p.rail??angle(path[(i+N-1)%N],path[(i+1)%N]));
 if(!bowl){
   roundEdges(path);
   for(let i=0;i<N;i++)if(path[i].type==='screw'){
     const p=path[i-1],q=path[i+1];
     path[i].pitch=Math.atan2((q.y||0)-(p.y||0),dist(p,path[i])+dist(path[i],q))
   }
 }
 loopStage=bowl?null:mapLoop();
 shortcuts=makeCut(id,bowl);
 if(loopStage)loopStage.site=giantSite(loopStage);
 // Reserve room for the full road width, including the outside of the longest detour.
 let extent=1;
 for(const p of path)extent=Math.max(extent,Math.hypot(p.x,p.z)+13.5*(p.width||1));
 for(const c of shortcuts)for(const p of c.pts)extent=Math.max(extent,Math.hypot(p.x,p.z)+p.roadHalf);
 mapScale=bowl?.40/arenaDeck.scale:38/extent;
 if(!bowl){
   for(const line of [path,...shortcuts.map(c=>c.pts)]){
     lapMetres(line);
   }
   if(loopStage?.site)pursuitRoute(loopStage,id);
 }
 if(bowl)courseTurns=[];else{paceNotes(id);for(const c of courseTurns)supporterSites(id,c)}
 venueScene=bowl?{pieces:[],rail:[]}:GPScenery.layout(id,path,shortcuts);
 if(!bowl)venueScene.pieces=venueScene.pieces.filter(o=>crowdClear(o,({ship:40,planet:18,cherry:9,elderCap:10}[o.kind]||7)));
 decorate(bowl?12:id,bowl);landscape(id,bowl);
 if(!bowl){for(let a of scenery){let p=path[a.index],r=a.ht*.51;for(let n=0;!clearSite(a,r)&&n<100;n++)Object.assign(a,offset(p,(n%2?-1:1)*(18+r+Math.floor(n/2)*4)))}
 for(let z=0;z<5;z++){for(let i=Math.ceil(N*z/5)+4;i<N*(z+1)/5;i++){let p=path[i];if(p.type)continue;const a=[1,-1].flatMap(sign=>[17,30,44].map(gap=>offset(p,sign*(z%2?-1:1)*(13.5*p.width+gap)))).find(site=>clearSite(site,13)&&exhibits.every(e=>dist(site,e)>13+(e.r||8)));if(a){exhibits.push({...a,kind:'mural',size:24,r:13,i});break}}}}
 if(!bowl){placeShops(id);placePromenade(id);
   for(let i=0;i<N;i++){
     // Feature layout is deterministic; circuit() runs before the new race state is assigned.
     if(feature(i,id)!=='gate')continue;
     let j=i,metres=0;
     while(metres<135){const prev=(j+N-1)%N;metres+=dist(path[j],path[prev]);j=prev}
     const p=path[j];if(p.type==='loop'||p.type==='screw')continue;
     for(const side of [-1,1]){
       const o=offset(p,side*(13.5*p.width+3.4));
       if(clearSite(o,1.9))venueScene.pieces.push({...o,y:p.y||0,h:p.h,phase:0,kind:'course-warning'});
     }
   }
 }
 if(!bowl){
   // Check against signs and promenades added after the initial scenery pass.
   for(const o of [...exhibits,...scenery]){
     const r=o.r??o.ht*.51;if(clearSite(o,r))continue;
     const p=path[o.i??o.index],side=Math.sign((o.x-p.x)*cos(p.h)-(o.z-p.z)*sin(p.h))||1;
     for(let j=0;j<48;j++){
       const site=offset(p,(j%2?-side:side)*(13.5*p.width+r+5+Math.floor(j/2)*6));
       if(clearSite(site,r)&&exhibits.every(e=>e===o||dist(e,site)>r+e.r)){Object.assign(o,site);break}
     }
   }
 }
 boxes=bowl?arenaDeck.boxes.map(b=>({...b})):placeRaceRows(id);
 for(const [index,c] of shortcuts.entries()){
   const ratio=c.pts[c.pts.length-1].floorMetres/(path[c.end].floorMetres-path[c.start].floorMetres);
   c.pickups=[];c.lengthRatio=ratio;
   c.tight=c.pts.filter((p,j)=>j&&Math.abs(wrap(p.h-c.pts[j-1].h))>.012*dist(p,c.pts[j-1])).length>=10;
   c.nextTurn=courseTurns.find(t=>t.entry>=path[c.end].floorMetres);
   c.extraRows=ratio>1;
   c.reward=ratio>1?'Shield':'Shorter';
   c.label=(c.tight?'Technical':'Flow')+' · '+c.reward;
   for(const at of ratio>1?[25,47]:[36]){
     const p=c.pts[at];
     for(const lane of [-1,0,1]){
       c.pickups.push(boxes.length);
       boxes.push({...offset(p,lane*Math.min(p.roadHalf*.56,6)),y:p.y,branch:index,at});
     }
   }
 }
 if(!bowl){
   function brakeStripes(road,shift,turn){
     for(const distance of [200,150,100,50]){
       const at=turn.entry-shift-distance;
       const j=road.findIndex(p=>p.floorMetres>at);
       if(j>0&&!road[j-1].pad&&!stunt(road[j-1]))road[j-1].brakeMark=distance
     }
   }
   path.forEach((p,j)=>{p.softPost=!!(p.load>.24&&j%3===0)&&!p.junction&&!p.type});
   for(const c of courseTurns)brakeStripes(path,0,c);
   for(const c of shortcuts)if(c.nextTurn)brakeStripes(c.pts,path[c.end].floorMetres-c.pts[c.pts.length-1].floorMetres,c.nextTurn)
 }
}
const islands=Array.from({length:4},(_,i)=>({x:32*cos(i*Math.PI/2+.38),z:32*sin(i*Math.PI/2+.38)}));
// The same distance reference powers preview maps, board placement and bot lane choices.
function lapMetres(line){
 let n=0;
 for(let j=0;j<line.length;j++){
   const p=line[j],q=line[(j+1)%line.length];p.floorMetres=n;
   n+=Math.hypot(dist(p,q),(q.y||0)-(p.lip?0:p.y||0))
 }
 return n
}
function placeRaceRows(id){
 const length=path[path.length-1].floorMetres+dist(path[path.length-1],path[0]),stops=[],launch=[],choices=[];
 for(let j=0;j<N;j++){
   const p=path[j];
   if(p.lip)launch.push([p.floorMetres,p.floorMetres+(p.type==='glider'?560:238)]);
   if(p.type==='loop'&&path[j+1]?.type!=='loop')stops.push(p.floorMetres);
   if(feature(j,id)||p.magnet||p.type&&p.type!==path[j-1]?.type&&["jump","glider"].includes(p.type))stops.push(p.floorMetres);
 }
 // Keep rows away from the lip, the landing, moving hazards and choice points.
 for(let j=0;j<N;j++){
   const p=path[j],m=p.floorMetres;
   if(p.load>.12||m<105||m>length-110||p.gridZone||p.glideZone||p.runway||p.junction||p.pad||p.type&&!['bridge','tunnel','hairpin'].includes(p.type))continue;
   if(stops.some(x=>Math.abs(m-x)<64)||launch.some(([l,r])=>m>l-70&&m<r))continue;
   if(shortcuts.some(c=>Math.abs(path[c.start].floorMetres-m)<68||Math.abs(path[c.end].floorMetres-m)<46))continue;
   choices.push(j)
 }
 const count=7,target=length/count;
 // Fit a ring of evenly spaced rows to safe sites. The gap across the start
 // line matters as much as any other gap, so evaluate different grid phases.
 let rows=[],best=Infinity;
 for(let phase=0;phase<28;phase++){
   const selected=[];
   for(let slot=0;slot<count;slot++){
     const want=(slot+phase/28)*target;
     let key=-1,score=Infinity;
     for(const j of choices){
       const p=path[j],m=p.floorMetres;
       const err=Math.abs(want-m);
       if(err>target*.85||err>=score)continue;
       if(selected.some(k=>{const d=Math.abs(path[k].floorMetres-m);return Math.min(d,length-d)<target*.49}))continue;
       const s=err+(p.type?23:0)+90*Math.abs(wrap(path[j+1].h-p.h));
       if(s<score){key=j;score=s}
     }
     if(key!==-1)selected.push(key)
   }
   selected.sort((a,b)=>a-b);
   let cost=0;
   for(let i=0;i<selected.length;i++){
     const d=path[selected[(i+1)%selected.length]].floorMetres-path[selected[i]].floorMetres;
     cost+=((d<=0?length+d:d)/target-1)**2
   }
   if(selected.length>rows.length||selected.length===rows.length&&cost<best){rows=selected;best=cost}
 }
 return rows.flatMap(j=>{
   const p=path[j],spread=lim(6.3*p.width,7,11);
   return [-spread,0,spread].map(d=>({...offset(p,d*cos(p.bank||0)),at:j,y:(p.y||0)+d*sin(p.bank||0),h:p.h}))
 })
}
function feature(i,id=W.id){if(path[i].bend!=null||path[i].junction||path[i].glideZone||path[i].glideExit||path[i].gridZone||path[i].type||path[i].runway)return "";let n=(i+id*3)%45;return n===16?'pad':n===24?'gate':''}
function featurePos(i){
 const p=path[i];if(feature(i)==='pad')return offset(p,((i+W.id)%3-1)*6);
 const sweep=Math.max(0,Math.min(7,12*p.width-3.8));
 return offset(p,sweep*sin(W.time*(.7+.04*W.id)+i))
}
function hitsCourseHazard(k,i){
 const p=path[i],o=featurePos(i),dx=k.x-o.x,dz=k.z-o.z;
 const lateral=dx*cos(p.h)-dz*sin(p.h),forward=dx*sin(p.h)+dz*cos(p.h);
 // Rounded corners and a kart-sized margin around the visible trailer.
 return Math.hypot(Math.max(0,Math.abs(lateral)-2.72),Math.max(0,Math.abs(forward)-1.49))<1.1
}
function offset(p,d){return {x:p.x+cos(p.h)*d,z:p.z-sin(p.h)*d}}

// Arena presentation and decisions share world geometry with collision.
let arenaCameraBoxes;
function arenaCameraHit(target,eye){
 if(!arenaCameraBoxes){arenaCameraBoxes=arenaDeck.cover||[];for(const t of arenaDeck.towers)for(const x of [-45,45])for(const z of [-27,27])arenaCameraBoxes.push({lo:[t.x+x-2.18,-1,t.z+z-2.18],hi:[t.x+x+2.18,27,t.z+z+2.18]});}
 arenaDeck.setLocks?.(); let hit=arenaDeck.raycast(target,eye);for(const box of (arenaDeck.locks?.length?arenaCameraBoxes.concat(arenaDeck.locks):arenaCameraBoxes)){if(Math.max(target.x,eye.x)<box.lo[0]||Math.min(target.x,eye.x)>box.hi[0]||Math.max(target.z,eye.z)<box.lo[2]||Math.min(target.z,eye.z)>box.hi[2])continue;let near=0,far=1,axis;for(const [i,key] of ['x','y','z'].entries()){const origin=target[key],delta=eye[key]-origin;if(Math.abs(delta)<1e-8){if(origin<box.lo[i]||origin>box.hi[i]){far=-1;break;}continue;}let a=(box.lo[i]-origin)/delta,b=(box.hi[i]-origin)/delta;if(a>b)[a,b]=[b,a];if(a>near){axis=key;near=a};far=Math.min(far,b);}if(near>.001&&near<=far&&near<=1&&(!hit||near<hit.t))hit={t:near,axis,gate:box.gate};}return hit;
}
function arenaCamera(target,eye,allowLift=true){
 const hit=arenaCameraHit(target,eye);if(!hit)return {...eye,fraction:1};
 const dx=eye.x-target.x,dz=eye.z-target.z,length=Math.hypot(dx,eye.y-target.y,dz),fraction=Math.max(.02,hit.t-.7/Math.max(1,length));let best=null,cost=Infinity;
 for(const lift of allowLift?[0,1.5,3,5]:[0])for(const turn of [0,.4,-.4,.7,-.7,1,-1,1.35,-1.35]){
   if(!lift&&!turn)continue;const candidate={x:target.x+dx*Math.cos(turn)-dz*Math.sin(turn),y:eye.y+lift,z:target.z+dx*Math.sin(turn)+dz*Math.cos(turn)},score=Math.abs(turn)*4+lift*.3;
   if(score<cost&&!arenaCameraHit(target,candidate)){best=candidate;cost=score;}
 }
 if(best)return {...best,fraction};
 const above={x:target.x+dx*.08,y:target.y+4.5,z:target.z+dz*.08};if(allowLift&&!arenaCameraHit(target,above))return {...above,fraction};
 return {fraction,x:target.x+dx*fraction,y:target.y+(eye.y-target.y)*fraction,z:target.z+dz*fraction};
}
// Inherit kart translation immediately. Only ease the local detour around a rail or pillar.
function followArenaEye(target,eye,prev,dt){
 const clear=arenaCamera(target,eye),dx=eye.x-target.x,dz=eye.z-target.z;
 const cx=clear.x-target.x,cz=clear.z-target.z;
 // A shortened boom or overhead escape must stay on its tested line of sight.
 if(Math.abs(Math.hypot(cx,cz)-Math.hypot(dx,dz))>.001)return {eye:clear,target,turn:0,lift:0};
 const turn=Math.atan2(dx*cz-dz*cx,dx*cx+dz*cz),lift=clear.y-eye.y;
 if(prev&&(prev.turn||prev.lift)&&Math.hypot(target.x-prev.target.x,target.y-prev.target.y,target.z-prev.target.z)<16){
   const decay=Math.exp(-10*dt);
   const a=turn+(prev.turn-turn)*decay,b=lift+(prev.lift-lift)*decay;
   if(Math.abs(a-turn)>.001||Math.abs(b-lift)>.005){
     const c=Math.cos(a),s=Math.sin(a);
     const candidate={x:target.x+dx*c-dz*s,y:eye.y+b,z:target.z+dx*s+dz*c,fraction:clear.fraction};
     if(!arenaCameraHit(target,candidate))return {eye:candidate,target,turn:a,lift:b};
   }
 }
 return {eye:clear,target,turn,lift};
}
// Championship effects are derived from the host clock. No additional network traffic.
// Visual decisions use only the visible simulation, including interpolated guest poses.
function stadiumThreat(k,world){
 let best=null;
 for(const s of world.shots||[]){
   if(s.owner===k.slot||s.i===4||Math.abs(s.y-(k.battleY||0)-.8)>2.5)continue;
   const dx=s.x-k.x,dz=s.z-k.z;
   if(dx*dx+dz*dz>48*48)continue;
   const vx=(s.speed??68)*sin(s.h)-k.v*sin(k.h),vz=(s.speed??68)*cos(s.h)-k.v*cos(k.h);
   const eta=-(dx*vx+dz*vz)/Math.max(1,vx*vx+vz*vz);
   if(eta<0||eta>Math.min(.86,s.life??1)||best&&eta>=best.eta)continue;
   const miss=Math.hypot(dx+vx*eta,dz+vz*eta);
   if(miss>6||arenaCameraHit({x:k.x,y:(k.battleY||0)+.8,z:k.z},s))continue;
   best={eta,miss,side:Math.sign(dx*cos(k.h)-dz*sin(k.h))||1,seeker:s.i===3};
 }
 return best;
}
function chaseGoal(k){
 // Finish a roof crossing before diverting to a pickup. Aim beyond the pad
 // once aligned, so the driver keeps enough speed to trigger it.
 if(!W.site&&!k.air&&k.battleY>=27.95&&!objectiveGoal(k)){
   const tile=arenaDeck.surface(k.x,k.z,k.battleY+.5);
   if(tile.tower>=0)k.deckTower=tile.tower;
   const hub=arenaDeck.towers[k.deckTower];
   if(hub){
     const foe=target(k),sx=-Math.sign(hub.x),sz=-Math.sign(hub.z);
     const X=(k.x-hub.x)*sx,Z=(k.z-hub.z)*sz;
     if(Math.hypot(X,Z)>68)return arenaDeck.goal(k,foe,W.time);
     if(k.padHub!==hub.id||k.padNorth==null||k.deckRoute<6){
       k.padHub=hub.id;k.padNorth=!!(foe&&foe.z*hub.z<0&&Math.abs(foe.z-hub.z)>Math.abs(foe.x-hub.x)+12)
     }
     const north=k.padNorth;
     const along=north?Z:X,across=north?X:Z;
     if(Math.abs(across)<10&&along>=-6){
       k.deckRoute=6;
       const lead=Math.min(72,Math.max(17,along+20));
       return {x:hub.x+(north?0:sx*lead),z:hub.z+(north?sz*lead:0)}
     }
     return {x:hub.x,z:hub.z}
   }
 }

 if(W.time<1.6&&k.item<0&&!k.air){
   const p=arenaDeck.starts[k.slot];
   if(dist(k,p)<19)return {x:p.x+30*sin(p.h),z:p.z+30*cos(p.h)};
 }
 if(!(W.rule===3&&W.flags.includes(k.slot))&&k.item<0&&!k.air&&!k.superReady&&k.deckRoute!==1&&k.deckRoute!==4){
   let best=null,score=78;
   for(let i=0;i<boxes.length;i++){
     const b=boxes[i];if(W.cool[i]>W.time||Math.abs(b.y-k.battleY)>1||!armTypes.includes(supply(i))&&supply(i)!==15&&supply(i)!==14)continue;
     const d=dist(k,b)+Math.abs(wrap(angle(k,b)-k.h))*9;
     if(d<score&&!blocked(k,{...b,battleY:b.y})){score=d;best=b}
   }
   if(best&&!k.battleBlocked)return best
 }
  const foe=target(k);
 const goal=objectiveGoal(k);if(goal&&!k.air&&k.battleY<4&&!(W.rule===6&&dist(k,goal)<20))return W.site?arenaDeck.goal(k,goal,W.time):goal;
 // Keep bridge approaches straight. Choose the linked roof nearest the quarry at the junction.
 if(k.deckRoute>=6&&!k.air&&k.battleY>27){
   const hub=arenaDeck.towers[k.deckTower];
   const rival=foe||W.k.find(a=>a!==k&&a.battleY>27);
   if(hub&&rival&&rival.z*hub.z<0&&Math.abs(rival.z-hub.z)>Math.abs(rival.x-hub.x)+12){
     const along=Math.sign(-hub.z);
     if(Math.abs(k.x-hub.x)<2.7&&along*(k.z-hub.z)>-4)return {x:hub.x,z:hub.z+along*65};
     if(Math.abs(k.z-hub.z)<5&&Math.abs(k.x-hub.x)<18)return {x:hub.x,z:hub.z};
   }
 }
 return arenaDeck.goal(k,foe,W.time);
}
function championshipPhase(time){
 const left=Math.ceil(BATTLE_SECONDS-Math.max(0,time));
 return left<=0?'FINISH':left<=10?String(left):left<=30?'GOLD RUSH':left<=60?'FINAL MINUTE':'';
}
function championshipLights(k,quiet,low){
 const t=quiet?0:Math.max(0,W.time),gold=W.time>=BATTLE_SECONDS-30;
 const faces=[],white='#fff0bd',beat=quiet?0:stadiumVisual.levels.bass||0;
 const pt=(x,y,z)=>({x,y,z});
 function strip(a,b,width,color,vertical=false){
  const s=width/Math.max(.001,Math.hypot(b.z-a.z,b.x-a.x)),x=vertical?0:(b.z-a.z)*s,z=vertical?0:(a.x-b.x)*s,y=vertical?width:0;
  const offset=(p,d)=>pt(p.x+x*d,p.y+y*d,p.z+z*d);
  faces.push({points:[offset(a,-1),offset(b,-1),offset(b,1),offset(a,1)],color});
 }
 function ring(x,y,z,r,c,n,width,phase=0,aspect=1){
  const p=a=>pt(x+r*cos(a),y,z+r*aspect*sin(a));
  for(let j=0;j<n;j++)strip(p(phase+j*TAU/n),p(phase+(j+.92)*TAU/n),width,c);
 }
 if(Math.hypot(k.x,k.z)<105){
  ring(0,.095,0,16.6+beat*.18,gold?white:'#5aefff',32,.17,t*.12);
  for(const [x,z,r] of [[0,3,6.3],[-6,-4,2.15],[-2,-7,2.1],[2,-7,2.1],[6,-4,2.15]])ring(x,.1,z,r,white,low?8:16,.12,0,x===0?.82:1.16);
 }
 for(const a of arenaDeck.towers){
  const c=a.color,dx=Math.sign(a.x),dz=Math.sign(a.z);
  // Twin edge lights and travelling panes link the central crest to each hub.
  const lane=(d,o)=>pt(dx*d+o*dz,.08,dz*d-o*dx);
  for(const side of [-1,1])strip(lane(12,side*.85),lane(37,side*.85),.13,c);
  for(let j=0;j<6;j++){
   const d=12+(j*4+t*5)%24;
   strip(lane(d,0),lane(d+1.45,0),.72,gold?white:c);
  }
  if(dist(k,a)>116)continue;
  for(const y of [14.14,28.14])for(const sign of [-1,1]){
   const v=u=>pt(a.x+u,y,a.z+sign*7);
   strip(v(-30),v(30),.11,c);
   if(!quiet)strip(v(-30+t*12%56),v(-26+t*12%56),.14,white);
  }
  if(low)continue;
  for(let j=0;j<10;j++){
   const f=(j*.618+t*.29)%1,x=a.x-32+j*7,z=a.z+Math.sign(a.z)*35,y=29+f*4;
   if(a.id===0)strip(pt(x,y,z),pt(x+.3*sin(j+t*3),y+.7,z+.23),.13,j%2?c:'#ffb036',true);
   if(a.id===1){strip(pt(x-.42,y,z),pt(x+.42,y,z),.08,white,true);strip(pt(x,y-.52,z),pt(x,y+.52,z+.01),.085,c);}
   if(a.id===2){
    const u=29.8+.55*sin(j*7+t*5);
    strip(pt(x,u,z),pt(x+4,u+.8,z),.09,c,true);strip(pt(x+4,u+.8,z),pt(x+7,29.8+.55*sin((j+1)*7+t*5),z),.07,white,true);
   }
   if(a.id===3){
    strip(pt(x,29+sin(j),z),pt(x+7,29+sin(j+1),z),.12,c,true);
    strip(pt(x+sin(t+j),y,z),pt(x+1+sin(t+j),y+.6,z+.45),.32,j%2?c:'#baff76',true);
   }
  }
 }
 for(const p of arenaDeck.pads){
  const point=(d,u,y)=>pt(p.x+p.dx*d-p.dz*u,y,p.z+p.dz*d+p.dx*u);
  const end=point(153,0,28.16),near=dist(k,end),ink=arenaDeck.towers[p.tower].color;
  if(near<40&&k.battleY>20)ring(end.x,end.y,end.z,5.9+(quiet?0:.6*sin(t*5)),near<20?white:ink,16,.24);
  if(k.battleY<12||dist(k,p)>240||(k.x-p.x)*p.dx+(k.z-p.z)*p.dz>130||Math.abs((k.x-p.x)*p.dz-(k.z-p.z)*p.dx)>16||sin(k.h)*p.dx+cos(k.h)*p.dz<.5)continue;
  for(const d of low?[60]:[29,60,92]){
   const y=29.4+6.3*sin(d*Math.PI/123),r=5.6+.25*beat;
   const node=(a,l)=>point(d,l*cos(a),y+l*sin(a));
   for(let j=0;j<20;j++){
    const a=j*TAU/20+t*.4,b=a+.265;
    faces.push({color:j%5?ink:white,points:[node(a,r),node(b,r),node(b,r+.42),node(a,r+.42)]});
   }
  }
 }
 // The roof crown sweeps in team colors, turning to gold during the last minute.
 if(!low)for(let side=0;side<4;side++)for(let j=0;j<16;j++){
   const x=-128+16*j,wall=u=>[pt(u*1.5,49,-210),pt(210,49,u*1.5),pt(-u*1.5,49,210),pt(-210,49,-u*1.5)][side];
   const pulse=(j+side*16+Math.floor(t*(t>=270?12:t>=120?8:5)))%8;
   strip(wall(x),wall(x+15),pulse<2?.58:.21,pulse===0||!quiet&&typeof leaderTime!=='undefined'&&t-leaderTime<2?white:W.time>=240?'#ff9d28':GPStadium.ink[side],true);
 }
 if(!quiet&&!low){
  // A soft chase light resolves against the first roof or ramp, even under a bridge.
  const lead=order()[0];
  if(lead){
   const rig=GPStadium.rigs[3],hit=arenaDeck.raycast(rig,pt(lead.x,-.01,lead.z));
   if(hit){
    const r=4+.4*beat;
    faces.push({points:[pt(rig.x-.14,rig.y,rig.z),pt(rig.x+.14,rig.y,rig.z),pt(hit.x+r,hit.y+.08,hit.z),pt(hit.x-r,hit.y+.08,hit.z)],color:'#776646',spot:true});
    if(!arenaDeck.surface(hit.x,hit.z,hit.y+.2).ramp)ring(hit.x,hit.y+.12,hit.z,r,'#ffcf69',16,.07,t*.52);
   }
  }
  // Crown bursts stay out in the open sky, clear of the racers.
  const event=gpLatest(W.fx,e=>e[2]==='hit');
  const age=Math.min(event?t-event[1]:4,typeof leaderTime==="number"?t-leaderTime:4,t>=270?(t-270)%6:4);
  if(age>=0&&age<1.65)for(let i=0;i<4;i++){
   const f=age-i*.11;
   if(f<0||f>1.28)continue;
   for(let j=0;j<18;j++){
    const a=j*TAU/18,burst=u=>{
     const r=(j%2?13:19)*u;
     return pt(104*cos(i*TAU/4)+r*cos(a),47+r*sin(a)+9*u-12*u*u,104*sin(i*TAU/4)+r*cos(a+i));
    };
    strip(burst(f),burst(f*.86),.22*(1.3-f),j%3?GPStadium.ink[i]:'#ffedaf',true);
   }
  }
 }
 if(!quiet&&!low&&stadiumVisual.levels.active){
  // Soft pools under the two rotating roof spots, clipped at the first deck.
  for(const rig of [GPStadium.rigs[1],GPStadium.rigs[7]]){
   const a=stadiumVisual.time*.68+rig.side*1.57;
   const hit=arenaDeck.raycast(rig,pt(28*cos(a),0,28*sin(a)));
   if(!hit)continue;
   faces.push({points:[pt(rig.x-.22,rig.y,rig.z),pt(rig.x+.22,rig.y,rig.z),pt(hit.x+5,hit.y+.1,hit.z),pt(hit.x-5,hit.y+.1,hit.z)],color:gold?'#ac8337':'#5c8bad',spot:true});
   if(hit.y>.15)continue;
   for(let i=0;i<16;i++){
    const at=j=>pt(hit.x+6*cos(j*TAU/16),.105,hit.z+6*sin(j*TAU/16));
    faces.push({color:gold?'#ac8337':'#5c8bad',points:[pt(hit.x,.105,hit.z),at(i),at(i+1),pt(hit.x,.105,hit.z)],pool:true});
   }
  }
 }
 if(!quiet&&!low){
  // Brief field-side camera glints and paired confetti jets after a score.
  const hit=gpLatest(W.fx,e=>e[2]==='hit'),age=hit?t-hit[1]:10;
  for(let i=0;i<4;i++){
   const u=GPStadium.fans[(Math.floor(t*1.3)*47+i*241)%GPStadium.fans.length],r=(age<1.3?.75:.36)*Math.pow(Math.max(0,sin(t*1.3*Math.PI)),6);
   if(r>.04){strip(pt(u.x-r,u.y+2,u.z),pt(u.x+r,u.y+2,u.z+.02),r*.14,'#fffadb',true);strip(pt(u.x,u.y+2-r,u.z),pt(u.x+.02,u.y+2+r,u.z),r*.15,'#fffadb');}
  }
  if(age>=0&&age<2)for(const side of [-1,1])for(let j=0;j<14;j++){
   const x=side*(210-age*(4+j%5)),z=age*(j-7)*2,y=8+age*(13+j%6)-8*age*age;
   strip(pt(x,y,z),pt(x+.5*cos(t*8+j),y+.38,z+.4),.17,GPStadium.ink[j%4],true);
  }
 }
 if(!quiet){
   // Expand impact rings in world space. Each item has its own spoke count and profile.
   for(const e of (W.fx||[]).slice(-8)){
     const age=t-e[1],a=W.k[e[4]],id=e[3];
     if(!a||age<0||age>.68||dist(k,a)>55||!['block','land','hit','use'].includes(e[2]))continue;
     const f=age/.68,y=(a.battleY||0)+.21,ink=GPItemArt.colors[id]||white;
     if(e[2]==='block'){
       for(let i=0;i<6;i++){
         const P=(n,h)=>pt(a.x+2.18*cos(n),y+h,a.z+2.18*sin(n));
         const b=i*TAU/6+e[0];
         strip(P(b,.55),P(b+.22,1.37),.065,'#acfaff',true);
         strip(P(b+.22,1.37),P(b-.05,2.1),.055,white,true);
       }
     }else{
       const land=e[2]==='land',r=1+(1-(1-f)**2)*(land?6:e[2]==='hit'?4:2+id*.25);
       ring(a.x,y,a.z,r,land?'#ffe78a':ink,low?8:12+id,.13*(1-f),f*2);
       if(!low&&!land)for(let i=0;i<5+id;i++){
         const b=i*TAU/(5+id)+id+f*(id%3-1);
         const P=d=>pt(a.x+d*cos(b),y+sin(f*Math.PI)*(1+i%3),a.z+d*sin(b));
         strip(P(r),P(r+.76*(1-f)),.09,ink,true);
       }
     }
   }
 }
 if(!quiet)for(const a of W.k){
  if(!a.boost||a.air!==3||dist(a,k)>76)continue;
  for(const side of [-1,1]){
   const line=d=>pt(a.x-d*sin(a.h)+side*.85*cos(a.h),a.battleY+.55-d*(a.vy||0)/Math.max(30,a.v),a.z-d*cos(a.h)-side*.85*sin(a.h));
   strip(line(1),line(6),.14,cast[a.d].trim,true);
  }
 }
 return faces;
}

function arenaRampMarks(time,quiet){
 const out=[];for(const p of arenaDeck.patches){if(!p.ramp)continue;for(let i=0;i<3;i++){
 const d=p.level===1?1:-1,span=p.x1-p.x0,phase=quiet?(i+.5)/3:((time*.36+i/3)%1+1)%1;
 const x=p.t.x+(d===1?p.x0:p.x1)+d*span*(.08+.84*phase),z=p.t.z+(p.z0+p.z1)/2;
 // Keep each corner just above the inclined surface, including the trailing tips.
 const point=(along,side)=>({x:x+d*along,y:p.y+arenaDeck.step*(.08+.84*phase+along/span)+.12,z:z+side});
 out.push({top:true,decor:true,color:p.t.color,points:[point(-1.8,-2.2),point(.8,0),point(-1.8,2.2),point(-.8,0)]});
 }}return out;
}
function arenaLanding(k,time,events){const e=gpLatest(events,e=>e[2]==='land'&&e[4]===k.slot);const age=e?time-e[1]:2;return age>=0&&age<.42?.12*Math.sin(age/.42*Math.PI)*Math.exp(-age*3):0;}
function arenaPulse(time,events){let power=0;for(const e of events||[]){const age=time-e[1];if(age>=0&&age<1.4&&['hit','land','launch','block'].includes(e[2]))power=Math.max(power,(e[2]==='hit'?1:.65)*Math.exp(-age*2.8));}return power;}
function arenaStats(k){const attacks=k.attacks||0,connected=Math.min(attacks,k.connectedAttacks||0);return {hits:k.score||0,blocks:k.blocks||0,attacks,accuracy:attacks?Math.round(100*connected/attacks):0};}
function arenaBotUse(k,foe){
 if(k.item<0||W.time<(k.nextItemAt||0)||k.air||!foe)return false;
 const d=dist(k,foe),err=Math.abs(wrap(angle(k,foe)-k.h)),same=Math.abs((k.battleY||0)-(foe.battleY||0))<3;
 if(!same)return false;
 if(k.item===1)return W.shots.some(s=>s.owner!==k.slot&&dist(s,k)<18&&Math.abs((s.y||0)-(k.battleY||0))<3);
 if(k.item===0||k.item===8)return !k.battleBlocked&&err<.35;
 if(k.item===7)return !k.mag;
 if(k.item===6||k.item===9)return d<(k.item===6?16:27)&&!arenaCameraHit({x:k.x,y:(k.battleY||0)+.8,z:k.z},{x:foe.x,y:(foe.battleY||0)+.8,z:foe.z});
 if(k.item===4)return d<24&&err>2;
 if(d>58||err>(k.item===3?1.2:.4))return false;
 return !arenaCameraHit({x:k.x,y:(k.battleY||0)+.8,z:k.z},{x:foe.x,y:(foe.battleY||0)+.8,z:foe.z});
}
function arenaChunks(vertices){
 const groups=new Map();for(let i=0;i<vertices.length;i+=27){const x=(vertices[i]+vertices[i+9]+vertices[i+18])/3,z=(vertices[i+2]+vertices[i+11]+vertices[i+20])/3,key=vertices[i+8]===-7?'court':Math.floor(x/48)+','+Math.floor(z/48);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(...vertices.slice(i,i+27));}
 const result=[],ranges=[];for(const group of [...groups].sort(([a],[b])=>Number(a==='court')-Number(b==='court')).map(e=>e[1])){const start=result.length/9;for(const value of group)result.push(value);ranges.push({start,end:result.length/9});}return {vertices:result,ranges};
}
const teamOf=k=>k.slot%2;
function allied(k,a){return !!(W.bowl&&a&&k&&([1,3].includes(W.rule)?teamOf(k)===teamOf(a):W.rule===6&&k.slot!==11&&a.slot!==11))}
const flagHomes=[{x:0,z:-170,battleY:0},{x:0,z:170,battleY:0}];
function objectiveGoal(k){
 if(W.rule===3){
  const own=teamOf(k),carrier=W.flags[own],theirs=W.flags[1-own];
  if(theirs===k.slot)return flagHomes[own];
  if(carrier>=0&&k.slot%4<2)return W.k[carrier];
  return theirs>=0?W.k[theirs]:flagHomes[1-own]
 }
 if(W.rule===4&&k.slot%3!==0&&W.time%14<9)return null;
 if(W.rule===4)return {x:7*sin(k.slot+W.time*.5),z:7*cos(k.slot+W.time*.5),battleY:0};
 if(W.rule===6&&k.slot!==11)return W.k[11];
 return null
}
function battleRank(k){
 if(W.rule===1||W.rule===3)return W.teams[teamOf(k)];
 if(W.rule===2)return k.outAt??(301+k.hp*.001);
 if(W.rule===4)return k.hold||0;
 if(W.rule===6)return (k.slot===11?(k.down?0:10000):1+k.score);
 return k.score
}
function battleTick(dt){
 const rule=W.rule;if(!rule)return;
 if(rule===1){W.teams=[0,0];for(const k of W.k)W.teams[teamOf(k)]+=k.score}
 if(rule===2){
  for(const k of W.k)if(k.down&&k.outAt==null)k.outAt=W.time;
  if(W.k.filter(k=>!k.down).length<2)W.decided=true
 }
 if(rule===3)for(let i=0;i<2;i++){
  const c=W.k[W.flags[i]];
  if(c){
   if(c.down)W.flags[i]=-1;
   else if(dist(c,flagHomes[1-i])<10&&c.battleY<4){W.teams[1-i]++;W.flags[i]=-1;c.caps=(c.caps||0)+1}
  }else{
   const p=W.k.find(k=>!k.down&&teamOf(k)!==i&&k.battleY<4&&dist(k,flagHomes[i])<10);
   if(p)W.flags[i]=p.slot
  }
 }
 if(rule===4){
  const here=W.k.filter(k=>!k.down&&!k.air&&Math.hypot(k.x,k.z)<26);
  if(here.length===1)here[0].hold=(here[0].hold||0)+dt
 }
 if(rule===5){
  const leg=Math.min(2,Math.floor(W.time/100));
  if(leg!==W.leg){W.leg=leg;W.drops=[];W.cool.fill(0);for(const k of W.k){k.rack.fill(null);equip(k,0)}}
 }
 if(rule===6){
  const boss=W.k[11];if(boss.down){W.decided=true;return}
  if(W.time>=W.barrage){
   const p=W.k.filter(k=>k!==boss&&!k.down).sort((a,b)=>dist(a,boss)-dist(b,boss))[0];
   if(p)W.strike={x:p.x,z:p.z,y:p.battleY,at:W.time+1.3};
   W.barrage+=W.salvo++%3===2?6:2
  }
  const p=W.strike;
  if(p&&W.time>=p.at){for(const k of W.k)if(k!==boss&&dist(k,p)<13&&Math.abs(k.battleY-p.y)<5)impact(k,{owner:11,i:6,h:angle(boss,k),power:1});comicEvent(1,6,0,p);W.strike=null}
 }
}
function raceWeather(){return W.trial||W.bowl?0:.5+.5*sin(Math.max(0,W.time)*.102+W.id*2)}
function raceSkill(k,a,p,dt,off){
 const speed=Math.abs(k.v),wet=[2,6,8,9].includes(W.id)?raceWeather():0;
 k.brakeHeat=lim((k.brakeHeat||0)+dt*(a.b&&speed>18?2:-.55),0,1);
 k.grime=lim((k.grime||0)+dt*(off&&speed>6?.28:wet*.026),0,.84);
 if(k.air&&!k.stun&&a.d&&!k.driftHeld&&k.airY>3&&W.time-(k.spinAt??-10)>.46){
  k.spinAt=W.time;k.spinWay=Math.sign(a.s)||1;k.combo=Math.min(3,(k.combo||0)+1)
 }
 if(!k.air&&k.combo){
  if(!k.stun&&!off&&W.time-(k.touchAt??-4)<.1){k.boost=Math.max(k.boost,.28+.25*k.combo);k.trickBest=Math.max(k.trickBest||0,k.combo);k.trickAt=W.time}
  k.combo=0
 }
 let tow=false;
 if(!W.trial&&!off&&!k.air&&!k.stun&&!p.type&&!p.bend&&speed>28&&k.cutT==null){
  for(const b of W.k){
   if(b===k||b.end!=null||b.air||b.fall||b.cutT!=null||b.v<24||Math.abs(b.q-k.q)>6||Math.abs(wrap(b.h-k.h))>.38)continue;
   const x=b.x-k.x,z=b.z-k.z,d=x*sin(k.h)+z*cos(k.h);
   if(d>3&&d<29&&Math.abs(x*cos(k.h)-z*sin(k.h))<2.6){tow=true;break}
  }
 }
 k.draft=lim((k.draft||0)+dt*(tow?1.4:-2),0,1);
 if(k.draft>=1&&W.time>(k.towUntil||0)&&!giantTime(k)){k.boost=Math.max(.59,k.boost);k.towUntil=W.time+3;k.draft=0}
 k.rain=wet;
 if(k.railT!=null)for(const m of W.scars||[])if(W.time<m.until&&Math.abs(k.q+k.railT-m.q)<.65&&Math.abs(k.lane-m.lane)<2.7&&!k.shield&&!giantTime(k))k.v*=Math.exp(-dt*.74)
}
const courtTips=['Climb ramps and match landing rings','Shoot the ice walls for a nine-second shortcut','Orange rings boost • yellow vents erupt','Pink rings repair armor • watch the garden gates','Watch for rising bridges between the quays','Ride magnetic rings for low-gravity jumps'];
function objectiveText(k){
 const side=teamOf(k),scores='Sun '+W.teams[0]+' • Moon '+W.teams[1];
 switch(W.rule){
 case 1:return (side?'Moon':'Sun')+' team · '+scores;
 case 2:return (k.down?'Out · ':'')+W.k.filter(v=>!v.down).length+' remaining';
 case 3:return (W.flags[1-side]===k.slot?'Return home':W.flags[side]>=0?'Intercept thief':side?'Moon · steal Sun':'Sun · steal Moon')+' · '+scores;
 case 4:return 'Hold center alone · '+Math.floor(k.hold||0)+'s';
 case 5:return 'Round '+(W.leg+1)+' · '+brief[[3,5,8][W.leg]]+' · '+k.score+' hits';
 case 6:return 'Titan '+W.k[11].hp+'%'+(W.strike&&dist(k,W.strike)<13?' · MOVE!':'');
 default:return k.score+' hits'
 }
}
function objectiveScore(k){
 if([1,3].includes(W.rule))return (teamOf(k)?'Moon ':'Sun ')+battleRank(k);
 if(W.rule===2)return k.down?'Out '+Math.floor(k.outAt)+'s':'Survived';
 if(W.rule===4)return (k.hold||0).toFixed(1)+'s';
 if(W.rule===6&&k.slot===11)return 'Titan '+k.hp+'%';
 return k.score+' hits'
}

const BATTLE_SECONDS=300;
function battleClock(time){const left=Math.max(0,Math.ceil(BATTLE_SECONDS-Math.max(0,time)));return Math.floor(left/60)+':'+String(left%60).padStart(2,'0');}
const GRID_INTRO=5,START_COUNT=3;
function startSignal(time){
 // Round away floating-point drift at whole-second boundaries.
 const left=Math.ceil(-time-1e-8);
 return left>START_COUNT?null:Math.max(0,left);
}
function begin(id,bowl,difficulty,site=0,rule=0,bonus=0){
 circuit(id,bowl,site,bonus);W={bonus,site,rule,id,bowl,difficulty,time:-(GRID_INTRO+START_COUNT),shots:[],cool:boxes.map(()=>0),done:false,finish:null,round,k:Array.from({length:12},(_,i)=>{
 let q=bowl?i*10:-1-i,p=path[(N+q)%N],pos=bowl?arenaDeck.starts[i]:offset(p,gridLane(i)*p.width);
 return {...pos,h:bowl?pos.h:p.h,v:0,slide:0,turn:0,q,score:0,boost:0,shield:0,stun:0,immune:0,charge:0,item:-1,...(bowl?{rack:[null,null,null],selected:0,lock:-1,gunAt:0,scanAt:0}: {}),mag:0,slot:i,d:grid[i]?.d??grid.held?.[i]?.d??i%8,c:grid[i]?.c??grid.held?.[i]?.c??(i*3)%8,bot:!grid[i],end:null,stall:0}})};if(bowl){W.pops=[];W.drops=[];W.pits=[];W.k.forEach(setupCombat)}
 if(bowl){W.teams=[0,0];W.flags=[-1,-1];W.barrage=5;W.salvo=0;W.leg=0}
}
function target(k){let best=null,s=Infinity;for(let a of W.k)if(a!==k&&!allied(k,a)&&!a.down&&a.end==null&&(!W.bowl||Math.abs((a.battleY||0)-(k.battleY||0))<3)){let n=dist(k,a)*(W.bowl||Math.abs(wrap(angle(k,a)-k.h))<1.5?1:4);if(n<s){best=a;s=n}}return best}
function emitFX(kind,item,k,owner=k.slot){if(kind==="land")k.touchAt=W.time;if(kind==="launch")k.liftAt=W.time;let list=W.fx||(W.fx=[]);W.fxId=(W.fxId||0)+1;if(list.length>=32)list.shift();list.push([W.fxId,W.time,kind,item,k.slot,owner])}
// Short, world-space records keep distant clients and the local view in sync.
function comicEvent(kind,id,m,p,heading=0){
 const list=W.pops||(W.pops=[]);
 if(list.length>=36)list.shift();
 list.push([W.time,kind,id,m||0,p.x,p.y??((p.battleY||0)+1),p.z,heading])
}
function hit(k,owner,item,cast){if(k.fall||k.immune>0||k.end!=null)return;if(k.shield>0){emitFX("block",item,k,owner);k.blocks=(k.blocks||0)+1;k.shield=0;k.immune=.7;return}emitFX("hit",item,k,owner);k.stun=.61;k.v*=.46;k.immune=2;const scorer=W.k[owner];scorer.score++;if(W.bowl&&cast!=null){const casts=scorer.connectedCasts||(scorer.connectedCasts=[]);if(!casts.includes(cast)){casts.push(cast);if(casts.length>64)casts.shift();scorer.connectedAttacks=(scorer.connectedAttacks||0)+1;}}}
// Skydeck armory. The host alone chooses supplies, targets and damage.
const classicArms=[3,5,4,6,9,8,2],techArms=[19,20,21,22,23,24,25,26,27,28],armTypes=[...classicArms,...techArms],ammoLimit=3;
const techNames=['EMP Grenade','Reflective Energy Shield','Black Hole Generator','Lightning Storm','Freeze Cannon','Magnetic Grapple','Holographic Decoy','Tornado Launcher','Cluster Bombs','Gravity Disruptor'];
const defensive=id=>id===20||id===25;
const arsenal=['','Shield','Mosquito Machine Gun','Interceptor Missiles','Roadkill Mines','Bruiser Cannon','Sky Hammer Mortar','Jammer',"Bull's Eye Rockets",'Brimstone Burner','Shield','Jammer','Amplifier','Repair','Green crate','Brown crate','Hoverpods','Hydrofloaters','Skis and Treads'];
const brief=['','','Mosquito','Missiles','Mines','Cannon','Mortar','','Rockets','Burner'];
techArms.forEach((id,j)=>{arsenal[id]=techNames[j];brief[id]=['EMP','Reflect','Void','Storm','Freeze','Grapple','Decoy','Tornado','Cluster','Gravity'][j]});
const heroMoves=['Solar Rush','Moon Arc','Fault Line','Lucky Bloom','Storm Front','Bounce House','Firestorm','Chain Reaction'];
const tricks={3:['Halo Decoy','Afterburner','Missile Swarm'],8:['Road Runner','Stampede','Bastion Rockets'],6:['Turtle Turnover','Crater Maker','Tire Buster'],5:['Cow Puncher','Buckshot','Ricochet'],4:['Bear Hug','Cactus Patch','Hovering Mines'],9:['Hot Foot','Oil Slick','Wall of Flame']};
const combos={3:['UUD','UUU','UUR'],8:['UDD','UDU','UDR'],6:['DDD','DDU','DDR'],5:['DUD','DUU','DUR'],4:['LRD','LRU','LRR'],9:['RLU','RLD','RLR']};
const costs={3:[2,2,3],8:[2,3,3],6:[2,3,2],5:[2,3,2],4:[2,3,2],9:[3,3,3]};
const variable=(id,m)=>id===3?m===3:m===2;
const arrows=code=>[...code].map(c=>({L:'←',R:'→',U:'↑',D:'↓'}[c])).join('');
function hardpoint(k,id,j){
 if(id===2)return {X:0,Y:docks[k.c][1]-.35,Z:.86,tip:.89};
  const [side,lift,nose,tail]=docks[k.c],roof=k.rack.findIndex(w=>w?.id===5);
 const slot=j===roof&&j>=0?2:j===2&&roof>=0?roof:j;
 const X=slot===2?0:(slot?1:-1)*(side+.19);
 const Y=id===4?lift*.62:slot===2?lift+1.16:lift;
 const Z=id===4?-tail:slot===2?-.65:nose*.47;
 return {X,Y,Z,tip:id===5?1.33:id===4?-.38:id===6?0:id===9?.68:.78}
}
function pivot(k,id,j){
 const {X,Y,Z,tip}=hardpoint(k,id,j);
 return {x:k.x+cos(k.h)*X+sin(k.h)*Z,z:k.z-sin(k.h)*X+cos(k.h)*Z,y:k.battleY+Y+(id===6?.81:.45)+hoverLift(k),tip}
}
function bearingTo(k,id,j,foe){
 if(!foe||id===4)return 0;
 const root=pivot(k,id,j);
 return lim(wrap(angle(root,foe)-k.h),-.58,.58)
}
function muzzle(k,id,j,aim=0){
 const p=pivot(k,id,j);
 return {x:p.x+sin(k.h+aim)*p.tip,z:p.z+cos(k.h+aim)*p.tip,y:p.y}
}



function hoverLift(k){return k.pod===16?.56:0}
function surfaceZone(k){
 if(k.battleY>1)return 0;
 for(let i=0;i<boxes.length;i++){const id=supply(i);if(id>=17&&!boxes[i].y&&dist(k,boxes[i])<10)return id}
 return 0
}
const mass=[1,1.22,1.28,.96,1.68,.69,1.06,.76];
// [side offset, mount height, nose, tail]
const docks=[[1.08,1.04,1.46,1.37],[1.12,1.17,1.54,1.56],[1.15,1.23,1.4,1.47],[1.05,1.06,1.52,1.46],[1.34,1.68,1.72,1.66],[.57,.92,1.1,1.14],[.99,.91,1.47,1.37],[.66,.98,1.18,1.21]];
// Four identical groups of 18 elevated and 15 courtyard stations. Leave the 12 starts alone.
const mysteryStations=new Set([3,10,14,19,22,26,28]);
function supply(i){if(W.rule===5)return [3,5,8][Math.min(2,Math.floor(Math.max(0,W.time)/100))];if(W.site)return arenaDeck.boxes[i].supply;return i<132&&mysteryStations.has(i%33)?15:arenaDeck.boxes[i].supply}
function drawCache(k){
 const choices=armTypes.filter(id=>!k.rack.some(w=>w?.id===id&&w.ammo>=ammoLimit));
 return !k.superReady&&Math.random()<.14?14:choices[Math.floor(Math.random()*choices.length)]
}
function setupCombat(k){
 Object.assign(k,{scorchAt:-60,returnAt:-60,cache:null,reflect:0,emp:0,ice:0,decoy:0,link:0,linkTo:-1,lockAt:-60,heroAt:-60,botEscapeUntil:0,botStuck:0,battlePad:0,onLaunchPad:false,ventUntil:0,coating:0,battleBlocked:false,hop:0,driftSide:0,charge:0,driftHeld:false,bounceAt:-60,hitAt:-60,need:0,pod:0,podTime:0,flat:0,slipTime:0,bastion:0,tow:0,ram:0,trap:0,rack:[null,null,null],selected:0,item:-1,lock:-1,manual:false,nextItemAt:0,castAt:-5,castId:-1,fireYaw:0,superAt:-60,shortAt:-60,gotAt:-60,spent:null,scanAt:0,hp:100,heat:0,jam:0,amp:0,superReady:false,mode:1,dxHit:0,dzHit:0,down:0,chain:0,shield:0,immune:0,stun:0,air:0,vy:0,v:0,slide:0,turn:0,boost:0,navGoal:null,deckRoute:0,rollHit:0,burn:0})
}
function equip(k,i){k.need=0;k.selected=i;k.item=k.rack[i]?.id??-1;k.lock=-1;k.manual=false;k.scanAt=0}
function cycleArm(k){for(let n=1;n<=3;n++){const i=(k.selected+n)%3;if(k.rack[i])return equip(k,i)}equip(k,0)}
function discardArm(k,w){
 if(W.drops.length>=18)W.drops.shift();
 const floor=arenaDeck.surface(k.x,k.z,k.battleY+.05);
 W.drops.push({x:k.x,z:k.z,y:floor.y,id:w.id,ammo:w.ammo,owner:k.slot,until:W.time+9})
}
function collectArm(k,id,ammo=ammoLimit){
 if(!armTypes.includes(id)||!Number.isInteger(ammo)||ammo<1)return false;
 ammo=Math.min(ammo,ammoLimit);
 let j=k.rack.findIndex(w=>w?.id===id);
 if(j>=0){const w=k.rack[j],cap=ammoLimit;if(w.ammo>=cap)return false;w.ammo=Math.min(cap,w.ammo+ammo);k.need=0;return true}
 j=k.rack.indexOf(null);

 if((id===4||id===5||id===6)&&!k.rack[2])j=2;
 if(j<0){j=k.selected;discardArm(k,k.rack[j])}
 k.rack[j]={id,ammo,at:W.time};
 if(k.item<0||k.selected===j)equip(k,j);
 return true
}
function takeSupply(k,id){
 if(id===15){
   if(k.cache)return false;
   k.cache={end:W.time+1,id:drawCache(k)};
   return true
 }
 if(id<10||id>=19){if(!collectArm(k,id))return false}
 else if(id===10)k.shield=6;
 else if(id===11)k.jam=8;
 else if(id===12)k.amp=7;
 else if(id===13){if(W.rule===6&&k.slot===11||k.hp===100)return false;k.hp=Math.min(100,k.hp+42);k.burn=0}
 else if(id>=16){k.pod=id;k.podTime=18;k.flat=k.slipTime=0}
 else {if(k.superReady)return false;k.superReady=true}
 k.got=id;k.gotAt=W.time;emitFX('pickup',id<10||id>=19?id:[1,7,8,0,6,5,0,1,7][id-10],k);return true
}
function blocked(a,b){return arenaCameraHit({x:a.x,y:a.battleY+1,z:a.z},{x:b.x,y:b.battleY+1,z:b.z})}
// Screen overlap is measured by each driver's camera. The host independently
// checks the mount, range, facing, level, and line of fire for every request.
function sightRange(id){return id===2?75:id===9?23:id===6?95:100}
function sightClear(k,a,id){
 if(!a||allied(k,a)||a===k||a.down||a.jam||a.decoy||k.emp||k.down||Math.abs(a.battleY-k.battleY)>32)return false;
 const d=dist(k,a);
 if(d<1||d>sightRange(id)||Math.abs(wrap(angle(k,a)-k.h))>(k.bot?.17:.23)+1.45/d)return false;
 const src=pivot(k,id,k.selected);
 return !arenaCameraHit(src,{x:a.x,y:a.battleY+1.15+hoverLift(a),z:a.z})
}
function lockArm(k,next,mask){
 const old=k.lock;
 const id=k.item>0&&k.item!==4&&!defensive(k.item)?k.item:k.superReady?3:0;
 if(!id){k.lock=-1;k.manual=false;return}
 const list=[];
 for(const a of W.k){
   if(mask!=null&&!(mask&(1<<a.slot)))continue;
   if(!sightClear(k,a,id))continue;
   const d=dist(k,a),error=Math.abs(wrap(angle(k,a)-k.h));
   if(mask==null&&error>.066+1.25/d)continue;
   list.push({slot:a.slot,error,d})
 }
 list.sort((a,b)=>a.error-b.error||a.d-b.d);
 const cur=list.findIndex(a=>a.slot===k.lock);
 if(next)k.manual=true;
 // Keep a valid player lock through small steering corrections and close ties.
 const keep=cur>=0&&(k.manual||!k.bot&&list[cur].error<=list[0].error+.045);
 k.lock=list[next?(cur+1)%list.length:keep?cur:0]?.slot??-1;
 if(k.lock>=0&&k.lock!==old)k.lockAt=W.time;
 if(k.lock<0)k.manual=false
}







function impact(k,s){
 if(allied(k,W.k[s.owner])||k.down||k.immune>0)return;
 const a=W.k[s.owner],i=s.i;
 if(k.shield>0){emitFX('block',i,k,s.owner);k.blocks=(k.blocks||0)+1;k.immune=.35;return}
 if(i===2){
   if(a.chainTarget!==k.slot||a.chainUntil<W.time)a.chain=0;
   a.chainTarget=k.slot;a.chainUntil=W.time+1.35;
   if(++a.chain<3&&k.hp>Math.round(4*s.power)){
     a.connectedAttacks=(a.connectedAttacks||0)+1;k.v*=.97;if(!(W.rule===6&&k.slot===11))k.hp-=Math.round(4*s.power);
     k.rollHit=0;k.hitAt=W.time;emitFX('hit',2,k,s.owner);return
   }
   a.chain=0
 }
 const force=({2:3,3:11,4:13,5:17,6:15,8:19,9:5}[i]||8)*(s.mode===3?1.4:1)/mass[k.c];
 const dir=i===8?s.h+(sin(s.h-k.h)<0?-1:1)*1.05:s.h;
 hit(k,s.owner,i,s.cast);
 k.immune=1.4;k.hp=Math.max(0,k.hp-Math.round(({2:4,3:20,4:23,5:26,6:29,8:22,9:15,19:9,21:16,22:18,23:14,24:12,26:16,27:21,28:18}[i]||15)*s.power*(W.rule===6&&k.slot===11?.1:1)));
 k.dxHit=force*sin(dir);k.dzHit=force*cos(dir);k.hitAt=W.time;
 k.rollHit=i===5||i===6?1:i===4?2:i===8?3:0;
 if(i===9&&s.effect!==2)k.burn=2.6;
 if(i===9||i===8||i===6)k.scorchAt=W.time;
 if(i===8&&s.effect===1){k.tow=.86;k.towH=s.h}
 if(i===6&&s.effect===3&&!k.pod)k.flat=3.8;
 if(i===4&&s.effect===1){k.trap=1.1;k.trapX=s.x;k.trapZ=s.z}
 if(i===5&&s.effect===1){k.dxHit*=2;k.dzHit*=2}
 if(i===9&&s.effect===2){k.slipTime=1.55;k.burn=0}
 if(i===4||i===6||i===5||s.mode===3&&i===8){
   k.air=3;k.vy=Math.min(15,(i===6||s.mode===3?14:10)/Math.sqrt(mass[k.c]));
   k.stun=Math.max(k.stun,k.vy/17)
 }
 if(i===19){k.emp=1.65;k.lock=-1;k.amp=k.jam=k.bastion=k.boost=0}
 if(i===23){k.ice=1.95;k.burn=0}
 if(i===24){a.link=.76;a.linkTo=k.slot}
 if(i===26||i===28){k.air=3;k.vy=i===28?19:12;k.rollHit=i===28?1:2}
 if(s.hero===2){k.air=3;k.vy=17}
 if(s.hero===3&&!(W.rule===6&&a.slot===11))a.hp=Math.min(100,a.hp+8);
 if(s.hero===4)k.emp=1.1;
 if(s.hero===6)k.burn=4;
 if(s.hero===5){k.air=3;k.vy=14}
  if(!k.hp){
   for(const w of k.rack)if(w)discardArm(k,w);
   k.rack.fill(null);equip(k,0);
   k.superReady=false;k.superAt=-60;k.bastion=k.ram=k.pod=k.podTime=k.jam=k.amp=k.boost=0;
   k.cache=null;k.reflect=k.decoy=k.link=0;
   k.spent=null;k.gotAt=-60;
   for(const driver of W.k)if(driver.lock===k.slot)driver.lock=-1;
   for(const shot of W.shots)if(shot.lock===k.slot)shot.lock=-1;
   k.down=W.time+2.7;k.v=0;k.lock=-1;k.deaths=(k.deaths||0)+1;a.kos=(a.kos||0)+1;
   emitFX('hit',6,k,a.slot)
 }
}
function combatTick(k,dt){
 if(k.down){if(W.rule===2||W.rule===6&&k.slot===11)return false;
   if(W.time<k.down)return false;
   const start=arenaDeck.starts.slice().sort((a,b)=>Math.min(...W.k.filter(x=>x!==k).map(x=>dist(x,b)))-Math.min(...W.k.filter(x=>x!==k).map(x=>dist(x,a))))[0];
   setupCombat(k);Object.assign(k,start,{returnAt:W.time,battleY:0,airY:0,shield:3,immune:1,hitAt:-5,castAt:-5,gunAt:0})
 }
 if(k.cache&&W.time+1e-8>=k.cache.end){
   const id=k.cache.id;k.cache=null;
   if(!takeSupply(k,id))takeSupply(k,drawCache(k))
 }
 if(k.link){
   const b=W.k[k.linkTo];
   if(!b||b.down||dist(b,k)<5||dist(b,k)>105||blocked(k,b))k.link=0;
   else{const h=angle(b,k);b.dxHit=33*sin(h);b.dzHit=33*cos(h)}
 }
  for(const p of ['reflect','emp','ice','decoy','link','jam','amp','burn','flat','slipTime','bastion','tow','trap','ram','podTime'])k[p]=Math.max(0,k[p]-dt);
 if(!k.podTime)k.pod=0;
 if(k.trap){k.dxHit=(k.trapX-k.x)*5;k.dzHit=(k.trapZ-k.z)*5;k.h+=dt*7}
 if(k.tow){k.dxHit=42*sin(k.towH);k.dzHit=42*cos(k.towH)}
 if(k.slipTime&&k.pod!==18)k.h+=dt*4.1;
 k.heat=Math.max(0,k.heat-dt*.23);
 if(k.burn)k.v*=Math.exp(-dt*.75);
 if(!k.air)for(let j=W.drops.length-1;j>=0;j--){
   const p=W.drops[j];
   if(p.until<=W.time||p.owner===k.slot&&p.until>W.time+7||dist(p,k)>3||Math.abs(p.y-k.battleY)>2||blocked(k,{...p,battleY:p.y})||k.rack.every(Boolean)&&!k.rack.some(w=>w.id===p.id))continue;
   const before=k.rack.find(w=>w?.id===p.id)?.ammo||0;
   if(collectArm(k,p.id,p.ammo)){k.got=p.id;k.gotAt=W.time;
     const left=before+p.ammo-ammoLimit;
     if(left>0)p.ammo=left;else W.drops.splice(j,1);emitFX('pickup',p.id,k);break}
 }
 return true
}
function volley(k,id,mode,superShot=false,units=1){
 const target=W.k[k.lock],foe=id!==4&&sightClear(k,target,id)?target:null,cast=W.attackSerial=(W.attackSerial||0)+1;
 k.attacks=(k.attacks||0)+1;
 const effect=superShot?0:mode;
 const gun=id===2,aim=bearingTo(k,id,k.selected,foe);
 const origin=superShot?{x:k.x+sin(k.h)*docks[k.c][2]*.84,z:k.z+cos(k.h)*docks[k.c][2]*.84,y:k.battleY+hoverLift(k)+docks[k.c][1]+.72}:muzzle(k,id,k.selected,aim);
 k.fireYaw=aim;
 k.castAt=W.time;k.castId=id;k.castMode=mode;k.castSlot=k.selected;
 comicEvent(0,id,effect,origin,k.h+aim);
 if(!gun||!k.bot)emitFX('use',id,k);
 if(id===3&&effect===1){
   k.jam=Math.max(k.jam,4);
   for(const t of W.shots)if(t.lock===k.slot)t.lock=-1
 }
 if(id===3&&effect===2){k.boost=2.2;k.ram=2.2;return}
 if(id===8&&effect===3){k.bastion=6;return}
 const power=(k.amp&&!superShot?2:1)*(superShot?1.55:effect===2&&id===6?1+.22*units:effect?1.22:1);
 const count=superShot?(mode===2?5:mode===1?2:1):effect&&variable(id,effect)&&id!==6?units:id===9&&effect===3?5:1;
 const oil=id===9&&effect===2,wall=id===9&&effect===3;
 for(let j=0;j<count;j++){
   const n=j-(count-1)/2,spread=n*(id===9?.24:id===3?.19:id===5?.14:.075);
   const h=(foe&&!oil&&!wall?angle(origin,foe):k.h)+spread;
   const lateral=id===4?n*3.3:wall?n*2.65:0,back=oil?2+j*2.6:wall?3:0;
   const x=origin.x+cos(k.h)*lateral-sin(k.h)*back,z=origin.z-sin(k.h)*lateral-cos(k.h)*back;
   const base=oil||wall||id===4||id===9&&effect===1?k.battleY+.8:origin.y;
   const speed=gun?112:id===8?94:oil||wall||id===4?0:id===9?54:id===6?lim(foe?dist(origin,foe):38,5,95)/1.1:77;
   const life=gun?.68:id===4?9:oil?7:wall?4:id===9?effect?1.05:.38:id===6?1.15:id===5&&effect===3?4:1.7;
   W.shots.push({hero:superShot?k.d:-1,lane:j,x,z,y:base,base,floor:k.battleY,h,i:id,owner:k.slot,cast,lock:foe&&(id===3||id===6)?foe.slot:-1,aimY:foe&&!oil&&!wall&&id!==6?(foe.battleY+1.08+hoverLift(foe)-base)/Math.max(1,dist(origin,foe)):null,mode,effect,power,speed,age:0,life})
 }
}


// All moving devices share the arena collision planes and bounded shot list.
function deployTech(k,id){
 const target=W.k[k.lock],foe=sightClear(k,target,id)?target:null,aim=bearingTo(k,id,k.selected,foe);
 const origin=muzzle(k,id,k.selected,aim),cast=W.attackSerial=(W.attackSerial||0)+1;
 Object.assign(k,{fireYaw:aim,castAt:W.time,castId:id,castMode:0,castSlot:k.selected});
 emitFX('use',id,k);comicEvent(0,id,0,origin,k.h+aim);
 if(id===20){k.reflect=4;return}
 if(id===25){
   k.decoy=5;k.fakeX=k.x;k.fakeZ=k.z;k.fakeY=k.battleY+1;k.fakeH=k.h;
   for(const b of W.k)if(b.lock===k.slot)b.lock=-1;
   return
 }
 k.attacks=(k.attacks||0)+1;
 const h=foe?angle(origin,foe):k.h,range=foe?Math.max(1,dist(origin,foe)):36;
 const speed=id===24?102:id===26?32:id===23?82:59,duration=range/speed;
 W.shots.push({...origin,i:id,h,base:origin.y,floor:foe?foe.battleY:k.battleY,owner:k.slot,cast,age:0,mode:0,effect:0,lock:foe?foe.slot:-1,
   power:k.amp?2:1,speed,life:duration+.2,travel:duration,aimY:((foe?foe.battleY:k.battleY)+1-origin.y)/range})
}
function reflectRound(s){
 if(s.returned||!s.speed||s.i===4||s.field)return false;
 for(const a of W.k){
   if(!a.reflect||(a.down||allied(a,W.k[s.owner]))||a.slot===s.owner||Math.abs(a.battleY+1-s.y)>3||dist(a,s)>5||arenaCameraHit(s,{x:a.x,y:a.battleY+1,z:a.z}))continue;
   const back=W.k[s.owner],range=Math.max(1,dist(back,s));
   s.returned=true;s.owner=a.slot;s.lock=back.slot;s.h=angle(s,back);s.floor=back.battleY;
   s.aimY=(back.battleY+1-s.y)/range;s.base=s.y;s.age=0;s.travel=range/s.speed;s.life=s.i===6?1.2:s.travel+.5;
   s.hero=-1;s.cast=W.attackSerial=(W.attackSerial||0)+1;a.attacks=(a.attacks||0)+1;
   emitFX('block',s.i,a,back.slot);comicEvent(2,s.i,0,s);return true
 }
 return false
}
function breakIce(contact,s){
 if(W.site!==1||contact?.gate==null||!s.speed)return false;
 W.barriers??=[0,0];W.barriers[contact.gate]=W.time+9;
 comicEvent(3,s.i,s.effect||0,s,s.h);s.life=0;return true
}
function techStep(s,dt){
 const id=s.i;
 if(!s.field){
   const last={x:s.x,y:s.y,z:s.z},t=Math.min(dt,Math.max(0,s.travel-s.age+dt)),d=s.speed*t;
   s.x+=d*sin(s.h);s.z+=d*cos(s.h);s.y+=d*s.aimY;
   if(id===19||id===27&&!s.child){
     const u=Math.min(1,s.age/s.travel);
     s.y=s.base+(s.floor+1-s.base)*u+u*(1-u)*(id===19?14:23)
   }
   const contact=arenaCameraHit(last,s);
   if(breakIce(contact,s))return;
   if(contact||arenaDeck.shotBlocked(s)){
     Object.assign(s,last);s.floor=s.y-1;
     if(id===24||id===23){s.life=0;comicEvent(1,id,0,s);return}
   }else if(s.age<s.travel&&!W.k.some(a=>a.slot!==s.owner&&!a.down&&!allied(a,W.k[s.owner])&&dist(s,a)<2.5&&Math.abs(a.battleY+1-s.y)<2.3))return;
   s.field=true;s.speed=0;s.age=0;s.life=id===21?2.1:id===26?1.65:id===22?.8:.28;
   s.mask=0;comicEvent(1,id,0,s);
   if(id===27&&!s.child)for(let j=0;j<5&&W.shots.length<156;j++){
     const h=s.h+j*TAU/5;
     W.shots.push({...s,h,lane:j+1,child:true,field:false,base:s.y,aimY:0,speed:21,travel:.34,life:.6,power:s.power*.7})
   }
 }
 const radius=({19:12,21:15,22:13,23:3.2,24:3,26:8,27:5,28:10})[id];
 for(const a of W.k){
   if((a.down||allied(a,W.k[s.owner]))||a.slot===s.owner||Math.abs(a.battleY+1-s.y)>4||dist(a,s)>radius||arenaCameraHit(s,{x:a.x,y:a.battleY+1,z:a.z}))continue;
   if(id===21&&!a.shield&&dist(a,s)>1){
     const h=angle(a,s);a.dxHit=23*sin(h);a.dzHit=23*cos(h)
   }
   if(s.mask&(1<<a.slot))continue;
   s.mask|=1<<a.slot;impact(a,s);
   if(id===24||id===23){s.life=0;break}
 }
}
















function ultimate(k){
 k.superReady=false;k.superAt=W.time;k.heroAt=W.time;
 switch(k.d){
 case 0:k.boost=1.8;k.shield=2;volley(k,8,2,true);break;
 case 1:k.jam=5;volley(k,3,2,true);break;
 case 2:volley(k,5,3,true);k.shield=4;break;
 case 3:if(!(W.rule===6&&k.slot===11))k.hp=Math.min(100,k.hp+36);volley(k,4,2,true);break;
 case 4:volley(k,6,2,true);break;
 case 5:volley(k,4,1,true);k.boost=2.4;k.shield=3;break;
 case 6:volley(k,9,2,true);k.amp=5;break;
 case 7:volley(k,3,1,true);volley(k,8,1,true);break;
 }
}
function armStep(k,a){
 const now=W.time;
 if(a.pick&&k.rack[a.pick-1])equip(k,a.pick-1);
 if(a.swap)cycleArm(k);
 if(a.mode)k.mode=k.mode%3+1;
 if(k.bot&&now>=k.scanAt){
   const foe=target(k),d=foe?dist(k,foe):200;
   const best=k.rack.findIndex(w=>w&&(d<17?w.id===9:d<45?[5,8,2].includes(w.id):d<100?[3,6].includes(w.id):w.id===4));
   if(best>=0&&best!==k.selected)equip(k,best);
   k.scanAt=now+.32
 }
 if(k.emp){k.lock=-1;a.u=a.tap=a.ultimate=a.mode=a.swap=a.focus=false;a.pick=0;a.seq='';return}
 lockArm(k,a.focus,k.bot?null:a.sight);








 const special=a.ultimate;a.ultimate=a.mode=a.swap=a.focus=false;a.pick=0;
 if(k.stun>0||k.spinUntil||k.air){a.u=a.tap=false;a.seq='';return}
 if(k.bot){
   const enemy=W.k[k.lock],d=enemy?dist(k,enemy):200;
   a.gun=k.item!==2&&!!enemy&&Math.abs(wrap(angle(k,enemy)-k.h))<.2;
   a.u=k.item===4?!!W.k.find(o=>o!==k&&!o.down&&dist(o,k)<22&&Math.abs(o.battleY-k.battleY)<2&&Math.abs(wrap(angle(k,o)-k.h))>2):d<(k.item===9?19:88);
   if(defensive(k.item))a.u=!(k.reflect||k.decoy)&&W.k.some(o=>o!==k&&!o.down&&dist(o,k)<36);
   k.mode=1+(k.slot+Math.floor(now/5))%3
 }
 if((special||k.bot&&k.lock>=0)&&k.superReady&&W.shots.length<148){ultimate(k);k.nextItemAt=now+1}

 const gun=k.item===2;
 const code=a.tap&&!gun&&k.item<10&&k.item>=0?combos[k.item].indexOf(a.seq)+1:0;
 a.seq='';
 if((code||a.u||k.item>=19&&a.tap||gun&&(a.tap||a.gun))&&k.item>=0&&now>=(k.nextItemAt||0)&&W.shots.length<148){
   const w=k.rack[k.selected],id=w.id;
   let mode=gun||id>=19?0:code||(a.gun?k.mode:0);
   let need=mode?costs[id][mode-1]:1;
   if(mode&&variable(id,mode))need=Math.max(2,Math.min(need,w.ammo));
   if(k.bot&&need>w.ammo){mode=0;need=1}
   if(need<=w.ammo){
     k.need=0;if(mode)k.mode=mode;
     if(id>=19)deployTech(k,id);else volley(k,id,mode,false,need);
     k.nextItemAt=now+(mode?1.32:gun?.2:id===9?.23:.84);
     w.ammo-=need;
     if(w.ammo===0){k.spent={id,at:now};k.rack[k.selected]=null;cycleArm(k)}
   }else{k.shortAt=now;k.need=need}
 }

























 a.u=a.tap=false
}
function moveArms(dt){
 for(const s of W.shots){
   if(s.life<=0)continue;
   s.age+=dt;s.life-=dt;
   const prevY=s.y;
   const id=s.i,m=s.effect;
   if(reflectRound(s))continue;
   if(id>=19){techStep(s,dt);continue}
   if(s.hero===0)s.speed=117;
   if(s.hero===1)s.h+=sin(17*s.age)*dt*2.5;
   if(s.hero===7)s.speed=98;
   if([3,6,8].includes(id)&&W.k.some(k=>!k.down&&k.bastion&&k.slot!==s.owner&&dist(k,s)<13&&Math.abs(k.battleY-s.y)<12&&!arenaCameraHit(s,{x:k.x,y:k.battleY+1,z:k.z}))){
     comicEvent(2,id,m,s);     s.life=0;emitFX('block',id,W.k[s.owner]);continue
   }
   if(s.i===3){
     const a=W.k[s.lock];
     if(a?.decoy&&Math.abs(a.fakeY-s.y)<32){
       const p={x:a.fakeX,z:a.fakeZ,y:a.fakeY};
       s.h+=lim(wrap(angle(s,p)-s.h),-dt*5,dt*5);s.aimY=(p.y-s.y)/Math.max(1,dist(s,p));
       if(dist(s,p)<3){comicEvent(2,id,0,s);s.life=0;continue}
     }else
     if(a&&!a.down&&!a.jam&&Math.abs(a.battleY+.8-s.y)<34){
       const turn=(s.mode===3?5:2.55)*dt;
       s.h+=lim(wrap(angle(s,a)-s.h),-turn,turn);s.aimY=(a.battleY+1.08+hoverLift(a)-s.y)/Math.max(1,dist(s,a))
     }else s.lock=-1
   }
   if(s.aimY!=null)s.y+=s.aimY*s.speed*dt;
   else if(id!==6&&id!==4&&s.speed&&s.y>s.floor+1.12)s.y=Math.max(s.floor+1.12,s.y-dt*10);
   if(id===6){
     const f=lim(s.age/1.1,0,1),foe=W.k[s.lock];
     if(foe&&!foe.jam&&!foe.decoy&&!foe.down&&f<.78){
       s.h+=lim(wrap(angle(s,foe)-s.h),-dt*3,dt*3);
       s.speed=lim(dist(s,foe)/(1.1-s.age),0,102);
       s.floor=foe.battleY
     }
     s.y=s.base*(1-f)+(s.floor+.82)*f+40*f*(1-f)
   }
   if(id===4&&m===3){
     s.y=s.base+.6+.36*sin(s.age*4);
     const prey=W.k.find(a=>a.slot!==s.owner&&!a.down&&!allied(a,W.k[s.owner])&&dist(a,s)<14&&Math.abs(a.battleY-s.floor)<2);
     if(prey){s.h=angle(s,prey);s.speed=9}else s.speed=0
   }
   const prevX=s.x,prevZ=s.z;
   s.x+=sin(s.h)*s.speed*dt;s.z+=cos(s.h)*s.speed*dt;
   // Sweep fast shots through thin rails and deck planes between physics ticks.
   const last={x:prevX,y:prevY,z:prevZ};
   const contact=s.speed||s.y!==prevY?arenaCameraHit(last,s):null;
   const terrain=contact||s.y<=0||arenaDeck.shotBlocked(s);
   if(contact){
     // Detonate on the incoming side so the splash visibility ray cannot begin inside cover.
     const t=Math.max(0,contact.t-.001);
     s.x=prevX+(s.x-prevX)*t;s.z=prevZ+(s.z-prevZ)*t;
     s.y=Math.max(0,prevY+(s.y-prevY)*t)
   }
   if(breakIce(contact,s))continue;
   if(terrain&&id===5&&m===3&&(s.bounces||0)<4){
     s.bounces=(s.bounces||0)+1;
     comicEvent(3,id,m,s,s.h);
     if(s.y<=0||contact&&(!contact.axis||contact.axis==='y')){
       s.aimY=-(s.aimY||0);
       s.y=prevY
     }else{
       const hitX=contact?contact.axis==='x':arenaDeck.shotBlocked({...s,z:prevZ});
       s.h=hitX?-s.h:Math.PI-s.h;s.y=prevY
     }
     s.x=prevX;s.z=prevZ;continue
   }
   const fireball=id===9&&m===1,patch=id===4&&m===2;
   if(terrain&&!fireball&&id!==6){if(id!==4)comicEvent(1,id,m,s,s.h);s.life=0;continue}
   if(id===4&&s.age<.48)continue;
   if(id===6&&!terrain&&s.age<1.1)continue;
   const close=k=>!k.down&&!allied(k,W.k[s.owner])&&k.slot!==s.owner&&Math.abs(k.battleY+.8-s.y)<2.6&&!(id===4&&k.pod===16&&m!==3);
   const trigger=k=>close(k)&&dist(k,s)<3&&!arenaCameraHit(s,{x:k.x,y:k.battleY+1,z:k.z});
   const splash=id===6||fireball&&(terrain||s.life<=0||W.k.some(trigger))||patch&&W.k.some(trigger);
   if(splash){
     if(patch)for(const t of W.shots)if(t.cast===s.cast)t.life=0;
     if(id===6&&m===2&&(!terrain||contact?.axis==='y')){if(W.pits.length>=10)W.pits.shift();W.pits.push({x:s.x,z:s.z,y:s.floor,until:W.time+6})}
     comicEvent(1,id,m,s,s.h);     emitFX('use',id,W.k[s.owner])
   }
   for(const k of W.k){
     if(!close(k)||k.immune)continue;
     if(dist(k,s)>(splash?(id===6&&m===2?15:10):id===4&&m===1?8:id===2?2.15:id===9?3.8:3))continue;
     if(arenaCameraHit(s,{x:k.x,y:k.battleY+1+hoverLift(k),z:k.z}))continue;
     if(!splash||k.shield)comicEvent(k.shield?2:1,id,m,{x:k.x,y:k.battleY+1,z:k.z},s.h);
      impact(k,s);
     if(!splash){if(!(id===9&&m>=2))s.life=0;break}
   }
   if(splash)s.life=0












 }
}
// Keep shots on the level of the road where they were fired. A nearby crossing
// must not pull a shot onto a higher deck or make a slick on it hit the road below.
function raceShotHeight(s,dt){
 const route=shortcuts[s.branch],line=route?route.pts:path;
 let best=Infinity,next=s.at,y=0;
 for(let j=-2;j<=4;j++){
   const i=route?s.at+j:trackIndex(s.at+j),a=line[i],b=line[route?i+1:(i+1)%N];
   if(!a||!b)continue;
   const dx=b.x-a.x,dz=b.z-a.z,x=s.x-a.x,z=s.z-a.z;
   const t=lim((x*dx+z*dz)/(dx*dx+dz*dz||1),0,1),d=(x-t*dx)**2+(z-t*dz)**2;
   if(d>=best)continue;
   best=d;next=i;y=(a.lip?0:a.y||0)*(1-t)+(b.y||0)*t+(route?0:bridgePose(a,b,t));
   if(a.bank&&!stunt(a))y+=(x*cos(a.h)-z*sin(a.h))*Math.tan(a.bank);
 }
 if(route&&next>=line.length-2){s.branch=-1;s.at=route.end}else s.at=next;
 s.y+=lim(y-s.y,-44*dt,44*dt)
}
function moveRaceShots(dt){
 for(const s of W.shots){
 const x=s.x,z=s.z,y=s.y;
 s.life-=dt;
   if(s.i===3){
     let closest=Infinity,target;
     for(const k of W.k)if(k.slot!==s.owner&&k.end==null&&!k.fall&&Math.abs(poseRoad(k).y-s.y)<4){
       const d=dist(k,s);if(d<closest){closest=d;target=k}
     }
     if(target)s.h+=lim(wrap(angle(s,target)-s.h),-3*dt,3*dt)
   }
   if(s.i!==4){
     const travel=(MAX+42)*dt;s.x+=sin(s.h)*travel;s.z+=cos(s.h)*travel;raceShotHeight(s,dt);
   }
 // Check the full flight segment, including height, before choosing a victim.
 const dx=s.x-x,dz=s.z-z,length2=dx*dx+dz*dz;
 let first=Infinity,victim;
 for(const k of W.k){
   if(k.slot===s.owner||k.end!=null||k.fall)continue;
   const rx=k.x-x,rz=k.z-z;
   const t=length2?lim((rx*dx+rz*dz)/length2,0,1):0;
   if((rx-dx*t)**2+(rz-dz*t)**2>=3.2**2||t>=first)continue;
   if(Math.abs(poseRoad(k).y-(y+(s.y-y)*t))>=(s.i===4?1.2:3))continue;
   first=t;victim=k;
 }
 if(victim&&s.life>0){hit(victim,s.owner,s.i,s.cast);s.life=0}

 }
}
function fire(k){
 let i=k.item;if(i<0)return;k.item=-1;emitFX('use',i,k);
 if(i===0||i===8){k.jet=i;k.boost=i===0?1.5:2.6;return}
 if(i===1){k.shield=7;return}if(i===7){k.mag=8;return}
 if(i===6||i===9){for(let a of W.k)if(a!==k&&dist(a,k)<(i===6?18:30)&&(!W.bowl?(!a.fall&&a.end==null&&Math.abs(poseRoad(a).y-poseRoad(k).y)<3.5):(Math.abs((a.battleY||0)-(k.battleY||0))<3&&!arenaCameraHit({x:k.x,y:(k.battleY||0)+.8,z:k.z},{x:a.x,y:(a.battleY||0)+.8,z:a.z})))){hit(a,k.slot,i,k.lastCast);if(i===9&&a.stun>0)a.stun=.97}return}
 for(let dh of i===5?[-.17,0,.17]:[0])W.shots.push({x:k.x,z:k.z,...(W.bowl?{y:(k.battleY||0)+.8}:{y:poseRoad(k).y,branch:k.cutT==null?-1:k.cutIndex,at:k.cutT==null?trackIndex(k.q):Math.floor(k.cutT)}),h:k.h+dh,i,owner:k.slot,...(W.bowl?{cast:k.lastCast}:{}),life:i===4?12:2.2});
}
function raceProgress(k){
 if(k.cutT==null)return k.q+segment(k).t;
 const c=shortcuts[k.cutIndex];
 return k.cutBase+(c.end-c.start)*k.cutT/(c.pts.length-1);
}
// Only the host measures passes. The compact event travels with ordinary race snapshots.
const passHistory=new WeakMap();
function checkPasses(){
 if(W.bowl||W.trial||W.time<0||W.k.length<2)return;
 let state=passHistory.get(W);
 if(!state){
   state={front:new Int8Array(144),prior:new Float64Array(12).fill(NaN),until:new Float64Array(12),progress:new Float64Array(12)};
   passHistory.set(W,state)
 }
 const {front,prior,until,progress}=state;
 for(const k of W.k)progress[k.slot]=k.end!=null||k.fall?NaN:raceProgress(k);
 for(let i=0;i<W.k.length;i++)for(let j=i+1;j<W.k.length;j++){
   const a=W.k[i],b=W.k[j],key=i*12+j,delta=progress[i]-progress[j];
   if(!Number.isFinite(delta)){front[key]=0;continue}
   // Keep the old leader through a near tie. Compare unwrapped progress across lap boundaries.
   if(Math.abs(delta)<.07)continue;
   const leader=delta>0?1:-1,previous=front[key];front[key]=leader;
   if(!previous||previous===leader||W.time<.7)continue;
   const k=leader>0?a:b,rival=leader>0?b:a;
   if(k.v<4||k.stun||k.spinUntil||W.time<until[k.slot]||rival.v<0)continue;
   const advance=progress[k.slot]-prior[k.slot];
   if(!(advance>0&&advance<.85)||Math.abs(progress[rival.slot]-prior[rival.slot])>.85)continue;
   until[k.slot]=W.time+2.4;
   emitFX('pass',-1,k,rival.slot)
 }
 prior.set(progress)
}
function order(){return [...W.k].sort((a,b)=>W.bowl?battleRank(b)-battleRank(a)||b.score-a.score:(a.end??1e6)-(b.end??1e6)||raceProgress(b)-raceProgress(a))}
function height(x,z){if(W.bowl)return 0;x/=2;z/=2;let i=W.id;return (10+i%4)*sin(x*.015+i)*cos(z*.011)+3.5*sin(z*.022+i*.7)}
function grade(x,z,h){return (height(x+sin(h),z+cos(h))-height(x-sin(h),z-cos(h)))*.5}
let railPath,rails;
function railPlan(){
 if(railPath===path)return rails;
 railPath=path;rails=new Int8Array(N);if(W.bowl)return rails;
 const groups=[];
 for(let i=0;i<N;i++)if(path[i].type==='bridge')rails[i]=2;
 for(let i=4;i<N-4;i+=4){
 let bend=0,ok=true;
 for(let j=i;j<i+5;j++){let a=path[j];if((a.type&&!['hairpin','carousel'].includes(a.type))||a.runway||a.lip||a.pad||shortcuts.some(cut=>cut.pts.some(p=>dist(p,a)<32)))ok=false;bend+=wrap(a.h-path[j-1].h)}
 if(ok&&Math.abs(bend)>.035)groups.push({i,bend});
 }
 groups.sort((a,b)=>Math.abs(b.bend)-Math.abs(a.bend));
 for(let {i,bend} of groups.slice(0,[16,10,5][W.id>>2]))rails.fill(-Math.sign(bend),i,i+4);
 for(const c of courseTurns)rails.fill(c.side,c.inlet-1,c.exit+2);
 return rails
}
// Physical edges follow the active road segment, independent of decorative rails.
// Never search by world position: inverted sections can cross grounded road.
const wallSpinDuration=1.05;
function wallYaw(k){
 if(!k.spinUntil)return 0;
 const t=lim(1-(k.spinUntil-W.time)/wallSpinDuration,0,1);
 return k.spinSide*2*TAU*t*t*(3-2*t);
}
function wallStrike(k,side,dir){
 if(k.wallSide===side||k.spinUntil)return;
 k.wallSide=side;
 const hits=(k.wallHits||[]).filter(t=>W.time-t<=1);
 hits.push(W.time);k.wallHits=hits;
 if(hits.length<3)return;
 k.wallHits=[];k.spinSide=side;k.spinUntil=W.time+wallSpinDuration;
 if(k.bot)k.h=dir;
 k.v=(!k.bot&&k.v<0?-1:1)*lim(Math.abs(k.v)*.52,10,46);
 k.slide=k.turn=k.charge=k.driftSide=k.hop=k.boost=0;
 emitFX('bump',13,k);
}
// The edge has already displaced the chassis out of the barrier. A
// scrape costs speed, but only the CPU can align its wheels to the rail.
function contactEdge(k,side,dir,branch=false){
 const err=wrap(k.h+(k.slide||0)-dir),out=side*sin(err)*Math.sign(k.v);
 if(out<=0)return;
 if(k.bot){
   const reverse=branch?cos(err)<0:Math.abs(err)>Math.PI*.56;
   k.h=dir+(reverse?Math.PI:0)-(k.slide||0)
 }
 if(Number.isFinite(k.q)&&out*Math.abs(k.v)>9&&W.time>=(k.scrapeAt??-2)+.52){
   k.scrapeAt=W.time;k.scrapeX=k.x;k.scrapeZ=k.z;k.scrapeH=dir;k.scrapeSide=side;k.scrapeY=poseRoad(k).y;
   if(!branch&&!W.bowl){
     const i=trackIndex(k.q);
     for(const j of [i,(i+1)%N]){
       const p=path[j];if(!p?.softPost)continue;
       if(dist(k,offset(p,side*13.1*p.width*cos(p.bank||0)))<5){
         k.postHit={j,side,time:W.time};break
       }
     }
   }
 }
 if(branch&&out*Math.abs(k.v)>1)wallStrike(k,side,dir);
 k.v*=1-.24*out*out;
 if(branch)return;
 const impact=out*Math.abs(k.v);
 if(impact>1)wallStrike(k,side,dir);
 if(impact>9&&W.time>=(k.edgeCue||0)){
   emitFX('bump',13,k);k.edgeCue=W.time+.45
 }
}
function roadEdge(k,i){
 if(W.bowl||k.air||k.fall||k.cutT!=null||k.end!=null)return;
 let a=path[i],b=path[(i+1)%N];
 if(a.type==='loop'||a.type==='screw')return;
 let dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz);if(len<.001)return;
 let nx=dz/len,nz=-dx/len,lane=(k.x-a.x)*nx+(k.z-a.z)*nz;
 const side=Math.sign(lane),start=offset(a,side*(13.25*a.width*cos(a.bank||0)-1.4)),end=offset(b,side*(13.25*b.width*cos(b.bank||0)-1.4));
 const edgeHeading=angle(start,end);nx=cos(edgeHeading);nz=-sin(edgeHeading);
 const over=side*((k.x-start.x)*nx+(k.z-start.z)*nz);
 if(over<-.75)k.wallSide=0;
 if(over<=1e-7)return;
 k.x-=side*nx*over;k.z-=side*nz*over;
 contactEdge(k,side,edgeHeading)
}
const hopDuration=.28;
function driftInput(k,a,dt,blocked){
 const pressed=!!a.d&&!k.driftHeld,steer=a.s||0;
 k.driftHeld=!!a.d;
 if(blocked||k.stun||k.v<12){
   k.hop=k.driftSide=k.charge=k.counterStep=0;return false;
 }
 if(pressed){k.hop=hopDuration;k.hopSide=Math.abs(steer)>.15?Math.sign(steer):0}
 if(k.hop>0){
   if(Math.abs(steer)>.15)k.hopSide=Math.sign(steer);
   k.hop=Math.max(0,k.hop-dt);
   if(k.hop===0&&a.d&&k.hopSide){k.driftSide=k.hopSide;k.charge=.16;k.counterStep=0}
 }
 if(!a.d&&k.driftSide){
   if(k.charge>.55){k.boost=Math.max(k.boost,k.charge>.9?1.1:.68);emitFX('drift',13,k)}
   k.driftSide=k.charge=k.counterStep=0;
 }
 if(k.driftSide){
   const relative=steer*k.driftSide;
   if(k.counterStep<4&&(k.counterStep%2===0?relative<-.35:relative>.35)){
     k.counterStep++;if(k.counterStep%2===0)k.charge=k.counterStep===2?.72:1.35;
   }
 }
 return !!k.driftSide;
}
function hopHeight(k){const t=(k.hop||0)/hopDuration;return 4*t*(1-t)*.84}
// Transfer uphill travel into vertical speed when the front of the kart clears a crest.
function rampFlight(k,dt,prev){
 const oldY=k.battleY,grounded=!k.air;
 arenaDeck.update(k,dt,prev);
 if(!grounded||k.air||k.battleBlocked||k.stun||k.v<17||dt<=0||oldY<=0)return;
 const before=arenaDeck.surface(prev.x,prev.z,oldY+.15);
 if(!before.ramp||Math.abs(before.y-oldY)>.25)return;
 const top=arenaDeck.surface(k.x,k.z,k.battleY+.15);
 if(top.ramp||top.y<oldY-.001||Math.abs(top.y-k.battleY)>.1)return;
 const dx=k.x-prev.x,dz=k.z-prev.z;
 let speed,slope;
 if(W.site){
   const grade=Math.hypot(before.gx,before.gz);
   if(!grade)return;
   speed=(dx*before.gx+dz*before.gz)/(grade*dt);
   slope=grade
 }else if(before.dance){
   if(!top.dance)return;
   const reach=(x,z)=>Math.max(Math.abs(x),Math.abs(z),Math.abs(x)+Math.abs(z)-14*arenaDeck.scale);
   speed=(reach(prev.x,prev.z)-reach(k.x,k.z))/dt;
   slope=.30/arenaDeck.scale
 }else{
   if(top.tower!==before.tower||top.level!==before.level)return;
   speed=dx*(before.level===1?1:-1)/dt;
   slope=14/(48*arenaDeck.scale)
 }
 speed=Math.min(speed,k.v);
 if(speed<17)return;
 k.air=3;k.vy=lim(speed*(.16+.59*slope),5,18);
 k.battleY+=hopHeight(k);k.airY=k.battleY;k.hop=0;
 k.battleLaunch=true
}
function rampPickup(k,b){
 return W.bowl&&W.site&&k.air===3&&b?.y>0&&k.battleY>=b.y-.1&&k.battleY-b.y<5.8
}
function step(dt,inputs){
 if(W.bowl){W.drops=W.drops.filter(p=>p.until>W.time);W.pits=(W.pits||[]).filter(p=>p.until>W.time)}
 if(W.done)return;
 if(!W.bowl&&W.time<0)for(const k of W.k){
  const gas=inputs[k.slot]?.g>.5;W.revs??=[];W.revs[k.slot]=gas?(W.revs[k.slot]??W.time):null
 }
 if(W.time<0&&W.time+dt<=1e-8){W.time+=dt;if(Math.abs(W.time)<1e-8)W.time=0;return}
 if(W.time<0){dt+=W.time;W.time=0}
 W.time+=dt;while(W.fx?.length&&W.time-W.fx[0][1]>1.06)W.fx.shift();if(W.time<0)return;if(W.bowl&&W.site)syncLocks();
 if(W.bowl)while(W.pops?.length&&W.time-W.pops[0][0]>1.6)W.pops.shift();
 for(let k of W.k){
 if(k.end!=null||W.bowl&&!combatTick(k,dt))continue;
 if(W.bowl&&!k.pod&&W.pits.some(p=>Math.abs(p.y-k.battleY)<1&&dist(p,k)<5))k.v*=Math.exp(-dt*2);
 let q=trackIndex(k.q),p=path[q],next=path[(q+1)%N],a=inputs[k.slot]||{},top=W.bowl?(37+k.c*.65)*(k.bot?1.5:1):cruise(k.c);
 if(!W.bowl&&!k.started){k.started=true;if(W.revs?.[k.slot]!=null&&W.revs[k.slot]>=-.48&&a.g){k.perfect=true;k.boost=.8}}
 if(k.bot){let goal=W.bowl?chaseGoal(k):offset(path[(q+3)%N],(k.slot%3-1)*2);
 const plan=W.bowl?null:tactics(k,q,goal);if(plan)goal=plan.goal;
 let err=wrap(angle(k,goal||next)-k.h);a={s:lim(err*2.8,-1,1),u:plan?plan.use:false};top*=[.69,.85,1,1.045][W.difficulty]*(1-.17*Math.min(1,Math.abs(err)));if(W.bowl&&!k.air)top=Math.min(top,(Math.abs(err)>.65?(k.battleY<1?4:6):Math.max(6,Math.min(19,dist(k,goal)/1.5*1.3)))*1.5)}
 if(k.bot&&!W.bowl)top=raceBotTurn(k,q,a,top);
 if(k.bot&&W.bowl&&!k.air){
   k.botStuck=k.battleBlocked&&Math.abs(k.v)<3?(k.botStuck||0)+dt:0;
   if(k.botStuck>.6&&W.time>=(k.botEscapeUntil||0)){k.botEscapeUntil=W.time+2;k.botEscapeHeading=Math.atan2(k.battleNormalX||0,k.battleNormalZ||0);k.botStuck=0;k.navGoal=null;}
   if(W.time<(k.botEscapeUntil||0)){
     const err=wrap(k.botEscapeHeading-k.h);k.h+=lim(err,-1.8*dt,1.8*dt);
     a={s:0,g:Math.abs(err)<.65?1:0,b:false,d:false,u:false};top=Math.min(top,6*1.5);
   }
 }
 if(k.spinUntil&&W.time+1e-9>=k.spinUntil){
   k.spinUntil=0;k.wallHits=[];if(W.bowl||k.bot||!k.wallSide&&!a.b&&a.g)k.boost=Math.max(k.boost,1.15);emitFX('drift',13,k);
 }
 if(k.spinUntil)a=W.bowl||k.bot?{s:0,g:.35,b:false,d:false,u:false}:{s:a.s||0,g:a.g||0,b:!!a.b,d:false,u:false};
 for(let key of ['boost','shield','stun','immune','mag'])k[key]=Math.max(0,k[key]-dt);
 if(!k.boost)k.jet=0;if(W.bowl)armStep(k,a);else if(a.u){fire(k);if(!k.bot)a.u=false}
 if(k.fall){recoverFall(k,dt);continue}
 const onStunt=stunt(p);
 // The assist flag on the network marks magnetic grip for loops, effects and sound.
 if(!onStunt){
   if(!p.magnet||k.air)k.assist=0;
   else if(!k.assist){
     const u=segment(k).t;
     if(Math.abs((k.x-p.x)*cos(p.h)-(k.z-p.z)*sin(p.h))<=12*(p.width+(next.width-p.width)*u))k.assist=1;
   }
 }
 if(k.bot&&onStunt){
   const targetHeading=k.railT==null?p.h:chassisBearing(k);
   a.s=lim(2.8*wrap(targetHeading-k.h)-.14*(k.railT==null?0:k.lane),-1,1);
 }
 if(!W.bowl&&k.bot&&k.air&&k.vy>2&&k.d%3===0)a.d=!k.driftHeld;
 specials(k,dt);
 if(!W.bowl)raceSkill(k,a,p,dt,Math.abs((k.x-p.x)*cos(p.h)-(k.z-p.z)*sin(p.h))>12*(p.width||1));
 const drift=driftInput(k,a,dt,k.air);if(bypass(k,dt,a,drift)){collectBranch(k);continue}
 if(!W.bowl&&k.bot&&[0,3,6].some(j=>path[(q+j)%N].type==="hairpin")){top=Math.min(top,92+5*W.difficulty)}
 let off=onStunt?Math.abs(k.lane||0)>12*p.width:!W.bowl&&Math.abs((k.x-p.x)*cos(p.h)-(k.z-p.z)*sin(p.h))>12*(p.width||1);
 const zone=W.bowl?surfaceZone(k):0;
 if(W.bowl){
   if(k.flat)top*=.38;
   if(k.ice)top*=.42;
   if(zone===17)top*=k.pod===17?1.35:k.pod===16?1:.55;
   if(zone===18&&k.pod!==18&&k.pod!==16)k.slide+=.04*k.turn;
   if(k.pod===18)k.slide*=.54;
   if(k.pod===16){top*=1.13;k.slide-=.023*k.turn}
 }
 if(!W.bowl&&!onStunt&&!p.lip&&!p.runway&&!p.glideZone&&!p.type&&!k.air){
   top*=1-.045*(k.rain||0);
   if(W.id===5||W.id===10)top*=1-.045*raceWeather()*Math.abs(sin(k.h))
 }
 let throttle=driveSpeed(k,a,dt,top,off);
 steerKart(k,a,dt,drift);
 if(onStunt){stuntDrive(k,dt);continue}
 const previousX=k.x,previousZ=k.z;
 k.x+=sin(k.h+k.slide)*k.v*dt;k.z+=cos(k.h+k.slide)*k.v*dt;
 if(W.bowl){
 k.x+=k.dxHit*dt;k.z+=k.dzHit*dt;k.dxHit*=Math.exp(-3.6*dt);k.dzHit*=Math.exp(-3.6*dt);
 const dropSpeed=k.vy;rampFlight(k,dt,{x:previousX,z:previousZ});if(k.battleLaunch){emitFX('launch',11,k);k.battleLaunch=false}if(k.battleLanded){k.impactScale=lim(Math.abs(dropSpeed||0)/27,.65,1.5);k.bounceAt=W.time;emitFX('land',12,k);k.battleLanded=false}}
 else{if(p.junction&&enterPath(k,q)){
   const c=shortcuts[k.cutIndex];k.q=k.cutBase+Math.floor((c.end-c.start)*k.cutT/(c.pts.length-1));
   continue;
 }

 const dx=next.x-p.x,dz=next.z-p.z,len=Math.hypot(dx,dz)||1;
 const along=((k.x-p.x)*dx+(k.z-p.z)*dz)/len;

 if(!k.bot||!throttle||k.stallSegment!==k.q||Math.abs(along-k.stallAlong)>=.15){
   k.stall=0;k.stallSegment=k.q;k.stallAlong=along;
 }else k.stall+=dt;
 const passed=gateDistance(k,next),behind=gateDistance(k,p);
 if(behind<-.15&&dist(k,p)<Math.max(24,18*(p.width||1))){
   k.q--;k.stall=0;
 }else if(passed>=0&&dist(k,next)<Math.max(24,18*(next.width||1))){k.q++;k.stall=0;if(stunt(next)&&!k.air)stuntDrive(k,0,passed);if(next.lip){emitFX("launch",11,k);k.air=next.type==='glider'?2:1;k.airY=next.y;k.vy=k.air===2?19:lim(10+.055*k.v,11,18);if(k.air===2)k.boost=1.1}}
 else if(dist(k,p)>Math.max(50,dist(p,next)+24)||(k.bot&&k.stall>7)){Object.assign(k,{x:p.x,z:p.z,h:angle(p,next),v:4,stall:0,air:0,airY:0})}
 if(!k.fall&&!k.air)roadEdge(k,trackIndex(k.q));
 markLap(k);if(k.q>=(W.trial?1:3)*N){k.end=W.time;W.finish??=W.time;if(!k.bot)W.playerFinish??=W.time}}
 if(!W.bowl&&!k.air)for(let i of [q,(q+1)%N]){let kind=feature(i);if(kind&&(kind==='gate'?hitsCourseHazard(k,i):dist(k,featurePos(i))<3)){if(kind==='pad')k.boost=Math.max(k.boost,.85);else if(!k.immune&&!k.shield){emitFX("bump",13,k);k.v*=.57;k.immune=1;k.stun=.28}}}
 if((!k.air||W.bowl&&W.site&&k.air===3)&&(W.bowl||k.item<0)&&!W.trial){
   const range2=k.mag?144:16;
   for(let i=0;i<boxes.length;i++){
     const b=boxes[i],dx=k.x-b.x,dz=k.z-b.z;
     if(b.branch!=null||dx*dx+dz*dz>=range2||W.cool[i]>W.time)continue;
     if(!W.bowl&&(Math.abs(poseRoad(k).y-((b.y||0)+deckLift(path[b.at])))>3.4||Math.min(trackIndex(q-b.at),trackIndex(b.at-q))>4))continue;
     if(W.bowl&&!rampPickup(k,b)&&(k.air||Math.abs((b.y||0)-(k.battleY||0))>=2))continue;
     if(W.bowl&&blocked(k,{...b,battleY:b.y||0}))continue;
     awardBox(k,i);break;
   }
 }
 }
 if(W.bowl)for(const k of W.k)if(k.ram&&!k.down)for(const b of W.k)if(b!==k&&dist(k,b)<3.6&&Math.abs(b.battleY-k.battleY)<2&&!blocked(k,b))impact(b,{owner:k.slot,i:8,h:k.h,power:1.55,mode:1,effect:1});
  const prePush=W.bowl?W.k.map(k=>({x:k.x,z:k.z})):null;
 for(let k of W.k)for(let j=k.slot+1;j<W.k.length;j++){let b=W.k[j],d=dist(k,b);if(!k.down&&!b.down&&k.end==null&&b.end==null&&!k.fall&&!b.fall&&d<2.8&&Math.abs(poseRoad(k).y-poseRoad(b).y)<2.5){const v=(2.8-d)*.5,x=(d?(k.x-b.x)/d:cos(k.h))*v,z=(d?(k.z-b.z)/d:-sin(k.h))*v;k.x+=x;k.z+=z;b.x-=x;b.z-=z}}
 // Resolve kart-to-kart pushes and segment changes before the next snapshot.
 if(W.bowl)for(let k of W.k)arenaDeck.resolve(k,prePush[k.slot]);else for(let k of W.k)roadEdge(k,trackIndex(k.q));
 if(W.bowl)moveArms(dt);else moveRaceShots(dt);
 W.shots=W.shots.filter(s=>s.life>0);

 guardLoop();
 checkPasses();
 if(W.bowl)battleTick(dt);
 W.done=W.bowl?W.decided||W.time>=BATTLE_SECONDS:W.k.every(k=>k.bot||k.end!=null)&&W.finish!=null||W.time>720||W.playerFinish!=null&&W.time-W.playerFinish>60;
}
function gpRound(key,value){return typeof value==='number'?Math.round(value*1000)/1000:value}
function wireState(world){return JSON.parse(JSON.stringify(world,gpRound))}
const $=id=>document.getElementById(id),cv=$('view'),ctx=cv.getContext('2d'),bg=new Image(),sheet=new Image(),sprites=document.createElement('canvas');let ready=false;
const gpAppleTouch=typeof navigator!=='undefined'&&(/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1));
function gpOpenDialog(d){if(d.showModal)d.showModal();else{d.open=true;d.setAttribute('open','')}}
function gpCloseDialog(d){if(d.close)d.close();else{d.open=false;d.removeAttribute('open')}}

if(!ctx)throw Error('Canvas unavailable. Close other tabs and retry.');
const gpLite=new URLSearchParams(location.search).has('lite');
const gpSmall=gpAppleTouch||gpLite;
// Limit concurrent in-memory image decodes, including the garage artwork.
const gpArtQueue=[];
let gpArtBusy=0;
function gpArtTask(job){
 if(!gpSmall)return job();
 return new Promise((resolve,reject)=>{
  gpArtQueue.push(()=>Promise.resolve().then(job).then(resolve,reject));
  gpNextArt()
 })
}
function gpNextArt(){
 if(gpArtBusy>=2||!gpArtQueue.length)return;
 gpArtBusy++;gpArtQueue.shift()().finally(()=>{gpArtBusy--;gpNextArt()})
}
function gpEssential(img,path){
 let timer,tries=0;
 const retry=()=>{
  clearTimeout(timer);
  if(tries>=3){window.gpLoadIssue?.('Could not load '+path.split('/').pop());return}
  img.src=path+'?retry='+Date.now();
  tries++;timer=setTimeout(retry,15000)
 };
 img.addEventListener('load',()=>clearTimeout(timer));
 img.addEventListener('error',retry);
 img.src=path;tries++;timer=setTimeout(retry,15000)
}
gpEssential(bg,'assets/gp-world.jpg');sheet.onload=()=>{sprites.width=768;sprites.height=384;let c=sprites.getContext('2d');c.drawImage(sheet,0,0,768,384);try{let im=c.getImageData(0,0,768,384),d=im.data;for(let i=0;i<d.length;i+=4){let excess=d[i+1]-Math.max(d[i],d[i+2]);if(excess>15){d[i+3]=lim(255-(excess-15)*5,0,255);d[i+1]-=excess}}c.putImageData(im,0,0)}catch(e){console.warn('Kart transparency unavailable',e)}ready=true;if($('titlePanel').hidden)garage()};gpEssential(sheet,'assets/gp-karts.jpg');
const props=document.createElement('canvas'),landmark=new Image();landmark.onload=()=>{props.width=props.height=512;let c=props.getContext('2d');c.drawImage(landmark,0,0,512,512);let im=c.getImageData(0,0,512,512),d=im.data;for(let i=0;i<d.length;i+=4){if(d[i]>148&&d[i+2]>133&&d[i+1]<85)d[i+3]=0}c.putImageData(im,0,0)};landmark.src='assets/gp-props.jpg';
function sprite(c,d,ch,x,y,w,yaw=.45){c.drawImage(race3D.thumbnail(d,ch,yaw),x-w/2,y-w*.87,w,w)}
// Grand Prix mesh renderer. Coordinates in metres, +Z forward.
let artId=-1,artCanvas=null,loading=null;
function artwork(id){
 if(id===artId)return;
 artId=id;artCanvas=null;let img=new Image();loading=img;
 img.onload=()=>{if(img!==loading)return;let c=document.createElement('canvas');c.width=c.height=1024;c.getContext('2d').drawImage(img,0,0);artCanvas=c};
 img.src=artPath(id);
}
const shopAtlas=new Image();shopAtlas.src='assets/gp-decor/city-shops.jpg';
const heroes=new Image();heroes.src='assets/gp-decor/heroes.jpg';const halls=new Image();halls.src='assets/gp-decor/halls.webp';
const stadiumAudienceArt=new Image(),stadiumMaterialsArt=new Image(),stadiumTileCache=[];
let stadiumBoardArt,stadiumBoardFrame=-1;
// Copy one low-resolution stadium still on a scoring play, never the DOM or the HUD.
function recordStadiumPlay(canvas){
 if(W.site&&!gpSmall&&W.time>0&&Math.floor(W.time*2)!==updateStadiumBoard.last){
   if(!updateStadiumBoard.live){
     const live=updateStadiumBoard.live=document.createElement('canvas');live.width=448;live.height=224
   }
   updateStadiumBoard.last=Math.floor(W.time*2);
   updateStadiumBoard.live.getContext('2d').drawImage(canvas,0,0,448,224);stadiumBoardFrame=-1
 }
 const event=gpLatest(W.fx,e=>e[2]==='hit'&&W.time>=e[1]&&W.time-e[1]<.4);
 if(!event||updateStadiumBoard.event?.[0]===event[0]&&updateStadiumBoard.event?.[1]===event[1])return;
 updateStadiumBoard.still??=document.createElement('canvas');
 updateStadiumBoard.still.width=448;updateStadiumBoard.still.height=224;
 const w=Math.min(canvas.width,canvas.height*2),h=w/2;
 updateStadiumBoard.still.getContext('2d').drawImage(canvas,(canvas.width-w)/2,(canvas.height-h)/2,w,h,0,0,448,224);
 updateStadiumBoard.event=event;stadiumBoardFrame=-1;
}
function updateStadiumBoard(){
 const frame=Math.floor(W.time),quiet=stadiumVisual.quiet;
 if(stadiumBoardFrame===frame+'/' +quiet)return false;
 const leader=order()[0];
 const hit=gpLatest(W.fx,e=>e[2]==='hit'&&W.time-e[1]>=0&&W.time-e[1]<3);
 stadiumBoardFrame=frame+'/'+quiet;
 const g=stadiumBoard().getContext('2d'),left=Math.ceil(BATTLE_SECONDS-W.time);
 const phase=left<=0?'FINISH':left<=10?String(left):left<=30?'GOLD RUSH':left<=60?'FINAL MINUTE':'';
 const accent=left<=30?'#ffda68':W.site?siteInk[W.site]:'#7cffe7';
 g.fillStyle='#0c1633';g.fillRect(40,40,944,432);g.textAlign='center';
 const line=(s,y,size,c)=>{g.font='900 '+size+'px system-ui';g.fillStyle=c;g.fillText(s,512,y,904);};
 const status=W.rule?eventsGP[W.rule]+' · '+objectiveText(W.k[me]):leader?names[leader.d]+'  •  '+leader.score+' HITS  •  '+battleClock(W.time):grounds[W.site].toUpperCase();
 if(!quiet)line(status,424,52,'#fff2cc');
 if(!quiet){
  const shops=['PAWTOPIA • PET EQUIPMENT','PAWTOPIA • COMPANIONS','PAWTOPIA • ARCADE','PAWTOPIA • TOWN SQUARE'];
  line(W.site?grounds[W.site].toUpperCase():phase?'SKYDECK CLASH':shops[Math.floor(Math.max(0,frame)/7)%4],102,36,accent);
  const scorer=hit&&W.k[hit[5]],victim=hit&&W.k[hit[4]];
  if(W.site&&!gpSmall&&!phase&&!hit&&updateStadiumBoard.live&&updateStadiumBoard.last>=0&&Math.abs(updateStadiumBoard.last-Math.floor(W.time*2))<=1){
    g.drawImage(updateStadiumBoard.live,64,124);
    g.fillStyle=accent;g.font='900 42px system-ui';g.fillText('LIVE',750,195);
    g.fillStyle='white';g.fillText(leader?names[leader.d]+' leads':grounds[W.site],750,269,400)
  }else if(!phase&&scorer&&victim&&updateStadiumBoard.event?.[0]===hit[0]&&updateStadiumBoard.event[1]===hit[1]){
    g.fillStyle=accent;g.fillRect(61,121,454,230);g.drawImage(updateStadiumBoard.still,64,124);
    g.fillStyle='#ffca60';g.font='italic 900 38px system-ui';g.fillText('PLAY OF THE MOMENT',749,186,404);
    g.fillStyle='white';g.font='900 48px system-ui';g.fillText(names[scorer.d],749,251,405);
    g.fillStyle=accent;g.font='800 35px system-ui';g.fillText('tags '+names[victim.d],749,309,405);
  }else line(phase||(scorer&&victim?names[scorer.d]+' tags '+names[victim.d]:leader?names[leader.d]+' leads':W.site?grounds[W.site]:'SKYDECK'),302,phase&&left<=10?214:104,accent);
 }
 if(quiet){g.fillStyle=accent;g.font='900 96px system-ui';g.fillText(phase||grounds[W.site].toUpperCase(),512,267,900);line(status,424,52,'#fff2cc');}
 for(let j=0;j<32;j++){g.fillStyle=j%4===0?accent:GPStadium.ink[(j+(quiet?0:Math.max(0,frame)))%4];g.fillRect(66+j*28,446,22,9);}
 return true;
}
function stadiumBoard(){
 if(stadiumBoardArt)return stadiumBoardArt;const c=stadiumBoardArt=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d'),bg=g.createLinearGradient(0,0,1024,512);bg.addColorStop(0,'#142e51');bg.addColorStop(.5,'#312756');bg.addColorStop(1,'#113f54');g.fillStyle=bg;g.fillRect(0,0,1024,512);
 g.strokeStyle='#67f8df';g.lineWidth=10;g.strokeRect(18,18,988,476);g.strokeStyle='#d5b968';g.lineWidth=2;g.strokeRect(34,34,956,444);g.textAlign='center';g.fillStyle='#8bffed';g.font='800 28px system-ui';g.fillText('SUPER PAW HEROES',512,96);g.fillStyle='#fff2cc';g.font='900 78px system-ui';g.fillText('SKYDECK',512,213);g.fillText('CLASH',512,299);g.fillStyle='#f9cb6e';g.font='700 26px system-ui';g.fillText('ROOFTOP RUMBLE  •  LIVE ARENA',512,363);
 for(let n=0;n<29;n++){const h=18+(n*37%62);g.fillStyle=['#5de9d6','#bf91ff','#ffd071','#fc8cbe'][n%4];g.fillRect(111+n*28,455-h,18,h);}return c;
}
function loadStadiumArt(){if(!teamArt.src)teamArt.src='assets/gp-stadium/crests.webp';if(!stadiumAudienceArt.src)stadiumAudienceArt.src='assets/gp-stadium/audience-v1.webp';if(!stadiumMaterialsArt.src)stadiumMaterialsArt.src='assets/gp-stadium/materials-v1.webp'}
let stadiumFinishAtlas;
function stadiumTile(index){
 if(stadiumTileCache[index])return stadiumTileCache[index];
 if((index===2||index===3)&&!stadiumMaterialsArt.naturalWidth)return null;
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
 if(index===2||index===3){const size=stadiumMaterialsArt.naturalWidth/2;g.drawImage(stadiumMaterialsArt,index%2*size,Math.floor(index/2)*size,size,size,0,0,256,256);}
 else if(index===4||index===5){
   const under=index===5;g.fillStyle=under?'#1b2935':'#263c4e';g.fillRect(0,0,256,256);
   for(let y=0;y<256;y+=128)for(let x=0;x<256;x+=128){
     const grad=g.createLinearGradient(x,y,x+128,y+128);grad.addColorStop(0,under?'#435361':'#385366');grad.addColorStop(1,under?'#263541':'#293f51');g.fillStyle=grad;g.fillRect(x+2,y+2,124,124);
     g.strokeStyle=under?'#72808b':'#ad925b';g.lineWidth=under?1:1.5;g.strokeRect(x+2.5,y+2.5,123,123);
     if(!under){
       for(const i of [9,119])for(const j of [9,119]){
         g.fillStyle='#142740';g.fillRect(x+i-2,y+j-2,5,5);
         g.fillStyle='#94adc1';g.fillRect(x+i-1,y+j-1,3,2);
       }
       g.fillStyle='#a1d8ff10';
       for(let n=0;n<12;n++)g.fillRect(x+18,y+37+n*5,92,1);
       g.fillStyle='#6c9eb3';g.fillRect(x+53,y+2,22,2);
     }
     if(under){g.fillStyle='#1b2935';g.fillRect(x+14,y+14,100,100);g.strokeStyle='#566572';for(let j=22;j<116;j+=24){g.beginPath();g.moveTo(x+16,y+j);g.lineTo(x+112,y+j);g.stroke();}for(const a of [8,120])for(const b of [8,120]){g.fillStyle='#95a1aa';g.fillRect(x+a-1,y+b-1,2,2);}}
   }
   for(let n=0;n<900;n++){g.fillStyle=n%2?'#c2d3d808':'#06152510';g.fillRect(n*73%256,n*139%256,1,1);}
 }
 else{
   g.fillStyle=index?'#25313a':'#182b3b';g.fillRect(0,0,256,256);
   for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=128){
     const grad=g.createLinearGradient(x,y,x+128,y+64);grad.addColorStop(0,index?'#c59a53':'#748c9e');grad.addColorStop(.16,index?'#b48843':'#536b7e');grad.addColorStop(1,index?'#805e2e':'#344b5e');g.fillStyle=grad;g.fillRect(x+2,y+2,124,60);
     g.strokeStyle='#aebec580';g.lineWidth=1;g.strokeRect(x+3.5,y+3.5,121,57);
     for(const u of [8,120])for(const v of [8,56]){g.fillStyle='#122333';g.beginPath();g.arc(x+u,y+v,2.5,0,TAU);g.fill();g.fillStyle='#c3d3d9';g.fillRect(x+u-1,y+v-1,2,1);}
     if(index){g.fillStyle='#28323a';g.fillRect(x+16,y+14,96,36);g.strokeStyle='#768087';for(let j=0;j<9;j++){g.beginPath();g.moveTo(x+19+j*10,y+18);g.lineTo(x+25+j*10,y+45);g.stroke();}}
     else {g.strokeStyle='#adc0c615';for(let j=10;j<55;j+=4){g.beginPath();g.moveTo(x+13,y+j);g.lineTo(x+113,y+j);g.stroke();}}
   }
   // Deterministic micrograin and restrained scratches preserve readable panel shapes.
   for(let n=0;n<480;n++){const x=(n*73)%256,y=(n*137)%256;g.fillStyle=n%2?'#ffffff0b':'#030d1712';g.fillRect(x,y,n%11===0?7:1,1);}
 }
 stadiumTileCache[index]=c;return c;
}
function stadiumAtlas(){
 if(stadiumFinishAtlas)return stadiumFinishAtlas;
 if(!stadiumMaterialsArt.naturalWidth)return null;
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');for(let i=0;i<4;i++)g.drawImage(stadiumTile(i),i%2*256,Math.floor(i/2)*256);return stadiumFinishAtlas=c;
}
const stadiumHubArt=[],teamArt=new Image();
let teamRevision=0;
teamArt.onload=()=>{teamRevision++;stadiumHubArt.length=0;};
function stadiumHub(index){
 if(stadiumHubArt[index])return stadiumHubArt[index];const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d'),ink=GPBattleDecks.towers[index].color;
 if(teamArt.naturalWidth){
   const w=teamArt.naturalWidth/2,h=teamArt.naturalHeight/2;
   const bg=g.createLinearGradient(0,0,0,256);
   bg.addColorStop(0,ink);bg.addColorStop(.055,'#183562');bg.addColorStop(.56,'#080f26');bg.addColorStop(1,'#203560');
   g.fillStyle=bg;g.fillRect(0,0,512,256);
   g.drawImage(teamArt,index%2*w,Math.floor(index/2)*h,w,h,8,8,240,240);
   g.strokeStyle=ink;g.lineWidth=5;g.strokeRect(3,3,506,250);
   g.fillStyle=ink;g.textAlign='center';g.font='900 32px system-ui';g.fillText('HUB 0'+(index+1),377,62);
   g.fillStyle='#fff2ce';g.font='italic 1000 61px system-ui';g.fillText(['WHISKER','LUNA','BOLT','IVY'][index],377,139,234);
   g.fillStyle=ink;g.font='800 28px system-ui';g.fillText(GPStadium.hubs[index],377,181,225);
   g.fillStyle='#d5f4ff';g.font='800 19px system-ui';g.fillText('↑  ROOFTOP  02',377,224);
   return stadiumHubArt[index]=c;
 }
 g.fillStyle='#10243a';g.fillRect(0,0,512,256);g.strokeStyle=ink;g.lineWidth=8;g.strokeRect(6,6,500,244);g.fillStyle=ink;g.font='900 72px system-ui';g.textAlign='left';g.fillText(['WHISKER','LUNA','BOLT','IVY'][index],28,95,280);
 // Four original paw crests: flame, crescent, lightning and petal rosette.
 g.save();g.translate(394,69);g.strokeStyle=ink;g.fillStyle=ink;g.lineWidth=4;
 if(index===0){g.beginPath();g.moveTo(-32,22);g.quadraticCurveTo(-48,0,-21,-30);g.lineTo(-15,-13);g.lineTo(4,-48);g.quadraticCurveTo(43,-10,35,24);g.stroke();}
 if(index===1){g.beginPath();g.arc(0,0,39,0,TAU);g.fill();g.fillStyle='#10243a';g.beginPath();g.arc(15,-10,33,0,TAU);g.fill();}
 if(index===2){g.beginPath();g.moveTo(14,-49);g.lineTo(-34,4);g.lineTo(-6,4);g.lineTo(-18,47);g.lineTo(37,-8);g.lineTo(5,-8);g.closePath();g.fill();}
 if(index===3){for(let j=0;j<6;j++){g.save();g.rotate(j*TAU/6);g.beginPath();g.ellipse(0,-23,12,21,0,0,TAU);g.stroke();g.restore();}}
 g.fillStyle='#ffedbf';g.beginPath();g.ellipse(0,7,11,9,0,0,TAU);g.fill();for(const [x,y] of [[-12,-7],[-4,-14],[6,-14],[14,-5]]){g.beginPath();g.arc(x,y,4.3,0,TAU);g.fill();}g.restore();
 g.textAlign='center';g.fillStyle='#fff0cc';g.font='800 34px system-ui';g.fillText(GPStadium.hubs[index],256,157);g.font='700 22px system-ui';g.fillStyle=ink;g.fillText('LOWER 01  ↑  ROOFTOP 02',256,195);g.font='600 16px system-ui';g.fillStyle='#abd0dc';g.fillText('GOLD RAMPS / MATCH THE ROOFTOP LANDING RING',256,229);return stadiumHubArt[index]=c;
}

const stadiumSectionArt=[];
function stadiumSection(index){
 if(stadiumSectionArt[index])return stadiumSectionArt[index];const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');g.fillStyle='#172b3d';g.fillRect(0,0,512,256);g.strokeStyle=GPStadium.ink[index];g.lineWidth=12;g.strokeRect(8,8,496,240);g.textAlign='center';g.fillStyle='#e9c984';g.font='800 24px system-ui';g.fillText('SUPER PAW • CHAMPIONSHIP STADIUM',256,55);g.fillStyle='#f2efe0';g.font='900 39px system-ui';g.fillText('STAND 0'+(index+1),256,119);g.font='800 28px system-ui';g.fillStyle=GPStadium.ink[index];g.fillText(GPStadium.sections[index],256,165);g.font='600 19px system-ui';g.fillStyle='#b1c7d1';g.fillText('← SEATING  /  CONCOURSE →',256,214);return stadiumSectionArt[index]=c;
}

// World-locked spherical environment behind the 3D course.
const horizonCanvas=document.createElement('canvas');horizonCanvas.id='panorama';horizonCanvas.setAttribute('aria-hidden','true');horizonCanvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
const horizonCtx=horizonCanvas.getContext('2d',{alpha:false}),still=window.matchMedia('(prefers-reduced-motion: reduce)');
// A direction-only environment map. Camera position is deliberately absent.
let panorama=null,venue=-1,paintKey='',baked=null,mapPixels=null,lookup=null,skyPixels=null,lookupKey='';
const globe=document.createElement('canvas');globe.width=2048;globe.height=1024;
const venueSky=site=>[12,6,4,1,2,11][site]??12;
function loadVista(id){if(id===venue)return;venue=id;panorama=new Image();panorama.src='assets/gp-vistas/'+id+'.webp';paintKey='';baked=mapPixels=null}
function environment(){
 loadVista(W.bowl?venueSky(W.site):W.id);if(!panorama.naturalWidth)return false;if(baked===panorama)return true;
 let c=globe.getContext('2d'),floor=gradients[venue],zenith=['#5383b6','#9988c2','#429bd0','#29184e','#622841','#dc8777','#5382b8','#243460','#374460','#171634','#686bb2','#110d39','#8575a9'][venue];
 let g=c.createLinearGradient(0,0,0,1024);g.addColorStop(0,zenith);g.addColorStop(.33,zenith);g.addColorStop(.53,floor);g.addColorStop(1,'#34344c');c.fillStyle=g;c.fillRect(0,0,2048,1024);
 // Mirror adjacent edges; offset the skyline from the far ridge. The combined
 // arrangement repeats only after a full revolution (two vs four panels).
 function layer(row,count,y,h,phase){let w=2048/count;for(let n=-1;n<=count;n++){c.save();c.translate((n+phase+(n%2?1:0))*w,y);if(n%2)c.scale(-1,1);c.drawImage(panorama,1,row*160+1,766,158,0,0,w,h);c.restore()}}
 layer(0,2,301,245,.25);layer(1,4,405,140,.125);
 for(let [y,h,a,b] of [[300,65,zenith,zenith+'00'],[513,34,floor+'00',floor]]){let g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,y,2048,h)}
 // Paint into the sphere so the light stays fixed while the camera banks.
 if(venue===6){
   c.save();c.globalCompositeOperation='screen';
   for(let j=0;j<2048;j+=2){
     const x=TAU*j/2048,y=301+42*sin(3*x)+19*sin(7*x),g=c.createLinearGradient(0,y-132,0,y+14);
     g.addColorStop(0,'#795dff00');g.addColorStop(.65,'#928afe44');g.addColorStop(.9,'#52ffcb99');g.addColorStop(1,'#57ffff00');
     c.globalAlpha=.66+.22*cos(23*x)+.11*sin(123*x);c.fillStyle=g;c.fillRect(j,y-132,2,146)
   }c.restore()
 }
 if([0,1,2,5,10].includes(venue)){
   c.save();c.globalCompositeOperation='screen';
   const x=1024+wrap(Math.PI/2-venue*2.4)*2048/TAU,y=venue===0?381:299;
   for(const center of [x-2048,x,x+2048]){
     const g=c.createRadialGradient(center,y,4,center,y,155);
     g.addColorStop(0,'#fff9d9');g.addColorStop(.085,'#fffed9');g.addColorStop(.1,'#ffdb9299');g.addColorStop(1,'#ffbc5000');
     c.fillStyle=g;c.fillRect(center-155,y-155,310,310)
   }c.restore()
 }
 if(venue===12){
   c.save();c.fillStyle='#0b164d88';c.fillRect(0,0,2048,1024);
   const night=c.createLinearGradient(0,160,0,540);
   night.addColorStop(0,'#050921');night.addColorStop(.52,'#1c185cd9');night.addColorStop(1,'#43228515');
   c.fillStyle=night;c.fillRect(0,0,2048,540);
   for(let j=0;j<640;j++){
     const x=(j*947)%2048,y=80+(j*j*31+j*19)%333;
     c.fillStyle=j%5?'#bbd4ff99':'#fff1b7';c.fillRect(x,y,j%5?1:2,2);
   }
   c.restore();
 }
 baked=panorama;mapPixels=null;return true
}
// The illustrated renderer uses the same spherical projection. Cache the
// pixel directions, so a flat camera turn only changes the longitude offset.
function vista(k,w,h,cam){
 if(!environment()){horizonCtx.fillStyle=gradients[venue];horizonCtx.fillRect(0,0,horizonCanvas.width,horizonCanvas.height);paintKey='';return}
 let ratio=Math.min(1,480/w,280/h),X=Math.max(1,Math.round(w*ratio)),Y=Math.max(1,Math.round(h*ratio)),F=cam.F||h*.84,stillView=still.matches;
 let yaw=stillView?0:Math.atan2(cam.sn,cam.cs),si=stillView?0:cam.si||0,co=stillView?1:cam.co??1,roll=stillView?0:cam.roll||0,offset=Math.round(yaw*2048/TAU),center=cam.flat?.42:.405;
 let key=[X,Y,w/F,h/F,si,co,roll,center].join('/');
 if(lookupKey!==key){lookupKey=key;horizonCanvas.width=X;horizonCanvas.height=Y;skyPixels=horizonCtx.createImageData(X,Y);lookup=new Int32Array(X*Y);let cr=cos(roll),sr=sin(roll);
 for(let j=0;j<Y;j++)for(let i=0;i<X;i++){let a=((i+.5)/X-.5)*w/F,b=(center-(j+.5)/Y)*h/F,right=a*cr-b*sr,up=a*sr+b*cr,fw=co-up*si,vert=si+up*co;
 let u=Math.floor(1024+Math.atan2(right,fw)*2048/TAU)&2047,v=lim(Math.floor(512-Math.atan2(vert,Math.hypot(right,fw))*1024/Math.PI),0,1023);lookup[j*X+i]=v*2048+u}}
 key+='/'+offset+'/'+venue;if(key===paintKey)return;paintKey=key;
 if(!mapPixels)mapPixels=new Uint32Array(globe.getContext('2d').getImageData(0,0,2048,1024).data.buffer);
 let dst=new Uint32Array(skyPixels.data.buffer);for(let j=0;j<lookup.length;j++){let v=lookup[j];dst[j]=mapPixels[(v&~2047)|((v+offset)&2047)]}horizonCtx.putImageData(skyPixels,0,0)
}
function createSkyPass(gl){
 let prog=gl.createProgram();
 for(let [type,src] of [[gl.VERTEX_SHADER,'attribute vec2 a;varying mediump vec2 clip;void main(){clip=a;gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,`
 #ifdef GL_FRAGMENT_PRECISION_HIGH
 precision highp float;
 #else
 precision mediump float;
 #endif
 varying mediump vec2 clip;uniform vec4 cam;uniform vec2 roll,lens;uniform sampler2D globe;
 void main(){vec2 xy=(clip-vec2(0.,.19))*lens;
 float right=xy.x*roll.x-xy.y*roll.y,up=xy.x*roll.y+xy.y*roll.x;
 float f=cam.w-up*cam.z;vec3 ray=vec3(right*cam.x+f*cam.y,cam.z+up*cam.w,f*cam.x-right*cam.y);
 float lng=length(ray.xz)<.00001?0.:atan(ray.x,ray.z);
 vec2 uv=vec2(.5+lng*.159154943,.5-atan(ray.y,length(ray.xz))*.318309886);
 gl_FragColor=vec4(texture2D(globe,uv).rgb,1.);}`]]){
 let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(prog,s);gl.deleteShader(s)}
 gl.bindAttribLocation(prog,0,'a');gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('sky link');
 let loc=Object.fromEntries(['cam','roll','lens','globe'].map(k=>[k,gl.getUniformLocation(prog,k)])),buf=gl.createBuffer(),tex=gl.createTexture(),last=null;
 gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 return (cam,w,h,restore)=>{
 if(!environment())return false;
 gl.useProgram(prog);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,tex);
 if(last!==baked){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,globe);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);last=baked}
 gl.uniform1i(loc.globe,3);gl.uniform2f(loc.lens,w/(2*cam.F),h/(2*cam.F));let freeze=still.matches,r=freeze?0:cam.roll;gl.uniform2f(loc.roll,cos(r),sin(r));gl.uniform4f(loc.cam,freeze?1:cam.cs,freeze?0:cam.sn,freeze?0:cam.si,freeze?1:cam.co);
 gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);gl.disable(gl.DEPTH_TEST);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST);gl.activeTexture(gl.TEXTURE0);gl.useProgram(restore);if(restore){gl.enableVertexAttribArray(1);gl.enableVertexAttribArray(2)}return true}
}
const gradients=['#d4ad84','#efbac7','#74c8c3','#7963a7','#bf795e','#edca89','#c4e1f4','#789d81','#89a9bb','#72509c','#e3cbae','#7969ac','#e7a784'];

// Driver livery: enamel, highlight, edge, energy core.
const flightKits=[
 ['#d51938','#ff6820','#ffbf38','#fff1a6'],
 ['#7540d8','#bd94ff','#fff2da','#84faff'],
 ['#142544','#0086aa','#2afff6','#d4ffff'],
 ['#ffb021','#fff2a3','#49253b','#ff8023'],
 ['#246ddf','#66dbff','#e4ffff','#a5fffb'],
 ['#ff4693','#ffb8d3','#812a92','#fff6bd'],
 ['#aa4528','#ea8746','#ffd67c','#9affec'],
 ['#191936','#605acf','#a4affe','#62fff3']
];
function wingSweep(a){
 if(calm())return 0;
 const t=lim((19-a.vy)/5.4,0,1);
 return 1.04*(1-t)**3-.055*sin(t*Math.PI)+.025*sin(W.time*4+a.slot)*t
}
// k.turn is already damped by steerKart. Use it directly so replays and
// remote racers get the same response without a second animation clock.
function flightPose(a,side,quiet){
 const turn=lim(a.turn||0,-1,1),load=Math.abs(turn),inside=turn*side;
 const pose={bank:-turn*.065,sweep:0,lift:0,bend:0,twist:0};
 if(quiet||!load)return pose;
 const open=lim((19-a.vy)/5.4,0,1),gain=open*open*(3-2*open);
 const t=W.time+(a.slot||0)*.13,s=inside*gain,m=load*gain;
 const tuck=Math.max(0,s),spread=Math.max(0,-s);
 switch(a.d){
   case 0: // Phoenix primaries fan apart as the outer wing climbs.
     pose.lift=-.12*s;pose.twist=.08*s;pose.sweep=.21*tuck-.07*spread;
     pose.bend=.019*m*sin(10*t)-.015*s;break;
   case 1: // Long, smooth rising arc concentrated at the crescent tips.
     pose.bend=-.056*s;pose.lift=.04*m;pose.sweep=.115*s;break;
   case 2: // The inside blade snaps aft early in the turn.
     pose.sweep=.39*(1-(1-tuck)**3)-.05*spread;
     pose.lift=-.095*s;pose.twist=-.052*s;break;
   case 3: // Shallow rapid beats, stronger on the outside.
     pose.lift=-.114*s+(.063*m-.026*s)*sin(31*t);
     pose.twist=.034*m*cos(31*t);pose.sweep=.11*tuck;break;
   case 4: // Ice fan pitches like a set of stiff vanes.
     pose.lift=-.16*s;pose.twist=-.09*s;pose.bend=-.012*s;
     pose.sweep=.18*s;break;
   case 5: // Butterfly upstroke and a delayed curl at the ribbon edge.
     pose.lift=-.11*s+.115*m*sin(8*t);pose.bend=-.017*s;
     pose.twist=.054*m*cos(8*t);pose.sweep=.16*tuck+.055*m*sin(8*t-.7);break;
   case 6: // Both decks bank together, preserving the gap and struts.
     pose.bank-=turn*.16*gain;break;
   case 7: // Manta wave rolls from the root to the tips.
     pose.lift=-.122*s+.065*m*sin(6*t);
     pose.bend=-.019*s+.025*m*sin(6*t-1.8);
     pose.sweep=.14*s+.04*m*cos(6*t);break;
 }
 return pose
}
// Same surface equation as wingFlex in the vertex shader.
function flexTip([x,y,z],pose){
 const reach=Math.max(0,x-1.08);
 return [x,y+reach*(pose.lift+pose.bend*reach+pose.twist*(z+.7)),z]
}
// Timing, gaze, ear energy and celebration beats for each racer.
const cast=[
 {pace:1.1,look:.48,ears:.9,beat:2,fur:'#f69a40',trim:'#f94356',iris:'#8fbd27'},
 {pace:.84,look:.36,ears:.64,beat:1,fur:'#eeeafa',trim:'#ad80ff',iris:'#21b9fa'},
 {pace:.72,look:.29,ears:.5,beat:1,fur:'#484058',trim:'#29dcea',iris:'#ffcf57'},
 {pace:1.21,look:.42,ears:1.06,beat:3,fur:'#f6cd95',trim:'#ffc448',iris:'#31a476'},
 {pace:.88,look:.39,ears:.78,beat:2,fur:'#9aaabd',trim:'#68adff',iris:'#3388bb'},
 {pace:1.3,look:.46,ears:1.15,beat:4,fur:'#dfc19a',trim:'#ff87ba',iris:'#9554ba'},
 {pace:1.03,look:.55,ears:.74,beat:2,fur:'#efab55',trim:'#e89561',iris:'#357a67'},
 {pace:.95,look:.52,ears:1,beat:3,fur:'#343449',trim:'#9896d7',iris:'#68d7df'}
];
// Overtake gestures in driver order.
const cheers=[
 {motion:(f,w)=>[.96*w,.13*f,.06*w,.06*f]},
 {motion:(f,w)=>[.21*w,-.82*f,-.08*f,.10*f]},
 {motion:(f,w)=>[.12*f,.16*f,.17*w,-.06*w]},
 {motion:(f,w,t)=>[.66*f,.37*f*sin(t*TAU*2),.11*w,.08*w]},
 {motion:(f,w)=>[.48*w,.66*f,.04*w,.14*f]},
 {motion:(f,w)=>[.57*w,-.18*f,.18*w,.13*w]},
 {motion:(f,w)=>[.94*f,-.32*f,-.10*f,.10*f]},
 {motion:(f,w,t)=>[.82*f,.49*f*sin(t*TAU),.08*w,.14*w]}
];
function passPose(d,age){
 const t=lim(age/1.04,0,1),f=Math.min(1,t*9,(1-t)*5),w=f*(.58-.42*cos(t*TAU*cast[d].beat));
 return cheers[d].motion(f,w,t)
}
function expression(a,world,stillFrame=false){
 const d=a.d,p=cast[d],t=world.time,s=(t+11)*p.pace+d*1.71+(a.slot||0)*.39;
 let passAge=-1,impact=0,pride=0,excitement=0,landing=0;
 for(const e of world.fx||[]){
   const age=t-e[1];if(age<0||age>1.05)continue;
   const weight=Math.min(1,age*17)*(1-age/1.05)**2;
   if(e[4]===a.slot){
     if(e[2]==='pass')passAge=age;
     if(e[2]==='hit'||e[2]==='bump'||e[2]==='guardian')impact=Math.max(impact,weight);
     if(e[2]==='block'||e[2]==='pickup')pride=Math.max(pride,weight);
     if(e[2]==='drift'||e[2]==='launch'||e[2]==='use')excitement=Math.max(excitement,weight);
     if(e[2]==='land')landing=Math.max(landing,weight)
   }else if(e[5]===a.slot&&e[2]==='hit'){pride=Math.max(pride,weight);passAge=age}
 }
 const finished=a.end!=null,cheer=finished?lim((t-a.end)*4,0,1):0;
 const grid=lim((-t-3)/1.3,0,1),turn=lim(a.turn||0,-1,1),ready=t<0&&t>=-3;
 const jump=a.air?lim((a.airY||0)*.18,0,1):0;
 const hurt=Math.max(world.volley?.slot===a.slot&&!world.volley.result&&!stillFrame?.45:0,impact,a.stun?.72:0,a.fall?.95:0,a.spinUntil?.6:0);
 const passing=passAge>=0&&hurt<.2;
 const joy=Math.max(passing?.92:0,cheer,pride,excitement,jump*.76,a.boost?.56:0);
 const focus=lim(Math.abs(turn)*.42+(a.charge?.58:0)+(ready?.63:0),0,1);
 const warning=world.bowl&&!stillFrame&&a.end==null?stadiumThreat(a,world):null;
 const duck=warning?lim(1-warning.eta*3.3,0,1):0;
 const brace=world.bowl&&a.air===3&&a.vy<0&&!stillFrame?lim(-a.vy/18,0,1):0;
 const blink=stillFrame?0:lim(1-Math.abs((s%3.66)-1.7)*9,0,1);
 const mouth=lim(Math.max(joy*.7,hurt*.83,grid*.18),0,1);
 const nod=stillFrame?0:sin(s*3)*.028+joy*.08*sin(s*9)+.18*hurt-.17*landing+.16*jump-.075*focus;
 let rival=0,near=10;
 if(!stillFrame&&!hurt&&!finished&&t>0&&world.k&&Math.abs(turn)<.6){
   for(const other of world.k){
     if(world.bowl&&Math.abs(other.battleY-a.battleY)>3||other.slot===a.slot||other.fall||other.end!=null)continue;
     const dx=other.x-a.x,dz=other.z-a.z,side=dx*cos(a.h)-dz*sin(a.h),ahead=dx*sin(a.h)+dz*cos(a.h);
     const gap=Math.hypot(side,ahead*1.5);
     if(gap<near&&Math.abs(side)>1.2&&Math.abs((other.railT??0)-(a.railT??0))<.1){
       rival=Math.sign(side)*(.43*(1-gap/10))*(.5+.5*sin(s*3));near=gap
     }
   }
 }
 const glance=stillFrame?0:rival+turn*p.look*.78+grid*p.look*sin(s*2.8)+pride*.25+cheer*.53*sin(s*3.5);
 const ear=stillFrame?0:p.ears*(.04*sin(s*5)+.09*joy-.23*hurt-.12*focus-.23*duck);
 const [arm,look,bob,flick]=passing&&!stillFrame?passPose(d,passAge):cheer&&!stillFrame?passPose(d,(t-a.end)%1.8):[0,0,0,0];
 return {blink:Math.max(blink,hurt*.91),mouth,nod:nod+bob-.19*brace-.12*duck,glance:glance+look-(warning?.side||0)*duck*.22,ear:ear+flick-.17*brace,focus,joy,hurt,passing,
   lift:stillFrame?0:Math.max(arm,cheer*(.81+.18*sin((t-a.end)*p.beat*3)))};
}

// Fetch only the selected family of four, shared by the menu and course.
const giants=new Map(),giantLoads=new Map(),giantRetries=new Map();
function loadGiant(id){
 if(id<0||id>=12)return;
 const family=id>>2;
 if(!giantLoads.has(family)){
   if(performance.now()<(giantRetries.get(family)?.until||0))return;
   const job=fetch('assets/gp-giants/atlas-'+family+'.txt').then(r=>{
     if(!r.ok)throw Error('Guardian art unavailable');
     return r.text()
   }).then(async payload=>{
     const img=new Image();img.src='data:image/webp;base64,'+payload.trim();await img.decode();
     for(let j=0;j<4;j++){
       const tile=document.createElement('canvas'),g=tile.getContext('2d'),n=family*4+j;
       const split=family===2?597:627,x=(j%2)*627,y=j<2?0:split;
       tile.width=625;tile.height=(j<2?split:1254-split)-2;
       g.drawImage(img,x+1,y+1,tile.width,tile.height,0,0,tile.width,tile.height);
       giants.set(n,tile)
     }
     giantRetries.delete(family);
     const crest=$('loopCrest');
     if(crest&&giants.has(+crest.dataset.giant))paintCrest(crest,+crest.dataset.giant)
   }).catch(()=>{
     // A missing atlas must not trigger another download on every frame.
     const delay=Math.min(30000,(giantRetries.get(family)?.delay||500)*2);
     giantRetries.set(family,{delay,until:performance.now()+delay});
     giantLoads.delete(family)
   });
   giantLoads.set(family,job)
 }
 return giantLoads.get(family)
}
function giantTile(id){return giants.get(id)||race3D.sceneryTile('guardian-'+id,0,0).tile}
// Chassis signatures. Outlines are shared by the 3D wake, floor stamps and podium.
const vehicleThemes=[
 ['#ff4628','#ffe569'],['#935aff','#72e9ff'],['#00deff','#eaff56'],['#ffab12','#fff185'],
 ['#4bbaff','#c3ffff'],['#ff3991','#ffc5ff'],['#ff6523','#ffdda1'],['#713bff','#ea66ff']
].map(([base,edge],id)=>{
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
 const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i*TAU/n,i));
 const outline=[
   ()=>loop(10,(t,i)=>[sin(t)*(i%2?.44:1),cos(t)*(i%2?.44:1)]),
   ()=>loop(20,(t,i)=>{const u=Math.PI*(i<10?i:19-i)/9;return [sin(u)*(i<10?-1:-.36)+.24,cos(u)]}),
   ()=>[[.36,1],[-.68,-.11],[-.09,-.08],[-.41,-1],[.69,.2],[.09,.15]],
   ()=>loop(6,t=>[sin(t),cos(t)]),
   ()=>[[0,1.25],[.55,.17],[.26,-.69],[0,-1.2],[-.26,-.69],[-.55,.17]],
   ()=>loop(18,t=>[sin(t)**3,(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/17]),
   ()=>[[-.82,.6],[0,.12],[.82,.6],[.82,.09],[0,-.64],[-.82,.09]],
   ()=>loop(18,t=>[cos(t),.56*sin(t)])
 ][id]();
 return {base,edge,ink:rgb(base),hot:rgb(edge),outline}
});
function paintCrest(crest,id){
 const sprite=giantTile(id),g=crest.getContext('2d'),s=210/Math.max(sprite.width,sprite.height);
 g.clearRect(0,0,220,220);
 g.drawImage(sprite,110-sprite.width*s/2,110-sprite.height*s/2,sprite.width*s,sprite.height*s)
}
const supporterCards=[];
let fanArtVersion=0;
function supporterCard(d){
 const previous=supporterCards[d],art=driverArt[d>>1];
 if(previous&&previous.art===art)return previous;
 const c=document.createElement('canvas');c.width=c.height=256;c.art=art;
 const g=c.getContext('2d'),color=cast[d].trim,ink='#121433';
 g.fillStyle='#ffde83';g.fillRect(0,0,256,256);
 g.fillStyle=ink;g.fillRect(5,5,246,246);
 const bg=g.createLinearGradient(0,0,205,201);
 bg.addColorStop(0,'#fff7be');bg.addColorStop(.31,color);bg.addColorStop(1,ink);
 g.fillStyle=bg;g.fillRect(10,10,236,236);
 g.save();g.beginPath();g.rect(10,10,236,236);g.clip();
 for(let i=0;i<14;i++){
  const at=i*TAU/14;
  g.beginPath();g.moveTo(128,111);g.lineTo(128+205*cos(at),111+205*sin(at));g.lineTo(128+205*cos(at+.22),111+205*sin(at+.22));g.fillStyle='#ffffff3d';g.fill()
 }
 for(const [x,y,r] of [[33,38,20],[225,158,16],[217,37,19],[35,161,13]]){
  g.beginPath();
  for(let j=0;j<10;j++){const a=j*TAU/10-1.57,v=r*(j%2?.47:1);g.lineTo(x+v*cos(a),y+v*sin(a))}
  g.closePath();g.lineWidth=4;g.strokeStyle=ink;g.stroke();g.fillStyle='#fff08c';g.fill()
 }
 if(!paintedDriver(g,d,128,106,99))drawFace(g,d,{glance:0,nod:0,ear:.2,blink:0,focus:0,joy:1,mouth:.69,hurt:0},128,107,98);
 g.fillStyle=ink;g.beginPath();g.moveTo(5,204);g.lineTo(251,190);g.lineTo(251,252);g.lineTo(5,252);g.fill();
 g.translate(128,222);g.rotate(-.042);g.textAlign='center';g.textBaseline='middle';
 g.font='italic 1000 46px "Arial Black",Arial,sans-serif';
 g.fillStyle=color;g.fillText(names[d].toUpperCase(),2,3,218);
 g.fillStyle='#fff9e0';g.fillText(names[d].toUpperCase(),0,0,218);g.restore();
 return supporterCards[d]=c
}
// Each tile accumulates extra hue time. Never multiply absolute music time:
 // that would jump to a different color on entry or exit.
function tileClocks(n){
 const step=2*arenaDeck.half/n,phase=new Float64Array(n*n),release=new Float64Array(n*n);
 const on=new Uint8Array(n*n),pixels=new Uint8Array(n*n*4);
 let last=-1,revision=0,clean=true;
 function update(world,gear,quiet){
   const time=world.time;
    if(time<0||quiet||last<0||time<last-.25){
      if(!clean){phase.fill(0);release.fill(0);pixels.fill(0);revision++;clean=true}
      last=time;
      if(time<0||quiet)return
    }
   const dt=Math.max(0,time-last);last=Math.max(time,last);
   on.fill(0);
   for(const a of world.k){
     if(a.down||a.fall||a.air||a.hop||a.end!=null||!Number.isFinite(a.battleY)||Math.abs(a.battleY-2.4)>.45||
        Math.max(Math.abs(a.x),Math.abs(a.z))>arenaDeck.half+2)continue;
     const [track,back,front]=gear[a.c],angle=a.h+wallYaw(a),c=Math.cos(angle),s=Math.sin(angle);
     for(let i=0;i<4;i++){
       const x=i%2?track:-track,z=i<2?back:front;
       const u=a.x+x*c+z*s,v=a.z+z*c-x*s;
       if(arenaDeck.danceY(u,v)<2.4)continue;
       const col=Math.floor(u/step)+n/2,row=Math.floor(v/step)+n/2;
       if(col>=0&&col<n&&row>=0&&row<n)on[row*n+col]=1
     }
   }
   // Integrate the exponential release exactly, including on slower phones.
   const decay=Math.exp(-dt/.18);
   for(let i=0;i<on.length;i++){
     if(!on[i]&&!release[i])continue;
     const extra=on[i]?2*dt:release[i]*.18*(1-decay);
     release[i]=on[i]?2:release[i]*decay;
     if(release[i]<.001)release[i]=0;
     phase[i]=(phase[i]+extra)%15;
     const code=Math.floor(phase[i]*65536/15);
     clean=false;
     if(pixels[i*4]!==(code>>8)||pixels[i*4+1]!==(code&255)){
       pixels[i*4]=code>>8;pixels[i*4+1]=code&255;revision++
     }
   }
 }
 return {update,phase,pixels,get revision(){return revision}}
}
const floorClocks=tileClocks(24),canvasClocks=tileClocks(12);
const race3D=(()=>{let skyPass=null;
let texture,uploaded=false,liveryMap,liveryReady=false;let canvas=document.createElement('canvas'),gl,program,u={},buffers=[],road,models=new Map(),lastPath,heading,camPitch=0,time=0,scale=1,avg=16,dead=false,mesh=[],frameCount=0;
canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';canvas.id='gp-depth';cv.before(canvas);cv.style.position='relative';
let lost=false,compact=gpLite;
canvas.onwebglcontextlost=e=>{e.preventDefault();lost=dead=true;canvas.hidden=true};
canvas.onwebglcontextrestored=()=>{skyPass=null;titanMap=titanSource=null;gl=null;dead=lost=false;lastPath=null;buffers=[];models.clear();sceneValidated=false;render.problem=''};
const paints=['#de2945','#8653ed','#19cade','#ffac27','#4489ed','#f45b98','#c75e2e','#555179'],fur=['#f99b43','#eeeafa','#453d54','#f6cd95','#9aaabd','#dfc19a','#efab55','#343449'],gold='#ffe193',dark='#252339',silver='#bee1f3',white='#fff4df',aqua='#52fff4';
// One 2048² mipmapped texture shared by the field. Separate each row into vehicle, driver and tail regions.
let painted=false,legacyPreview=false;
let filterExt=null,filterLimit=1;
function filterSurface(){
 if(filterExt)gl.texParameterf(gl.TEXTURE_2D,filterExt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(filterLimit,[1,2,4,8][detail]||1))
}
// Treat brief spikes and steady overload differently. Wait for headroom
// before increasing resolution, since reallocating a canvas can stall a frame.
let underLoad=0,spareTime=0,resizeWait=0;
function tuneResolution(dt){
 frameCount++;
 if(photo||frameCount<3)return;
 avg+=(dt*1000-avg)*(1-Math.exp(-dt*4));
 if(frameCount===24&&avg>24&&!resizeWait){scale=Math.min(scale,avg>36?.64:.81);adaptiveLow=true;resizeWait=.8;underLoad=0}
 resizeWait=Math.max(0,resizeWait-dt);
 underLoad=avg>18.4?underLoad+dt:Math.max(0,underLoad-dt*2);
 spareTime=avg<17.1?spareTime+dt:0;
 if(avg>21&&underLoad>.32)adaptiveLow=true;
 else if(spareTime>1.6)adaptiveLow=false;
 if(resizeWait)return;
 const minimum=detail===0?.50:detail===1?.57:.64;
 if(underLoad>(avg>32?.22:.45)&&scale>minimum+.001){
    scale=Math.max(minimum,Math.round(100*scale-(avg>32?18:avg>23?10:5))/100);
    resizeWait=.72;underLoad=0
 }else if(spareTime>2.35&&scale<1){
    scale=Math.min(1,(Math.round(100*scale)+9)/100);
    resizeWait=1.3;spareTime=0
 }
}
function sheetForRacers(size){
 const sources=window.gpMotorSheets;
 if(!sources||!ready)return;
 for(let i=0;i<4;i++)if(!sources[i]||!driverArt[i])return;
 const sheet=document.createElement('canvas');sheet.width=sheet.height=size;
 const g=sheet.getContext('2d',{willReadFrequently:size===1024});g.scale(size/2048,size/2048);

 for(let d=0;d<8;d++){
   g.drawImage(sources[d>>1],0,d%2*512,1536,512,0,d*256,768,256);
   g.drawImage(driverArt[d>>1],0,d%2*627,1254,432,768,d*256,878,256);
   g.drawImage(driverArt[d>>1],576,d%2*627+325,249,260,1666,d*256+8,353.58,241.8)
 }
 return sheet
}
function bindPaint(){
 if(painted||!gl)return;
 const sheet=sheetForRacers(gpSmall?1024:2048);if(!sheet)return;
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,liveryMap);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet);
 filterSurface();gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.activeTexture(gl.TEXTURE0);painted=true;liveryReady=true;
 sheet.width=sheet.height=1
}
function init(){
 try{initDevice()}catch(error){
  if(!gl||gl.isContextLost()||compact){gl=null;throw error}
  console.warn('Retrying with simpler 3D lighting',error);
  if(program)gl.deleteProgram(program);
  compact=true;
  try{initDevice()}catch(err){gl=null;throw err}
 }
}
function initDevice(){
 if(typeof GuardianWorkshop!=="undefined")GuardianWorkshop.reset();
 stadiumArtUploaded=stadiumMaterialsUploaded=false;stadiumBeamBuffer=null;comicBuffer=null;materialVenue=0;
 painted=false;
 gl=canvas.getContext('webgl',{antialias:!gpLite&&(!gpAppleTouch||detail>=2),alpha:true,powerPreference:'high-performance'});if(!gl)gl=canvas.getContext('webgl',{antialias:false,alpha:true});if(!gl)throw Error('WebGL unavailable');
 filterExt=gl.getExtension('EXT_texture_filter_anisotropic');
 filterLimit=filterExt?gl.getParameter(filterExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT):1;
 program=gl.createProgram();
 for(let [type,src] of [[gl.VERTEX_SHADER,`
 attribute vec3 pos,norm,col;uniform vec3 eye,origin;uniform vec4 rot,cam;uniform vec2 lens;uniform float roll;uniform vec2 horizon;
 varying mediump vec3 facade;varying mediump vec3 shade;varying mediump float depth;varying mediump vec3 tex;
 uniform vec2 localYaw,titan;uniform vec4 upperJoint,lowerJoint,stride,giantShadow,castArms,castFeet,castGlow,castInk;uniform vec2 sweep;uniform vec3 elementTint;
 uniform vec4 casters[4];
 uniform mediump vec3 spill;
 uniform vec4 cabin;
 vec3 turn(vec3 v){v.xz=vec2(v.x*localYaw.x+v.z*localYaw.y,v.z*localYaw.x-v.x*localYaw.y);v.xy=vec2(cos(roll)*v.x-sin(roll)*v.y,cos(roll)*v.y+sin(roll)*v.x);vec2 yz=vec2(rot.z*v.y+rot.w*v.z,-rot.w*v.y+rot.z*v.z);return vec3(v.x*rot.x+yz.y*rot.y,yz.x,-v.x*rot.y+yz.y*rot.x);}
 uniform vec3 wingFlex;
 uniform vec4 motion,axles,driver,ride,contactFrame;
 uniform vec4 supporter;uniform float bridgeRise;
uniform mediump vec3 keyLight,gradeColor;
uniform vec3 rigging,controls;
uniform vec2 bodyTilt;
uniform vec4 acting,mood;
uniform vec4 neon;uniform vec4 stadiumPulse;uniform mediump float arenaMode;
uniform float floorMirror;
uniform vec4 kartAura;
uniform float tireLoss;
uniform float staticArena;
uniform mediump vec4 coachTint;
uniform vec4 workshop;
 uniform vec4 popLight[4],popTint[4];
 varying mediump vec3 popGlow;
varying mediump vec3 mirrorRay;
uniform mediump vec3 climate;
varying mediump vec3 roadLocal;
uniform mediump vec2 residue;
void main(){
 vec3 point=pos,normal=norm;
 if(bridgeRise<1.)point.y=.075+(point.y-.075)*bridgeRise;
 // Fast path for fixed arena surfaces. Use the same projection and material tags.
 if(staticArena>.5){
   vec3 p=pos-eye;
   float f=p.z*cam.x+p.x*cam.y;
   float z=f*cam.w+p.y*cam.z;
   depth=z;
   vec2 v=vec2(p.x*cam.x-p.z*cam.y,p.y*cam.w-cam.z*f);
   gl_Position=vec4(dot(v,horizon)*lens.x,(v.y*horizon.x-v.x*horizon.y)*lens.y+.19*z,1.00010*z-.55,z);
   tex=col;facade=vec3(0.);mirrorRay=vec3(0.);popGlow=vec3(0.);
   vec3 d=pos-driver.xyz;
   roadLocal=vec3(d.x*cos(driver.w)-d.z*sin(driver.w),d.y,d.x*sin(driver.w)+d.z*cos(driver.w));
   float diff=max(dot(norm,normalize(keyLight)),0.);
   shade=col.b<0.?vec3(.76,.79,.86)+vec3(.28,.25,.20)*diff:col*(vec3(.64,.66,.81)+vec3(.52,.46,.33)*diff);if(arenaMode>1.5&&col.b< -6.5)shade*=.84+.2*diff;
   float pool=.5+.5*sin(pos.x*.051+pos.z*.036+sin(pos.z*.084));
   shade*=mix(vec3(.82,.87,.98),vec3(1.12,1.055,.98),pool)*gradeColor;
   vec2 rim=max(abs(abs(pos.xz)-108.)-vec2(51.,55.5),vec2(0.));
   if(arenaMode<1.5&&pos.y<27.9)shade*=1.-(1.-smoothstep(0.,5.,length(rim)))*(pos.y<13.8?.22:.14);
   if(z<145.)for(int i=0;i<4;i++){
     vec3 delta=popLight[i].xyz-pos;
     float a=max(0.,1.-dot(delta,delta)*popLight[i].w);
     popGlow+=popTint[i].rgb*a*a*.76;
   }
   return;
 }
 // Road-only vertices carry a vertical travel envelope in their normal.
 if(arenaMode<.5&&norm.y>=30.&&norm.y<34.&&col.b>=-6.&&length(origin)<.001){
   point.y+=(norm.y-30.)*stadiumPulse.x;
   normal.y=1.;
 }
 if(supporter.w>.5&&norm.z>55.){
   float groupId=floor((norm.z+32.)/64.);
   normal.z-=64.*groupId;
   if(groupId<1.5){
     point.y+=supporter.x*.52*smoothstep(.63,2.1,pos.y);
     point.x+=supporter.y*.4*smoothstep(.6,3.45,pos.y);
   }else if(groupId<2.5){
     float reach=smoothstep(3.4,4.84,pos.y);
     point.y+=supporter.x*mix(.52,1.,reach);
     point.x+=supporter.y*mix(.4,1.,reach);
   }else{
     float flex=smoothstep(.6,2.48,pos.y);
     point.y+=flex*(supporter.x*.63+sign(pos.x)*supporter.z*.42);
     point.x+=supporter.z*flex;
   }
 }
 if(any(notEqual(wingFlex,vec3(0.0)))&&abs(pos.x)>1.08){
   float reach=abs(pos.x)-1.08;
   float slope=wingFlex.x+wingFlex.y*reach+wingFlex.z*(pos.z+.7);
   point.y+=reach*slope;
   normal.x-=sign(pos.x)*(slope+wingFlex.y*reach)*norm.y;
   normal.z-=wingFlex.z*reach*norm.y;
   normal=normalize(normal);
 }
 if(col.b< -7.5&&col.b> -8.8){
   if(stride.y>0.){
     float side=sign(pos.x),leg=smoothstep(.62,.97,col.y)*(1.-norm.x);
     float wave=sin(stride.x)*side,weight=stride.y*stride.w;
     float flight=stride.z;
     float reach=smoothstep(.23,.47,abs(col.x-.5))*(1.-norm.x);
     float hip=sin(stride.x+.38)*.018*weight*(1.-flight);
     point.z+=leg*wave*weight*mix(.129,.042,flight)+hip*side*leg;
     point.y+=leg*max(0.,-side*cos(stride.x))*.077*weight*(1.-flight);
     point.y+=reach*flight*.059*weight*sin(titan.x*3.8+abs(pos.x)*.017);
     float head=(1.-smoothstep(.16,.34,col.y))*(1.-norm.x);
     point.x+=weight*(.012*sin(stride.x)*leg+.009*sin(titan.x*1.7)*head);
     point.y+=weight*.006*sin(titan.x*2.6)*head;
     point.z+=weight*.026*reach*sin(stride.x+col.y*5.);
   }
   float r=lowerJoint.w*norm.y;
   vec2 d=point.yz-lowerJoint.yz;
   point.yz=lowerJoint.yz+vec2(d.x*cos(r)+d.y*sin(r),d.y*cos(r)-d.x*sin(r));
   r=sweep.y*norm.y;
   d=point.xy-lowerJoint.xy;
   point.xy=lowerJoint.xy+vec2(d.x*cos(r)-d.y*sin(r),d.y*cos(r)+d.x*sin(r));
   r=upperJoint.w*norm.x;
   d=point.yz-upperJoint.yz;
   point.yz=upperJoint.yz+vec2(d.x*cos(r)+d.y*sin(r),d.y*cos(r)-d.x*sin(r));
   r=sweep.x*norm.x;
   d=point.xy-upperJoint.xy;
   point.xy=upperJoint.xy+vec2(d.x*cos(r)-d.y*sin(r),d.y*cos(r)+d.x*sin(r));
   normal=vec3(0.,0.,norm.z);
 }
 if(col.b< -8.8&&col.b> -19.5){
   float a=titan.x,phase=norm.z*2.31;
   if(col.b< -10.5){
     float q=.06*sin(a*1.9+phase);
     point.xy+=q*vec2(-pos.y,pos.x);
   }else if(col.b< -9.5){
     float f=fract(phase+a*.28);
     float drift=abs(col.b+10.008)<.029||abs(col.b+9.668)<.029?-1.:1.;
     point.y+=drift*135.*(f-.5);
     point.x+=17.*sin(a*2.+phase)+11.*sin(f*6.+phase);
     point.z+=15.*cos(phase+a*1.3);
   }else{
     point.xy*=1.+.054*sin(a*2.+phase);if(col.b< -9.15)point.x+=27.*sin(.44*a+phase);
   }
   normal=vec3(0.,0.,-1.);
 }
 if(norm.z< -4.&&norm.z> -6.&&motion.x>0.)normal.z+=4.;
 float fitting=0.;
 if(motion.x>0.){
   fitting=floor((normal.z+40.)*.01);
   normal.z-=fitting*100.;
   if(normal.y>7.){
     normal.y-=10.;
     vec2 contact=point.z>0.?ride.zw:ride.xy;
     float z=point.z>0.?axles.y:axles.x;
     vec2 q=point.yz-vec2(axles.z,z);
     float c=cos(motion.y),s=sin(motion.y);
     point.yz=vec2(c*q.x-s*q.y,s*q.x+c*q.y)+vec2(axles.z,z);
     point.y*=1.-.37*tireLoss;
     float squash=clamp(-motion.w*.56+.041*abs(motion.z)*min(1.,motion.x),0.,.075)*(1.-tireLoss);
     point.y*=1.-squash;point.x+=sign(normal.x)*(.014*tireLoss+.2*squash)*max(0.,1.-point.y/max(.01,axles.z));
     normal.yz=vec2(c*normal.y-s*normal.z,s*normal.y+c*normal.z);
     point.y+=pos.x<0.?contact.x:contact.y;
     if(z>0.){
       float a=.38*motion.z;
       mat2 steer=mat2(cos(a),-sin(a),sin(a),cos(a));
       vec2 hub=vec2(sign(pos.x)*rigging.x,z);
       point.xz=hub+steer*(point.xz-hub);
       normal.xz=steer*normal.xz;
     }
   }else if(point.y>.04){
     float y=point.y-axles.w;
     point.y+=motion.w;
     if(fitting>0.){
       float wave=climate.z,drive=min(1.,motion.x*1.55),extent=abs(point.x);
       if(fitting==1.)point.y+=.13*max(drive,rigging.z);
       if(fitting==2.)point.y+=drive*(.056+.12*(point.z-1.04));
       if(fitting==3.)point.y+=point.x*motion.z*.14;
       if(fitting==4.)point.y+=.078*sin(wave*3.+sign(point.x))+motion.z*point.x*.14;
       if(fitting==5.)point.y+=max(0.,extent-.49)*(.18+.24*sin(wave*15.));
       if(fitting==6.){
         float reach=max(0.,-.82-point.z);
         point.xy+=reach*vec2(.105*sin(wave*6.+reach*4.)-.15*motion.z,.14*sin(wave*8.-reach*4.)+.18*drive);
       }
       if(fitting==7.)point.y+=max(0.,extent-.25)*(.58*drive+.15*motion.z*sign(point.x));
       if(fitting==8.||fitting==9.){
         vec2 ends=pos.z>0.?ride.zw:ride.xy;
         float flex=(pos.x<0.?ends.x:ends.y)-motion.w-dot(ride,vec4(.25))-bodyTilt.x*point.x+bodyTilt.y*point.z;
         point.y+=flex*(fitting==8.?1.:1.-smoothstep(axles.z,axles.z+.73,pos.y));
       }
     }
     if(workshop.w>=1.&&pos.z< -1.2&&pos.y<1.4)point.z+=.045*smoothstep(.32,.74,pos.x)*workshop.w;
     if(normal.z>15.){
       normal.z-=20.;
       float tip=clamp((-point.z-.36)*.74,0.,1.);
       point.y+=tip*(.26*mood.z-.15*mood.w);
       point.x+=tip*(.20*sin(climate.z*5.+tip*3.)+.30*motion.z);
       point.y+=tip*(.13*cos(climate.z*6.+tip*4.)+.28*motion.x);
     }
     // Rotate the controls about the steering column. Move the sleeves
     // progressively, keeping the shoulders fixed and each paw on its grip.
     bool control=normal.x< -15.;
     if(control){
       bool bar=rigging.x==0.,wheel=normal.x< -35.,paw=normal.x< -25.;
       normal.x+=wheel?40.:(paw?30.:20.);
       float turn=clamp(motion.z,-1.,1.)*(bar?.32:.48);
       float c=cos(turn),s=sin(turn);
       vec3 axis=bar?vec3(0.,1.,0.):vec3(0.,.28,-.96);
       vec3 hub=vec3(0.,controls.x,controls.y);
       vec3 grip=vec3(sign(pos.x)*controls.z,0.,0.);
       vec3 arm=wheel?pos-hub:grip;
       vec3 moved=arm*c+cross(axis,arm)*s+axis*dot(axis,arm)*(1.-c);
       float reach=paw?1.:clamp((pos.z-.047)/(controls.y-.047),0.,1.);
       point+=(moved-arm)*reach;
       if(wheel)normal=normal*c+cross(axis,normal)*s+axis*dot(normal,axis)*(1.-c);
       else if(pos.x>0.)point.yz+=reach*rigging.y*vec2(.91+.15*sin(climate.z*13.),-.23);
     }
     if(normal.y< -7.){
       normal.y+=10.;
       if(normal.x>25.){
         normal.x-=30.;
         point.y+=(abs(pos.x)-.22)*(.52*mood.y-.44*mood.w)+.046*mood.z-.035*mood.y;
       }else if(normal.x>15.){
         normal.x-=20.;
         point.y+=((col.b< -2.04?1.994:2.045)-y)*min(.94,acting.w*.92+mood.y*.24);
       }
       if(normal.z< -15.){
         normal.z+=20.;
         point.y+=(y-1.79)*(mood.x*1.16-.68);
         point.x*=1.+mood.z*.32;
       }
       float tip=smoothstep(2.32,2.67,y);
       point.x-=sign(pos.x)*acting.z*tip;
       point.y+=acting.z*tip*.52;
       point.z+=tip*(acting.z-.09*motion.x);
       point.z-=tip*motion.x*(.09+.036*sin(climate.z*11.+sign(pos.x)));
       point.x+=tip*.048*mood.z*sign(pos.x);
       float yaw=acting.x,pitch=acting.y;
       mat2 swivel=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw));
       mat2 tilt=mat2(cos(pitch),-sin(pitch),sin(pitch),cos(pitch));
       vec3 pivot=vec3(0.,1.87+axles.w+motion.w,.04);
       vec3 p=point-pivot;
       p.yz=tilt*p.yz;p.xz=swivel*p.xz;
       normal.yz=tilt*normal.yz;normal.xz=swivel*normal.xz;
       point=pivot+p+vec3(-motion.z*.053,.064*mood.z-.083*mood.w,-.065*mood.w);
     }
     if(y>1.1&&y<1.7&&point.z<-.29&&(col.b== -2.||col.b== -2.125||(norm.z< -4.&&norm.z> -6.))){
       point.y+=motion.x*(-point.z)*(.20+.11*sin(10.*point.z+climate.z*12.));
       point.x+=.14*motion.z*point.z;
       point.y+=motion.x*.061*sin(pos.x*6.+climate.z*16.)*smoothstep(.3,.91,-pos.z);
     }
     // Move the sprung body around the axles while tires stay on the road.
     point.y+=bodyTilt.x*point.x-bodyTilt.y*point.z;
     point.xz+=vec2(-bodyTilt.x,bodyTilt.y)*(pos.y-axles.z);
     point.y+=dot(ride,vec4(.25));
   }
   mat2 leanFrame=mat2(contactFrame.z,contactFrame.w,-contactFrame.w,contactFrame.z);
   mat2 slopeFrame=mat2(contactFrame.x,-contactFrame.y,contactFrame.y,contactFrame.x);
   point.xy=leanFrame*point.xy;
   point.yz=slopeFrame*point.yz;
   normal.xy=leanFrame*normal.xy;
   normal.yz=slopeFrame*normal.yz;
 }
 if(norm.y>38.&&norm.y<42.&&col.b>=0.&&motion.x==0.){
   if(stride.y<0.)point.xz+=stride.zw*stride.x*6.;
   normal.y-=40.;
 }
 vec3 rel=origin+turn(point)-driver.xyz;
 roadLocal=vec3(rel.x*cos(driver.w)-rel.z*sin(driver.w),rel.y,rel.x*sin(driver.w)+rel.z*cos(driver.w));
 if(col.b== -3.25)point.y+=(1.1*(1.-smoothstep(24.,100.,distance(pos.xz,stadiumPulse.yz)))*stadiumPulse.x*(.65+.35*sin(pos.x+pos.z+climate.z*7.))+1.12*pow(max(0.,cos(atan(pos.z,pos.x)-climate.z*.837758)),16.)+.09*sin(climate.z*(2.1+floor((pos.y-8.9)/3.65+.01)*.12)+pos.x*.19+pos.z*.14)+.08*stadiumPulse.x)*stadiumPulse.w;
 facade=vec3(abs(norm.x)>3.?pos.z:pos.x,pos.y,(col.b>=0.&&max(abs(normal.x),abs(normal.z))>3.)?1.:0.);tex=col;if(col.b== -3.25)tex.y+=step(.6,sin(climate.z*(1.35+floor((pos.y-8.9)/3.65+.01)*.11)+pos.x*.11+pos.z*.17)+stadiumPulse.x*.8)*.125*stadiumPulse.w;vec3 p=origin+turn(point)-eye;if(col.b== -1.||col.b== -3.||col.b== -3.25||(col.b< -8.8&&col.b> -12.5))p+=vec3(cam.x*norm.x,norm.y,-cam.y*norm.x);float fw=p.z*cam.x+p.x*cam.y;float z=fw*cam.w+p.y*cam.z;depth=z;vec2 v=vec2(p.x*cam.x-p.z*cam.y,p.y*cam.w-cam.z*fw);gl_Position=vec4(dot(v,horizon)*lens.x,(v.y*horizon.x-v.x*horizon.y)*lens.y+.19*z,1.00010*z-.55,z); // 5.5 km far plane, shared by scenery and guardians.
 vec3 n=normalize(turn(normal)),sun=normalize(keyLight),sight=normalize(-p);
 mirrorRay=vec3(0.);
  if(motion.x>0.&&(col.b>=0.||(col.b< -2.24&&col.b> -2.5))&&point.y<1.65+axles.w)mirrorRay=reflect(-sight,n);
  if(col.b< -4.5&&(arenaMode>.5||(col.b> -6.5&&climate.x>.5)))mirrorRay=reflect(-sight,n);
  float light=max(dot(n,sun),0.);float edge=pow(max(0.,1.-abs(dot(n,sight))),3.);
 shade=col*(vec3(.64,.66,.81)+vec3(.52,.46,.33)*light)+.11*edge*vec3(.54,.78,1.)+.19*pow(max(dot(n,normalize(sun+sight)),0.),22.);if(motion.x>0.&&col.b>=0.){
   float gloss=pow(max(dot(reflect(-sight,n),sun),0.),36.);
   float sky=clamp(reflect(-sight,n).y*.5+.5,0.,1.);
   shade+=vec3(.54,.74,.98)*(edge*.28+.12*smoothstep(.47,.56,sky))+.36*gloss;
   vec3 r=reflect(-sight,n);
    float stripe=1.-smoothstep(.01,.10,abs(r.y-.14-.05*sin(r.x*9.+origin.z*.08)));
    shade+=vec3(.12,.16,.20)*stripe*(.35+edge);
    shade*=.72+.28*smoothstep(.08,1.15,point.y);
   if(col.r>.97&&col.g<.32&&pos.z< -1.){
      shade+=vec3(.28,.045,.02)+rigging.z*vec3(.65,.26,.11);
   }
   if(norm.y>7.&&abs(norm.x)>.995){
     // Blend the centre spokes toward a brushed metal ring at speed.
     float hub=length(pos.yz-vec2(axles.z,pos.z>0.?axles.y:axles.x))/max(.01,axles.z);
     float spin=smoothstep(.035,.29,motion.x)*smoothstep(.16,.19,hub)*(1.-smoothstep(.53,.60,hub));
     shade=mix(shade,vec3(.54,.60,.68)*(.72+.41*light)+.15*col,spin*.88);
   }
   if(normal.y<1.1&&max(col.r,max(col.g,col.b))<.27&&norm.y>7.){
     shade=col*(.62+.52*light)+.032*edge;
     mirrorRay=vec3(0.);
   }else if(point.y<1.62+axles.w){
     float clearcoat=pow(max(dot(r,normalize(vec3(-.35,.76,.54))),0.),76.);
     shade+=vec3(.78,.89,1.)*(.55*clearcoat+.085*edge);
   }
   if(norm.y>7.){
     float rim=length(pos.yz-vec2(axles.z,pos.z>0.?axles.y:axles.x))/max(.01,axles.z);
     float hoop=1.-smoothstep(.04,.2,abs(rim-.62));
     shade+=kartAura.rgb*hoop*(.24+.65*motion.x+.34*kartAura.w);
     shade+=vec3(1.,.24,.026)*rigging.z*(1.-smoothstep(.31,.61,rim));
     if(rim>.88)shade+=kartAura.rgb*.2*motion.x*max(0.,cos(pos.y*31.+pos.z*18.));
   }
   shade+=kartAura.rgb*(.13*(1.-smoothstep(.15,.73,point.y))+.62*edge*edge*kartAura.w);
 }
 if(col.b<= -2.&&col.b> -2.5){
   shade=vec3(.74+.35*light+.11*max(n.y,0.))+.18*edge*vec3(.7,.86,1.);
 }
 if(motion.x>0.&&(col.b>=0.||(col.b< -2.24&&col.b> -2.5))){
   shade+=workshop.xyz*(.36+.74*edge+.12*n.y);
   if(fitting==10.)shade*=workshop.w>=4.&&sin(climate.z*23.)>.15?.25:1.24;
   if(col.b< -2.24){
     float sparkle=fract(sin(dot(pos,vec3(98.22,66.1,17.2)))*963.62);
     shade+=.27*pow(max(dot(mirrorRay,sun),0.),24.);
     if(coachTint.w==1.)shade+=vec3(.25)*smoothstep(.89,1.,sparkle)*light;
     if(coachTint.w==2.)shade+=vec3(.31,.15,.46)*edge+vec3(.02,.11,.12)*light;
     if(coachTint.w==3.)shade+=vec3(.26)+edge*.44;
   }
 }
 if(col.b< -4.5){
   shade=vec3(.76,.79,.86)+vec3(.28,.25,.20)*light;if(arenaMode>1.5&&col.b< -6.5)shade*=.84+.2*light;
   if(z<135.&&col.b> -6.5){
     float occ=0.;
     for(int i=0;i<4;i++){
       vec4 tower=casters[i];
       vec2 reach=-sun.xz*max(0.,tower.z-pos.y)/max(.25,sun.y);
       vec2 delta=pos.xz-tower.xy;
       float f=clamp(dot(delta,reach)/max(1.,dot(reach,reach)),0.,1.);
       occ=max(occ,tower.w*(1.-smoothstep(8.,19.,length(delta-f*reach))));
     }
     shade*=mix(vec3(1.),vec3(.64,.71,.83),occ*(1.-smoothstep(45.,135.,z)));
   }
   if(arenaMode<1.5&&col.b> -6.5)shade+=spill*smoothstep(.52,1.25,abs(col.r))*(.56+.36*sin(col.g*3.14-climate.z*1.7));
 }if(col.g>.99&&col.r<.4&&col.b>.97)shade+=vec3(.12,.45,.43);if(length(origin)<.01){float pool=.5+.5*sin(pos.x*.051+pos.z*.036+sin(pos.z*.084));shade*=mix(vec3(.82,.87,.98),vec3(1.12,1.055,.98),pool);}if(arenaMode>.5&&arenaMode<1.5&&length(origin)<.01&&pos.y<27.9){float cover=0.;for(int i=0;i<4;i++){vec2 center=vec2(i==0||i==3?-108.:108.,i<2?-108.:108.);vec2 edge=max(abs(pos.xz-center)-vec2(51.,55.5),vec2(0.));cover=max(cover,1.-smoothstep(0.,5.,length(edge)));}shade*=1.-cover*(pos.y<13.8?.22:.14);}
 if(arenaMode>.5&&length(origin)<.01){
  float wave=.5+.5*cos(climate.z*2.2+pos.x*.08+pos.z*.08);
  shade+=vec3(.009,.032,.055)*wave*stadiumPulse.w;
  float outside=step(222.,max(abs(pos.x),abs(pos.z)));shade*=mix(vec3(.96,1.01,1.04),vec3(1.055,1.015,.94),outside);}
 shade*=gradeColor;
 if(cabin.w>0.&&(motion.x>0.||col.b< -4.5)){
   float covered=cabin.w*(1.-smoothstep(12.,65.,z));
   shade=mix(shade,shade*(vec3(.45,.49,.63)+cabin.xyz*.32)+cabin.xyz*(.05+.14*edge),covered);
 }
 if(col.b< -8.8){
   float f=fract(norm.z*2.31+titan.x*.28);
   float wave=.5+.5*sin(titan.x*3.+norm.z*2.31);
   float power=col.b< -10.5?.21+.84*pow(wave,5.):col.b< -9.5?sin(f*3.14159):.23+.12*wave;
   shade=(col.b< -9.15&&col.b> -9.5)?power*.39*mix(elementTint,vec3(1.),.64):power*elementTint;
 }else if(col.b< -7.5){
   shade=vec3(col.b< -8.3?.59:1.,titan.y,0.);
 }else if(titan.y>.5){
   shade+=elementTint*edge*.29;
   tex=vec3(0.,0.,-12.);
   if(titan.y>1.5)shade=col*1.27+elementTint*.19;
 }
 if(giantShadow.z>0.&&col.b< -4.5&&col.b> -7.5){
   vec2 delta=(pos.xz-giantShadow.xy)/vec2(96.,155.);
   float cover=1.-smoothstep(.09,1.,dot(delta,delta));
   vec2 local=pos.xz-giantShadow.xy;
   float arm=min(length(local-castArms.xy),length(local-castArms.zw));
   float foot=min(length(local-castFeet.xy),length(local-castFeet.zw));
   cover=max(cover,max(.84*(1.-smoothstep(17.,49.,arm)),.68*(1.-smoothstep(13.,38.,foot))));
   shade*=1.-giantShadow.z*cover*(1.-.001*giantShadow.w);
 }
 if(col.b< -12.5){shade=norm;tex=col;if(col.b< -15.5)mirrorRay=reflect(-sight,n);}
 if(col.b== -18.){
   vec3 paint=col.x<.5?vec3(.07,.11,.23):col.x<1.5?vec3(.28,.24,.62):col.x<2.5?vec3(.54,.69,.85):vec3(.96,.55,.18);
   vec3 enamel=paint*(.52+.58*abs(dot(sun,n)))+vec3(.17,.3,.46)*edge;
   float spec=pow(max(dot(reflect(-sight,n),sun),0.),16.);
   vec3 lit=neon.rgb*(.75+.4*abs(n.y))+.22*edge;
   shade=mix(enamel,lit,neon.a*(col.x<.5?.44:.92))+vec3(.68,.81,1.)*(spec+.12*abs(n.x));
 }
 if(castGlow.w>0.&&arenaMode<.5&&((col.b< -4.5&&col.b> -7.5)||motion.x>0.)){
   vec3 delta=castGlow.xyz-(p+eye);
   float lightFalloff=max(0.,1.-dot(delta,delta)*.00019);
   shade+=castInk.rgb*castGlow.w*lightFalloff*lightFalloff*(.5+.5*abs(n.y));
 }
 popGlow=vec3(0.);
 if(arenaMode>.5&&depth<145.&&col.b>=-18.){
   vec3 worldPos=p+eye;
   for(int i=0;i<4;i++){
     vec3 delta=popLight[i].xyz-worldPos;
     float amount=max(0.,1.-dot(delta,delta)*popLight[i].w);
     float angular=.45+.55*max(0.,dot(n,delta*inversesqrt(.01+dot(delta,delta))));
     popGlow+=popTint[i].rgb*amount*amount*angular;
   }
   if(col.b>=0.&&motion.x==0.&&length(origin)>.25&&pos.y<1.25&&stadiumPulse.w>.5){
      float streak=pow(max(0.,sin(4.*dot(n,sight)+climate.z*2.+origin.x*.04)),9.);
      popGlow+=streak*edge*vec3(.22,.46,.64);
   }
   if(col.b== -18.)shade+=popGlow;
 }
 if(col.b== -19.){shade=norm;tex=col;}
 if(col.b== -20.){shade=vec3(stadiumPulse.x*stadiumPulse.w);tex=col;}
 // Project the mirror image to the glass, preserving depth against other scenery.
 if(floorMirror>.5){
   vec3 wp=p+eye;
   float t=(eye.y-2.4)/max(.01,eye.y+wp.y-4.8);
   vec2 projected=mix(eye.xz,wp.xz,t);
   vec3 mirrorPoint=vec3(projected.x,2.425,projected.y);
   vec3 d=mirrorPoint-eye;
   float f=d.z*cam.x+d.x*cam.y;
   float zf=f*cam.w+d.y*cam.z;
   vec2 screen=vec2(d.x*cam.x-d.z*cam.y,d.y*cam.w-cam.z*f);
   gl_Position=vec4(dot(screen,horizon)*lens.x,(screen.y*horizon.x-screen.x*horizon.y)*lens.y+.19*zf,1.00010*zf-.55,zf);
   facade=vec3(mirrorPoint.xz/2.25,wp.y);
   if(col.b== -16.)shade=vec3(.32,.58,.87)+.45*abs(norm);
   else if(col.b<0.)shade=vec3(.24,.16,.37);
   tex=vec3(col.xy,-21.);
 }
 if(col.b< -21.5){
   float power=max(norm.r,max(norm.g,norm.b));
   shade=norm/max(.001,power);
   facade.x=power;
   tex=col;
 }
 if(residue.x>.5)roadLocal=pos;
 }`],[gl.FRAGMENT_SHADER,`precision mediump float;varying mediump vec3 popGlow;varying mediump vec3 roadLocal;uniform mediump vec3 climate;uniform float airlight;uniform vec3 haze;varying mediump vec3 mirrorRay;
uniform sampler2D panoramaMap;
uniform mediump vec2 residue;
// Deposits stay fixed to the body as it rolls and pitches.
vec3 weathered(vec3 paint,vec3 p,vec3 ray){
 float k=residue.x;
 vec3 q=p*vec3(9.,12.,6.);
 float grain=sin(q.x+sin(q.z*2.))+cos(q.z+sin(q.y))+sin(q.y+q.x*.6);
 float seam=abs(grain);
 float patchiness=.55+.16*grain+.12*abs(p.x)-.22*p.y;
 float glint=pow(max(0.,dot(ray,vec3(.36,.8,-.46))),12.);
 float edge=1.-smoothstep(.02,.18,seam);
 float mask=smoothstep(.76-residue.y*.69,1.12-residue.y*.69,patchiness);
 vec3 film=paint*.46;
 if(k<1.5)film+=vec3(.53,.29,.08)*(.65+glint+edge*.32);
 else if(k<2.5)film+=vec3(.65,.23,.38)*(.72+.28*cos(q.z*3.));
 else if(k<3.5)film=paint*.52+vec3(.02,.22,.29)+vec3(.74,.94,1.)*(glint+.33*edge);
 else if(k<4.5)film+=vec3(.38,.11,.68)*(.59+.38*floor(seam)+glint);
 else if(k<5.5){film=paint*.22+vec3(1.,.28,.02)*edge;mask=max(mask,edge);}
 else if(k<6.5)film+=vec3(.91,.48,.07)*(.66+glint+.24*edge);
 else if(k<7.5){
   float fern=abs(sin(3.*q.x+abs(sin(q.y*4.))*1.6+q.z));
   film=mix(vec3(.23,.52,.73),vec3(.89,.98,1.),.51+.15*grain+.21*fern)+glint*.42;
   mask=max(mask,.68*edge);
 }
 else if(k<8.5)film+=vec3(.17,.53,.12)*(.55+.23*grain)+vec3(.42,.75,.12)*edge;
 else if(k<9.5)film+=vec3(.49,.46,.39)*(.78+.21*cos(q.y*3.+q.z));
 else if(k<10.5)film+=vec3(.03,.73,.8)*step(.62,fract(p.y*12.));
 else if(k<11.5){film=paint*.32+vec3(.39,.68,1.)*edge;mask=max(mask,edge);}
 else if(k>12.5){film=paint*.41+vec3(.27,.155,.067);mask*=1.-smoothstep(.25,1.2,p.y);float nick=1.-smoothstep(.008,.044,abs(sin(p.y*16.+p.z*2.+.2*grain)));film+=vec3(.65)*nick;mask=max(mask,nick*.72);}
 else film+=mix(vec3(.16,.07,.45),vec3(.72,.46,.92),.5+.5*sin(q.x+q.z))+glint;
 return mix(paint,film,.84*residue.y*mask);
}
uniform mediump vec3 keyLight;
uniform float reflectionPower;
uniform float exhaustHeat;
uniform mediump vec4 coachTint;
 uniform vec4 danceBeat;
 uniform vec4 danceMix;
uniform vec2 tirePair;
vec3 reflected(vec3 ray){
 float lng=atan(ray.x,ray.z+.0001);
 return texture2D(panoramaMap,vec2(.5+lng*.159154943,.5-atan(ray.y,max(.001,length(ray.xz)))*.318309886)).rgb;
}
uniform mediump float arenaMode;uniform sampler2D groundFloor;uniform sampler2D raceFloor;uniform sampler2D cutFloor;uniform sampler2D shops;uniform sampler2D hall;uniform sampler2D art;uniform sampler2D livery;varying mediump vec3 facade;varying mediump vec3 shade;varying mediump float depth;varying mediump vec3 tex;void main(){float fog=smoothstep(48.-climate.y*18.,225.-climate.y*65.,depth);if(arenaMode>1.5)fog*=.53;vec3 color=shade;
 if(residue.x<.5&&tex.b>=0.&&facade.z<.5&&reflectionPower==0.){
   gl_FragColor=vec4(mix(color+popGlow,haze,fog*(.74-.61*airlight)),1.);return;
 }
 if(tex.b< -21.5){
   float a=facade.x*(1.-smoothstep(42.,95.,depth));
   vec3 tint=shade;
   if(tex.b< -27.5){
     float d=dot(tex.xy,tex.xy);
     float nz=sqrt(max(0.,1.-d));
     float shine=max(0.,dot(vec3(tex.xy,nz),vec3(-.4,.55,.73)));
     float rim=pow(1.-nz,2.);
     tint=tint*(.32+.64*shine)+vec3(pow(shine,24.)+.52*rim);
     a*=1.-smoothstep(.86,1.,d);
     if(tex.b< -28.5)a*=.13+.82*rim+.8*pow(shine,12.);
   }else if(tex.b< -26.5){
     tint*=.91+.09*tex.y;
   }else if(tex.b< -25.5){
     // Flat-shaded faces of the guardian attachments.
     tint*=.69+.31*tex.y;
   }else if(tex.b< -24.5){
     float edge=max(abs(tex.x),abs(tex.y));
     a*=.35+.55*smoothstep(.6,.98,edge);
     tint+=.2*max(0.,cos(tex.x*13.+tex.y*7.));
   }else if(tex.b< -22.5){
     float r=dot(tex.xy,tex.xy);
     a*=pow(max(0.,1.-r),2.);
     if(tex.b< -23.5){a*=.7+.3*sin(11.*tex.y+cos(10.*tex.x));tint*=.66;}
   }else{
     a*=1.-smoothstep(.28,1.,abs(tex.x));
     tint+=.35*(1.-smoothstep(0.,.38,abs(tex.x)));
   }
   gl_FragColor=vec4(tint,min(a,.97));return;
 }
 if(tex.b< -20.5){
   vec2 q=abs(facade.xy);
   if(max(q.x,q.y)>24.||q.x+q.y>38.||facade.z<2.38)discard;
   float seam=smoothstep(.01,.10, .5-max(abs(fract(q.x*.5)-.5),abs(fract(q.y*.5)-.5)));
   vec3 tint=shade;
   if(facade.z>35.)tint*=.54+.62*abs(mirrorRay.z)+.22*sin(tex.x*3.14)*sin(tex.y*3.14);
   gl_FragColor=vec4(tint,(.16+.16*seam)*(1.-smoothstep(35.,100.,depth)));return;
 }
 if(tex.b< -19.5){
   vec2 p=tex.xy,m=abs(p);
   float r=max(max(m.x,m.y),m.x+m.y-14.);
   vec2 cell=floor(p*.5)+.5;
   float t=danceBeat.x,bass=danceBeat.y,mid=danceBeat.z,high=danceBeat.w;
   // The arena borrows the shop texture unit only during the floor draw.
   vec2 stamp=texture2D(shops,(cell+12.)/24.).rg;
   float extraHue=r<=24.?dot(stamp,vec2(.99609375,.0038909912)):0.;
   float finale=danceMix.x;
   float rad=length(cell);
   float wave=rad*.78-t*2.0944;
   float phrase=danceMix.y;
   float tile=.5+.5*cos(wave);
   if(phrase<1.)tile=.5+.5*sin(dot(cell,vec2(.61,.32))-t*1.57);
   else if(phrase<2.)tile=.5+.5*sin(wave+atan(cell.y,cell.x)*3.);
   else if(phrase<3.)tile=.5+.5*cos(t*3.14)*sign(mod(cell.x+cell.y,2.)-.5);
   else if(phrase<4.){
     float meter=3.+4.*sin(cell.x*1.37+t*2.)+5.*mid+3.*bass;
     tile=1.-smoothstep(meter,meter+1.,abs(cell.y));
   }else if(phrase<5.){
     vec2 paw=vec2(abs(cell.x),cell.y)*(1.-.06*bass);
     float pad=min(length((paw-vec2(1.7,-2.8))*vec2(.91,1.1))-3.95,length(paw-vec2(0.,-.6))-3.);
     float toes=min(length(paw-vec2(2.6,6.))-2.2,length(paw-vec2(7.,2.6))-2.);
     tile=1.-smoothstep(-.35,.35,min(toes,pad));
   }
   tile=mix(.5,tile,danceMix.z);
   float hue=t/15.+extraHue+dot(cell,vec2(.043,.032))+.12*tile+.025*mid+.07*finale;
   vec3 neonTile=clamp(abs(fract(hue+vec3(0.,.66667,.33333))*6.-3.)-1.,0.,1.);
   vec2 uv=abs(fract(p*.5)-.5);
   float edge=length(max(uv-.38,0.))-.087;
   float soft=.012+.048*smoothstep(20.,145.,depth);
   float glow=.40+.43*tile+.12*bass+.07*finale;
   vec3 glass=neonTile*glow+vec3(.038,.037,.086)+.11*(1.-smoothstep(.0,.44,length(uv)));
   float bevel=smoothstep(-.115,-.026,edge);
   glass+=bevel*dot(fract(p*.5)-.5,vec2(.24,-.38));
   glass+=neonTile*.16*smoothstep(-.12,.0,edge);
   glass+=vec3(.34,.32,.38)*(1.-smoothstep(.0,.041+soft,abs(edge+.032)));
   vec3 rgb=mix(glass,vec3(.024,.021,.08)+(.16+.14*bass)*neonTile,smoothstep(-soft,soft,edge));
   if(danceMix.w>.5&&depth<96.){
     float a=t*.314159;
     vec2 dots=mat2(cos(a),sin(a),-sin(a),cos(a))*p*.37;
     vec2 delta=fract(dots)-.5;
     float bead=1.-smoothstep(.022,.112+soft,length(delta));
     rgb+=vec3(.84,.92,1.)*bead*(.34+.31*high+.18*cos(dot(floor(dots),vec2(7.,3.))+t*4.));
     rgb+=.09*reflected(normalize(mirrorRay));
   }
   if(r>24.){
     float side=min(m.x,m.y)>14.?abs(m.x-m.y)*.5:min(m.x,m.y);
     float stripe=abs(fract((r-.64*abs(mod(side+3.5,7.)-3.5))/3.5+t/3.)-.5);
     float arrow=(1.-smoothstep(.07,.10+soft,stripe))*smoothstep(0.,1.,34.-r);
     rgb=.27*rgb+vec3(.05,.045,.16)+arrow*(.54*neonTile+vec3(.29,.48,.52));
     // Inset spectrum panels along the ramp shoulders, under the driving surface.
     if(side>10.&&side<13.6){
       float band=floor((r-24.)*2.);
       float level=.36+.24*sin(t*2.+band*2.43)+.32*mid+.22*bass;
       vec2 pix=fract(vec2(r*2.,(side-10.)*3.));
       float led=step(.12,pix.x)*step(.12,pix.y)*step((side-10.)/3.6,level);
       rgb=.24*rgb+.12*vec3(.36,.63,1.)+led*(.82*neonTile+.18);
     }
   }
   float rail=min(abs(r-24.),abs(r-33.4));
   float chase=.5+.5*cos((p.x+p.y)*1.3-t*4.);
   vec3 chrome=mix(vec3(.08,.11,.24),vec3(.84,.93,1.),.5+.5*cos(rail*19.));
   rgb=mix(rgb,chrome,1.-smoothstep(.33,.41+soft,rail));
   rgb+=mix(neonTile,vec3(1.,.68,.18),finale*.7)*(.54+.53*chase+.25*bass)*(1.-smoothstep(.11,.24+soft,rail));
   gl_FragColor=vec4(mix(rgb,haze,.42*fog),1.);return;
 }
 if(tex.b< -16.5){gl_FragColor=vec4(shade,1.);return;}
 if(tex.b< -15.5){
   vec3 ray=normalize(mirrorRay);
   vec2 uv=abs(vec2(tex.x,fract(tex.y))-.5)*2.;
   float rim=max(uv.x,uv.y);
   float band=pow(max(0.,cos(ray.y*13.+ray.z*3.)),8.);
   float shine=pow(max(0.,cos(ray.x*21.+ray.z*17.)*cos(ray.y*16.)),12.);
   vec3 glass=vec3(.085,.115,.21)+.52*reflected(ray);
   glass+=mix(vec3(.08,.74,1.),vec3(1.,.12,.64),.5+.5*sin(ray.x*8.+ray.z*5.))*(.24+.64*band);
   glass+=vec3(.88,.98,1.)*(shine*1.8+.33*smoothstep(.76,.93,rim));
   gl_FragColor=vec4(mix(glass,vec3(.04,.06,.12),smoothstep(.915,.99,rim)),1.);return;
 }
 if(tex.b< -14.5){gl_FragColor=vec4(shade,.78*pow(max(0.,1.-abs(tex.x)),1.65));return;}
 if(tex.b< -13.5){float glow=pow(max(0.,1.-abs(tex.x)),2.)*(.08+.13*tex.y);gl_FragColor=vec4(shade,glow);return;}
 if(tex.b< -12.5){float glow=pow(max(0.,1.-dot(tex.xy,tex.xy)),2.)*.48;if(glow<.005)discard;gl_FragColor=vec4(shade,glow);return;}
 if(tex.b< -11.5){gl_FragColor=vec4(shade,1.);return;}
 if(tex.b< -8.8){
   float r=dot(tex.xy,tex.xy);
   float glow=tex.b< -10.5?.86:pow(max(0.,1.-r),3.);
   if(tex.b< -9.5&&tex.b> -10.5){
     float kind=floor((-tex.b-9.6)/.068+.5);
     vec2 p=abs(tex.xy);
     if(kind==2.||kind==7.)glow=1.-smoothstep(.04,.25,abs(r-.50));
     if(kind==1.)glow=1.-smoothstep(.28,.61,r-.4*p.x+.45*tex.x*tex.y);
     if(kind==3.||kind==9.)glow=1.-smoothstep(.65,.84,p.x+p.y);
     if(kind==6.||kind==11.)glow=(1.-smoothstep(.04,.17,min(p.x,p.y)))*(1.-r);
     if(kind==4.)glow=1.-smoothstep(.18,.75,r+.5*tex.y);
   }
   if(glow<.012)discard;
   float a=clamp(glow*max(shade.r,max(shade.g,shade.b)),0.,1.);
   gl_FragColor=vec4(shade/max(.08,max(shade.r,max(shade.g,shade.b))),a);return;
 }
 if(tex.b< -7.5){
   vec4 giant=texture2D(art,tex.xy);
   if(giant.a<.21)discard;
   // Only the loose lightning leaves Zeus's grip. Keep the fingers and crown.
   if(shade.y>3.5){
     vec2 p=tex.xy;
     bool fist=length((p-vec2(.214,.113))*vec2(10.9,15.))<1.;
     if(!fist && p.y<.204-.211*p.x && (p.x>.31 || p.y<.125 || p.x<.111))discard;
   }
   gl_FragColor=vec4(giant.rgb*shade.x,1.);
   return;
 }
 if(facade.z>.5){vec2 grid=facade.xy/vec2(4.,5.);vec2 a=abs(fract(grid)-.5);float soft=.076*smoothstep(38.,175.,depth);float win=(1.-smoothstep(.19-soft,.29+soft,a.x))*(1.-smoothstep(.21-soft,.32+soft,a.y));vec3 pane=mod(floor(grid.x)*3.+floor(grid.y)*7.,5.)<1.?vec3(1.,.83,.51):vec3(.19,.24,.36)+.18*fract(grid.y);color=mix(color,pane,win*(1.-smoothstep(105.,220.,depth)));}if(tex.b< -4.5){vec3 stone;float heat=exhaustHeat*(1.-smoothstep(.4,1.7,abs(roadLocal.x)))*(1.-smoothstep(.5,2.4,abs(roadLocal.z+2.8)))+clamp(popGlow.r-popGlow.b,0.,.6);if(arenaMode==3.&&reflectionPower>.0)heat+=.7*(1.-smoothstep(8.,38.,depth));vec2 poolUV=tex.xy+heat*.005*vec2(sin(roadLocal.z*3.+climate.z*12.),cos(roadLocal.x*4.+climate.z*9.));if(tex.b< -4.65&&tex.b> -4.95){float tile=floor((-tex.b-4.70)/.07+.5);stone=texture2D(raceFloor,fract(poolUV)*.498+vec2(mod(tile,2.),floor(tile/2.))*.5+.001).rgb;}else if(tex.b< -6.5)stone=texture2D(groundFloor,poolUV).rgb;else if(tex.b< -5.5)stone=texture2D(cutFloor,poolUV).rgb;else stone=texture2D(raceFloor,poolUV).rgb;color=stone*shade;if(arenaMode>1.5&&tex.b< -6.5)color*=.86+.14*abs(mirrorRay.x);
 if((tex.b> -6.5||arenaMode>.5)&&depth<85.){
   float z=roadLocal.z,x=abs(roadLocal.x),dy=abs(roadLocal.y);
   float light=(1.-smoothstep(1.2,3.4+.19*max(z,0.),x))*smoothstep(.8,3.,z)*(1.-smoothstep(5.,32.,z));
   color+=vec3(.21,.194,.14)*light*(1.-smoothstep(2.,8.,dy));
   float contact=1.-smoothstep(.14,.57,length(vec2(x-tirePair.x,abs(z)-tirePair.y)));
   color*=1.-.29*contact*(1.-smoothstep(.06,.48,dy));
   float shadow=1.-smoothstep(.44,1.15,length((roadLocal.xz+keyLight.xz*.63)/vec2(1.42,2.17)));
   color*=1.-shadow*.55*(1.-smoothstep(.15,1.5,dy));
   float sheen=.5+.5*sin(tex.x*6.283+sin(tex.y*25.132)*.21);
   if(arenaMode>.5&&reflectionPower>.0&&dot(mirrorRay,mirrorRay)>.01){
      vec3 env=reflected(mirrorRay+vec3(.003*sheen,0.,.004*sheen));
      color=mix(color,env,(.08+.075*sheen)*smoothstep(2.,19.,depth));
    }
   if(climate.x>.5){
      float pools=smoothstep(.38,.86,sheen*.7+.3*sin(tex.y*6.283+tex.x*12.566));
      vec3 sky=reflected(mirrorRay+vec3(.013*sin(tex.y*100.),.008*sheen,0.));
      color=mix(color,color*.78+.14*sky, smoothstep(1.,12.,depth));
      color=mix(color,sky,reflectionPower*.41*pools*smoothstep(2.,9.,depth));
    }
 }}else if(tex.b< -3.5){vec4 t=texture2D(shops,tex.xy);if(t.a<.5)discard;color=t.rgb;}else if(tex.b< -2.5){vec4 t=texture2D(hall,tex.b< -3.1?tex.xy:vec2(tex.x*.5,tex.y));if(t.a<.5)discard;color=t.rgb;
 if(arenaMode>1.5&&tex.b< -3.23&&tex.b> -3.28){
    float shirt=mod(tex.y*8.,1.);
    vec3 jersey=arenaMode==2.?vec3(.13,.68,1.):arenaMode==3.?vec3(1.,.24,.05):arenaMode==4.?vec3(1.,.42,.72):arenaMode==5.?vec3(.09,.75,.65):vec3(.61,.32,1.);
    color=mix(color,jersey*(.3+.9*t.g),.62*smoothstep(.6,.8,shirt));
 }
 }else if(tex.b< -1.5){vec4 pat=texture2D(livery,tex.xy);if(tex.b< -2.04&&pat.a<.39)discard;
 if(tex.b< -2.28||(tex.b< -2.24&&coachTint.r>0.)){
   vec3 dye=tex.b> -2.34?vec3(.08,.87,.81):(tex.b> -2.40?vec3(1.,.74,.18):vec3(.77,.51,1.));
   if(coachTint.r>0.)dye=coachTint.rgb;
   float hi=max(pat.r,max(pat.g,pat.b)),lo=min(pat.r,min(pat.g,pat.b));
   pat.rgb=mix(pat.rgb,dye*hi+vec3(lo*.45),smoothstep(.12,.40,hi-lo)*.89);
 }
 color=pat.rgb*shade;}else if(tex.b<-.5){vec4 tile=texture2D(art,tex.xy);if(tile.a<.52)discard;color=tile.rgb;}if((tex.b>=0.||(tex.b< -2.24&&tex.b> -2.5))&&reflectionPower>.0&&dot(mirrorRay,mirrorRay)>.3){
   float gloss=.065+.16*(1.-abs(mirrorRay.y));
   color=mix(color,reflected(mirrorRay),gloss*reflectionPower);
 }
 if(residue.x>.5&&roadLocal.y<1.66&&(tex.b>=0.||(tex.b< -2.24&&tex.b> -2.5)))color=weathered(color,roadLocal,mirrorRay);
 color+=popGlow;gl_FragColor=vec4(mix(color,haze,fog*(.74-.61*airlight)),1.);}`]]){
 if(compact&&type===gl.FRAGMENT_SHADER)src=`precision mediump float;
varying mediump vec3 shade,tex,popGlow;
varying mediump float depth;
uniform sampler2D art,livery,hall,shops,raceFloor,cutFloor,groundFloor;
uniform vec3 haze;
void main(){
 vec4 c=vec4(shade,1.);
 if(tex.b< -21.5){if(dot(tex.xy,tex.xy)>1.)discard;}
 else if(tex.b< -19.5&&tex.b> -20.5){
  vec2 tile=floor(tex.xy);
  c.rgb=.55+.42*cos(vec3(0.,2.1,4.2)+tile.x*.7+tile.y*.43);
 }else if(tex.b< -8.8){if(tex.b> -11.5&&dot(tex.xy,tex.xy)>1.)discard;}
 else if(tex.b< -7.5)c=texture2D(art,tex.xy);
 else if(tex.b< -6.5)c.rgb*=texture2D(groundFloor,tex.xy).rgb;
 else if(tex.b< -5.5)c.rgb*=texture2D(cutFloor,tex.xy).rgb;
 else if(tex.b< -4.5)c.rgb*=texture2D(raceFloor,tex.xy).rgb;
 else if(tex.b< -3.5)c=texture2D(shops,tex.xy);
 else if(tex.b< -2.5)c=texture2D(hall,tex.b< -3.1?tex.xy:vec2(tex.x*.5,tex.y));
 else if(tex.b< -1.5){c=texture2D(livery,tex.xy);c.rgb*=shade;}
 else if(tex.b< -.5)c=texture2D(art,tex.xy);
 if(c.a<.3)discard;
 gl_FragColor=vec4(mix(c.rgb+popGlow,haze,.45*smoothstep(80.,400.,depth)),1.);
}`;
 let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(program,s);gl.deleteShader(s)}
 ['pos','norm','col'].forEach((k,i)=>gl.bindAttribLocation(program,i,k));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('shader link: '+gl.getProgramInfoLog(program));gl.useProgram(program);for(let k of ['bridgeRise','residue','supporter','wingFlex','sweep','stride','castFeet','castArms','castGlow','castInk','giantShadow','upperJoint','lowerJoint','elementTint','titan','eye','origin','rot','cam','lens','roll','localYaw','horizon','airlight','haze','motion','axles','driver','ride','contactFrame','climate','rigging','controls','bodyTilt','acting','mood','keyLight','gradeColor','reflectionPower','casters[0]','spill','cabin','tirePair','tireLoss','staticArena','coachTint','workshop','neon','stadiumPulse','arenaMode','popLight[0]','popTint[0]','floorMirror','danceBeat','danceMix','kartAura','exhaustHeat'])u[k]=gl.getUniformLocation(program,k);gl.uniform1f(u.bridgeRise,1);
 gl.uniform1i(gl.getUniformLocation(program,'panoramaMap'),3);
 gl.uniform3f(u.keyLight,-.45,.85,-.3);gl.uniform3f(u.gradeColor,1,1,1);
 floorTextures=['raceFloor','cutFloor','groundFloor'].map((name,i)=>{
   const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE5+i);gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([90,90,100,255]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.uniform1i(gl.getUniformLocation(program,name),5+i);return tex;
 });
 shopUploaded=false;shopTex=gl.createTexture();gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,shopTex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.uniform1i(gl.getUniformLocation(program,'shops'),4);
 tileMap=gl.createTexture();tileRevision=-1;gl.bindTexture(gl.TEXTURE_2D,tileMap);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,24,24,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.bindTexture(gl.TEXTURE_2D,shopTex);
 gl.uniform3f(u.haze,.78,.81,.91);
 boardTex=null;hallReady=false;hallTex=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,hallTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.uniform1i(gl.getUniformLocation(program,'hall'),2);
 gl.activeTexture(gl.TEXTURE1);liveryMap=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,liveryMap);
 liveryReady=ready;
 if(ready)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sprites);
 else {
   const placeholder=document.createElement('canvas');placeholder.width=768;placeholder.height=384;
   const g=placeholder.getContext('2d');
   for(let d=0;d<8;d++){
     const x=d%4*192,y=Math.floor(d/4)*192;
     g.fillStyle=fur[d];g.fillRect(x,y,192,57);g.fillStyle=paints[d];g.fillRect(x,y+57,192,135);
     g.fillStyle=gold;g.fillRect(x+91,y+60,10,8)
   }
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,placeholder)
 }gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.uniform1i(gl.getUniformLocation(program,'livery'),1);gl.activeTexture(gl.TEXTURE0);
 uploaded=false;texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.enable(gl.DEPTH_TEST);for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);
}
const cache=new Map();function vert(p,n,c){if(!cache.has(c))cache.set(c,[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255));const rgb=cache.get(c);mesh.push(p[0],p[1],p[2],n[0],n[1],n[2],rgb[0],rgb[1],rgb[2])}
function quad(a,b,c,d,color,n=[0,1,0]){for(let p of [a,b,c,a,c,d])vert(p,n,color)}
function block(x,y,z,w,h,l,c,taper=1){let ring=(y,t)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+w*a*t,y,z+l*b*t]),a=ring(y-h,1),b=ring(y+h,taper);quad(...b,c);quad(...a,c,[0,-1,0]);for(let i=0;i<4;i++)quad(a[i],b[i],b[(i+1)%4],a[(i+1)%4],c,[[0,.15,-1],[1,.15,0],[0,.15,1],[-1,.15,0]][i])}
function orb(x,y,z,w,h,l,c,n=10,m=6,pattern=-1){
 if(typeof geometryTier!=="undefined"&&geometryTier){const q=geometryTier===2?.45:.76;n=Math.max(5,Math.round(n*q));m=Math.max(3,Math.round(m*q))}
 // Reuse each ring across both adjacent rows, including the seam.
 const azimuth=[];
 for(let i=0;i<n;i++)azimuth.push([cos(TAU*i/n),sin(TAU*i/n)]);
 let prev;
 for(let j=0;j<=m;j++){
   const s=sin(Math.PI*j/m),t=cos(Math.PI*j/m);
   const row=azimuth.map(([a,b])=>[[x+w*s*a,y+h*t,z+l*s*b],[s*a,t,s*b]]);
   if(prev)for(let i=0;i<n;i++){
     const next=(i+1)%n,a=prev[i],b=prev[next],d=row[i],e=row[next];
     let ink=c;
     if(pattern===0&&j<=4&&i%4===0)ink='#bb6234';
     if(pattern===6&&(i*7+(j-1)*11)%9===1)ink='#794127';
     if(pattern===3&&i>n*.55&&j<=5)ink=i>n*.8?dark:'#cb702e';
     for(const [p,normal] of [a,b,e,a,e,d]){
       if(pattern>=0&&i>=n/2)decal(p,pattern,96+normal[0]*23,39-normal[1]*14,normal);
       else vert(p,normal,ink)
     }
   }
   prev=row
 }
}
function decal(p,id,x,y,n=[0,.6,-.8]){mesh.push(...p,...n,(id%4*192+x)/768,(Math.floor(id/4)*192+y)/384,-2)}
// Axle locations, half-track, tire radius and tire half-width, in model space.
const runningGear = [
  [.85, -.92, .94, .40, .18], [.92, -1.09, 1.04, .49, .20],
  [.99, -.95, .99, .53, .21], [.95, -1.04, 1.03, .46, .20],
  [1.12, -1.10, 1.12, .73, .32], [0, -1.06, 1.07, .47, .14],
  [.92, -1.15, .98, .40, .18], [0, -1.16, 1.24, .48, .16]
];
// Grip height is measured in chassis space including any suspension lift.
// The bars and rim share their grip coordinates with the rider and vertex shader.
const cockpit=[
 // height, depth, half span, windshield depth
 [1.418,.535,.282,.84], // Comet
 [1.395,.565,.303,.89], // Moon Skiff
 [1.416,.545,.294,.86], // Volt
 [1.364,.575,.300,.90], // Honeybee
 [1.917,.550,.285,.87], // Glacier
 [1.315,.565,.387,.84], // Ribbon
 [1.254,.504,.269,.79], // Copper GT
 [1.470,.520,.424,0]    // Midnight
];
function steeringAssembly(ch,rig,accent){
 const [y,z,r,screen]=cockpit[ch],bike=!runningGear[ch][0];
 const axle=[0,y,z],metal='#53667d',rubber='#151e30';
 // Use closed tubes for the column, spokes and sloping handlebar risers.
 function rod(a,b,radius,color){
   const v=b.map((x,i)=>x-a[i]),n=Math.hypot(...v),[x,h,d]=v.map(t=>t/n);
   const l=Math.hypot(x,d),u=l?[d/l,0,-x/l]:[1,0,0];
   const w=[h*u[2],d*u[0]-x*u[2],-h*u[0]];
   const normal=t=>u.map((e,i)=>e*cos(t)+w[i]*sin(t));
   const at=(p,t)=>p.map((e,i)=>e+radius*normal(t)[i]);
   for(let j=0;j<8;j++){
     const t=j*TAU/8,q=t+TAU/8;
     quad(at(a,t),at(b,t),at(b,q),at(a,q),color,normal((t+q)/2));
     quad(a,at(a,q),at(a,t),a,color,[-x,-h,-d]);
     quad(b,at(b,t),at(b,q),b,color,[x,h,d])
   }
 }
 if(bike){
   rod([0,1.02,.79],axle,.056,metal);
   rod([0,1.02,.79],[0,.87,.99],.065,silver);
   block(0,y-.035,z+.097,.112,.06,.047,metal);
   block(0,y-.015,z+.046,.088,.032,.009,'#80fff0');
 }else{
   const deck=ch===6?.827:y-.245;
   block(0,deck-.088,screen,ch===6?.44:.55,.14,.125,metal,.87);
   block(0,deck+.058,screen,ch===6?.414:.495,.025,.132,rubber,.95);
   rod([0,deck,screen],axle,.059,metal);
   rod([0,y-.078,z+.094],axle,.080,silver);
   for(let j=-1;j<=1;j++)block(.165*j,deck+.004,screen-.128,.053,.015,.009,j?accent:'#54ffef')
 }
 const start=mesh.length;
 if(bike){
   for(const side of [-1,1]){
     const bend=[side*(r-.105),y,z],tip=[side*(r+.108),y,z];
     rod(axle,bend,.033,silver);rod(bend,tip,.048,rubber);
     orb(...tip,.045,.052,.052,accent,8,4)
   }
   block(...axle,.084,.048,.05,metal)
 }else{
   const onWheel=(a,l=r)=>[l*cos(a),y+.96*l*sin(a),z+.28*l*sin(a)];
   for(let i=0;i<32;i++){
     const a=i*TAU/32,b=(i+1)*TAU/32;
     const at=(t,u)=>{const p=onWheel(t,r+.033*cos(u));p[1]-=.28*.033*sin(u);p[2]+=.96*.033*sin(u);return p};
     for(let j=0;j<6;j++){
       const u=j*TAU/6,v=(j+1)*TAU/6,m=(a+b)/2,f=(u+v)/2;
       quad(at(a,u),at(b,u),at(b,v),at(a,v),i===7||i===8?accent:rubber,
        [cos(m)*cos(f),.96*sin(m)*cos(f)-.28*sin(f),.28*sin(m)*cos(f)+.96*sin(f)])
     }
   }
   for(const a of [0,Math.PI,1.5*Math.PI])rod(axle,onWheel(a),.026,metal);
   orb(...axle,.096,.091,.057,rubber,12,6);
   orb(0,y,z-.052,.041,.041,.012,accent,8,4)
 }
 if(rig)for(let i=start+3;i<mesh.length;i+=9)mesh[i]-=40;
}
function holdGrip(ch,side,suit,furColor,rig,piping){
 const [height,z,r]=cockpit[ch],y=height-(ch===4?.48:0),x=side*r;
 const shoulder=[side*.335,1.27,.047],grip=[x,y,z];
 const start=mesh.length;
 // Bend the sleeve toward the elbow and taper into the glove.
 const pt=(t,a)=>{
   const size=.112-.025*t;
   return [shoulder[0]*(1-t)+x*t+side*.067*sin(t*Math.PI)+size*cos(a),
    shoulder[1]*(1-t)+y*t-.065*sin(t*Math.PI)+size*sin(a),shoulder[2]*(1-t)+z*t]
 };
 for(let j=0;j<5;j++)for(let i=0;i<8;i++){
   const t=j/5,u=(j+1)/5,a=i*TAU/8,b=(i+1)*TAU/8;
   quad(pt(t,a),pt(t,b),pt(u,b),pt(u,a),j===3?piping:j===4?furColor:suit,[cos((a+b)/2),sin((a+b)/2),0])
 }
 if(rig)for(let i=start+3;i<mesh.length;i+=9)mesh[i]-=20;
 const paw=mesh.length;
 orb(...grip,.103,.101,.091,furColor,12,7);
 for(let i=-1;i<=1;i++)orb(x+i*.046,y+.04,z+.054,.034,.062,.047,furColor,8,5);
 orb(x-side*.075,y,z+.029,.046,.06,.046,furColor,8,5);
 if(rig)for(let i=paw+3;i<mesh.length;i+=9)mesh[i]-=30
}
// Parametric surfaces carry the same source coordinates as the design sheets.
function artGrid(nx,ny,point,driver,id,tag=-2.25){
 if(geometryTier){const q=geometryTier===2?.62:.81;nx=Math.max(2,Math.round(nx*q));ny=Math.max(2,Math.round(ny*q))}
 let prior;
 for(let j=0;j<=ny;j++){
   const row=[];
   for(let i=0;i<=nx;i++){
     const [x,y,z,u,v,a,b,c]=point(i/nx,j/ny);
     row.push([x,y,z,a,b,c,driver?(768+u*878/1254)/2048:u/4096,(id+(driver?v/432:v/512))/8,tag]);
     if(i&&j)mesh.push(...prior[i-1],...prior[i],...row[i],...prior[i-1],...row[i],...row[i-1])
   }
   prior=row
 }
}
// Shape-preserving cubic sections keep the silhouette rounded without
// overshooting the driver's painted outline at a chin, brow or tail tip.
function through(rows,f){
 const q=lim(f,0,1)*(rows.length-1),i=Math.min(rows.length-2,Math.floor(q)),u=q-i;
 const tangent=(a,b)=>a*b<=0?0:2*a*b/(a+b);
 return rows[i].map((x,k)=>{
   const y=rows[i+1][k],d=y-x;
   const left=i?tangent(x-rows[i-1][k],d):d,right=i+2<rows.length?tangent(d,rows[i+2][k]-y):d;
   return x+d*u*u*(3-2*u)+u*(1-u)*((1-u)*left-u*right)
 })
}
const coatCuts=[
 // front and rear center, face radius, chin, brow, ear base half-span, tip, shoulder
 [223,1029,134,246,54,118,110,105],[226,1030,137,244,52,113,105,99],
 [225,1034,126,243,59,117,106,91],[226,1035,129,244,55,120,110,95],
 [219,1046,139,224,38,91,78,119],[220,1042,108,216,46,98,88,83],
 [228,1029,114,222,49,105,96,95],[229,1032,116,220,52,102,91,96]
];
function portraitMesh(d,rig,far){
 const [cx,back,r,chin,brow,span,tip,shoulder]=coatCuts[d], [w,h,tx,ty,,,fluff]=driverShape[d];
 const width=w+fluff*.77, base=1.535, high=ty-.20;
 const first=mesh.length;
 const mid=[620,619,638,633,629,607,647,644][d];
 const size=[102,101,103,100,115,86,87,85][d];
 // Recessed fur backing keeps the temple and jaw closed at oblique views.
 orb(0,2.007,.035,width*.818,.387,.404,fur[d],far?10:22,far?6:12);
 if(rig)for(let j=first+4;j<mesh.length;j+=9)mesh[j]-=10;
 // Cheek and jaw sections. A separate muzzle bulge carries the nose and mouth.
 const rings=[[.01,.001,.001],[.045,.32,.27],[.15,.64,.62],[.31,.81,.85],[.49,.875,.97],[.62,.968,1],[.71,.992,.97],[.8,.91,.88],[.89,.74,.69],[.96,.53,.45],[1,.30,.19]];
 for(const front of [1,-1]){
   const center=front>0?cx:back;
   artGrid(far?12:30,far?8:20,(u,v)=>{
     const [t,k,depth]=through(rings,v),a=(u-.5)*Math.PI,x=sin(a),z=cos(a);
     const muzzle=front===1?.105*Math.exp(-((t-.71)**2*100+x*x*7)):0;
     const py=brow+(chin-brow)*t;
     let half=r*k*.935;
     if(d===4)half*=.946;
     if(d===5&&t>.6)half*=1-.15*(t-.6);
     const blinkY=front>0&&t>.32&&t<.635&&Math.abs(x)<.67?20:0;
     return [width*k*x,high-(high-base)*t,.028+front*(depth*.495*z+muzzle),center-front*half*x,py,x+ (rig?blinkY:0),(rig?-10:0)+.85-1.55*t,front*z]
   },true,d);
   // Each ear has a convex pinna, a tapered outer edge and a furred reverse.
   for(const side of [-1,1]){
     artGrid(far?4:9,far?4:8,(u,v)=>{
       const spread=.013+.987*Math.pow(v,.64);
       const outer=tx+.046*sin(v*3.2),inner=tx-.402*spread;
       const x=side*(inner+(outer-inner)*u);
       const y=ty-.435*v+.026*sin(u*Math.PI)*(1-v);
       const z=.018+front*(.007+.205*Math.pow(v,.71))*sin(u*Math.PI);
       const py=27+(brow+59-27)*v,px=tip+(span-tip-8)*v-(1-u)*v*(span*.66);
       return [x,y,z,center-front*side*px,py,side*.34,(rig?-10:0)+.26,front*.9]
     },true,d)
   }
 }
 // Cheek fur wraps around the seam between the front and rear UV islands.
 for(const side of [-1,1])artGrid(far?4:10,far?7:16,(u,v)=>{
   const [t,k,depth]=through(rings,v),a=(u-.5)*.74;
   const px=mid-size*depth*sin(a)*.49,py=brow+19+(chin-brow-47)*t;
   const calico=d===3&&side>0;
   return [side*(width*k+.006)*cos(a),high-(high-base)*t,.028+.507*depth*sin(a),calico?back+94*depth:px,py,side*cos(a),(rig?-10:0)+.8-1.48*t,sin(a)]
 },true,d);
 // Short whiskers extend outside the cheek contour.
 if(!far)for(const side of [-1,1])for(let i=-1;i<=1;i++){
   const a=[side*width*.43,1.835+i*.028,.513],b=[side*width*1.19,1.813+i*.122,.29];
   quad(a,b,[b[0],b[1]+.004,b[2]],[a[0],a[1]+.009,a[2]],'#fff4e7',[0,rig?-10:0,1])
 }
}
// Sample the curled tail in the profile sheet along its centre line.
// Each landmark includes the available half-width of fur in pixels.
const tailPath=[
 [[680,471,8],[711,477,11],[732,464,17],[751,440,20],[760,415,19],[763,390,10]],
 [[681,488,10],[712,488,12],[741,469,18],[760,434,23],[757,403,20],[744,379,12]],
 [[658,465,10],[682,488,14],[710,493,17],[731,482,18],[748,459,17],[753,441,8]],
 [[660,472,9],[684,491,12],[710,495,16],[733,482,15],[749,462,14],[755,445,8]],
 [[656,506,18],[684,522,24],[710,524,34],[739,521,39],[762,513,32],[786,504,16]],
 [[636,492,11],[662,501,15],[685,505,19],[704,494,17],[721,479,15],[727,464,9]],
 [[669,477,9],[683,495,13],[704,513,14],[728,512,15],[751,488,17],[748,468,10]],
 [[658,477,9],[680,502,13],[704,510,16],[731,514,17],[752,501,17],[762,484,10]]
];
function furTail(d,ch,far){
 const radius=[.113,.137,.09,.105,.163,.105,.102,.109][d],bike=ch===5||ch===7;
 const extent=bike?.65:ch===4?.98:.876;
 // The tangent and two perpendicular axes form a swept tube with a round tip.
 const center=t=>[.202+extent*sin(1.98*t),1.018+(bike?.07:.28)*sin(t*1.57)+.533*t*t,-.315-1.032*t];
 const unit=a=>{const n=Math.hypot(...a);return a.map(x=>x/n)};
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const rings=far?9:20,steps=far?7:14;
 let prev;
 for(let j=0;j<=rings;j++){
   const t=j/rings,p=center(t),q=center(t+.001),dir=unit(q.map((x,i)=>x-p[i]));
   const axis=unit(cross(dir,[0,1,0])),up=cross(axis,dir);
   const [u,v,h]=through(tailPath[d],t);
   const cap=t>.85?Math.asin(Math.min(1,(t-.85)/.15)):0;
   const ring=[];
   for(let i=0;i<=steps;i++){
     const angle=i*TAU/steps;
     const n=axis.map((x,k)=>cos(cap)*(x*cos(angle)+up[k]*sin(angle))+dir[k]*sin(cap));
     const pos=p.map((x,k)=>x+radius*(n[k]-dir[k]*sin(cap)));
     const px=u+h*sin(angle)*t,py=v+h*sin(angle)*(1-t);
     ring.push([...pos,...n,(1666+(px-576)*1.42)/2048,(d*256+8+(py-325)*.93)/2048,-2.25]);
     if(i&&j)mesh.push(...prev[i-1],...prev[i],...ring[i],...prev[i-1],...ring[i],...ring[i-1])
   }
   prev=ring
 }
}
function jacket(d,far){
 const [cx,back,r,chin,brow,span,tip,shoulder]=coatCuts[d];
 const w=driverShape[d][5],rows=[[1.596,.67,.20],[1.465,1.04,.315],[1.30,.94,.316],[1.08,.78,.27],[.92,.71,.25]];
 for(const face of [-1,1])artGrid(far?6:14,6,(u,v)=>{
    const a=(u-.5)*Math.PI,[y,k,depth]=through(rows,v);
    return [w*k*sin(a),y,face*depth*cos(a), (face>0?cx:back)-face*shoulder*.73*k*sin(a),chin+4+v*146,sin(a),.14,face*cos(a)]
 },true,d);
 const fold=(x,t)=>[x*(w+.035+.227*t),1.613-.395*t+.045*cos(10*x)*t+.046*x*x,-.202-.821*t-.15*(1-x*x)-.03*t*cos(10*x)];
 artGrid(far?8:24,far?4:10,(u,t)=>{
    const x=2*u-1;
    return [...fold(x,t),back+x*(shoulder*.64+t*29),chin+4+148*t,.21*x-.31*sin(10*x)*t,.79,-.63]
 },true,d,-2.125);
 if(!far){
   const trim=[gold,silver,'#25edfe',gold,silver,'#ffba79','#e49742',silver][d];
   const strip=(x,t)=>{const p=fold(x,t);p[1]+=.006;p[2]-=.008;return p};
   for(let i=0;i<24;i++){
     const x=i/12-1,z=(i+1)/12-1;
     quad(strip(x,.969),strip(z,.969),strip(z,1.005),strip(x,1.005),trim,[0,.79,-4.63])
   }
 }
}
// Pixel landmarks on the front, side and rear of each factory sheet.
// Front centre, rear centre, half-span, floor, wheel centres, radii, nose,
// tail, belt line, front and rear heights, lower sill and cabin width.
const bodyCuts=[
 [216,1316,185,440,584,942,355,84,449,1077,1.06,1.57,1.55,.28,.86],
 [219,1317,189,448,586,955,355,94,448,1085,1.14,1.775,1.72,.39,.91],
 [229,1310,190,499,611,939,410,88,478,1073,1.25,1.98,1.98,.41,.94],
 [218,1320,187,436,559,981,347,87,431,1113,1.07,1.735,1.71,.38,.93],
 [216,1317,198,480,598,941,375,105,487,1051,1.67,2.30,2.27,.98,1.03],
 [217,1317,150,476,537,975,365,113,422,1091,.91,1.47,1.19,.28,.344],
 [226,1310,195,402,645,932,315,86,478,1051,.69,.86,.93,.14,.716],
 [225,1317,148,459,545,936,314,116,419,1096,.93,1.50,1.14,.43,.42]
];
// Rounded tread shoulders and alternating chevrons rotate with the axle.
function curvedQuad(a,b,c,d,ink,n0,n1,n2,n3){
 vert(a,n0,ink);vert(b,n1,ink);vert(c,n2,ink);vert(a,n0,ink);vert(c,n2,ink);vert(d,n3,ink)
}
function rollingRubber(x,z,r,w,ch,steps,tire=0){
 const heavy=ch===1||ch===2||ch===4,bike=ch===5||ch===7;
 const cuts=bike?[[0,1],[.36,.98],[.68,.924],[.91,.826],[1,.695]]:[[0,1],[.51,1],[.84,.975],[.968,.934],[1,.86]];
 const pt=(a,b,q)=>[x+w*b,r+r*q*cos(a),z+r*q*sin(a)];
 const shoulders=cuts.slice(1).map(([p,u],i)=>Math.atan2((cuts[i][1]-u)*r,(p-cuts[i][0])*w));
 const tiltAt=[0,...shoulders.slice(1).map((angle,i)=>(angle+shoulders[i])*.5),Math.PI/2];
 for(let i=0;i<steps;i++){
   const a=i*TAU/steps,b=(i+1)*TAU/steps,m=(a+b)/2;
   for(const side of [-1,1]){
     for(let j=0;j<4;j++){
       const [p,u]=cuts[j],[q,v]=cuts[j+1],tilt=Math.atan2((u-v)*r,(q-p)*w);
       const norm=[side*sin(tilt),cos(tilt)*cos(m),cos(tilt)*sin(m)];
       const offset=(b-a)*(side===1?.45:0);
       const corner=(s,h,t)=>pt(s+offset+(bike?-.38:.29)*h*(b-a),side*h,t);
       const normalAt=(s,h,t)=>{
         const phi=s+offset+(bike?-.38:.29)*h*(b-a);
         return [side*sin(t),cos(t)*cos(phi),cos(t)*sin(phi)]
       };
       curvedQuad(corner(a,p,u),corner(a,q,v),corner(b,q,v),corner(b,p,u),j===3?'#1c1c29':'#292934',
         normalAt(a,p,tiltAt[j]),normalAt(a,q,tiltAt[j+1]),normalAt(b,q,tiltAt[j+1]),normalAt(b,p,tiltAt[j]));
       if(tire!==1&&j<(tire===2?3:2)){
         const h=tire===2?.037:heavy?.026:.005;
         quad(corner(a,p,u+h),corner(a,q,v+h),corner(a+(b-a)*.24,q,v+h),corner(a+(b-a)*.24,p,u+h),'#11121b',norm)
       }
     }
   }
 }
}
// Body-coloured struts, fork tubes and exhausts use the same rounded joins.
function coachRod(a,b,r,col,n=10){
 if(typeof geometryTier!=="undefined"&&geometryTier)n=Math.max(4,Math.round(n*(geometryTier===2?.55:.79)));
 const axis=b.map((x,i)=>x-a[i]),len=Math.hypot(...axis)||1;
 const [x,y,z]=axis.map(v=>v/len),h=Math.hypot(x,z);
 const u=h>1e-6?[z/h,0,-x/h]:[1,0,0],v=[y*u[2],z*u[0]-x*u[2],-y*u[0]];
 const normal=t=>u.map((val,k)=>val*cos(t)+v[k]*sin(t));
 const edge=(center,t)=>normal(t).map((val,k)=>center[k]+val*r);
 for(let i=0;i<n;i++){
   const t=i*TAU/n,s=(i+1)*TAU/n;
   const left=normal(t),right=normal(s);
   curvedQuad(edge(a,t),edge(b,t),edge(b,s),edge(a,s),col,left,left,right,right)
 }
}
function bikeLegs(d,ch,far){
 const metal=[gold,silver,'#32dff3',gold,silver,'#ffe0a6','#ffab66',silver][d];
 const suit=['#242337','#4f2083','#211e30','#3c2928','#153477','#f7d5b9','#532d25','#191727'][d];
 const boot=['#ae1023','#792dc1','#201a27','#f68414','#1847a3','#d72872','#833a20','#1f2147'][d];
 const relaxed=ch===7;
 for(const side of [-1,1]){
   const hip=[side*.196,1.027,-.16],knee=[side*.384,.81,relaxed?.319:.24],ankle=[side*.414,.49,relaxed?.207:-.117];
   coachRod(hip,knee,.117,suit);coachRod(knee,ankle,.091,boot);
   orb(...knee,.124,.117,.128,metal,10,6);
   orb(knee[0]+side*.053,knee[1],knee[2],.084,.093,.097,boot,10,6);
   orb(ankle[0],ankle[1],ankle[2]+.066,.108,.091,.178,boot,12,6);
   orb(ankle[0],.442,ankle[2]+.078,.107,.036,.174,metal,12,5);
   coachRod([side*.173,.406,ankle[2]],[side*.483,.406,ankle[2]],.031,'#59677d');
   if(!far)orb(ankle[0]+side*.093,.52,ankle[2],.016,.041,.043,metal,8,5)
 }
}
function coach(ch,far,rig,paint,alloy,piping,kit,repaint){
 const [fx,bx,span,bottom,fw,rw,wy,wr,nose,tail,sill,fh,bh,low,w]=bodyCuts[ch];
 const [track,rear,front,radius,width]=runningGear[ch],bike=!track,gt=ch===6;
 const [gy,gz,gr,screen]=cockpit[ch],ink='#16182a',lift=ch===4?.48:0;
 const fleck=[gold,silver,'#14e3ed',gold,'#64c7ff','#ffc795',gold,silver][ch];
 const paintTag=repaint?-2.25-repaint*.0625:-2.25;
 const endZ=gt?1.47:bike?1.06:ch===2?1.4:1.54;
 const rearZ=gt?1.37:bike?1.14:ch===2?1.41:1.54;
 const cap=[1.11,1.17,1.27,1.08,1.76,1.32,.79,1.21][ch];
 const bed=[1.03,1.13,1.4,1.38,1.73,1.07,.84,1.08][ch];
 // Sculpted nose and tail taper towards the raised cowl. The painted
 // headlights, grilles, fenders and exhausts follow each curved section.
 for(const dir of [1,-1]){
   const frontView=dir===1,mid=frontView?fx:bx;
   const top=frontView?cap:bed,full=frontView?fh:bh;
   const extent=frontView?endZ:rearZ;
   const baseY=ch===4?.82:bike?.51:low;
   const half=bike?(frontView?.347:ch===7?.48:.30):gt?(frontView?.726:.748):ch===4?w*.91:ch===0?w*1.111:w*1.035;
   const pixWide=ch===0?span*.924:ch===1||ch===2||ch===3?span*.967:ch===4?span*.727:bike?(ch===7?132:118):gt?155:span*(w/(track+width));
   const py=[112,87,94,89,28,32,95,4][ch];
   const pixelY=y=>gt?bottom-(frontView?142:192)*y/full:bottom-(bottom-py)*y/full;
   const radii=frontView?[.90,1,.995,.946,.857]:[.91,.996,1,.976,.898];
   const zAt=(t,x)=>extent-.165*x*x-(frontView?.18:.115)*t*t-.055*(1-t)**3;
   const shape=(x,t)=>{
     const index=Math.min(3,Math.floor(t*4)),k=radii[index]+(radii[index+1]-radii[index])*(t*4-index),y=baseY+(top-baseY)*t;
     return [half*k*x,y-.048*x*x*t,dir*zAt(t,x),mid-dir*pixWide*x*k,pixelY(y),x*.46,.05+.38*t,dir]
   };
   artGrid(far?8:18,far?4:9,(u,v)=>shape(u*2-1,v),false,ch,paintTag);
   // Continue the grille and bumper around the outside of each wheel well.
   if(ch===0){
     for(const side of [-1,1])artGrid(far?3:8,far?4:10,(u,v)=>{
       const p=shape(side,v),sweep=sin(u*Math.PI*.5),outer=track+width+.009;
       const bulge=(ch===0?.09:.046)*sin(Math.PI*v);
       const x=p[0]*(1-sweep)+side*(outer+bulge-.092*v*v)*sweep;
       const y=p[1]+sweep*(.021-.104*v*v);
       const stop=Math.max(frontView?front:-rear,.9)+radius*(1.16-.51*v);
       const z=p[2]*(1-u)+dir*(stop+.012*sin(Math.PI*u))*u;
       return [x,y,z,mid-dir*side*Math.min(span*.967,Math.abs(p[3]-mid)+.149*span*sweep),p[4]+v*v*12*sweep,side*sweep,v*.4,dir*(1-.76*u)]
     },false,ch,paintTag)
   }
   // Sloping deck connects each end to the open cockpit.
   const inner=frontView?(gt?.41:bike?.43:screen):bike?.55:gt?.48:.525;
   const deck=(u,t)=>{
     const x=u*2-1,a=shape(x,1),s=frontView?1:-1;
     const endWidth=bike?.235:gt?.44:w*.865;
     return [a[0]*(1-t)+endWidth*x*t,a[1]+t*(frontView?.078:.018)+.045*sin(Math.PI*t),a[2]*(1-t)+s*inner*t,
       a[3]+dir*pixWide*x*.19*t,pixelY(top)-t*(gt?(frontView?29:18):27),.3*x,1,dir*.33]
   };
   artGrid(far?6:14,5,deck,false,ch,paintTag);
   if(!bike)for(const side of [-1,1]){
     // Follow the actual deck boundary. Round the return into the doors.
     const edge=t=>deck(side>0?1:0,t);
     const join=(p,q,t,bow)=>[
       p[0]+(q[0]-p[0])*t+side*bow*sin(Math.PI*t),
       p[1]+(q[1]-p[1])*t+.012*sin(Math.PI*t),
       p[2]+(q[2]-p[2])*t,
       p[3]+dir*side*span*.048*t,p[4]+13*t,
       side*(.32+.68*t),1-t,dir*.23
     ];
     artGrid(5,far?2:4,(u,v)=>{
       const p=edge(u);
       return join(p,flank(side,p[2],1),v,.031)
     },false,ch,paintTag);
     // Roll the cut edge into a recessed dashboard or seat back.
     artGrid(far?3:7,2,(u,v)=>{
       const p=deck(side>0?.5+u*.5:.5-u*.5,1);
       return [p[0]*(1-.07*v),p[1]+(sill-.12-p[1])*v,p[2]-dir*.044*v,
         p[3],p[4]+12*v,.23*side,.22,-dir]
     },false,ch,paintTag);
     const corner=edge(0);
     artGrid(far?4:9,far?2:4,(v,u)=>{
       const p=shape(side,v),q=flank(side,corner[2],v);
       const r=join(p,q,u,.031);
       r[2]+=dir*.047*sin(Math.PI*u)*(1-v);
       r[5]=side*(.46+.54*u);r[6]=.09;r[7]=dir*(1-u);
       return r
     },false,ch,paintTag)
   }
   // Split the windscreen and rear window from the deck. Preserve a clear
   // sightline to the rider above the lower edge of the glass.
   if(!bike&&!gt){
     const start=frontView?screen:ch===2?1.32:ch===3?1.18:.56;
     const high=Math.min(full,frontView?gy+.055:1.49+lift);
     const bottomY=top+(frontView?.05:0);
     if(ch===0&&frontView){
       // Clear open-cab screen with a curved brass surround.
       const post=(u,v)=>[(u-.5)*1.274*(1-.085*v),bottomY+v*(.312-.168*(u-.5)**2),start-.126*v-.164*(u-.5)**2];
       for(let j=0;j<12;j++)coachRod(post(j/12,1),post((j+1)/12,1),.021,gold,7);
       for(const side of [0,1])coachRod(post(side,0),post(side,1),.025,gold,8)
     }else if(high>bottomY&&!(ch===2&&!frontView))artGrid(12,5,(u,t)=>{
       const x=u*2-1,y=bottomY+(high-bottomY)*t;
       const k=(ch===0?.76:.87)-.08*t;
       return [x*w*k,y,dir*(start-.11*t-.066*x*x),mid-dir*pixWide*k*x,pixelY(y),x*.28,.22,dir]
     },false,ch,paintTag)
   }
 }
 const panelInk=['#7f1625','#422171','#145165','#79451e','#163b78','#982553','#81331b','#211c35'][ch];
 function flank(side,z,v){
   const near=Math.min(1,Math.abs(z)/1.32);
   const ht=sill+(z>0?cap-sill:bed-sill)*near;
   const arc=radius**2-Math.min((z-front)**2,(z-rear)**2);
   const floor=Math.min(ht-.034,Math.max(low,arc>0?radius+Math.sqrt(arc)-.043:low));
   const y=floor+(ht-floor)*v;
   const x=w*(.91+.086*sin(v*Math.PI)-.07*near**4);
   const sx=fw+(front-z)/(front-rear)*(rw-fw);
   const sy=wy+(radius-y)*wr/radius;
   return [side*x,y,z,Math.max(nose+5,Math.min(tail-5,sx)),Math.max(18,sy),side,.28*(v-.42),z*.15]
 }
 // Continuous side panels shaped around the suspension. Tire pictures never
 // stay fixed on the body. Each wheel below has its own spinning UV disc.
 for(const side of [-1,1]){

   const end=bike?1.04:endZ-.345,back=bike?1.04:rearZ-.28;
   artGrid(far?16:38,far?4:9,(u,v)=>flank(side,end-u*(back+end),v),false,ch,paintTag);
   if(!bike){
     const fore=gt?.41:screen,aft=gt?.48:.525;
     artGrid(far?6:14,3,(u,v)=>{
       const z=fore-(fore+aft)*u,p=flank(side,z,1);
       const rise=(cap+.03-sill)*(1-u)+(bed-.03-sill)*u;
       return [p[0]*(1-v)+side*w*.78*v,p[1]*(1-v)+(sill+rise)*v+.022*sin(Math.PI*v),z,
         p[3],p[4]+v*8,side*(1-v),.35+v,0]
     },false,ch,paintTag)
   }
   if(!bike&&!gt&&ch!==4){
     for(const z of [front,rear])artGrid(far?9:18,4,(u,v)=>{
       const a=.062+u*(Math.PI-.124),r=radius+.056+.055*sin(v*Math.PI)-.027*v**4;
       return [side*(w*.8+(track+width-w*.8)*v),radius+r*sin(a),z+r*cos(a),
         (z>0?fw:rw)-(wr+9)*cos(a),wy-(wr+[12,10,15,11][ch]+10*v)*sin(a),side*v,sin(a),cos(a)]
     },false,ch,paintTag)
   }
   if(bike&&side===-1)continue;
   for(const z of [front,rear]){
     const first=mesh.length;
     for(const sign of bike?[-1,1]:[side]){
       artGrid(far?12:28,2,(u,t)=>{
         const a=u*TAU,k=t*(bike?.747:.868);
         return [side*track+sign*(width+.004+.013*(1-t)),radius+radius*k*cos(a),z+radius*k*sin(a),
          (z>0?fw:rw)-wr*t*.913*sin(a),wy-wr*t*.913*cos(a),sign,.14*cos(a),.14*sin(a)]
       },false,ch)
     }
     if(rig)for(let j=first+4;j<mesh.length;j+=9)mesh[j]+=10
   }
 }
 // A closed undertray, recessed inner doors and wheel housings.
 const shellW=bike?.205:gt?.455:w*.795,base=low+.028,upper=bike?.88:sill-.045;
 block(0,(base+upper)/2,0,shellW,(upper-base)/2,bike?.75:1.286,panelInk,.94);
 block(0,base,0,shellW,.032,bike?.68:1.28,ink,.92);
 if(!bike){
   for(const side of [-1,1])for(const z of [front,rear]){
     const outer=track-width;
     block(side*(outer-.065),radius+.097,z,.047,radius*.76,radius*.86,ink,.88);
     if(!gt)block(side*(outer-.016),sill-.164,z,.083,.125,radius*.745,panelInk,.92)
   }
   for(const dir of [-1,1]){
     const top=dir>0?cap:bed,end=dir>0?endZ:rearZ;
     if(ch!==0&&!gt)for(const side of [-1,1]){
        const a=side*w*.796;
        orb(a,(base+top)*.5,dir*(end-.312),w*.114,(top-base)*.458,.196,panelInk,far?6:14,far?4:8)
     }
     block(0,(base+top)/2-.03,dir*(end-.36),w*.824,(top-base)*.46,.17,panelInk,.97)
   }
 }
 block(0,1.00+lift,-.24,bike?.22:.355,.079,bike?.42:.34,ink,.87);
 if(!bike){
   for(const side of [-1,1]){
     block(side*w*.805,.5*(low+sill),0,.046,(sill-low)*.46,1.23,panelInk,.96);
     if(!gt){
       block(side*w*.898,sill,0,.03,.016,.77,fleck);
       if(!far){
         coachRod([side*w*.83,sill-.012,screen],[side*w*1.036,sill+.134,screen],.023,fleck);
         orb(side*w*1.049,sill+.143,screen,.106,.069,.068,paint,12,7);
         orb(side*w*1.049,sill+.144,screen-.049,.082,.049,.024,'#bcdce5',10,6)
       }
     }
   }
 }
 // Cockpit lining connects the steering column and seat to the cowl.
 if(!bike){
   block(0,sill-.055,.018,w*.793,.038,.614,ink,.92);
   for(const side of [-1,1]){
     block(side*w*.794,sill-.016,0,w*.113,.026,.64,paint,.83);
     block(side*w*.842,sill+.009,0,.018,.009,.62,fleck)
   }
 }else{
   orb(0,.99,.31,.285,.206,.343,paint,14,7);
   orb(0,.93,-.241,.241,.116,.437,ink,14,7)
 }
 if(!bike&&!gt&&!far&&ch!==4){
   const tipZ=ch===4?-1.561:gt?-1.409:ch===2?-1.408:-1.563;
   const tipY=ch===4?.914:gt?.484:ch===0?.264:low+.031;
   const tipX=[.116,.515,.534,.558,.458,.0,.192,0][ch];
   for(const side of [-1,1]){
     const x=side*tipX,pipe=gt?.093:.071;
     coachRod([x,tipY,tipZ+.222],[x,tipY,tipZ],pipe,silver,14);
     orb(x,tipY,tipZ,pipe,pipe,.015,fleck,16,6);
     orb(x,tipY,tipZ-.009,pipe*.791,pipe*.791,.016,ink,16,6)
   }
   if(ch===0){
     for(const dir of [-1,1]){
       const post=u=>[u*.908,.346+.034*u*u,dir*(1.556-.153*u*u)];
       for(let i=-7;i<7;i++)coachRod(post(i/7),post((i+1)/7),.037,silver,8);
       for(const side of [-1,1]){
         const [x,y,z]=post(side*.61);
         orb(x,y,z,.053,.112,.057,gold,10,7)
       }
     }
   }
 }
 if(ch===1||ch===2||ch===3){
   // Raised lamp lenses wrap the outer corners of the tailgate.
   for(const side of [-1,1]){
     const x=side*w*.904,y=bed-(ch===3?.32:.204),z=rearZ-.137;
     const h=ch===3?.19:ch===1?.159:.092,b=ch===2?.122:.066;
     orb(x,y,z,b+.012,h+.015,.066,ink,12,7);
     orb(x,y,z-.022,b,h,.061,'#ec1837',12,7);
     if(!far)orb(x,y+.014,z-.073,b*.55,h*.70,.018,'#ff9b70',10,6)
   }
 }
 if(gt){
   for(const z of [front,rear])for(const side of [-1,1]){
     coachRod([side*.4,.278,z-.184],[side*.92,.405,z],.03,silver);
     coachRod([side*.4,.427,z+.186],[side*.92,.405,z],.027,ink)
   }
   for(const side of [-1,1]){
     block(side*.62,.972,-1.12,.047,.214,.04,fleck);
     block(side*.89,1.14,-1.14,.043,.135,.176,fleck,.87)
   }
   block(0,1.145,-1.16,.87,.049,.168,paint);
   artGrid(10,2,(u,v)=>[(u-.5)*1.71,1.09+.109*v,-1.357,1174+u*272,142-v*28,0,.08,-1],false,ch,paintTag);
   block(0,1.135,-1.337,.86,.032,.016,fleck)
 }
 if(ch===2){
   for(const side of [-1,1]){
     const p=[side*.705,1.218,-1.175],q=[side*.68,1.54,-.71],r=[side*.68,1.54,.444];
     coachRod(p,q,.041,ink);coachRod(q,r,.042,ink);coachRod(r,[side*.707,1.2,.795],.038,ink)
   }
   orb(0,1.10,-1.422,.436,.44,.103,ink,16,8);
   artGrid(20,3,(u,t)=>[.428*t*cos(u*TAU),1.10+.428*t*sin(u*TAU),-1.54+.02*t,
      bx+91*t*cos(u*TAU),269-91*t*sin(u*TAU),0,0,-1],false,ch)
 }
 if(ch===4){
   for(const z of [front,rear]){
     coachRod([-1.12,.712,z],[1.12,.712,z],.09,'#4b566f');
     orb(0,.707,z,.194,.156,.157,'#46546e',12,8);
     for(const side of [-1,1]){
       coachRod([side*.32,1.36,z],[side*.794,.699,z],.059,silver);
       if(!far)for(let i=0;i<24;i++){
         const p=t=>[side*(.745+.112*cos(t*TAU/6)),.77+.013*t,z+.112*sin(t*TAU/6)];
         coachRod(p(i),p(i+1),.018,'#259af6',5)
       }
     }
   }
   if(far)for(const side of [-1,1])for(const z of [front,rear])for(let i=0;i<6;i++)
      block(side*.745,.77+i*.063,z,.082,.024,.084,i%2?fleck:silver)
 }
 if(bike){
   for(const side of [-1,1]){
     coachRod([side*.182,radius,front],[side*.182,1.245,.754],.043,silver);
     coachRod([side*.293,.529,.134],[side*.293,.601,-.985],.056,silver);
     if(ch===7)block(side*.283,.741,-.72,.083,.16,.27,panelInk,.89)
   }
 }
 if(!far){
   steeringAssembly(ch,rig,piping);
   if(kit.stripe)for(const side of [-1,1]){
     const x=side*(kit.stripe===1?.099:.264);
     block(x,cap+.079,screen+.144,.046,.017,.21,piping)
   }
 }
}
function kartPaint(ch,driver,custom){
 if(custom&&bodyColors[garageKit(ch).primary])return bodyColors[garageKit(ch).primary];
 return custom&&tour.paint?['','#13dece','#ffbe30','#c582ff'][tour.paint]:ch===6&&driver>=0?paints[driver]:paints[ch]
}
function chassis(ch, far,rig=false,custom=false,driver=-1) {
  const paint=kartPaint(ch,driver,custom), glass='#294b62', beam='#475169';
  const [track,rear,front,radius,width]=runningGear[ch],screen=cockpit[ch][3];
  const sides=[-1,1], bike=track===0;
  const kit=custom?garageKit(ch):{},alloy=[silver,gold,'#1c2644','#71fff0','#ff66cc'][kit.rim]||silver;
  const piping=[silver,'#ff5079','#ffce53','#5ffff1','#a185ff'][kit.trim]||silver;
  const ball=(x,y,z,w,h,l,color)=>orb(x,y,z,w,h,l,color,far?8:16,far?4:8);
  const wheel=(x,z)=>{
    const round=painted&&!legacyPreview&&!far;
    const first=mesh.length,segments=far?(geometryTier?10:16):round?(geometryTier?24:36):32;
    if(round)rollingRubber(x,z,radius,width,ch,segments,kit.tire);
    const rim=(side,r,a)=>[x+side*width,radius+r*cos(a),z+r*sin(a)];
    for(let i=0;i<segments;i++){
      const a=i*TAU/segments,b=(i+1)*TAU/segments;
      const treadNormal=[0,cos((a+b)/2),sin((a+b)/2)];
      if(far){
        const left=[0,cos(a),sin(a)],right=[0,cos(b),sin(b)];
        curvedQuad(rim(-1,radius,a),rim(1,radius,a),rim(1,radius,b),rim(-1,radius,b),dark,left,left,right,right)
      }
      else if(!round)for(const side of sides){
        const toe=a+(b-a)*.32;
        quad(rim(side,radius,a),rim(0,radius,toe),rim(0,radius,b),rim(side,radius,b),'#292939',treadNormal);
        quad(rim(side,radius,a),rim(0,radius,a),rim(0,radius,toe),rim(side,radius,a+(b-a)*.18),'#111322',treadNormal);
      }
      for(const side of sides){
        const band=(outer,inner,color)=>quad(rim(side,outer*radius,a),rim(side,outer*radius,b),rim(side,inner*radius,b),rim(side,inner*radius,a),color,[side,0,0]);
        if(far)band(1,.64,dark);else if(round)band(bike?.707:.87,.64,dark);else{band(1,.9,'#202134');band(.90,.86,i%6===0?piping:'#424250');band(.86,.64,dark)}band(.64,.53,alloy);band(.53,.19,Math.floor(i*([16,12,10,20][kit.rim]||16)/segments)%2?beam:alloy);band(.19,0,piping);
      }
    }
    if(rig)for(let j=first+4;j<mesh.length;j+=9)mesh[j]+=10;
  };
  for(const z of [rear,front])for(const side of bike?[0]:sides)wheel(side*track,z);
  const lamp=(x,y,z,w,h)=>block(x,y,z,w,h,.035,z>0?'#fff2cb':'#ff474b');
  const bumper=(y,z,w)=>block(0,y,z,w,.065,.09,silver,.94);
  const windscreen=(y,w,h)=>{block(0,y,screen,w,h,.046,glass,.87);block(0,y+h,screen,w*.88,.018,.048,silver)};
  if(!far&&!rig)orb(0,.018,0,bike?.58:track+width,.012,1.65,'#383649',10,2);
  if(painted&&!legacyPreview){
    coach(ch,far,rig,paint,alloy,piping,kit,custom?tour.paint:0);return
  }
  switch(ch){
    case 0: // Rounded cabriolet with separate wings and a domed engine lid.
      ball(0,.66,0,.84,.46,1.49,paint);
      for(const side of sides){
        for(const z of [front,rear])ball(side*.77,.62,z,.31,.27,.52,paint);
        ball(side*.67,.78,1.26,.15,.14,.08,white);
        lamp(side*.67,.70,-1.28,.10,.07);
        block(side*.89,.43,0,.12,.044,.43,silver);
      }
      ball(0,.84,-.87,.62,.29,.60,paint);windscreen(1.14,.57,.22);
      bumper(.43,-1.39,.69);bumper(.43,1.39,.69);break;
    case 1: // Separate pickup bed with exposed floor, rails and tailgate.
      block(0,.64,0,.88,.20,1.56,paint);block(0,.94,1.125,.85,.15,.375,paint,.93);
      windscreen(1.30,.75,.25);block(0,1.60,-.28,.81,.055,.10,paint);
      for(const side of sides){
        block(side*.75,1.60,.32,.054,.055,.57,paint);block(side*.73,1.37,screen,.04,.24,.05,paint);
        block(side*.72,1.31,-.24,.06,.27,.06,paint);
        block(side*.82,.97,-.91,.075,.23,.61,paint);
        lamp(side*.75,.91,-1.55,.078,.16);lamp(side*.66,.96,1.50,.16,.07);
      }
      block(0,.856,-.89,.72,.035,.57,beam);block(0,.98,-1.51,.76,.18,.05,paint);bumper(.49,-1.57,.88);break;
    case 2: // Short trail 4×4, flat hood, external cage and rear spare.
      block(0,.70,0,.81,.23,1.23,paint);block(0,.99,.997,.69,.15,.293,paint);
      windscreen(1.36,.64,.24);
      for(const side of sides){
        for(const z of [front,rear])block(side*.89,.99,z,.27,.06,.41,paint);
        block(side*.67,1.36,-.72,.055,.42,.06,beam);block(side*.67,1.74,.07,.055,.05,.82,beam);block(side*.66,1.48,screen,.047,.26,.047,beam);
        ball(side*.57,1.02,1.28,.13,.13,.045,white);lamp(side*.66,.81,-1.23,.10,.08);
      }
      for(let i=-2;i<=2;i++)block(i*.12,.94,1.30,.027,.12,.025,dark);
      ball(0,1.04,-1.31,.42,.42,.16,dark);ball(0,1.04,-1.47,.22,.22,.035,silver);break;
    case 3: // Long estate roof, quarter windows and vertical tail lamps.
      block(0,.70,0,.91,.23,1.55,paint,.96);block(0,1.19,-.92,.79,.27,.35,glass,.88);windscreen(1.21,.73,.25);
      block(0,1.49,-.90,.74,.07,.37,paint,.95);
      for(const side of sides){
        block(side*.73,1.49,.15,.06,.055,.77,paint);block(side*.72,1.23,screen,.045,.255,.05,paint);for(const z of [-1.17,-.66,.15])block(side*.75,1.20,z,.045,.26,.05,paint);
        block(side*.55,1.60,-.35,.032,.034,.72,silver);
        lamp(side*.74,.90,-1.53,.09,.18);lamp(side*.69,.87,1.52,.17,.063);
      }
      bumper(.51,-1.53,.82);break;
    case 4: // Lifted body over exposed axles and ladder rails.
      for(const z of [rear,front])block(0,.71,z,1.11,.10,.09,beam);
      for(const side of sides){
        block(side*.43,.94,0,.09,.16,1.18,silver);block(side*.66,1.14,0,.075,.11,1.29,beam);
        block(side*.73,1.63,-.89,.07,.20,.45,paint);lamp(side*.62,1.40,-1.34,.11,.07);
      }
      block(0,1.34,0,.79,.18,1.32,paint,.92);block(0,1.58,1.015,.72,.10,.265,paint);
      windscreen(1.77,.58,.16);block(0,1.55,-1.29,.70,.15,.055,paint);break;
    case 5: // Sport bike with a narrow waist, swept tail and front fairing.
      ball(0,.64,.02,.32,.39,.74,beam);ball(0,.91,.40,.39,.32,.55,paint);
      ball(0,1.17,.87,.34,.28,.28,paint);windscreen(1.42,.23,.13);
      block(0,1.02,-.69,.26,.09,.46,paint,.70);
      for(const side of sides){block(side*.15,.72,.99,.042,.29,.057,silver);lamp(side*.14,1.21,1.12,.09,.044)}
      lamp(0,1.04,-1.13,.15,.045);break;
    case 6:{ // Open-wheel kart. Preserve axle, tire, grip and suspension anchors.
      const metal=kit.trim?piping:driver===1?silver:gold;
      const light=driver===1?'#87fcff':'#fff8bc';
      const panel=(s,a,b,c,d,col,n=[0,.38,.92])=>quad(...[a,b,c,d].map(([x,y,z])=>[s*x,y,z]),col,[s*n[0],n[1],n[2]]);
      ball(0,.579,-.12,.699,.321,1.42,paint);
      block(0,.29,.03,.66,.078,1.39,dark);
      // Each station gives depth, half width, centre height and shoulder height.
      const stations=[[-1.37,.61,.93,.77],[-.58,.65,1.03,.86],[.48,.685,.99,.86],[.88,.68,1.06,.78],[1.19,.66,.932,.67],[1.52,.55,.649,.49],[1.64,.24,.47,.41]];
      for(const s of sides){
        for(let i=1;i<stations.length;i++){
          const section=([z,w,y,e],u)=>[w*u,y-(y-e)*u*u,z];
          const a=stations[i-1],b=stations[i];
          for(let j=0;j<6;j++){
            const u=j/6,v=(j+1)/6;
            panel(s,section(a,u),section(a,v),section(b,v),section(b,u),j===2?metal:paint,[u*.61,.83,i>3?.51:.06])
          }
          panel(s,section(a,1),section(b,1),[b[1],.29,b[0]],[a[1],.29,a[0]],paint,[1,.1,.08])
        }
        // Recessed intake, two-tone headlamp housing and angular lower splitter.
        panel(s,[.17,.41,1.65],[.605,.53,1.57],[.62,.255,1.55],[.19,.25,1.64],dark);
        panel(s,[.18,.51,1.645],[.68,.749,1.435],[.62,.47,1.59],[.21,.397,1.66],metal);
        panel(s,[.232,.515,1.662],[.617,.689,1.51],[.579,.551,1.597],[.239,.461,1.676],light);
        panel(s,[0,.267,1.67],[.83,.213,1.6],[.736,.14,1.589],[0,.184,1.678],metal);
        panel(s,[.61,.24,1.6],[.83,.213,1.6],[.716,.414,1.54],[.62,.47,1.59],paint);
        block(s*.699,.48,0,.053,.06,.70,metal);
        block(s*.49,.896,-1.18,.046,.24,.063,beam);
        block(s*.893,1.142,-1.212,.038,.118,.217,paint,.79);
        panel(s,[0,.92,-1.394],[.64,.835,-1.394],[.64,.41,-1.394],[0,.31,-1.394],dark,[0,0,-1]);
        panel(s,[.037,.59,-1.535],[.62,.75,-1.535],[.52,.617,-1.535],[.17,.50,-1.535],driver===1?'#ed97ff':'#ff3924',[0,0,-1]);
        panel(s,[0,1.215,-1.39],[.26,1.215,-1.39],[.04,.72,-1.48],[0,.68,-1.48],metal,[0,.12,-1])
      }
      block(0,1.141,-1.195,.897,.057,.172,paint);
      block(0,1.085,-1.37,.878,.016,.014,metal);
      if(!far){
        // Paw crest follows the slope of the bonnet.
        const badge=(x,y,z,w,h,l,c)=>{
          const first=mesh.length;orb(x,y,z,w,h,l,c,16,8);
          for(let j=first;j<mesh.length;j+=9){
            const v=mesh[j+1]-.869,u=mesh[j+2]-1.309;
            mesh[j+1]=.869+.746*v-.666*u;mesh[j+2]=1.309+.666*v+.746*u
          }
        };
        badge(0,.869,1.309,.20,.039,.20,metal);
        badge(0,.897,1.309,.177,.028,.177,paint);
        badge(0,.932,1.36,.088,.021,.067,metal);
        for(const i of [-1.5,-.5,.5,1.5])badge(.073*i,.934,1.22+Math.abs(i)*.032,.029,.025,.039,metal)
      }
      break
    }
    case 7: // Cruiser with a teardrop tank, saddle bags and high handlebars.
      ball(0,.68,0,.31,.28,.59,silver);ball(0,1.02,.36,.32,.21,.48,paint);
      for(const side of sides){
        block(side*.32,.78,-.75,.17,.25,.38,paint,.88);
        block(side*.21,.83,.99,.045,.40,.062,silver);

        block(side*.38,.49,-.35,.067,.07,.68,silver);
      }
      ball(0,1.21,.96,.14,.15,.10,white);lamp(0,.93,-1.19,.12,.064);break;
  }
  // Factory badges are part of the near mesh only. Coordinates follow the body,
  // independent of the wheel spin and suspension tags.
  if(!far){
    const ink='#181a30',ice='#66edff',ruby='#ff3689';
    const jewel=(x,y,z,r,c)=>orb(x,y,z,r,r,r*.23,c,12,6);
    const plate=(x,y,z,r,c,points)=>{
      const norm=[0,0,Math.sign(z)],v=([u,w])=>[x+r*u,y+r*w,z];
      for(let i=1;i<points.length-1;i++)for(const p of [points[0],points[i],points[i+1]])vert(v(p),norm,c)
    };
    const star=(x,y,z,r,c)=>{
      for(let i=0;i<8;i++){
        const a=i*TAU/8,b=a+TAU/16,d=a-TAU/16,l=i%2?.64:1;
        plate(x,y,z,r,c,[[0,0],[.34*cos(d),.34*sin(d)],[l*cos(a),l*sin(a)],[.34*cos(b),.34*sin(b)]])
      }
    };
    const heart=(y,z,r,c)=>{
      for(const side of sides)jewel(side*r*.41,y+r*.26,z,r*.51,c);
      plate(0,y,z+Math.sign(z)*.012,r,c,[[-.87,.04],[.87,.04],[0,-.91]])
    };
    if(ch===0){
      for(const side of sides){
        jewel(side*.53,.81,1.36,.175,gold);jewel(side*.53,.81,1.392,.135,'#fff6ce');
        jewel(side*.57,.81,-1.34,.135,gold);jewel(side*.57,.81,-1.366,.103,'#ff293a');
        for(let i=0;i<3;i++)block(side*.15,.842+i*.057,-1.468+i*.012,.096,.012,.014,ink)
      }
      bumper(.51,-1.49,.79);star(0,.70,-1.516,.118,gold)
    }else if(ch===1){
      for(const side of sides){
        block(side*.64,1.23,-.94,.035,.036,.46,silver);
        for(const z of [-.50,-1.38])block(side*.64,1.16,z,.032,.104,.034,silver);
        block(side*.77,.97,-1.578,.065,.152,.024,'#ff344e')
      }
      for(const z of [-1.58,1.58]){
        jewel(0,.948,z,.155,silver);jewel(.056,.997,z+Math.sign(z)*.032,.133,z<0?paint:ink)
      }
    }else if(ch===2){
      jewel(0,1.04,-1.49,.346,'#1cdcea');jewel(0,1.04,-1.504,.319,ink);
      plate(0,1.04,-1.59,.275,ice,[[.34,1],[-.72,-.1],[.17,-.1]]);
      plate(0,1.04,-1.59,.275,ice,[[-.34,-1],[.72,.1],[-.17,.1]]);
      for(const side of sides){jewel(side*.26,.82,1.337,.141,ink);jewel(side*.26,.82,1.362,.113,'#ffd442')}
    }else if(ch===3){
      for(const side of sides){
        block(side*.115,1.565,-.9,.071,.008,.35,ink);
        block(side*.765,.89,-1.573,.042,.192,.019,'#ff5338');
        jewel(side*.091,.84,-1.564,.074,gold)
      }
      orb(0,.787,-1.594,.062,.113,.036,ink,10,6);
      for(let i=0;i<3;i++)block(0,.735+i*.05,-1.633,.052,.009,.007,gold)
    }else if(ch===4){
      for(const side of sides){
        block(side*.62,1.71,-.71,.045,.213,.044,silver);
        for(const x of [.17,.49]){
          jewel(side*x,1.928,-.695,.139,ink);jewel(side*x,1.928,-.665,.105,ice);
          jewel(side*x,1.928,-.72,.101,'#1976bc')
        }
        for(let i=0;i<3;i++){
          let x=side*(.19+.141*i),y=1.73-i*.062;
          plate(x,y,-1.352,.26,i===1?'#439bff':ice,[[0,-.48],[side*.57,.91],[side*.68,.26],[side*.35,-.44]])
        }
      }
      block(0,1.816,-.71,.662,.043,.05,beam);star(0,1.534,-1.37,.128,silver)
    }else if(ch===5){
      heart(1.19,1.155,.15,gold);heart(1.19,1.177,.108,ruby);
      heart(1.025,-1.16,.094,'#ff539e');
      for(const side of sides){jewel(side*.18,.829,-1.166,.092,gold);jewel(side*.18,.829,-1.186,.071,ink)}
    }else if(ch===6){
      for(const side of sides){
        jewel(side*.21,.715,-1.542,.134,gold);jewel(side*.21,.715,-1.57,.099,ink);
        jewel(side*.21,.715,-1.59,.052,ice)
      }
    }else if(ch===7){
      for(const side of sides){
        block(side*.32,.851,-1.14,.14,.024,.022,silver);
        block(side*.32,.755,-1.15,.023,.123,.016,gold);
        jewel(side*.19,1.15,1.038,.052,'#ffad27')
      }
      star(0,.8,-1.253,.11,silver);jewel(0,1.21,1.058,.152,silver);jewel(0,1.21,1.091,.124,'#fff3be')
    }
  }
  if(!far){
    for(const sign of sides){
      if(!bike){
        block(sign*track*.72,radius*.88,rear,.30,.043,.06,beam);
        for(let j=0;j<5;j++)block(sign*track*.73,radius*.72+j*.058,rear,.065,.016,.07,j%2?gold:silver);
        block(sign*.57,.35,-1.26,.11,.085,.22,beam);
        block(sign*.57,.35,-1.49,.088,.064,.014,dark);
      }
      block(sign*(bike?.16:.50),bike?.92:.68,-1.38,bike?.06:.16,.029,.027,'#ff4146');
    }
  }
  if(!far){
    const lift=ch===4?.48:0;
    // Seat stitching and illuminated instrument cluster behind the grips.
    const [gy,gz]=cockpit[ch],dash=bike?.14:.31;
    block(0,gy-.05,gz+.21,dash,.095,.063,'#101c31',.85);
    for(let j=-3;j<=3;j++)block(j*dash*.235,gy-.04,gz+.14,dash*.078,.025+.005*j,.01,j<2?'#41fffe':'#ffbc43');
    for(let j=-2;j<=2;j++)block(j*(bike?.06:.12),1.04+lift,-.418,.012,.216,.008,piping);
    block(0,.95+lift,-.31,bike?.2:.39,.38,.10,'#18233b',.88);
    for(const side of sides){
      block(side*(bike?.19:.35),1.05+lift,-.21,.045,.26,.10,piping,.76);
      block(side*(bike?.32:.78),.70+lift,-.08,.042,.036,.73,piping);
      const mount=bike?.75:screen;
      block(side*(bike?.33:.74),1.08+lift,mount,.09,.036,.031,beam);
      block(side*(bike?.25:.67),.97+lift,mount,.036,.15,.042,beam);
      block(side*(bike?.40:.86),1.16+lift,mount,.105,.06,.078,paint,.86);
      block(side*(bike?.40:.86),1.16+lift,mount-.082,.084,.042,.008,'#a4ddec');
      const ax=side*(bike?.25:.57),ay=bike?.54:.35;
      ball(ax,ay,-1.48,.108,.103,.055,alloy);
      ball(ax,ay,-1.53,.076,.071,.022,dark);
      block(side*(bike?.13:.5),.82+lift,-1.39,bike?.085:.18,.028,.03,'#ff343b');
      if(!bike&&ch!==6){
        block(side*.66,.78+lift,1.34,.18,.063,.07,'#fff5cc',.8);
        for(let j=0;j<3;j++)block(side*(.54+.12*j),.78+lift,1.415,.012,.05,.007,alloy);
      }
    }
    steeringAssembly(ch,rig,piping);
    if(kit.stripe)for(const side of sides){
      const x=side*(kit.stripe===1?.095:.29);
      block(x,.75+lift,-1.421,kit.stripe===1?.064:.044,.17,.014,piping);
      block(x,.96+lift,1.01,.052,.017,.33,piping)
    }
  }
  if(bike&&far)block(0,cockpit[ch][0],cockpit[ch][1],cockpit[ch][2],.033,.045,beam);
  block(0,ch===4?1.59:1.00,-.25,bike?.23:.36,.08,bike?.40:.30,dark,.87);
}
// Shape controls in vehicle metres. Separate ear roots, cheek span, brow and chest
// so the driver's silhouette stays consistent across race, turntable and distance.
const driverShape=[
 // half width, height, ear tip x/y, eye separation, shoulders, cheek fluff
 [.585,.478,.489,2.69,.206,.385,.084],
 [.560,.457,.476,2.71,.207,.338,.104],
 [.535,.465,.449,2.69,.198,.353,.046],
 [.568,.463,.471,2.66,.206,.353,.065],
 [.634,.538,.478,2.76,.219,.411,.119],
 [.527,.455,.457,2.68,.193,.322,.057],
 [.545,.484,.466,2.73,.198,.357,.049],
 [.576,.481,.485,2.68,.208,.375,.06]
];
function driverHead(d,rig,far){
 const [w,h,tx,ty,eye,,fluff]=driverShape[d],coat=fur[d],hero=d<2;
 const chin=d===2?'#847d9a':d===5?'#70423b':d===1?'#fff7ff':'#fff0d5';
 const mask=d===0?'#c20f28':'#672399',rim=d===0?'#ffc453':'#e0d5ff';
 const start=mesh.length;
 const tag=(from,axis,amount)=>{if(rig)for(let j=from+3+axis;j<mesh.length;j+=9)mesh[j]+=amount};
 const point=(x,y)=>.042+.493*Math.sqrt(Math.max(.04,1-(x/w)**2-((y-2)/h)**2));
 // Broad feline cheeks taper to a small chin. Keep the painted rear coat UVs.
 orb(0,2,.042,w,h,.493,coat,far?12:26,far?7:16,far?-1:d);
 for(let j=start;j<mesh.length;j+=9){
   const v=(mesh[j+1]-2)/h;
   mesh[j]*=1+.046*Math.exp(-((v+.28)**2)*14)-.24*Math.max(0,-v-.37);
 }
 for(const side of [-1,1]){
   const ear=d===5||d===3&&side<0?dark:d===3?'#ef8c27':coat;
   // Swept ears, rounded outer helix and inset pink cartilage.
   const ring=(a,t)=>[side*(w*.605+(tx-w*.605)*t+.196*(1-t**1.7)*cos(a)),
     2.196+(ty-2.196)*t+.034*cos(a)*(1-t),.036-.126*t+.137*(1-t)*sin(a)];
   const steps=far?6:12;
   for(let j=0;j<steps;j++)for(let n=0;n<3;n++){
     const a=j*TAU/steps,b=(j+1)*TAU/steps,u=n/3,v=(n+1)/3;
     quad(ring(a,u),ring(b,u),ring(b,v),ring(a,v),ear,[side*cos((a+b)/2),.25,sin((a+b)/2)])
   }
   if(!far){
     const tip=[side*(tx-.012),ty-.064,-.016];
     const base=[side*.28,2.314,.166],edge=[side*(w*.87),2.317,.124];
     quad(base,edge,tip,tip,'#df8490',[0,.22,1]);
     quad([side*.35,2.32,.17],edge,tip,tip,'#a94060',[0,.22,1])
   }
   for(let j=0;j<(d===4?6:3);j++){
     const y=1.86+j*(d===4?.062:.085),tip=[side*(w+fluff-.012*j),y+.074,-.024];
     for(const face of [-1,1])quad([side*w*.74,y+.089,.22*face],tip,[side*w*.85,y-.093,.126*face],[side*w*.61,y-.032,.28*face],coat,[side*.72,-.31,.58*face])
   }
   if(far)continue;
   if(hero){
     // The mask follows the cheek instead of crossing the eye as a flat band.
     const edge=(a,rise,depth)=>{
       const x=side*(eye+(.149+rise)*cos(a)),y=2.052+(.109+rise*.78)*sin(a)+.037*cos(a);
       return [x,y,point(x,y)+depth]
     };
     for(let i=0;i<28;i++){
       const a=i*TAU/28,b=(i+1)*TAU/28;
       const norm=[side*(.36+.39*cos(a)),.27*sin(a),.83];
       quad(edge(a,0,.043),edge(b,0,.043),edge(b,.078,.024),edge(a,.078,.024),mask,norm);
       quad(edge(a,.078,.025),edge(b,.078,.025),edge(b,.09,.024),edge(a,.09,.024),rim,norm)
     }
   }
   const eyes=mesh.length,x=side*eye;
   orb(x,2.047,.485,.159,.123,.065,'#2d1427',16,9);
   orb(x,2.04,.506,.144,.103,.056,'#fffcf4',16,9);
   orb(x*.94,2.037,.548,.082,.096,.029,cast[d].iris,14,9);
   orb(x*.94,2.042,.57,.054,.074,.018,'#110e22',12,8);
   orb(x*.94-.026,2.081,.59,.022,.024,.01,'#ffffff',8,5);
   orb(x*.94+.034,2.012,.586,.009,.01,.006,'#effaff',6,4);
   for(let j=eyes;j<mesh.length;j+=9)mesh[j+1]+=(Math.abs(mesh[j])-eye)*.22;
   tag(eyes,0,20);
   const brow=mesh.length;
   orb(side*.215,2.158,.501,.137,.014,.012,'#371831',12,4);
   for(let j=brow;j<mesh.length;j+=9)mesh[j+1]+=(Math.abs(mesh[j])-.215)*.30;
   tag(brow,0,30);
   orb(side*.116,1.891,.493,.143,.077,.083,chin,16,8);
   for(let j=0;j<3;j++){
     const y=1.896-j*.032,dy=.038-j*.061;
     quad([side*.18,y,.554],[side*.596,y+dy,.392],[side*.596,y+dy-.004,.392],[side*.18,y-.009,.554],white,[0,0,1])
   }
 }
 if(!far){
   orb(0,1.773,.398,.209,.129,.117,chin,16,9);
   if(hero)quad([-.111,2.072,.559],[.111,2.072,.559],[.074,1.946,.564],[-.074,1.946,.564],mask,[0,0,1]);
   orb(0,1.932,.575,.074,.041,.031,'#c45a63',12,7);
   for(const s of [-1,1])orb(.032*s,1.921,.603,.014,.008,.006,'#632038',6,4);
   const lips=mesh.length;
   orb(0,1.784,.513,.143,.093,.034,'#381324',16,9);
   orb(0,1.744,.54,.094,.038,.013,'#ef8384',12,6);
   for(const s of [-1,1])block(.085*s,1.838,.55,.018,.024,.009,white,1.4);
   tag(lips,2,-20)
 }
 tag(start,1,-10)
}
// Tag accessory vertices in the spare normal range. Batch each car into a single draw.
function coachAccessories(ch,d,k,paint,animate,far){
 const [track,rear,front,r,w]=runningGear[ch],bike=!track,Wd=track||.36;
 const nose=[1.54,1.54,1.4,1.54,1.54,1.06,1.47,1.06][ch],tail=-[1.54,1.54,1.41,1.54,1.54,1.14,1.37,1.14][ch];
 const top=[1.11,1.17,1.27,1.08,1.76,1.32,.79,1.21][ch],bed=[1.03,1.13,1.4,1.38,1.73,1.07,.84,1.08][ch];
 const {base,edge}=vehicleThemes[ch],trim=[silver,'#ff5079','#ffce53','#5ffff1','#a185ff'][k.trim]||silver;
 const rod=(p,q,h,c)=>coachRod(p,q,h,c,far?4:7),gem=(x,y,z,h,c)=>orb(x,y,z,h,h*1.7,h,c,5,3);
 function part(id,build){const start=mesh.length;build();if(animate)for(let i=start+5;i<mesh.length;i+=9)mesh[i]+=id*100}
 if(ch===0||k.kit===1){
   const y=bed+.22;
   for(const s of [-1,1])rod([s*Wd*.55,bed-.22,tail+.28],[s*Wd*.55,y+.14,tail+.04],.038,dark);
   part(1,()=>{block(0,y,tail+.04,Wd*1.1,.04,.16,paint,.88);block(0,y,tail-.123,Wd*1.09,.019,.015,edge);
    for(const s of [-1,1])block(s*Wd*1.08,y,tail+.04,.024,.092,.19,trim,.8)})
 }
 if(ch===2||k.kit===2)for(const z of [nose,tail]){
   block(0,r+.11,z,Wd*.86,.082,.09,dark,.91);
   for(const s of [-1,1])rod([s*Wd*.72,r+.1,z],[s*Wd*.53,r+.36,z],.045,trim)
 }
 if(far)return;
 if(track)rod([0,r,rear],[0,r,front],.085,dark);
 for(const s of [-1,1]){
   const x=s*Wd,light=x*.61;
   for(const z of [rear,front]){
     const m=s*(track+w+.007);
     if(track)rod([0,r,z],[s*track,r,z],.063,silver);
     part(8,()=>{
       rod([m,r,z],[m+s*.014,r,z],r*.31,'#8996ae');
       block(m+s*.017,r,z-r*.26,.027,r*.16,r*.073,'#ff542a');
       for(let j=0;j<6;j++){const a=j*TAU/6;block(m+s*.02,r+r*.22*sin(a),z+r*.22*cos(a),.007,.013,.013,dark)}
     });
     if(ch===2||ch===4){
       const h=top-r,coil=t=>[x*(.68-.21*t)+.075*cos(t*TAU*4),r+h*t,z+.075*sin(t*TAU*4)];
       rod([x*.68,r,z],[x*.47,top,z],.05,silver);
       part(9,()=>{for(let j=0;j<24;j++)rod(coil(j/24),coil((j+1)/24),.022,j%3?base:edge)})
     }
   }
   const ly=top-.2;
   part(10,()=>{
     orb(light,ly,nose,.144,.074,.073,'#90d9fb',8,4);
     orb(light,ly+.014,nose+.031,.127,.049,.058,white,8,4);
     if(ch===1)for(let j=0;j<6;j++){
       const cres=t=>[light+s*.18*cos(t),ly+.14*sin(t),nose+.064];
       rod(cres(j*.55-1.65),cres(j*.55-1.1),.032,aqua)
     }
   });
   if(ch===0){
     rod([x*.62,.56,tail+.2],[x*.62,.56,tail-.1],.16,silver);
     rod([x*.62,.56,tail-.1],[x*.62,.56,tail-.13],.125,base);
     for(let i=0;i<3;i++)part(2,()=>block(x*.72,top-.02,1.04+i*.13,.145,.024,.045,dark))
   }else if(ch===1){
     part(3,()=>{rod([x*.65,bed-.2,-.78],[x*1.23,bed+.04,-1.4],.06,silver);block(x*1.19,bed,-1.37,.07,.18,.31,base,.45)});
     part(4,()=>gem(x*1.2,bed+.36,-1.33,.102,edge))
   }else if(ch===2){
     rod([x*.6,top,-1],[x*.92,top-.22,-.23],.046,edge);
     rod([x*.92,top-.22,-.23],[x*.6,top,.88],.046,base)
   }else if(ch===3){
     rod([x*.47,top,.95],[x*.63,top+.48,1.13],.02,dark);gem(x*.63,top+.48,1.13,.059,gold);
     part(5,()=>{orb(x*.93,bed+.08,-.8,.46,.048,.4,gold,8,4);rod([x*.53,bed+.08,-.61],[x*1.35,bed+.08,-.9],.021,white)})
   }else if(ch===4){
     for(let j=0;j<4;j++){
       block(x*.82,top-.15,-1.09+j*.69,.16,.14,.32,paint,.69);
       gem(x*.83,top+.05,-1.09+j*.69,.168,j%2?edge:'#70cdff')
     }
   }else if(ch===5){
     for(const h of [-1,1])orb(x*1.23,1.17+h*.144,.55,.22,.165,.097,h<0?base:edge,8,4);
     part(6,()=>{for(let j=0;j<9;j++)rod([x,bed,-.82-j*.15],[x,bed,-.97-j*.15],.045,j%3?base:edge)})
   }else if(ch===6){
     block(x*.83,bed,-1.18,.044,.21,.295,'#f29b64',.62);
     for(let i=0;i<4;i++)rod([x*.25,.64,-.74-i*.135],[x*.49,.94,-.74-i*.135],.068,i%2?silver:'#ea905c')
   }else{
     part(7,()=>{for(let i=0;i<3;i++){
       const z=-.55-i*.29;
       quad([x*.72,bed,z],[x*(2.14-i*.22),bed+.34,z-.38],[x*1.34,bed+.12,z-.29],[x*.72,bed,z-.29],i%2?'#291840':dark);
       rod([x*.72,bed,z],[x*(2.14-i*.22),bed+.34,z-.38],.021,edge)
     }})
   }
 }
 if(ch===3)for(let i=-2;i<=2;i++)for(let j=0;j<2;j++){
   const hex=t=>[i*.137+.088*cos(t),.58+j*.154+(i%2===0?.075:0)+.088*sin(t),nose+.056];
   for(let m=0;m<6;m++)rod(hex(m*TAU/6),hex((m+1)*TAU/6),.014,gold)
 }
 const y=bed-.111,z=tail-.116;
 if(k.plate){
   block(0,y,z,.206,.125,.023,dark);
   [...String(k.plate-1).padStart(2,'0')].forEach((n,i)=>{
     const mask=[63,6,91,79,102,109,125,7,127,111][+n];
     [[0,2],[1,1],[1,-1],[0,-2],[-1,-1],[-1,1],[0,0]].forEach(([u,v],b)=>{
       if(mask&(1<<b))block((i-.5)*.164+u*.055,y+v*.047,z-.026,u?.01:.056,u?.044:.009,.007,white)
     })
   })
 }
 if(k.badge){
   const x=.41*Wd,h=bed+.008,c=paints[d<0?ch:d];
   block(x,h,tail+.3,.153,.018,.158,dark);
   if(k.badge===1){orb(x,h+.023,tail+.34,.081,.015,.062,c,8,4);for(let i=-1;i<2;i++)orb(x+i*.071,h+.024,tail+.245+.02*Math.abs(i),.032,.012,.041,c,6,3)}
   else for(let i=0;i<5;i++)rod([x,h+.032,tail+.3],[x+.125*sin(i*TAU/5),h+.032,tail+.3+.125*cos(i*TAU/5)],.023,c)
 }
}
let geometryTier=0;
function playKart(a,far,custom,tier){
 geometryTier=tier;
 try{kart(a.d,a.c,far,true,custom);if(a.hiddenPilot){const y=a.c===4?2.97:2.49;const tone=a.hiddenPilot===1?gold:"#ab82ff";orb(0,y,0,.69,.64,.61,tone,14,7);orb(0,y,.36,.67,.29,.44,"#102344",14,6);for(const sign of [-1,1])block(.42*sign,y+.58,0,.21,.3,.16,tone,.08);if(a.hiddenPilot===2)for(let j=-2;j<=2;j++)block(j*.15,y+.69,0,.06,.16+.08*cos(j*3),.07,gold,.05)}}finally{geometryTier=0}
}
function kart(d,ch,far=false,rig=false,custom=false,studioParts=null){
 const trim=ch%3===0?gold:silver,f=fur[d];
 chassis(ch,far,rig,custom,d);
 coachAccessories(ch,d,custom?garageKit(ch):{},kartPaint(ch,d,custom),rig||!far,far);
 if(custom&&tour.special&&tour.xp>=120){
   const w=runningGear[ch][0]||.38,y=ch===4?1.84:1.24,z=runningGear[ch][1]-.22;
   for(const side of [-1,1]){
     block(side*w*.62,y-.24,z,.047,.26,.08,dark);
     block(side*w*1.19,y,z,.045,.15,.34,gold,.77);
     block(side*w*.72,y-.71,.08,.046,.045,.89,gold)
   }
   block(0,y,z,w*1.2,.06,.23,'#162747');
   block(0,y+.065,z-.16,w*1.21,.019,.05,'#59fff5')
 }
 if(d<0)return;
 if(studioParts)studioParts.split=mesh.length/9;const riderStart=mesh.length,hero=d<2;
 const width=driverShape[d][5],cloth=hero?(d?'#301861':'#14203f'):paints[d];
 const piping=hero?(d?silver:gold):trim;
 if(painted&&!legacyPreview){
   jacket(d,far);if(ch===5||ch===7)bikeLegs(d,ch,far);
   if(!far)for(const side of [-1,1]){
     const sleeve=['#961c23','#51238b','#182131','#fff0df','#243f9a','#eeccac','#6b3526','#18182b'][d];
     const metal=[gold,silver,'#23e1f0',gold,silver,'#ffbc97','#f89343',silver][d];
     // Rounded pauldrons carry the embossed plate from the suit front.
     const [cx,,,chin,,,,shoulder]=coatCuts[d];
     artGrid(18,8,(u,v)=>{
       const a=TAU*u,b=Math.PI*v,dx=cos(a)*sin(b),dy=cos(b),dz=sin(a)*sin(b);
       return [side*width*.89+.167*dx,1.404+.119*dy,.019+.17*dz,cx-side*shoulder*.745-dx*shoulder*.203,chin+29-15*dy,dx,dy,dz]
     },true,d);
     orb(side*width*.89,1.37,.014,.148,.087,.163,metal,12,6);
     holdGrip(ch,side,sleeve,[paints[0],'#ab68ef','#262132','#ec8122','#2343ae','#cf386b','#5a281d','#171830'][d],rig,metal)
   }
   portraitMesh(d,rig,far)
 }else{
 // Tailored racing suit with a tapered waist and plated shoulders.
 orb(0,1.218,-.018,width,.442,.295,cloth,far?8:16,far?5:9);
 if(!far){
   for(const s of [-1,1]){
     orb(s*width*.91,1.365,.016,.153,.14,.162,paints[d],12,7);
     orb(s*width*.94,1.413,.013,.166,.108,.173,piping,14,7);
     orb(s*width*.93,1.447,.012,.157,.091,.162,hero&&d?'#9581ba':'#d38a38',12,7);
     holdGrip(ch,s,cloth,hero?(d?'#b179eb':'#c0142a'):f,rig,piping)
   }
   orb(0,1.337,.269,.132,.136,.038,piping,16,8);
   orb(0,1.337,.288,.111,.116,.029,paints[d],14,7);
   orb(0,1.309,.321,.056,.04,.012,piping,10,5);
   for(const i of [-1.5,-.5,.5,1.5])orb(i*.042,1.379-.022*Math.abs(i),.322,.017,.023,.011,piping,7,4)
 }
 driverHead(d,rig,far);
 if(far){
   quad([-.29,1.54,-.23],[.29,1.54,-.23],[.47,1.12,-.86],[-.47,1.12,-.86],paints[d]);
   if(ch===4)for(let j=riderStart+1;j<mesh.length;j+=9)mesh[j]+=.48;
   return
 }
 for(let i=-4;i<4;i++){let a=i/4,b=(i+1)/4,point=(v,t)=>[v*(.34+.22*t),1.61-.39*t+.045*cos(8*v)*t,-.20-.72*t];for(let [v,t] of [[a,0],[b,0],[b,.90],[a,0],[b,.90],[a,.90]])decal(point(v,t),d,96+v*(17+12*t),58+t*28);quad(point(a,.90),point(b,.90),point(b,1),point(a,1),piping)}
 }
 const tail=mesh.length;
 if(painted&&!legacyPreview){
   furTail(d,ch,far)
 }else for(let j=0;j<=10;j++){
   const t=j/10;
   const size=(d===4?.15:d===1?.128:.112)*(1-.22*t*t);
   const color=d===0?(j%4<2?'#b45017':f):d===1?'#f5efff':j>8?'#fff4d9':d===6&&j%3===0?'#71321c':f;
   orb(.22+.48*sin(t*2.45),1.09+.57*t*t,-.37-t*1.29,size,size,.158,color,12,7)
 }
 if(rig)for(let j=tail+5;j<mesh.length;j+=9)mesh[j]+=20;

 if(ch===4)for(let i=riderStart+1;i<mesh.length;i+=9)mesh[i]+=.48;
}
function sculpture(o){
 const id=W.id,[ground,accent,deep]=gardens[id],{x,z,size:s,seed}=o,y=height(x,z)-.35;
 const box=(dx,dy,dz,w,h,l,c,t=1)=>block(x+s*dx,y+s*dy,z+s*dz,s*w,s*h,s*l,c,t),
 ball=(dx,dy,dz,w,h,l,c)=>orb(x+s*dx,y+s*dy,z+s*dz,s*w,s*h,s*l,c,7,4);
 if(o.kind==='shop'){
   const [wall,roof,trim]=cityColors[id],right=[cos(o.h),-sin(o.h)],back=[sin(o.h),cos(o.h)];
   const at=(a,b,c)=>[x+right[0]*a+back[0]*c,y+b,z+right[1]*a+back[1]*c];
   const face=(a,b,c,d,color)=>quad(at(...a),at(...b),at(...c),at(...d),color);
   for(const side of [-1,1])face([side*6,0,0],[side*6,10,0],[side*6,10,5],[side*6,0,5],wall);
   face([-6,0,5],[6,0,5],[6,10,5],[-6,10,5],wall);
   face([-6.45,10.2,-.55],[6.45,10.2,-.55],[6.45,10.2,5.4],[-6.45,10.2,5.4],roof);
   face([-6.45,9.9,-.55],[6.45,9.9,-.55],[6.45,10.2,-.55],[-6.45,10.2,-.55],trim);
   const mast=at(5.7,10,-.18);block(mast[0],mast[1]+2.4,mast[2],.12,2.4,.12,trim);
   face([-6,0,.02],[6,0,.02],[6,10,.02],[-6,10,.02],roof);
   for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
     mesh.push(...at((u-.5)*12,v*10,0),0,1,0,(id%4+.009+u*.982)/4,(Math.floor(id/4)+.991-v*.982)/4,-4);
   }
   return
 }
 if(o.kind==='hall'||o.kind==='mural'){let mural=o.kind==='mural';if(mural){block(x,y+2,z,.42,2.5,.42,dark)}
 for(let [dx,dy] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])mesh.push(x,y+(mural?4:-1),z,(dx-.5)*s,dy*s*.52,1,(id%3+.012+.976*dx)/3,(mural?.5:0)+(Math.floor(id/3)+.988-.976*dy)/8,-3);return}
 if(o.kind==='lamp'){box(0,2.5,0,.13,2.6,.13,dark);box(0,5.2,0,.47,.68,.47,accent,.78);box(0,6,0,.56,.23,.56,deep,.03);return}
 // Paired forms, stepped crowns and small contrasting accents read at race speed.
 switch(id){
 case 0: box(0,3,0,1.55,3,1.55,deep,.78);box(0,6,0,1.56,.28,1.56,gold);ball(0,7.2,0,1.5,1.52,1.5,accent);box(0,9,0,.32,.7,.32,dark,.1);for(let j of [-1,1])box(j*2,1.6,0,.55,1.6,.56,'#bc7651');break;
 case 1:box(0,2.7,0,.4,2.8,.42,'#774355',.66);for(let j of [-1,0,1])ball(j*1.55,5.6-j*j*.8,j*.6,2.1,1.8,2.1,j===0?'#ffdae0':accent);break;
 case 2:box(0,3.7,0,.33,3.8,.34,'#a7744b',.7);for(let j=0;j<7;j++){let a=j*TAU/7,pt=(r,h,u)=>[x+s*(r*cos(a)-u*sin(a)),y+s*h,z+s*(r*sin(a)+u*cos(a))];quad(pt(0,7,0),pt(1.8,7.9,.75),pt(4,5.7,0),pt(1.8,7.7,-.75),j%2?'#31916a':'#8cdb73')}break;
 case 3:for(let j of [-1,0,1]){let h=4.3-j*j*2;box(j*1.6,h,j,.94,h,.93,j?deep:accent,.73);box(j*1.6,h*2+.81,j,.69,.82,.68,j?accent:aqua,.01)}break;
 case 4:for(let j of [-1,1]){let h=4+j;box(j,h,0,.78,h,.79,deep,.76);for(let n of [1,h,h*2])box(j,n,0,.85,.18,.85,n===h?dark:accent);box(j,2*h+.7,0,.45,.65,.45,gold,.02)}break;
 case 5:box(0,.6,0,2,.66,2,deep);box(0,5,0,1.18,4,1.18,'#e6b678',.63);box(0,9.7,0,.75,.72,.75,gold,.02);for(let j of [2,2.5])box(0,j,0,1.17,.1,1.17,'#3fa3a3');break;
 case 6:for(let j=0;j<3;j++){let w=2.8-j*.55;box(0,2+j*2.3,0,w,2,w,deep,.04);box(0,2.5+j*2.3,0,w*.85,1.7,w*.85,white,.01)}break;
 case 7:for(let j of [0,1]){let h=j?1.4:2.8;box(j*2.7,h,0,.57,h,.57,white,.65);ball(j*2.7,h*2,0,h,h*.61,h,j?gold:accent);ball(j*2.7,h*2.55,0,.47,.13,.47,white)}break;
 case 8:for(let j=0;j<4;j++)box(0,1+j*1.75,0,1.34-j*.13,.9,1.34-j*.13,j%2?accent:white,.9);box(0,7.6,0,.84,.68,.84,gold);box(0,8.7,0,1.22,.58,1.22,deep,.04);break;
 case 9:for(let j of [-1,0,1]){let h=3+(seed+j*3+9)%6;box(j*1.8,h,0,.8,h,1,dark);for(let v=1;v<5;v++)box(j*1.8,h*2-v*.63,0,.82,.11,1.03,j?accent:'#ff77cb')}break;
 case 10:box(0,3.6,0,.76,3.6,.76,white,.76);box(0,7,0,1.3,.32,1.3,gold);for(let j of [-1,0,1])ball(j*1.4,8-j*j*.5,0,1.6,1.17,1.5,white);box(0,10,0,.65,1,.65,accent,.01);break;
 case 11:box(0,2.5,0,.26,2.5,.26,deep);ball(0,6,0,1.95,1.95,1.95,seed%2?deep:'#ed978f');for(let j=0;j<18;j++){let pt=(a,r)=>[x+s*r*cos(a),y+s*(6+.32*r*cos(a)),z+s*r*sin(a)],a=j*TAU/18,b=(j+1)*TAU/18;quad(pt(a,2.4),pt(b,2.4),pt(b,3.55),pt(a,3.55),accent)}break;
 }
}
let boardTex=null,floorTextures=[];let patches=[],hallTex,hallReady=false,shopTex,shopUploaded=false;
let sceneValidated=false,adaptiveLow=false;
let hallVenue=-1;
 function drawBendCards(g){
 for(let d=0;d<8;d++)g.drawImage(supporterCard(d),d%4*256,1216+(d>>2)*256);
 for(const c of courseTurns){
  g.save();g.translate(c.num%2*512,1728+Math.floor(c.num/2)*106);
  g.fillStyle='#ffc752';g.fillRect(0,0,512,106);
  g.fillStyle='#18132f';g.fillRect(6,6,500,94);
  g.save();if(c.side<0){g.translate(512,0);g.scale(-1,1)}
  for(const x of [15,62]){
   g.beginPath();for(const [u,v] of [[0,53],[37,14],[65,14],[29,53],[65,92],[37,92]])g.lineTo(x+u,v);
   g.fillStyle='#ff7442';g.fill()
  }
  g.restore();g.textAlign='center';g.textBaseline='middle';
  const x=c.side>0?312:200;
  g.font='italic 1000 45px "Arial Black",Arial,sans-serif';
  g.fillStyle='#fffdda';g.fillText(c.name.toUpperCase(),x,34,344);
  g.fillStyle='#ffda60';g.font='bold 31px Arial,sans-serif';g.fillText('T'+(c.num+1)+'   /   '+Math.round(c.speed/MPH)+' MPH',x,77,315);
  g.restore()
 }
}
function drawCircuitSigns(g,id){
   const color=colors[id],ink='#0b142f',ice='#8bfff4',gold='#ffda69';
   const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
   const polygon=(p,c)=>{g.beginPath();p.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fillStyle=c;g.fill()};
   function type(t,x,y,h,w,col){
     g.font='italic 1000 '+h+'px "Arial Black", Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';
     g.fillStyle='#040d25';g.fillText(t,x+3,y+6,w);g.fillStyle=col;g.fillText(t,x,y,w);
   }
   const checks=(x,y,r)=>{for(let j=0;j<4;j++)for(let i=0;i<4;i++)box(x+j*r,y+i*r,r,r,(i+j)%2?ink:'#fffbea')};
   g.save();g.translate(1024,0);box(0,0,1024,2048,ink);
   const gradient=g.createLinearGradient(0,0,0,256);
   gradient.addColorStop(0,color);gradient.addColorStop(.3,'#263555');gradient.addColorStop(.77,ink);gradient.addColorStop(1,color);
   box(0,0,1024,256,gradient);
   for(let j=0;j<40;j++)polygon([[32*j-80,0],[32*j-64,0],[32*j-132,256],[32*j-148,256]],'#ffffff0b');
   for(const y of [8,239])box(0,y,1024,9,gold);
   for(const x of [36,892])checks(x,80,24);
   type('PAWTOPIA   /   GRAND PRIX     '+String(id+1).padStart(2,'0'),512,64,38,640,gold);
   type(courses[id].toUpperCase(),512,148,96,728,'#fffcf0');
   shortcuts.forEach((route,i)=>{
     const y=256+i*192;g.save();g.translate(0,y);
     box(0,8,1024,176,ice);box(0,16,1024,160,ink);
     const left=route.side<0;
     g.save();if(!left){g.translate(1024,0);g.scale(-1,1)}
     polygon([[0,16],[228,16],[168,176],[0,176]],color);
     for(let x of [36,99])polygon([[x+56,38],[x+98,38],[x+47,96],[x+98,154],[x+56,154],[x+4,96]],ink);
   g.restore();const mid=left?614:410;
   type(route.name.toUpperCase(),mid,71,69,740,'#f4fffa');
   type(route.label.toUpperCase(),mid,139,41,700,route.extraRows?gold:ice);g.restore();
   });
   drawBendCards(g);
 g.restore();
}
let uploadedFans=-1;
let uploadedTeams=0,lots=[],stadiumArtUploaded=false,stadiumMaterialsUploaded=false,stadiumBeamBuffer=null;
const districts=[
 ['#d49265','#763960','#ffd57a'],['#f1bba7','#733853','#ff7799'],['#6dbebe','#285673','#ff805a'],['#887bc4','#493867','#62f9ff'],['#ac6553','#563649','#ff993a'],['#efbd76','#ac6045','#31bbb9'],['#ae8075','#405879','#effaff'],['#cfad79','#548276','#ed6259'],['#cedad7','#385479','#e45a42'],['#625183','#282d54','#ff5ad2'],['#f4dec3','#647bc2','#ffc763'],['#8279ac','#343363','#60eace'],['#7194b9','#364675','#ffc44f']];
function flyer(){
 let id=W.bowl?12:W.id,[wall,roof,c]=cityColors[id],cream='#fff1c3',B=(x,y,w,h,col,t=1)=>block(x,y,0,w,h,Math.min(4,w),col,t),O=(x,y,w,h,col)=>orb(x,y,0,w,h,Math.min(8,w),col,10,6),fin=(x,y,w,h,col)=>B(x,y,w,h,col,.05);
 switch(id){
 case 0:O(0,6,13,17,'#ff695e');O(0,6,6,17.5,cream);for(let x of [-3,3])B(x,-12,.5,5,roof);B(0,-18,5,3,c);break;
 case 1:fin(0,5,12,8,c);B(0,-8,1,6,cream,11);for(let j=0;j<6;j++)O(-j*2,-16-j*2,1.6,1.5,j%2?cream:c);break;
 case 2:O(0,-5,21,5,roof);B(0,7,.7,15,cream);fin(8,8,7,10,c);fin(-6,5,5,8,cream);break;
 case 3:for(let x of [-8,0,8]){let h=x?7:14;fin(x,h,5,h,x?wall:c);B(x,-6,1,6,c,5)}break;
 case 4:O(0,4,24,9,'#dc8948');for(let x of [-9,9])O(x,4,2,9,cream);B(0,-8,9,3,roof);fin(-20,10,4,5,c);break;
 case 5:B(0,0,9,10,'#ffbe50',.76);fin(0,13,10,4,c);B(0,-11,9,1,roof);B(0,-16,1,4,c);break;
 case 6:for(let x of [-1,1]){O(11*x,4,13,3,cream);O(22*x,8,7,2,roof)}O(0,1,5,4,wall);break;
 case 7:for(let x of [-1,1]){O(9*x,7,9,12,c);O(7*x,-6,6,7,'#ffce59')}O(0,0,2,10,roof);break;
 case 8:O(0,0,13,6,c);B(-17,2,9,1,cream);B(0,7,.7,3,roof);B(0,10,24,.65,roof);B(0,-8,10,.7,roof);break;
 case 9:B(0,0,8,3,roof);for(let x of [-14,14]){O(x,1,8,2,c);O(x,-2,3,2,'#54ffff')}break;
 case 10:B(0,-8,2,9,wall,7);for(let x of [-8,0,8]){let h=x?6:10;B(x,h,4,h,cream);fin(x,2*h+6,5,6,roof)}break;
 case 11:O(0,0,12,12,'#e88ad7');orb(0,0,0,25,1.2,17,c,16,4);O(25,11,3,3,cream);break;
 case 12:O(0,3,24,10,wall);fin(-11,13,4,5,c);fin(10,13,4,5,c);B(0,-9,8,2,c);
 }}
function meteor(){for(let j=0;j<14;j++){let t=j/14;orb(-j*3,j*.85,0,4,1.7*(1-t),1, j<3?'#fffadc':j<8?'#93eaff':'#9381db',6,3)}orb(0,0,0,2.7,2.7,2.7,'#fffdef',8,4)}
function skyTraffic(model){
 if(still.matches)return;
 let t=calm()?0:Math.max(0,W.time),id=W.bowl?12:W.id,eye=fxCamera;
 let put=(name,fn,a,e,roll=0)=>place(model(name,fn),eye.x+370*sin(a),eye.y+370*e,eye.z+370*cos(a),a,0,roll);
 gl.uniform1f(u.airlight,1);
 if(!W.bowl)skyVisitors(id,t,(kind,a,e,h,r)=>place(model(kind,()=>GPScenery.geometry(kind,{block,orb,quad})),eye.x+310*sin(a),eye.y+310*e,eye.z+310*cos(a),h,0,r));
 if(detail){
   const a=t*.092+id*1.7;
   place(model('skyCourier',()=>{
     orb(0,0,0,1.35,1.28,7.5,white,12,6);block(0,.1,.2,10,.22,1.55,cityColors[id][2],.79);
     block(0,1.1,-5.7,.34,1.75,1.2,cityColors[id][1],.3);
     for(let s of [-1,1]){orb(s*4,-.74,.3,.75,.75,2.45,dark);block(s*9.7,.5,0,.2,.56,.69,s>0?'#ff463c':'#50ffba')}
   }),eye.x+224*sin(a),eye.y+55+12*sin(a*3),eye.z+224*cos(a),a+Math.PI/2,.04,.19)
 }
 for(let j=0;j<9;j++){let a=j*TAU/9+id*.21+.014*t;put('flyer',flyer,a,.22+(j*7%5)*.075+.018*sin(t*.54+j),.13*sin(j+t*.35))}
 let u0=t%5.8/1.35;
 if(u0<1){gl.enable(gl.BLEND);gl.blendColor(0,0,0,Math.min(1,u0*7,(1-u0)*5));gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE);gl.depthMask(false);
 for(let j=0;j<3;j++)put('meteor',meteor,j*TAU/3+Math.floor(t/5.8)*2.4+id+u0*.94,.46-.26*u0);
 gl.depthMask(true);gl.disable(gl.BLEND)}
 gl.uniform1f(u.airlight,0);gl.clear(gl.DEPTH_BUFFER_BIT)
}
function house(t,simple=false){
 let id=W.bowl?12:W.id,[wall,roof,trim]=cityColors[id],h=(id===9?40:17)+t%5*6,w=10+t%4,l=11+t%3;
 let B=(y,a,b,c,col,taper=1,x=0)=>block(x,y,0,a,b,c,col,taper);
 let start=mesh.length;B((h-19)/2,w,(h+19)/2,l,t%4===0?roof:wall);
 for(let j=start+12*9;j<mesh.length;j+=9){mesh[j+3]*=4;mesh[j+5]*=4}
 B(4,w+.6,.55,l+.6,roof);B(h-1,w+.45,.32,l+.45,trim);B(h,w+1,.65,l+1,roof);
 if(simple){if(t%3===0)B(h+2.34,w*.66,1.8,l*.66,trim,.42);return}
 if(t%3===0){
    const columns=[3,2,4,2,3,4,2,2,3,4,5,3,2][id];
    for(let j=0;j<columns;j++){
      const x=w*((j+.5)*2/columns-1);
      block(x,2,l+.3,1.9,2.1,.38,'#1b2943');
      block(x,4.2,l+1,2.4,.19,1.35,trim,.91);
      block(x,2.8,l+.71,.14,1.2,.04,roof);
      block(x,4.5,l+1.8,2,.08,.19,id===9?'#68fff7':trim)
    }
    for(let side of [-1,1])block(side*w,h*.5,l,.28,h*.5,.29,trim)
  }
  let dome=(y,a,b,col)=>orb(0,y,0,a,b,a,col,10,5);
 switch(id){
 case 0:B(h+4,w,4,l,roof,.6);B(h+9,4,3,4,wall);B(h+15,5,3,5,trim,.04);break;
 case 1:for(let k=0;k<2;k++){B(h+2+k*5,w+2-k*4,2.6,l+2-k*4,roof,.44);B(h+k*5,w+2-k*4,.22,l+2-k*4,trim)}break;
 case 2:B(h+3,w,3,l,trim,.45);B(h+9,.35,6,.35,roof);B(h+13,2,.9,.2,trim,1,2);break;
 case 3:for(let k=-1;k<=1;k++)B(h+6,3,7+(k===0?6:0),4,k?wall:trim,.02,k*6);break;
 case 4:for(let k of [-5,5]){B(h+6,2,8+k*.4,2,roof,.74,k);B(h+14+k*.4,2,.8,2,trim,1,k)}break;
 case 5:B(h+2,6,2,6,wall);dome(h+4,6,6,trim);B(h+11,.5,2,.5,roof,.02);break;
 case 6:B(h+7,w+2,7,l+2,roof,.07);B(h+9,w,6,l,trim,.03);B(h+7,1,4,1,wall,1,7);break;
 case 7:dome(h+1,w+3,8,t%2?trim:roof);break;
 case 8:B(h+5,5,5,5,wall,.66);B(h+10,4,1,4,trim);B(h+12,3,1.5,3,'#ffe398');B(h+15,5,2,5,roof,.05);break;
 case 9:B(h+6,w*.67,6,l*.67,roof);B(h+12,w*.7,.5,l*.7,t%2?trim:'#59ffee');B(h+17,.4,5,.4,trim);break;
 case 10:for(let k of [-7,7]){B(h+4,3,4,3,wall,1,k);B(h+14,4,6,4,roof,.02,k);B(h+20,.6,1,.6,trim,1,k)}break;
 case 11:dome(h+2,9,9,roof);B(h+2,10,.45,10,trim);B(h+11,.6,3,.6,trim);break;
 case 12:B(h+3,w,3,l,roof,.58);B(h+9,1,4,1,wall);B(h+13,6,1.5,1,trim);
 }
}
// Keep race vertices in GPU format throughout the build, without a second full-size copy.
function courseBuffer(){
 return {length:0,data:new Float32Array(4000000),
  push(...values){
   const end=this.length+values.length;
   if(end>this.data.length){
    const next=new Float32Array(Math.max(end,this.data.length+900000));
    next.set(this.data);this.data=next
   }
   this.data.set(values,this.length);this.length=end
  }
 }
}
function groundFace(a,b,c,d){
 const u=Math.floor(a[0]/18),v=Math.floor(a[2]/18);
 for(const p of [a,b,c,a,c,d])mesh.push(...p,0,1,0,p[0]/18-u,p[2]/18-v,-7);
}
function foundation(){
 let xs=path.map(o=>o.x),zs=path.map(o=>o.z),pt=(x,z)=>[x,height(x,z)-8,z],endX=Math.max(...xs)+700,endZ=Math.max(...zs)+700,startZ=Math.min(...zs)-700;
 for(let x=Math.min(...xs)-700;x<endX;x+=80)for(let z=startZ;z<endZ;z+=80){
   const corners=[pt(x,z),pt(x+80,z),pt(x+80,z+80),pt(x,z+80)];
   if(W.bowl)quad(...corners,gardens[W.id][0]);else groundFace(...corners);
 }
}
function buildPatches(){lots=cityLots();
 patches=[];
 const cells=new Map();
 for(const o of exhibits){
   const key=Math.floor(o.x/92)+'/'+Math.floor(o.z/92);
   if(!cells.has(key))cells.set(key,[]);
   cells.get(key).push(o)
 }
 for(const group of cells.values()){
   const center={x:0,z:0};
   for(const o of group){center.x+=o.x/group.length;center.z+=o.z/group.length}
   const radius=Math.max(...group.map(a=>dist(center,a)))+38;
   patches.push({center,radius,group,m:null})
 }
}
// Capture drivable faces from the actual mesh. Keys keep crossing routes and
// the upper and lower decks of a loop separate.
const contactDeck=new Map(),contactFloor=new Float64Array(4);
let contactKey=null;
// Match partial curb strips to the same moving surface as the road shader.
function spanWeight(a,b,x,z){
 const d=Math.abs((x-a.x)*sin(a.h)+(z-a.z)*cos(a.h));
 const e=Math.abs((x-b.x)*sin(b.h)+(z-b.z)*cos(b.h));
 return d/(d+e||1)
}
function deckFace(p,q,r,s){
 if(contactKey==null)return;
 let faces=contactDeck.get(contactKey);
 if(!faces){faces=[];contactDeck.set(contactKey,faces)}
 const a=path[contactKey],b=path[contactKey+1],points=[p,q,r,s];
 const lift=a?.spanT!=null&&[0,4,8].includes(W.id)?points.map(pt=>spanWeight(a,b,pt[0],pt[2])):null;
 faces.push({points,lift,
   x0:Math.min(p[0],q[0],r[0],s[0]),x1:Math.max(p[0],q[0],r[0],s[0]),
   y0:Math.min(p[1],q[1],r[1],s[1]),y1:Math.max(p[1],q[1],r[1],s[1]),
   z0:Math.min(p[2],q[2],r[2],s[2]),z1:Math.max(p[2],q[2],r[2],s[2])})
}
const tyreLocal=new Float64Array(12),tyrePlane=new Float64Array(12);
// The lowest point of a cylindrical tread is a circular arc. Maximize
// pavement height minus that arc on each edge of the width-clipped face.
function treadEdge(y,z,Y,Z,r){
 if(z>Z){const t=y;y=Y;Y=t;const u=z;z=Z;Z=u}
 if(z>r||Z< -r)return -Infinity;
 const dz=Z-z,dy=Y-y;
 if(dz<1e-8)return Math.max(y,Y)+Math.sqrt(Math.max(0,r*r-z*z))-r;
 const at=lim(r*dy/Math.hypot(dy,dz),z,Z);
 return y+dy*(at-z)/dz+Math.sqrt(Math.max(0,r*r-at*at))-r
}
function treadSupport(a,b,c,w,r){
 const v=tyrePlane;
 if(Math.min(v[a],v[b],v[c])>w||Math.max(v[a],v[b],v[c])< -w||
    Math.min(v[a+2],v[b+2],v[c+2])>r||Math.max(v[a+2],v[b+2],v[c+2])< -r)return -Infinity;
 let best=-Infinity,leftY,leftZ,rightY,rightZ;
 for(let n=0;n<3;n++){
   const i=n===0?a:n===1?b:c,j=n===0?b:n===1?c:a;
   const x=v[i],dx=v[j]-x,y=v[i+1],dy=v[j+1]-y,z=v[i+2],dz=v[j+2]-z;
   if(Math.abs(dx)<1e-10){
     if(Math.abs(x)<=w)best=Math.max(best,treadEdge(y,z,y+dy,z+dz,r));
     continue
   }
   const l=(-w-x)/dx,h=(w-x)/dx,lo=Math.max(0,Math.min(l,h)),hi=Math.min(1,Math.max(l,h));
   if(lo>hi)continue;
   best=Math.max(best,treadEdge(y+dy*lo,z+dz*lo,y+dy*hi,z+dz*hi,r));
   if(l>=0&&l<=1){
     if(leftY!==undefined)best=Math.max(best,treadEdge(leftY,leftZ,y+l*dy,z+l*dz,r));
     if(leftY===undefined){leftY=y+l*dy;leftZ=z+l*dz}
   }
   if(h>=0&&h<=1){
     if(rightY!==undefined)best=Math.max(best,treadEdge(rightY,rightZ,y+h*dy,z+h*dz,r));
     if(rightY===undefined){rightY=y+h*dy;rightZ=z+h*dz}
   }
 }
 return best
}
const rideFrame=new Float64Array(4);
function contactRide(k,y,h,pitch,roll,yaw,steer){
 const [track,rear,front]=runningGear[k.c];
 rideFrame[0]=rideFrame[2]=1;rideFrame[1]=rideFrame[3]=0;
 const floor=contactPass(k,y,h,pitch,roll,yaw,steer);
 if(k.air||k.fall||W.bowl)return floor;
 // Fit a rigid orientation to the contact plane. Recheck tires after
 // rotating so suspension only needs to take up the remaining differences.
 const dx=track?(floor[1]+floor[3]-floor[0]-floor[2])/(4*track):0;
 const dz=(floor[2]+floor[3]-floor[0]-floor[1])/(2*(front-rear));
 if(Math.abs(dx)+Math.abs(dz)<.018)return floor;
 const p=Math.atan(lim(dz,-.9,.9)),b=Math.atan(lim(dx,-.8,.8)*cos(p));
 rideFrame[0]=cos(p);rideFrame[1]=sin(p);rideFrame[2]=cos(b);rideFrame[3]=sin(b);
 return contactPass(k,y,h,pitch,roll,yaw,steer)
}
function contactPass(k,y,h,pitch,roll,yaw,steer){
 const [track,rear,front,r,w]=runningGear[k.c],out=contactFloor;
 out.fill(-Infinity);
 if(W.bowl&&!k.fall&&!k.air&&!k.pod&&Number.isFinite(k.battleY)){
   const c=cos(h+yaw),s=sin(h+yaw);
   for(let i=0;i<4;i++){
     const x=i%2?track:-track,z=i<2?rear:front;
     const base=k.battleY+z*sin(pitch)+x*sin(roll)*cos(pitch);
     const delta=arenaDeck.surface(k.x+x*c+z*s,k.z+z*c-x*s,base+.5).y-base;
     out[i]=Math.abs(delta)<.74?lim(delta,-.18,.18):0
   }
   return out
 }
 if(W.bowl||k.fall||k.air&&k.airY>2)return out.fill(0);
 const ch=cos(h),sh=sin(h),cp=cos(pitch),sp=sin(pitch),cr=cos(roll),sr=sin(roll),
       cy=cos(yaw),sy=sin(yaw),cs=cos(steer),ss=sin(steer),v=tyreLocal,t=tyrePlane;
 const cut=k.cutT!=null,idx=cut?Math.floor(k.cutT):k.q;
 for(let n=idx-2;n<=idx+2;n++){
   const list=contactDeck.get(cut?'b'+k.cutIndex+'/'+n:trackIndex(n));
   if(!list)continue;
   const start=path[trackIndex(n)],end=path[trackIndex(n+1)];
   const lo=!cut&&start.spanT!=null?deckLift(start):0,hi=!cut&&start.spanT!=null?deckLift(end):0;
   for(const f of list){
     const moving=f.lift;
     if(k.x<f.x0-3||k.x>f.x1+3||k.z<f.z0-3||k.z>f.z1+3||y<f.y0+Math.min(lo,hi)-3||y>f.y1+Math.max(lo,hi)+3)continue;
     // Inverse of the vertex shader's turn(), including local steering yaw.
     for(let j=0;j<4;j++){
       const p=f.points[j],dx=p[0]-k.x,dy=p[1]-y+(moving?lo+(hi-lo)*moving[j]:0),dz=p[2]-k.z,
         side=dx*ch-dz*sh,along=dx*sh+dz*ch,up=dy*cp-along*sp,forward=dy*sp+along*cp,
         across=side*cr+up*sr;
       const X=across*cy-forward*sy,Y=up*cr-side*sr,Z=across*sy+forward*cy;
       const U=Y*rideFrame[0]-Z*rideFrame[1];
       v[j*3]=X*rideFrame[2]+U*rideFrame[3];v[j*3+1]=U*rideFrame[2]-X*rideFrame[3];
       v[j*3+2]=Y*rideFrame[1]+Z*rideFrame[0]
     }
     for(let a=0;a<4;a+=track?1:2){
       const x=a%2?track:-track,z=a<2?rear:front;
       for(let j=0;j<12;j+=3){
         const dx=v[j]-x,dz=v[j+2]-z;
         t[j]=a<2?dx:dx*cs-dz*ss;t[j+1]=v[j+1];t[j+2]=a<2?dz:dz*cs+dx*ss
       }
       const support=Math.max(treadSupport(0,3,6,w,r),treadSupport(0,6,9,w,r));
       if(support<2.8)out[a]=Math.max(out[a],support)
     }
   }
 }
 // At a launch lip the unsupported axle continues along the ramp tangent.
 if(!k.air)for(let i=0;i<4;i++)if(!Number.isFinite(out[i]))out[i]=out[i^2];
 if(!track){out[1]=out[0];out[3]=out[2]}
 for(let i=0;i<4;i++)out[i]=Number.isFinite(out[i])?Math.max(k.air?0:-2.8,out[i]+.012):0;
 return out
}
// Keep contact data for the full course, cull only the draw ranges.
let sections=[],baseCount=0,frustum=null;
function setViewBounds(w,h){
 const {F,roll}=fxCamera,tx=w/(2*F),up=h*.405/F,down=h*.595/F;
 frustum={tx,up,down,cr:cos(roll),sr:sin(roll),rx:Math.hypot(1,tx),ru:Math.hypot(1,up),rd:Math.hypot(1,down)}
}
// Project a bounding sphere using the same bank, pitch and asymmetric lens
// as the vertex shader. No ground-plane assumption on inverted sections.
function outside(x,y,z,r){
 const a=fxCamera,b=frustum;
 x-=a.x;y-=a.y;z-=a.z;
 const along=x*a.sn+z*a.cs,depth=along*a.co+y*a.si;
 if(depth< -r)return true;
 const side=x*a.cs-z*a.sn,lift=y*a.co-along*a.si;
 if(Math.abs(side*b.cr+lift*b.sr)>depth*b.tx+r*b.rx)return true;
 const v=lift*b.cr-side*b.sr;
 return v>depth*b.up+r*b.ru||-v>depth*b.down+r*b.rd
}
function sectionBounds(){
 const vertices=mesh.data||mesh;
 let first=baseCount;
 for(const s of sections){
   if(s.start!==first||s.end<s.start)throw Error('Invalid road range');
   first=s.end;
   let l=Infinity,b=l,n=l,r=-l,t=r,f=r;
   for(let i=9*s.start;i<9*s.end;i+=9){
     const x=vertices[i],y=vertices[i+1],z=vertices[i+2];
     l=Math.min(l,x);b=Math.min(b,y);n=Math.min(n,z);r=Math.max(r,x);t=Math.max(t,y);f=Math.max(f,z)
   }
   s.x=(l+r)/2;s.y=(b+t)/2;s.z=(n+f)/2;s.radius=Math.hypot(r-l,t-b,f-n)/2+5
 }
 if(first*9!==mesh.length)throw Error('Incomplete road mesh')
}
function drawCourse(k){
 place({...road,n:baseCount});
 let first=-1,last=0;
 const flush=()=>{if(first>=0)gl.drawArrays(gl.TRIANGLES,first,last-first);first=-1};
 for(const s of sections){
   if(Math.hypot(k.x-s.x,k.z-s.z)>s.radius+(W.bowl&&W.site&&s.y>6&&!adaptiveLow?475:285)||outside(s.x,s.y,s.z,s.radius)){flush();continue}
   if(first<0)first=s.start;
   last=s.end
 }
 flush()
}
// Three repeatable materials per venue, using the existing floor texture units.
// Draw at load time only. World coordinates keep the grain fixed while driving.
function venueMaterial(id,layer){
 const c=document.createElement('canvas'),size=layer===0&&!gpSmall?1024:512;
 c.width=c.height=size;
 const g=c.getContext('2d');g.scale(size/512,size/512);
 let seed=71*id+43*layer;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
 function line(p,col,w=1){
  g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.strokeStyle=col;g.lineWidth=w;g.stroke()
 }
 function disc(x,y,r,col){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=col;g.fill()}
 function repeat(p,col,w){
   for(const a of [-512,0,512])for(const b of [-512,0,512])line(p.map((v,i)=>v+(i%2?b:a)),col,w)
 }
 function pave(w,h,colors,seam,edge,grain=false){
   rect(0,0,512,512,seam);
   for(let j=0;j<512/h;j++)for(let i=-1;i<512/w;i++){
     const x=w*(i+(j%2)*.5),y=h*j;
     rect(x+1,y+1,w-2,h-2,colors[Math.floor(rand()*colors.length)]);
     line([x+2,y+h-3,x+2,y+2,x+w-3,y+2],edge,1.8);
     line([x+3,y+h-2,x+w-2,y+h-2,x+w-2,y+2],'#10102a55',2);
     if(grain){
       for(let n=0;n<7;n++){let a=x+6+rand()*w*.42,b=y+4+rand()*(h-9);line([a,b,a+30,b+1,a+w*.44,b-1],n%3?'#52261442':'#fff6ca52',1)}
       for(const a of [x+7,x+w-7])disc(a,y+h/2,1.6,'#392b31')
     }
   }
 }
 const wall=layer===2,ramp=layer===1;
 if(id===1){
   rect(0,0,512,512,wall?'#33769d':ramp?'#52a1c5':'#8dc7dc');
   for(let j=0;j<16;j++){
     let p=[];for(let x=0;x<=512;x+=8)p.push(x,j*32+11*sin(x*TAU/256+j)+6*cos(x*TAU/512));
     repeat(p,j%2?'#e4ffff30':'#447fc124',16+rand()*22)
   }
   for(let j=0;j<16;j++){
     let x=512*rand(),y=512*rand(),p=[x,y];
     for(let n=0;n<5;n++){x+=rand()*37-10;y+=rand()*28;p.push(x,y);if(n===2)repeat([x,y,x-19,y+6,x-31,y+21],'#eeffffaa',1)}
     repeat(p,'#24639452',4);repeat(p,'#e3ffffbf',1.35)
   }
   for(let j=0;j<450;j++)rect(512*rand(),512*rand(),rand()*22,.7,'#faffff70');
   if(wall)for(let x=0;x<512;x+=32)line([x,0,x+7,94,x-5,214,x+2,370,x,512],'#d8ffff44',5)
 }else if(id===2){
   if(wall)pave(128,64,['#914939','#b65f3c','#904330','#a44c33'],'#421f29','#ffaf67');
   else if(ramp){
     pave(128,128,['#66434a','#563a42'],'#251928','#fbac61');
     for(let x=8;x<512;x+=16)for(let y=8;y<512;y+=16)line([x-4,y+3,x+4,y-3],'#d8996c99',2)
   }else{
     pave(64,64,['#985541','#aa6548','#a76043','#98503b'],'#5c3031','#dd9062');
     for(let j=0;j<5;j++){
       let p=[],x=rand()*512,y=rand()*512;
       for(let n=0;n<9;n++)p.push(x+=rand()*37-14,y+=rand()*32);
       repeat(p,'#502735',6);repeat(p,'#ed6630',3);repeat(p,'#ffcb64',1)
     }
   }
 }else if(id===3){
   if(wall||ramp)pave(256,wall?32:16,wall?['#953337','#ac433a','#842e32']:['#c88b5b','#c48056','#db9964'],'#452634','#ffcf8c',true);
   else{
     pave(128,64,['#647f7e','#77928b','#78948a','#698782'],'#354f51','#b6caca');
     for(let i=0;i<14;i++){
       const x=rand()*512,y=rand()*512;
       for(let j=0;j<12;j++){
         const a=x+rand()*52,b=y+rand()*24;g.save();g.translate(a,b);g.rotate(rand()*TAU);
         g.fillStyle=j%3?'#ffaabd':'#ffdfe6';g.beginPath();g.ellipse(0,0,2,4,0,0,TAU);g.fill();g.restore()
       }
     }
   }
 }else if(id===4){
   if(ramp)pave(256,32,['#b46739','#cc814d','#cb905c'],'#542f2b','#ffcf89',true);
   else if(wall){
     pave(128,64,['#fff0ca','#f2d5a5','#ebcfab'],'#b99b80','#ffffee');
     for(let y=32;y<512;y+=128)for(let x=0;x<512;x+=32){
       rect(x,y,32,32,'#196194');line([x,y+16,x+16,y+2,x+32,y+16,x+16,y+30,x,y+16],'#63e5e1',3);disc(x+16,y+16,5,'#fff1be')
     }
   }else{
     pave(64,32,['#c8a178','#dbb989','#d6ad80','#e1bd91'],'#876b5a','#fff1ce');
     for(let x=0;x<512;x+=16)for(const y of [0,16,480,496]){
       rect(x+1,y+1,14,14,(x/16+y/16)%2?'#3b9aab':'#265d89');
       if(y===16||y===480)disc(x+8,y+8,3,'#e8e5bc')
     }
   }
 }else{
   rect(0,0,512,512,'#161834');
   const r=512/12,H=64;
   for(let i=0;i<=8;i++)for(let j=-1;j<=8;j++){
     const x=i*r*1.5,y=(j+i%2*.5)*H;
     const ring=s=>[0,1,2,3,4,5,6].flatMap(n=>[x+s*r*cos(n*TAU/6),y+s*H*.57735*sin(n*TAU/6)]);
     line(ring(.96),wall?'#fcce83':'#5786b5',2);
     g.fillStyle=wall?'#544678':ramp?'#486295':'#30365d';g.fill();
     line(ring(.86),'#c0ecff35',1);
     if((i+j)%4===0)line(ring(.81).slice(0,6),ramp?'#ffd66a':'#72fff6',2.6);
     disc(x,y,2,'#a9c6e6')
   }
 }
 for(let i=0;i<10500;i++)rect(rand()*512,rand()*512,rand()*2+.4,rand()*1.4+.3,i%2?'#ffffff29':'#10133123');
 return c
}
let materialVenue=0;
function bindVenue(id){
 if(materialVenue===id)return;
 for(let i=0;i<3;i++){
   gl.activeTexture(gl.TEXTURE5+i);gl.bindTexture(gl.TEXTURE_2D,floorTextures[i]);
   const tile=venueMaterial(id,i);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tile);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
   filterSurface();gl.generateMipmap(gl.TEXTURE_2D);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
   tile.width=tile.height=1
 }
 gl.activeTexture(gl.TEXTURE0);materialVenue=id
}
function venueQuad(a,b,c,d,n,layer){
 const wall=layer===2,span=wall?12:layer===1?14:24;
 for(const p of [a,b,c,a,c,d]){
   const u=wall&&Math.abs(n[0])>.5?p[2]:p[0],v=wall?(n[1]>.8?p[2]:-p[1]):p[2];
   mesh.push(...p,...n,u/span,v/span,-5-layer)
 }
}
function stadiumTileMesh(points,index){
 const p=points.map(a=>Array.isArray(a)?a:[a.x,a.y,a.z]),u=p[1].map((v,i)=>v-p[0][i]),v=p[2].map((v,i)=>v-p[0][i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],length=Math.hypot(...n)||1;
 for(let i=0;i<3;i++)n[i]/=length;if(index===5?n[1]>.5:n[1]<-.5)for(let i=0;i<3;i++)n[i]*=-1;
 const vertical=Math.abs(n[1])<.5;
 for(const j of [0,1,2,0,2,3]){const a=p[j],U=vertical?(Math.abs(n[0])>.5?a[2]:a[0]):a[0],V=vertical?a[1]:a[2];mesh.push(...a,...n,U/8,V/8,index===4?-7:index===5?-6:-4.70-index*.07);}
}
function build(){contactDeck.clear();contactKey=null;if(!W.bowl)foundation();
 if(W.bowl){arenaDeck.mesh({quad,finish:venueQuad,block,tile:stadiumTileMesh,dance:points=>{
   for(const i of [0,1,2,0,2,3]){
     const p=points[i];
     mesh.push(...p,0,1,0,p[0]/arenaDeck.scale,p[2]/arenaDeck.scale,-20);
   }
 }});// At the stands' viewing distance, retain the seat backs, tops and cushion faces.
 const stadiumBlock=(x,y,z,w,h,l,c,t)=>{
   if(((w===1.8&&l===1.3||l===1.8&&w===1.3)&&h===.34)||
      ((w===1.8&&l===.3||l===1.8&&w===.3)&&h===.8)){
     const dx=Math.abs(x)>Math.abs(z),s=-Math.sign(dx?x:z);
     const p=(a,b,d)=>dx?[x+d*w,y+b*h,z+a*l]:[x+a*w,y+b*h,z+d*l];
     quad(p(-1,-1,s),p(1,-1,s),p(t,1,s*t),p(-t,1,s*t),c,dx?[s,.15,0]:[0,.15,s]);
     quad(p(-t,1,-t),p(-t,1,t),p(t,1,t),p(t,1,-t),c);
   }else block(x,y,z,w,h,l,c,t)
 };
 if(W.site){
   arenaDeck.standFans=worldStands(W.site,(a,b,c,d,color)=>{
     const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=d[0]-a[0],v=d[1]-a[1],w=d[2]-a[2];
     const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u,len=Math.hypot(nx,ny,nz)||1;
     quad(a,b,c,d,color,[nx/len,Math.abs(ny)/len,nz/len])
   })
 }else GPStadium.mesh({quad,block:stadiumBlock,orb,tile:stadiumTileMesh});
 const chunks=arenaChunks(mesh);mesh=chunks.vertices;sections=chunks.ranges;baseCount=0;sectionBounds();return;}
 const track=venueScene.rail;
 for(let i=1;i<track.length;i++){
   const a=track[i-1],b=track[i],h=angle(a,b);
   function corner(p,d,y){return [p.x+cos(h)*d,height(p.x,p.z)+p.y+y,p.z-sin(h)*d]}
   for(const [left,right,y,col] of [[-2.55,2.55,-.22,'#40516c'],[-1.22,-1.02,0,'#89f4ff'],[1.02,1.22,0,'#ff9bcf']]){
     quad(corner(a,left,y),corner(b,left,y),corner(b,right,y),corner(a,right,y),col);
   }
 }
 for(let a of scenery){let y=height(a.x,a.z)-.35,idx=a.tile;
 for(let [dx,dy] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])mesh.push(a.x,y,a.z,(dx-.5)*a.ht,(dy-.04)*a.ht,1,(idx%6+dx)/8,(Math.floor(idx/6)+1-dy)/8,-1)}
 let [ground,accent,deep]=gardens[W.id],theme=colors[W.id];
 // Lift trim along the local deck normal. World-up alone collapses it at
 // the vertical sides of loops. The contact surface at y = 0 is unchanged.
 const pt=(p,d,y)=>{
   d*=p.width||1;
   const roll=p.bank||0,pitch=p.pitch||0,across=d*cos(roll)-y*sin(roll),forward=-y*cos(roll)*sin(pitch);
   const x=p.x+across*cos(p.h),z=p.z-across*sin(p.h);
   return [x+forward*sin(p.h),height(x,z)+(p.y||0)+d*sin(roll)+y*cos(roll)*cos(pitch),z+forward*cos(p.h)]
 };
 // Blend light across paving tiles while preserving separate UV seams,
 // curbs and overlapping routes. Accumulate each corner once per quad.
 const paveGroups=new Map(),paveData=[];
 function paving(a,b,l,r,L,R,y,from,to,cut){
   const corners=[pt(a,l,y),pt(a,r,y),pt(b,R,y),pt(b,L,y)];
    deckFace(...corners);
    const lateral=cut?[.5+.5*l/a.roadHalf,.5+.5*r/a.roadHalf,.5+.5*R/b.roadHalf,.5+.5*L/b.roadHalf]:[l*(a.width||1)/10,r*(a.width||1)/10,R*(b.width||1)/10,L*(b.width||1)/10];
   const right=corners[1].map((v,i)=>v-corners[0][i]),forward=corners[3].map((v,i)=>v-corners[0][i]);
   const normal=[forward[1]*right[2]-forward[2]*right[1],forward[2]*right[0]-forward[0]*right[2],forward[0]*right[1]-forward[1]*right[0]];
   const len=Math.hypot(...normal)||1;for(let i=0;i<3;i++)normal[i]/=len;
   const smooth=corners.map(([x,y,z])=>{
     const key=(cut?'b':'m')+Math.round(x*1000)+'/'+Math.round(y*1000)+'/'+Math.round(z*1000);
     let sum=paveGroups.get(key);
     if(!sum){sum=[0,0,0];paveGroups.set(key,sum)}
     for(let k=0;k<3;k++)sum[k]+=normal[k];
     return sum
   });
   for(const n of [0,1,2,0,2,3]){
     paveData.push(mesh.length+3,smooth[n]);mesh.push(...corners[n],...normal,lateral[n],n<2?from:to,cut?-6:-5)
   }
 }
 // Mount signs behind the outside rail. Follow the bank at the foot only
 // so both chevrons remain upright and easy to read from the approach.
 function bendBoard(p,side){
   const [x,y,z]=pt(p,side*13.55,1.1);
   const low=courseTurns.some(c=>c.side===side&&c.fans.some(o=>Math.hypot(x-o.edge.x,z-o.edge.z)<17));
   // Use low, rail-mounted panels in front of the portrait holders.
   const h=p.h+side*(low ? 1.29 : .39),w=low ? .72 : 1,heightScale=low ? .36 : 1;
   const at=(u,v,d=0)=>[x+u*w*cos(h)-d*sin(h),y+v*heightScale,z-u*w*sin(h)-d*cos(h)];
   function panel(l,b,r,t,d,color){quad(at(l,b,d),at(l,t,d),at(r,t,d),at(r,b,d),color)}
   for(const u of [-1.85,1.85])block(...at(u,.47),.115,low ? .49 : .67,.115,deep);
   panel(-2.85,.72,2.85,3.94,0,'#ffe28b');
   panel(-2.7,.87,2.7,3.79,.04,'#10182e');
   for(const u of [-1.12,1.12])for(const k of [-1,1]){
     const edge=2.33+k*1.18;
     quad(at(u+side*1.06,edge,.09),at(u+side*.04,edge,.09),at(u-side*1.08,2.33,.09),at(u-side*.06,2.33,.09),'#ffbf31');
   }
 }
 function alongDeck(p,q,a,b,t,y){
   const end=pt(q,b,y);
   return pt(p,a,y).map((x,i)=>x+t*(end[i]-x));
 }
 // Both gate styles are built in metres in the local road frame.
 function raceGate(p,choice=-1){
   const start=choice<0,side=start?0:shortcuts[choice].side,base=height(p.x,p.z)+(p.y||0);
   const half=start?Math.min(17,10.7*p.width):Math.min(10,5.45*p.width);
   const offset=side*6.42*p.width,span=13.65*p.width;
   const P=(x,y,z=0)=>[p.x+(x+offset)*cos(p.h)+z*sin(p.h),base+y,p.z-(x+offset)*sin(p.h)+z*cos(p.h)];
   const ink='#132042',steel='#37476c',brass='#ffbc42',shine='#fff5ca',aqua='#51ffe1';
   const facing=[-sin(p.h),0,-cos(p.h)];
   function beam(l,r,y,h,d,c,highlight=steel){
     const A=P(l,y,-d),B=P(r,y,-d),C=P(r,h,-d),D=P(l,h,-d);
     const E=P(l,y,d),F=P(r,y,d),G=P(r,h,d),H=P(l,h,d);
     quad(A,B,C,D,c,facing);quad(E,F,G,H,c);quad(D,C,G,H,highlight);quad(A,B,F,E,ink);
     quad(A,D,H,E,steel);quad(B,C,G,F,steel)
   }
   const foot=start?9:6.9,top=foot+half*(start?.5:.375),neon=start?brass:aqua;
   const post=(s)=>{
     const x=s*span-offset,[wx,,wz]=P(x,0),ground=height(wx,wz)-base-.44,w=start?.9:.38;
     beam(x-w,x+w,ground,top+.56,.77,ink,steel);
     beam(x-w*1.48,x+w*1.48,ground,ground+2.5,1,steel,theme);
     beam(x-w*.47,x+w*.47,ground+2.5,top+.12,.80,theme);
     beam(x-w*.10,x+w*.10,ground+2.5,top+.12,.83,shine);
     for(const h of [.5,1.9])beam(x-w*1.5,x+w*1.5,ground+h,ground+h+.22,1.02,neon);
     beam(x-w*1.2,x+w*1.2,top+.55,top+.91,.9,neon,shine);
     orb(...P(x,top+1.12),w*.75,w*.76,w*.75,shine,8,4);
     const edge=s*half;
     beam(Math.min(edge,x),Math.max(edge,x),foot+.2,foot+.94,.57,ink,theme);
     beam(Math.min(edge,x),Math.max(edge,x),foot+.22,foot+.34,.60,neon);
     quad(P(x,foot-2,-.39),P(x,foot-.5,-.39),P(edge,foot+.71,-.39),P(edge,foot+.28,-.39),steel,facing);
     if(start){
       beam(Math.min(edge,x),Math.max(edge,x),foot+1,top-.55,.47,theme,shine);
       const n=Math.max(2,Math.round(Math.abs(x-edge)/1.56)),dx=(x-edge)/n,dy=(top-foot-1.55)/4;
       for(let j=0;j<n;j++)for(let k=0;k<4;k++){
         const u=edge+j*dx,v=foot+1+dy*k;
         quad(P(u,v,-.5),P(u+dx,v,-.5),P(u+dx,v+dy,-.5),P(u,v+dy,-.5),(j+k)%2?ink:white,facing)
       }
       beam(Math.min(edge,x),Math.max(edge,x),top-.54,top-.27,.53,brass,shine);
       for(let j=0;j<3;j++){
         const y=top+.12,u=x-s*(2+j*1.7);
         quad(P(u,y,-.27),P(u-s*1.2,y,-.27),P(u-s*2,y+1.64-j*.3,-.27),P(u-s*.8,y+1.64-j*.3,-.27),j===0?brass:theme,facing)
       }
     }
   };
   if(start){post(-1);post(1)}else post(side);
   beam(-half-.4,half+.4,foot-.32,top+.32,.74,ink,theme);
   for(const y of [foot-.3,top+.09])beam(-half-.24,half+.24,y,y+.18,.8,neon,shine);
   const corners=[P(-half,foot,-.77),P(half,foot,-.77),P(half,top,-.77),P(-half,top,-.77)];
   const y=start?0:256+choice*192,h=start?256:192;
   for(const n of [0,1,2,0,2,3])mesh.push(...corners[n],...facing,(n===0||n===3?1028:2044)/2048,(y+(n<2?h-4:4))/2048,-3.375);
 }
 // A flared mouth and exit surround a recessed-color racing surface. The paired
 // chevrons share the direction of travel used by the shortcut controller.
 sections=[];baseCount=mesh.length/9;
 for(const [branch,{pts,design}] of shortcuts.entries()){
   let metres=0;
   for(let j=0;j<pts.length-1;j++){
     contactKey='b'+branch+'/'+j;
     if(j%10===0)sections.push({start:mesh.length/9});
     const p=pts[j],q=pts[j+1],w=p.roadHalf,v=q.roadHalf,ink=roadFinishes[W.id][2];
     const ribbon=(l,r,L,R,y,c)=>{
       const corners=[pt(p,l,y),pt(p,r,y),pt(q,R,y),pt(q,L,y)];
       if(y>.04&&l*r>0)deckFace(...corners);quad(...corners,c)
     };
     ribbon(-w-.20,w+.20,-v-.20,v+.20,.008,roadFinishes[W.id][0]);
     const length=dist(p,q),from=metres%10/10;
     for(let band=0;band<6;band++){
       const l=band/3-1,r=(band+1)/3-1;
       paving(p,q,l*w,r*w,l*v,r*v,.04,from,from+length/10,true);
     }
     metres+=length;
     const junction=p.junction||0;
     if(j<10||j>=pts.length-11){
       const color=j<10?'#43ffea':'#ffbc40';
       for(const side of [-1,1]){
         const line=(a,b,t,y)=>alongDeck(p,q,a*side,b*side,t,y);
         const dash=(d,t,y,c)=>quad(line(w-d,v-d,0,y),line(w-.62,v-.62,0,y),line(w-.62,v-.62,t,y),line(w-d,v-d,t,y),c);
         dash(1.34,.84,.12,'#19213a');dash(1.15,.75,.16,color);
       }
     }
     if(!junction&&j%3===0)ribbon(-.085,.085,-.085,.085,.06,'#c7c4cd');
     for(const side of [-1,1]){
       if(junction&(side<0?1:2))continue;
       if(p.brakeMark)ribbon(side*(w-1.28),side*w,side*(v-1.28),side*v,.102,p.brakeMark>100?'#ffdb58':'#ff593f');
       const curb=j%2?white:roadFinishes[W.id][2];
       ribbon(side*(w-.12),side*(w+.18),side*(v-.12),side*(v+.18),.095,curb);
       ribbon(side*(w-.35),side*(w-.11),side*(v-.35),side*(v-.11),.19,j%4===3?white:ink);
       const lip=side*(w+.43),tail=side*(v+.43);
       quad(pt(p,side*w,.18),pt(p,lip,.32),pt(q,tail,.32),pt(q,side*v,.18),j%3?deep:ink);
       quad(pt(p,lip,.32),pt(p,lip,-.05),pt(q,tail,-.05),pt(q,tail,.32),roadFinishes[W.id][1]);
     quad(pt(p,side*w,.21),pt(q,side*v,.21),pt(q,side*v,.86),pt(p,side*w,.86),deep);
     quad(pt(p,side*w,.86),pt(q,side*v,.86),pt(q,tail,.87),pt(p,lip,.87),shortcuts[branch].extraRows?'#ffc451':'#4afcdb');
       if(j%12===0){const [x,y,z]=pt(p,side*(w+.6),0);
         block(x,y+.52,z,.24,.52,.24,deep,.76);block(x,y+1.03,z,.22,.12,.22,ink)}
     }
     if(j%12===6&&!junction){
       for(const side of [-1,1]){
         const [x,y,z]=pt(p,side*(w+.62),0),rise=p.y||0;
         if(rise>1.5)block(x,y-rise*.5,z,.48,rise*.5+.28,.64,deep,.78);
         if(design===0){block(x,y+1.45,z,.18,1.45,.18,deep);orb(x,y+3.1,z,.38,.42,.38,ink,8,4)}
         if(design===1){const f=pt(q,side*(v+.62),1.8);quad([x,y+1.8,z],[x,y+2.12,z],[f[0],f[1]+.32,f[2]],f,ink)}
         if(design===2){block(x,y+2.2,z,.22,2.2,.22,deep);block(x,y+4.35,z,.46,.23,.46,ink)}
         if(design===3){const f=pt(q,side*(v+.62),2.8);quad([x,y+3.7,z],[x,y+1.7,z],[f[0],f[1]-.6,f[2]],f,accent)}
         if(design===4){block(x,y+2,z,.28,2,.28,deep);orb(x,y+4.1,z,.55,.27,.55,ink,8,4)}
       }
     }
     if(j===1||j===4||j===pts.length-6||j===pts.length-3||!junction&&(j===6||j===30||j===54)){
       // Follow the actual fork tangent, even on a banked rejoin.
       const color=j<6?'#43ffea':j>=pts.length-6?'#ffbc40':ink;
       const at=(x,t,y)=>alongDeck(p,q,x,x,t,y);
       const span=Math.min(1,5/Math.max(length,.1));
       for(const side of [-1,1]){
         const wing=(a,b,c,y,col)=>quad(at(side*a,0,y),at(side*b,0,y),at(0,span*c,y),at(0,span*(c-.36),y),col);
         wing(1.05,3,1,.18,'#172139');
         wing(1.39,2.68,.93,.22,color);
         wing(1.44,1.84,.74,.24,white);
       }
     }
     sections[sections.length-1].end=mesh.length/9;
   }
 }
 if(W.bowl){block(0,-.24,0,76,.20,76,'#666981');for(let a of islands){block(a.x,1,a.z,4,1,4,dark,.94);block(a.x,5,a.z,2,4,2,white,.65);block(a.x,9,a.z,1.65,.8,1.65,gold);block(a.x,10.4,a.z,2,.65,2,'#dd475b',.1)}}
 let roadMetres=0;if(W.bowl)baseCount=mesh.length/9;
 for(let i=0;i<N;i++){let a=path[i],b=path[(i+1)%N];contactKey=W.bowl?null:i;
 if(i%3===0)sections.push({start:mesh.length/9});
 const sector=sections[sections.length-1];

 let strip=(a,b,l,r,y,t,c)=>{
   const corners=[pt(a,l,y),pt(a,r,t),pt(b,r,t),pt(b,l,y)];
   // Thin paint and reflective strips should never lift the suspension.
   if(l!==r&&y>=0&&t>=0&&y<=.27&&t<=.27&&
      (y===0&&t===0||l*r>0&&Math.abs(l)>=11.9&&y<.25||l===-12&&r===12&&y===.07))deckFace(...corners);
   quad(...corners,c)
 };
 // Keep the authored checkpoints fixed. Between them, round the
 // silhouette of tight bends and carry the same curve into the barriers.
 const bend=Math.abs(wrap(b.h-a.h)),lengthXZ=dist(a,b);
 const roundBend=i>0&&!a.junction&&!b.junction&&!a.lip&&!a.pad&&!a.magnet&&!a.landingLight&&!a.gridZone&&
   (!a.type||a.type==='hairpin')&&!stunt(b)&&bend>.052&&lengthXZ>1;
 const cuts=W.bowl?3:a.type==='screw'?Math.max(1,Math.ceil(Math.abs(wrap((b.bank||0)-(a.bank||0)))/.105)):roundBend?(bend>.17?4:2):1;
 const sampleRoad=u=>{
   const p=(({width:(a.width||1)+((b.width||1)-(a.width||1))*u,bank:(a.bank||0)+wrap((b.bank||0)-(a.bank||0))*u,y:(a.lip?0:a.y||0)*(1-u)+(b.y||0)*u,pitch:(a.pitch||0)+wrap((b.pitch||0)-(a.pitch||0))*u,x:a.x+(b.x-a.x)*u,z:a.z+(b.z-a.z)*u,h:a.h+wrap(b.h-a.h)*u}));
   if(roundBend&&u>0&&u<1){
     const adjust=(a,b,d)=>u*(1-u)*((1-u)*(lengthXZ*a-d)-u*(lengthXZ*b-d));
     const dx=adjust(sin(a.h),sin(b.h),b.x-a.x),dz=adjust(cos(a.h),cos(b.h),b.z-a.z);
     const gain=.32/Math.hypot(.32,dx,dz);
     p.x+=dx*gain;p.z+=dz*gain
   }
   return p
 };
 for(let j=0;j<cuts;j++){
 const mix=f=>sampleRoad((j+f)/cuts),p=mix(0),q=mix(1);
 const deckStart=mesh.length;
 if(!W.bowl){const length=Math.hypot(dist(p,q),q.y-p.y),from=roadMetres%10/10;
 for(let v=-12;v<12;v+=4){
   if(a.pad&&!a.lip)strip(p,q,v,v+4,0,0,a.type==='glider'?aqua:gold);
   else paving(p,q,v,v+4,v,v+4,0,from,from+length/10,false);
 }roadMetres+=length;
 roadDetails(W.id,i,a,(u,v,l,r,color)=>{
   const lo=roundBend?Math.max(0,u*cuts-j):u,hi=roundBend?Math.min(1,v*cuts-j):v;
   if(hi>lo)strip(mix(lo),mix(hi),l,r,.045,.045,color)
 });
 if(a.type==='tunnel'){
   // Recessed running lights follow the tunnel's actual banking and width.
   for(const side of [-1,1]){
     strip(p,q,side*13.72,side*13.99,.38,.38,deep);
     strip(mix(.06),mix(.86),side*13.72,side*13.99,.42,.42,accent);
     for(let n=0;n<3;n++){
       const u=mix(.11+n*.28),v=mix(.25+n*.28);
       strip(u,v,side*13.92,side*13.92,1.48,1.74,accent);
       strip(u,v,side*13.91,side*13.91,1.53,1.61,white)
     }
   }
   const top=12+W.id%4*1.4,roof=t=>Math.max(0,sin(t))**profiles[W.id][1];
   const shell=(u,v,a,b,r,c)=>strip(u,v,15*r*cos(a),15*r*cos(b),top*r*roof(a),top*r*roof(b),c);
   const entrance=path[trackIndex(i-1)].type!=='tunnel',exit=b.type!=='tunnel';
   for(let facet=0;facet<30;facet++){
     const panel=Math.floor(facet/3),A=facet*Math.PI/30,B=(facet+1)*Math.PI/30;
     if(W.id===2){
       shell(p,q,A,B,1.48,['#08456c','#08638e','#087ca4','#139abd','#42c7d4'][Math.min(panel,9-panel)]);
       if(facet%5===0)shell(p,q,A,A+.011,.997,'#79ebfa');
       if(facet===7||facet===22)shell(mix(.09),mix(.64),A,A+.016,.99,'#d6ffff')
     }else      shell(p,q,A,B,1,panel===2||panel===7?deep:dark);
     shell(p,mix(.06),A,B,.986,i%3?deep:accent);
     if(facet%3===1&&(panel===3||panel===6)){
       const angle=(A+B)*.5;
       shell(p,q,angle-.032,angle+.032,.962,'#0a152d');
       shell(mix(.07),mix(.94),angle-.016,angle+.016,.956,theme);
       shell(mix(.12),mix(.8),angle-.006,angle+.006,.952,white)
     }
     if(entrance||exit){
       const end=entrance?p:q,inner=entrance?mix(.13):mix(.87);
       const arc=(t,r)=>pt(end,15*r*cos(t),top*r*roof(t));
       for(const [r,R,c] of [[.971,1,white],[1,1.085,panel%2?theme:accent],[1.085,1.13,deep]]){
         quad(arc(A,r),arc(B,r),arc(B,R),arc(A,R),c)
       }
       shell(end,inner,A,B,1.13,deep);
       shell(end,inner,A,B,.971,panel===4||panel===5?white:theme);
     }
   }
 }
 if(a.landingLight){
   for(const s of [-1,1]){
     for(const k of [0,.42]){
       quad(pt(mix(k),s*7.1,.086),pt(mix(k+.12),s*7.1,.086),pt(mix(k+.46),s*9.35,.086),pt(mix(k+.34),s*9.35,.086),k?white:'#55ffe1');
     }
   }
   for(const side of [-1,1]){
     strip(p,mix(.34),side*9.7,side*11.1,.12,.12,'#e6fff4');
     const [x,y,z]=pt(p,side*13.8,.36);block(x,y,z,.42,.28,.58,deep);block(x,y+.28,z,.33,.10,.44,'#98f5df');
   }
 }
 if(a.magnet){
 strip(p,q,-12,12,.07,.07,'#242443');
 for(let s of [-1,1]){let c=s<0?'#42ffff':'#ff64bc';strip(p,q,s*10.8,s*11.65,.10,.10,c);for(let j=0;j<6;j++)strip(mix((j+.12)/6),mix((j+.6)/6),s*8.5,s*10,.11,.11,c)}
 for(let x of [-5,0,5]){strip(mix(.24),mix(.37),x-1.6,x+1.6,.13,.13,'#ddefff');for(let d of [-1,1]){strip(mix(.34),mix(.70),x+d*.78,x+d*1.6,.13,.13,'#ddefff');strip(mix(.70),mix(.84),x+d*.78,x+d*1.6,.13,.13,d<0?'#42ffff':'#ff64bc')}}
 }
 if(a.pad&&!a.lip)for(let l of [-7,0,7])for(let s of [-1,1])quad(pt(mix(.18),l+s*2.6,.10),pt(mix(.42),l+s*2.6,.10),pt(mix(.87),l,.10),pt(mix(.63),l,.10),deep);
 if(a.type==='bridge'){let start=i;while(path[start-1]?.type==='bridge')start--;let cable=n=>2.3+10*Math.cos((n-4)*Math.PI/16)**2;
   const n=i-start;
   for(const s of [-1,1]){
     const d=s*14,h=cable(n);
     quad(pt(p,d,h),pt(p,d,h+.36),pt(q,d,cable(n+1)+.36),pt(q,d,cable(n+1)),accent);
     quad(pt(p,d,h+.36),pt(p,d+.12,h+.31),pt(q,d+.12,cable(n+1)+.31),pt(q,d,cable(n+1)+.36),white);
     if(n%2===0){
       block(...pt(p,d,h*.5),.105,h*.5,.105,gold);
       block(...pt(p,d,h+.16),.22,.25,.22,white);
     }
     if(n===4||n===20){
       block(...pt(p,d,6),1,7,1,deep,.72);
       for(const y of [1.6,9.3,12.7])block(...pt(p,d,y),1.08,.24,1.08,accent);
       block(...pt(p,d,14),.8,1,.8,accent,.035);
       orb(...pt(p,d,15.1),.38,.49,.38,white,8,4);
       const rail=(x,y,z)=>{const r=pt(p,s*x,y);return [r[0]+sin(p.h)*z,r[1],r[2]+cos(p.h)*z]};
       for(const front of [-.47,.47]){
         quad(rail(14,9,front),rail(14,10.6,front),rail(7.5,12,front),rail(7.5,11.35,front),theme);
         quad(rail(14,9,front),rail(14,9.25,front),rail(7.5,11.6,front),rail(7.5,11.35,front),gold);
         quad(rail(14,11.8,front),rail(14,12.78,front),rail(0,12.78,front),rail(0,11.8,front),deep);
         quad(rail(14,12.78,front),rail(14,13.04,front),rail(0,13.04,front),rail(0,12.78,front),accent)
       }
       quad(rail(14,11.8,-.47),rail(0,11.8,-.47),rail(0,11.8,.47),rail(14,11.8,.47),dark);
       quad(rail(14,13.04,-.47),rail(0,13.04,-.47),rail(0,13.04,.47),rail(14,13.04,.47),theme)
     }
   }
 }
 if(a.type==='screw')for(const side of [-1,1]){
   strip(p,q,side*10.8,side*11.15,.065,.065,'#b3fff1');
   if(i%2===0)strip(p,mix(.42),side*9.8,side*10.45,.07,.07,accent);
 }
 if(stunt(a))for(const s of [-1,1]){
   const c=s<0?'#42f9ff':'#ff6fc3';
   if(a.type==='loop')strip(p,q,s*10.7,s*11.2,.065,.065,accent);
   // Segmented induction coils around the outside edges.
   strip(p,q,s*13.36,s*13.78,-.74,-.41,deep);
   strip(p,q,s*13.78,s*13.78,-.41,.28,dark);
   strip(p,q,s*13.78,s*13.39,.28,.28,theme);
   strip(mix(.04),mix(.94),s*13.62,s*13.43,.306,.306,c);
   if(i%3===0&&j===0){
     const at=(l,t,h)=>pt(sampleRoad(t),s*l,h);
     for(const t of [.11,.48]){
       quad(at(9.9,t,.092),at(9.9,t+.175,.092),at(8.1,t+.32,.092),at(8.1,t+.145,.092),c);
       quad(at(8.1,t+.145,.092),at(8.1,t+.32,.092),at(6.3,t+.175,.092),at(6.3,t,.092),c)
     }
   }
 }
 if(a.type==='glider'&&!a.lip&&a.y>0){
   for(const s of [-1,1]){
     strip(p,q,s*11.18,s*11.51,.12,.12,white);
     strip(p,mix(.69),s*10.48,s*11,.12,.12,a.pad?deep:'#55ffef');
     if(i%3===0)for(const [d,h,w,c] of [[12.9,.74,.18,dark],[12.9,1.55,.23,white],[12.9,1.96,.19,'#55ffef']]){
       block(...pt(p,s*d,h),w,h<1?.74:.21,w,c)
     }
   }
 }
 if((roundBend||j===0)&&!a.pad&&!a.magnet&&!a.junction){
   const span=Math.min(.64,4.2/Math.max(.01,roundBend?lengthXZ:dist(p,q)));
   const end=roundBend?Math.min(1,span*cuts-j):span;
   if(end>0)strip(p,mix(end),-.135/p.width,.135/p.width,.035,.035,'#e1ddda')
 }
 if(i===0&&j===0)for(let row=0;row<2;row++)for(let v=-12;v<12;v+=2){
   const t=Math.min(.42,1.65/Math.max(.1,dist(p,q)));
   strip(mix(row*t),mix((row+1)*t),v,v+2,.06,.06,(v/2+row)%2?white:dark);
 }
 for(let s of [-1,1]){if((a.junction||0)&(s<0?1:2)){strip(p,q,s*12,s*13.4,.005,.005,roadFinishes[W.id][0]);
   if(!a.type){
     groundFace(pt(p,s*13.4,-.05),pt(q,s*13.4,-.05),pt(q,s*27,-.42),pt(p,s*27,-.42));
     groundFace(pt(p,s*27,-.42),pt(q,s*27,-.42),pt(q,s*48,-1),pt(p,s*48,-1));
     groundFace(pt(p,s*48,-1),pt(q,s*48,-1),pt(q,s*55,-8.5),pt(p,s*55,-8.5));
   }
   continue}strip(p,q,s*11.6,s*11.8,.026,.026,white);if(i%2===0&&(!roundBend||.34*cuts>j))strip(p,mix(roundBend?Math.min(1,.34*cuts-j):.34),s*12.32,s*12.51,.265,.265,'#60fffc');
 let paint=roadFinishes[W.id][2],n=roundBend?Math.max(1,Math.min(3,Math.round(lengthXZ*2/(9*cuts)))):Math.max(2,Math.min(6,2*Math.round(dist(p,q)/9)));
 for(let m=0;m<n;m++){let u=mix(m/n),v=mix((m+1)/n),c=(m+(roundBend?j*n:0))%2?white:paint;strip(u,v,s*11.92,s*12.25,.035,.24,c);strip(u,v,s*12.25,s*13.4,.24,.21,c);strip(u,v,s*12.25,s*12.32,.25,.25,'#e3f4ff');strip(u,v,s*13.4,s*13.4,.21,-.08,deep)}
 if(railPlan()[i]===s||rails[i]===2){let d=s*13.25;
 if(rails[i]===s&&j===0&&i%4===1&&!a.glideZone&&!a.gridZone&&!a.junction)bendBoard(p,s);
 strip(p,q,d,d,.43,.55,deep);strip(p,q,d,d,.52,1.14,'#68798d');
 strip(p,q,d-s*.04,d-s*.04,.59,.67,'#38475f');strip(p,q,d,d-s*.09,.79,.92,'#cedfe7');strip(p,q,d,d+s*.27,1.14,1.14,white);
 for(let m=0;m<n;m++){let u=mix(m/n);block(...pt(u,d+s*.19,.57),.105,.65,.105,deep);strip(u,mix((m+.18)/n),d-s*.11,d-s*.11,.86,1.09,'#ffac41')}}
 else if(!stunt(a)){
   const d=13.25*s;
   strip(p,q,d,d,.19,.78,deep);
   strip(p,q,d,d+s*.23,.79,.79,i%4?accent:white);
   strip(p,q,d-s*.02,d-s*.02,.56,.68,'#82edff')
 }
if(a.type){strip(p,q,s*13.4,s*13.4,-.7,.12,theme);if(a.type==='bridge'){strip(p,q,s*13,s*13,1.2,1.6,gold);if(i%3===0){let v=pt(a,s*13,-a.y*.5);block(...v,.52,a.y*.5+1.6,.52,theme)}}continue}const apron=surroundings[W.id],outer=15.8,inner=13.4;
 strip(p,q,s*inner,s*outer,.14,-.06,apron[3]);
 const joint=mix(Math.min(.18,.22/Math.max(1,dist(p,q))));
 if([0,4,9,10,11].includes(W.id)){
   strip(p,joint,s*13.5,s*15.65,.17,-.018,apron[1]);
   if(i%4===1&&(!roundBend||j===0)){const cap=mix(Math.min(.85,2/Math.max(1,dist(p,q))));
     strip(p,cap,s*14.2,s*15.12,.11,.025,deep);
     for(let n=1;n<5;n++){let at=n*.18*Math.min(.85,2/Math.max(1,dist(p,q)));
       strip(mix(at),mix(at+.009),s*14.24,s*15.08,.13,.045,apron[2])}
   }
 }else{
   groundFace(pt(p,s*13.6,.16),pt(q,s*13.6,.16),pt(q,s*15.7,-.015),pt(p,s*15.7,-.015));
 }
 groundFace(pt(p,s*outer,-.06),pt(q,s*outer,-.06),pt(q,s*27,-.42),pt(p,s*27,-.42));
 groundFace(pt(p,s*27,-.42),pt(q,s*27,-.42),pt(q,s*48,-1),pt(p,s*48,-1));
 groundFace(pt(p,s*48,-1),pt(q,s*48,-1),pt(q,s*55,-8.5),pt(p,s*55,-8.5));}}
 else strip(p,q,0,0,0,1.35,i%2?gold:dark);
 if(a.spanT!=null&&[0,4,8].includes(W.id)){
   
   for(let n=deckStart;n<mesh.length;n+=9){
     const vertices=mesh.data||mesh,t=spanWeight(a,b,vertices[n],vertices[n+2]);

     vertices[n+4]=30+(1-t)*sin(Math.PI*a.spanT)**2+t*sin(Math.PI*(a.spanT+1/24))**2;
   }
 }
 }
 if(i===0)raceGate(a);
 for(let n=0;n<shortcuts.length;n++)if(i===shortcuts[n].start-3)raceGate(a,n);

 if(!a.type&&!a.junction&&!a.gridZone&&!a.glideZone&&i%12===0&&clearSite(offset(a,-(37+i%9)*a.width),6)){let [x,y,z]=pt(a,(i%4?1:-1)*(37+i%9),0),ht=6+(i*17%13);if([1,2,6,7].includes(W.id)){block(x,y+3,z,.46,3,.46,'#775344');if(W.id===6)for(let n=0;n<3;n++)block(x,y+4+n*2,z,3-n*.48,2,3-n*.48,n===2?white:'#5e999d',.03);else orb(x,y+6,z,4,W.id===7?2:4,3.8,theme,7,4)}else{block(x,y+ht*.5,z,2.4,ht*.5,2.4,theme,.73);block(x,y+ht+1.7,z,1.84,1.7,1.84,gold,.04);block(x,y+ht*.81,z,2,.19,2,dark)}}
 sector.end=mesh.length/9;}
 // At a fork the front and rear wheels may be on different decks. Share
 // only nearby faces at the two joins, keeping overpasses independent.
 const sharedFaces=new Map();
 function link(key,faces){
   if(!sharedFaces.has(key))sharedFaces.set(key,new Set());
   const targets=sharedFaces.get(key);
   for(const face of faces)targets.add(face)
 }
 for(const [index,c] of shortcuts.entries())for(const window of [c.inlet,c.merge]){
   for(let j=window.lo;j<window.hi;j++){
     const key='b'+index+'/'+j,branch=contactDeck.get(key);
     if(!branch||c.pts[j].y>0&&c.pts[j+1].y>0)continue;
     for(const i of window.roads){
       const main=contactDeck.get(i);if(!main)continue;
       const p=c.pts[j],q=c.pts[j+1];
       if(dist(path[i],p)>dist(path[i],path[i+1])+dist(p,q)+13.5*Math.max(path[i].width,path[i+1].width)+Math.max(p.roadHalf,q.roadHalf)+4)continue;
       const near=(f,g)=>f.x0<=g.x1+3&&g.x0<=f.x1+3&&f.z0<=g.z1+3&&g.z0<=f.z1+3&&f.y0<=g.y1+.4&&g.y0<=f.y1+.4;
       link(i,branch.filter(f=>main.some(g=>near(f,g))));
       link(key,main.filter(f=>branch.some(g=>near(f,g))));
     }
   }
 }
 for(const [key,faces] of sharedFaces){const deck=contactDeck.get(key);for(const face of faces)deck.push(face)}
 const vertices=mesh.data||mesh;
 for(const vec of paveGroups.values()){
   const len=Math.hypot(...vec)||1;
   for(let k=0;k<3;k++)vec[k]/=len
 }
 for(let i=0;i<paveData.length;i+=2){
   const j=paveData[i],normal=paveData[i+1];
   if(Math.abs(normal[0])+Math.abs(normal[1])+Math.abs(normal[2])>.5){
     vertices[j]=normal[0];if(vertices[j+1]<30)vertices[j+1]=normal[1];vertices[j+2]=normal[2]
   }
 }
 sectionBounds();
}
function make(fn){mesh=fn===build&&!W.bowl&&gpSmall?courseBuffer():[];fn();
 let extent=0;
 if(fn!==build)for(let i=0;i<mesh.length;i+=9){
   let r=mesh[i]**2+mesh[i+1]**2+mesh[i+2]**2;
   if(mesh[i+8]===-1||mesh[i+8]===-3)r=2*(r+mesh[i+3]**2+mesh[i+4]**2);
   extent=Math.max(extent,r)
 }
 const data=mesh.data?mesh.data.subarray(0,mesh.length):new Float32Array(mesh),n=data.length/9;mesh=[];
 const indexed=fn!==build&&frustum?indexedMesh(data):null;
 const b=gl.createBuffer();buffers.push(b);gl.bindBuffer(gl.ARRAY_BUFFER,b);
 gl.bufferData(gl.ARRAY_BUFFER,indexed?indexed.vertices:data,gl.STATIC_DRAW);
 let ib=null;
 if(indexed){
   ib=gl.createBuffer();buffers.push(ib);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
   gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indexed.indices,gl.STATIC_DRAW)
 }
 return {b,ib,n,radius:Math.sqrt(extent)+3}
}
function indexedMesh(data){
 const n=data.length/9;if(n<180||n>180000)return null;
 const src=new Uint32Array(data.buffer,data.byteOffset,data.length),mask=(1<<Math.ceil(Math.log2(2*n)))-1,slots=new Uint32Array(mask+1);
 const vertices=new Float32Array(Math.min(n,65535)*9),indices=new Uint16Array(n),dst=new Uint32Array(vertices.buffer);
 let count=0;
 for(let i=0,p=0;i<n;i++,p+=9){
   let key=0x811c9dc5;
   for(let j=0;j<9;j++)key=Math.imul(key^src[p+j],16777619);
   let at=(key^(key>>>16))&mask;
   while(slots[at]){
     const offset=(slots[at]-1)*9;
     let j=0;while(j<9&&dst[offset+j]===src[p+j])j++;
     if(j===9)break;
     at=(at+1)&mask
   }
   if(!slots[at]){
     if(count>=65535)return null;
     for(let j=0;j<9;j++)dst[count*9+j]=src[p+j];
     slots[at]=++count
   }
   indices[i]=slots[at]-1
 }
 return count<n*.87?{vertices:vertices.subarray(0,count*9),indices}:null
}
function place(m,x=0,y=0,z=0,h=0,pitch=0,roll=0,yaw=0){
 if(frustum&&m.radius&&m.b!==road?.b&&outside(x,y,z,m.radius))return;
 gl.uniform2f(u.localYaw,cos(yaw),sin(yaw));gl.bindBuffer(gl.ARRAY_BUFFER,m.b);for(let i=0;i<3;i++)gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12);gl.uniform3f(u.origin,x,y,z);gl.uniform4f(u.rot,cos(h),sin(h),cos(pitch),sin(pitch));gl.uniform1f(u.roll,roll);if(m.ib){gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ib);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0)}else gl.drawArrays(gl.TRIANGLES,m.first||0,m.n)}
function fluxMesh(frame,glow){
 // Branching wheel-to-rail filaments in the chassis coordinate frame.
 for(let side of [-1,1])for(let end of [-1,1])for(let j=0;j<4;j++){
 let c=glow?(side<0?'#168cff':'#aa37ff'):(side<0?'#91ffff':'#ffcaff'),phase=frame*TAU/12+j*2.3+end,span=.58+.19*j+.12*sin(phase),z=end*.99;
 let x0=side*1.04,y0=.48,z0=z,tip=[side*(1.1+span),.015,z-.28-j*.31];
 function line(a,b,r){for(let axis of [0,1]){let v=(p,d)=>p.map((t,i)=>t+(i===axis?d:0));quad(v(a,-r),v(a,r),v(b,r),v(b,-r),c)}}
 let a=[x0,y0,z0];for(let n=1;n<=6;n++){let t=n/6,k=sin(Math.PI*t),b=[x0+(tip[0]-x0)*t+.12*k*sin(phase+n*4),y0*(1-t)+.19*k*(1+sin(n*3.4+phase)),z+(tip[2]-z)*t+.12*k*cos(phase+n*4)];line(a,b,glow?.074:.017);if(n===4&&j%2===0)line(b,[tip[0]+side*.16,.02,tip[2]+.18],glow?.04:.011);a=b}
 line(tip,[tip[0],.018,tip[2]-.36],glow?.075:.023);
 }
}
// One rigid half per draw, swept back around the centre hinge at launch.
// Each loft station gives span, height, sweep, half chord and rise to the nose.
const wingTips=[];
function wings(d,side){
 const V=(x,y,z)=>[side*x,y,z],alloy='#33415c',rim='#fff7da';
 const [base,light,edge,hot]=flightKits[d];
 function face(a,b,c,color){
   const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);
   const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
   const len=Math.hypot(...n);if(len<1e-7)return;
   for(let i=0;i<3;i++)n[i]*=side/len;
   for(const p of [a,b,c])vert(p,n,color)
 }
 function skin(a,b,c,e,color){face(a,b,c,color);face(a,c,e,color)}
 function gem(x,y,z,r,color=hot){
   orb(side*x,y,z,r,r,r*.68,edge,8,4);
   orb(side*x,y,z-r*.53,r*.72,r*.72,r*.46,color,8,4)
 }
 // Closed underside, bright leading bevel, raised spine and contrasting inlay.
 function foil(rows,paint=base,shine=light,trim=edge){
   let prev;
   const end=rows[rows.length-1];
   if(!wingTips[d]||wingTips[d][0]<end[0])wingTips[d]=end;
   for(const [x,y,z,w,r] of rows){
     const h=.022+Math.min(w*.18,.14);
     const point=(t,k)=>V(x,y+r*t+h*k,z+w*t);
     const ring=[point(1,0),point(.83,.63),point(.25,1),point(.08,1.12),point(-.55,.71),point(-.77,.47),point(-1,0),point(-.9,-.46),point(.18,-.72),point(.92,-.42)];
     const colors=[trim,shine,hot,paint,shine,trim,alloy,paint,base,trim];
     for(let i=0;i<10;i++){
       const j=(i+1)%10;
       if(prev)skin(prev[i],ring[i],ring[j],prev[j],colors[i]);
       else face(V(x,y,z),ring[j],ring[i],alloy)
     }
     prev=ring
   }
   const [x,y,z]=rows[rows.length-1];
   for(let i=0;i<10;i++)face(V(x,y,z),prev[i],prev[(i+1)%10],trim)
 }
 // Telescoping pylon connects narrow bikes and wide karts to the same joint.
 foil([[0,1,0,.19,.02],[.65,1.08,-.12,.28,.06],[1.26,1.19,-.28,.35,.13]],alloy,silver,edge);
 gem(1.19,1.16,-.58,.23);
 switch(d){
 case 0: // Phoenix — shingled scarlet primaries with a rising flame crest.
   for(let i=0;i<5;i++){
     const x=4.57-i*.42,y=2.74-i*.43,z=-1.14-i*.39;
     foil([[1.04,1.21,-.24,.21,.12],[1.74,1.5-i*.13,-.45-i*.29,.47,.29],
       [x-.87,y-.43+i*.105,z+.54,.46-i*.037,.27],[x-.31,y-.31+i*.037,z+.19,.23,.19],[x,y,z,.012,0]],
       i%2?'#ff771c':base,i%2?gold:light,edge)
   }
   foil([[1,1.29,-.16,.24,.14],[2.05,1.78,-.38,.61,.32],[2.95,1.96,-.74,.36,.21],[3.84,2.42,-1.18,.02,.02]]);
   break;
 case 1: // Lunar arc — swept crescent, floating star set into the inner curve.
   foil([[1,1.2,-.18,.31,.18],[1.57,1.51,-.28,.71,.36],[2.28,1.83,-.4,.86,.47],
     [2.99,2,-.54,.75,.39],[3.54,2.2,-.64,.51,.28],[3.96,2.53,-.77,.28,.18],[4.21,3.07,-1.09,.016,.02]]);
   foil([[1.23,1.16,-.38,.29,.15],[1.73,1.02,-1.09,.49,.22],[2.37,.98,-1.69,.37,.15],[3.1,1.21,-2.32,.02,0]],light,white);
   gem(2.84,1.62,-1.38,.205);
   for(let i=0;i<4;i++)gem(1.64+i*.5,1.42+i*.14,-1.03-i*.11,.063);
   break;
 case 2: // Volt — interlocking angular lightning blades and twin ion nacelles.
   foil([[1,1.16,-.15,.22,.11],[2.24,1.93,-.43,.66,.4],[2.05,1.54,-1.06,.36,.23],
     [3.48,2.34,-1.12,.57,.34],[3.14,1.87,-1.57,.22,.15],[4.76,2.64,-1.94,.01,0]]);
   foil([[1.19,1.14,-.47,.24,.1],[2.06,1.21,-1.13,.53,.28],[3.64,1.56,-2.52,.02,0]],alloy,light);
   for(const x of [1.6,1.99]){
     orb(side*x,1.23,-1.24,.18,.18,.69,alloy,8,5);gem(x,1.23,-1.86,.15)
   }
   break;
 case 3: // Honeybee — two lobes per side with dark veins and honeycomb spots.
   for(let k=0;k<2;k++){
     const rows=[];
     for(let i=0;i<=10;i++){
       const t=i/10,a=Math.PI*t,w=Math.pow(Math.max(0,sin(a)),.65);
       rows.push([1.02+(k?2.27:3.22)*(.5-.5*cos(a)),1.2+(k?.14:1.07)*t,-.29-(k?2.24:.45)*t,.027+w*(k?.6:.93),w*(k?.35:.59)])
     }
     foil(rows,k?'#e98412':base,light,edge);
     for(const i of [3,5,7]){
       const vein=(j,t)=>{
         const [x,y,z,w,r]=rows[j];return V(x,y+r*t+.027+(.022+w*.18)*(t<0?.55:1.14),z+t*w)
       };
       skin(vein(i,.08),vein(i,.19),vein(i+1,-.61),vein(i+1,-.75),edge)
     }
   }
   for(let i=0;i<3;i++)gem(2.35+i*.51,1.6+i*.16,-1.53,.135+i*.016,light);
   break;
 case 4: // Nimbus — faceted ice fan with alternating long and short shards.
   for(let i=0;i<6;i++){
     const x=4.46-i*.32-(i%2)*.48,y=2.41-i*.28+(i%2)*.36,z=-.56-i*.43;
     foil([[1.04,1.21,-.22,.18,.12],[1.82,1.56-i*.1,-.39-i*.27,.32,.2],
       [x-.66,y-.24,z+.37,.42,.36],[x,y,z,.01,0]],i%2?light:base,i%2?white:light)
   }
   gem(1.82,1.47,-1.36,.22);
   break;
 case 5: // Mochi — scalloped butterfly panels with pearl eyes and ribbon tails.
   foil([[1,1.18,-.21,.32,.12],[1.76,1.53,-.45,.73,.41],[2.72,1.99,-.66,1.04,.78],
     [3.62,2.32,-.84,.9,.71],[4.01,2.58,-.91,.48,.43],[4.13,2.79,-1.13,.024,.02]]);
   foil([[1.1,1.13,-.41,.17,.11],[1.85,1.08,-1.45,.68,.39],[2.56,1.19,-1.95,.78,.49],[3.2,1.4,-2.03,.46,.32],[3.55,1.76,-1.97,.02,.01]],'#9c49d4',light);
   foil([[1.67,1.04,-1.71,.25,.09],[2.35,.91,-2.43,.25,.09],[2.82,1.1,-2.61,.17,.1],[3.23,.99,-2.53,.01,0]],base,white);
   gem(3.21,2.11,-1.62,.31);gem(2.53,1.21,-2.57,.18);
   for(let i=0;i<4;i++)gem(2.17+i*.39,1.48+.29*i,-1.61,.084,white);
   break;
 case 6: // Saffron — copper biplane with cambered decks and cross braces.
   for(const k of [0,1]){
     foil([[1,1.16,-.28,.32,.13],[1.57,1.13+.82*k,-.53,.74,.24],[3.76,1.38+.87*k,-.7,.71,.22],
       [4.09,1.56+.87*k,-.82,.49,.19],[4.28,1.78+.87*k,-.93,.06,.04]],k?base:'#90401f',light);
     foil([[1.71,1.17+.84*k,-.89,.1,.04],[3.57,2.23-.84*k,-1.04,.09,.04]],alloy,gold);
   }
   for(const x of [1.69,3.62]){
     block(side*x,1.57+(x-1.69)*.13,-.87,.066,.47,.075,edge);
     gem(x,1.57+(x-1.69)*.13,-.96,.12)
   }
   break;
 case 7: // Domino — swept manta with a sawtooth trailing edge and racing checks.
   foil([[1,1.21,-.23,.28,.13],[1.84,1.52,-.67,.97,.53],[2.55,1.72,-1.11,1.29,.75],
     [3.17,1.85,-.94,.62,.39],[3.92,2.04,-1.51,.71,.42],[4.63,2.19,-2.76,.016,.01]]);
   foil([[1.17,1.14,-.49,.22,.14],[1.87,1.23,-1.62,.55,.32],[2.09,1.04,-2.99,.012,0]],light,base);
   for(let j=0;j<2;j++)for(let i=0;i<5;i++){
     const cell=(a,b)=>V(2.1+a*.195,1.61+b*.18+a*.058,-1.98+b*.21+a*.023);
     skin(cell(i,j),cell(i+1,j),cell(i+1,j+1),cell(i,j+1),(i+j)%2?base:white)
   }
   break;
 }
}
// Skydeck hardware uses the same vehicle axes as the chassis and shot simulation.
const supplyInk=['#66ffab','#ffdc54','#51baff','#ff6b78','#39fe77','#b97037','#ad83ff','#26d6ff','#c6f9ff'];
function hubKit(id,d){
 const ink=supplyInk[id-10],steel='#51677c',rubber='#142038';
 if(id===16){
   orb(0,0,0,.45,.29,.48,steel,10,5);orb(0,-.18,0,.43,.12,.45,ink,10,4);
   for(let n=0;n<5;n++)block(.29*sin(n*TAU/5),-.32,.29*cos(n*TAU/5),.06,.09,.06,'#8cffff')
 }else if(id===17){
   orb(0,0,0,.33,.34,.83,ink,10,5);block(0,.09,0,.32,.14,.55,steel);
   for(const z of [-.36,.36])block(0,.12,z,.34,.17,.06,'#ffcd52')
 }else if(d>0){
   block(0,-.29,0,.29,.08,.84,ink);block(0,-.2,.78,.29,.11,.16,steel);
   for(const x of [-.18,.18])block(x,-.39,0,.035,.04,.76,steel)
 }else{
   orb(0,0,0,.32,.49,.66,rubber,10,5);
   for(let i=0;i<12;i++)block(0,.42*sin(i*TAU/12),.6*cos(i*TAU/12),.28,.08,.08,steel);
   orb(0,0,0,.35,.25,.29,ink,8,4)
 }
}
function driverRig(d){
 const tint=['#ff982c','#bc92ff','#ff485b','#80ff93','#52cdff','#ffafce','#ff602d','#ffffff'][d];
 block(0,0,0,.46,.09,.33,'#263653');
 for(const side of [-1,1]){
   if(d===0||d===5)orb(side*.34,.18,-.16,.24,.24,.52,tint,8,5);
   if(d===1||d===4)for(let j=0;j<5;j++)orb(side*(.21+.2*sin(j*.72)),.12+j*.115,0,.105,.11,.14,tint,7,4);
   if(d===2||d===7)block(side*.29,.21,.15,.16,.15,.54,tint);
   if(d===3||d===6)for(let j=0;j<3;j++)orb(side*(.16+j*.13),.19+j*.09,0,.15,.2,.22,tint,7,4);
   block(side*.32,.065,.32,.09,.05,.05,'#fffcc2')
 }
 orb(0,d===4||d===5||d===6||d===7?.48:.23,0,.19,.19,.19,tint,9,5)
}
// Separate reusable weapon cores and bodywork keep the mesh cache small.
function armMesh(id,part=0){
 const ink=GPItemArt.colors[id]||'#ffaf42',steel='#9cb4cc',dark='#111b30',edge='#e4f2ff',trim='#465979',hot='#ff8842';
 const h=part===2?0:.45;
 const tube=(x,y,start,end,r,c,n=10)=>coachRod([x,y,start],[x,y,end],r,c,n);
 const cap=(x,y,z,r,c)=>orb(x,y,z,r,r,.025,c,10,3);
 const bore=(x,y,z,r,c)=>{
   tube(x,y,z-.105,z,r,c);cap(x,y,z,r,dark);cap(x,y,z+.016,r*.59,ink)
 };
 if(part!==2){ block(0,.03,0,.266,.074,.3,dark,.86);
 block(0,.13,0,.21,.035,.24,steel);
 block(0,.22,0,.15,.082,.155,trim);
 if(id>=19){
   const ring=(r,z,n=10)=>{for(let i=0;i<n;i++){
     const p=j=>[r*cos(j*TAU/n),h+r*sin(j*TAU/n),z];
     coachRod(p(i),p(i+1),.039,i%3?ink:edge,5)
   }};
   tube(0,h,-.43,.16,.23,dark);tube(0,h,-.31,-.19,.245,steel);
   switch(id){
     case 19:for(let j=0;j<3;j++){tube(0,h,j*.21,j*.21+.14,.29,trim);ring(.285,j*.21+.16)}break;
     case 20:ring(.43,.42,6);ring(.31,.45,6);orb(0,h,.41,.23,.23,.13,ink,8,4);break;
     case 21:orb(0,h,.37,.32,.32,.32,'#25103e',9,5);ring(.46,.35);ring(.26,.59);break;
     case 22:for(const d of [-1,1]){tube(.24*d,h,-.2,.68,.08,steel);orb(.24*d,h,.71,.14,.14,.14,ink,7,4)}ring(.24,.2);break;
     case 23:tube(0,h,0,.66,.19,steel);for(let i=0;i<6;i++)tube(.23*cos(i*TAU/6),h+.23*sin(i*TAU/6),0,.68-i%2*.21,.067,ink,5);bore(0,h,.75,.17,edge);break;
     case 24:for(const d of [-1,1]){block(d*.225,h,.3,.105,.12,.42,ink);block(d*.225,h,.72,.11,.13,.09,edge)}ring(.22,.07);break;
     case 25:for(let j=0;j<4;j++)orb(0,h+j*.11,.25,.36-j*.045,.034,.36-j*.045,j%2?ink:steel,8,3);break;
     case 26:for(let j=0;j<4;j++)ring(.16+j*.081,j*.19,8);break;
     case 27:for(let j=0;j<3;j++){const x=.23*sin(j*TAU/3),y=h+.23*cos(j*TAU/3);tube(x,y,-.2,.58,.17,trim);bore(x,y,.68,.15,steel)}break;
     case 28:for(const d of [-1,1]){block(0,h+d*.26,.25,.29,.08,.46,trim);block(0,h+d*.26,.71,.25,.05,.03,ink)}ring(.21,.48);break
   }
   return
 }
 if(id===2){
   block(0,h,-.11,.205,.165,.315,dark,.78);
   block(0,h+.14,-.16,.135,.05,.255,steel,.68);}
 if(part!==1){   for(let n=0;n<4;n++){
     const x=.081*cos(n*TAU/4),y=h+.081*sin(n*TAU/4);
     tube(x,y,.13,.86,.049,steel,7);cap(x,y,.87,.046,dark)
   }
   for(const z of [.23,.62,.79])tube(0,h,z-.04,z,.155,z===.62?ink:trim);}
 if(part!==2)   for(let i=0;i<4;i++)block(.203,h,-.31+i*.104,.034,.111,.032,'#f9bd63')
 }else if(id===3){
   for(const d of [-1,1]){
     const x=d*.215;
     tube(x,h,-.57,.46,.207,dark);tube(x,h,-.49,.3,.212,trim);
     for(const z of [-.48,.36])tube(x,h,z,z+.071,.226,steel);
     cap(x,h,-.57,.185,dark);cap(x,h,-.592,.112,ink);
     orb(x,h,.49,.15,.15,.29,edge,9,5);
     tube(x,h,.52,.59,.154,ink);
     block(x,h+.205,-.26,.038,.11,.19,ink,.44)
   }
 }else if(id===8){
   block(0,h,-.03,.438,.27,.47,trim,.84);
   for(const d of [-1,1])for(const t of [-1,1]){
     const x=d*.19,y=h+t*.132;
     tube(x,y,-.54,.58,.129,dark,8);bore(x,y,.6,.139,steel);
     orb(x,y,.63,.099,.099,.15,hot,7,4);
     cap(x,y,-.55,.12,dark);cap(x,y,-.57,.068,hot)
   }
   for(const d of [-1,1])block(d*.413,h,0,.032,.12,.37,ink)
 }else if(id===5){
   orb(0,h,-.15,.48,.31,.434,trim,12,6);
   tube(0,h,.07,1.25,.155,steel,12);
   tube(0,h,.18,.63,.22,dark);
   for(let j=0;j<4;j++)tube(0,h,.24+j*.1,.28+j*.1,.23,j===3?ink:trim);
   block(0,h,1.12,.225,.194,.148,dark,.84);bore(0,h,1.33,.16,steel);
   for(const d of [-1,1]){
     block(d*.365,h,-.1,.11,.155,.31,steel,.68);
     block(d*.345,h+.16,-.1,.088,.023,.23,ink)
   }
   block(0,h+.27,-.05,.114,.094,.156,dark);cap(0,h+.28,.112,.074,ink)
 }else if(id===4){
   block(0,h,.04,.48,.225,.29,dark,.89);
   for(const d of [-1,1]){
     block(d*.426,h,-.07,.078,.245,.32,steel,.7);
     for(let j=0;j<3;j++)block(d*.425,h-.124+j*.122,-.397,.055,.028,.025,ink)
   }
   for(const y of [h-.125,h+.085]){
     orb(0,y,-.174,.345,.089,.238,trim,10,4);
     orb(0,y+.043,-.18,.274,.045,.231,ink,10,4)
   }
 }else if(id===6){
   for(const d of [-1,1]){
     const x=d*.214;
     coachRod([x,.17,0],[x,.81,0],.19,trim);
     for(const y of [.32,.62,.77])coachRod([x,y-.042,0],[x,y+.032,0],.209,y===.62?ink:steel);
     orb(x,.811,0,.19,.018,.19,dark,10,3);orb(x,.828,0,.12,.018,.12,ink,10,3);
     coachRod([x,.18,-.34],[x,.59,-.16],.048,steel)
   }
 }else{
   for(const d of [-1,1]){
     const x=d*.184;
     orb(x,h,-.26,.173,.192,.401,'#cf4e29',9,5);
     tube(x,h,-.43,-.36,.187,steel);tube(x,h,.02,.59,.123,hot);
     for(let j=0;j<5;j++)tube(x,h,.08+j*.089,.13+j*.089,.166,trim,8);
     bore(x,h,.67,.167,'#e9aa54');cap(x,h,.7,.081,'#ffef80');
     coachRod([x,h-.1,-.4],[x*1.65,h-.18,.22],.04,'#f5ae42')
   }
 }
}
// Eight fairings: rounded cabriolet, pickup rack, trail cage, touring fins,
// lifted dampers, sport-bike blades, kart wing and cruiser exhausts.
function mountShell(ch,paint,small){
 const steel='#b6d2e5',night='#152139',gold='#efb55d',glow='#acffff';
 const rod=(a,b,r,c)=>coachRod(a,b,r,c,8);
 const size=small?.63:1;
 const start=mesh.length;
 block(0,-.07,0,.39,.085,.43,night,.76);
 block(0,.018,0,.32,.024,.36,paint);
 for(const d of [-1,1]){
   const x=d*.395;
   if(ch===0){
     orb(x,.15,-.04,.165,.17,.487,paint,10,5);
     rod([x,.16,-.52],[x,.16,.39],.029,steel);
     orb(x,.17,-.494,.082,.078,.045,'#ff784f',8,4)
   }else if(ch===1){
     block(x,.105,0,.089,.14,.47,paint,.84);
     rod([x,.277,-.45],[x,.277,.46],.049,steel);
     for(const z of [-.365,.365])rod([x,.11,z],[x,.29,z],.052,night);
     for(let j=0;j<3;j++)block(x+d*.083,.12,j*.18-.18,.018,.068,.041,steel)
   }else if(ch===2){
     for(const z of [-.39,.39])rod([x*.72,0,z],[x*1.26,.36,z*.65],.058,paint);
     rod([x*1.26,.36,-.27],[x*1.26,.36,.27],.064,night);
     rod([x*.78,.03,-.42],[x*1.27,.37,.26],.036,steel);
     block(x,.15,-.42,.08,.07,.055,gold)
   }else if(ch===3){
     block(x,.1,.02,.11,.167,.483,paint,.6);
     for(let j=0;j<4;j++)block(x+d*.09,.11,-.31+j*.157,.026,.082,.037,night,.5);
     block(x,.19,-.463,.076,.027,.021,glow)
   }else if(ch===4){
     for(const z of [-.29,.29]){
       rod([x,0,z],[x,.365,z],.085,steel);
       for(let j=0;j<4;j++)rod([x,.05+j*.077,z],[x,.093+j*.077,z],.113,paint)
     }
     block(x,.359,0,.136,.057,.49,night,.78);
     block(x,.418,0,.097,.023,.45,paint)
   }else if(ch===5){
     const A=[x*.68,-.08,.57],B=[x*1.45,.1,-.36],C=[x*.83,.42,-.59],D=[x*.81,.12,.08];
     quad(A,B,C,D,paint,[d,.45,0]);quad(D,C,B,A,paint,[-d,.45,0]);
     rod(A,B,.028,glow);rod(B,C,.042,night)
   }else if(ch===6){
     block(x,.075,-.21,.22,.045,.25,paint,.81);
     block(x*1.45,.155,-.21,.043,.128,.28,gold,.6);
     for(const z of [-.31,-.14])block(x,.123,z,.14,.015,.038,steel)
   }else{
     for(let i=0;i<2;i++){
       const y=.08+.15*i;
       rod([x,y,.41],[x,y+.05,-.52-i*.11],.084,steel);
       orb(x,y+.05,-.53-i*.11,.067,.067,.024,night,8,3)
     }
     block(x,.31,.14,.087,.033,.19,paint)
   }
   orb(d*.246,.017,-.398,.042,.041,.032,steel,6,3)
 }
 if(small)for(let i=start;i<mesh.length;i+=9){mesh[i]*=size;mesh[i+1]*=size;mesh[i+2]*=size}
}































function mounted(a,model,x,y,z,h,pitch,roll,yaw,far){
 const [side,lift,nose,tail]=docks[a.c],time=W.time;
 function at(X,Y,Z,mesh,angle=0,spin=0){
   const dx=X*cos(yaw)+Z*sin(yaw),dz=Z*cos(yaw)-X*sin(yaw);
   const u=dx*cos(roll)-Y*sin(roll),v=Y*cos(roll)+dx*sin(roll),w=dz*cos(pitch)-v*sin(pitch);
   place(mesh,x+u*cos(h)+w*sin(h),y+v*cos(pitch)+dz*sin(pitch),z-u*sin(h)+w*cos(h),h,pitch,roll+spin,yaw+angle)
 }
 if(a.superReady||time-a.superAt<.62)at(0,lift+.45,nose*.84,model('heroModule'+a.d,()=>driverRig(a.d)));
 if(a.decoy&&Math.hypot(x-a.fakeX,z-a.fakeZ)<90){
   place(model('echo-frame',()=>{
     for(let j=0;j<5;j++){
       const w=j<3?1.1:.72,l=j<3?1.75:.88;
       for(const d of [-1,1]){
         block(d*w,j*.26,0,.037,.034,l,'#4adcee');
         block(0,j*.26,d*l,w,.032,.043,'#aaffff')
       }
     }
     for(const d of [-1,1])for(const v of [-1,1])orb(d*1.02,.13,v*1.16,.24,.43,.43,'#34aecf',7,4)
   }),a.fakeX,a.fakeY-.54,a.fakeZ,a.fakeH)
 }
 if(a.pod)for(const q of [-1,1])for(const d of [-1,1]){
   at(q*(side-.05),.46,d*(d>0?nose:tail)*.69,model('hub'+a.pod+'-'+d,()=>hubKit(a.pod,d)))
 }
 if(a.bastion)for(let j=0;j<3;j++){
   const r=j*TAU/3+(calm()?0:time*3);
   at(2.4*sin(r),lift+1.5,2.4*cos(r),model('bastion',()=>{orb(0,0,0,.14,.14,.57,'#ffed98',7,4);orb(0,0,-.49,.17,.17,.2,'#ff6024',6,3)}),r+Math.PI/2)
 }
 const paint=a.slot===me&&tour.paint?['','#13dece','#ffbe30','#c582ff'][tour.paint]:paints[a.c===6?a.d:a.c];
 for(let j=0;j<3;j++){
   const w=a.rack[j];if(!w||a.down)continue;
   const id=w.id,f=calm()?1:lim((time-w.at)*2.8,0,1),drop=[.92,1.32,.8,1.08,1.47,.72,.86,1.22][a.c]*(1-f)**2-.13*sin(f*Math.PI*2);
   const age=a.castId===id?time-a.castAt:10,kick=calm()?0:Math.max(0,1-age*5);
   const {X,Y,Z,tip}=hardpoint(a,id,j),active=j===a.selected;
   const aim=kick>0?(a.fireYaw||0):active?bearingTo(a,id,j,W.k[a.lock]):0;
   const x0=X+(X<0?-1:1)*[1.1,1.45,.68,.96,1.34,.62,.78,1.16][a.c]*(1-f)**2-sin(aim)*kick*.19,z0=Z-.8*(1-f)**2-cos(aim)*kick*.19;
   if(id!==2){
     const sideMount=Math.abs(X)>.01;
     const rise=sideMount?.17:id===4?.24:.96;
     const inward=sideMount?-Math.sign(X)*(a.c===5||a.c===7?.55:.46):0;
     const reach=id===4?.49:0;
     at(X,Y,Z,model('strut-'+inward+'-'+rise+'-'+reach,()=>{
       for(const d of [-1,1]){
         const z=d*.16;
         coachRod([inward,-rise,z+reach],[0,-.08,z],.069,'#283952',7);
         coachRod([inward*.74,-rise*.83,z+reach*.74],[inward*.3,-rise*.36-.04,z+reach*.3],.078,'#9caec3',7)
       }
       block(inward,-rise,reach,.16,.065,.235,'#1c293d',.8)
     }))
   }
   const twist=(1-f)*[1.8,-2.7,.85,-1.3,.65,3.14,-.9,-3.14][a.c];
   at(X,Y,Z,model('shell-'+a.c+'-'+paint+'-'+(id===2),()=>mountShell(a.c,paint,id===2)));
   if(id===2){
     const spin=calm()?0:-TAU*2*Math.max(0,1-age/.44)**2;
     at(x0,Y+drop,z0,model('gun-receiver',()=>armMesh(2,1)),aim+twist);
     at(x0,Y+drop+.45,z0,model('gun-rotor',()=>armMesh(2,2)),aim+twist,spin)
   }else    at(x0,Y+drop,z0,model('gear-'+id,()=>armMesh(id)),aim+twist);
   if(!far){
     const open=calm()?0:1-f;
     for(const d of [-1,1])at(x0+d*(.31+open*.32),Y+drop+.14,z0,model('latch'+paint,()=>{
       block(0,0,0,.042,.073,.2,'#202c49');block(0,.064,0,.049,.027,.15,paint)
     }),aim,d*open*1.34);
     at(x0,Y+drop+.1,z0-.37,model('shells'+w.ammo+'-'+id,()=>{
       for(let j=0;j<w.ammo;j++){
         block((j-1)*.124,0,0,.046,.12,.055,'#e6b261');
         orb((j-1)*.124,.116,0,.047,.069,.056,GPItemArt.colors[id],5,3)
       }
     }),aim);
     const led=active&&a.lock>=0?'#67ffab':active?GPItemArt.colors[id]:'#75859c';
     at(X,Y+.055,Z-(id===2?.38:.505),model('charge-'+w.ammo+led,()=>{
       for(let i=-1;i<=1;i++)block(i*.102,0,0,.039,.031,.026,i+2<=w.ammo?led:'#1e2531')
     }))
   }
   if(kick>.55&&id!==4)at(x0+sin(aim)*tip,Y+(id===6?.81:.45),z0+cos(aim)*tip,model('armSpark'+paint,()=>orb(0,0,0,.25,.25,.43,paint,7,4)),aim)
 }











 if(!calm()&&a.spent&&armTypes.includes(a.spent.id)&&time-a.spent.at<.55){
   const t=(time-a.spent.at)/.55,id=a.spent.id;
   at((id===3?-1:1)*side*(1+t),lift+2.8*t-5*t*t,-tail*t*2,model('gear-'+id,()=>armMesh(id)),t*6)
 }
 if(!far&&!calm()&&a.castId===2){
   const u=time-a.castAt;
   if(u>=0&&u<.46)at(.31+u*3,lift+.35+3*u-10*u*u,.84-u*4,model('brass-cart',()=>{
     block(0,0,0,.045,.096,.045,'#edb745');block(0,-.094,0,.055,.02,.055,'#ffe8a0')
   }),u*13,u*21)
 }
 if((a.hp<=80)&&!far)for(const d of [-1,1])at(d*side*.68,lift*.82,-tail*.89,model('char',()=>{
   for(let n=0;n<4;n++)orb(n*.044,.08*sin(n*4),0,.102,.085,.034,n%2?'#322238':'#502b38',6,3)
   for(let j=0;j<3;j++)coachRod([-.09,.035*j,.038],[.136,.035*j-.065,.038],.009,j===1?silver:dark,4);
 }),d*.42);
  if(a.hp<=60){
   if(!far){
     const f=[1.54,1.54,1.4,1.54,1.54,1.06,1.47,1.06][a.c];
     at((runningGear[a.c][0]||.36)*.61,[1.11,1.17,1.27,1.08,1.76,1.32,.79,1.21][a.c]-.2,f+.09,model('splitGlass',()=>{
       for(const s of [-1,1])coachRod([0,0,0],[s*.074,s*.044,-.012],.009,dark,4);
       coachRod([0,0,0],[.04,-.05,-.012],.008,dark,4)
     }));
     if(a.hp<=20)at(0,lift*.71,-tail-.1,model('brokenDrive',()=>{
       block(0,0,0,.256,.15,.051,dark,.86);
       for(let j=-2;j<=2;j++)coachRod([j*.09,-.105,-.052],[j*.09,.116,-.052],.026,j%2?silver:'#ff833d',6)
     }))
   }
   for(const d of [-1,1])at(d*side*.93,lift*.67,-tail*.55,model('bentPanel'+a.c,()=>{
     block(0,0,0,.14,.235,.4,paints[a.c],.67);
     block(0,.12,.07,.15,.032,.3,'#ff903c');
     for(let j=0;j<3;j++)block(0,-.14+.048*j,-.21+j*.096,.151,.034,.059,'#221927')
   }),d*(.26+(100-a.hp)*.004+(calm()||a.hp>40?0:.09*sin(time*14))))
 }
 if(!far&&!calm()&&(a.down||time-a.returnAt<.66)){
   const f=a.down?lim((a.down-time)/2.7,0,1):lim(1-(time-a.returnAt)/.66,0,1);
   for(let j=0;j<4;j++){const b=j*TAU/4+time*2;
     at((side+f)*sin(b),lift+f*1.4,(tail+f)*cos(b),model('serviceClamp',()=>{
       block(0,0,0,.27,.1,.11,'#293852');block(0,.09,0,.18,.04,.12,'#5fffee')
     }),b)
   }
   if(a.down)for(let j=0;j<8;j++){
     const t=1-f,angle=j*TAU/8;
     at(2.35*t*sin(angle),lift+1.65*sin(Math.PI*t),2.35*t*cos(angle),model('popNut'+j%2,()=>{
       block(0,0,0,.127,.081,.085,j%2?gold:silver,.66);block(0,.104,0,.072,.063,.07,dark)
     }),angle+t*11,t*17)
   }
 }
 if(!calm()&&(a.hp<=40||a.burn||a.down)){
   for(let j=0;j<(a.hp<=20?9:4);j++){
     const u=(time*1.55+j/(a.hp<=20?9:4))%1;
     at(.35*sin(j*4+u*3),lift+u*2.3,-tail-u*1.7,model('armSmoke'+j,()=>orb(0,0,0,.2+j*.055,.29,.33,j<2?'#ff8f29':'#54617a',6,3)))
   }
 }
 if(a.hp<100&&!calm()&&time-a.hitAt<.42){
   for(let j=0;j<7;j++){const u=(time-a.hitAt)*4;at(sin(j*4)*u,lift+u*(j%3),-tail-u,model('armChip',()=>orb(0,0,0,.052,.065,.21,'#ffce55',5,3)),j)}
 }
}
function station(id,model,x,y,z,turn){
 const tint=id>=10&&id<=18?supplyInk[id-10]:GPItemArt.colors[id];
 if(id>=16&&id<=18){
   place(model('kitDepot'+id,()=>{for(const d of [-1,1])hubKit(id,d)}),x,y+1.55,z,turn)
 }
 const distant=adaptiveLow&&Math.hypot(x-fxCamera.x,z-fxCamera.z)>29;
 if(distant){
   place(model('light-depot'+id,()=>{
     for(let j=0;j<10;j++){
       const P=(k,h,r)=>[r*sin(k*TAU/10),h,r*cos(k*TAU/10)];
       quad(P(j,0,1.4),P(j+1,0,1.4),P(j+1,.37,1.4),P(j,.37,1.4),tint);
       quad(P(j,.37,1.4),P(j+1,.37,1.4),P(j+1,.39,1.15),P(j,.39,1.15),tint);
       quad(P(j,.39,1.15),P(j+1,.39,1.15),[0,.39,0],[0,.39,0],'#24395e')
     }
   }),x,y,z)
 }else place(model('depot'+id,()=>{
   orb(0,.16,0,1.52,.21,1.52,'#10172f',12,4);orb(0,.32,0,1.42,.115,1.42,tint,12,4);
   orb(0,.39,0,1.24,.09,1.24,'#24395e',12,4);
   for(let i=0;i<6;i++){const b=i*TAU/6;orb(1.34*sin(b),.42,1.34*cos(b),.135,.09,.135,'#fff7dc',6,3)}
 }),x,y,z);

 if(id===14||id===15){
   const f=calm()?0:lim((sin(turn*1.7)-.18)*1.32,0,1);
   const wood=id===14?'#135641':'#844323',edge=id===14?'#58ffa3':'#ffc659';
   place(model('chest'+id,()=>{
     block(0,0,0,.94,.57,.82,wood,.94);
     for(const d of [-1,1]){
       block(d*.82,0,0,.084,.63,.89,edge);
       block(0,-.48,d*.82,.99,.065,.07,'#243152');
       block(0,.17,d*.84,.21,.25,.06,'#192739');
       block(0,.19,d*.916,.08,.11,.024,edge);
       for(const j of [-1,1])orb(j*.81,-.29,d*.9,.067,.067,.055,'#fffaec',6,3)
     }
   }),x,y+1.15,z,turn);
   for(const d of [-1,1]){
     const dx=d*(.5+f*.45);
     place(model('chestLid'+id,()=>{
       block(0,0,0,.5,.18,.91,wood,.9);block(0,.17,0,.42,.044,.77,edge,.84);
       for(const v of [-1,1])block(0,.015,v*.83,.49,.056,.054,'#bacde1')
     }),x+dx*cos(turn),y+1.95+f*.23,z-dx*sin(turn),turn,0,d*f*.91)
   }
   if(f>.12)place(model('reveal'+id,()=>orb(0,0,0,.35,.45,.35,edge,6,3)),x,y+1.84+f*.68,z,turn*2);
   return
 }

 if(id<10||id>=19){
   place(model((distant?'far-gear-':'gear-')+id,()=>{
     geometryTier=distant?2:0;
     try{armMesh(id)}finally{geometryTier=0}
   }),x,y+1.44+.28*sin(turn*2),z,turn);return
 }
 if(id>=16)return;
  place(model('cache'+id,()=>{
   block(0,0,0,.89,.88,.89,id===14?'#116732':id===15?'#743d1c':'#152440');
   for(const d of [-1,1]){
     block(0,d*.77,0,.93,.09,.93,tint);
     for(const v of [-1,1])block(d*.81,0,v*.81,.1,.85,.1,tint);
     if(id===14||id===15){for(let i=-3;i<=3;i++)for(const s of [-1,1])block(i*.2,s*i*.2,d*.91,.115,.115,.045,id===14?'#81ffad':'#efb36a')}
      else if(id===13){block(0,0,d*.92,.17,.55,.05,tint);block(0,0,d*.92,.55,.17,.05,tint)}
     else for(let j=0;j<id-8;j++){const a=j*TAU/(id-8);orb(.39*cos(a),.39*sin(a),d*.93,.14,.14,.09,tint,6,3)}
   }
 }),x,y+1.68,z,turn)
}
function itemModel(i){GPItemArt.model('projectile',i,{block,orb,quad});}
function itemBursts(k,model){
 if(!detail||calm())return;
 for(const [seq,start,kind,i,slot] of (W.fx||[]).slice(-8)){
   if(W.bowl&&kind==='use'&&i===2)continue;
   const a=W.k[slot],f=(W.time-start)/.78;
   if(!a||f<0||f>=1||dist(a,k)>60||(!['hit','use','block'].includes(kind)&&!(W.bowl&&kind==='pickup')))continue;
   const count=Math.min(14,detail*3+5),ink=palette[i]||white,radius=(kind==='pickup'?1.45:i===6||i===9?8:3.5)*(1-(1-f)**3);
   for(let n=0;n<count;n++){
     const h=n*TAU/count+seq+f*(i===7?3:1),x=a.x+radius*cos(h),z=a.z+radius*sin(h);
     place(model('burst'+i,()=>block(0,0,0,.08,i===9?.51:.22,.09,ink,.1)),x,height(a.x,a.z)+poseRoad(a).y+1+sin(f*Math.PI)*(1+n%3)*.8-1.6*f,z,h,f*7,n+f*4)
   }
 }
}
function object(kind){
 if(kind.startsWith('pickup-'))return itemModel(Number(kind.slice(7)));
 if(kind==='prizeBase'){
   for(let j=0;j<24;j++){
     const P=(n,r)=>[sin(n*TAU/24)*r,.058,cos(n*TAU/24)*r];
     quad(P(j,1.45),P(j,1.82),P(j+.84,1.82),P(j+.84,1.45),j%6===0?'#ffcf47':'#68faff')
   }return
 }
 if(kind==='distantPrize'){
   orb(0,1.6,0,1.23,1.3,1.23,'#55ecff',6,4);
   block(0,1.7,0,1.28,.15,1.28,'#ffe174',.95);
   orb(0,3.15,0,.37,.45,.37,'#ffffff',5,3);
   return;
 }
 if(kind==='prize'){
   // Twin counter-sloped orbital ribbons and a suspended cut jewel.
   for(let j=0;j<24;j++){
     const a=TAU*j/24,b=a+.249;
     for(const d of [-1,1]){
       const P=(t,r)=>[r*cos(t),1.6+d*.57*sin(t),r*sin(t)];
       quad(P(a,1.37),P(a,1.52),P(b,1.52),P(b,1.37),j%6?d>0?'#76fff6':'#ffb44a':'#ffffff');
     }
   }
   for(let j=0;j<8;j++){
     const p=i=>[.4*cos(i*TAU/8),3.16,.4*sin(i*TAU/8)];
     quad(p(j),p(j+1),[0,3.72,0],[0,3.72,0],j%2?'#abffff':'#40ceff');
   }
   for(let j=0;j<8;j++){
     const P=(n,y,r)=>[r*cos(n*TAU/8),y,r*sin(n*TAU/8)];
     const tone=['#9352ff','#5163ee','#26bcff','#54ffe8'][j%4];
     quad(P(j,.87,.7),P(j+1,.87,.7),P(j+1,1.65,1.19),P(j,1.65,1.19),tone);
     quad(P(j,1.65,1.19),P(j+1,1.65,1.19),P(j+1,2.45,.7),P(j,2.45,.7),j%2?'#69dcff':'#c297ff');
     quad(P(j,2.45,.7),P(j+1,2.45,.7),[0,2.77,0],[0,2.77,0],'#fff3cd');
   }
   for(let j=0;j<4;j++){
     const a=j*TAU/4;
     for(const [x,y,r] of [[0,1.52,.25],[-.28,1.81,.09],[0,1.94,.11],[.28,1.81,.09]])
       orb(1.2*sin(a)+x*cos(a),y,1.2*cos(a)-x*sin(a),r,r,r,'#fffae0',6,4);
   }
   return;
 }
 if(kind==='box')return GPItemArt.model('box',0,{block,orb,quad});
 if(kind==='shield')return GPItemArt.model('shield',1,{block,orb,quad});
 if(kind.startsWith('jet'))return GPItemArt.model('jet',kind==='jet-8'?8:0,{block,orb,quad});
 if(kind==='gate'){GPScenery.geometry('hazard-'+W.id,{block,orb,quad})}
 else if(kind==='pad'){
   block(0,.052,0,2.51,.045,2.58,dark,.96);block(0,.105,0,2.25,.022,2.45,'#007d9f');
   for(const s of [-1,1]){
     block(s*2.32,.14,0,.095,.044,2.49,aqua);
     for(let j=-1;j<=1;j++){
       const z=j*1.46;quad([s*1.84,.149,z-.99],[s*1.84,.149,z-.46],[0,.149,z+.95],[0,.149,z+.42],j===0?white:gold)
     }
   }
 }
 else if(kind==='drift'){for(let s of [-1,1])orb(s*1.18,.34,-1.89,.12,.14,.62,aqua,7,4)}
 else orb(0,.64,0,.71,.62,.71,kind==='slick'?dark:'#ff9745',8,5);
}
function itemTrails(k,model){
 if(calm()||!detail||adaptiveLow)return;
 const visible=W.shots.filter(s=>dist(s,k)<90&&s.i!==4).sort((a,b)=>dist(a,k)-dist(b,k)).slice(0,8);
 gl.enable(gl.BLEND);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE);gl.blendColor(0,0,0,.38);gl.depthMask(false);
 for(const s of visible)for(const [j,p] of GPItemArt.trail(s,false,detail).entries())place(model('item-trail-'+s.i+'-'+j,()=>orb(0,0,0,.24*p.scale,.24*p.scale,.45*p.scale,GPItemArt.colors[s.i],6,3)),p.x,height(p.x,p.z)+p.y,p.z,s.h);
 gl.depthMask(true);gl.disable(gl.BLEND);
}
const sky=horizonCanvas;canvas.before(sky);
let grandstands=[],rubber=[],lastRubber=0;
function buildShow(){
 grandstands=[];rubber=[];lastRubber=0;
 if(W.bowl)return;
 for(let i=0;i<N;i+=6){
   const p=path[i];if(p.type||p.glideZone||p.runway)continue;
   const sign=i%12?1:-1,o=offset(p,sign*(14*p.width+15));
   if(clearSite(o,10))grandstands.push({...o,i,h:p.h-sign*Math.PI/2});
 }
}
// Each skyline piece sits on an existing building lot outside the racing surface.
function skyline(id,phase){
 const [wall,deep,trim]=cityColors[id],a=phase*TAU/12;
 const pillar=(x,y,w,h,c,t=1,z=0)=>block(x,y,z,w,h,w,c,t);
 const ring=(x,y,rad,angle,c,n=24)=>{
   for(let j=0;j<n;j++){
     const u=j*TAU/n+angle;
     block(x+rad*cos(u),y+rad*sin(u),0,rad*.13,rad*.13,.85,j%3?c:white)
   }
 };
 switch(id){
 case 0:
   pillar(0,6,7,8,deep,.77);pillar(0,21,7,7,wall,.04);ring(0,9,6,a*.02,gold);
   for(let j=1;j<7;j++)block(j*sin(a),9+j*cos(a),1,.47,.47,.4,white);
   for(let j=1;j<5;j++)block(-j,9,1,.48,.48,.5,trim);break;
 case 1:
   for(let i=0;i<4;i++){pillar(0,i*6,6-i,3,deep);pillar(0,i*6+3,11-i*2,1.9,trim,.41)}
   for(let side of [-1,1])for(let j=0;j<3;j++)orb(side*(8-j),j*6+1+.6*sin(a+j),0,1.4,2,1.4,'#ff6488');break;
 case 2:
   for(let side of [-1,1])pillar(side*7,7,.85,11,trim);
   block(0,17,0,13,.66,1,deep);block(6*sin(a),12,0,.2,5,.2,dark);block(6*sin(a),7,0,3,2,2,'#ed6459');break;
 case 3:
   for(let j=-2;j<=2;j++){let y=10+3*sin(j+a);pillar(j*3.6,y,2.6,8,Math.abs(j)%2?'#5bcdff':trim,.04);pillar(j*3.6,y-11,2.6,3,'#8d60cc',.07)}break;
 case 4:
   for(let i of [-1,1]){ring(i*6,i*2+9,5.6,a*i,trim,18);pillar(i*6,4,1,6,deep);for(let j=-5;j<=5;j++)pillar(i*6+j*cos(a*i),i*2+9+j*sin(a*i),.58,.58,gold)}break;
 case 5:
   for(let j=0;j<7;j++)pillar(0,j*2,11-j,1,j%2?trim:'#e4b66c',.88);
   orb(0,17+sin(a),0,4,4,4,gold);break;
 case 6:
   for(let j=-2;j<=2;j++){let h=14-4*Math.abs(j);pillar(4*j,h/2,4,h/2,'#75b5d7',.37);pillar(4*j,h+2,2.1,3,white,.03)}break;
 case 7:
   for(let j=-1;j<=1;j++){let y=j?7:16;pillar(j*8,y/2,1.9,y/2,'#ffeed5',.65);orb(j*8,y,0,6,3,6,j?trim:'#bd54a0');for(let n=0;n<5;n++)orb(j*8+4*cos(n),y+2.5,3*sin(n),.65,.55,.65,white,6,3)}break;
 case 8:
   pillar(0,6,5,9,white,.66);pillar(0,10,4.2,2,trim,.96);pillar(0,15,5,.8,deep);pillar(0,18,3.2,2.5,gold);pillar(0,22,5,2,deep,.04);
   for(let j=0;j<12;j++)orb((4+j)*cos(a),18,(4+j)*sin(a),.46,.48,.46,'#fff5bd',6,3);break;
 case 9:
   for(let j=0;j<3;j++)ring(0,12,5+j*2.5,a+j,j%2?'#ff4dbd':trim);break;
 case 10:
   for(let j=-1;j<=1;j++){let h=j?11:21;pillar(j*7,h/2,3,h/2,white);pillar(j*7,h,4,.6,gold);pillar(j*7,h+5,4,5,'#6b52ab',.04)}break;
 default:
   orb(0,10,0,6,6,6,id===11?'#9375ec':'#3acddb',14,8);
   for(let j=0;j<28;j++){let u=j*TAU/28+a;orb(11*cos(u),10+3*sin(u),7*sin(u),j?1:2.4,1,1,trim,7,4)}
 }
}
function parade(k,model,t){
 const id=W.bowl?12:W.id;
 if(!W.bowl&&dist(path[0],k)<130){
   const p=path[0],signal=startSignal(W.time),green=W.time>=0&&W.time<2,stage=green?4:signal||0;
   place(model('lights'+stage,()=>{
     block(0,7.3,0,4.7,.85,.35,dark);
     for(let j=-1;j<=1;j++){
       block(j*2.8,8,0,.14,.8,.12,silver);
       orb(j*2.8,7.3,-.38,.59,.59,.22,green?'#4dffae':stage&&j<=2-stage?'#ff302f':'#482c43',12,6)
     }
   }),p.x,height(p.x,p.z)+(p.y||0),p.z,p.h)
 }
 if(!detail||!lots.length)return;
 const o=lots[0],y=(id===9?40:17)+o.t%5*6+height(o.x,o.z)+23;
 if(dist(o,k)<260){
   const frame=Math.floor(t*3)%12;
   place(model('signature'+frame,()=>skyline(id,frame)),o.x,y,o.z,o.angle);
   place(model('plinth',()=>{block(0,-12,0,6,12,6,cityColors[id][1],.83);block(0,-1,0,9,.8,9,cityColors[id][2])}),o.x,y,o.z,o.angle)
 }
 if([0,2,4,6,9].includes(id)){
   const p=path[0],h=p.h+Math.PI/2,base=height(p.x,p.z)+34;
   if(dist(p,k)<215){
     place(model('viaduct',()=>{block(0,0,0,2,.6,115,dark);for(let z of [-108,-70,-36,36,70,108]){
          let site={x:p.x+z*sin(h),z:p.z+z*cos(h)};
          if(clearSite(site,3))block(0,-27,z,1.3,27,1.65,silver,.75)
        }for(let j of [-1,1])block(j*1.81,.48,0,.13,.28,115,gold)}),p.x,base,p.z,h);
     for(let j=0;j<4;j++){
       const z=(t*18+175+id*9)%320-149-j*10;if(Math.abs(z)>109)continue;
       place(model('tram'+(j===0),()=>{
         block(0,2.4,0,1.65,1.65,4.8,cityColors[id][2],.9);block(0,4.1,0,1.56,.22,4.6,white);
         for(let q=-3;q<=3;q+=2)block(0,2.8,q,1.61,.72,.8,'#244167');
         if(!j){block(0,2.76,4.82,1.23,.67,.04,dark);for(let side of [-1,1])block(side,1.43,4.84,.3,.25,.06,white)}
       }),p.x+z*sin(h),base,p.z+z*cos(h),h)
     }
   }
 }
}
// Two matching sculptures bookend each cheering section. Keep their
// silhouette distinct at speed, with trim drawn from the circuit palette.
function bendLandmark(id,c){
 const theme=colors[id],navy='#172042',gold='#ffbd44',ivory='#fff4d4',mint='#62ffdb',red='#fa5466',blue='#3885db',lilac='#ad92ff',leaf='#42c789';
 const n=c.num,accent=[theme,gold,mint,red,ivory][n];
 const O=(x,y,w,h,col,z=0,d=w)=>orb(x,y,z,w,h,d,col,12,7);
 const B=(x,y,w,h,col,t=1,z=0,d=w)=>block(x,y,z,w,h,d,col,t);
 const R=(x,y,a,b,r,col,z=0,f=z)=>coachRod([x,y,z],[a,b,f],r,col,9);
 const both=fn=>{for(const s of [-1,1])fn(s)};
 const orbit=(k,r,y,fn)=>{for(let j=0;j<k;j++){const t=TAU*j/k;fn(r*sin(t),y+r*cos(t),j,t)}};
 const hoop=(r,y,ink,b=.22,z=0,k=24)=>orbit(k,r,y,(x,v,j,t)=>R(x,v,r*sin(t+TAU/k),y+r*cos(t+TAU/k),b,ink,z));
 const spike=(x,y,w,h,col)=>B(x,y,w,h,col,.04);
 const star=(r,y,col,z=0,k=5)=>orbit(k,r,y,(x,v,j,t)=>{
  const p=a=>[r*.43*sin(t+a),y+r*.43*cos(t+a),z];
  quad([0,y,z-.62],p(-Math.PI/k),[x,v,z],p(Math.PI/k),col,[0,.2,-1]);
  quad([0,y,z+.62],p(Math.PI/k),[x,v,z],p(-Math.PI/k),gold)
 });
 const flower=(r,y,col,k=7)=>{orbit(k,r*.69,y,(x,v)=>O(x,v,r*.32,r*.32,col));O(0,y,r*.46,r*.46,gold,-.55)};
 const wings=(y,col)=>both(s=>{for(let j=0;j<3;j++)R(s*.48,y-j*.48,s*(3.8-j*.62),y+1.65-j*.88,.46,col)});
 const flame=(x,y,s)=>{O(x,y,1.16*s,1.9*s,red);spike(x,y+1.85*s,s,1.7*s,'#ff7335');O(x,y-.3*s,.74*s,1.36*s,gold,-.72*s);O(x,y-.7*s,.4*s,.84*s,ivory,-1.18*s)};
 B(0,-4.36,3.45,6.7,navy,.84);B(0,2.44,3.62,.35,theme);B(0,2.95,3.4,.21,gold);
 B(0,4.3,1.55,1.25,navy,.68);B(0,5.59,2.18,.18,accent);
 for(const y of [3.5,4])B(0,y,1.63,.11,accent);
 switch(id*5+n){
 case 0:O(0,8.8,2.48,3.2,gold);B(0,7.4,3.13,.47,ivory,.8);O(0,6.5,.84,.86,'#ce6550');hoop(.81,12,gold);break;
 case 1:for(let j=0;j<44;j++){let p=i=>[2.82*cos(i*.51),5.7+i*.153,2.82*sin(i*.51)];coachRod(p(j),p(j+1),.32,j%3?theme:gold)}star(1.6,13,gold);break;
 case 2:both(s=>B(s*3,9,.32,3.6,red));B(0,12.4,3.8,.35,navy,1,0,.55);for(let j=-2;j<=2;j++){let y=9+j*.41;R(j,12,j,y,.32,gold);O(j,y,.5,.62,ivory)}break;
 case 3:hoop(3.43,9,gold);R(0,12.25,-1.18,7,.28,ivory);O(-1.18,7,1.57,1.57,red);O(-1.18,7,.99,.99,gold,-1.12);break;
 case 4:B(0,8.2,3.1,2.45,red,1,0,2);B(0,10.68,3.44,.32,navy);for(let j=-1;j<2;j++)B(j*1.87,9,.8,.96,mint,1,-2.05,.12);both(s=>O(s*2,6.4,.58,.58,gold,-2));R(-1,11,0,12,.13,navy);R(0,12,2,11,.13,navy);break;
 case 5:flower(3.62,9,'#ff93cd',9);break;
 case 6:O(-.77,8.5,2.34,1.53,red);both(s=>R(1,8.5,3.35,8.5+s*1.5,.72,gold));O(-1.81,8.87,.38,.39,navy,-1.29);for(let j=0;j<3;j++)O(-2.62+j,10.8+j*.93,.46,.48,mint);break;
 case 7:B(0,7.15,1.8,1.41,ivory,1.55);hoop(1.09,7.7,gold,.33,0);O(0,8.65,2.61,.28,leaf);flower(2.31,10.7,'#ffaacf',5);break;
 case 8:O(0,9,2.94,3.48,red);for(let i=-2;i<=2;i++)O(0,9+i,3.03-i*i*.14,.13,gold);B(0,12.36,1.22,.33,navy);hoop(.83,13.31,gold);break;
 case 9:both(s=>{quad([0,9,-.9],[s*3.25,10,0],[0,13,0],[0,6,0],s>0?theme:red);R(0,9,s*3.25,10,.14,gold,-.96)});R(0,6,2.18,4,.15,theme);R(2.18,4,3,5,.13,red);break;
 case 10:both(s=>{for(let j=0;j<4;j++)R(0,6,s*j,12-j*.5,.69,j%2?red:'#ffbd91')});O(0,6.48,1.23,1.23,ivory,-.97);break;
 case 11:R(0,5,0,12,.38,navy);R(-2.52,10,2.52,10,.3,gold);hoop(.84,12.58,gold);both(s=>{R(0,5,s*3,7,.4,navy);spike(s*3,7.64,.88,1.03,mint)});break;
 case 12:for(let j=-2;j<3;j++){let h=10.6-1.32*Math.abs(j);R(0,5.5,j*1.47,h,.47,red);R(j*1.47,h,j*1.5,h+2,.48,'#ff9484');O(j*1.5,h+2,.56,.5,ivory)}break;
 case 13:O(0,9,2.86,1.4,blue);O(0,8.63,2.65,.74,ivory,-.45);R(-2,9,-4,9.6,.24,blue);spike(.28,10.83,.94,1.24,mint);both(s=>R(2,9,3.7,9+1.5*s,.53,blue));break;
 case 14:for(let j=-2;j<3;j++){let h=3.4-1.3*Math.abs(j);B(j*1.48,5.6+h,.8,h,j%2?navy:blue);O(j*1.48,5.73+2*h,.94,.29,ivory)}break;
 case 15:O(0,9,3.43,3.46,lilac);O(0,9,2.66,2.75,mint,-1.97);star(2.31,9,ivory,-4.64,6);break;
 case 16:hoop(3.12,9.04,lilac,.7,0,9);orbit(9,2.34,9,(x,y,j)=>R(x,y,x*.76,9+(y-9)*.76,.46,j%2?theme:mint));break;
 case 17:both(s=>{B(0,9+s*1.9,s===1?3.33:.11,1.9,s===1?red:'#d33175',s===1?.04:30)});B(0,9,3.45,.12,ivory);break;
 case 18:for(let i=-1;i<=1;i++){let h=i===0?3.36:1.97;B(2*i,h+5,.99,h,theme);spike(2*i,2*h+6,.99,1,ivory)}break;
 case 19:for(let j=0;j<3;j++){let a=TAU*j/3,b=TAU*(j+1)/3;R(3.77*sin(a),8.7+3.77*cos(a),3.77*sin(b),8.7+3.77*cos(b),.46,[mint,lilac,red][j])}O(0,8.8,1.36,1.36,gold);break;
 case 20:B(0,7,2.7,1.47,navy,.55);B(0,9.74,1.55,1.41,theme,2);B(0,11,3.62,.36,ivory);O(0,11.52,2.94,.36,gold);break;
 case 21:R(-1,5,1.7,11,.7,gold);B(1.33,11.56,2.11,1.6,navy);for(let j=0;j<3;j++)B(1.33,11.68+j*.56,2.26,.13,ivory);O(-1,5.8,1.28,1.3,theme);break;
 case 22:hoop(2.74,9,theme,.58);orbit(12,3.25,9,(x,y,j,t)=>R(x,y,3.88*sin(t),9+3.88*cos(t),.46,gold));O(0,9,1.31,1.31,navy);O(0,9,.75,.75,red,-1);break;
 case 23:for(let j=-2;j<=2;j++){let y=10+j*.73;R(j*1.46,5.16,j*1.46,y,.61,j%2?red:navy);O(j*1.46,y,.76,.36,gold);flame(j*1.46,y+.75,.36)}break;
 case 24:both(s=>{B(s*3,8,.75,2.5,navy);spike(s*3,11,.85,1.4,gold)});flame(0,8.8,1.53);break;
 case 25:hoop(2.8,9,gold);orbit(12,3.26,9,(x,y)=>O(x,y,.31,.31,ivory));R(0,9,1.37,11,.24,red);R(0,9,-1.89,8.5,.22,blue);O(0,9,.58,.58,navy,-.25);break;
 case 26:both(s=>{R(0,5.5,s*1.48,10,.43,'#af5c36');for(let i=-1;i<2;i++)R(s*1.48,10,i*1.4+s*1.53,12-.89*Math.abs(i),.64,leaf)});O(0,6,2.8,.69,mint);break;
 case 27:wings(9,gold);O(0,8.7,1.58,2.41,blue);R(0,6.6,0,10.8,.1,gold,-1.6);O(0,11.43,1.13,1.13,red);break;
 case 28:both(s=>{spike(1.46*s,11.4,.85,2.15,navy);O(1.03*s,9.3,.48,.24,mint,-1.8)});O(0,8.7,2.36,2.34,navy);O(0,7.98,1.3,1.09,gold,-1.95);B(0,6.34,2.71,.36,blue);break;
 case 29:for(let j=0;j<7;j++)B(0,6+j*.86,3.69-j*.48,.46,j===6?mint:j%2?gold:'#e88136');star(1.55,12.81,ivory);break;
 case 30:for(let j=0;j<3;j++){spike(0,7.4+j*1.82,3.4-j*.65,2.06,leaf);spike(0,8.22+j*1.82,2.05-j*.37,1.38,ivory)}break;
 case 31:O(0,8.24,3.22,2.8,ivory);O(0,11.36,1.61,1.51,ivory);B(0,9.93,1.84,.34,red);both(s=>O(.52*s,11.76,.19,.23,navy,-1.45));R(0,11,-1,10.6,.28,theme,-1.45,-2);break;
 case 32:both(s=>{R(s*2.67,5.26,-s*2.67,12.1,.5,s===1?red:mint);O(-s*2.67,12.1,.67,.67,gold)});hoop(2,8.66,ivory,.26,-.61);break;
 case 33:O(0,9.33,3.33,3.21,blue);hoop(3.29,9.33,mint,.19,-.53);star(2.65,9.33,ivory,-3.21,6);B(0,6.31,2.9,.65,theme);break;
 case 34:both(s=>{B(2.65*s,8.24,.85,2.82,mint,.85);spike(2.65*s,11.64,.88,.87,ivory)});B(0,10,3.6,.55,blue);spike(0,12,1.43,2,ivory);break;
 case 35:B(0,7.23,1.4,2.21,ivory,.72);O(0,10,3.69,1.95,red);for(let j=-1;j<=1;j++)O(j*1.88,10.6,.52,.39,ivory,j===0?-3.43:-2.94);break;
 case 36:O(0,8.42,2.43,3,'#dc8535');O(0,10.35,2.9,1.34,'#884638');R(0,11,1.07,12.99,.27,navy);O(1.84,12,1.35,.55,leaf);break;
 case 37:O(0,8.37,2.47,2.48,mint);spike(0,10.72,2.49,2.56,mint);O(-.92,9,.58,.96,ivory,-2.17);both(s=>O(s*2.21,6.17,1.83,.57,leaf));break;
 case 38:O(0,8.39,2.93,2.6,red);O(0,11.2,1.41,1.26,navy);R(0,6,0,10.75,.16,navy,-2.77);both(s=>{R(.42*s,11.65,1.68*s,12.88,.12,navy);O(s*1.73,12.93,.3,.3,ivory);for(let j=0;j<2;j++)O(1.46*s,7.68+1.46*j,.54,.55,navy,-2.14)});break;
 case 39:for(let j=0;j<4;j++)O(0,6.32+j*1.35,3.22-j*.38,1.04,gold);O(0,7,1,.96,navy,-2.99);O(0,11.73,.85,.82,theme);break;
 case 40:B(0,7.5,1.64,2,blue);B(0,10.31,1.14,1.91,red,3.18);O(0,12.16,3.59,.39,gold);break;
 case 41:hoop(2.84,9,ivory,.88);orbit(4,2.84,9,(x,y)=>O(x,y,1,1,red));hoop(3.91,9,gold,.1);break;
 case 42:for(let j=-2;j<=2;j++){let h=[1,2.62,1.8,3.57,1.32][j+2];B(j*1.42,5.46+h,.76,h,navy);B(j*1.42,5.46+2*h,.76,.24,mint)}break;
 case 43:O(0,9,1.88,1.78,theme);orbit(3,3.36,9,(x,y)=>{R(0,9,x,y,.37,ivory);O(x,y,.89,.89,red)});break;
 case 44:for(let j=0;j<3;j++)B(0,6.53+j*1.62,2.11-j*.23,.88,j%2?red:ivory,.85);B(0,11.35,1.6,.69,gold);spike(0,12.93,2.1,1.05,red);break;
 case 45:star(4.1,9.1,theme);star(2.85,9.1,gold,-.59);orbit(5,3.8,9.1,(x,y)=>O(x,y,.28,.28,ivory));break;
 case 46:O(0,9,3.4,3.39,gold,0,.94);hoop(2.71,9,ivory,.22,-.75);star(2.1,9,red,-1.2);break;
 case 47:for(let j=0;j<3;j++)hoop(3.4-j*.89,9,[red,theme,mint][j],.23,-j*.37,3);O(0,9,.73,.73,ivory,-1.04);break;
 case 48:both(s=>{R(s*1.03,5,s*3.5,12,.33,lilac);R(s*2.06,7.58,s*3.5,12,.44,mint)});O(0,8,1.77,1.91,blue);B(0,7.96,1.66,.18,ivory,1,-1.71,.15);break;
 case 49:B(0,9,2.56,3.52,navy);for(const [y,r] of [[7.94,1.77],[11.02,.86]]){hoop(r,y,red,.29,-2.6);O(0,y,r*.65,r*.65,mint,-2.66)}break;
 case 50:B(0,7.8,2.36,1.45,gold,1.43);B(0,6.4,2.6,.38,red);for(let j=-1;j<2;j++){spike(j*2.55,10.2,.91,1.4,gold);O(j*2.55,11.68,.55,.55,mint)}break;
 case 51:B(0,6.28,1.81,.67,gold);both(s=>R(s,6,s*1.89,9,.17,navy));O(0,10,3.89,2.03,theme);O(0,10,3.28,2.17,ivory,0,1.73);O(0,10,2.55,2.31,red,0,1.09);break;
 case 52:for(let i=0;i<6;i++){let r=3.76-i*.49;for(let j=0;j<16;j++)R(r*cos(j*TAU/32),6.2+r*sin(j*TAU/32),r*cos((j+1)*TAU/32),6.2+r*sin((j+1)*TAU/32),.26,[red,gold,ivory,mint,blue,lilac][i])}both(s=>O(s*2.88,6.42,1.31,.84,ivory));break;
 case 53:R(-2.54,5.77,-2.54,12.3,.38,gold);R(-2.54,6,2.54,10,.43,gold);R(-2.54,12.3,2.54,10,.42,theme);for(let i=-2;i<=2;i++)R(i,8+i*.8,i,11.1-i*.44,.1,ivory);break;
 case 54:wings(9,ivory);hoop(1.61,8.92,gold,.43,-.84);star(1.29,8.92,mint,-.97);break;
 case 55:hoop(3.19,9,lilac,.5);O(0,9,2.63,2.63,blue);O(-.73,10.1,.81,.61,ivory,-2.25);orbit(6,3.28,9,(x,y)=>O(x,y,.47,.47,mint));break;
 case 56:B(0,8.82,1.52,2.41,ivory);spike(0,12,1.56,1.61,red);O(0,9.56,.87,.89,blue,-1.5);both(s=>R(1.29*s,8,2.68*s,5.94,.64,red));flame(0,5.43,.55);break;
 case 57:O(0,9,2.47,2.47,theme);for(let j=0;j<32;j++){const p=t=>[4.25*cos(t),9+1.56*cos(t)+sin(t),3.31*sin(t)];coachRod(p(j*TAU/32),p((j+1)*TAU/32),.32,gold,7)}break;
 case 58:for(let j=0;j<7;j++)O(3.5-j*.91,11.72-j*.59,.31+j*.18,.34+j*.17,j>4?red:theme);star(2,8,gold,-1.61);break;
 case 59:orbit(8,3.28,9,(x,y,j)=>{R(0,9,x,y,.19,theme);O(x,y,.83,.83,j%2?mint:lilac)});O(0,9,1.94,1.94,gold);star(1.68,9,ivory,-1.89);break;
 }
}
// Texture coordinates use the free lower part of the venue sheet.
// Corner trims and posts are physical geometry so the reverse has depth.
function placardFace(x,y,z,w,h,u,v,U,V,clip=.035){
 const P=(a,b)=>mesh.push(x+w*(a-.5),y+h*(.5-b),z,0,0,-1,(1024+u+3+(U-6)*a)/2048,(v+3+(V-6)*b)/2048,-3.375);
 const points=[[clip,0],[1-clip,0],[1,clip],[1,1-clip],[1-clip,1],[clip,1],[0,1-clip],[0,clip]];
 for(let j=0;j<8;j++){P(.5,.5);P(...points[j]);P(...points[(j+1)%8])}
}
function supporterMesh(d,low){
 const ink='#182041',cream='#fff4ce',gold='#ffbe47',silver='#b5e0f7',color=cast[d].trim;
 const ball=(x,y,z,w,h,l,c,s=8)=>orb(x,y,z,w,h,l,c,low?6:s,low?4:Math.max(4,s>>1));
 const rod=(a,b,r,c)=>coachRod(a,b,r,c,low?5:8);
 function rig(mode,draw){
  const start=mesh.length;draw();
  for(let i=start+5;i<mesh.length;i+=9)mesh[i]+=64*mode
 }
 // Anchored deck, illuminated edge, jersey, upturned ears and raised paws.
 block(0,-5.85,0,4.25,6,2.5,ink);
 block(0,.18,0,4.32,.21,2.58,color);
 block(0,.41,0,4.34,.07,2.6,cream);
 if(!low)for(const x of [-3.4,-1.7,0,1.7,3.4])block(x,-.39,-2.55,.46,.18,.04,gold);
 function cat(x,y,z,scale,id,main){
  const jersey=cast[id].trim,fur=cast[(id+3)%8].fur;
  const p=(a,b,c)=>[x+a*scale,y+b*scale,z+c*scale];
  const O=(a,b,c,w,h,l,col,s)=>ball(...p(a,b,c),scale*w,scale*h,scale*l,col,s);
  const R=(a,b,r,col)=>rod(p(...a),p(...b),r*scale,col);
  O(0,1.29,0,1.03,1.05,.82,jersey,10);
  O(0,1.77,0,1.12,.33,.9,cream);
  for(const s of [-1,1]){
   O(s*.57,.38,-.2,.43,.32,.55,fur);
   block(...p(.76*s,3.64,.02),scale*.52,scale*.65,scale*.48,fur,.1);
   if(!low)block(...p(.76*s,3.67,-.21),scale*.33,scale*.44,scale*.30,'#ff929a',.04);
   R([.76*s,1.6,0],[1.43*s,2.33,-.28],.39,jersey);
   if(!main){
    R([1.43*s,2.33,-.28],[1.65*s,3.67,-.22],.26,fur);
    O(1.65*s,3.69,-.24,.38,.42,.39,cream);
    O(1.73*s,4.14,-.27,.69,.68,.64,s===1?jersey:gold);
    if(!low)for(let i=0;i<6;i++)O(1.73*s+.51*cos(i*TAU/6),4.14+.51*sin(i*TAU/6),-.53,.24,.24,.26,i%2?cream:jersey)
   }
  }
  O(0,2.8,0,1.36,1.15,1.04,fur,low?8:14);
  O(0,2.42,-.77,.83,.6,.31,cream,10);
  O(0,2.28,-1.086,.34,.29,.084,ink);
  O(0,2.15,-1.166,.23,.108,.035,'#ff7878');
  for(const s of [-1,1]){
   O(.51*s,2.94,-.964,.188,.266,.085,ink);
   if(!low){
    O(.51*s-.06,3.035,-1.041,.061,.081,.033,'#ffffff',6);
    O(.85*s,2.56,-.845,.206,.11,.08,'#ff9786');
    for(let j=0;j<2;j++)R([s*.74,2.46-j*.14,-.87],[s*1.4,2.63-j*.35,-.98],.026,cream)
   }
  }
  O(0,2.66,-1.115,.177,.114,.088,'#5b3146');
  if(!low){
   O(0,3.53,-.50,1.12,.19,.62,jersey);
   O(0,3.56,-1.08,.15,.15,.058,gold)
  }
 }
 rig(1,()=>cat(0,.46,0,1,d,true));
 rig(3,()=>{for(const s of [-1,1])cat(s*2.98,.46,.55,.68+.035*((d+s+8)%3),(d+(s>0?1:3))%8,false)});
 rig(2,()=>{
  for(const s of [-1,1]){
   rod([1.43*s,2.78,-.28],[1.86*s,4.14,-.63],.31,cast[(d+3)%8].fur);
   rod([1.86*s,3.72,-.63],[1.86*s,6.88,-.63],.142,silver);
   ball(1.86*s,4.23,-.68,.47,.51,.48,cream);
   if(!low)for(let j=-1;j<2;j++)ball(1.86*s+j*.208,4.37,-1.055,.141,.185,.16,cream,6)
  }
  const panel=(r,z,w,c)=>{
   const edge=i=>{const a=[[-.83,1],[.83,1],[1,.83],[1,-.83],[.83,-1],[-.83,-1],[-1,-.83],[-1,.83]][i%8];return [r*a[0],9.32+r*a[1],z]};
   for(let i=0;i<8;i++){
    const a=edge(i),b=edge(i+1),A=[a[0],a[1],z+w],B=[b[0],b[1],z+w];
    quad(a,b,B,A,i<2?cream:color);quad([0,9.32,z],a,b,[0,9.32,z],c,[0,0,-1]);quad([0,9.32,z+w],B,A,[0,9.32,z+w],color,[0,0,1])
   }
  };
  panel(3.79,-1.05,.54,ink);panel(3.61,-1.15,.10,gold);
  placardFace(0,9.32,-1.18,6.98,6.98,d%4*256,1216+(d>>2)*256,256,256,.084);
  if(!low)for(const s of [-1,1])for(const t of [-1,1])ball(s*3.22,9.32+3.22*t,-1.2,.10,.1,.085,cream)
 })
}
function bendGate(c,id){
 const trim=colors[id],dark='#141835';
 for(const s of [-1,1]){
  block(s*3.3,1.38,0,.19,2.55,.21,dark);
  block(s*3.3,2,0,.22,.5,.245,trim)
 }
 block(0,4.6,0,4.77,1.14,.43,dark);
 block(0,5.72,0,4.77,.074,.46,'#ffdb63');
 placardFace(0,4.6,-.46,9.16,1.92,(c.num%2)*512,1728+Math.floor(c.num/2)*106,512,106)
}
function cheerSections(k,model){
 const quiet=calm(),near=adaptiveLow||detail===0?71:115;
 const tick=quiet?0:Math.max(0,W.time);
 for(const c of courseTurns){
  if(dist(path[c.j],k)>445)continue;
   const roar=!quiet&&W.fx?.some(e=>W.time-e[1]<.85&&['bump','land','hit'].includes(e[2])&&W.k[e[4]]&&dist(W.k[e[4]],path[c.j])<90);
  for(const a of c.signs)if(dist(k,a)<260)place(model('warning/'+W.id+'/'+c.num,()=>bendGate(c,W.id)),a.x,height(a.x,a.z)+a.rise,a.z,a.h);
  for(const o of c.seats){
   const distance=dist(k,o);if(distance>(detail?300:204))continue;
   const y=Math.max(height(o.x,o.z)-.32,height(o.edge.x,o.edge.z)+o.rise+.05);
   if(outside(o.x,y+5,o.z,16))continue;
   if(o.driver<0){
    place(model('monument/'+W.id+'/'+c.num,()=>bendLandmark(W.id,c)),o.x,y,o.z,o.h);continue
   }
   const low=distance>near,phase=tick*((roar?7:4.3)+.23*(o.driver%4))+o.index*1.48+c.num,energy=roar?1.6:ease01((115-distance)/89);
   const lift=quiet?0:(.45+.49*energy)*(.5+.5*sin(phase)),sway=quiet?0:.46*sin(phase*.62);
   gl.uniform4f(u.supporter,lift,sway,quiet?0:.34*sin(phase*1.29),1);
   place(model('supporter/'+o.driver+'/'+low,()=>supporterMesh(o.driver,low)),o.x,y,o.z,o.h);
   gl.uniform4f(u.supporter,0,0,0,0)
  }
 }
}
function fans(frame){
 block(0,1,0,7,1,1.4,dark);block(0,2,0,7,.1,1.5,gold);
 for(let i=-4;i<=4;i++){
   let f=fur[(i+5)%8],x=i*1.52;
   block(x,2.68,0,.47,.65,.43,paints[(i+6)%8],.84);
   orb(x,3.59,0,.63,.59,.55,f,7,4);
   for(let s of [-1,1]){
     block(x+s*.36,4.1,0,.22,.31,.15,f,.04);
     block(x+s*.23,3.65,.5,.063,.09,.04,dark);
     const wave=sin(frame*TAU/8+i);
      block(x+s*.62,3.23+.29*wave,0,.1,.49,.12,f);
      if(s===1&&i%3===0){
        block(x+.64,4.45+.29*wave,0,.052,1.14,.052,silver);
        for(let j=0;j<7;j++)block(x+.75+.25*j,5.15+.29*wave+.19*sin(j*.8+frame*TAU/8),.17*sin(j*.8+frame*TAU/8),.14,.35,.052,j%2?white:paints[(i+5)%8])
      }
   }
 }
}
function pageant(id,phase){
 const a=phase*TAU/8;
 if(id===0){
   // Interlocking clock wheels with opposite rotation.
   for(const side of [-1,1]){
     const x=side*5.25,y=14+side*2;
     orb(x,y,0,4.95,4.95,.62,'#6a3840',20,8);
     for(let j=0;j<16;j++){
       const u=j*TAU/16+a*side*.5+(side<0?.19:0);
       block(x+5*cos(u),y+5*sin(u),0,.65,.65,.66,gold);
       if(j%4===0)for(let r=1;r<5;r++)block(x+r*cos(u),y+r*sin(u),.65,.53,.53,.18,'#ffc470')
     }
     orb(x,y,.72,1,1,.4,white)
   }
 }else if(id===1){
   for(let j=0;j<5;j++){
     let x=j*3.6-7,y=9+3*sin(j+a);
     for(let n=0;n<5;n++){let u=TAU*n/5+a;orb(x+1.4*sin(u),y+1.4*cos(u),0,1,1,.52,n%2?'#ff9bab':'#ffe6e8',7,4)}
     orb(x,y,.62,.74,.74,.5,gold,8,4)
   }
 }else if(id===3){
   for(let j=-3;j<=3;j++){
     let h=6+6*(1+cos(j*2)),c=j%2?'#a26aff':'#59d5ff';
     block(2.2*j,h*.5,0,1,h*.5,1,c);
     block(2.2*j,h+2,0,1,2,1,'#cfedff',.02);
     orb(2.2*j,h+6+1.2*sin(a+j),0,.5,.86,.5,white,6,3)
   }
 }else if(id===5){
   for(let j=0;j<32;j++){
     let u=j*2.4+a,r=1+.21*j;orb(r*sin(u),j*.63,r*cos(u),.72+j*.045,.45,.74,j%3?'#efab55':'#ffe0a1',6,3)
   }
 }else if(id===6){
   for(let j=0;j<9;j++){
     const q=(phase+j*3)%8/8;
     orb(j*1.8-7,2+18*(1-q)**2,q*6,2.45,2.6,2.2,j%2?white:'#c5e8ff',8,4);
     orb(j*1.8-7,1,6,2.8,1+q,2.4,'#effaff',7,4)
   }
 }else if(id===8){
   block(0,12,0,3,12,3,white,.6);block(0,19,0,2.5,1.6,2.5,'#ff4851');
   block(0,25,0,2.6,.4,2.6,dark);orb(0,27,0,1.6,2,1.6,gold);
   block(0,30,0,3,1.3,3,'#ea4a46',.05);
   for(let j=1;j<=7;j++)orb(1.4*j*sin(a),27,1.4*j*cos(a),.9,.86,.9,j<4?white:gold,6,3)
 }else if(id===11){
   orb(0,17,0,5,5,5,'#9772ef',16,10);
   for(let n=0;n<36;n++){let u=n*TAU/36;orb(8*cos(u),17+2*cos(u),8*sin(u),.81,.35,.75,aqua,6,3)}
   orb(10*cos(a),17+4*sin(a),10*sin(a),1.7,1.7,1.7,white)
 }else if([4,10].includes(id)){
   const color=id===4?'#ff6027':'#68d4ff';
   for(let j=-5;j<=5;j++){
     block(j,17,0,.49,17,.7,j%2?color:id===4?gold:'#adf6ff');
     for(let i=0;i<3;i++)block(j,((i*11+3*j+44-phase*1.375)%33),-.82,.4,1.3,.09,id===4?gold:white);
   }
   block(0,35,0,6,.9,2,id===10?white:dark);
    for(let j=0;j<12;j++)orb(j-6,1.2+.48*sin(a+j),-1.2,1.4,1.2,1.6,id===4?'#ffad46':'#d9fcff',7,4);
   if(id===10)for(let j=-1;j<=1;j++){block(j*4,40,0,1.7,5,2,white);block(j*4,47,0,2.1,3,2,paints[1],.02)}
 }else if(id===2){
   for(let j=-5;j<=5;j++){const y=4+2*sin(a+j*.6);orb(j*1.2,y,0,2,y,2,id===6?'#d5ebff':'#2196bd',7,4);orb(j*1.2,y*2,.6,2,1.6,2,white,7,4)}
 }else if(id===9){
   for(let j=-3;j<=3;j++)block(j*1.7,10,0,.72,6+4*sin(j+a),.2,j%2?aqua:'#ff69cc');
   block(0,2,0,6,.22,.6,white)
 }else if(id===7){
   for(let j=-3;j<=3;j++){let y=10+3*cos(a+j);orb(j*2,y,0,.91,.92,.81,'#bdff87',7,4);
    for(let s of [-1,1])orb(j*2+s*.95,y+.45+.38*sin(a*3+j),0,.69,.42,.23,'#fff9aa',6,4)}
 }else{
   const hue=id===11?'#bc93ff':gold;
   for(let j=0;j<18;j++){const u=j*TAU/18+a;block(6*cos(u),14+6*sin(u),0,.8,1,.66,hue)}
   orb(0,14,0,4,4,4,id===11?'#64bbef':id===5?'#eba63f':dark,12,7);
 }
}
// Only a few shared meshes per theme. Motion comes from their transforms.
function festival(k,model){
 const id=W.id,quiet=calm(),t=quiet?0:Math.max(0,W.time),lite=!detail||adaptiveLow;
 if(festival.path!==path){
   festival.path=path;
   festival.gallery=path.filter(p=>p.type==='tunnel');
   festival.span=path.filter(p=>p.spanT!=null);
   festival.posts=path.flatMap((p,j)=>p.softPost?[j]:[])
 }
 const at=(m,p,d,y,z=0,yaw=0,roll=0)=>{
   const r=p.bank||0,l=d*cos(r)-y*sin(r),x=p.x+l*cos(p.h)+z*sin(p.h),Z=p.z-l*sin(p.h)+z*cos(p.h);
   place(m,x,height(x,Z)+(p.y||0)+deckLift(p)+d*sin(r)+y*cos(r),Z,p.h+yaw,0,r+roll)
 };
 for(const c of courseTurns){
   if(dist(path[c.j],k)>430)continue;
   for(let j=c.inlet;j<=c.exit;j+=lite?4:2){
     const p=path[j],s=c.side;
     if(p.junction||dist(p,k)>210)continue;
     const lit=quiet||((Math.floor(t*7)-(j-c.inlet)/2)%4+4)%4<2;
     const ink=!lit?'#553651':k.v>c.speed*1.08?'#ff5031':'#ffdc50';
     at(model('edge-arrow'+s+ink,()=>{
       for(const y of [-1,1]){
         const xy=(x,h)=>[s*x,h*y,-.06];
         quad(xy(-1,0),xy(-.32,0),xy(.64,.78),xy(-.04,.78),ink);
         quad(xy(-.32,0),xy(-.21,0),xy(.75,.78),xy(.64,.78),'#fff5dc')
       }
     }),p,s*13.05*p.width,2.16,0,s*.54)
   }
 }
 if(lite)return;
 for(const j of festival.posts){
   const p=path[j];if(dist(k,p)>115)continue;
   for(const s of [-1,1]){
     const d=s*13.1*p.width,hit=W.k.find(a=>a.postHit?.j===j&&a.postHit.side===s&&W.time-a.postHit.time<3);
     if(!hit)at(model('foam',()=>{
       block(0,.7,0,.31,.7,.31,'#ff6931',.79);
       for(const y of [.55,1.1])block(0,y,0,.316,.12,.316,'#fffadc')
     }),p,d,1);
     else if(!quiet){
       const u=W.time-hit.postHit.time;
       if(u>=0&&u<.72)for(let n=0;n<5;n++)at(model('chip'+n%2,()=>block(0,0,0,.22,.15,.17,n%2?'#ff6931':'#fffadc')),p,d+s*(2+n)*u,1.6+(4+n)*u-10*u*u,3*sin(n*4)*u,n+u*6,u*9)
     }
   }
 }
 const gallery=festival.gallery;
 for(let j=1;j<gallery.length;j+=3){
   const p=gallery[j];if(dist(p,k)>185)continue;
   if(id===2){
     for(let n=0;n<4;n++){
       const s=n%2?1:-1,u=t*1.4+j+n*1.8;
       at(model('reef-fish'+n,()=>{
         const color=['#ffb42e','#57fcf6','#ff7774','#ffce55'][n];
         orb(0,0,0,.46,.68,1.32,color);
         orb(0,0,-.28,.48,.68,.22,'#fffae0');
         block(0,0,-1.42,.14,.62,.36,color,.48);
         for(const side of [-1,1])orb(side*.35,.13,.6,.1,.14,.16,'#0d2743')
       }),p,s*(16.9+.7*sin(u))*p.width,4+n*1.45+.62*cos(u),6*sin(.36*u),.21*sin(4*u)+(s<0?Math.PI:0),.15*cos(u))
     }
   }else if(id===9||id===11||id===5){
     const color=id===9?'#55faff':id===5?'#ffbb32':'#da92ff';
     for(let n=0;n<8;n++){
       const angle=Math.PI*((n+(t*.54*(j%2?1:-1)+100)%1)/8);
       at(model('rotor'+color,()=>{
         block(0,0,0,1.44,.29,.33,'#19335c');block(0,-.25,0,1.34,.12,.36,color);
         block(0,-.37,0,.9,.04,.37,'#ffffde')
       }),p,14.5*p.width*cos(angle),(11.4+id%4*1.4)*sin(angle),0,0,Math.atan2(14.5*p.width*sin(angle),(11.4+id%4*1.4)*cos(angle))-Math.PI/2)
     }
   }else if(id===7||id===1){
     for(let n=0;n<5;n++){
       const u=t+j*3+n*1.7;
       at(model('glowbug'+id,()=>{orb(0,0,0,.17,.24,.38,id===7?'#f9ff58':'#ffc9c9');for(const s of [-1,1])orb(s*.32,.2,0,.24,.19,.085,'#fffee6')}),p,p.width*10*sin(u*.33),6+2*cos(u),4*sin(u),u,.5*sin(7*u))
     }
   }
 }
 for(const p of festival.span){
   if(dist(p,k)>265)continue;
   const j=Math.round(p.spanT*24);
   if([1,6,8].includes(id)&&j>=9&&j<=14){
     const d=(id===6?-1:1)*(15*p.width+8);
     at(model('falls',()=>{
       for(let n=0;n<8;n++)block(sin(n*2),0,n*1.5-5,.8,23,.94,['#64d3ef','#9aefff','#5daedb'][n%3]);
       orb(0,23,0,3,2.6,8,'#405473')
     }),p,d,0);
     for(let n=0;n<3;n++)at(model('water',()=>orb(0,0,0,.64,3,.84,'#d7ffff')),p,d-Math.sign(d)*1.9,20-40*((t*.53+j*.31+n*.33)%1),4*n-4)
   }else if([0,4,9,11].includes(id)&&j%6===0){
     const skin=['#ff6654','#ffcb34','#45efca','#bf8fff'][j/6];
     at(model('courier'+skin,()=>{
       block(0,0,0,1.8,.83,3.45,skin,.91);block(0,1.1,0,1.54,.65,2.23,'#244878',.78);
       block(0,1.78,0,1.34,.09,1.86,skin);
       for(const s of [-1,1]){block(s,0,3.47,.41,.2,.08,'#fff8ce');orb(s,-.45,-3.51,.42,.37,.61,'#8fffff')}
     }),p,(j%12?1:-1)*(18*p.width+6),10+sin(t*2+j),47*sin(t*.38+j),Math.PI*.5*(1-cos(t*.38+j)))
   }
 }
}
function circuitShow(k,model){
 if(!W.bowl){cheerSections(k,model);festival(k,model)}
 if(!detail||W.bowl&&(adaptiveLow||calm()))return;
 const t=calm()?0:Math.max(0,W.time);
 for(const p of grandstands){
   if(dist(p,k)>(adaptiveLow?122:[0,160,225,290][detail])||outside(p.x,height(p.x,p.z)+18,p.z,39))continue;
   const y=height(p.x,p.z);
   if(p.i%18===0||p.i===6)place(model('fans'+(Math.floor(t*6)%8),()=>fans(Math.floor(t*6)%8)),p.x,y+(.14+(calm()?0:(W.fx?.some(e=>['pass','hit','bump'].includes(e[2])&&W.time-e[1]<.9)?1.1:.38)*lim(1-dist(p,k)/65,0,1)))*sin(t*7+p.i),p.z,p.h,0,.034*sin(t*4+p.i));
   else{let frame=Math.floor(t*5+p.i)%8;place(model('show'+frame,()=>pageant(W.id,frame)),p.x,y,p.z,p.h+Math.PI)}
 }
 if(W.time<lastRubber){rubber=[];lastRubber=0}
 if(W.time-lastRubber>(W.bowl?.04:.03)){
   lastRubber=W.time;
   for(const a of W.k)if(a.charge>.05&&!a.air&&!a.fall&&!a.assist&&dist(k,a)<70){
     rubber.push({ch:a.c,x:a.x,y:height(a.x,a.z)+poseRoad(a).y+.085,z:a.z,h:a.h+a.slide,roll:bankOf(a)+grade(a.x,a.z,a.h+Math.PI/2),pitch:poseRoad(a).pitch+grade(a.x,a.z,a.h),t:W.time});
   }
   while(rubber.length>[0,80,132,168][detail]||rubber.length&&W.time-rubber[0].t>6)rubber.shift()
 }
 for(const p of rubber)if(dist(k,p)<55)place(model('rubber'+p.ch,()=>{const [track,,,,width]=runningGear[p.ch];for(let s of track?[-1,1]:[0])block(track*s,0,0,width*.78,.008,1.65,'#393445')}),p.x,p.y,p.z,p.h,p.pitch,p.roll)
}
function distantKart(a,k){
 if(a===k)return false;
 const radius=[22,40,55,76][detail],d=dist(a,k);
 // Hysteresis stops a car switching back and forth between models at the threshold.
 return farModels[a.slot]=adaptiveLow||detail===0||d>radius*(farModels[a.slot]?.91:1.08)
}
function coachState(a,custom,arena,quiet){
 const kit=custom?garageKit(a.c):{},rgb=bodyColors[kit.primary],color=rgb?parseInt(rgb.slice(1),16):0;
 gl.uniform4f(u.coachTint,(color>>16)/255,(color>>8&255)/255,(color&255)/255,kit.finish||[1,2,3,1,2,2,1,3][a.c]);
 let r=0,g=0,b=0;
 if(arena&&!quiet){
   const x=a.x,y=(a.battleY||0)+1,z=a.z;
   if(W.site){
    const c=sprayColors[W.site],f=(a.air?.045:.095)+.11*(a.coating||0);
    r+=c[0]*f;g+=c[1]*f;b+=c[2]*f
   }
   if(arenaDeck.surface(x,z,y).dance){
     const t=stadiumVisual.time*3+x*.13+z*.17;
     r=.13+.11*sin(t);g=.13+.11*sin(t+2.09);b=.13+.11*sin(t+4.19)
   }
   for(const ray of stadiumVisual.beams||[]){
     const p=ray.from,q=ray.to,dx=q.x-p.x,dy=q.y-p.y,dz=q.z-p.z;
     const u=lim(((x-p.x)*dx+(y-p.y)*dy+(z-p.z)*dz)/(dx*dx+dy*dy+dz*dz||1),0,1);
     const f=1-((x-p.x-u*dx)**2+(y-p.y-u*dy)**2+(z-p.z-u*dz)**2)/49;
     if(f<=0)continue;
     const c=parseInt(ray.color.slice(1),16),energy=f*f*ray.power/480;
     r+=(c>>16)*energy;g+=(c>>8&255)*energy;b+=(c&255)*energy
   }
 }
 gl.uniform4f(u.workshop,Math.min(r,.6),Math.min(g,.6),Math.min(b,.6),arena&&a.hp<=80?Math.min(4,1+Math.floor((80-a.hp)/20)):0)
}
function animateKart(a,dt,y,h,pitch,roll,yaw){
 const [,rear,front,r]=runningGear[a.c],t=W.time,sw=calm()?0:1;
 const slot=wheelSpin[a.slot]||(wheelSpin[a.slot]={t,angle:0});
 const advance=lim(t-slot.t,-.1,.1);
 slot.angle=(slot.angle+advance*((slot.speed??a.v)+a.v)*.5/r)%TAU;
 slot.speed=a.v;slot.t=t;
 const speed=lim(Math.abs(a.v)/MAX,0,1);
 const suspension=sw*[.78,1.05,1.13,.95,1.28,.82,.72,.89][a.c]*(.022*Math.max(0,-(a.dive||0))+.003*sin(t*(29+a.c*2)+a.slot)*speed+.009*speed*sin(t*10.5+a.slot*.73)+.028*sin(t*5)*Math.abs(a.turn)-.027*Math.max(0,a.dive||0)-(a.stun?.07:0)-(W.bowl?arenaLanding(a,t,W.fx):.034*Math.max(0,a.dive||0)+.58*arenaLanding(a,t,W.fx)));
 const pressure=W.bowl&&a.flat?Math.min(1,a.flat*2.4):0;
 gl.uniform1f(u.tireLoss,pressure);
 gl.uniform4f(u.motion,.001+sw*speed,slot.angle,sw*(a.turn+(a.stun?.7*sin(t*35):0)),suspension-pressure*r*.33);
 const ride=contactRide(a,y,h,pitch,roll,yaw,.38*sw*(a.turn+(a.stun?.7*sin(t*35):0)));
 gl.uniform4f(u.contactFrame,rideFrame[0],rideFrame[1],rideFrame[2],rideFrame[3]);
 gl.uniform4f(u.ride,ride[0],ride[1],ride[2],ride[3]);
 gl.uniform4f(u.axles,rear,front,r,a.c===4?.48:0);
 const act=expression(a,W,!sw);
 gl.uniform4f(u.acting,act.glance,act.nod,act.ear,act.blink);
 gl.uniform4f(u.mood,act.mouth,act.focus,act.joy,act.hurt);
 gl.uniform3f(u.rigging,runningGear[a.c][0],act.lift,lim((a.dive||0)*1.7,0,1));
 const [gripY,gripZ,span]=cockpit[a.c];
 gl.uniform3f(u.controls,gripY,gripZ,span);
 const profile=handling[a.c];
 gl.uniform2f(u.bodyTilt,sw*(a.lean||0)*Math.max(0,profile.roll),sw*(a.dive||0)*profile.pitch);
}
let wheelSpin=[],farModels=[],arenaPitch=[],chaseBoost=0,landed=0,wasFlying=false,arenaEye=null;
let titanMap=null,titanSource=null;
// UV landmarks on the original sheets, from shoulder to elbow to grip.
// The manta and drone aim with their central vortex and reactor.
const giantRig=[
 [.749,.382,.812,.564,.818,.746],
 [.727,.417,.784,.580,.865,.738],
 [.249,.407,.191,.561,.169,.728],
 [.71,.394,.784,.568,.84,.762],
 [.242,.322,.167,.494,.155,.746],
 [.694,.425,.80,.565,.870,.766],
 [.264,.388,.176,.578,.153,.778],
 [.715,.422,.811,.617,.85,.789],
 [.5,.15,.5,.29,.5,.407],
 [.5,.18,.5,.29,.5,.395],
 [.303,.497,.119,.401,.214,.113],
 [.248,.386,.174,.579,.217,.744]
];
function giantWeights(id,u,v){
 const [x,y,ex,ey,hx,hy]=giantRig[id];
 if(id===8||id===9)return [0,0];
 const ramp=(f)=>{const t=lim(f,0,1);return t*t*(3-2*t)};
 if(id===10){
   // Keep the crown and beard attached to the torso during the wind-up.
   const bolt=ramp((.19-v-.16*(u-.23))/.058);
   const arm=ramp((.35-u)/.12)*ramp((.615-v)/.145);
   const bind=Math.max(arm,bolt);
   return [bind,bind*ramp((.451-v)/.144)]
 }
 const sign=Math.sign(hx-.5);
 const band=ramp(((u-x)*sign+.108)/.133);
 const upper=band*ramp((v-y+.097)/.205);
 return [upper,upper*ramp((v-ey+.075)/.166)]
}
function titanDepth(id,u,v){
 const x=u-.5,y=.5-v;
 const bell=(a,b,w,h)=>Math.exp(-((a/w)**2+(b/h)**2));
 const fy=[.294,.315,.287,.301,.35,.25,.284,.306,.23,.117,.286,.294][id];
 const head=bell(x,y-fy,.132,.127),chest=bell(x,y-.008,.265,.26);
 const muzzle=bell(x,y-fy+.038,.044,.049),brow=bell(Math.abs(x)-.046,y-fy-.012,.038,.026);
 const muscle=bell(Math.abs(x)-.115,y-.016,.087,.063);
 const [,grip]=giantWeights(id,u,v);
 return .036+.08*chest+(id===8||id===9?.06:.115)*head+.028*muscle+.042*muzzle+.015*brow+.092*grip
}
function giantJoint(id,H,u,v){
 return [(u-.5)*H*(id<8?1:id<10?625/595:625/655),(.5-v)*H,-.38*titanDepth(id,u,v)*H]
}
function giantPose(id,stage,age,bearing){
 const a=stage.site,H=a.size;
 const ease=(lo,hi)=>{const f=lim((age-lo)/(hi-lo),0,1);return f*f*(3-2*f)};
 const wind=ease(0,.18),drive=ease(.145,.395),snap=ease(.21,.424),recover=1-ease(.47,1.06);
 const [x,y,ex,ey,hx,hy]=giantRig[id],side=Math.sign(hx-.5),raise=id===10?1:-1;
 const yaw=a.face+(wrap(bearing-a.face)*.66*ease(.02,.33)+side*(.116*wind-.19*drive))*recover;
 const shoulder=giantJoint(id,H,x,y),joint=giantJoint(id,H,ex,ey),grip=giantJoint(id,H,hx,hy);
 const up=side?raise*(-.24*wind+.61*drive)*recover:0;
 const bend=side?raise*(-.31*wind+.74*snap)*recover:0;
 const pitch=(p,q,r)=>{
   const dy=p[1]-q[1],dz=p[2]-q[2];
   return [p[0],q[1]+dy*cos(r)+dz*sin(r),q[2]-dy*sin(r)+dz*cos(r)]
 };
 const world=([i,j,k])=>[a.x+i*cos(yaw)+k*sin(yaw),a.y+height(a.x,a.z)+j,a.z-i*sin(yaw)+k*cos(yaw)];
 const elbow=world(pitch(joint,shoulder,up));
 const socket=world(pitch(pitch(grip,joint,bend),shoulder,up));
 const wrist=world(pitch(pitch(grip.map((p,i)=>.72*p+.28*joint[i]),joint,bend),shoulder,up));
 return {yaw,up,bend,shoulder,joint,elbow,wrist,socket}
}
function titanBody(id,art,H,n=112){
 const m=n+1;
 const w=art.width,h=art.height,data=art.getContext('2d').getImageData(0,0,w,h).data;
 const cells=new Uint8Array(n*n),depths=new Float32Array(m*m);
 const solid=(x,y)=>x>=0&&x<n&&y>=0&&y<n&&cells[y*n+x];

 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const u=(i+.5)/n,v=(j+.5)/n;
   const a=data[(Math.floor(v*h)*w+Math.floor(u*w))*4+3];
   if(a>=50)cells[j*n+i]=1
 }
 // Chamfer distances bevel the perimeter of each horn, feather and wisp.
 for(let j=1;j<n;j++)for(let i=1;i<n;i++)if(solid(i,j)&&solid(i-1,j)&&solid(i,j-1)&&solid(i-1,j-1))depths[j*m+i]=200;
 for(const d of [1,-1])for(let j=d>0?1:n-1;j>0&&j<n;j+=d)for(let i=d>0?1:n-1;i>0&&i<n;i+=d){
   const k=j*m+i;
   depths[k]=Math.min(depths[k],1+depths[k-d],1+depths[k-d*m],1.414+depths[k-d*m-d],1.414+depths[k-d*m+d])
 }
 function point(i,j,back){
   const k=j*m+i,u=i/n,v=j/n;
   const [x,y,z]=giantJoint(id,H,u,v),[a,b]=giantWeights(id,u,v);
   const bevel=Math.sqrt(Math.min(1,depths[k]/10));
   return [x,y,back?(.009*H-z*1.8*bevel):z,a,b,back?1:-1,u,v,back?-8.5:-8]
 }
 let front=[],rear=[];
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){front.push(point(i,j,false));rear.push(point(i,j,true))}
 function panel(a,b,c,d){mesh.push(...a,...b,...c,...a,...c,...d)}
 for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(solid(i,j)){
   const k=j*m+i;
   const wall=(a,b)=>panel(front[a],rear[a],rear[b],front[b]);
   panel(front[k],front[k+1],front[k+m+1],front[k+m]);
   panel(rear[k],rear[k+m],rear[k+m+1],rear[k+1]);
   if(!solid(i,j-1))wall(k,k+1);
   if(!solid(i+1,j))wall(k+1,k+m+1);
   if(!solid(i,j+1))wall(k+m+1,k+m);
   if(!solid(i-1,j))wall(k+m,k)
 }
}

// World-space clouds and rising particles, drawn additively with depth testing.
function titanAura(id,H){
 const lightning=id===10||id===8,halo=id===5||id===9||id===11;
 const seed=j=>.5+.5*sin(j*217.41+id*1.83);
 function mote(x,y,z,w,h,j,tag){
   for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])
     mesh.push(x*H,y*H,z*H,u*w*H,v*h*H,j,u,v,tag)
 }
 for(let j=0;j<22;j++){
   const side=j%2?1:-1;
   mote(side*(.18+.25*seed(j)),.12+.072*seed(j+9),-.03+.183*sin(j*2),.19,.029+.05*seed(j+4),j,-9.25)
 }
 for(let j=0;j<48;j++){
   const a=j*TAU/48,r=.455+.04*seed(j);
   mote(cos(a)*r,sin(a)*.47,.135+.055*sin(3*a),.115,.115,j,-9)
 }
 for(let j=0;j<136;j++){
   const a=j*2.4,w=.005+.015*seed(j);
   mote((.26+.25*seed(j+2))*cos(a),.52*sin(a),-.045+.26*seed(j+1),w,w*(id===4?3.7:id===1?.58:1),j,-9.6-id*.068)
 }
 if(halo||lightning||id===0||id===3||id===6){
   for(let i=0;i<(lightning?5:2);i++)for(let j=0;j<48;j++){
     function p(k,v){
       const a=TAU*k/48,r=(lightning?.393+.082*seed(k+i*17):.45+i*.034)+.003*v;
       return [H*r*cos(a),H*(r*sin(a)*(halo?.34:1)+.095*cos(a)*(i?1:-1)+.045),H*(halo?.17*sin(a)+.105:.1)]
     }
     for(const [k,v] of [[j,-1],[j,1],[j+1,1],[j,-1],[j+1,1],[j+1,-1]])mesh.push(...p(k,v),0,0,k*.13+i*9,0,v*.5,-11)
   }
 }
}

// Last bend on each circuit, measured back from the first loop rail.
const challengeSpan=[18,21,23,17,22,19,22,19,19,20,17,21];
function challenge(stage,id,t){
 if(!t||W.time<0||W.done||W.finish!=null||W.bowl||W.trial||W.k.length<2&&!W.practice||
    (W.volley&&W.volley.result==null))return null;
 const {front,leader}=loopLeader(),gap=stage.first-trackIndex(front);
 const span=challengeSpan[id];
 if(front<0||gap<=0||gap>=span||leader.fall||leader.end!=null)return null;
 // Only ease into the gesture. Keep aiming up to the actual rail entrance.
 const weight=ease01((span-gap)/2.5),site=stage.site,H=site.size;
 const yaw=site.face+weight*wrap(angle(leader,site)-site.face);
 const dy=height(leader.x,leader.z)+poseRoad(leader).y+hopHeight(leader)+1.3-height(site.x,site.z)-site.y;
 const range=dist(site,leader),[sx,sy,ex,ey,hx,hy]=giantRig[id];
 const core=id===8||id===9,high=id===10;
 const shoulder=giantJoint(id,H,sx,sy),joint=giantJoint(id,H,ex,ey),grip=giantJoint(id,H,hx,hy);
 const down=Math.atan2(shoulder[1]-dy,range);
 const lift=high?1.24+down:down-1.45;
 const up=core?0:weight*lift*.53,bend=core?0:weight*lift*.47;
 const lean=core?weight*down:0;
 // Follow the same elbow and shoulder transforms as the textured mesh.
 function pitch(p,o,r){
  const y=p[1]-o[1],z=p[2]-o[2];
  return [p[0],o[1]+y*cos(r)+z*sin(r),o[2]+z*cos(r)-y*sin(r)]
 }
 const arm=pitch(pitch(grip,joint,bend),shoulder,up);
 const [x,y,z]=pitch(arm,[0,0,0],lean);
 const px=site.x+x*cos(yaw)+z*sin(yaw),pz=site.z-x*sin(yaw)+z*cos(yaw);
 const py=height(site.x,site.z)+site.y+y;
 const dx=px-leader.x,dz=pz-leader.z;
 return {slot:leader.slot,u:hx,v:hy,yaw,up,bend,lean,px,py,pz,heading:Math.atan2(dx,dz),
  pitch:Math.atan2(y-dy,Math.hypot(dx,dz)),weight}






































}
// A short, tapered fingertip on the extended paw, or the aiming tip of the manta and drone.
function pointingTip(id,H,ink){
 const length=H*(id===8||id===9?.17:.12),r=.025*H;
 const ring=(i,s,z)=>[cos(i*TAU/12)*r*s,sin(i*TAU/12)*r*s,-length*z];
 for(let i=0;i<12;i++){
  const a=ring(i,1,-.08),b=ring(i+1,1,-.08),c=ring(i+1,.53,.76),d=ring(i,.53,.76);
  const n=[cos((i+.5)*TAU/12),sin((i+.5)*TAU/12),-.12];
  quad(a,b,c,d,i%6===2?'#fff9dc':ink,n);
  quad(d,c,[0,0,-length],[0,0,-length],'#fff6cd',n)
 }
}
// The throw, projectile and elemental gauntlet share one world-space grip.
function chaseRig(id,a,age,bearing,time){
 const rig=giantPose(id,{site:a},age*.335/.54,bearing);
 const stride=sin(a.phase),w=a.weight,free=ease01((age-1.02)/.62);
 const [sx,sy,ex,ey,hx,hy]=giantRig[id],side=Math.sign(hx-.5);
 const drive=ease01((age-.22)/.32)*(1-ease01((age-.66)/.77));
 const draw=ease01(age/.26)*(1-ease01((age-.26)/.24));
 rig.up+=side?(.25*stride*w*free+(id===10?1:-1)*(.51*drive-.35*draw)):0;
 rig.bend+=side?-.22*drive:0;
 rig.yaw+=side*(.085*stride*free+.18*draw-.23*drive)*w;
 const p=giantJoint(id,a.size,hx,hy);
 for(const [joint,theta] of [[rig.joint,rig.bend],[rig.shoulder,rig.up]]){
   const y=p[1]-joint[1],z=p[2]-joint[2];
   p[1]=joint[1]+y*cos(theta)+z*sin(theta);
   p[2]=joint[2]+z*cos(theta)-y*sin(theta)
 }
 const h=rig.yaw;
 rig.socket=[a.x+p[0]*cos(h)+p[2]*sin(h),height(a.x,a.z)+a.y+p[1],a.z-p[0]*sin(h)+p[2]*cos(h)];
 return rig
}
function strideAssets(model,id,H,ink){
 const dark=['#43283c','#812347','#114a68','#432769','#532331','#854322','#205396','#306449','#16326f','#631c76','#996323','#332764'][id];
 const trim=['#ffe491','#fff4fb','#baffec','#ffe7ff','#ffdd75','#fff9bf','#e1ffff','#ffffce','#b1ecff','#ffcdf5','#fffada','#eae7ff'][id];
 const key='pursuit'+id+'-';
 const make=(name,build)=>model(key+name,build);
 const pod=(x,y,z,w,h,d,c,n=8)=>orb(H*x,H*y,H*z,H*w,H*h,H*d,c,n,5);
 const shard=(x,y,z,w,h,d,c)=>block(H*x,H*y,H*z,H*w,H*h,H*d,c,.11);
 const gauntlet=make('grip',()=>{
   pod(0,0,0,.046,.042,.041,dark,12);
   pod(0,0,-.015,.043,.036,.039,ink,12);
   for(let i=0;i<10;i++){
     const a=i*TAU/10;
     pod(.041*cos(a),.041*sin(a),-.012,.008,.008,.01,i%2?trim:dark)
   }
   pod(0,0,-.05,.023,.023,.012,trim)
 });
 const finger=make('talon',()=>{
   pod(0,0,0,.009,.01,.011,dark);
   pod(0,.009,-.009,.008,.014,.009,ink);
   shard(0,.026,-.013,.007,.01,.006,trim)
 });
 const mote=make('debris',()=>{
   for(let j=0;j<12;j++){
     const a=2.4*j,r=.042+.035*sin(7*j),x=r*cos(a),z=r*sin(a);
     if(id===2||id===6||id===8)shard(x,.015,z,.007,.027,.007,j%2?trim:ink);
     else pod(x,.018+.012*cos(j),z,.011,.009,.01,j%3?dark:ink,6)
   }
 });
 const mantle=make('crest',()=>{
   // Each guardian has a different layered, rigid ornament or articulated appendage.
   if(id===0||id===3||id===8){
     for(let i=0;i<7;i++){
       const r=.118-i*.009;
       pod(.025*i,-.01*i,.018*i,.025,r,.022,i%2?dark:ink);
       shard(.025*i,r-.01*i,.018*i,.017,.035,.012,trim)
     }
   }else if(id===2||id===7){
     for(let i=0;i<9;i++){
       const y=-i*.031,x=.065*sin(i*.44);
       pod(x,y,0,.038-i*.002,.041,.032,dark);
       pod(x,y,-.028,.019,.019,.009,i%2?ink:trim)
     }
   }else if(id===9||id===5){
     for(let i=0;i<16;i++){
       const a=i*TAU/16;
       pod(.093*cos(a),.093*sin(a),0,.023,.023,.023,i%4?dark:trim);
       pod(.093*cos(a),.093*sin(a),-.019,.013,.013,.009,ink)
     }
     pod(0,0,0,.066,.066,.042,dark);
     pod(0,0,-.034,.046,.046,.033,ink)
   }else{
     for(let i=0;i<5;i++){
       const x=.036*i,y=.011*sin(i*2),r=[.056,.097,.125,.089,.044][i];
       pod(x,y,0,.043,.043,.054,dark);
       shard(x,y+r*.75,0,.03,r,.032,i%2?ink:trim);
       pod(x,y,-.048,.015,.015,.01,ink)
     }
   }
 });
 return {gauntlet,finger,mote,mantle}
}
function strideDraw(model,id,a,rig,age,t,low,sculpted){
 const H=a.size,ink=sentinels[id][1],{gauntlet,finger,mote,mantle}=strideAssets(model,id,H,ink);
 const h=rig.yaw,x=a.x,z=a.z,y=height(x,z)+a.y,f=sin(a.phase),beat=t?a.phase:0;
 const pos=(u,v,d)=>[x+H*(u*cos(h)+d*sin(h)),y+v*H,z+H*(d*cos(h)-u*sin(h))];
 if(!sculpted)for(const side of [-1,1]){
   const wing=id===0||id===3||id===8,tail=id===2||id===7;
   const flex=wing?.49*sin(t*[3.2,0,0,4.2,0,0,0,0,2.6][id]):tail?.34*sin(beat+side):.068*f;
   const offset=id===9||id===5?.364:tail?.23:.206;
   place(mantle,...pos(side*offset,tail?-.13:wing?.085:.109,.013),h,side*.13*f,side*(flex+(side<0?Math.PI:0))+(id===9||id===5?t*side:0),tail&&side<0?Math.PI:0)
 }
 if(!sculpted&&age<1.44&&id!==8&&id!==9){
   place(gauntlet,...rig.socket,h,rig.up+rig.bend);
   if(!low)for(let j=0;j<5;j++){
     const roll=j*TAU/5,reach=H*.037,u=reach*cos(roll),v=reach*sin(roll);
     place(finger,rig.socket[0]+u*cos(h)-H*.026*sin(h),rig.socket[1]+v,rig.socket[2]-u*sin(h)-H*.026*cos(h),h,-.84+.94*ease01((age-.46)/.13),roll-Math.PI*.5)
   }
 }
 if(!t||low||!a.weight)return;
 for(let j=0;j<3;j++){
   const d=lim(a.travel/H*5-j,0,1),r=(t*.77+j/3)%1;
   if(!d)continue;
   const p=pos(.095*sin(j*9+beat),-.35+.29*r,.06+.24*r);
   place(mote,...p,h+t*.28,r*2,beat*.14)
 }
 if(id===2||id===8){
   const spray=model('tide'+id,()=>{for(let j=0;j<22;j++){const q=j*2.4;orb(39*cos(q),8*sin(q*6),36*sin(q),2,7,2,j%2?ink:'#e5ffff',6,4)}});
   for(let j=0;j<3;j++){const r=(t*1.4+j/3)%1;place(spray,x+55*r*sin(h),height(x,z)+46*r*(1-r),z+55*r*cos(h),r+h)}
 }
 if(!a.fly&&a.lift<5){
   for(let j=0;j<3;j++){
     const q=Math.floor(a.phase/Math.PI)-j;
     if(q<0)break;
     const run=loopStage.run,{route}=run,d=q*Math.PI*H/[4,6,3,4,4.3,7,5.7,4.9,3,6,4.7,3.5][id];
     const i=route.findIndex(a=>a.travel>=d);
     if(i<1||route[i].leap)continue;
     const b=route[i-1],c=route[i],u=(d-b.travel)/Math.max(.001,c.travel-b.travel);
     const dx=(q%2?1:-1)*H*.103,px=b.x+(c.x-b.x)*u+dx*cos(c.face),pz=b.z+(c.z-b.z)*u-dx*sin(c.face),py=height(px,pz)-6;
     const mark=model('stepMark'+id,()=>{orb(0,.25,0,H*.059,1.2,H*.092,'#392741',10,4);for(let n=-1;n<=1;n++)orb(n*H*.035,.43,-H*.091,5,1.2,7,ink,7,3)});
     place(mark,px,py,pz,c.face);
     if(!j){const r=(a.phase/Math.PI)%1;place(mote,px,py+H*.108*4*r*(1-r),pz,c.face+r,r*.4);
       const debris=model('break'+id,()=>{for(let n=0;n<12;n++){const l=n*2.4;block(27*cos(l),3*sin(l*4),29*sin(l),1.7,4+(n%3)*2,1.9,n%3?'#6b4938':ink,.48)}});
       place(debris,px,py+24*4*r*(1-r),pz,c.face+r*.24,r*2);
       const crack=model('fissure'+id,()=>{for(let n=0;n<9;n++){
         const l=TAU*n/9;let a=[0,.48,0];for(let j=1;j<=4;j++){
           const b=[j*13*cos(l)+sin(n*j)*4,.65,j*13*sin(l)+cos(n*j)*4],v=[-sin(l),0,cos(l)];
           quad(a,b,b.map((x,i)=>x+v[i]),a.map((x,i)=>x+v[i]),id===4?ink:'#291b2d');a=b
         }
       }});
       place(crack,px,py+.12,pz,c.face)
     }
   }
 }
}
function guardianScaleFX(model,id,a,rig,t,age,lod){
 if(!t||lod<1)return;
 const H=a.size,h=rig.yaw,base=height(a.x,a.z)+a.y;
 const at=(x,y,z)=>[a.x+H*(cos(h)*x+sin(h)*z),base+y*H,a.z+H*(cos(h)*z-sin(h)*x)];
 const f=age<2.4?ease01(age/2.4):0;
 if(f>0&&id!==9&&id!==11){
   const birds=model('flight-fan',()=>{
     for(let j=0;j<11;j++){
       const x=sin(j*8)*32,y=sin(j*3)*12,z=cos(j*4)*17;
       for(const side of [-1,1])quad([x,y,z-1.6],[x+side*2.9,y+1,z],[x+side*6,y+1.3,z+1],[x,y,z+1.7],'#26243b')
     }
   });
   for(const s of [-1,1])place(birds,...at(s*(.24+.65*f),.2+.37*f,-.08-f*.25),h,.16*sin(t*9+s),.27*s*sin(t*8))
 }
 const phase=a.phase||0;
 if(a.weight>.1&&!a.fly&&a.lift<6){
   const r=(phase/Math.PI)%1,py=height(a.x,a.z)-5;
   const dust=model('ground-roll'+id,()=>{
     for(let j=0;j<21;j++){
       const b=TAU*j/21;
       orb(24*cos(b),3*sin(j*3),24*sin(b),7,4,6,id===6?'#bfdaf2':id===4?'#8a594e':'#957863',6,3)
     }
   });
   const band=Math.min(5,Math.floor(6*r)),radius=23+band*11;
   const wave=model('pressure'+id+'/'+band,()=>{
     for(let j=0;j<32;j++){
       const e=(n,r)=>[cos(n*TAU/32)*r,0,sin(n*TAU/32)*r];
       quad(e(j,radius),e(j,radius+2),e(j+1,radius+2),e(j+1,radius),sentinels[id][1])
     }
   });
   if(lod>1){
     const debris=model('rubble'+id,()=>{
       for(let j=0;j<13;j++)block(46*sin(j*2.4),9*cos(j),31*cos(j*2.4),2.1,2.6,1.9,j%4?'#53403a':sentinels[id][1],.46)
     });
     place(debris,a.x,py+97*r*(1-r),a.z,h+r*1.9,r*.52)
   }
   const side=Math.floor(phase/Math.PI)%2?1:-1;
   const px=a.x+cos(h)*H*.096*side,pz=a.z-sin(h)*H*.096*side;
   place(wave,px,py+6*sin(Math.PI*r)-8*r,pz,h);
   place(dust,px,py+12*sin(Math.PI*r)-9*r,pz,h+r*.8)
 }
}
function drawSentinel(k,model,t){
 const run=pursuitFrame(),stage=run?{site:run}:loopStage;
 if(!stage||W.bowl||!stage.site)return;
 const {x,z,size:H,face}=stage.site,id=W.id,ink=sentinels[id][1],shot=W.volley;
 const age=shot&&shot.result!=='Miss'?W.time-shot.time:99,casting=shot&&shot.result==null&&age>=0;
 const y=stage.site.y+height(x,z);
 // Cull the whole aura only when it is off camera. A throw can still cross the view.
 if(!casting&&(!shot||W.time-shot.impact>1.12)&&frustum&&outside(x,y,z,H*1.05))return;
 const sculpted=typeof GuardianWorkshop!=='undefined'&&!!frustum;
 const art=sculpted||giants.get(id),bearing=shot?.bearing??face;
 const rig=run?chaseRig(id,run,age,bearing,W.time):giantPose(id,stage,age,bearing);
 const gesture=run?null:challenge(stage,id,t);
 if(gesture)Object.assign(rig,gesture);
 let shape;
 if(sculpted){
   const range=dist(fxCamera,stage.site);
   const lod=range>1010||adaptiveLow||!detail?0:gpSmall||range>775?1:photo&&range<630?4:detail===2&&range<610?3:2;
   const leader=loopLeader().leader||k;
   const reaction=shot?.result?(shot.result==='Hit'?1:-1)*ease01((W.time-shot.impact)/.19)*ease01((shot.impact+1.54-W.time)/.76):0;
   const aim=lim(wrap(angle(leader,stage.site)-rig.yaw),-.56,.56);
   shape=GuardianWorkshop.draw(gl,program,fxCamera,frustum,id,lod,stage.site,rig,t,age,aim,gesture?.weight||0,t?reaction:0,height,!t);
   guardianScaleFX(model,id,stage.site,rig,t,age,lod);
   gl.uniform3fv(u.elementTint,giantColors[id]);
   gl.uniform2f(u.titan,t,1);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
   place(model('aura'+id,()=>titanAura(id,H)),x,y,z,rig.yaw);
   gl.depthMask(true);gl.disable(gl.BLEND);gl.uniform2f(u.titan,0,0)
 }else if(art){
   gl.activeTexture(gl.TEXTURE0);
   if(!titanMap||!gl.isTexture(titanMap)){titanMap=gl.createTexture();titanSource=null}
   gl.bindTexture(gl.TEXTURE_2D,titanMap);
   if(titanSource!==art){
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,art);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);titanSource=art
   }
   gl.uniform3fv(u.elementTint,[1,3,5].map(i=>parseInt(ink.slice(i,i+2),16)/255));
   gl.uniform2f(u.titan,t,id===10&&age>=(run?.54:.335)&&age<1.05?4:1);
   gl.uniform2f(u.sweep,rig.swing||0,rig.flick||0);
   gl.uniform4f(u.upperJoint,...rig.shoulder,rig.up);
   gl.uniform4f(u.lowerJoint,...rig.joint,rig.bend);
   const n=!photo&&(adaptiveLow||!detail||dist(k,stage.site)>920)?56:112;
   if(run)gl.uniform4f(u.stride,t?run.phase:0,run.weight,run.fly?1:0,H);
   place(model('titan'+id+'-'+n,()=>titanBody(id,art,H,n)),x,y,z,rig.yaw,rig.lean||0,rig.bank||0);
   if(run)gl.uniform4f(u.stride,0,0,0,0);
   if(gesture&&gesture.weight>.04){
    gl.uniform2f(u.titan,t,2);
    place(model('point-tip-'+id,()=>pointingTip(id,H,ink)),gesture.px,gesture.py,gesture.pz,gesture.heading,gesture.pitch)
   }
   gl.bindTexture(gl.TEXTURE_2D,texture);
   gl.uniform2f(u.titan,t,1);
   gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
   place(model('aura'+id,()=>titanAura(id,H)),x,y,z,rig.yaw,rig.lean||0,rig.bank||0);
   gl.depthMask(true);gl.disable(gl.BLEND);
   gl.uniform2f(u.titan,0,0)
 }else{
   if(!giantLoads.has(id>>2))loadGiant(id);
   const kind='guardian-'+id;
   place(model(kind,()=>GPScenery.geometry(kind,{block,orb,quad})),x,y,z,rig.yaw,rig.lean||0)
 }
 if(run&&art&&run.weight>.04)strideDraw(model,id,run,rig,age,t,adaptiveLow||!detail,sculpted);
 if(!shot||age<0||shot.result==='Miss')return;
 const mark=loopMark(shot.q,shot.lane);
 const tx=mark.x-sin(mark.h)*sin(mark.pitch)*1.6,ty=mark.y+cos(mark.pitch)*1.6,tz=mark.z-cos(mark.h)*sin(mark.pitch)*1.6;
 if(!casting){
   const dt=W.time-shot.impact;
   if(dt>=0&&dt<1.12&&shot.result!=='Miss')impactCrown(model,id,shot.result==='Blocked'?'#88faff':ink,mark,dt,!!t);
   return
 }
 // Both sides of the release evaluate the very same skeleton and timestamp.
 const release=shot.run!=null?.54:.335;
 if(!sculpted&&art&&id===10&&age<release)return;
 const u0=lim((age-release)/(shot.flight-release),0,1);
 let origin=rig;
 if(age>release){
   if(shot.run!=null&&loopStage.run){
     const start=pursuitSite(shot.run+shot.speed*release,id,shot.time+release);
     start.face=bearing;origin=chaseRig(id,start,release,bearing,shot.time+release);
     if(sculpted)origin.socket=GuardianWorkshop.animate(shape,id,start,origin.yaw,t?shot.time+release:0,release,0,0,0,height,!t)
   }else origin=giantPose(id,stage,release,bearing)
 }
 const [ox,oy,oz]=origin.socket;
 const flight=f=>[ox+(tx-ox)*f,oy+(ty-oy)*f+(id===10?49:224)*f*(1-f),oz+(tz-oz)*f];
 const [X,Y,Z]=flight(u0);
 const phase=Math.min(4,Math.floor(u0*4.35));
 const projectile=model('loop-cast-'+id+'-'+phase,()=>{
   const first=mesh.length;
   buildCast(id,ink);
   const factor=[1,1,.86,.55,.25][phase]*H*(id===10?.038:.026);
   for(let j=first;j<mesh.length;j+=9)for(let n=0;n<3;n++)mesh[j+n]*=factor
 });
 if(art)gl.uniform2f(u.titan,t,2);
 place(projectile,X,Y,Z,origin.yaw,id===10?-.12:origin.bend*.28*(1-u0),id===10?-.72-.38*u0:6.8*u0);
 if(art)gl.uniform2f(u.titan,0,0);
 if(u0<1&&t){
   const pearl=model('loop-tail-'+id,()=>orb(0,0,0,2.48,2.48,2.48,ink,8,4));
   for(let i=1;i<=9&&i*.014<u0;i++)place(pearl,...flight(u0-i*.014))
 }
}
function buildCast(id,ink){
   if(id===10){
     // White-hot forks surrounding the thick amber lightning spine.
     for(const sign of [-1,1])for(let j=0;j<2;j++){
       let p=[0,.4+j*.75,sign*.24];
       for(let k=1;k<=6;k++){
         const q=[sign*(.27*k+.18*sin(14*k+j)),p[1]-.38,sign*(.25+.09*cos(k))];
         const rim=a=>[a[0]+.11,a[1],a[2]];
         quad(p,q,rim(q),rim(p),j?'#fff4a3':'#fffcee');p=q
       }
     }
   }
   if(id===4||id===11){
     orb(0,0,0,1.61,1.61,1.61,id===4?'#ffbc3f':'#dbaaff',14,8);
     for(let i=0;i<30;i++){
       const a=i*2.4,y=1-2*i/29,r=Math.sqrt(1-y*y);
       orb(r*cos(a)*1.43,y*1.43,r*sin(a)*1.43,.54,.59,.54,
         i%5===0?ink:id===4?'#662319':'#432463',6,4)
     }
     return
   }
   if(id===10){
     const v=[[1.3,4],[.6,4],[-1,.1],[.15,.1],[-1,-3.6],[1.55,.75],[.45,.75]];
     for(let i=1;i<v.length;i++){
       const [a,b]=v[i-1],[c,d]=v[i];
       quad([a,b,-.18],[c,d,-.18],[c,d,.18],[a,b,.18],'#ff9020')
     }
     for(const z of [-.18,.18])for(const [a,b,c,d] of [[0,1,2,6],[2,3,5,6],[3,4,5,5]])
       quad(...[a,b,c,d].map(i=>[...v[i],z]),ink,[0,0,Math.sign(z)])
   }else{
     if(id===3||id===6){
       const ring=i=>[.92*cos(i*TAU/6),.35,.92*sin(i*TAU/6)];
       for(let j=0;j<6;j++){
         const a=ring(j),b=ring(j+1),tip=[0,id===6?-3.9:-2.45,0];
         quad(a,b,tip,tip,j%2?ink:'#f3feff');
         quad(b,a,[0,2,0],[0,2,0],j%2?'#ffffff':ink)
       }
       return
     }
     if(id===9||id===8||id===5){
       for(let j=0;j<20;j++){
         const a=TAU*j/20,R=id===8?j*.12:1.65;
         orb(R*cos(a),R*sin(a),0,.35,.35,.29,j%2?ink:'#fffddd',6,3)
       }
       if(id===5)orb(0,0,0,1.4,1.4,.5,'#ff8b22',14,5);
       if(id===9)block(0,0,0,.56,.56,.56,ink);
       return
     }
     const arms=[12,5,0,4,6,10,6,8,3,4,0,7][id];
     orb(0,0,0,1.24,1.24,1.24,ink,12,7);
     for(let i=0;i<arms;i++){
       const a=TAU*i/arms;
       orb(1.38*cos(a),1.38*sin(a),0,id===1?.79:.47,id===1?.79:.47,.42,i%2?ink:'#fff4cd',7,4)
     }
     orb(0,0,-1,.58,.58,.58,'#fffadc',8,5)
   }

}

// Fragments fly outward along the loop tangent and away from its local surface.
// Leave an open centre so riders can see the bend and the next warning.
function impactCrown(model,id,ink,p,dt,moving){
 const h=p.h,b=p.pitch,life=dt/1.12;
 const point=(r,a,y)=>{
   const x=r*cos(a),z=r*sin(a)*cos(b)-y*sin(b);
   return [p.x+x*cos(h)+z*sin(h),p.y+y*cos(b)+r*sin(a)*sin(b),p.z-x*sin(h)+z*cos(h)]
 };
 const n=moving?22:10;
 const shard=model('burst-'+id+ink,()=>{
   const len=id===10?5:id===3||id===6?3:1.65;
   for(let j=0;j<5;j++){
     const a=j*TAU/5,c=(j+1)*TAU/5;
     const A=[.63*cos(a),0,.63*sin(a)],B=[.63*cos(c),0,.63*sin(c)];
     for(const y of [len,-len*.45])quad(A,B,[0,y,0],[0,y,0],j%2?ink:'#fff9d1')
   }
 });
 const pulse=model('pulse-'+id+ink,()=>{
   orb(0,0,0,1.22,.47,1.22,ink,7,4);
   for(let j=-1;j<=1;j++){
     const y=j*.32,w=j===0?.23:.11,z=j*.53;
     quad([-5,y,z],[0,y+w,z+.5],[5,y,z],[0,y-w,z+.35],j===0?'#fffee7':ink)
   }
 });
 for(let j=0;j<n;j++){
   const a=j*TAU/n,r=3+life*(29+16*sin(37*j)**2),v=life*(1-life);
   if(life<.75)place(pulse,...point(3+life*53,a,.77),h,b,a+Math.PI/2);
   if(moving&&life<.76+.235*cos(j*7)**2)
     place(shard,...point(r,a,1+v*(33+58*sin(13*j)**2)),h+a,b+life*6,a+life*4)
 }
}
function stadiumHardware(model){
 const quiet=stadiumVisual.quiet,t=quiet?0:W.time,low=adaptiveLow||!detail;
 const open=quiet?1:lim((t+8)/5,0,1),ease=open*open*(3-2*open);
 // Split roof rolls away over the grandstands as the countdown begins.
 if(ease<1)for(const d of [-1,1])place(model('roof-leaf',()=>{
   block(0,0,0,105,.69,211.5,'#1c2649');
   for(let j=-6;j<=6;j++){
     block(0,-1,33*j,105,.36,.6,'#4e658d');
     block(0,-1.42,33*j,102,.06,.28,'#81e9ff');
   }
 }),d*(105+211.5*ease),57,0);
 if(low)return;
 place(model('launch-machinery',()=>{
   for(const p of arenaDeck.pads){
     const c=GPStadium.ink[p.tower];
     for(const d of [-1,1]){
       const P=(v,y)=>[p.x+v*p.dx-d*7.5*p.dz,y,p.z+v*p.dz+d*7.5*p.dx];
       for(let j=-3;j<=3;j++){
         block(...P(j,28.49),p.dx?.48:.32,.42,p.dx?.32:.48,'#293555',.72);
         block(...P(j,28.95),p.dx?.39:.19,.045,p.dx?.19:.39,j%2?c:'#ffe397');
       }
     }
   }
   for(const a of arenaDeck.towers)for(const y of [13.05,27.05]){
    for(const dz of [-18,18])for(let n=-3;n<=3;n++){
     block(a.x+n*13.5,y-.21,a.z+dz,4,.08,.49,'#263a58',.86);
     block(a.x+n*13.5,y-.37,a.z+dz,3.6,.08,.28,'#ecfbff');
    }
    for(const dz of [y<20?72:-54])block(a.x,y+.5,a.z+dz,54,.29,.29,a.color,.48);
   }
 }));
}
function championshipProps(model){
 stadiumHardware(model);
 // Reuse the signage atlas for enamel pillar badges, deck medallions and suite banners.
 const rich=teamRevision&&stadiumArtUploaded;
 place(model('league-architecture-'+!!rich,()=>{
   for(const a of arenaDeck.towers){
     const c=a.color,trim=['#ffc85c','#e9dfff','#92faff','#ffe390'][a.id];
     const seal=P=>{
       if(!rich)return;
       for(const [u,v] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]])
        mesh.push(...P(u*2-1,1-v*2),0,1,0,.5+a.id%2*.25+(10+236*u)/2048,.5+Math.floor(a.id/2)*.125+(10+236*v)/2048,-3.375);
     };
     // Four enamel sectors frame the central paw and align to the tower lanes.
     const bearing=Math.atan2(a.z,a.x);
     for(let j=0;j<24;j++){
       const P=(d,r)=>[r*cos(bearing+d*TAU/96),.065,r*sin(bearing+d*TAU/96)];
       const l=j-12;
       quad(P(l,12.6),P(l,15.1),P(l+.94,15.1),P(l+.94,12.6),j%4?'#172d48':c);
       quad(P(l,14.8),P(l,15.23),P(l+.94,15.23),P(l+.94,14.8),j%4?c:trim);
     }
     for(const y of [0,14]){
       for(const dx of [-45,45])for(const dz of [-27,27]){
         const x=a.x+dx,z=a.z+dz;
         for(const sign of [-1,1]){
           const r=y?1.61:1.95;
           for(const e of [-1,1]){
             block(x+e*.97,y+6.9,z+sign*r,.055,4.58,.04,c);
             block(x+sign*r,y+6.9,z+e*.97,.04,4.58,.055,c);
           }
           seal((u,v)=>[x+sign*u*.87,y+4.3+v*.87,z+sign*(r+.04)]);
           seal((u,v)=>[x+sign*(r+.04),y+4.3+v*.87,z-sign*u*.87]);
         }
       }
       for(const dz of [-18,18])for(let n=-3;n<=3;n++){
         block(a.x+n*13.5,y+12.71,a.z+dz,3.83,.045,.32,n%2?c:'#dbfaff');
       }
     }
     for(const y of [14,28]){
       for(const sign of [-1,1]){
         const x=a.x+sign*18;
         block(x,y+.042,a.z,5.3,.015,5.3,'#102039');
         block(x,y+.065,a.z,5,.01,5,trim);
         if(rich)seal((u,v)=>[x+4.85*sign*u,y+.09,a.z+4.85*sign*v]);
         else block(x,y+.09,a.z,4.85,.01,4.85,c);
       }
     }
     const wall=(u,r,h)=>[[u,h,-r],[r,h,u],[-u,h,r],[-r,h,-u]][a.id].map((n,i)=>i===1?n:n*1.5);
     function pane(x,y,w,h,r,col){quad(wall(x-w,r,y-h),wall(x+w,r,y-h),wall(x+w,r,y+h),wall(x-w,r,y+h),col);}
     for(const side of [-1,1]){
       const x=side*61;
       pane(x,37,36,6,182,'#081936');
       for(let j=-4;j<=4;j++){
         const d=x+j*7.8;
         pane(d,37,3.66,4.45,181.85,j%3?'#26517a':'#906456');
         pane(d,38,3.62,2.75,181.72,j%3?'#123356':'#614442');
         pane(d,40.8,3.24,.19,181.55,'#ffdf99');
       }
       for(const y of [31.3,42.7])pane(x,y,36,.28,181.4,c);
       seal((u,v)=>wall(side*107-8*u,181,37+8*v));
       // Recessed tunnel murals stay behind the boundary.
       pane(side*49,4,10,4,149,'#090f22');
       for(let i=0;i<4;i++){
         const w=9-i*1.2,h=7-i*.85;
         pane(side*49,h,w,.11,148.7,c);
         for(const d of [-1,1])pane(side*49+d*w,h/2,.11,h/2,148.7,i?c:trim);
       }
     }
   }
 }));

 // Recessed enamel channels sit below the moving light strips.
 place(model('championship-inlays',()=>{
  for(const a of arenaDeck.towers){
   const lane=(d,o,y)=>[Math.sign(a.x)*d+o*Math.sign(a.z),y,Math.sign(a.z)*d-o*Math.sign(a.x)];
   for(let j=0;j<8;j++){
    const u=12+j*3.15,v=u+3.04;
    const panel=(l,r,y,c)=>quad(lane(u,l,y),lane(u,r,y),lane(v,r,y),lane(v,l,y),c);
    panel(-1.44,1.44,.032,'#18283e');panel(-1.22,1.22,.042,'#295570');
    panel(-1.18,-.94,.05,'#a5d1d5');panel(.94,1.18,.05,a.color);
    quad(lane(u,-.95,.057),lane(u+.4,-.95,.057),lane(u+1.7,.94,.057),lane(u+1.32,.94,.057),'#578098');
   }
  }
 }));

 const quiet=stadiumVisual.quiet,t=quiet?0:stadiumVisual.crowdTime,low=adaptiveLow||!detail;
 for(let i=0;i<4;i++){
  const a=arenaDeck.towers[i],c=a.color,x=Math.sign(a.x)*201,z=Math.sign(a.z)*201;
  if(!outside(x,34,z,15))place(model('sky-cat-'+i,()=>{
   // Seamed inflatable cat balloons with ear liners, masks and neck ribbons.
   orb(0,0,0,7,6.6,5.8,c,16,10);
   orb(0,-1.4,4.5,4.4,3,1.6,'#ffdfa5');
   for(const s of [-1,1]){
    block(s*4.2,5,0,2.7,3.5,2.1,c,.08);
    block(s*4.2,5.5,1.25,1.55,2,1,'#ffb594',.08);
    orb(s*2.2,.95,5,1.75,1.9,.84,'#19214a');
    orb(s*2.2,1.2,5.8,.65,.95,.24,'#fcffff');
    orb(s*.85,-1.9,6,.92,.41,.16,'#823d52');
    block(s*1.2,-7.1,0,1,1.4,.25,'#ffca59',.4);
   }
   orb(0,-1.15,6,.75,.52,.44,'#482348');
   block(0,-11,0,.06,4,.06,'#e3ebff');
  }),x,34+1.2*sin(t+i),z,Math.atan2(-x,-z)+.13*sin(t*.7+i),0,.06*sin(t+i));
  const side=i*Math.PI/2;
  if(i<2&&(!low||!outside(0,39,i?123:-123,16))){
    // Hero blimps wave from opposite end zones. Preserve the driver portrait artwork.
    const z=i?123:-123,y=39+1.35*sin(t+i),c=GPStadium.ink[i];
    place(model('captain-'+i,()=>{
      orb(0,0,0,5.1,5.6,4,c,12,8);
      block(0,-1.3,0,4.65,.6,3.8,'#ffc95f');
      for(const d of [-1,1]){
        orb(d*2.7,-5.5,0,2.25,1.5,2.3,'#21345a');
        block(d*3.65,11,-.4,1.8,2.6,1.4,c,.05);
      }
      orb(0,6.5,0,6,5.2,4.1,c,14,9);
      orb(0,5.3,3,4.5,2.5,1.65,'#ffe0ac');
      for(const d of [-1,1]){
        orb(d*2.25,7.25,3.46,2.02,1.79,.78,'#191842');
        orb(d*2.25,7.27,4.17,.87,1.1,.31,'#fcfeff');
        orb(d*2.2,7.2,4.45,.51,.74,.15,i?'#40288d':'#29507c');
        orb(d*2.07,7.54,4.6,.2,.23,.07,'#ffffff');
      }
      orb(0,5.9,4.66,.72,.48,.32,'#582441');
      orb(0,4.7,4.63,1.06,.41,.15,'#981c4f');
      orb(0,4.55,4.75,.64,.2,.08,'#ff9b99');
    }),0,y,z,i?Math.PI:0);
    for(const d of [-1,1])place(model('captain-paw-'+i,()=>{
       orb(0,2.4,0,1.45,3.1,1.45,c);orb(0,5.5,0,1.95,1.8,1.7,'#fff6dd');
       for(let n=-1;n<=1;n++)orb(n*1.25,6.9-.37*n*n,0,.78,.86,.8,'#fff6dd');
    }),d*4.2,y,z,0,0,-d*(d===1?.97+.44*sin(t*3+i):2));
  }
  if(!low){
   const wave=quiet?0:sin(t*2.8+i);
   place(model('fan-sticks-'+i,()=>{
     for(let j=-19;j<=19;j++){
       const y=10+3.65*(Math.abs(j)%4);
       block(j*6.5,y,-151-(y-10)*1.76,.09,.87,.1,j%3?c:'#fff6be');
     }
   }),0,wave*.45,0,side);
  }
  for(let n=-3;n<=3;n++){
   if(low&&n%2)continue;
   const along=n*32,px=along*cos(side)-163*sin(side),pz=-163*cos(side)-along*sin(side);
   if(outside(px,18,pz,8))continue;
   const wave=Math.pow(Math.max(0,cos(Math.atan2(pz,px)-t*.82)),14);
   place(model('fan-banner-'+i+'-'+(n%2===0),()=>{
    block(0,0,0,.075,2.6,.075,'#e5faff');
    if(n%2===0){
     block(2,1.4,0,2,1.15,.08,c);block(2,.95,0,2,.15,.1,'#ffffff');
    }else{
     block(0,1.2,0,2.55,1.28,.12,'#14214c');block(0,1.2,0,2.38,1.1,.14,c);
     orb(0,.9,.18,.62,.48,.08,'#fff2d1',6,3);
     for(let v=-1;v<=1;v++)orb(v*.63,1.62-.17*Math.abs(v),.2,.22,.27,.07,'#fff2d1',5,3);
    }
   }),px,17+(quiet?0:wave*1.2),pz,side+.26*sin(t*3+n),0,.17*sin(t*4+n));
  }
 }
 if(low)return;
 for(let j=0;j<2;j++){
  const a=t*.23+j*Math.PI,x=116*cos(a),z=116*sin(a);
  place(model('sky-camera',()=>{
   orb(0,0,0,1.35,.72,.9,'#e2eef8');block(0,-.6,.4,.7,.45,.55,'#16284e');orb(0,-.6,1,.42,.42,.15,'#44ffff');
   for(const s of [-1,1]){block(s*1.6,0,0,1.3,.12,.15,'#222d48');orb(s*2.65,.24,0,1.24,.065,1.24,'#93bed1',10,3);orb(s*2.65,0,0,.35,.26,.35,'#ff785c');}
  }),x,36+2*cos(t*.7),z,Math.atan2(-x,-z),-.1,.1);
 }
}
let arenaScars=[],scarPath,lastScar=0,treads=[],lastTread=null;
function championshipAction(k,model){
 const t=W.time;
 if(path!==scarPath||t<lastScar||stadiumVisual.quiet){arenaScars=[];lastScar=0;scarPath=path;treads=[];lastTread=null;}
 lastScar=t; if(stadiumVisual.quiet)return;
 if(detail&&!adaptiveLow){
   const y=k.battleY||0;
   if(!k.air&&!k.hop&&(k.charge||k.stun)&&!arenaDeck.surface(k.x,k.z,y+.15).ramp){
     if(!lastTread||dist(k,lastTread)>.85){
       lastTread={x:k.x,z:k.z,h:k.h,y,t};treads.push(lastTread);
       if(treads.length>18)treads.shift();
     }
   }else lastTread=null;
   for(const p of treads)if(t-p.t<2.3&&dist(p,k)<35)place(model('skid-pair',()=>{
     for(const x of [-.83,.83])quad([x-.12,0,-.66],[x+.12,0,-.66],[x+.12,0,.66],[x-.12,0,.66],'#22303f');
   }),p.x,p.y+.072,p.z,p.h);
 }
 for(const [start,kind,id,m,x,y,z] of W.pops||[]){
   if(kind!==1||id===2||t-start>.32||arenaScars.some(p=>p.time===start&&Math.hypot(x-p.x,z-p.z)<2))continue;
   const floor=arenaDeck.surface(x,z,y+.18);
   if(!floor.ramp&&y-floor.y<3)arenaScars.push({x,z,y:floor.y+.085,time:start})
 }






 arenaScars=arenaScars.filter(p=>t-p.time<3).slice(-8);
 for(const p of arenaScars)if(dist(k,p)<60){
  const size=1-Math.floor(Math.max(0,t-p.time)*2)/6;
  place(model('burn-'+size,()=>orb(0,0,0,1.65*size,.014,1.2*size,'#322e40',10,3)),p.x,p.y,p.z);
 }
}
function stadiumCrowd(model){
 if(!W.site){championshipProps(model);championshipAction(W.k[me],model)}
 if(!stadiumArtUploaded)return;

 if(!W.site)place(model('stadium-section-signs',()=>{for(let side=0;side<4;side++){const U=.5+side%2*.25,V=.75+Math.floor(side/2)*.125,P=(x,y)=>side===0?[x,y,-224.55]:side===1?[224.55,y,x]:side===2?[-x,y,224.55]:[-224.55,y,-x];for(const [x,y,u,v] of [[-11,3,0,1],[-11,9,0,0],[11,9,1,0],[-11,3,0,1],[11,9,1,0],[11,3,1,1]])mesh.push(...P(-x,y),0,0,1,U+u*.25,V+v*.125,-3.375);}}));
 if(!W.site)place(model('stadium-hub-signs',()=>{for(const t of arenaDeck.towers){const U=.5+t.id%2*.25,V=.5+Math.floor(t.id/2)*.125,z=t.z-arenaDeck.half-.38;for(const y of [24])for(const [x,v,u,w] of [[-6,-2,0,1],[-6,2,0,0],[6,2,1,0],[-6,-2,0,1],[6,2,1,0],[6,-2,1,1]])mesh.push(t.x+1.42*x,y+1.42*v,z,0,0,-1,U+u*.25,V+w*.125,-3.375);}}));
 // A bounded dynamic overlay shares the exact launch/landing geometry with Canvas.

 const levels=stadiumVisual.levels;
 const recent=gpLatest(W.fx,e=>e[2]==='hit'||e[2]==='land'),home=recent&&W.k[recent[4]];
 gl.uniform4f(u.stadiumPulse,Math.max(levels.bass,W.time-leaderTime<2?1:arenaPulse(W.time,W.fx)*.8),home?.x??0,home?.z??0,stadiumVisual.quiet?0:1);
 // The scoreboard changes independently of the static crowd and signage.
 // Reuse the hall sampler only for this draw, then restore the atlas.
 const changed=updateStadiumBoard();
 gl.activeTexture(gl.TEXTURE2);
 if(!boardTex){
   boardTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,boardTex);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,stadiumBoard());
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.generateMipmap(gl.TEXTURE_2D)
 }else{
   gl.bindTexture(gl.TEXTURE_2D,boardTex);
   if(changed){
     gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,stadiumBoard());
     gl.generateMipmap(gl.TEXTURE_2D)
   }
 }
 place(model('stadium-boards',()=>{for(let side=0;side<4;side++){
   const P=(u,y)=>W.site?standPoint(side,-u,y,215.55):side===0?[-u,y,-(124.2*GPStadium.scale)]:side===1?[(124.2*GPStadium.scale),y,-u]:side===2?[u,y,(124.2*GPStadium.scale)]:[-(124.2*GPStadium.scale),y,u];
   for(const [x,y,U,V] of [[-16,33,.5,.5],[-16,45,.5,.25],[16,45,1,.25],[-16,33,.5,.5],[16,45,1,.25],[16,33,1,.5]])mesh.push(...P(x,y),0,0,1,(U-.5)*2,(V-.25)*4,-3.375);
 }}));
 gl.bindTexture(gl.TEXTURE_2D,hallTex);gl.activeTexture(gl.TEXTURE0);
 const stride=adaptiveLow||detail===0?3:detail===1?2:1;
 place(model('stadium-crowd-'+stride,()=>{
   (W.site?arenaDeck.standFans:GPStadium.fans).forEach((f,i)=>{if((i+(W.site?f.row:0))%stride)return;
     for(const [x,y] of [[-1.6,0],[-1.6,3.4],[1.6,3.4],[-1.6,0],[1.6,3.4],[1.6,0]]){
       const U=.5+(f.kind+(x/3.2+.5)*.98+.01)/8,V=(1-y/3.4)*.123+.001;
       mesh.push(f.x,f.y,f.z,x,y,0,U,V,-3.25);
     }
   });
 }));
 if(W.site)place(model('fan-portraits',()=>{
   for(let side=0;side<4;side++)for(let d=0;d<8;d++){
     for(const [x,y] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
       mesh.push(...standPoint(side,(d-3.5)*44+(x-.5)*11,25-y*11,205),0,0,1,(d%4+.01+x*.98)/8,(1216+((d>>2)+.01+y*.98)*256)/2048,-3.375)
     }
   }
 }),0,stadiumVisual.quiet?0:.58*sin(W.time*3),0);
}
function leagueProjections(model){
 if(!teamRevision||!stadiumArtUploaded||adaptiveLow||!detail)return;
 const t=stadiumVisual.quiet?0:stadiumVisual.crowdTime;
 gl.enable(gl.BLEND);gl.depthMask(false);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE);
 gl.blendColor(0,0,0,.64+.09*sin(t*3));
 for(const a of arenaDeck.towers){
   const x=a.x*1.41,z=a.z*1.41;
   place(model('league-projection-'+a.id,()=>{
     // Leave a narrow air gap between each illuminated scan band.
     for(let j=0;j<40;j++)for(const [u,v] of [[0,0],[0,.9],[1,.9],[0,0],[1,.9],[1,0]]){
       const f=(j+v)/40;
       mesh.push(23*(u-.5),23*(.5-f),0,0,0,1,.5+a.id%2*.25+(10+236*u)/2048,.5+Math.floor(a.id/2)*.125+(10+236*f)/2048,-3.375);
     }
   }),x,52+1.3*sin(t+a.id),z,Math.atan2(-x,-z)+.16*sin(t*.75+a.id));
 }
 gl.depthMask(true);gl.disable(gl.BLEND);
}
// Suspended laser canopy and perimeter equalizers. All cues use match time
// so muted play keeps its choreography and reconnecting audio only adds energy.
function skydeckFestival(add,visual,low){
 if(visual.quiet)return;
 const t=visual.crowdTime,L=visual.levels,live=L.active;
 const bass=live?L.bass:.32+.18*cos(t*TAU*2),mid=live?L.mid:.34+.2*sin(t*3);
 const high=live?L.treble:.28+.16*cos(t*5);
 const finale=dance.finale;
 const cyan=[.09,.88,1],pink=[1,.12,.57],violet=[.48,.22,1],amber=[1,.63,.13];
 const mix=(a,b,f)=>a.map((v,i)=>v+(b[i]-v)*f);
 const phase=t*.72,twist=sin(t*.31),spread=.5-.5*cos(t*.39);
 const point=(a,r,y)=>({x:r*cos(a),z:r*sin(a),y});
 const indices=[0,1,2,0,2,3];
 function ribbon(a,b,x,y,z,c,kind){
  const q=[a,a,b,b].map((p,i)=>{
   const d=i===0||i===3?-1:1;
   return {x:p.x+d*x,y:p.y+d*y,z:p.z+d*z};
  });
  for(const i of indices)add(q[i],c,i===0||i===3?-1:1,i<2?0:1,kind);
 }
 for(const [i,p] of GPStadium.rigs.entries()){
  const side=p.side,s=side*TAU/4,dx=cos(s),dz=sin(s);
  const hue=mix(side%2?pink:cyan,violet,.42+.38*sin(t*.61+i*1.65));
  const color=mix(hue,amber,finale*(i%2?1:.16));
  const n=low?1:5;
  for(let j=0;j<n;j++){
   const u=low?0:j-2;
   const angle=s+Math.PI/2+twist*1.16+u*(.085+.23*spread)+.24*sin(phase+i);
   const dest=point(angle,24+16*spread+6*bass,52+9*sin(phase+i*2+u*.72)+u*1.6);
   const intensity=.49+bass*.48+high*.22;
   ribbon(p,dest,0,.22+high*.18,0,color.map(v=>v*intensity),-13);
   if(!low)ribbon(p,dest,0,1.68+mid,0,color.map(v=>v*.53),-14);
  }
  if(low||i%3!==1)continue;
  // Moving spectrum on each grandstand fascia.
  for(let j=-15;j<=15;j++){
   const band=Math.abs(j)/15,energy=band<.34?bass:band<.7?mid:high;
   const height=1+(.55+.45*cos(j*.71-phase*3))*(2.5+energy*6);
   const x=p.x+dx*j*8,z=p.z+dz*j*8;
   const tint=mix(color,side%2?cyan:pink,.5+.5*sin(j*.28-phase));
   ribbon({x,y:43,z},{x,y:43+height,z},dx*2.85,0,dz*2.85,tint,-14);
   ribbon({x,y:42.9,z},{x,y:43.45,z},dx*3.1,0,dz*3.1,tint,-13);
  }
 }
 if(low)return;
 // Two counter-rotating waves braid around the open center of the roof.
 for(const dir of [-1,1]){
  const node=a=>point(a,35+5*cos(4*a+dir*phase)+3*bass,54+6*sin(3*a+dir*phase));
  let a=node(0);
  for(let j=1;j<=72;j++){
   const theta=j*TAU/72,b=node(theta);
   const c=mix(dir>0?cyan:pink,dir>0?violet:amber,.5+.5*cos(theta*4-dir*phase*2));
   ribbon(a,b,0,.52+mid*.48,0,c,-13);
   ribbon(a,b,cos(theta)*.74,0,sin(theta)*.74,c,-13);
   a=b;
  }
 }
}
const discoHeight=52,discoRadius=13.5;
function mirrorGlobe(low,radius=discoRadius){
 const n=low?(radius===discoRadius?28:16):56,m=n/2;
 // Pair vertical mirror tiles on the main globe. Keep its circumference and
 // both tile borders while submitting a single quad for each pair.
 const rows=radius===discoRadius?2:1;
 const sphere=(a,b)=>[cos(a)*cos(b),sin(b),sin(a)*cos(b)];
 for(let j=0;j<m;j+=rows)for(let i=0;i<n;i++){
  const a=i*TAU/n,b=j*TAU/n-TAU/4;
  const normal=sphere(a+Math.PI/n,b+rows*Math.PI/n);
  for(const q of [0,1,2,0,2,3]){
   const u=q===1||q===2?1:0,v=q>1?1:0;
   mesh.push(...sphere(a+u*TAU/n,b+v*rows*TAU/n).map(x=>x*radius),...normal,u,v*rows,-16);
  }
 }
}

 // Stepped chrome spindle, suspension cable and four tension stays.
function rigPipe(a,b,r,c){
  const d=b.map((x,i)=>x-a[i]),len=Math.hypot(...d),h=Math.hypot(d[0],d[2]);
  const u=h?[d[2]/h,0,-d[0]/h]:[1,0,0],v=[d[1]*u[2]/len,(d[2]*u[0]-d[0]*u[2])/len,-d[1]*u[0]/len];
  for(let j=0;j<12;j++){
   const at=(p,i)=>p.map((x,k)=>x+r*(cos(i*TAU/12)*u[k]+sin(i*TAU/12)*v[k]));
   const points=[at(a,j),at(a,j+1),at(b,j+1),at(b,j)];
   for(const i of [0,1,2,0,2,3])mesh.push(...points[i],...c,0,0,-17);
  }
 }
function discoRig(){
 const steel=[.28,.36,.55],ice=[.56,.94,1];
 for(const [lo,hi,r,c] of [[12.9,14,3.9,steel],[14,14.55,4,ice],[14.55,16,2.6,steel],[16,25,.36,ice],[24,26,1.6,steel]])
  rigPipe([0,lo,0],[0,hi,0],r,c);
 for(const p of GPStadium.rigs)if(p.x&&p.z)rigPipe([0,25,0],[p.x,p.y-discoHeight,p.z],.16,steel);
}
// Bevelled enamel, polished rims and prismatic facets. One mesh per motif.
function carnivalMesh(kind,small){
 const size=small?1.85:3.35;
 function tri(a,b,c,mat){
   const d=b.map((v,i)=>v-a[i]),e=c.map((v,i)=>v-a[i]);
   const n=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]],len=Math.hypot(...n);
   if(len<1e-6)return;
   for(const p of [a,b,c])mesh.push(p[0]*size,p[1]*size,p[2]*size,n[0]/len,n[1]/len,n[2]/len,mat,0,-18);
 }
 function band(a,b,c,d,m){tri(a,b,c,m);tri(a,c,d,m)}
 function jewel(points,x=0,y=0,z=0,h=.32,mat=1){
   for(let i=0;i<points.length;i++){
     const a=points[i],b=points[(i+1)%points.length];
     const p=(v,r,k)=>[x+v[0]*r,y+v[1]*r,z+k*h];
     band(p(a,1,-.37),p(b,1,-.37),p(b,1,.37),p(a,1,.37),0);
     for(const sign of [-1,1]){
       band(p(a,1,sign*.37),p(b,1,sign*.37),p(b,.84,sign*.72),p(a,.84,sign*.72),2);
       tri(p(a,.84,sign*.72),p(b,.84,sign*.72),[x,y,z+sign*h],mat);
     }
   }
 }
 const oval=(rx,ry,n=10,inner=1)=>Array.from({length:n},(_,i)=>{
   const a=TAU*i/n,r=i%2?inner:1;return [r*rx*sin(a),r*ry*cos(a)]
 });
 const gem=(x,y,r,z=0)=>jewel(oval(r,r,8),x,y,z,r*.65,3);
 switch(kind){
 case 0:jewel(oval(1,1,10,.49));gem(0,0,.24,.28);break;
 case 1:
   jewel([[-.64,-.14],[-.32,.26],[0,.42],[.32,.26],[.64,-.14],[.55,-.39],[0,-.31],[-.55,-.39]],0,-.31);
   for(const side of [-1,1])for(let i=0;i<2;i++)jewel(oval(.195,.27,8),side*(.24+i*.41),.56-i*.32,0,.19,3);
   break;
 case 2:
   jewel([[.45,1],[-.64,-.1],[-.08,-.1]],-.02,.02);
   jewel([[-.45,-1],[.64,.1],[.08,.1]],.02,-.02);
   jewel(oval(.34,.32,4),0,0,.03);break;
 case 3:jewel([[0,.42],[.4,.78],[.77,.69],[.94,.31],[.82,-.06],[0,-.91],[-.82,-.06],[-.94,.31],[-.77,.69],[-.4,.78]],0,0,0,.45);break;
 case 4:
   jewel([[-.94,.58],[-.38,.12],[0,.87],[.38,.12],[.94,.58],[.7,-.52],[-.7,-.52]]);
   jewel(oval(.94,.17,8),0,-.59,0,.18,3);gem(0,-.13,.19,.3);break;
 case 5:jewel([[0,1],[.58,.34],[.51,-.4],[0,-1],[-.51,-.4],[-.58,.34]],0,0,0,.65);break;
 case 6:
   jewel(oval(.62,.62,14),0,0,0,.62);
   for(let i=0;i<24;i++){
     const p=(j,r)=>[r*cos(j*TAU/24),.28*r*cos(j*TAU/24),r*sin(j*TAU/24)];
     band(p(i,.75),p(i,1.06),p(i+1,1.06),p(i+1,.75),3);
   }
   gem(.75,.67,.14);break;
 case 7:
   for(const side of [-1,1])for(let j=0;j<3;j++)
     jewel([[0,.08],[side*(.8-.14*j),.39],[side*(.62-.14*j),.02],[0,-.14]],side*.23,.24-.22*j,-.1,.12,3);
   jewel(oval(.38,.65,6),0,0,.11);break;
 case 8:
   for(const side of [-1,1]){
     const x=side*.46,y=side*.12;
     jewel(oval(.32,.235,12),x-.2,y-.55,0,.22,3);
     jewel([[-.075,-.55],[.075,-.55],[.075,.63],[-.075,.63]],x,y,0,.11);
   }
   jewel([[-.535,.35],[.535,.59],[.535,.86],[-.535,.62]],0,0,0,.14,3);break;
 }
}
const paradeRadius=discoRadius*.5,paradeY=57;
function paradeRig(){
 const steel=[.24,.33,.52],ice=[.53,.91,1];
 for(const p of paradeLayout(0))if(!p.small){
   const bottom=p.y>15?15:2;
   rigPipe([p.x,bottom,p.z],[p.x,p.y,p.z],.23,steel);
   rigPipe([p.x,p.y-3.7,p.z],[p.x,p.y-3.28,p.z],.46,ice);
 }
 for(const hub of arenaDeck.towers){
   const {x,z}=hub,top=[x,74,z];
   for(const [a,b,r,c] of [[6.36,7,2,steel],[7,7.36,2.12,ice],[7.36,8.3,1.45,steel],[8.3,17,.21,ice],[16.5,17.6,.85,steel]])
     rigPipe([x,paradeY+a,z],[x,paradeY+b,z],r,c);
   rigPipe([0,77,0],top,.19,steel);
   for(const p of GPStadium.rigs)if(Math.sign(p.x)===Math.sign(x)&&Math.sign(p.z)===Math.sign(z))
     rigPipe(top,[p.x,p.y,p.z],.15,steel);
 }
}
// Each half-stand has three wall ornaments, three aisle finials and four drifters.
function paradeLayout(t){
 const pieces=[];
 for(let lane=0;lane<8;lane++){
   const side=lane>>1,sign=lane%2?1:-1;
   for(let j=0;j<10;j++){
     const i=lane*10+j,phase=i*2.39996,small=j>=6;
     let along,r,y;
     if(j<3){along=48+j*61.5;r=211.5;y=12.4}
     else if(j<6){along=Math.abs(GPStadium.aisles[sign<0?5-j:j])*GPStadium.scale;r=249;y=22.8}
     else {
       const outer=j>=8,a=t*(.095+.008*(i%5))+phase;
       along=55+(j%2)*92+31*sin(a);
       r=(outer?253:162)+(outer?11:19)*cos(a);
       y=(outer?33:43)+3*sin(a*1.7+phase);
     }
     const x=along*sign,pt=side===0?[x,-r]:side===1?[r,x]:side===2?[-x,r]:[-r,-x];
     pieces.push({x:pt[0],z:pt[1],y,small,kind:(lane*3+j)%8,side,phase});
   }
 }
 return pieces
}
let paradeLast=-1;const paradeHits=[];
function discoBeams(add,visual,low,model){
 const t=visual.quiet?0:W.time,spin=t*.32;
 const vec=(x,y,z)=>({x,y,z}),dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
 const shift=(a,b,r)=>vec(a.x+r*b.x,a.y+r*b.y,a.z+r*b.z);
 const unit=a=>shift(vec(0,0,0),a,1/Math.max(.00001,Math.sqrt(dot(a,a))));
 const cross=(a,b)=>vec(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);
 const eye=vec(fxCamera.x,fxCamera.y,fxCamera.z),center=vec(0,discoHeight,0);
 const quad=[0,1,2,0,2,3];
 function beam(a,b,w,c){
  touch(a,b,c,w);
  laserImage(add,a,b,c,w);
  const side=unit(cross(shift(b,a,-1),shift(eye,a,-1)));
  for(const r of low?[1]:[3.6,1,.28]){
   const tint=r>1?c.map(x=>x*.34):r===1?c:c.map(x=>.57+.43*x);
   for(const j of quad){
    const sign=j===0||j===3?-1:1;
    add(shift(j<2?a:b,side,sign*w*r),tint,sign,0,-15);
   }
  }
 }
 function spark(p,r,c,floor){
  const toward=unit(shift(eye,p,-1)),u=floor?vec(1,0,0):unit(cross(toward,vec(0,1,0))),v=floor?vec(0,0,1):cross(u,toward);
  for(const j of quad){
   const x=j===0||j===3?-1:1,y=j<2?-1:1;
   add(shift(shift(p,u,r*x),v,r*y),c,x,y,-13);
  }
 }
 // Aim a pair of projectors at each satellite. The reflecting facet
 // bisects the directions to its lamp and the moving target.
 const clock=visual.quiet?0:visual.crowdTime,items=paradeLayout(clock);
 if(clock<paradeLast||visual.quiet){
   paradeHits.length=0;
 }
 paradeLast=clock;
 function touch(a,b,color,width){
   if(visual.quiet)return;
   const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,length=dx*dx+dy*dy+dz*dz;
   if(length<.001)return;
   const margin=2.69+width,x0=Math.min(a.x,b.x)-margin,x1=Math.max(a.x,b.x)+margin,
     z0=Math.min(a.z,b.z)-margin,z1=Math.max(a.z,b.z)+margin;
   for(let i=0;i<items.length;i++){
     const p=items[i];
     if(p.x<x0||p.x>x1||p.z<z0||p.z>z1)continue;
     const x=p.x-a.x,y=p.y-a.y,z=p.z-a.z,along=lim((x*dx+y*dy+z*dz)/length,0,1);
     const u=x-dx*along,v=y-dy*along,w=z-dz*along,r=(p.small?1.52:2.69)+width;
     if(u*u+v*v+w*w<=r*r)paradeHits[i]={at:clock,color};
   }
 }
 for(let lane=0;lane<8;lane++){
   const side=lane>>1,hub=arenaDeck.towers[(side+lane%2)%4];
   const ball=vec(hub.x,paradeY,hub.z),source=GPStadium.rigs[side*3+(lane%2)*2];
   const color=[0,1,2].map(k=>.07+.93*(.5+.5*cos(clock*.93+lane*2.4-k*TAU/3))**1.65);
   const seq=[0,6,3,8,1,4,7,2,9,5],phase=clock*.75+lane*1.37;
   const index=Math.floor(phase),s=lim((phase-index-.25)/.75,0,1),f=s*s*(3-2*s);
   const a=items[lane*10+seq[index%10]],b=items[lane*10+seq[(index+1)%10]];
   const target=shift(a,shift(b,a,-1),f);
   let hit=ball;
   for(let pass=0;pass<4;pass++){
     const n=unit(shift(unit(shift(source,hit,-1)),unit(shift(target,hit,-1)),1));
     hit=shift(ball,n,paradeRadius+.03);
   }
   beam(source,hit,.72,color);spark(hit,2.42,color,false);
   beam(hit,target,.46,color);spark(target,1.74,color,false);
 }
 for(const ray of visual.beams){
   const c=[1,3,5].map(i=>parseInt(ray.color.slice(i,i+2),16)/255);
   touch(ray.from,ray.to,c,ray.width);
 }
 for(let i=0;i<4;i++){
  const source=GPStadium.rigs[1+i*3],base=(i-1)*TAU/4;
  const color=[0,1,2].map(k=>(.09+.91*Math.pow(.5+.5*cos(dance.t*.91+i*TAU/4-k*TAU/3),1.45))*(1+.18*dance.bass+.11*dance.finale));
  // Steer each projector over a small arc on its own quadrant.
  const yaw=base+.30*sin(spin*2+i*1.57),pitch=-.29+.085*cos(spin*3+i);
  const normal=(a,b)=>vec(cos(a)*cos(b),sin(b),sin(a)*cos(b));
  const hit=shift(center,normal(yaw,pitch),discoRadius+.035);
  const incident=unit(shift(hit,source,-1));
  beam(source,hit,1.56,color);
  spark(hit,4.4,color,false);
  for(const j of low?[0]:[-1,0,1]){
   const n=normal(yaw+j*.11,pitch+j*.04);
   const reflected=shift(incident,n,-2*dot(incident,n));
   const end=shift(hit,reflected,Math.min(172,-hit.y/reflected.y+.05));
   const contact=arenaDeck.raycast(hit,end),dest=contact||end;
   const tint=j?color.map((x,k)=>.69*x+.23*color[(k+3+j)%3]):color;
   beam(hit,dest,j?.37:.87,tint);
   floorContact(contact,tint,'mirror'+i+'/'+j,low);
   if(contact)spark({...dest,y:dest.y+.12},j?2.4:4.6,tint,true);
  }
 }
 for(let i=0;i<items.length;i++){
   const p=items[i],last=paradeHits[i];
   if(frustum&&outside(p.x,p.y,p.z,8))continue;
   const fade=last?lim(1-(clock-last.at)/5.2,0,1):0;
   const power=Math.min(1,fade*fade*(3-2*fade)+dance.bass*.12*fade),c=last?last.color:[0,0,0];
   const tilt=clock*.71+p.phase,h=-p.side*TAU/4+(p.small?.47*sin(tilt*.63):0);
   gl.uniform4f(u.neon,c[0],c[1],c[2],power);
   place(model('parade-'+p.kind+'-'+p.small,()=>carnivalMesh(p.kind,p.small)),p.x,p.y,p.z,h,p.small?.18*cos(tilt):0,p.small?.29*sin(tilt):0);
   if(power>.01){
     const halo=shift(p,unit(shift(eye,p,-1)),p.small?1.3:2.2);
     spark(halo,p.small?4.1:7.3,c.map(x=>x*power*.92),false);
   }
 }
 gl.uniform4f(u.neon,0,0,0,0);
}
// World-space comic effects. One reusable depth-tested triangle stream.
const comicColors={2:0x65faff,3:0x36aaff,4:0xff468e,5:0xffca36,6:0xb273ff,8:0xff642e,9:0xff9224};
for(const id of techArms)comicColors[id]=parseInt(GPItemArt.colors[id].slice(1),16);
const panelColors=[0x17cfff,0xffed52,0xed69ff,0x57ffbe,0xff884a,0x95ffff,0x69adff,0xf3bd5c,0x77ffec];
const comboInk={3:[0x72ffff,0xff8561,0xb183ff],8:[0xffb524,0xff6534,0x65ffda],6:[0xce92ff,0xff5136,0x55dcff],5:[0x64ff76,0xffdc62,0x75faff],4:[0xed54e3,0x71ff92,0x57cdff],9:[0xffef51,0xa375f7,0xff5415]};
function comicInk(id,m){return comboInk[id]?.[m-1]||comicColors[id]||0xffdf64}
const flashPos=new Float32Array(16),flashHue=new Float32Array(16);
function comicLighting(k,quiet){
 flashPos.fill(0);flashHue.fill(0);let count=0;
 function add(x,y,z,r,p,c){
   if(count>=4||p<=0||Math.hypot(x-k.x,z-k.z)>90)return;
   const j=4*count++;
   flashPos[j]=x;flashPos[j+1]=y;flashPos[j+2]=z;flashPos[j+3]=1/(r*r);
   flashHue[j]=(c>>16)*p/255;flashHue[j+1]=((c>>8)&255)*p/255;flashHue[j+2]=(c&255)*p/255
 }
 if(!quiet){
   const pops=W.pops||[];
   for(let i=pops.length-1;i>=0&&count<4;i--){
     const [t,type,id,m,x,y,z]=pops[i],u=(W.time-t)/(type===1?.48:.19);
     if(u>=0&&u<1)add(x,y,z,type===1&&id!==2?27:8,(1-u)**2*(type===1?1.15:.76),type===2?0x7affff:comicInk(id,m))
   }
   for(const s of W.shots)if(count<4&&s.i!==4)add(s.x,s.y,s.z,8,.44,comicInk(s.i,s.effect));
   if(count<4&&stadiumVisual.beams)for(const b of stadiumVisual.beams){
     const q=b.contact||b.to;if(q&&dist(q,k)<9)add(q.x,q.y+1,q.z,10,.47,parseInt(b.color.slice(1),16))
   }
 }
 gl.uniform4fv(u['popLight[0]'],flashPos);gl.uniform4fv(u['popTint[0]'],flashHue)
}
function comicShake(k){
 let peak=0;
 for(const [start,type,id,m,x,y,z] of W.pops||[]){
   const dt=W.time-start;
   if(type===1&&id!==2&&dt>=0&&dt<.33)peak=Math.max(peak,.012*(1-dt/.33)*(1-Math.hypot(x-k.x,z-k.z,y-k.battleY)/26))
 }
 return peak
}
const comicStream=new Float32Array(9*3*15000),trailPool=new Map();
let comicBuffer=null,comicWorld=null,comicClock=-20;
function comicPass(k,quiet){
 const t=W.time,low=adaptiveLow||detail===0,budget=low?3400:detail===1?7400:15000;
 if(comicWorld!==path||t<comicClock){trailPool.clear();comicWorld=path}
 comicClock=t;
 let cursor=0;
 const white=0xfffdeb,yellow=0xffe64c,red=0xff4b28,shadow=0x342040,cyan=0x6ffaff;
 function v(x,y,z,color){
   comicStream[cursor++]=x;comicStream[cursor++]=y;comicStream[cursor++]=z;
   comicStream[cursor++]=(color>>16)/255;comicStream[cursor++]=((color>>8)&255)/255;comicStream[cursor++]=(color&255)/255;
   comicStream[cursor++]=0;comicStream[cursor++]=0;comicStream[cursor++]=-19
 }
 function tri(a,b,c,col){
   if(cursor>=budget*27)return;
   v(a[0],a[1],a[2],col);v(b[0],b[1],b[2],col);v(c[0],c[1],c[2],col)
 }
 // Chunky faceted puffs with a cel-shaded underside and a bright cap.
 function puff(x,y,z,r,c,top=white,stretch=1){
   if(r<.025||cursor>=budget*27)return;
   const n=low?5:7,base=[x,y-r*stretch,z],tip=[x,y+r*stretch,z];
   const dark=((c&0xfefefe)>>1)+0x14091b;
   let l=[x+r,y-r*.12*stretch,z],h=[x+r*.71,y+r*.64*stretch,z];
   for(let j=1;j<=n;j++){
     const a=TAU*j/n,u=r*cos(a),w=r*sin(a);
     const b=[x+u,l[1],z+w],d=[x+u*.71,h[1],z+w*.71];
     tri(l,b,base,dark);tri(l,h,d,c);tri(l,d,b,c);tri(h,tip,d,top);
     l=b;h=d
   }
 }
 function stroke(x,y,z,X,Y,Z,r,c){
   const dx=X-x,dy=Y-y,dz=Z-z;
   let u=-dy*fxCamera.cs,w=dy*fxCamera.sn,b=dx*fxCamera.cs-dz*fxCamera.sn;
   const q=r/Math.max(.001,Math.hypot(u,w,b));u*=q;b*=q;w*=q;
   const A=[x-u,y-b,z-w],B=[x+u,y+b,z+w],C=[X+u,Y+b,Z+w],D=[X-u,Y-b,Z-w];
   tri(A,B,C,c);tri(A,C,D,c)
 }
 function hoop(x,y,z,r,width,c,tilt=0,phase=0,span=TAU){
   if(r<.02||cursor>=budget*27)return;
   const n=low?12:22;
   function point(a,R){return [x+R*cos(a),y+R*sin(a)*sin(tilt),z+R*sin(a)*cos(tilt)]}
   let a=point(phase,r),b=point(phase,r+width);
   for(let j=1;j<=n;j++){const f=phase+span*j/n,A=point(f,r),B=point(f,r+width);
     tri(a,b,B,c);tri(a,B,A,c);a=A;b=B}
 }
 function star(x,y,z,r,c,rot=0){
   const p=(a,l)=>[x+l*cos(a)*fxCamera.cs,y+l*sin(a),z-l*cos(a)*fxCamera.sn];
   const o=[x,y,z];
   for(let j=0;j<10;j++)tri(o,p(rot+j*Math.PI/5,r*(j%2?.43:1)),p(rot+(j+1)*Math.PI/5,r*(j%2?1:.43)),c)
 }
 function arc(x,y,z,X,Y,Z,c){
   let A=x,B=y,C=z;
   for(let j=1;j<=6;j++){
     const q=j/6,a=x+(X-x)*q,b=y+(Y-y)*q+(j===6?0:.28*sin(34*t+j*4)),d=z+(Z-z)*q;
     stroke(A,B,C,a,b,d,.086,c);stroke(A,B,C,a,b,d,.032,white);A=a;B=b;C=d
   }
 }
 const close=(x,y,z,range)=>Math.hypot(x-k.x,z-k.z,y-k.battleY)<range&&!outside(x,y,z,10);
 const pops=W.pops||[];
 for(let n=pops.length-1;n>=0;n--){
   const [time,kind,id,m,x,y,z,h]=pops[n],a=t-time;
   if(a<0||a>1.55||!close(x,y,z,low?54:99))continue;
   const c=kind===2?cyan:comicInk(id,m),big=id===6||m===1&&id===9,scale=id===2?.39:big?1.52:1;
   if(quiet){if(a<.32&&kind)hoop(x,y,z,1+a*6,.11,c);continue}
   if(kind===0){
     if(a>.31)continue;
     if(id!==4&&a<.145)star(x,y,z,(1-a/.15)*(id===2?.58:1.15),yellow,h);
     if(id===5)hoop(x,y,z,.28+a*4,.09,c,1.4);
     if(id===2&&!low)puff(x+1.8*a,y+3*a-8*a*a,z-.2,.087,yellow);
     if(id===8&&m===2)for(const side of [-1,1])hoop(x,y+side*a,z,1+a*6,.11,red,.88*side);
     if(id===5||id===8)hoop(x,y,z,.25+a*9,.12,id===5?white:yellow,1.53);
     if(id===5&&m===2)for(let j=-3;j<=3;j++)stroke(x,y,z,x+sin(h+j*.15)*a*22,y+.2,z+cos(h+j*.15)*a*22,.05,yellow);
     continue
   }
   if(kind===2||kind===3){
     if(a<.45){hoop(x,y,z,.4+a*6,.14,c,1.15);star(x,y,z,1.4*(1-a/.45),white,a*7)}
     continue
   }
   const f=Math.min(1,a/.6),r=scale*(1-(1-f)**3);
   if(a<.52){
     hoop(x,y-.44,z,r*5.4,.26*(1-f),c);
     if(a<.2)star(x,y+.4,z,scale*(3-a*11),white,n);
     if(id!==2)for(let j=0;j<(low?3:6);j++){
       const b=j*2.4+n,R=scale*(.45+1.03*sin(f*Math.PI))*(1-f*.64);
       puff(x+cos(b)*r*1.49,y+f*(id===4?5:2.4)+.52*sin(j*4),z+sin(b)*r*1.49,R,j%2?c:red,yellow)
     }
     if(id===6&&m===1)for(let j=0;j<5;j++){const b=j*.31;hoop(x,y+sin(b)*r*5,z,cos(b)*r*5,.13,0xd89cff)}
     if(id===6&&m===2)for(let j=0;j<8;j++)puff(x+cos(j*.785)*r*6,y+3*sin(f*Math.PI),z+sin(j*.785)*r*6,.5*(1-f),0x714360,0xab7864);
     if(id===6&&m===3)for(let j=0;j<7;j++)arc(x,y,z,x+cos(j*.898)*r*7,y-.5,z+sin(j*.898)*r*7,cyan);
     if(id===9&&m===1)for(let j=0;j<10;j++)puff(x+cos(j*.628)*r*5,y,z+sin(j*.628)*r*5,.42,red,yellow,2.2)
   }
   if(a<.88)for(let j=0;j<(low?5:12);j++){
     const b=j*2.4+n,d=scale*(4+j%6)*a,X=x+cos(b)*d,Z=z+sin(b)*d,Y=y+scale*(a*(5+j%7)-12*a*a);
     if(Y<y-.75)continue;
     if(j%4===0)star(X,Y,Z,.48*(1-a),j%8?yellow:c,b+7*a);
     else stroke(X,Y,Z,X-.42*cos(b),Y+.12+a,Z-.42*sin(b),.085*(1-a),j%3?yellow:0x6b7897)
   }
   if(a>.28&&id!==2&&!low){
     const u=(a-.28)/1.27;
     for(let j=0;j<5;j++){
       const b=n+j*2.4+u*.6;
       puff(x+cos(b)*scale*(1+u),y+1.3+u*(2+j*.63),z+sin(b)*scale*(1+u),scale*Math.sin(Math.PI*u)*.84,0x656281,0xaba5c4);
       star(x+cos(b)*2,y+u*(3+j),z+sin(b)*2,.18*(1-u),yellow,b)
     }
   }
 }

 for(const s of W.shots){
   const {x,y,z,i:id,effect:m,h,age}=s,c=comicInk(id,m),phase=t*7+(s.lane||0)*2;
   if(!close(x,y,z,low?60:105))continue;
   if(s.hero>=0&&!quiet)star(x,y+.62,z,.47,[red,0xd99bff,0xc8b6ff,0x94ff5a,cyan,0xff94e1,0xff8426,yellow][s.hero],phase);
   if(id===9&&!quiet&&m!==2&&m!==3)for(let j=0;j<4;j++){const u=j*.8;puff(x-u*sin(h),y+.15*sin(phase+j),z-u*cos(h),.67-j*.074,j<2?0xffd347:0xff5324,white,1.18)}
   if(id>=19&&s.field){
     const u=quiet?.45:lim(age/(age+s.life||1),0,1),r=({19:12,21:15,22:13,23:3.2,24:3,26:8,27:5,28:10})[id];
     hoop(x,y-.72,z,r*(id===21?1-u*.77:.18+.82*u),.14,c);
     if(quiet)continue;
     if(id===21){
       puff(x,y,z,1.68,0x10072f,0x3a1351);
       for(let j=0;j<4;j++)hoop(x,y,z,1.7+j*.62,.24,j%2?white:c,.28+j*.17,-phase+j,4.6)
     }else if(id===22){
       for(let j=0;j<4;j++)arc(x,y+10,z,x+4*cos(j*1.57),y,z+4*sin(j*1.57),c);
       for(const b of W.k)if(s.mask&(1<<b.slot))arc(x,y+7,z,b.x,b.battleY+1,b.z,white)
     }else if(id===26){
       for(let j=0;j<9;j++)hoop(x+.38*sin(phase+j*.4),y-.6+j*.57,z,.49+j*.41,.25,j%2?c:white,.11,phase+j,4.42)
     }else if(id===28){
       for(let j=0;j<5;j++)hoop(x,y+u*6+j*.6,z,1.1+j*.6,.13,c)
     }else if(id===19){
       for(let j=0;j<6;j++)arc(x,y,z,x+u*11*cos(j*1.047),y,z+u*11*sin(j*1.047),c)
     }else if(id===23)for(let j=0;j<7;j++)puff(x+2*cos(j),y,z+2*sin(j),.36,c,white,3.2);
     continue
   }
   if(!quiet&&id===8&&age<.42)for(let j=1;j<=3;j++)hoop(x-sin(h)*j*1.6,y,z-cos(h)*j*1.6,.37+j*.26,.082,0xffcf8b,1.37);
   if(!quiet&&id===4&&age<.48)for(let j=0;j<4;j++){
     const u=age/.48,b=h+j*TAU/4;stroke(x,y,z,x+u*1.5*sin(b),y+.36*(1-u),z+u*1.5*cos(b),.14,cyan)
   }
   if(id===4){
     if(!quiet&&age>.48&&W.k.some(b=>!b.down&&b.slot!==s.owner&&dist(s,b)<10&&Math.abs(b.battleY-s.floor)<3))star(x,y+1,z,.37+.15*sin(t*18),red,t);
     const f=quiet?0:.5+.5*sin(t*10);
     hoop(x,y-.49,z,1.15+f*.48,.105,age<.48?yellow:c);
     if(quiet)continue;
     if(m===1)for(let j=0;j<4;j++)hoop(x,y+j*.4,z,1+j*.75,.13,c,.15,t*5+j,4);
     if(m===2)for(let j=0;j<6;j++)stroke(x,y,z,x+1.3*cos(j*1.047),y+.7+f,z+1.3*sin(j*1.047),.09,0x96ff68);
     if(m===3){hoop(x,y-.85,z,.84,.14,cyan);stroke(x,y,z,x,s.floor+.1,z,.18,cyan)}
     continue
   }
   if(quiet)continue;
   if(id===9&&m===2){hoop(x,y-.6,z,1.3,.16,c,.02,phase,3.4);continue}
   if(id===9&&m===3){
     for(let j=-1;j<=1;j++){
       const f=.5+.5*sin(phase*2+j*4+x);
       puff(x+j*.8*cos(h),y+.85+f,z-j*.8*sin(h),.74,red,yellow,1.7+f);
       star(x+j,y+3+f*2,z,.2,yellow,phase)
     }
     continue
   }
   if(id===2){stroke(x,y,z,x-sin(h)*3.4,y,z-cos(h)*3.4,.084,cyan);continue}
   if(id===5){hoop(x,y,z,1.06,.17,c,1.3,phase,4.4);if(m===1)hoop(x,y,z,1.38,.12,0xc5ff84,-1.1,phase,5)}
   if(id===6){hoop(x,y,z,1.1,.12,c,.32);if(age>.52)hoop(x+sin(h)*s.speed*(1.1-age),s.floor+.13,z+cos(h)*s.speed*(1.1-age),2.3+.6*sin(phase),.17,c)}
   if(id===8&&m===1)for(let j=-1;j<=1;j+=2)stroke(x,y,z,x-sin(h)*5+j*cos(h),y+.3,z-cos(h)*5-j*sin(h),.12,yellow);
   const key=s.cast*8+(s.lane||0);
   let trail=trailPool.get(key);
   if(!trail){if(trailPool.size>=48)trailPool.delete(trailPool.keys().next().value);trail={pts:new Float32Array(36),size:0,time:-1};trailPool.set(key,trail)}
   const pts=trail.pts;
   if(t-trail.time>.18)trail.size=0;
   if(t-trail.time>.019){
     pts.copyWithin(3,0,33);pts[0]=x;pts[1]=y;pts[2]=z;trail.size=Math.min(12,trail.size+1);trail.time=t
   }
   let X=x,Y=y,Z=z;
   for(let j=1;j<Math.min(trail.size,low?5:12);j++){
     const f=1-j/12,r=id===3&&m===3?.85:id===3&&m===1?1.36:id===9?.31:.12;
     const u=pts[3*j]+r*cos(phase+j),v=pts[3*j+1]+r*sin(phase+j),w=pts[3*j+2];
     stroke(X,Y,Z,u,v,w,f*(id===9?.63:.29),j<3?white:c);
     if(id===9)puff(u,v+.18*j,w,f*.59,j<4?yellow:red,0xffef99,1.32);
     else if(j%3===1&&!low)puff(u,v,w,.32*f+.09,j<5?c:0x9695bf,j<5?white:0xcdd3ee);
     X=u;Y=v;Z=w
   }
   if(id===8||id===3)puff(x-1.14*sin(h),y,z-1.14*cos(h),.49,c,white)
 }
 for(const [key,trail] of trailPool)if(t-trail.time>.35)trailPool.delete(key);
 for(const a of W.k){
   const x=a.x,y=a.battleY,z=a.z;
   if(!close(x,y,z,low?31:65)||quiet)continue;
   const age=t-a.gotAt;
   if(age>=0&&age<.56){
     const f=age/.56;
     for(let j=0;j<3;j++){
       const b=j*TAU/3+f*4,r=2.6*(1-f);
       star(x+r*cos(b),y+.55+2*f,z+r*sin(b),.36*(1-f),yellow,b);
       if(f<.8)arc(x+r*cos(b),y+.55+2*f,z+r*sin(b),x,y+1.3,z,cyan)
     }
   }
   const [side,lift,nose,tail]=docks[a.c],sn=sin(a.h),cs=cos(a.h);
   if(a.reflect)for(let j=0;j<3;j++)hoop(x,y+1.1,z,2.78,.11,0x50ffbe,j*.87,t*2+j*2,4.5);
   if(a.decoy)hoop(a.fakeX,a.fakeY-.84,a.fakeZ,2.4,.12,cyan);
   if(a.link&&W.k[a.linkTo]){
     const b=W.k[a.linkTo];arc(x,y+1,z,b.x,b.battleY+1,b.z,0xff5a77)
   }
   if(a.emp)arc(x-side,y+lift,z,x+side,y+lift,z,0x67baff);
   if(a.ice)for(let j=0;j<6;j++)puff(x+1.3*sin(j),y+.7,z+1.5*cos(j),.44,0x87eaff,white,1.7);
   if(a.down||t-a.returnAt<.78){
     const progress=a.down?lim(1-(a.down-t)/2.7,0,1):1-lim((t-a.returnAt)/.78,0,1);
     hoop(x,y+.15+progress*3,z,2.4,.13,cyan);
     for(let j=0;j<5;j++){const b=j*TAU/5+t*2,d=1.4+1.7*(1-progress);stroke(x+d*sin(b),y+progress*3,z+d*cos(b),x+sin(b),y+lift,z+cos(b),.054,yellow)}
   }
   if(t-a.heroAt<1.1){
     const f=(t-a.heroAt)/1.1;
     for(let j=0;j<3+a.d;j++){const b=j*TAU/(3+a.d)+f*3;star(x+5*f*cos(b),y+1+2*sin(f*Math.PI),z+5*f*sin(b),.47*(1-f),[red,0xd99bff,0xc8b6ff,0x94ff5a,cyan,0xff94e1,0xff8426,yellow][a.d],b)}
   }
   if(a.bastion)hoop(x,y+lift+1.5,z,2.48,.07,cyan,.08,t*3,5.8);
   for(const d of [-1,1]){
     const X=x+side*.76*d*cs-tail*.7*sn,Z=z-side*.76*d*sn-tail*.7*cs;
     if(a.ram)stroke(X,y+.65,Z,X-5*sn,y+.8,Z-5*cs,.34,0xff8344);
     if(a.burn||a.hp<32||a.dive>.42){
       hoop(X,y+.45,Z,.42,.095,0xff611d,1.38);
       if(a.burn)puff(X,y+.7+.2*sin(18*t+d),Z,.42,red,yellow,1.75);
       for(let j=0;j<3;j++){const u=(t*2+j/3)%1;star(X-sn*u*3,y+.3+u,Z-cs*u*3,.13*(1-u),yellow,u*5)}
     }
     if(a.hp<=60&&sin(t*15+d)>.08)arc(X,y+lift,Z,x,y+lift+.35,z,cyan);
     if(a.hp<=60&&Math.abs(a.v)>6)stroke(X,y+.17,Z,X-sn*1.55,y+.28+.25*sin(t*36),Z-cs*1.55,.043,yellow)
   }
 }
 if(k.item===6&&!k.down&&!k.emp){
   const foe=W.k[k.lock],p=muzzle(k,6,k.selected,bearingTo(k,6,k.selected,foe));
   const x=foe?foe.x:p.x+38*sin(k.h),z=foe?foe.z:p.z+38*cos(k.h),y=(foe?foe.battleY:k.battleY)+.16;
   hoop(x,y,z,3,.13,0xffad3f);hoop(x,y,z,1.2,.09,white);
   for(let i=0;i<4;i++){const b=i*TAU/4;stroke(x+cos(b)*2,y,z+sin(b)*2,x+cos(b)*4,y,z+sin(b)*4,.11,yellow)}
 }
 for(const [i,b] of boxes.entries()){
   const {x,y,z}=b,id=supply(i),dt=W.cool[i]-t;
   if(dt>.65||!close(x,y,z,low?32:56)||cursor>=budget*27)continue;
   const c=id>=10?panelColors[id-10]:comicColors[id],a=quiet?0:t*2+i;
   if(dt>0&&quiet)continue;
   const f=dt>0?1-dt/.65:1;
   hoop(x,y+.59,z,1.6*f,.104,c,0,a,4.7);
   if(!quiet&&dt<=0){
     const rare=id===14||id===15,beam=id===14?0x48ff93:id===15?0xffc44a:id>=10?0xbf86ff:0x63deff;
     if(rare||!low&&dist(k,b)<28){
       for(const d of [-1,1])stroke(x+d*.32,y+.38,z,x+d*.12,y+(rare?4.8:3.1),z,.037,beam);
       star(x,y+(rare?4.74:3.08),z,.16+.06*sin(a*2),beam,a)
     }
   }
   if(low||quiet)continue;
   hoop(x,y+.85+.11*sin(a),z,1.3*f,.07,white,.16,-a,3.4);
   for(let j=0;j<3;j++){
     const u=a+j*TAU/3,r=dt>0?3.1-f*2:1.67;
     star(x+r*sin(u),y+1.8+.85*sin(u*2),z+r*cos(u),.15,c,u);
     if(dt>0)puff(x+r*sin(u),y+1.5+dt*2,z+r*cos(u),.29,c)
   }
 }
 if(!cursor)return;
 if(!comicBuffer){comicBuffer=gl.createBuffer();buffers.push(comicBuffer);gl.bindBuffer(gl.ARRAY_BUFFER,comicBuffer);gl.bufferData(gl.ARRAY_BUFFER,comicStream.byteLength,gl.DYNAMIC_DRAW)}
 gl.bindBuffer(gl.ARRAY_BUFFER,comicBuffer);gl.bufferSubData(gl.ARRAY_BUFFER,0,comicStream.subarray(0,cursor));
 for(let i=0;i<3;i++)gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12);
 gl.uniform3f(u.origin,0,0,0);gl.uniform4f(u.rot,1,0,1,0);gl.uniform2f(u.localYaw,1,0);gl.uniform1f(u.roll,0);
 gl.uniform4f(u.motion,0,0,0,0);gl.uniform3f(u.wingFlex,0,0,0);gl.uniform2f(u.titan,0,0);
 gl.drawArrays(gl.TRIANGLES,0,cursor/9)
}
// Reflect a visible beam segment through the horizontal glass plane.
function laserImage(add,a,b,c,width){
 const eye=fxCamera;
 if(eye.y<=2.6||adaptiveLow||!detail||Math.hypot(eye.x,eye.z)>126)return;
 const project=p=>{
   const f=(eye.y-2.4)/Math.max(.1,eye.y+p.y-4.8);
   return {x:eye.x+(p.x-eye.x)*f,z:eye.z+(p.z-eye.z)*f}
 };
 const A=project(a),B=project(b),dx=B.x-A.x,dz=B.z-A.z;
 const len=Math.hypot(dx,dz);
 if(len<.3)return;
 let lo=0,hi=1;
 for(const x of [-1,1])for(const z of [-1,1]){
   for(const [offset,speed] of [[x*A.x-53,x*dx],[z*A.z-53,z*dz],[x*A.x+z*A.z-84,x*dx+z*dz]]){
     if(speed>0)hi=Math.min(hi,-offset/speed);
     else if(speed<0)lo=Math.max(lo,-offset/speed);
     else if(offset>0)return;
   }
 }
 if(lo>=hi)return;
 const tint=c.map(v=>v*.38);
 for(const i of [0,1,2,0,2,3]){
   const f=i<2?lo:hi,s=i===0||i===3?-1:1,r=s*Math.min(.72,width)/len;
   add({x:A.x+dx*f+dz*r,y:2.452,z:A.z+dz*f-dx*r},tint,s,0,-15)
 }
}
const dance={last:-100,tracks:[],hits:[],pads:new Map(),stamp:new Map()};
let tileMap,tileRevision=-1;
function floorShow(low){
 const {levels:l,quiet,time}=stadiumVisual,live=l.active&&!quiet;
 const t=quiet?0:live?time:Math.max(0,W.time+8),f=quiet?0:ease01((W.time-BATTLE_SECONDS+60)/5);
 const bass=quiet?0:live?l.bass:.29+.19*cos(t*TAU*2);
 const mid=quiet?0:live?l.mid:.34+.20*sin(t*3);
 const high=quiet?0:live?l.treble:.28+.14*cos(t*5);
 const phrase=t/8+(quiet?0:Math.max(0,W.time-BATTLE_SECONDS+60)/12);
 dance.bass=bass;dance.finale=f;dance.t=t;
 if(W.time<dance.last||quiet||W.time<0){
   dance.tracks.length=dance.hits.length=0;dance.pads.clear();dance.stamp.clear()
 }
 dance.last=W.time;
 const phase=phrase%1;
 gl.uniform4f(u.danceBeat,t%60,bass,mid,high);
 gl.uniform4f(u.danceMix,f,Math.floor(phrase)%6,quiet?.68:ease01(Math.min(phase,1-phase)*9),low?0:1);
 floorClocks.update(W,runningGear,quiet);
 gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,tileMap);
 if(tileRevision!==floorClocks.revision){
   gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,24,24,gl.RGBA,gl.UNSIGNED_BYTE,floorClocks.pixels);
   tileRevision=floorClocks.revision
 }
 gl.activeTexture(gl.TEXTURE0);
}
function floorReflections(k,model,low){
 const eye=fxCamera;
 if(W.time>=0&&(eye.y<2.7||Math.hypot(eye.x,eye.z)>140||outside(0,2,0,66)))return;
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 gl.uniform1f(u.floorMirror,1);
 gl.uniform4f(u.motion,0,0,0,0);
 if(W.time<0&&!dance.warmed){
   for(const a of W.k){
     const custom=a===k;
     model('floorKart/'+a.d+'/'+a.c+(custom?'/'+tour.paint+kitKey(a.c):''),()=>kart(a.d,a.c,true,false,custom))
   }
   dance.warmed=true
 }
 if(!low)place(model('skydeckMirror1',()=>mirrorGlobe(true)),0,discoHeight,0,stadiumVisual.quiet?0:W.time*.32);
 let budget=low?1:4;
 for(const a of [k,...W.k.filter(v=>v!==k)]){
   if(!budget||a.down||a.air||a.battleY>2.41||arenaDeck.danceY(a.x,a.z)<2.39||dist(a,k)>(low?18:46))continue;
   const custom=a===k;
   const m=model('floorKart/'+a.d+'/'+a.c+(custom?'/'+tour.paint+kitKey(a.c):''),()=>kart(a.d,a.c,true,false,custom));
   place(m,a.x,2.4+hoverLift(a)+hopHeight(a),a.z,a.h+wallYaw(a));
   budget--;
 }
 gl.uniform1f(u.floorMirror,0);gl.disable(gl.BLEND)
}
function floorContact(p,c,key,low){
 if(stadiumVisual.quiet||!p||p.y>2.45||p.y<.1||Math.abs(arenaDeck.danceY(p.x,p.z)-p.y)>.06)return;
 const now=W.time;
 if(now-(dance.stamp.get(key)??-10)<(low?.68:.37))return;
 dance.stamp.set(key,now);
 dance.hits.push({x:p.x,z:p.z,c,at:now});
 if(dance.hits.length>(low?4:14))dance.hits.shift()
}
function danceLights(add,low,model){
 const {quiet}=stadiumVisual,{t,bass,finale,tracks,hits,pads}=dance;
 const now=W.time,eye=fxCamera,home=W.k[me],height=arenaDeck.danceY;
 const note=model('dance-notes',()=>carnivalMesh(8,true));
 if(outside(0,4,0,80)||Math.hypot(eye.x,eye.z)>(low?105:174))return;
 const quad=[0,1,2,0,2,3],uv=[[-1,-1],[-1,1],[1,1],[1,-1]];
 const tint=(c,p)=>c.map(v=>v*p);
 function glow(x,z,y,w,h,c,up=false){
   for(const i of quad){
     const [u,v]=uv[i];
     add({x:x+u*w*(up?eye.cs:1),z:z+(up?-eye.sn*u*w:v*h),y:up?y+v*h:y},c,u,v,-13)
   }
 }
 function stripe(a,b,w,c){
   const dx=b.x-a.x,dz=b.z-a.z,r=w/Math.max(.01,Math.hypot(dx,dz));
   for(const i of quad){
     const p=i<2?a:b,s=uv[i][1],x=p.x+s*dz*r,z=p.z-s*dx*r;
     add({x,z,y:height(x,z)+.065},c,s,0,-15)
   }
 }
 if(!quiet){
   for(const a of W.k){
     const y=height(a.x,a.z);
     if(a.down||a.air||a.hop||y<.03||Math.abs(a.battleY-y)>.22||dist(a,home)>(low?30:85))continue;
     const paint=kartPaint(a.c,a.d,a===home);
     const ink=[1,3,5].map(j=>.06+parseInt(paint.slice(j,j+2),16)/255);
     const [axle,rear,front,,width]=runningGear[a.c],sn=sin(a.h),cs=cos(a.h);
     glow(a.x,a.z,y+.06,2.4,2.4,tint(ink,.9+bass));
     for(const side of axle?[-1,1]:[0])for(const depth of [rear,front]){
       const x=a.x+side*axle*cs+depth*sn,z=a.z-side*axle*sn+depth*cs;
       const tx=Math.floor(x/4.5)*4.5+2.25,tz=Math.floor(z/4.5)*4.5+2.25;
       if(height(tx,tz)>2.39)pads.set(tx+','+tz,{x:tx,z:tz,at:now,ink});
       if(depth!==rear)continue;
       const j=a.slot*3+side+1,line=tracks[j]??(tracks[j]=[]),last=line[line.length-1];
       if(!last||now-last.at>(low?.075:.04)){
         line.push({x,z,at:now,slide:!!a.driftSide||Math.abs(a.slide)>.16,ink,width});
         if(line.length>28)line.shift()
       }
     }
   }
   for(const [id,p] of pads){
     const f=1-(now-p.at)/1.35;
     if(f<=0){pads.delete(id);continue}
     if(dist(home,p)<(low?28:62))glow(p.x,p.z,2.455,2.32,2.32,tint(p.ink,1.85*f*f))
   }
   for(const line of tracks)if(line)for(let i=1;i<line.length;i++){
     const a=line[i-1],b=line[i],f=1-(now-b.at)/(b.slide?1.2:.44);
     if(f<=0||b.at-a.at>.18||dist(a,b)>9||dist(a,b)<.02)continue;
     stripe(a,b,b.width*(b.slide?2.1:1.4),tint(b.ink,f*(b.slide?1.32:.48)));
   }
   for(const hit of hits){
     const f=(now-hit.at)/1.1;
     if(f<0||f>1)continue;
     const n=low?12:24,r=.4+f*11,point=j=>({x:hit.x+r*cos(j*TAU/n),z:hit.z+r*sin(j*TAU/n)});
     const c=tint(hit.c,(1-f)*.94);
     for(let j=0;j<n;j++){
       const a=point(j),b=point(j+1);
       if(height(a.x,a.z)>0&&height(b.x,b.z)>0)stripe(a,b,.38+f*.3,c)
     }
   }
 }
 for(let j=0;j<4;j++){
   const a=TAU*j/4+Math.PI/4,x=60*cos(a),z=60*sin(a);
   const c=[0,1,2].map(i=>.56+.44*cos(t*.86+a-i*TAU/3));
   if(!low||Math.hypot(eye.x-x,eye.z-z)<58){
     gl.uniform4f(u.neon,...c,.68+.28*bass);
     place(note,x,7+.44*sin(t*1.8+j),z,Math.atan2(eye.x-x,eye.z-z),0,.14*sin(t+j));
     if(!low)for(let i=0;i<7;i++){
       const f=(t*.45+i/7)%1;
       glow(x+2.9*cos(i*4+t),z+2.9*sin(i*4+t),5+f*4,.31,.47,tint(c,2*sin(f*Math.PI)),true)
     }
   }
   if(!low)for(let i=0;i<9;i++){
     const u=(i-4)*7+1.6*sin(t+i),b=a-Math.PI/4;
     glow(54*cos(b)+u*sin(b),54*sin(b)-u*cos(b),2.7+.14*sin(i+t),7,1.1+.36*cos(i+t),tint(c,.22+.08*finale),true)
   }
 }
 gl.uniform4f(u.neon,0,0,0,0)
}
let laserStream=new Float32Array(54*2048),laserCapacity=0;
function stadiumLasers(model){
 const simple=adaptiveLow||!detail;
 gl.uniform4f(u.motion,0,0,0,0);gl.uniform3f(u.wingFlex,0,0,0);gl.uniform2f(u.titan,0,0);
 place(model('skydeckSuspension',discoRig),0,discoHeight,0);
 place(model('skydeckMirror'+Number(simple),()=>mirrorGlobe(simple)),0,discoHeight,0,stadiumVisual.quiet?0:W.time*.32+.04*dance.bass);

 let used=0;
 const add=(p,c,u,v,kind)=>{
   if(used+9>laserStream.length){const next=new Float32Array(laserStream.length*2);next.set(laserStream);laserStream=next}
   laserStream[used++]=p.x;laserStream[used++]=p.y;laserStream[used++]=p.z;
   laserStream[used++]=c[0];laserStream[used++]=c[1];laserStream[used++]=c[2];
   laserStream[used++]=u;laserStream[used++]=v;laserStream[used++]=kind
 };
 place(model('paradeSuspension',paradeRig));
 const satellite=model('paradeMirror'+Number(simple),()=>mirrorGlobe(simple,paradeRadius));
 for(const p of arenaDeck.towers)place(satellite,p.x,paradeY,p.z,stadiumVisual.quiet?0:p.id*1.57+W.time*(p.id%2?-.47:.47));
 discoBeams(add,stadiumVisual,simple,model);
 skydeckFestival(add,stadiumVisual,adaptiveLow||!detail);
 danceLights(add,simple,model);
 for(const f of [...arenaDeck.presentation(stadiumVisual.crowdTime,stadiumVisual.quiet),...arenaRampMarks(stadiumVisual.crowdTime,stadiumVisual.quiet),...championshipLights(W.k[me],stadiumVisual.quiet,adaptiveLow||!detail)]){
   // Reject off-camera quads using a sphere containing all four corners.
   const [a,b,c1,d]=f.points,x=(a.x+c1.x)/2,y=(a.y+c1.y)/2,z=(a.z+c1.z)/2;
   const radius2=p=>(p.x-x)**2+(p.y-y)**2+(p.z-z)**2;
   if(outside(x,y,z,Math.sqrt(Math.max(radius2(a),radius2(b),radius2(c1),radius2(d)))+.01))continue;
   const c=[1,3,5].map(i=>parseInt(f.color.slice(i,i+2),16)/255*.78);for(const j of [0,1,2,0,2,3])add(f.points[j],c,f.spot?(j===0||j===3?-1:1):f.pool&&j===1?1:0,f.spot?(j>1?1:0):f.pool&&j===2?1:0,f.spot?-14:-13);
 }
 for(const [beamIndex,beam] of stadiumVisual.beams.entries()){
   if((adaptiveLow||detail===0)&&beamIndex%2)continue;
   const c=[1,3,5].map(i=>parseInt(beam.color.slice(i,i+2),16)/255*beam.power);
   laserImage(add,beam.from,beam.to,c,beam.width);
   for(const axis of [0,Math.PI/2]){
     const dx=Math.cos(axis),dz=Math.sin(axis),p=(end,side)=>{const a=end?beam.to:beam.from,r=end?beam.width*2:.18;return {x:a.x+dx*r*side,y:a.y,z:a.z+dz*r*side};};
     for(const [end,side] of [[0,-1],[0,1],[1,1],[0,-1],[1,1],[1,-1]])add(p(end,side),c,side,end,-14);
     for(const [end,side] of [[0,-1],[0,1],[1,1],[0,-1],[1,1],[1,-1]]){const at=end?beam.to:beam.from;add({x:at.x+dx*.10*side,y:at.y,z:at.z+dz*.10*side},c.map(v=>v*.7),side,end,-14);}
   }
   const contact=beam.contact||beam.to,floor={y:contact.y},radius=beam.width*3.2,center={x:contact.x,y:contact.y+.035,z:contact.z};
   floorContact(contact,c.map(x=>x*2),'rig'+beamIndex,simple);
   for(let j=0;j<18;j++){
     const a=j*TAU/18,b=(j+1)*TAU/18,P=t=>({x:center.x+radius*cos(t),y:center.y,z:center.z+radius*sin(t)}),A=P(a),B=P(b);
     if(Math.abs(arenaDeck.surface(A.x,A.z,beam.to.y+.4).y-floor.y)>.7||Math.abs(arenaDeck.surface(B.x,B.z,beam.to.y+.4).y-floor.y)>.7)continue;
     add(center,c,0,0,-13);add(A,c,cos(a),sin(a),-13);add(B,c,cos(b),sin(b),-13);
   }
 }
 if(!used)return;
 if(!adaptiveLow&&detail){
   const t=stadiumVisual.quiet?0:stadiumVisual.crowdTime;
   const local=W.k[me];
   function splash(x,z,y,r,col){
     for(const [u,v] of [[-1,-1],[-1,1],[1,1],[-1,-1],[1,1],[1,-1]])
       add({x:x+r*u,y:y+.115,z:z+r*v},col,u,v,-13);
   }
   for(const a of W.k)if(a.boost&&!a.air&&dist(a,local)<42&&!arenaDeck.surface(a.x,a.z,a.battleY+.1).ramp)
     splash(a.x-1.5*sin(a.h),a.z-1.5*cos(a.h),a.battleY,2.3,[1,.45,.12]);
   for(const a of arenaDeck.towers)if(dist(local,a)<82)for(const dz of [-18,18])for(const dx of [-27,0,27])
     for(const y of [0,14])splash(a.x+dx,a.z+dz,y,6,[.15,.29,.46]);
   for(const [i,p] of boxes.entries()){
     if(W.cool[i]>W.time||dist(local,p)>46)continue;
     splash(p.x,p.z,p.y||0,3.5,[1,3,5].map(j=>parseInt((GPItemArt.colors[supply(i)]||supplyInk[supply(i)-10]).slice(j,j+2),16)/255));
     for(let j=0;j<6;j++){
       const a=TAU*j/6+t*1.65,r=1.6+.14*sin(t*2+j),y=(p.y||0)+.28+((j/6+t*.46)%1)*2.9;
       for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])
        add({x:p.x+r*cos(a)+u*.14*fxCamera.cs,y:y+.19*v,z:p.z+r*sin(a)-u*.14*fxCamera.sn},[.4,.98,1],u,v,-14);
     }
   }
 }
 if(!stadiumVisual.quiet){
   const local=W.k[me];
   function glow(x,y,z,r,c,p,vertical=false){
     const rgb=[(c>>16)/255*p,((c>>8)&255)/255*p,(c&255)/255*p];
     for(const [u,v] of [[-1,-1],[-1,1],[1,1],[-1,-1],[1,1],[1,-1]])
       add({x:x+(vertical?fxCamera.cs:1)*r*u,y:y+(vertical?r*v:0),z:z+(vertical?-fxCamera.sn*u:v)*r},rgb,u,v,-13)
   }
   for(const [time,type,id,m,x,y,z] of W.pops||[]){
     const f=1-(W.time-time)/(type===1?.54:.22);
     if(f<=0||dist(local,{x,z})>65)continue;
     const c=type===2?0x77ffff:comicInk(id,m);
     glow(x,y,z,type===1?6:2,c,f*1.48,true);
     glow(x,arenaDeck.surface(x,z,y+.1).y+.14,z,type===1?8:3,c,f)
   }
   for(const s of W.shots)if(dist(local,s)<54){
     const c=comicInk(s.i,s.effect);
     glow(s.x,s.floor+.14,s.z,s.i===4?2:3.5,c,.87);
     if(!simple)glow(s.x,s.y,s.z,1.55,c,.64,true)
   }
   if(!simple)for(const [i,b] of boxes.entries())if(W.cool[i]<=W.time&&dist(local,b)<54){
     const id=supply(i),c=id>=10?panelColors[id-10]:comicColors[id],rgb=[(c>>16)/255,((c>>8)&255)/255,(c&255)/255];
     for(const [v,h] of [[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]]){
       const w=(1.18-h*.79)*v;
       add({x:b.x+w*fxCamera.cs,y:b.y+.46+3.85*h,z:b.z-w*fxCamera.sn},rgb,v,1-h,-14)
     }
   }
 }
 if(!stadiumBeamBuffer){laserCapacity=0;stadiumBeamBuffer=gl.createBuffer();buffers.push(stadiumBeamBuffer);}
 gl.bindBuffer(gl.ARRAY_BUFFER,stadiumBeamBuffer);
 if(laserStream.byteLength>laserCapacity){laserCapacity=laserStream.byteLength;gl.bufferData(gl.ARRAY_BUFFER,laserCapacity,gl.DYNAMIC_DRAW)}
 gl.bufferSubData(gl.ARRAY_BUFFER,0,laserStream.subarray(0,used));
 for(let i=0;i<3;i++)gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12);
 gl.uniform3f(u.origin,0,0,0);gl.uniform4f(u.rot,1,0,1,0);gl.uniform2f(u.localYaw,1,0);gl.uniform1f(u.roll,0);gl.uniform4f(u.motion,0,0,0,0);
 gl.enable(gl.BLEND);gl.depthMask(false);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.drawArrays(gl.TRIANGLES,0,used/9);gl.depthMask(true);gl.disable(gl.BLEND);
}

// Shared ribbon and particle buffer. Vertices are in world space, including on banked roads.
const wakeData=new Float32Array(9*6*3800),wakeHistory=[];
let wakeBuffer=null,wakeSize=0;
function wakeVertex(p,c,power,u,v,mode){
 const i=wakeSize;
 wakeData[i]=p[0];wakeData[i+1]=p[1];wakeData[i+2]=p[2];
 wakeData[i+3]=c[0]*power;wakeData[i+4]=c[1]*power;wakeData[i+5]=c[2]*power;
 wakeData[i+6]=u;wakeData[i+7]=v;wakeData[i+8]=mode;wakeSize+=9
}
function wakeQuad(a,b,c,d,color,power,mode=-22){
 if(wakeSize+54>wakeData.length||power<=.001)return;
 wakeVertex(a,color,power,-1,-1,mode);wakeVertex(b,color,power,1,-1,mode);wakeVertex(c,color,power,1,1,mode);
 wakeVertex(a,color,power,-1,-1,mode);wakeVertex(c,color,power,1,1,mode);wakeVertex(d,color,power,-1,1,mode)
}
function wakeStroke(a,b,width,color,power){
 const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],ex=fxCamera.x-a[0],ey=fxCamera.y-a[1],ez=fxCamera.z-a[2];
 let x=dy*ez-dz*ey,y=dz*ex-dx*ez,z=dx*ey-dy*ex;
 const r=width/Math.max(.00001,Math.sqrt(x*x+y*y+z*z));x*=r;y*=r;z*=r;
 wakeQuad([a[0]-x,a[1]-y,a[2]-z],[a[0]+x,a[1]+y,a[2]+z],[b[0]+x,b[1]+y,b[2]+z],[b[0]-x,b[1]-y,b[2]-z],color,power)
}
function wakeGlyph(id,center,r,phase,flat,power){
 const {outline,hot,ink}=vehicleThemes[id],s=sin(phase),c=cos(phase);
 let prev;
 for(let j=0;j<=outline.length;j++){
   const [x,y]=outline[j%outline.length],u=(x*c-y*s)*r,v=(x*s+y*c)*r;
   const p=flat?[center[0]+u,center[1],center[2]+v]:[center[0]+u*fxCamera.cs,center[1]+v,center[2]-u*fxCamera.sn];
   if(prev)wakeStroke(prev,p,Math.max(.026,r*.13),j%3?hot:ink,power);
   prev=p
 }
}
function drawWakes(){
 if(!wakeSize)return;
 gl.bindBuffer(gl.ARRAY_BUFFER,wakeBuffer);
 gl.bufferSubData(gl.ARRAY_BUFFER,0,wakeData.subarray(0,wakeSize));
 for(let i=0;i<3;i++)gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12);
 gl.uniform3f(u.origin,0,0,0);gl.uniform4f(u.rot,1,0,1,0);gl.uniform2f(u.localYaw,1,0);
 gl.uniform1f(u.roll,0);gl.uniform4f(u.motion,0,0,0,0);gl.uniform2f(u.titan,0,0);
 gl.enable(gl.BLEND);gl.depthMask(false);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.drawArrays(gl.TRIANGLES,0,wakeSize/9);
 gl.depthMask(true);gl.disable(gl.BLEND)
}
// One batched pass in chassis coordinates so the attachments stay on the kart upside down.
const giantColors=sentinels.map(([,hex])=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255));
function giantWake(a,left,at,line,glow,tail,base,span,low,quiet){
 const id=W.id,ink=giantColors[id],white=[1,1,1],age=giantSeconds-left;
 const t=quiet?.7:W.time,fade=quiet?1:lim(left/.32,0,1),grow=quiet?1:.16+.84*ease01(age/.48);
 const [axle,rear,front,radius,width]=runningGear[a.c],edge=axle?axle+width*.58:.42;
 const top=base+(a.c===4?.71:.56),z=tail-.16;
 const hot=[1,.38,.035],ice=[.27,.76,1],pink=[1,.59,.85],violet=[.52,.27,1],golden=[1,.83,.19];
 const stroke=(p,q,r,col=ink,b=1)=>line(p,q,r,col,b*fade);
 const dot=(p,r,col=ink,b=1,mist=false)=>glow(at(...p),r,col,b*fade,mist);
 function loop(x,y,z,rx,ry,count,phase,color,weight,gear=false){
  let prev;
  for(let i=0;i<=count;i++){
   const u=phase+TAU*i/count,r=gear&&i%4<2?.74:1;
   const p=[x+rx*cos(u)*r,y+ry*sin(u)*r,z];
   if(prev)stroke(prev,p,weight,color);prev=p
  }
 }
 const speed=lim(Math.abs(a.v||0)/cruise(a.c),0,1),wind=-(a.turn||0)*speed;
 const shade=(col,k)=>col.map(v=>v*k);
 const bead=(p,r,col,b=1,bubble=false)=>dot(p,r,col,b,bubble?-29:-28);
 function spike(x,y,z,dx,dy,dz,r,col,light){
  const tip=at(x+dx,y+dy,z+dz),n=low?4:6;
  const point=i=>at(x+r*cos(i*TAU/n),y,z+r*sin(i*TAU/n));
  let prev=point(0);
  for(let i=1;i<=n;i++){
   const next=point(i),lit=.5+.5*cos(i*TAU/n+1.45);
   wakeQuad(prev,next,tip,tip,col.map((v,j)=>v*(.42+.28*lit)+light[j]*lit*lit*.54),fade,-27);
   prev=next
  }
  stroke([x-r*.5,y,z-r*.86],[x+dx,y+dy,z+dz],.012,light,.69)
 }
 function petal(x,y,z,r,p,col){
  const u=r*cos(p),v=r*sin(p),root=at(x-u,y-v,z),tip=at(x+u,y+v,z-.04),fold=at(x,y,z-.38*r);
  for(const side of [-1,1])wakeQuad(root,at(x-v*.54*side,y+u*.54*side,z+.21*r),tip,fold,shade(col,.85+side*.15),fade,-27)
 }








 function bolt(x,y,z,length,seed=0){
  let p=[x,y,z];
  for(let i=1;i<=6;i++){
   const q=[x+.13*sin(i*9+seed+Math.floor(t*15)),y+length*i/6,z+.12*cos(i+seed)];
   stroke(p,q,.064,ink,.65);stroke(p,q,.018,white);
   if(!low&&i%3===2)stroke(q,[q[0]+.19*cos(i+seed),q[1]+.15,q[2]-.21],.014,ink,.8);
   p=q
  }
 }
 for(const s of [-1,1]){
  const x=edge*s,y=top;
  dot([span*s,base,tail],.47,ink,.34);
  switch(id){
   case 0:{ // Counter-rotating brass cogs
    const u=s*t*2.6,r=.43*grow;
    const n=low?16:32;
    const tooth=i=>[x+r*cos(u+i*TAU/n)*(i%4<2?.72:1),y+r*sin(u+i*TAU/n)*(i%4<2?.72:1),z];
    for(let i=0;i<n;i++){
      const p=tooth(i),q=tooth(i+1),inner=([X,Y])=>at(x+(X-x)*.64,y+(Y-y)*.64,z);
      wakeQuad(at(...p),at(...q),inner(q),inner(p),shade([1,.65,.21],.76+.24*sin(u+i*TAU/n)),fade,-27);
      stroke(p,q,.018,golden,.86)
    }
    for(let j=0;j<3;j++)stroke([x,y,z],[x+r*.76*cos(u+j*TAU/3),y+r*.76*sin(u+j*TAU/3),z],.05,golden);
    bead([x,y,z-.03],.13,golden);break
   }
   case 1: // Blossom wreath
    for(let j=0;j<5;j++){
     const u=j*TAU/5+s*t;
     petal(x+.19*cos(u),y+.19*sin(u),z,.24*grow,u,j%2?ink:pink)
    }
    dot([x,y,z-.07],.15,golden);break;
   case 2: // Kraken tentacles and iridescent pearls
    for(let i=0;i<7;i++){
     const u=i/6,p=[s*(edge+.18*sin(t*4+u*6)),base+u*1.15*grow,tail+u*.95];
     bead(p,.22-.09*u,ink);bead([p[0]-.04,p[1]+.05,p[2]-.15],.055,[.59,.96,1])
    }
    bead([x,y,z-.16],.31,[.59,.89,1]);break;
   case 3: // Amethyst crystal fans
    for(let j=0;j<3;j++)spike(x,y-.32,tail+j*.39,s*(.28+j*.16)*grow,(1.3-j*.29)*grow,-.27,.23,violet,ink);
    break;
   case 4: // Lava fissures along the fenders
    for(let j=0;j<6;j++){
     const v=tail+.36*j,r=.17*sin(j*7+t*4);
     stroke([x,y+r,v],[x,y-.12-r,v+.4],.065,hot);dot([x,y+r,v],.24,golden,.65);
     if(j%2===0)spike(x,y+r,v,s*.14,.62*grow,-.19,.16,[.7,.06,.01],hot)
    }
    break;
   case 5: // Solar discs with rotating rays
    bead([x,y,z],.32,golden);dot([x,y,z],.58,hot,.45);
    for(let i=0;i<8;i++){
     const u=i*TAU/8+t*s*1.55;
     stroke([x+.33*cos(u),y+.33*sin(u),z],[x+.54*cos(u),y+.54*sin(u),z],.043,golden)
    }break;
   case 6: // Ice grows down the bumper and out along both sides
    for(let i=0;i<(low?3:5);i++){
     const f=quiet?1:.15+.85*ease01((age-i*.054)/.48);
     spike(x,y-.23,z+i*.62,s*(.16+.07*(i%3))*f,(.69+.33*cos(i*2)+.23)*f,-.36*f,.156,ice,white)
    }
    for(let j=0;j<4;j++){
     const X=s*(.1+j*.22)*edge,h=(.48+.17*sin(j*8+s))*grow;
     spike(X,y,z,0,-h,-.21*grow,.115*grow,ice,white);
     if(!low)bead([X,y-h,z-.21*grow],.041,white)
    }
    stroke([0,y,z],[x,y,z],.066,ice,.72);break;
   case 7: // Bioluminescent mushroom caps
    for(let i=0;i<3;i++){
     const v=tail+.7*i,u=x+s*.12*sin(t*3+i),h=y+grow*(.25+i*.18);
     stroke([x,base,v],[u,h,v],.073,[.48,1,.56]);
      bead([u,h,v],.23,ink);bead([u+.08,h+.09,v-.19],.046,white)
    }break;
   case 8: // Twin miniature cyclones
    for(let i=0;i<4;i++){
     const r=(.16+i*.085)*grow;
     for(let j=0;j<8;j++){
      const u=t*6+i*2+j*.79;
      dot([x+r*cos(u),base+.25*i+.14*sin(u),z+r*sin(u)],.26+.06*i,ink,.48,true)
     }
    }break;
   case 9: // Staggered digital scan bars
    for(let j=0;j<7;j++){
     const f=.5+.5*sin(j*2+Math.floor(t*10)),v=base+.145*j;
     stroke([x-.32+f*.26,v,z],[x+.23+f*.34,v,z],.047,j%2?ink:[.19,1,1])
    }break;
   case 10:bolt(x,base,z,1.32*grow,s);bolt(x,y,rear,.79*grow,3+s);break;
   case 11: // Twin comets orbit the chassis
    for(let j=0;j<9;j++){
     const u=t*3-j*.15,p=[s*1.63*cos(u),y+s*.59*sin(u),s*1.98*sin(u)];
     dot(p,(.45-.035*j)*grow,j?ink:white,1-j*.084)
    }break
  }
  if(quiet)continue;
  const count=low?5:id===6?18:10;
  for(let i=0;i<count;i++){
   const seed=i*17.37+s*5.8+a.slot*.71,jitter=.5+.5*sin(seed);
   const f=(age*(1.25+jitter*.64)+i*.618+jitter)%1,u=seed+f*2.4;
   const X=s*span+sin(u)*f*(.44+.54*jitter)+wind*f*f*1.45;
   const Y=base+f*(.46+.96*jitter)+.18*f*cos(u)-f*f*(id===6?.91:id===0?.78:.24);
   const Z=tail-.12-f*(.85+speed*3.15+.55*jitter);
   const p=[X,Y,Z],b=1-f,r=.07+.08*b;
   switch(id){
    case 0:stroke(p,[X+.13*s,Y+.11,Z-.34],.048,golden,b);break;
    case 1:petal(X,Y+.27*sin(u),Z,r*b,u*2,i%2?pink:ink);break;
    case 2:bead([X,Y+.72*f,Z],r*1.37,[.54,.92,1],b,true);break;
    case 3:petal(X,Y,Z,r*b,u,white);stroke(p,[X,Y,Z-.26],.04,ink,b);break;
    case 4:dot([X,Y+f,Z],.21+.5*f,[.31,.26,.23],b*.57,true);dot(p,.16*b,jitter>.5?hot:golden,b);break;
    case 5:dot(p,.42,golden,b*.54,true);stroke(p,[X+.1,Y,Z-.09],.033,white,b);break;
    case 6:{
     const snow=[X,Y+.35*sin(5*f+u),Z];
     bead(snow,.036+.049*jitter,white,b);if(i%4===0){
      dot(snow,.59,ink,b*.52,true);
      for(let j=0;j<3;j++){const dx=.12*b*cos(j*Math.PI/3+u),dy=.12*b*sin(j*Math.PI/3+u);
       stroke([X-dx,snow[1]-dy,Z],[X+dx,snow[1]+dy,Z],.022,white,b)}
     }break
    }
    case 7:dot([X,Y+f,Z],.21,i%2?ink:[.52,1,.29],b);dot(p,.56,ink,b*.43,true);break;
    case 8:dot([X+s*.55*cos(f*10+t*5),Y+.4*sin(f*10+t*5),Z],.42,white,b*.62,true);break;
    case 9:wakeQuad(at(X-r,Y,Z),at(X+r,Y,Z),at(X+r,Y+r,Z),at(X-r,Y+r,Z),i%2?ink:[.21,1,1],fade*b,-26);break;
    case 10:stroke(p,[X+.15*s,Y+.16,Z-.18],.037,white,b);stroke([X+.15*s,Y+.16,Z-.18],[X,Y+.32,Z-.32],.042,ink,b);break;
    case 11:stroke(p,[X,Y,Z-.73*b],.071,ink,b);dot(p,.18,white,b);break
   }
  }
 }
}
// Feed the same local attachment geometry to the canvas fallback.
function flatGiantWake(g,a){
 const left=giantTime(a);if(!left)return;
 const [axle,rear,,radius]=runningGear[a.c],saved=wakeSize;
 const at=(x,y,z)=>[x*.97+z*.18,-y+.21*z,0];
 const line=(p,q,r,c,b)=>{
  const A=at(...p),B=at(...q),dx=B[0]-A[0],dy=B[1]-A[1],f=r/Math.max(.001,Math.hypot(dx,dy));
  const pt=(m,d)=>[m[0]+dy*d*f,m[1]-dx*d*f,0];
  wakeQuad(pt(A,1),pt(A,-1),pt(B,-1),pt(B,1),c,b)
 };
 const glow=([x,y],r,c,b)=>{r*=.53;wakeQuad([x-r,y,0],[x,y-r,0],[x+r,y,0],[x,y+r,0],c,b)};
 wakeSize=0;giantWake(a,left,at,line,glow,rear-.57,radius+.09,axle*.78||.28,true,calm());
 g.save();g.translate(.25,-hopHeight(a));
 for(let i=0;i<wakeSize;i+=54){
  const r=wakeData[i+3],v=wakeData[i+4],b=wakeData[i+5],alpha=Math.max(r,v,b);
  if(!alpha)continue;
  g.fillStyle='rgb('+[r,v,b].map(n=>Math.round(n*255/alpha)).join(',')+')';g.globalAlpha=Math.min(1,alpha);
  g.beginPath();for(const j of [0,9,18,45])g.lineTo(wakeData[i+j],wakeData[i+j+1]);g.closePath();g.fill()
 }
 g.restore();wakeSize=saved
}
function chassisWake(a,local,px,py,pz,h,pitch,roll,yaw,low,quiet=false){
 const id=a.c,{ink,hot}=vehicleThemes[id],t=W.time;
 const spec=local&&typeof garageKit==='function'?garageKit(id):{};
 const neonColor=[ink,[1,.06,.64],[.05,.6,1],[.4,1,.06],[1,.44,.04]][spec.glow]||ink;
 const [axle,rear,front,radius,width]=runningGear[id];
 const speed=lim(Math.abs(a.v)/(W.bowl?37+id*.65:cruise(id)),0,1);
 const load=lim(-(a.dive||0)*2,0,1),brake=lim((a.dive||0)*1.6,0,1);
 const charge=a.charge>.9?3:a.charge>.55?2:a.charge?1:0,boost=a.boost>0;
 const travel=boost?1:charge?.64:.18+.4*speed;
 const cy=cos(yaw),sy=sin(yaw),ch=cos(h),sh=sin(h),cr=cos(roll),sr=sin(roll),cp=cos(pitch),sp=sin(pitch);
 function at(x,y,z){
   const l=x*cy+z*sy,d=z*cy-x*sy,u=l*cr-y*sr,v=l*sr+y*cr,w=d*cp-v*sp;
   return [px+u*ch+w*sh,py+v*cp+d*sp,pz-u*sh+w*ch]
 }
 const line=(p,q,w,c,b)=>wakeStroke(at(...p),at(...q),w,c,b);
 function glow(p,r,c,b,mist=false){
   const x=fxCamera.cs*r,z=-fxCamera.sn*r;
   const point=(u,v)=>[p[0]+u*x,p[1]+v*r,p[2]+u*z];
   wakeQuad(point(-1,-1),point(1,-1),point(1,1),point(-1,1),c,b,typeof mist==='number'?mist:mist?-24:-23)
 }
 function ring(y,r,sides,c,b,phase=0,tilt=0){
   let prev;
   for(let i=0;i<=sides;i++){
     const angle=phase+TAU*i/sides,rad=r*(id===0&&i%2?.78:1);
     const p=at(rad*cos(angle),y+tilt*sin(angle),rad*sin(angle));
     if(prev)wakeStroke(prev,p,.043+r*.026,c,b);prev=p
   }
 }
 const state=wakeHistory[a.slot]??(wakeHistory[a.slot]={samples:[],time:-10});
 const hist=state.samples;
 if(t<state.time||t-state.time>.32||Math.hypot(px-state.x,pz-state.z)>30)hist.length=0;
 if(boost&&!state.boost)state.surge=t;
 state.time=t;state.x=px;state.z=pz;state.boost=boost;
 const tail=rear-.57,base=radius+.09,span=axle*.78||.28;
 const slow=giantTime(a);
 if(slow)giantWake(a,slow,at,line,glow,tail,base,span,low||!local,quiet);
 if(quiet)return;
 if(W.bowl&&W.site&&speed>.16&&(local||!low)&&(!a.air||W.site===5)){
   const pigment=sprayColors[W.site];
   for(const side of [-1,1])for(let i=0;i<(local&&!low?8:3);i++){
     const q=(Math.max(0,t)*2.2+i*.371)%1,x=side*span*(1+q),y=.11+q*(W.site===2?2.3:1.2),z=tail-q*speed*4;
     if(W.site===5||W.site===2)line([x,y,z],[x,y+.1,z-.76],.055,pigment,speed*(1-q));
     else glow(at(x,y+.37*sin(i+q*4),z),.1+q*.21,pigment,speed*(1-q),W.site!==3)
   }
 }
 if(!W.bowl&&!a.air&&!a.fall){
  for(const side of [-1,1]){
   const hub=side*(axle||.02);
   if(a.brakeHeat>.1)for(const depth of [rear,front])glow(at(hub+side*width*.55,radius,depth),radius*.86,[1,.21,.035],a.brakeHeat*.8);
   if(a.rain>.2&&speed>.16)for(let n=0;n<(low?2:6);n++){
    const f=(t*2+n*.38+.1*side)%1;
    glow(at(hub+side*f*.64,.14+f*(1-f)*1.8,rear-.26-speed*f*3),.2+f*.51,[.74,.9,1],a.rain*(1-f)*.7,true)
   }
   if(a.draft>.12)line([hub,.45,front],[hub+side*.36,.6,tail-1.8],.034,[.5,.95,1],a.draft*.65)
  }
 }
 if(a.down){
   const f=lim(1-(a.down-t)/2.7,0,1);
   hist.length=0;
   if(f<.36)ring(.13,.4+f*13,16,hot,1-f/.36);
   for(let j=0;j<(low?4:10);j++){
     const q=lim(f*2.8,0,1),r=q*(2+j%3),u=j*2.4;
     if(q<1)wakeGlyph(id,at(r*sin(u),.36+sin(q*Math.PI)*(2+j%2),r*cos(u)),.24,u+t*4,false,1-q);
     glow(at(.55*sin(j),.94+((t*.8+j*.37)%1)*2.2,.41*cos(j)),.73,[.15,.12,.22],.42,true)
   }
   return
 }
 const back=t-(a.returnAt??-20);
 if(back>=0&&back<1.1)for(let j=0;j<3;j++)ring((back*3+j)%3,2.2-back,12,j===1?hot:ink,1-back/1.1,t);
 if(a.shield){
   ring(.9,1.93,id===3?6:16,ink,.48,t,.52);
   if(!low)wakeGlyph(id,at(0,1.36,-1.83),.31,sin(t)*.25,false,.83)
 }
 if(!a.air&&!a.hop){
   wakeQuad(at(-1.6,.075,-2.1),at(1.6,.075,-2.1),at(1.6,.075,2.1),at(-1.6,.075,2.1),neonColor,.36+.31*travel,-23);
   if(!low&&(a.hp==null||a.hp>20||sin(t*23)<=.15))for(const s of [-1,1]){
     const x=s*(axle||.36)*.61;
     wakeQuad(at(x-.23,.084,1.27),at(x+.23,.084,1.27),at(x+1.15,.084,5.8),at(x-1.15,.084,5.8),hot,.26,-23)
   }
   if(!low&&(t-a.scrapeAt<.19||a.battleBlocked&&speed>.22))for(let i=0;i<6;i++){
     const s=a.scrapeSide||Math.sign(a.battleNormalX||1),x=s*(axle+width),u=(t*5+i/6)%1;
     line([x,.3,-u*2],[x+s*.16,.36+.4*u,-u*2-.43],.039,[1,.64,.12],1-u)
   }
 }
 if(W.bowl&&a.castId>=0&&a.castId!==4&&t>=a.castAt&&t-a.castAt<.155){
   const p=muzzle(a,a.castId,a.castSlot,a.fireYaw||0),v=[p.x,p.y,p.z],fade=1-(t-a.castAt)/.155;
   glow(v,.84,hot,fade);wakeGlyph(id,v,.44,.4,false,fade)
 }
 const launch=t-(a.liftAt??-20),land=t-(a.touchAt??-20),surge=t-(state.surge??-20);
 if(land>=0&&land<.54||launch>=0&&launch<.3||surge>=0&&surge<.38){
   const f=Math.min(land>=0?land/.54:1,launch>=0?launch/.3:1,surge>=0?surge/.38:1);
   const size=(id===4?5.1:3.15)*(land<.54?(a.impactScale||1):1);
   ring(.16,.42+size*Math.sqrt(f),id===3?6:id===0?10:18,hot,1-f,t);
   if(!low&&local)for(let j=0;j<6;j++){
     const u=j*TAU/6,r=.64+size*f;
     wakeGlyph(id,at(cos(u)*r,.23+sin(f*Math.PI)*.86,sin(u)*r),.19+.1*f,u+t*2,false,1-f)
   }
 }

 const zone=W.bowl&&local?surfaceZone(a):0;
 const smoke=zone===17?[.32,.82,1]:zone===18||id===4?[.77,.92,1]:a.rough?[.81,.54,.32]:[.75,.78,.91];
 for(const side of [-1,1]){
   const x=span*side,edge=(axle||.18)*side;
   const length=.24+load*.49+travel*.62+(boost?1.04:0)+.08*sin(t*26+side);
   const jet=[x,base,tail],end=[x+.06*sin(t*18),base+.08,tail-length];
   if(!slow){
   line(jet,end,.14+travel*.08,ink,.44+travel*.5);
   line(jet,[x,base,tail-length*.64],.071,hot,.82);
   glow(at(...jet),.42+.24*travel,brake>.33?[1,.05,.015]:ink,.59+brake*.38);
   if(spec.jet&&!low)for(const s of [-1,1]){
     line(jet,[x+.14*s,base+.11*s,tail-length*1.25],.049,neonColor,.74);
     if(spec.jet===2)glow(at(x+s*.22,base+.18*sin(t*22+s),tail-length*1.28),.19,hot,.88)
     if(spec.jet===3)glow(at(x+s*.22*cos(t*14),base+.2*sin(t*14),tail-length*1.4),.34,[1,.25,.58],.96)
   }
   }
   if(brake>.15)line([edge*.6,base+.24,tail],[edge,base+.24,tail],.094,[1,.08,.025],brake);
   if(a.air===2){
     const tip=fxCamera.tips?.get(a.slot*2+(side>0));
     if(tip){
       const v=[tip.x,tip.y,tip.z];
       wakeStroke(v,[tip.x-2.7*sh,tip.y+.07,tip.z-2.7*ch],.087,hot,.88);
       wakeGlyph(id,v,.21,side*t,false,.93)
     }
   }
   if(speed>.75&&!low){
     for(let j=0;j<3;j++){
       const z=3-((t*3+j*.33)%1)*6,w=side*(2.1+j*.51);
       line([w,.5+j*.29,z],[w,.49+j*.29,z-1.4],.018,hot,(speed-.75)*1.7)
     }
   }
   if(!a.air&&(charge||brake>.48||a.rough&&speed>.25)){
     for(let j=0;j<(low?1:3);j++){
       const f=(t*2.5+j/3)%1;
       glow(at(edge+side*.54*f,.11+f*.59,rear-f*1.94),.24+f*.51,smoke,(1-f)*.44,true)
     }
     for(let j=0;j<charge*(low?1:3);j++){
       const f=(t*(2+j*.13)+j*.37)%1;
       const spark=[edge+side*f*(.28+j%3*.24),.09+sin(f*Math.PI)*(.17+.14*charge),rear-f*(.9+charge*.57)];
       line(spark,[spark[0]+side*.06,spark[1]+.03,spark[2]-.23],.028+.008*charge,charge===3?[1,1,.91]:charge===2?hot:ink,1-f*.68)
     }
   }
   if(id===2&&(speed>.17||boost)){
     let p=[side*1.16,.43,rear];
     for(let j=1;j<=8;j++){
       const q=[side*(1.17+.13*sin(t*44+j*8)),.39+.26*cos(t*29+j*4),rear+(front-rear)*j/8];
       line(p,q,.044,j%2?ink:hot,.88);p=q
     }
   }
   if(boost&&(id===3||id===5)){
     const y=.86+.36*sin(t*19),tip=at(side*(id===3?2.27:1.92),y+.6,-1.34);
     wakeQuad(at(x,.74,.24),at(side*1.66,y+.36,.45),tip,at(x,.7,-1.49),ink,.64,-25);
     wakeStroke(at(x,.74,.24),tip,.054,hot,.87);
     if(id===5)wakeQuad(at(x,.75,-.56),tip,at(side*1.54,y,-2.02),at(x,.68,-1.23),hot,.41,-25)
   }
   if(id===7){
     const e=side*.32;
     line([e,.88,tail-.52],[e+side*.19,.98,tail-.54],.055,hot,.94);
     glow(at(e,.88,tail-.54),.29,ink,.74)
   }
   if(id===6&&speed>.45)for(let j=0;j<3;j++){
     const z=tail-.46*j,r=.18+.06*sin(t*19+j);
     line([x-r,base,z],[x+.17*sin(t*15+j),base+.29,z-.19],.053,[1,.66,.27],.26)
   }
 }
 if(!slow&&(speed>.06||boost)){
   const count=low?1:!local?2:boost?6:3;
   for(let j=0;j<count;j++){
     const f=(t*(id===1?.74:1.65)+j/count)%1,u=j*2.4+f*TAU;
     const x=id===1?cos(u)*1.24:(j%2?-1:1)*(.31+f*.91);
     const p=at(x,base+.07+f*.48+(id===1?.48*sin(u):.17*sin(u)),tail-.27-f*(boost?3.4:1.88));
     if(id===7||id===4||id===1)glow(p,.37+f*.38,ink,.44*(1-f),id===7);
     wakeGlyph(id,p,(.065+travel*.13)*(1-f*.41),id===5?.2*sin(u):u,false,(1-f)*.94);
     if(id===0||id===6)wakeStroke(p,at(x,base,tail-f*1.5),.031,ink,.65*(1-f))
   }
 }
 if(!local&&(low||!boost&&!charge))return;
 const tips=a.air===2?[-1,1].map(side=>fxCamera.tips?.get(a.slot*2+(side>0))):null;
 const under=W.bowl&&!a.air&&a.battleY<2.42&&arenaDeck.danceY(a.x,a.z)>2.38;
 const last=hist[hist.length-1];
 if(!last||t-last.t>.035){
   const sample=hist.length>=(local?30:9)?hist.shift():{};
   hist.push(Object.assign(sample,{t,left:at(-span,.076,rear),right:at(span,.076,rear),mid:at(0,.11,tail),roof:at(0,1.48,0),tips,under,boost,charge,stamp:speed>.06&&(!last||t-(state.mark??-10)>.16),air:!!a.air}));if(sample.stamp)state.mark=t;

 }
 for(let j=1;j<hist.length;j++){
   const b=hist[j],a0=hist[j-1],age=t-b.t;
   if(b.t-a0.t>.15||age>1.12)continue;
   const f=1-age/1.12;
   if(b.tips&&a0.tips&&age<.64)for(let side=0;side<2;side++){
     const p=b.tips[side],q=a0.tips[side];
     if(p&&q)wakeStroke([p.x,p.y,p.z],[q.x,q.y,q.z],.098,side?hot:ink,.75*(1-age/.64))
   }
   if(b.under&&age>.06&&b.stamp&&local){
     const p=b.mid;
     if(id===2){
       const x=(Math.floor(p[0]/4.5)+.5)*4.5,z=(Math.floor(p[2]/4.5)+.5)*4.5;
       for(const sign of [-1,1]){
         wakeStroke([x,2.53,z],[x+sign*2.25,2.55,z+.51],.085,ink,f);
         wakeStroke([x+sign*2.25,2.55,z+.51],[x+sign*4.5,2.53,z],.075,hot,f)
       }
     }else if(id===1||id===7){
       let prev;
       for(let i=0;i<=14;i++){
         const u=i*.57+t*2,r=id===1?.18+i*.105:1.16;
         const q=[p[0]+r*cos(u),2.53,p[2]+r*sin(u)];
         if(prev)wakeStroke(prev,q,.11,i%2?ink:hot,f);prev=q
       }
     }else wakeGlyph(id,p,.42+(1-f)*1.22,t*.6,true,f)
   }
   if(!b.air&&(speed>.47||b.charge||b.under||id===4||id===6||b.boost)){
     for(const key of ['left','right'])wakeStroke(a0[key],b[key],width*(b.charge?1.28:.78),id===4?hot:neonColor,f*f*(b.charge?.84:.39))
   }
   if(id===5||id===7||b.boost||b.air){
     for(const sign of [-1,1]){
       const point=p=>{const q=sign<0?p.left:p.right;return [q[0],q[1]+.49+.23*sin(p.t*10+sign),q[2]]};
       wakeStroke(point(a0),point(b),id===5?.13:.064,sign>0?ink:hot,.68*f*f)
     }
   }
   if(id===7&&b.boost&&j%3===0){
     wakeStroke(b.left,b.roof,.25,ink,.36*f);wakeStroke(b.right,b.roof,.25,ink,.36*f)
   }
 }
}
// Shared by the playable venue and the rotating selection model.
function districtArt(site,id){
 const ink=siteInk[id],snow='#e7fbff',brass='#ffb441',iron='#302f55';
 const rod=(a,b,r,c)=>coachRod(a,b,r,c,6);
 const pearl=(x,y,z,r,c)=>orb(x,y,z,r,r,r,c,7,4);
 for(const [i,b] of site.cover.entries()){
   const {x,z,w,l}=b,y=b.h+.12;
   if(id===1){
     for(let j=-2;j<=2;j++){
       const X=x+j*(w>l?w*.34:1.9),Z=z+j*(l>=w?l*.34:1.9),h=(j?7:16)+4*cos(i+j);
       block(X,y+h*.5,Z,2.6,h*.5,2.6,j%2?'#627de8':'#42bddf',.77);
       block(X,y+h+2,Z,2.05,2,2.05,j%2?ink:snow,.02);
       block(X-.8,y+h*.5,Z-2.28,.26,h*.39,.2,snow,.2)
     }
   }else if(id===2){
     for(const d of [-1,1]){
       const X=x+(w>l?d*w*.54:0),Z=z+(w<=l?d*l*.54:0),H=i%3===0?19:10;
       block(X,y+H/2,Z,3,H/2,3,iron,.74);
       for(const u of [.2,.67,.94])block(X,y+H*u,Z,3.15,.6,3.15,u===.67?'#ff5323':brass);
       block(X,y+H+.2,Z,2.3,.5,2.3,'#fff489');
       for(const a of [-1,1])rod([X+a*2.5,y,Z-3],[X+a*2.5,y+H*.63,Z-3],.48,'#e96029')
     }
   }else if(id===3){
     const H=w>25?19:9;
     for(let j=0;j<5;j++){
       const a=j*TAU/5+i,X=x+sin(a)*H*.62,Z=z+cos(a)*H*.62;
       rod([x,y,z],[X,y+H,Z],1.3,'#7b4260');
       orb(X,y+H,Z,H*.54,H*.46,H*.54,j%2?'#ff779f':'#ffc3db',8,5);
       pearl(X,y+H+H*.37,Z,H*.17,'#fff2cd');
       pearl(X,y+H*.5,Z,1.3,'#ffca59')
     }
     orb(x,y+H*1.3,z,H*.66,H*.43,H*.66,'#fff0f2',9,5)
   }else if(id===4){
     const roof=['#ff6658','#22bbb8','#f3a444','#5561bc'][i%4];
     block(x,y+2.7,z,w+1,2.7,l+1,roof,.55);
     block(x,y+5.5,z,w*.55,.35,l*.55,brass);
     for(let j=-1;j<=1;j++)block(x+w*j*.61,y-1,z+l+.6,w*.15,.32,1.15,j?roof:snow);
     if(i%3===0){
       block(x,y+12,z,4,7,4,snow,.68);block(x,y+15,z,3.4,1.7,3.4,roof);
       block(x,y+19,z,4,.6,4,iron);block(x,y+21.6,z,2.6,2,2.6,'#fff7ab');
       block(x,y+25,z,4,1.5,4,roof,.08)
     }else{
       rod([x,y+4,z],[x,y+16,z],.38,brass);
       quad([x,y+16,z],[x+6,y+14,z],[x+3,y+13,z],[x,y+12,z],ink)
     }
   }else{
     block(x,y+3,z,4,3,4,iron,.56);
     for(const d of [-1,1]){
       rod([x,y+4,z],[x+d*9,y+4,z],.55,snow);
       block(x+d*8,y+4,z,3.4,4,.6,'#5266ce');
       for(let n=-1;n<=1;n++)block(x+d*8,y+4+3*n,z,3.6,.17,.76,ink)
     }
     pearl(x,y+7,z,3.2,i%2?brass:ink)
   }
 }
}
function worldPageant(model,id,t){
 const [,deep,light,cream,accent,trim]=worldStyles[id],low=adaptiveLow||!detail;
 const rod=(a,b,r,c)=>coachRod(a,b,r,c,5);
 // One reusable kinetic sculpture per district, staggered around the stands.
 const piece=model('pageant/'+id,()=>{
   if(id===1){
     for(let j=0;j<6;j++){
       const a=j*TAU/6,p=(x,y)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),0];
       rod(p(0,0),p(8,0),.44,cream);
       for(const d of [-1,1])rod(p(4,0),p(6,d*2),.35,light)
     }
     orb(0,0,0,2,2,1,'#97adff',8,4)
   }else if(id===2){
     block(0,-1,0,4,1.4,4,deep,1.35);
     block(0,.35,0,5.6,.45,5.6,light);
     for(let j=-2;j<=2;j++){
       const h=5+2*cos(3*j);
       block(j*1.65,h*.5+1,0,1.45,h*.5,1.45,j%2?'#ff7424':'#fff599',.04)
     }
   }else if(id===3){
     for(let j=-1;j<=1;j++){
       const x=j*7,y=Math.abs(j)*2;
       rod([0,12,0],[x,y+3,0],.13,cream);
       orb(x,y,0,2.6,3.6,2.6,j?light:'#ff563b',9,6);
       for(const d of [-1,1])block(x,y+3.18*d,0,1.6,.35,1.6,deep);
       rod([x,y-3,0],[x,y-6,0],.35,'#ffd267')
     }
   }else if(id===4){
     for(let j=0;j<4;j++){
       const a=j*Math.PI/2,p=(x,y)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),0];
       rod(p(0,0),p(11,0),.25,deep);
       quad(p(2,.2),p(10,.2),p(10,3.7),p(4,1.8),j%2?cream:trim)
     }
     orb(0,0,0,1.35,1.35,1.35,light,8,4)
   }else{
     for(let j=0;j<20;j++){
       const p=i=>[9*sin(i*TAU/20),9*cos(i*TAU/20),0];
       rod(p(j),p(j+1),.44,j%3?light:trim);
       if(j%5===0)orb(...p(j),1.3,1.3,1.3,cream,6,4)
     }
     orb(0,0,0,4,4,4,cream,10,6)
   }
 });
 for(let side=0;side<4;side++)for(const u of [-150,-50,50,150]){
   const a=t*(id===2?4.7:1.7)+side+u*.023;
   const [x,y,z]=standPoint(side,u,id===3?25:27,212);
   if(outside(x,y,z,15))continue;
   place(piece,x,y+(id===2?.65:1.15)*sin(a),z,-side*Math.PI/2,id===5?.44*sin(a):0,
     id===3?.12*sin(a):id===2?.07*sin(a):a*(id===1?.23:.68))
 }
 // Light, local effects at the tops of cover. Instances share a single mesh.
 const specks=model('driftArt/'+id,()=>{
   for(let j=0;j<9;j++){
     const a=j*2.4,x=cos(a)*(2+j*.43),z=sin(a)*(2+j*.43),y=j*1.04;
     if(id===3)orb(x,y,z,.8,.22,.48,j%2?cream:light,5,3);
     else if(id===4){
       for(const d of [-1,1])quad([x,y,z],[x+1.9*d,y+.85,z],[x+.86*d,y+.6,z+.7],[x,y,z+.55],cream)
     }else{
       const h=id===2?1.7:.74,c=j%2?light:cream;
       quad([x-.5,y,z],[x,y+h,z],[x+.5,y,z],[x,y-h,z],c);
       quad([x,y,z-.5],[x,y+h,z],[x,y,z+.5],[x,y-h,z],c)
     }
   }
 });
 for(let i=0;i<arenaDeck.cover.length;i++){
   const b=arenaDeck.cover[i],a=t*(id===2?1.9:.67)+i*2.4;
   if(low&&i%2||outside(b.x,b.h+16,b.z,23))continue;
   const y=b.h+[0,13,i%3?11:20,12,18,10][id]+3*sin(a);
   place(specks,b.x+2*cos(a),y,b.z+2*sin(a),a,.18*cos(a),.21*sin(a))
 }
 if(low)return;
 // Side-long ribbons, banners, festival streamers, signals or solar arrays.
 const ribbon=model('ribbon/'+id,()=>{
   for(let j=0;j<48;j++){
     const x=j*8-192,y=4*cos(j*.45),Y=4*cos((j+1)*.45),c=[light,cream,accent,trim][j%4];
     if(id===1||id===5){
       quad([x,y,0],[x+8,Y,0],[x+8,Y+3,0],[x,y+3,0],id===1?j%3?light:'#71edaf':c);
       quad([x,y+5,0],[x+8,Y+5,0],[x+8,Y+6,0],[x,y+6,0],id===1?'#b494ff':cream)
     }else{
       quad([x,y,0],[x+8,Y,0],[x+8,Y+.24,0],[x,y+.24,0],cream);
       quad([x+.4,y,0],[x+7.6,Y,0],[x+4+(id===2?2.6:.15),Y-5,0],[x+4-(id===2?2.6:.15),y-5,0],c)
     }
   }
 });
 for(let i=0;i<4;i++){
   const a=t*.74+i*1.6;
   place(ribbon,...standPoint(i,5*sin(a),id===1?67+4*sin(a):15+sin(a),206),-i*Math.PI/2,0,.017*cos(a))
 }
}
function districtMotion(model,id,t){
 const ink=siteInk[id],light='#fff4c3',dark='#2f2955';
 const rod=(a,b,r,c)=>coachRod(a,b,r,c,5);
 const prop=model('districtMotion'+id,()=>{
   if(id===1){
     // Aurora kite with two swept wings and a forked tail.
     orb(0,0,0,2,1.65,6,'#46cddf',9,5);
     for(const d of [-1,1]){
       quad([0,1,4],[d*6,2,1],[d*14,1,-6],[0,0,-3],ink);
       quad([0,0,-3],[d*14,1,-6],[d*5,-1,-6],[0,0,-5],'#9479ff');
       rod([0,0,-4],[d*3,1,-12],.34,light);
       orb(d*1.1,.7,3.6,.59,.59,.59,dark,6,4)
     }
   }else if(id===2){
     for(let i=0;i<14;i++){
       const p=(j,r)=>[r*cos(j*TAU/14),r*sin(j*TAU/14),0];
       rod(p(i,9),p(i+1,9),1.5,'#f4862e');rod(p(i,9),p(i,12),1.15,light);
       if(!(i%2))rod([0,0,0],p(i,9),.86,'#ff5735')
     }
     orb(0,0,0,4,4,2,light,10,5)
   }else if(id===3){
     orb(0,0,0,1.3,1.45,3,'#703761',8,5);
     for(const d of [-1,1]){
       orb(d*4,1,1,4.1,1.1,3.3,ink,8,4);orb(d*3,1,-2,2.8,.9,2.2,'#a977ff',8,4);
       orb(d*4,2,1,1.8,.36,1.65,light,7,4);rod([0,0,2],[d,2,4],.18,dark)
     }
   }else if(id===4){
     // Floating lantern schooner.
     block(0,-1,0,3,1.4,8,'#ae503a',1.26);block(0,.55,0,3.9,.28,10,light);
     for(const d of [-1,1]){
       rod([0,0,d*4],[0,14,d*4],.33,dark);
       quad([-5,3,d*4],[5,3,d*4],[3,12,d*4],[-3,12,d*4],d>0?ink:'#ff8051');
       rod([-5,3,d*4],[5,3,d*4],.21,light);
       orb(0,-3,d*5,1.3,1,1.3,ink,8,4)
     }
   }else{
     orb(0,0,0,7,7,7,'#a374ff',16,9);
     for(let i=0;i<32;i++){
       const p=(a,r)=>[r*cos(a*TAU/32),0,r*sin(a*TAU/32)];
       quad(p(i,9),p(i,13),p(i+1,13),p(i+1,9),i%4?ink:light);
       if(i%4===0)orb(...p(i,16),1,1,1,light,6,4)
     }
   }
 });
 const count=id===3?12:4;
 for(let i=0;i<count;i++){
   if(adaptiveLow&&i>=4)break;
   const a=i*TAU/count+t*[0,.16,0,.26,.085,.13][id],r=id===3?68+34*(i%3):id===4?182:111;
   if(id===2){
     const p=arenaDeck.cover[i*3];
     place(model('gearPylon',()=>{
       for(const d of [-1,1])rod([d*2,0,0],[0,34,0],.68,'#973943');
       for(let j=0;j<6;j++)rod([-1.8,5*j,0],[1.8,5*j+4,0],.4,'#ffaa42')
     }),p.x,p.h,p.z);
     place(prop,p.x,p.h+34,p.z,i%2?0:Math.PI/2,0,t*(i%2?-.63:.63))
   }else place(prop,r*sin(a),[0,49,0,37,46,54][id]+(id===3?8:4)*sin(i+t*1.7),r*cos(a),a+Math.PI/2,.13*sin(a*3),id===5?.52+.17*sin(t+i):.32*sin(t*(id===3?5:1.2)+i))
 }
}
// Separate articulated parts share cached vertex buffers. The center stays driveable.
function stadiumIcon(model,id,t,x,y,z,turn,scale=1){
 const [,dark,light,white,accent,gold]=worldStyles[id],rod=(a,b,w,c)=>coachRod(a,b,w,c,6);
 const part=(name,fn)=>model('icon/'+id+name,fn);
 const body=part('body',()=>{
  if(id===1){
    for(let j=0;j<21;j++){
      const q=j/20,r=2+7*sin(q*3.14),X=8*sin(q*7),Y=8*sin(q*5)+15*q*q,Z=66*q-36;
      orb(X,Y,Z,r,r*.83,5,j%2?'#449ade':'#5cc7ec',9,5);
      block(X,Y+r,Z,1.7,4,2,white,.04)
    }
    orb(6,10,33,7,6,8,light,10,6);orb(6,8,40,5,3,5,'#6eb4ef');
    for(const d of [-1,1]){
      rod([6+d*4,13,32],[6+d*9,22,23],1.8,white);
      orb(6+d*5,11,37,1.55,1,1.6,dark);orb(6+d*5,11,38,1,.67,1,'#fffaae');
      for(let j=0;j<3;j++)block(6+d*4,6,37+j*2,.54,1,.64,white,1.4)
    }
  }else if(id===2){
    block(0,-6,0,23,6,16,'#412733',1.2);block(0,1,0,26,1,18,gold);
    block(0,2.2,0,18,.7,13,'#ff601e');
    for(const d of [-1,1]){
      block(d*22,16,0,4,18,7,dark);for(const Y of [4,18,30])block(d*22,Y,0,5,1,8,light);
      for(const s of [-1,1])rod([d*22,28,0],[d*7,34,s*3],1.7,gold)
    }
    block(0,34,0,26,3,6,accent)
  }else if(id===3){
    orb(0,-8,0,23,7,21,'#387864');orb(0,-5,0,24,3,22,'#91ba76');
    rod([0,-6,0],[4,16,0],5,'#643747');
    for(let j=0;j<13;j++){
      const a=j*2.4,r=13+j*1.8,X=r*cos(a),Z=r*sin(a),Y=35-j*1.5;
      rod([3,7,0],[X*.67,Y-8,Z*.67],2.2,'#633549');rod([X*.67,Y-8,Z*.67],[X,Y,Z],1.5,'#823b42');
      orb(X,Y,Z,14,9,13,j%2?'#fa79a0':light,10,6);orb(X,Y+5,Z,10,5,10,'#ffe2eb',8,4);
      rod([X,Y-4,Z],[X,Y-14,Z],.16,dark);orb(X,Y-15,Z,1.2,2,1.2,'#ffc761')
    }
  }else if(id===4){
    for(let j=-5;j<=5;j++){
      const w=14-.37*j*j,Y=j*j*.23;
      block(0,Y,7*j,w,7,3.6,'#773d35',1.19);
      block(0,Y+7,7*j,w*1.22,.64,3.6,'#ffcb78');
      for(const d of [-1,1])orb(d*w*1.13,Y+3,7*j,1.2,1.45,1.45,'#ffda66',7,4)
    }
    for(const j of [-1,0,1]){
      const Z=j*21,H=49-9*Math.abs(j);
      rod([0,6,Z],[0,H,Z],.83,dark);
      for(let k=0;k<2;k++){
        const Y=H-4-13*k,w=10+4*k;rod([-w,Y,Z],[w,Y,Z],.49,gold);
        for(let m=-4;m<4;m++){
          const p=(u,v)=>[u*w/4,Y-v*11,Z+v*4+3*cos(u*.39)];
          quad(p(m,0),p(m+1,0),p(m+1,1),p(m,1),m%2?white:'#e1ba83')
        }
      }
      quad([0,H,Z],[0,H-4,Z],[2,H-3,Z-12],[2,H,Z-9],accent)
    }
    rod([0,9,28],[0,18,52],.9,gold)
  }else{
    orb(0,0,0,16,16,16,'#6b6bed',24,12);
    for(let j=0;j<24;j++){
      let a=j*TAU/24;orb(17*sin(a),0,17*cos(a),2,4,2,j%2?light:gold,6,4)
    }
    orb(0,0,0,12,19,12,white,12,8)
  }
 });
 place(body,x,y,z,turn,0,id===4?.045*sin(t):0);
 if(id===1)for(const d of [-1,1]){
   const wing=part('wing'+d,()=>{
    const root=[0,4,0];for(let j=0;j<6;j++){
     const p=i=>[d*(23+26*sin(.55*i)),13-2*i,19-i*9];
     const a=p(j),b=p(j+1);rod(root,a,.78,white);
     quad(root,a,[(a[0]+b[0])*.41,6-j,a[2]-4],b,j%2?light:'#7790ef')
    }
   });place(wing,x,y,z,turn,0,d*(.12+.36*sin(t*2)))
 }
 if(id===2)place(part('hammer',()=>{
   block(0,0,0,13,5,9,'#403a53');block(0,-5,0,14,1,10,light);
   for(const d of [-1,1])block(d*8,13,0,2,13,2,gold)
 }),x,y+scale*(9+14*(.5+.5*cos(t*2.4))),z,turn);
 if(id===5)for(let j=0;j<3;j++){
   const ring=part('orbit'+j,()=>{
    const p=i=>[(24+j*6)*sin(i*TAU/48),0,(24+j*6)*cos(i*TAU/48)];
    for(let i=0;i<48;i++)rod(p(i),p(i+1),.54,i%6?light:white);
    orb(...p(0),4,4,4,[white,gold,accent][j],10,6)
   });place(ring,x,y,z,t*(.32+j*.16),.65+j*.84,j*.61)
 }
}

const sprayColors=[null,[.47,.85,1],[1,.32,.055],[1,.43,.73],[.13,.9,.88],[.62,.35,1]];
function livingCourt(model,k,t){
 const id=W.site,clock=W.time,[,dark,ice,cream,red,trim]=worldStyles[id],low=adaptiveLow||!detail;
 stadiumIcon(model,id,t,0,51+2*sin(t),0,t*.19);
 const part=(name,fn)=>model('district/'+id+'/'+name,fn);
 place(part('entries',()=>{
   for(let side=0;side<4;side++){
    const slab=(u,y,r,w,h,l,c)=>block(...standPoint(side,u,y,r),side%2?l:w,h,side%2?w:l,c);
    const u=side%2?86:-86;
    slab(u,6,205,13,6,.55,'#11162f');
    for(let j=0;j<3;j++){
     const R=204-j*.55;
     slab(u,10+j*1.5,R,9+2*j,.65,.35,j===1?dark:ice);
     for(const d of [-1,1])slab(u+d*(9+2*j),5+j*.75,R,.7,5+j*.75,.35,j===1?red:trim)
    }
    for(const d of [-1,1])for(let j=0;j<4;j++){
      const h=d*(36+j*37);
      slab(h,39,227,.28,13,.28,cream);
      slab(h+4,48,227,4,3,.18,j%2?red:trim);
      slab(h+4,48,226.6,4,.55,.14,ice)
    }
   }
 }));
 const ring=(x,z,r,c,y=.19)=>place(part('ring'+c+r,()=>{
   for(let j=0;j<24;j++){
    const p=(a,l)=>[sin(a*TAU/24)*l,0,cos(a*TAU/24)*l];
    quad(p(j,r),p(j+.8,r),p(j+.8,r-1.2),p(j,r-1.2),c)
   }
 }),x,y,z,t*.48);
 for(const g of venueLocks(id,clock)){
   const z=g.z,alert=g.warn?'#ffc538':g.solid?red:'#63ffb6';
   place(part('door'+alert,()=>{
     for(const d of [-1,1]){
       block(d*11,.16,0,.65,.08,5,alert);
       block(0,.16,d*4,10,.07,.25,alert)
     }
   }),0,0,z);
   if(g.opening<1)place(part('gate',()=>{
     if(id===1){
       for(let j=-4;j<=4;j++){
        const h=2.6+.38*cos(j*3);
        block(j*2.17,h,0,1.35,h,1,j%2?ice:'#52abea',.66);
        block(j*2.17,2*h,0,.92,.52,.65,cream,.03)
       }
     }else{
       for(let j=-6;j<=6;j++)block(j*1.5,3,0,.28,3,.28,red);
       for(let j=0;j<3;j++)block(0,.3+2.68*j,0,10,.28,.64,j===2?trim:red);
       orb(0,3,0,2,2,1,cream)
     }
   }),0,-6*g.opening,z)
 }
 for(let j=0;j<2;j++){
   const d=j?1:-1,b=venueBeat(id,j,clock);
   if(id===1){
     place(part('falls',()=>{
       for(let n=-8;n<=8;n++){
         const h=21+4*cos(n*3);
         block(n*1.9,h/2,0,1.28,h/2,1.8,n%2?ice:'#78acef',.76);
         block(n*1.9,h,0,1.2,2,2,cream,.2)
       }
     }),d*98.2,0,-36*d,Math.PI/2)
   }
   if(id===2){
     const x=d*90;
     ring(x,0,9,b.live?'#ff3620':b.warn?'#fff230':trim);
     place(part('vent',()=>{
       for(let n=-4;n<=4;n++)block(n*1.7,.09,0,.46,.06,Math.sqrt(63-n*n*2.89),dark)
     }),x,0,0);
     if(b.live)place(part('jet',()=>{
       for(let n=0;n<11;n++){
         const h=5+4*cos(n*2);
         block(sin(n*2.4)*4,h,cos(n*2.4)*4,1.6,h,1.6,n%2?'#ff5b29':'#ffdf48',.04)
       }
     }),x,-1+sin(10*t),0,t*2)
   }
   if(id===3){
     const x=86*d;
     place(part('pond',()=>{
       orb(0,0,0,29,.4,30,'#16979b',32,5);
       orb(0,3,0,5,4,5,trim);orb(0,7,0,8,1,8,cream)
     }),x,6.1,0);
     place(part('koi',()=>{
       for(let n=0;n<5;n++){
         const z=(n%2?18:24)*cos(n*1.26),x=(n%2?18:24)*sin(n*1.26);
         orb(x,0,z,2.1,.47,1,cream,8,4);orb(x,.18,z,1,.44,1,'#ff6331',7,4)
       }
     }),x,6.55,0,t*.43)
   }
   if(id===4){
     const x=82*d,h=b.lift*60;
     gl.uniform1f(u.bridgeRise,b.lift);
     place(part('span',()=>{
       const c=[[20,10],[-20,10],[-20,-10],[20,-10]];
       for(let n=0;n<4;n++){
        const p=(i,u)=>[c[i%4][0]*u,.075+6*(1-u),c[i%4][1]*u];
        for(let i=0;i<10;i++){
          const u=i/10,v=u+.1;
          quad(p(n,u),p(n,v),p(n+1,v),p(n+1,u),i===9?'#efb84d':i%2?'#99513a':'#b87149')
        }
       }
     }),x,0,0);
     gl.uniform1f(u.bridgeRise,1);
     if(b.warn||h)ring(x,0,5,b.warn?'#ffd638':ice,.28+h*.1);
     place(part('crane',()=>{
       block(0,0,0,19,1.3,1.5,trim);
       block(-13,-2,0,4,3,3,dark);
       for(const side of [-1,1])coachRod([0,9,0],[side*18,1,0],.38,cream);
       block(17,-6,0,.25,6,.25,dark);
       block(17,-13,0,4,2,3,red)
     }),107*d,35,48*d,t*.37+j*Math.PI);
     place(part('mast',()=>block(0,22,0,1.7,13,1.7,trim)),107*d,0,48*d)
   }
 }
 if(id===5)for(const p of arenaDeck.zones){
   ring(p.x,p.z,14,ice);
   if(!low)ring(p.x,p.z,10,red,.25+1.3*(1+sin(t*3)))
 }
}
function stadiumAir(k,t,low){
 const id=W.site,c=sprayColors[id],white=[1,.9,.58],steam=id===2?[venueBeat(id,0,W.time).live,venueBeat(id,1,W.time).live]:null;
 if(weatherOn)for(let j=0;j<(low?26:98);j++){
   const x=j*23.71+t*(id===5?32:2.4),z=j*47.69+3*cos(t+j),y=(j*1.7+t*(id===2?5:-3))%30;
   const X=x-140*Math.round((x-k.x)/140),Z=z-140*Math.round((z-k.z)/140),Y=id===5?68+16*sin(j):((y+30)%30);
   const a=lim((70-Math.hypot(X-k.x,Z-k.z))/16,0,1);
   if(a)wakeStroke([X,Y,Z],[X+(id===5?8:.22),Y+(id===4?1:.32),Z+.11],id===3?.19:.1,c,a*.83)
 }
 if(id===3||id===1||id===2)for(const d of [-1,1])for(let n=0;n<(low?8:22);n++){
   const a=n*2.4,q=(t*.65+n*.394)%1,b=q+.08;
   if(id===3){
    const p=u=>[86*d+sin(a)*u*17,14+22*u-30*u*u,cos(a)*u*17];
    wakeStroke(p(q),p(b),.22,[.44,.96,1],.84)
   }else if(id===1){
    const x=d*(99.5+sin(a)*.4),z=-36*d+15*cos(a);
    wakeStroke([x,26-24*q,z],[x,26-24*b,z],.27,c,.6)
   }else{
    const x=d*90+sin(a)*6,z=cos(a)*6;
    if(steam[d>0?1:0])wakeStroke([x,q*24,z],[x+.7,b*24,z],.35,white,1-q)
   }
 }
 const left=BATTLE_SECONDS-W.time;
 if(left<=60&&left>=0)for(let j=0;j<(low?2:6);j++){
   const cycle=t/3+Math.max(0,15-left)*.24+j*.37,q=cycle-Math.floor(cycle),a=Math.floor(cycle)*2.4+j*1.83;
   const p=(v,r)=>[198*sin(a)+r*cos(v),57+44*r/30*sin(v)-27*q*q,198*cos(a)+r*sin(v*.5)];
   for(let i=0;i<20;i++)wakeStroke(p(i*TAU/20,q*26),p(i*TAU/20,q*30),.45,i%2?c:white,1-q)
 }
}
function leagueScene(model,k,t){
 if(W.bowl){
  if(W.site){place(model('landmarks'+W.site,()=>districtArt(arenaDeck,W.site)));districtMotion(model,W.site,t);worldPageant(model,W.site,t);livingCourt(model,k,t)}
  const marker=(p,y,r,c)=>place(model('halo'+r+c,()=>{
   for(let i=0;i<40;i++){const a=i*TAU/40,v=(u,d)=>[sin(u)*d,0,cos(u)*d];quad(v(a,r),v(a+.14,r),v(a+.14,r-1.4),v(a,r-1.4),c)}
  }),p.x,y+.16,p.z,t*.3);
  if(W.rule===3)for(let i=0;i<2;i++){
   const c=i?'#62deff':'#ffb72f',p=W.k[W.flags[i]]||flagHomes[i];
   marker(flagHomes[i],0,10,c);
   place(model('flag'+i,()=>{block(0,4,0,.1,4,.1,'#fffbee');block(1.9,6.6,0,1.9,1.3,.12,c);orb(0,8.3,0,.38,.38,.38,c)}),p.x,p.battleY,p.z,t*.72)
  }
  if(W.rule===4)marker({x:0,z:0},arenaDeck.danceY(0,0),26,'#ffcf49');
  if(W.rule===6){
   const boss=W.k[11];
   if(!boss.down)place(model('raid-titan',()=>{
    const start=mesh.length;GPScenery.geometry('guardian-4',{block,orb,quad});
    for(let i=start;i<mesh.length;i+=9)for(let j=0;j<3;j++)mesh[i+j]*=.105
   }),boss.x,boss.battleY+4,boss.z,boss.h+Math.PI);
   if(W.strike)marker(W.strike,W.strike.y,13,'#ff5538')
  }
  return
 }
 if(W.time<0&&detail)for(const side of [-1,1])for(let i=0;i<4;i++){
  const p=path[N-1-i*3],v=offset(p,side*(13.25*p.width+1.8));
  place(model('crew'+i,()=>{
   const c=paints[i],black='#151e39';
   block(0,.94,0,.37,.49,.32,c);orb(0,1.82,0,.55,.55,.52,c);block(0,1.85,.42,.42,.18,.13,black);
   for(let s of [-1,1]){block(s*.21,.32,0,.13,.32,.16,black);block(s*.34,2.31,0,.18,.21,.16,c,.08);block(s*.53,1.23,0,.14,.33,.14,'#ffe7b9')}
   block(.58,2.06,0,.035,.62,.035,black);block(.94,2.52,0,.38,.27,.04,c)
  }),v.x,height(v.x,v.z),v.z,p.h-side*1.57,0,.12*sin(t*6+i))
 }
 if(loopStage&&Math.abs(trackIndex(k.q)-loopStage.first)<145){
 const lap=Math.floor(k.q/N);
 for(const f of [.035,.355,.675]){
 const q=lap*N+loopStage.first+(loopStage.end-loopStage.first)*f+13;
 const m=loopMark(q,0);
 if(dist(k,m)>185)continue;
 const hit=W.scars?.find(s=>s.broken&&Math.abs(s.q-q)<11&&s.until>W.time);
 for(const sign of [-1,1]){
 const side=sign*(path[trackIndex(Math.floor(q))].width*13.5+1.8),v=loopMark(q,side);
 const broken=hit&&sign===(Math.sign(hit.lane)||1),age=broken?4+W.time-hit.until:0;
 const ink=sentinels[W.id][1];
 for(let i=0;i<3;i++){
 const collapse=broken?ease01(age/.62):0;
 place(model('beacon'+i+ink,()=>block(0,0,0,.69,.87,.7,i===1?'#202b51':ink,.87)),v.x+sign*cos(v.h)*i*collapse,v.y+.84+1.76*i*(1-collapse),v.z-sign*sin(v.h)*i*collapse,v.h,v.pitch,sign*collapse*(1+i))
 }
 }
 }
 }
 for(const m of W.scars||[]){
  const age=W.time-m.until+4;if(age<0||age>4||Math.abs(k.q-m.q)>30)continue;
  const p=loopMark(m.q,m.lane),ink=sentinels[W.id][1];
  place(model('scar'+W.id,()=>{
   orb(0,.13,0,2.65,.09,4.4,ink,14,3);
   for(let j=0;j<9;j++)block(1.9*sin(j*2.4),.24,3*cos(j*2.4),.18,.13+(.4+j*.06)*(W.id===6?1:.22),.19,'#fff7dc',.09)
  }),p.x,p.y,p.z,p.h,p.pitch);
  if(m.broken&&age<1.3&&t)for(let j=0;j<8;j++){
   const f=age/1.3,d=sin(j*4)*9*f;
   place(model('shard'+W.id,()=>block(0,0,0,.23,.52,.29,ink,.3)),p.x+d*cos(p.h),p.y+18*f*(1-f),p.z-d*sin(p.h),t*5,t*7,j)
  }
 }
}
function render(k,w,h){
 if(lost||gl?.isContextLost()){render.problem='Restoring WebGL';return false}
 if(dead)return false;
 try{
 if(!gl){
   init();
   if(!gl){dead=true;canvas.hidden=true;return false}
 }
 bindPaint();
 if(!liveryReady&&ready){
   gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,liveryMap);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sprites);
   gl.activeTexture(gl.TEXTURE0);liveryReady=true
 }
 if(!W.bowl&&!shopUploaded&&shopAtlas.naturalWidth){gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,shopTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,shopAtlas);filterSurface();if(!(shopAtlas.naturalWidth&(shopAtlas.naturalWidth-1))&&!(shopAtlas.naturalHeight&(shopAtlas.naturalHeight-1))){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else{gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}gl.activeTexture(gl.TEXTURE0);shopUploaded=true}if((hallVenue!==(W.bowl?(W.site?13:12):W.id)||!W.bowl&&uploadedFans!==fanArtVersion||uploadedTeams!==teamRevision||!hallReady||hallReady===1&&heroes.naturalWidth||W.bowl&&!stadiumArtUploaded&&stadiumAudienceArt.naturalWidth)&&halls.naturalWidth){let c=document.createElement('canvas');c.width=2048;c.height=2048;c.getContext('2d').drawImage(halls,0,0,1024,1024);if(heroes.naturalWidth)c.getContext('2d').drawImage(heroes,0,1024,1024,1024);if(W.bowl){if(stadiumAudienceArt.naturalWidth)c.getContext('2d').drawImage(stadiumAudienceArt,1024,0,1024,512);if(W.site){const g=c.getContext('2d');for(let d=0;d<8;d++)g.drawImage(supporterCard(d),d%4*256,1216+(d>>2)*256)}if(!W.site)for(let i=0;i<4;i++)c.getContext('2d').drawImage(stadiumHub(i),1024+i%2*512,1024+Math.floor(i/2)*256);if(!W.site)for(let i=0;i<4;i++)c.getContext('2d').drawImage(stadiumSection(i),1024+i%2*512,1536+Math.floor(i/2)*256);}else drawCircuitSigns(c.getContext("2d"),W.id);hallVenue=W.bowl?(W.site?13:12):W.id;uploadedFans=fanArtVersion;uploadedTeams=teamRevision;stadiumArtUploaded=!!stadiumAudienceArt.naturalWidth;gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,hallTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.activeTexture(gl.TEXTURE0);hallReady=heroes.naturalWidth?2:1}if(uploaded!==artCanvas){if(artCanvas)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,artCanvas);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);uploaded=artCanvas}if(gl.isContextLost()){render.problem='Restoring WebGL';return false}if(canvas.hidden)canvas.hidden=false;
 let now=performance.now(),dt=lim((now-time)/1000,.001,.08);time=now;
 if(lastPath!==path){sceneValidated=false;adaptiveLow=gpAppleTouch||detail===0||navigator.deviceMemory<=2;avg=16;frameCount=0;scale=adaptiveLow?.82:1;underLoad=spareTime=resizeWait=0;if(W.bowl&&W.site)bindVenue(W.site);else materialVenue=0;if(!W.bowl)floorTextures.forEach((texture,i)=>{
   gl.activeTexture(gl.TEXTURE5+i);gl.bindTexture(gl.TEXTURE_2D,texture);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i===2?terrainTile(W.id):floorTile(W.id,!!i));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
   filterSurface();gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
 });gl.activeTexture(gl.TEXTURE0);const haze=W.bowl&&W.site?['','#94cfee','#ac6056','#e9a1c5','#73bed8','#4c3888'][W.site]:cityColors[W.bowl?12:W.id][3];gl.uniform3fv(u.haze,[1,3,5].map(i=>parseInt(haze.slice(i,i+2),16)/255));for(let b of buffers)gl.deleteBuffer(b);buffers=[];wakeHistory.length=0;wakeBuffer=gl.createBuffer();buffers.push(wakeBuffer);gl.bindBuffer(gl.ARRAY_BUFFER,wakeBuffer);gl.bufferData(gl.ARRAY_BUFFER,wakeData.byteLength,gl.DYNAMIC_DRAW);comicBuffer=null;stadiumBeamBuffer=null;stadiumMaterialsUploaded=false;models.clear();dance.warmed=false;road=make(build);buildPatches();buildShow();lastPath=path;updateStadiumBoard.event=null;updateStadiumBoard.last=-1;stadiumBoardFrame=-1;wheelSpin=[];farModels=[];arenaPitch=[];arenaEye=null;chaseBoost=landed=0;wasFlying=false;camPitch=0;heading=k.h;let id=W.bowl?8:W.id;sky.style.backgroundPosition=(id%3*50)+'% '+Math.floor(id/3)*100/3+'%';$('play').style.background=colors[id];}
 tuneResolution(dt);
 const renderQuality=adaptiveLow||detail===0?'performance':'full';if($('play').dataset.renderQuality!==renderQuality)$('play').dataset.renderQuality=renderQuality;
 const targetDpr=Math.max(devicePixelRatio||1,[1,1,1.12,1.25][detail]);
 const renderDpr=Math.min(targetDpr,gpAppleTouch&&detail<2?Math.sqrt(720000/(w*h)):Infinity,[1,1.45,1.85,2.4][detail],Math.sqrt([490000,890000,1580000,2460000][detail]/(w*h)));
 const ratio=renderDpr*(photo?1:scale),X=Math.max(1,Math.round(w*ratio)),Y=Math.max(1,Math.round(h*ratio));
 if(canvas.width!==X||canvas.height!==Y){canvas.width=X;canvas.height=Y}gl.viewport(0,0,X,Y);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 let follow=1-Math.exp(-dt*10),baseH=chassisBearing(k);
 const viewH=k.railT==null||k.fall?k.h+k.slide*.47:baseH+wrap(k.h+k.slide*.47-baseH)*cos(bankOf(k))*cos(poseRoad(k).pitch);
 const tourBend=photo&&photo.tour>=0?courseTurns[photo.tour]:null;
 if(!tourBend)heading+=wrap(viewH-heading)*follow;
const speed=lim(k.v/MAX,0,1),subdued=calm()||!!photo,intro=subdued?0:lim((-W.time-START_COUNT)/GRID_INTRO,0,1),travel=intro*intro*(3-2*intro),cut=replay&&!subdued?lim((W.time-film[0].time)/Math.max(.01,film[film.length-1].time-film[0].time),0,1):0,
 orbit=replay&&replay.view? [0,0,1.32,Math.PI][replay.view]:photo?photo.angle:replay&&!subdued?(cut<.52?-.65+.8*cut:2.93-.88*cut):1.28*sin(intro*Math.PI)*travel*(W.id%2?-1:1);
 if(W.bowl&&!W.site&&!stadiumMaterialsUploaded&&stadiumMaterialsArt.naturalWidth){gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,floorTextures[0]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,stadiumAtlas());gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);for(const [unit,texture,index] of [[7,floorTextures[2],4],[6,floorTextures[1],5]]){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,stadiumTile(index));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);}gl.activeTexture(gl.TEXTURE0);stadiumMaterialsUploaded=true;}
 const wet=weatherOn&&[8,9].includes(W.id)&&!W.bowl, mist=weatherOn&&[2,3,5,6,8,10].includes(W.id);
 gl.uniform3f(u.climate,W.bowl&&detail&&!adaptiveLow&&(W.site===4||W.site===1)?.65:wet?.28+.72*raceWeather():0,mist?.84:0,subdued?0:W.time%90);
 const [half,rear,front]=runningGear[k.c];
 gl.uniform2f(u.tirePair,half,k.air||k.fall||hopHeight(k)>.06?-10:(front-rear)/2);
 gl.uniform4f(u.driver,k.x,height(k.x,k.z)+poseRoad(k).y,k.z,k.h);
 gl.uniform1f(u.exhaustHeat,k.c===6&&!subdued&&!k.air?Math.min(1,Math.abs(k.v)/80+(k.boost?.4:0)):0);
 chaseBoost+=(lim(k.boost*3,0,1)-chaseBoost)*(1-Math.exp(-dt*8));
 if(wasFlying&&!k.air)landed=.28;wasFlying=!!k.air;landed=Math.max(0,landed-dt);
 // Frame the giant beneath the controls while the chassis stays anchored.
 const approach=loopStage?loopStage.first-trackIndex(k.q)-segment(k).t:99;
 const liftView=approach>0&&approach<17&&!k.air&&!photo&&!replay&&k.cutT==null?
   Math.min(1,(17-approach)/6,approach/3):0;
 const runner=!W.bowl&&!photo&&!replay&&loopStage?.run&&k.q>=loopStage.end&&trackIndex(k.q)>=loopStage.end?pursuitFrame():null;
 const chaseView=runner&&!k.air&&!stunt(segment(k).a)?runner.weight*ease01((1.23-Math.abs(wrap(angle(k,runner)-heading)))/.61):0;
 const spread=liftView&&loopStage.site?liftView*lim((720-dist(k,loopStage.site))/1040+.055,0,.285):0;
 // Ramp out of the wider framing before touchdown. Keep photo mode independent.
 const glideFrame=k.air===2&&!replay&&!subdued?lim(Math.min((19-k.vy)/6,k.airY/12),0,1):0;
 const glideEase=glideFrame*glideFrame*(3-2*glideFrame);
 const extraBack=glideEase*lim(1.8*h/w,1.55,3.4);
 const shake=subdued?0:W.bowl?(k.stun?.016:0)+(k.boost?.0035:0)+comicShake(k):(runner&&!runner.fly&&runner.lift<4?.003*Math.max(0,cos(runner.phase*2))**12:0)+(approach>0&&approach<19&&!W.trial?.012*Math.max(0,cos(W.time*6))**12:0)+.007*ease01((k.stun||0)/.16)+.002*chaseBoost+.011*ease01(1-(W.time-(k.scrapeAt??-10))/.26),
   view=(tourBend?angle(k,tourBend.fans[3]):heading)+orbit+shake*sin(W.time*(W.bowl?69:29));
 let sn=sin(view),cs=cos(view),g=grade(k.x,k.z,view),back=photo?photo.distance:7.3+(!subdued&&!W.bowl?.56*speed*speed:0)+extraBack+travel*18+(replay&&!subdued?(cut<.52?2:-1.4):0),F=Math.min(h*.84,w*.93)*(1-spread-.135*chaseView)*(subdued?1:1-.093*speed*speed-.055*chaseBoost),high=(photo?photo.lift:h*(.34-.088*glideEase)*back/F+travel*3.1)-(subdued?0:(W.bowl?landed*sin(landed*21):.094*ease01(landed/.28)*sin(Math.PI*(1-landed/.28))));
 let own=displayPose(k),desired=(k.air?-.105:own.pitch)+g*cos(own.pitch);
 if(!W.bowl&&k.air){
   // Look down the flight path, then ease toward the landing surface.
   const lift=lim((k.airY||0)/16,0,1),descent=lim(-(k.vy||0)/30,0,1);
   desired=g*(1-.58*lift)-lift*(.07+.092*descent);
 }
 if(liftView&&loopStage.site){
   const a=loopStage.site;
   const frame=Math.atan2(a.y+height(a.x,a.z)+a.size*.31-height(k.x,k.z),Math.max(1,dist(k,a)*Math.max(.67,cos(angle(k,a)-view))))-.17;
   desired+=liftView*lim(frame-desired,0,.43)
 }
 if(chaseView){
   const elevation=Math.atan2(runner.y+runner.size*.35+height(runner.x,runner.z)-height(k.x,k.z),Math.max(1,dist(k,runner)));
   desired+=chaseView*lim(elevation-.43,.052,.168)
 }
 let photoPitch=-.09;
 if(tourBend){
  const o=tourBend.fans[3],y=height(o.edge.x,o.edge.z)+o.rise;
  photoPitch=Math.atan2(y+5-height(k.x,k.z)-own.y-high,dist(k,o)+back)-.08;
  F*=.83
 }
 if(!tourBend)camPitch+=wrap(desired-camPitch)*(1-Math.exp(-dt*(segment(k).a.type==="loop"?29:11)));let pitch=wrap(photo?photoPitch:camPitch*(1-travel)-travel*.78),co=cos(pitch),si=sin(pitch),roll=bankOf(k),side=-high*sin(roll);high*=cos(roll);let behind=back*co+high*si;gl.uniform2f(u.horizon,cos(roll),sin(roll));
 const targetY=height(k.x,k.z)+own.y+(photo?hopHeight(k):0);
 fxCamera={x:k.x-sn*behind+cs*side,y:targetY+high*co-back*si,z:k.z-cs*behind-sn*side,sn,cs,si,co,F,roll};
 if(W.bowl&&!photo){
   const target={x:k.x,y:targetY+1.35,z:k.z},original={...fxCamera};
   arenaEye=followArenaEye(target,original,arenaEye,dt);
   const clear=arenaEye.eye;
   Object.assign(fxCamera,clear);
   const oldBack=Math.max(.1,Math.hypot(original.x-target.x,original.z-target.z)),newBack=Math.max(.1,Math.hypot(fxCamera.x-target.x,fxCamera.z-target.z)),aim=Math.atan2(target.x-fxCamera.x,target.z-fxCamera.z),tilt=pitch-(Math.atan2(fxCamera.y-target.y,newBack)-Math.atan2(original.y-target.y,oldBack));
   sn=sin(aim);cs=cos(aim);si=sin(tilt);co=cos(tilt);
   F*=Math.min(1,Math.hypot(newBack,fxCamera.y-target.y)/Math.hypot(oldBack,original.y-target.y));
   Object.assign(fxCamera,{sn,cs,si,co,F});
   const clearance=clear.fraction.toFixed(3);
   if($('play').dataset.cameraClearance!==clearance)$('play').dataset.cameraClearance=clearance;
 }else arenaEye=null;
 // Frame the full grid and overhead title before the lights change, then
 // settle behind the player's row. Keep the quiet and photo views fixed.
 let gridView=0;
 if(!W.bowl&&!subdued&&!replay&&W.time<.4){
   const p=path[0],s=sin(p.h),c=cos(p.h),u=lim((.4-W.time)/1.7,0,1);
   gridView=u*u*(3-2*u);
   const long=(k.x-p.x)*s+(k.z-p.z)*c,side=(k.x-p.x)*c-(k.z-p.z)*s;
   const wide=lim(1.7*h/w,1,1.62),reach=26*wide+travel*47-9*Math.sin(travel*Math.PI);
   const shift=side*.25*(1-travel)+(travel*13+7*Math.sin(travel*Math.PI))*(W.id%2?-1:1);
   const x=p.x+s*(long-reach)+c*shift,z=p.z+c*(long-reach)-s*shift;
   const y=height(k.x,k.z)+7.4+travel*15-6*Math.sin(travel*Math.PI);
   const pan=view+wrap(p.h-Math.atan2(shift,reach-long)-view)*gridView;
   const tilt=pitch+wrap(-.025-travel*.155-pitch)*gridView;
   sn=sin(pan);cs=cos(pan);si=sin(tilt);co=cos(tilt);
   F+=(Math.min(h*.79,w*.66)-F)*gridView;
   Object.assign(fxCamera,{x:fxCamera.x+(x-fxCamera.x)*gridView,y:fxCamera.y+(y-fxCamera.y)*gridView,z:fxCamera.z+(z-fxCamera.z)*gridView,sn,cs,si,co,F});
 }
 // Reveal the mirror globe above the decks, then cut back before the grid countdown.
 if(W.bowl&&!subdued&&!photo&&W.time< -START_COUNT-.75){
   const progress=lim((W.time+START_COUNT+GRID_INTRO)/(GRID_INTRO-.75),0,1);
   const theta=W.site?W.site*1.21+.86*progress:.46+.66*progress,r=W.site?113-32*progress:64+25*progress;
   sn=sin(theta);cs=cos(theta);si=W.site?-.02-.27*progress:-.19-.18*progress;co=Math.sqrt(1-si*si);
   F=Math.min(h*.89,w*.79);
   Object.assign(fxCamera,{x:-sn*r,y:46+progress*5,z:-cs*r,sn,cs,si,co,F,roll:0});
   gl.uniform2f(u.horizon,1,0);
 }
 gl.uniform3f(u.eye,fxCamera.x,fxCamera.y,fxCamera.z);gl.uniform4f(u.cam,cs,sn,si,co);gl.uniform2f(u.lens,2*F/w,2*F/h);
 setViewBounds(w,h);if(!skyPass){try{skyPass=createSkyPass(gl)}catch(err){console.warn('Sky shader unavailable',err);gl.useProgram(program);skyPass=()=>false}}const hasSky=skyPass(fxCamera,w,h,program);if(!hasSky)vista(k,w,h,fxCamera);
 const setting=W.bowl?12:W.id,day=subdued?0:Math.max(0,W.time)*.014,az=(W.bowl?venueSky(W.site):setting)*2.4+day;
 const tint=W.site?parseInt(siteInk[W.site].slice(1),16):[0xffd8aa,0xffdfe2,0xeaffff,0xc9c0ff,0xffb880,0xffe5bf,0xc2ebff,0xd4ffc0,0xbad3ee,0xd4baff,0xfff6db,0xc5caff,W.bowl&&W.time<240?0xbdd7ff:0xffdb94][setting];
 const sunY=[.48,.86,1.3,.61,.36,1.5,.69,.55,.76,.38,.97,.43,1.1][W.bowl?venueSky(W.site):setting];
 gl.uniform1f(u.arenaMode,W.bowl?(W.site?W.site+1:1):0);
 if(W.bowl)comicLighting(k,subdued);
 else gl.uniform4f(u.stadiumPulse,liftAt(W.id,.5,W.time),0,0,0);
 gl.uniform3f(u.keyLight,cos(az),sunY+.1*sin(day),sin(az));
 gl.uniform3fv(u.gradeColor,[16,8,0].map(n=>(!W.bowl&&weatherOn&&!subdued?.58+.03*cos(W.time*.27+W.id*1.7):.61)+(W.site&&!subdued?.08*ease01((W.time-BATTLE_SECONDS+60)/60):0)+.45*((tint>>n)&255)/255));
 const shadowData=new Float32Array(16);
 if(runner){
   const a=angle(k,runner),d=dist(k,runner),length=Math.min(d,runner.size*1.47);
   const s=W.volley,age=s&&s.result!=='Miss'?W.time-s.time:99;
   const body=chaseRig(W.id,runner,age,s?.bearing??runner.face,W.time);
   const joints=typeof GuardianWorkshop!=='undefined'&&!adaptiveLow&&detail?GuardianWorkshop.silhouette?.(W.id,runner,body.yaw,subdued?0:W.time,age,height):null;
   gl.uniform4f(u.castArms,joints?.[0]||0,joints?.[1]||0,joints?.[2]||0,joints?.[3]||0);
   gl.uniform4f(u.castFeet,joints?.[4]||0,joints?.[5]||0,joints?.[6]||0,joints?.[7]||0);
   gl.uniform4f(u.giantShadow,runner.x-sin(a)*length,runner.z-cos(a)*length,runner.weight*.33,runner.lift)
 }else gl.uniform4f(u.giantShadow,0,0,0,0);
 const pulse=W.volley;
 if(runner&&pulse&&pulse.result!=='Miss'&&W.time-pulse.time<pulse.flight+.66){
   const p=loopMark(pulse.q,pulse.lane),left=pulse.flight-W.time+pulse.time;
   gl.uniform4f(u.castGlow,p.x,p.y+3+Math.max(0,left)*48,p.z,(subdued?.12:.5)*ease01(1-Math.abs(left)/.66));
   gl.uniform4f(u.castInk,...giantColors[W.id],1)
 }else gl.uniform4f(u.castGlow,0,0,0,0);
 if(detail&& !W.bowl){
   const close=lots.filter(o=>dist(o,k)<118).sort((a,b)=>dist(a,k)-dist(b,k));
   for(let i=0;i<Math.min(close.length,4);i++){
     const o=close[i],fade=lim((Math.min(118,close[4]?dist(close[4],k):118)-dist(o,k))/16,0,1);
     shadowData.set([o.x,o.z,height(o.x,o.z)+(setting===9?40:17)+o.t%5*6,fade],4*i)
   }
 }
 gl.uniform4fv(u['casters[0]'],shadowData);
 gl.uniform3fv(u.spill,({3:[.21,.08,.55],4:[.64,.16,.02],7:[.07,.39,.23],9:[.09,.47,.67],11:[.19,.13,.5]})[setting]||[0,0,0]);
 const gallery=galleryLight(k);
 const tone=roadFinishes[setting%12][2];
 const lightColor=[1,3,5].map(i=>parseInt(tone.slice(i,i+2),16)/255);
 gl.uniform4f(u.cabin,...lightColor,gallery);
 gl.uniform1f(u.reflectionPower,hasSky&&detail&&!(W.bowl&&adaptiveLow)?1:0);
 const leanArena=W.bowl&&(adaptiveLow||!detail)&&!photo;
 const leanRace=!W.bowl&&!photo&&(adaptiveLow||!detail||gpAppleTouch&&detail===1);
 if(!leanArena&&!leanRace)skyTraffic(model);if(W.bowl&&!W.site)floorShow(leanArena);
 if(leanArena)gl.uniform1f(u.staticArena,1);
 drawCourse(k);
 if(leanArena)gl.uniform1f(u.staticArena,0);
 if(W.bowl){gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,shopTex);gl.activeTexture(gl.TEXTURE0)}
 if(W.bowl&&!W.site)floorReflections(k,model,leanArena);
 if(W.bowl)stadiumCrowd(model);drawSentinel(k,model,subdued?0:W.time);if(!leanArena)parade(k,model,subdued?0:Math.max(0,W.time));circuitShow(k,model);
 if(!leanArena)GPScenery.animated(venueScene,still.matches||$('subtle').checked?0:Math.max(0,W.time),height,(kind,x,y,z,h,roll)=>{
   if(Math.hypot(k.x-x,k.z-z)<330&&!outside(x,y,z,95))place(model('landmark-'+kind,()=>GPScenery.geometry(kind,{block,orb,quad})),x,y,z,h,0,roll);
 });
 if(!leanArena)for(const o of lots){
   const d=dist(o,k),limit=leanRace?240:[245,310,340,400][detail];
   if(d>=limit)continue;
   const t=lim((d-limit+80)/80,0,1),y=height(o.x,o.z)-110*t*t*(3-2*t);
   if(outside(o.x,y+24,o.z,58))continue;
   const simple=!W.bowl&&!photo&&d>(leanRace?93:204);
   place(model((simple?'farCity':'city')+o.t,()=>house(o.t,simple)),o.x,y,o.z,o.angle)
 }
 for(const p of patches){
   const {center,radius,group}=p;
   if(dist(center,k)>radius+(leanRace?164:240)||outside(center.x,height(center.x,center.z)+11,center.z,radius))continue;
   if(!p.m)p.m=make(()=>group.forEach(o=>{
     const first=mesh.length;sculpture(o);
     if(o.kind==='garden')for(let j=first;j<mesh.length;j+=9)if(mesh[j+1]>height(o.x,o.z)+2&&mesh[j+8]>=0)mesh[j+4]+=40
   }));
   if(runner&&!subdued&&dist(center,k)<180){
     const gust=.12*runner.weight*Math.pow(Math.max(0,cos(runner.phase*2-dist(center,k)*.013)),6);
     gl.uniform4f(u.stride,gust,-1,cos(runner.face),-sin(runner.face))
   }
   place(p.m);
   if(runner&&!subdued){
     gl.uniform4f(u.stride,0,0,0,0);
     if(!leanRace&&[1,2,6,7].includes(W.id)&&dist(center,k)<110){
       const phase=runner.phase*2-dist(center,k)*.013,fall=(phase/TAU+90)%1;
       if(fall<.55&&Math.floor(phase/TAU)%3===0){
         const tree=group.find(o=>o.kind==='garden');
         if(tree){
           const f=fall/.55,l=tree.size*5,dx=cos(runner.face)*f*l,dz=-sin(runner.face)*f*l;
           if(!p.branch)p.branch=make(()=>{
             block(0,0,0,1.3,.085,.085,'#734631',.64);
             for(let i=0;i<5;i++)orb(.36+i*.2,.2*sin(i*3),.15*cos(i*4),.25,.14,.19,gardens[W.id][1],6,3)
           });
           place(p.branch,tree.x+dx,height(tree.x,tree.z)+l*(1-f*f),tree.z+dz,runner.face,f*4,f*5)
         }
       }
     }
   }
 }
 function model(key,fn){if(!models.has(key))models.set(key,make(fn));return models.get(key)}
 if(!W.bowl&&loopStage?.site&&W.time<0&&!models.has("pursuit"+W.id+"-grip")){
   if(typeof GuardianWorkshop!=='undefined'){
     GuardianWorkshop.prepare(gl,W.id,0);
     if(detail&&!adaptiveLow){GuardianWorkshop.prepare(gl,W.id,1);if(!gpSmall){GuardianWorkshop.prepare(gl,W.id,2);if(detail===2)GuardianWorkshop.prepare(gl,W.id,3)}}
   }
   strideAssets(model,W.id,loopStage.site.size,sentinels[W.id][1])
 }
 if(W.bowl&&W.time<0&&!models.has('gear-28'))for(const id of armTypes)model('gear-'+id,()=>armMesh(id));
 leagueScene(model,k,subdued?0:W.time);
 function visible(a){let dx=a.x-k.x,dz=a.z-k.z;return (photo||intro||gridView||Math.abs(pitch)>.6||dx*sn+dz*cs> -5)&&dx*dx+dz*dz<170*170}
 function prop(a,type,h=0,dy=0){if(visible(a)||(type==='gate'&&dist(a,k)<300))place(model(type,()=>object(type)),a.x,height(a.x,a.z)+dy,a.z,h,grade(a.x,a.z,h),grade(a.x,a.z,h+Math.PI/2))}
 wakeSize=0;
 for(let a of W.k)if((a.end==null||a===k)&&visible(a)&&(!W.bowl||a===k||!outside(a.x,(a.battleY||0)+1,a.z,6))){let surfaceH=chassisBearing(a),yaw=wrap(a.h-surfaceH),far=distantKart(a,k),pose=displayPose(a),py=height(a.x,a.z)+pose.y,tilt=pose.pitch+grade(a.x,a.z,surfaceH)*cos(pose.pitch),
   roadRoll=bankOf(a)+grade(a.x,a.z,surfaceH+Math.PI/2),
   bodyRoll=roadRoll+(calm()||handling[a.c].roll>0?0:(a.lean||0)*handling[a.c].roll),
   spin=yaw+wallYaw(a),hop=hopHeight(a),lateral=-hop*sin(roadRoll),along=-hop*cos(roadRoll)*sin(tilt),
   px=a.x+lateral*cos(surfaceH)+along*sin(surfaceH),pz=a.z-lateral*sin(surfaceH)+along*cos(surfaceH),
   lifted=py+hop*cos(roadRoll)*cos(tilt);if(W.bowl){const old=arenaPitch[a.slot]??tilt;tilt=arenaPitch[a.slot]=old+wrap(tilt-old)*(1-Math.exp(-dt*14));}if(a.air===2){
     const sweep=wingSweep(a),gentle=calm();
     for(const side of [-1,1]){
       const pose=flightPose(a,side,gentle),yaw=spin+side*(sweep+pose.sweep),roll=bodyRoll+pose.bank;
       gl.uniform3f(u.wingFlex,pose.lift,pose.bend,pose.twist);
       place(model('wing/'+a.d+'/'+side,()=>wings(a.d,side)),px,lifted,pz,surfaceH,tilt,roll,yaw);
       if(subdued||photo)continue;
       // Match the vertex shader's hinge, bank and pitch before projecting the wake.
       const [span,y,z]=flexTip(wingTips[a.d],pose),x=span*side;
       const lateralTip=x*cos(yaw)+z*sin(yaw),v=z*cos(yaw)-x*sin(yaw);
       const across=lateralTip*cos(roll)-y*sin(roll),up=y*cos(roll)+lateralTip*sin(roll);
       const forward=v*cos(tilt)-up*sin(tilt);
       const tip={x:px+across*cos(surfaceH)+forward*sin(surfaceH),z:pz-across*sin(surfaceH)+forward*cos(surfaceH),y:lifted+up*cos(tilt)+v*sin(tilt)};
       (fxCamera.tips??=new Map()).set(a.slot*2+(side>0),tip)
     }
     gl.uniform3f(u.wingFlex,0,0,0)
   }
   if(!a.fall&&(W.bowl?(a!==k||a.air):a!==k&&detail&&dist(a,k)<50)){
 const shadowY=W.bowl&&a.air?arenaDeck.surface(a.x,a.z,py+.1).y:py;
 gl.enable(gl.BLEND);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);gl.blendColor(0,0,0,.38*(W.bowl?1:ease01((50-dist(a,k))/16)));gl.depthMask(false);
 place(model('shade',()=>orb(0,0,0,1.18,.01,1.87,'#0a1129',12,2)),a.x-.55*cos(az),shadowY+.046,a.z-.55*sin(az),surfaceH,W.bowl&&a.air?0:tilt,bankOf(a)+grade(a.x,a.z,surfaceH+Math.PI/2));
 gl.depthMask(true);gl.disable(gl.BLEND)
  }
 if(!W.bowl&&a.air&&!subdued&&a.spinAt!=null)spin+=(a.spinWay||1)*TAU*ease01((W.time-a.spinAt)/.44);
 if(W.bowl)lifted+=hoverLift(a);
  if(W.bowl&&!calm()){
   const age=W.time-a.hitAt,bounce=W.time-a.bounceAt;
   if(age>=0&&age<.82){
     const f=age/.82,r=TAU*f*f*(3-2*f);
     if(a.rollHit===1){bodyRoll+=r;lifted+=1.8*sin(f*Math.PI)}
     if(a.rollHit===2){spin+=r;tilt+=r;lifted+=2.1*sin(f*Math.PI)}
     if(a.rollHit===3)spin+=.42*sin(f*TAU)*(1-f);
   }
   if(a.castId===5&&W.time-a.castAt<.32&&W.time>=a.castAt)tilt+=.095*sin((W.time-a.castAt)*Math.PI/.32);
   if(a.down){bodyRoll+=.48;tilt-=.18;lifted-=.16}
   if(bounce>=0&&bounce<.5)lifted+=.24*sin(bounce*23)*Math.exp(-bounce*5);
   if(age>=0&&age<.44){lifted-=.18*sin(age*25)*Math.exp(-age*6);bodyRoll+=.12*sin(age*19)*Math.exp(-age*5)}
 }
 coachState(a,a===k,W.bowl,subdued);
 const deposit=W.bowl&&W.site&&!far&&!adaptiveLow&&detail&&(a.coating||0)>.02;const patina=!W.bowl&&!far&&detail&&((a.grime||0)>.08||a.scrapeAt>=0);const afflicted=giantTime(a)>0;
 if(afflicted){const left=giantTime(a);gl.uniform2f(u.residue,W.id+1,subdued?1:ease01((giantSeconds-left)/.38)*ease01(left/.48))}else if(deposit)gl.uniform2f(u.residue,[0,7,5,2,3,12][W.site],a.coating*.48);else if(patina)gl.uniform2f(u.residue,W.id===6?7:13,Math.min(.9,(a.grime||0)+(a.scrapeAt>=0?.38:0)));
 gl.uniform4f(u.kartAura,...(afflicted?giantColors[W.id]:vehicleThemes[a.c].ink),afflicted?.32:subdued?0:a.boost?1:a.shield?.58:a.charge?.36:0);
 if((a===k||wakeSize<54*2300)&&(!subdued||afflicted)&&!a.fall&&W.time>=0&&(a===k||dist(a,k)<(adaptiveLow||!detail?21:64)))chassisWake(a,a===k,px,lifted,pz,surfaceH,tilt,bodyRoll,spin,adaptiveLow||!detail||far||a!==k&&wakeSize>54*1050,subdued);
 const tier=photo?0:far?2:leanArena||leanRace?1:0;
 animateKart(a,dt,py,surfaceH,tilt,bodyRoll,spin);place(model((painted?'skin':'')+(a.hiddenPilot||0)+'/'+a.d+'-'+a.c+far+'v'+tier+(a===k?'p'+tour.paint+!!tour.special+kitKey(a.c):''),()=>playKart(a,far,a===k,tier)),px,lifted,pz,surfaceH,tilt,bodyRoll,spin);if(afflicted||patina||deposit)gl.uniform2f(u.residue,0,0);gl.uniform4f(u.kartAura,0,0,0,0);gl.uniform4f(u.motion,0,0,0,0);if(W.bowl&&(!far||dist(a,k)<32)){
   mounted(a,model,px,lifted,pz,surfaceH,tilt,bodyRoll,spin,far);
















 }if(a.assist&&!a.fall&&!a.air&&dist(a,k)<38){
   const phase=calm()?0:Math.max(0,W.time)*17%12,frame=Math.floor(phase);
   const blend=a===k&&!adaptiveLow&&detail?ease01(phase-frame):0;
   const strength=ease01((38-dist(a,k))/10);
   gl.enable(gl.BLEND);gl.depthMask(false);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE);
   for(let j=0;j<=(blend?1:0);j++){
     const index=(frame+j)%12,weight=(j?blend:1-blend)*strength;
     for(const glow of [1,0]){
       gl.blendColor(0,0,0,(glow?.15:.86)*weight);
       place(model('flux'+index+'-'+glow,()=>fluxMesh(index,glow)),px,lifted,pz,surfaceH,tilt,roadRoll,yaw)
     }
   }
   gl.depthMask(true);gl.disable(gl.BLEND)
 }
 if(W.bowl){if(a.boost||a.charge)prop(a,a.boost?'jet-'+(a.jet===8?8:0):'drift',a.h,pose.y);if(a.shield)prop(a,'shield',calm()?0:W.time,pose.y)}else{
   if(a.boost||a.charge){const type=a.boost?'jet-'+(a.jet===8?8:0):'drift';place(model(type,()=>object(type)),px,lifted,pz,surfaceH,tilt,bodyRoll,spin)}
   if(a.shield)place(model('shield',()=>object('shield')),px,lifted,pz,surfaceH,tilt,bodyRoll,spin+(subdued?0:W.time))
 }}
 const ph=ghostPose();
 if(ph&&visible(ph)){
   gl.enable(gl.BLEND);gl.blendColor(0,0,0,.32);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);
   place(model('ghost'+painted+ghostRun.d+'-'+ghostRun.c,()=>kart(ghostRun.d,ghostRun.c,false)),ph.x,ph.y+.05,ph.z,ph.h,ph.pitch,ph.roll);
   gl.disable(gl.BLEND)
 }
 if(W.bowl)for(const p of W.pits||[])if(visible(p))place(model('pit',()=>{orb(0,0,0,5,.035,5,'#302238',18,3);for(let j=0;j<14;j++)orb(4.65*sin(j*TAU/14),.04,4.65*cos(j*TAU/14),.54,.1,.51,'#db5c39',6,3)}),p.x,p.y+.04,p.z);
  boxes.forEach((a,i)=>{
 if(W.bowl&&!a.y&&supply(i)>=17&&visible(a)){
   const ice=supply(i)===18;
   place(model('surface'+ice,()=>{
     orb(0,0,0,10,.044,10,ice?'#95dcef':'#0876a7',24,4);
     for(let j=0;j<14;j++)orb(7*sin(j*4),.052,6*cos(j*3),.85,.013,.09,ice?'#e5ffff':'#4ae4ff',6,3)
   }),a.x,.05,a.z)
 }
   if(W.cool[i]>W.time){
     const dt=W.cool[i]-W.time,id=W.bowl?supply(i):0;
     if(W.bowl&&(id===14||id===15)&&dt>11.46&&!subdued&&visible(a)&&dist(k,a)<44){
       const f=(12-dt)/.54;
       for(const d of [-1,1])place(model('split-'+id,()=>{
         block(0,0,0,.46,.63,.77,id===14?'#135641':'#844323');
         for(const sign of [-1,1])block(0,sign*.55,0,.49,.056,.79,id===14?'#58ffa3':'#ffc659')
       }),a.x+d*(.5+1.55*f),a.y+1.38+sin(f*Math.PI)*.9-f*2.2,a.z,0,0,d*f*1.81)
     }
     return
   }
   if(!W.bowl){
     if(!visible(a))return;
     const close=dist(a,k)<(leanRace?34:69),t=subdued?0:W.time;
     const ease=subdued||!W.cool[i]?1:lim((W.time-W.cool[i])/.4,0,1);
     const lift=a.branch==null?deckLift(path[a.at]):0,y=lift+(a.y||0)+.22*sin(2.1*t+i)*(subdued?0:1)-1.2*(1-ease)**2;
     prop(a,close?'prize':'distantPrize',t*1.72+(subdued?0:i),y);
     if(close)prop(a,'prizeBase',a.h||0,lift+(a.y||0)+.05);
     return
   }
   if(dist(a,k)>(leanArena?75:115)||!visible(a)||outside(a.x,(a.y||0)+1.5,a.z,4))return;
   const restore=calm()||!W.cool[i]?1:lim((W.time-W.cool[i])/.5,0,1);
   station(supply(i),model,a.x,(a.y||0)-1.6*(1-restore)**2,a.z,calm()?0:W.time*1.7+i+4*(1-restore))
 });
 if(W.bowl)for(const p of W.drops)if(visible(p))station(p.id,model,p.x,p.y,p.z,calm()?0:-W.time*2);
 for(const s of W.shots){
   if(!W.bowl){prop(s,'pickup-'+s.i,s.h,s.y||0);continue}
   if(!visible(s))continue;
   if(s.i>=19){
     const ink=GPItemArt.colors[s.i];
     if(!s.field)place(model('device'+s.i,()=>{
       const r=s.i===24?.25:.48;
       orb(0,0,0,r,r,r*1.3,'#25304e',8,4);
       for(const d of [-1,1])orb(0,0,d*r*.45,r*1.08,r*1.08,.085,ink,8,3);
       for(let j=0;j<3+s.i%4;j++){
         const b=TAU*j/(3+s.i%4);
         orb(r*cos(b),r*sin(b),0,.095,.095,.33,ink,5,3)
       }
     }),s.x,s.y,s.z,s.h,0,subdued?0:W.time*6);
     continue
   }
   if(!subdued&&(s.i===3||s.i===8)&&!leanArena){
     const f=lim(s.age*6,0,1);
     for(const d of [-1,1]){
       const side=d*(.26+.36*f);
       place(model('fin'+s.i,()=>block(0,0,0,.27,.052,.34,s.i===3?'#52caff':'#ffb734',.41)),s.x+side*cos(s.h)-.62*sin(s.h),s.y,s.z-side*sin(s.h)-.62*cos(s.h),s.h,0,d*(1-f)*1.45)
     }
   }
   if(s.i===3&&s.effect===1)place(model('decoyTail',()=>{for(let j=0;j<6;j++)orb(0,0,-1.5-j*1.1,.38-j*.04,.38-j*.04,.76,j<3?'#fff698':'#ff732e',6,3)}),s.x,s.y,s.z,s.h);
   if(s.i===5&&s.effect===1){place(model('heavyShot',()=>orb(0,0,0,1,1,1,'#64ff90',10,6)),s.x,s.y,s.z);continue}
   if(s.i===9&&s.effect===2){place(model('oilPatch',()=>{orb(0,0,0,2.9,.045,1.9,'#201632',12,3);orb(.34,.04,.15,1.4,.015,.25,'#53427a',8,3)}),s.x,s.floor+.1,s.z,s.h);continue}
   if(s.i===9&&s.effect===3){place(model('flameWall',()=>{for(let j=-1;j<=1;j++)orb(j*.88,1.2,0,.63,j?1.65:2.4,.55,j?'#ff5c22':'#ffbb29',8,4)}),s.x,s.y,s.z,s.h);continue}
    if(s.i===2){place(model('armBolt',()=>{orb(0,0,0,.23,.23,.89,'#5bffff',7,4);orb(0,0,.74,.17,.17,.35,'#fffdd6',6,3)}),s.x,s.y,s.z,s.h);continue}
   const small=leanArena||dist(s,k)>45,base=(s.y||0)-.8;
   const spin=subdued?0:s.i===5?W.time*5:s.i===2?W.time*2:s.i===3?.13*sin(W.time*7):0;
   if(s.i===8||s.i===6||s.i===9){
     place(model('sky-ammo'+s.i,()=>{
       if(s.i===8){orb(0,0,0,.44,.44,1.21,'#ff6326',9,5);for(const d of [-1,1])block(d*.43,0,-.61,.19,.082,.37,'#243259',.48);block(0,0,.17,.414,.41,.15,'#fff8bd');orb(0,0,-1,.34,.34,.78,'#ffed66',7,4)}
       if(s.i===6){orb(0,0,0,.77,.77,.77,'#502c79',9,5);for(let j=0;j<10;j++)orb(.76*cos(j*TAU/10),0,.76*sin(j*TAU/10),.21,.14,.21,'#ff92ff',6,3);orb(0,.61,0,.38,.24,.38,'#fff3b5',8,4)}
       if(s.i===9)for(let n=0;n<5;n++)orb(sin(n*4)*.25,.13*n,-n*.62,.55-n*.06,.6-n*.05,.86,n<2?'#fff685':'#ff6328',6,4)
     }),s.x,s.y,s.z,s.h);continue
   }
   const y=s.i===4?base+.07:s.y;
   place(model('sky-shot-'+s.i+'-'+small,()=>GPItemArt.battleModel(s.i,{orb,quad},small)),s.x,y,s.z,s.h,0,spin);
 }if(!W.bowl){itemTrails(k,model);itemBursts(k,model)}if(W.bowl){comicPass(k,subdued);if(!W.site){stadiumLasers(model);leagueProjections(model)}}if(!W.bowl)for(let i=0;i<N;i++)if(feature(i))prop(featurePos(i),feature(i),path[i].h);
 if(W.bowl&&W.site&&!subdued)stadiumAir(k,Math.max(0,W.time),adaptiveLow||!detail);
 drawWakes();
 if(W.bowl&&detail&&!adaptiveLow&&!stadiumVisual.quiet)recordStadiumPlay(canvas);
 if(!sceneValidated){
   const issue=gl.getError();
   if(gl.isContextLost()){render.problem='Restoring WebGL';return false}
   if(issue){
    if(render.retry!==path){
      render.retry=path;adaptiveLow=true;scale=.64;
      gl.useProgram(program);gl.disable(gl.BLEND);gl.depthMask(true);gl.activeTexture(gl.TEXTURE0);
      for(let i=0;i<8&&gl.getError();i++){}
      return render(k,w,h)
    }
    throw Error('WebGL '+issue)
   }
   $('play').dataset.rendererStatus=compact?'webgl-compact':'webgl';sceneValidated=true;render.retry=null
 }
 return true;
 }catch(e){
   render.problem=String(e.message||e).slice(0,120);$('play').dataset.rendererStatus=render.problem;
   mesh=[];canvas.hidden=true;console.warn('3D scene error',e);return false
 }}
// Cache small orthographic renders of the same chassis for Canvas-only devices.
const thumbnails=new Map();
let cpuPaint=null;
const wingTiles=new Map();
render.glider=(ctx,a)=>{
 if(!wingTiles.has(a.d)){
   const saved=mesh;mesh=[];
   try{
     wings(a.d,-1);wings(a.d,1);
     let min=Infinity,max=-Infinity;
     for(let i=0;i<mesh.length;i+=9){
       for(const j of [i,i+3]){
         const y=mesh[j+1],z=mesh[j+2];
         mesh[j+1]=.966*y+.259*z;mesh[j+2]=.966*z-.259*y
       }
       min=Math.min(min,mesh[i+1]);max=Math.max(max,mesh[i+1])
     }
     const tile=guardianPortrait(mesh,flightKits[a.d][3]);
     tile.y-=(min+max)*.5;wingTiles.set(a.d,tile)
   }finally{mesh=saved}
 }
 const t=wingTiles.get(a.d);
 const sweep=wingSweep(a),gentle=calm(),half=t.tile.width/2;
 for(const side of [-1,1]){
   const pose=flightPose(a,side,gentle),tip=wingTips[a.d];
   const offset=flexTip(tip,pose)[1]-tip[1];
   ctx.save();ctx.translate(0,-hopHeight(a));ctx.rotate(-pose.bank);
   ctx.transform(cos(sweep+pose.sweep),-side*offset/tip[0],0,1,0,0);
   ctx.drawImage(t.tile,side<0?0:half,0,half,t.tile.height,side<0?t.x:0,t.y,t.w/2,t.h);
   ctx.restore()
 }
};
function cachedRacer(driver,ch,step){
 const wasPainted=painted;
 try{
   painted=true;mesh=[];kart(driver,ch,true);
   const a=step*Math.PI/12,c=cos(a),s=sin(a);
   for(let i=0;i<mesh.length;i+=9){
     for(const j of [i,i+3]){
       const x=mesh[j],y=mesh[j+1],z=mesh[j+2],v=z*c-x*s;
       mesh[j]=x*c+z*s;mesh[j+1]=.949*y+.315*v;mesh[j+2]=.949*v-.315*y
     }
   }
   return guardianPortrait(mesh,'#cce7ff',cpuPaint).tile
 }finally{mesh=[];painted=wasPainted}
}
render.thumbnail=(driver,ch,yaw)=>{
  if(!cpuPaint&&driver>=0){
    const sheet=sheetForRacers(1024);
    if(sheet){cpuPaint=sheet.getContext('2d').getImageData(0,0,1024,1024).data;sheet.width=sheet.height=1}
  }
  const step=Math.round(yaw*12/Math.PI),key=[driver,ch,step,!!cpuPaint].join('/');
  if(thumbnails.has(key))return thumbnails.get(key);
  if(cpuPaint&&driver>=0){
    const tile=cachedRacer(driver,ch,step);
    if(thumbnails.size>=96)thumbnails.delete(thumbnails.keys().next().value);
    thumbnails.set(key,tile);return tile
  }
  const tile=document.createElement('canvas');tile.width=tile.height=176;
  const ctx=tile.getContext('2d'),a=step*Math.PI/12,faces=[];
  mesh=[];legacyPreview=true;try{kart(driver,ch,true)}finally{legacyPreview=false}
  for(let i=0;i<mesh.length;i+=27){
    const points=[];let depth=0;
    for(let j=i;j<i+27;j+=9){
      const x=mesh[j],y=mesh[j+1],z=mesh[j+2],side=x*cos(a)+z*sin(a),away=z*cos(a)-x*sin(a);
      points.push([88+side*40,142-(y*.94+away*.34)*40]);depth+=away*.94-y*.34;
    }
    const light=.78+.18*mesh[i+4]-.11*mesh[i+3];
    const rgb=mesh.slice(i+6,i+9).map(n=>Math.round(255*n*light));
    faces.push({points,depth,color:'rgb('+rgb.join(',')+')'});
  }
  mesh=[];faces.sort((a,b)=>b.depth-a.depth);
  for(const {points,color} of faces){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(...points[0]);ctx.lineTo(...points[1]);ctx.lineTo(...points[2]);ctx.closePath();ctx.fill()}
  if(thumbnails.size>=96)thumbnails.delete(thumbnails.keys().next().value);
  thumbnails.set(key,tile);return tile;
};
// Reuse landmark triangle geometry in the Canvas renderer. Cache a small set of views.
// Depth-test the actual guardian triangles once per course. Interpolated normals
// keep the highlights continuous across the curved surfaces in the tiny HUD.
function guardianPortrait(vertices,accent,atlas=null){
 const n=atlas?192:320,zbuf=new Float32Array(n*n).fill(Infinity);
 const rgb=[1,3,5].map(i=>parseInt(accent.slice(i,i+2),16));
 const tile=document.createElement('canvas');tile.width=tile.height=n;
 const g=tile.getContext('2d'),image=g.createImageData(n,n),data=image.data;
 let l=Infinity,r=-l,b=l,t=-l;
 for(let i=0;i<vertices.length;i+=9){
   const x=vertices[i],y=vertices[i+1];
   l=Math.min(l,x);r=Math.max(r,x);b=Math.min(b,y);t=Math.max(t,y)
 }
 const scale=(n-12)/Math.max(r-l,t-b);
 const X=i=>n/2+(vertices[i]-(l+r)*.5)*scale,Y=i=>n/2-(vertices[i+1]-(t+b)*.5)*scale;
 for(let i=0;i<vertices.length;i+=27){
   const j=i+9,k=i+18,x=X(i),y=Y(i),u=X(j),v=Y(j),a=X(k),c=Y(k);
   const det=(v-c)*(x-a)+(a-u)*(y-c);
   if(Math.abs(det)<.001)continue;
   const endX=Math.max(x,u,a),endY=Math.max(y,v,c),startX=Math.ceil(Math.min(x,u,a));
   for(let py=Math.ceil(Math.min(y,v,c));py<=endY;py++)for(let px=startX;px<=endX;px++){
     const A=((v-c)*(px-a)+(a-u)*(py-c))/det,B=((c-y)*(px-a)+(x-a)*(py-c))/det,D=1-A-B;
     if(A<-.0001||B<-.0001||D<-.0001)continue;
     const p=py*n+px,z=A*vertices[i+2]+B*vertices[j+2]+D*vertices[k+2];
     if(z>=zbuf[p])continue;
     if(atlas&&vertices[i+8]<-1.5){
       const tx=Math.floor((A*vertices[i+6]+B*vertices[j+6]+D*vertices[k+6])*1024),
             ty=Math.floor((A*vertices[i+7]+B*vertices[j+7]+D*vertices[k+7])*1024),
             offset=(ty*1024+tx)*4;
       if(atlas[offset+3]<100)continue;
       zbuf[p]=z;
       for(let band=0;band<3;band++)data[p*4+band]=atlas[offset+band];
       data[p*4+3]=255;continue
     }
     zbuf[p]=z;
     const nx=A*vertices[i+3]+B*vertices[j+3]+D*vertices[k+3],
           ny=A*vertices[i+4]+B*vertices[j+4]+D*vertices[k+4],
           nz=A*vertices[i+5]+B*vertices[j+5]+D*vertices[k+5];
     const key=Math.max(0,-.44*nx+.68*ny-.585*nz),rim=(1-Math.min(1,Math.abs(nz)))**3,
           glint=104*Math.max(0,-.26*nx+.39*ny-.883*nz)**24;
     for(let ch=0;ch<3;ch++){
       data[p*4+ch]=vertices[i+6+ch]*255*(.59+key*.59+ch*.035)+glint+rim*rgb[ch]*.26
     }
     data[p*4+3]=255
   }
 }
 for(let p=n*2;p<n*n-n*2;p++){
   const d=zbuf[p];
   if(!Number.isFinite(d)){
     if([p-2,p+2,p-n*2,p+n*2].some(q=>zbuf[q]<Infinity))data.set([22,19,53,220],p*4);
     continue
   }
   let shade=1;
   if(d-zbuf[p-n*2-2]>2)shade-=.21;
   if(d-zbuf[p-2]>3)shade-=.12;
   for(let ch=0;ch<3;ch++)data[p*4+ch]*=shade
 }
 g.putImageData(image,0,0);
 return {tile,x:-n/(2*scale),y:-n/(2*scale),w:n/scale,h:n/scale}
}
const sceneryTiles=new Map();
render.sceneryTile=(kind,heading,roll)=>{
 const view=Math.round(heading*8/Math.PI),lean=Math.round(roll*6);
 const key=kind+'/'+view+'/'+lean;if(sceneryTiles.has(key))return sceneryTiles.get(key);
 mesh=[];GPScenery.geometry(kind,{block,orb,quad});
 if(kind.startsWith('guardian-')){
   const portrait=guardianPortrait(mesh,sentinels[Number(kind.slice(9))][1]);
   mesh=[];sceneryTiles.set(key,portrait);return portrait
 }
 const faces=[];let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
 for(let i=0;i<mesh.length;i+=27){
   const pts=[];let depth=0;
   for(let j=i;j<i+27;j+=9){
     const rx=mesh[j]*cos(lean/6)-mesh[j+1]*sin(lean/6),ry=mesh[j]*sin(lean/6)+mesh[j+1]*cos(lean/6);
     const x=rx*cos(view*Math.PI/8)+mesh[j+2]*sin(view*Math.PI/8),z=mesh[j+2]*cos(view*Math.PI/8)-rx*sin(view*Math.PI/8),y=-ry-z*.10;
     pts.push([x,y]);depth+=z;left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
   }
   const shade=.79+.17*mesh[i+4]-.08*mesh[i+3];faces.push([depth,pts,'rgb('+mesh.slice(i+6,i+9).map(v=>Math.round(v*255*shade)).join(',')+')']);
 }
 const tile=document.createElement('canvas'),scale=Math.min(5,240/Math.max(1,right-left,bottom-top));
 tile.width=Math.ceil((right-left)*scale)+2;tile.height=Math.ceil((bottom-top)*scale)+2;
 const c=tile.getContext('2d');c.setTransform(scale,0,0,scale,1-left*scale,1-top*scale);
 for(const [,pts,col] of faces.sort((a,b)=>b[0]-a[0])){c.fillStyle=col;c.beginPath();c.moveTo(...pts[0]);c.lineTo(...pts[1]);c.lineTo(...pts[2]);c.fill()}
 mesh=[];const result={tile,x:left-1/scale,y:top-1/scale,w:tile.width/scale,h:tile.height/scale};
 if(sceneryTiles.size>=120)sceneryTiles.delete(sceneryTiles.keys().next().value);sceneryTiles.set(key,result);return result;
};
// Three eight-count routines per driver. Coordinates are in the driver's frame, +Z toward the crowd.
// Crossfade the joint angles before solving knees and projecting the two arm links.
function clubPose(d,beat,still=false){
 const phase=still?0:(beat>=0?beat%24:(beat%24+24)%24),b=phase%8,t=b*Math.PI,s=sin(t),c=cos(t),wave=sin(t/2),long=cos(t/2);
 const index=Math.floor(phase/8),fade=lim((b-6.5)/1.5,0,1);
 const mix=fade**3*(10+fade*(-15+6*fade)),blend=(a,b)=>a+(b-a)*mix;
 const first=phrase(index);
 if(!mix)return finishPose(first);
 const second=phrase((index+1)%3);
 for(const key of ['roll','yaw','nod','look','bank'])first[key]=blend(first[key],second[key]);
 first.root=first.root.map((v,i)=>blend(v,second.root[i]));
 first.limbs.forEach((a,i)=>{
  const z=second.limbs[i];
  a.boot=a.boot.map((v,j)=>blend(v,z.boot[j]));
  for(const key of ['toe','arm','reach','bend','paw'])a[key]=blend(a[key],z[key])
 });
 return finishPose(first);
 function finishPose(p){
  for(const a of p.limbs){
   const dir=(angle,forward)=>[a.k*sin(angle)*cos(forward),-cos(angle)*cos(forward),sin(forward)];
   a.upper=dir(a.arm,a.reach);a.lower=dir(a.bend,a.paw)
  }
  return p
 }
 function phrase(move){
 const hit=(1+cos(2*t))*.5,accent=(1-cos(t/4))*.5;
 const snap=x=>Math.tanh(x*2.45),up=x=>x<=0?0:x<.22?x*x*(2-x/.22)/.22:x;
 let x=0,y=-.06-.09*hit,roll=0,yaw=0,nod=.09*cos(2*t-.4),look=0,bank=0,jump=0;
 if(!move)switch(d){
  case 0: x=.14*c;roll=-.14*c;yaw=.35*s;look=-.18*s;bank=.1*c;break;
  case 1: x=.19*wave;roll=.16*long;yaw=.5*wave;look=-.31*wave;bank=.14*wave;nod=.06*s;break;
  case 2: x=.125*snap(s);roll=.105*snap(c);yaw=.32*snap(s);look=.34*snap(long);nod=.14*snap(cos(2*t));y=-.12+.07*snap(-cos(2*t));break;
  case 3: x=.14*s;roll=-.16*s;yaw=.22*c;bank=.13*s;jump=.105*(1-hit);y=-.085-.08*hit;break;
  case 4: x=.16*wave;roll=-.1*long;yaw=-.68+.2*s;look=.39;nod=.075*s;y=-.1+.04*cos(2*t);break;
  case 5: x=.12*c;roll=.19*c;bank=-.15*c;yaw=.25*s;jump=.14*(1-hit);y=-.09-.11*hit;break;
  case 6: x=.19*c;roll=.17*c;yaw=-.42*s;look=.28*s;bank=-.14*c;break;
  case 7: x=.16*snap(wave);roll=.08*snap(long);yaw=.48*snap(c);look=-yaw*.6;nod=.12*cos(2*t);y=-.14-.075*hit;break
 }
 if(move===1)switch(d){
  case 0:x=.19*wave;yaw=.42*c;roll=.15*wave;bank=-.12*wave;break;
  case 1:x=.16*s;roll=.18*c;yaw=.28*wave;look=-.18*wave;bank=.08*s;break;
  case 2:x=.085*snap(long);roll=.17*snap(s);yaw=.27*snap(c);nod=.12*snap(s);look=-.2*snap(c);break;
  case 3:x=.19*c;roll=.12*c;yaw=.48*s;bank=-.14*c;y=-.13-.055*hit;break;
  case 4:x=.22*wave;roll=.15*wave;yaw=.26*long;look=-.33*long;nod=.07*s;break;
  case 5:x=.155*s;roll=-.17*s;bank=.11*c;jump=.085*(1-hit);yaw=.13*c;break;
  case 6:x=.16*s;roll=-.11*s;yaw=.51*c;look=-.29*c;bank=.085*long;break;
  case 7:x=.17*c;y=-.13-.08*hit;yaw=.34*wave;roll=.19*c;nod=.14*s;break
 }
 if(move===2)switch(d){
  case 0:x=.11*s;roll=-.11*s;yaw=-.31*c;jump=.08*(1-hit);nod=.12*c;break;
  case 1:x=.14*wave;yaw=.64*long;roll=.14*s;look=-.4*long;bank=.13*wave;break;
  case 2:x=.10*snap(s);yaw=.45*snap(wave);roll=.09*snap(c);look=.23*snap(c);y=-.13-.09*hit;break;
  case 3:x=.12*wave;roll=.12*long;bank=.12*c;yaw=.29*s;jump=.09*(1-hit);break;
  case 4:x=.13*c;yaw=-.47+.31*s;roll=.11*c;look=.29-.18*s;y=-.12+.07*wave;nod=.13*long;break;
  case 5:x=.13*wave;roll=.18*long;bank=-.11*long;jump=.13*up(-c)**2;y=-.12-.075*hit;break;
  case 6:x=.20*wave;roll=.17*wave;yaw=-.38*long;look=.26*long;nod=.09*c;break;
  case 7:x=.17*snap(s);yaw=.42*snap(long);look=-.34*snap(long);roll=-.13*snap(s);y=-.14-.08*hit;break
 }
 if(still){x=roll=yaw=nod=look=bank=jump=0;y=-.045}
 const root=[x,.91+y+jump,0],limbs=[];
 for(const side of [-1,1]){
  const k=side,raise=up(k*s),step=up(k*c),sweep=k*wave;
  let foot=.245*k,lift=0,z=0,toe=0;
  // Shoulder and forearm directions measured outward from vertical down.
  let arm=.23,bend=.25,reach=.1,paw=.62;
  if(!move)switch(d){
   case 0: // Running man, alternating knee drives and punching arms
    lift=.31*raise;z=.31*k*c;toe=-.32*raise;
    arm=.22+.18*accent;reach=.92*k*s;bend=.16;paw=1.04+.88*k*s;break;
   case 1: // Disco points, alternating high diagonals and low sweeps
    foot+=k*.18*up(sweep);lift=.075*raise;
    arm=.7+1.54*up(k*long);bend=.08+2.54*up(k*long);reach=.18;paw=.48+.36*accent;break;
   case 2: // Robot locks with right-angle forearms
    arm=1.18+.36*snap(k*c);bend=1.53+1.38*snap(k*s);reach=.14;paw=.42;
    foot+=k*.07*snap(c);lift=.11*raise;toe=.23*snap(s);break;
   case 3: // Charleston kicks and swinging elbows
    foot+=.09*s;lift=.22*step;z=.35*k*c;toe=-.46*step;
    arm=.67+.38*k*s;reach=-.83*k*c;bend=.55+.5*accent;paw=.35-.91*k*c;break;
   case 4: // Backslide with a rolling arm wave
    z=.32*k*c;lift=.12*raise;toe=.43*raise;foot+=k*.025*long;
    arm=.88+.67*sin(t-k*.9);bend=1.15+.95*sin(t-k*.9-1.2);reach=.32;paw=.62+.3*long;break;
   case 5: // Star hops and double fist pumps
    foot+=k*.17*(1-hit);lift=.045*raise;
    arm=1.36+.66*(1-hit)+.24*k*c;bend=2.39-.64*cos(2*t)+.25*k*s;reach=.15;paw=.29;break;
   case 6: // Salsa rock step and shoulder rolls
    foot+=.13*c;lift=.095*raise;z=.19*k*s;toe=-.22*raise;
    arm=.83+.64*k*c;bend=1.41+1.08*k*s;reach=.46-.31*k*c;paw=.96+.35*sin(t+.55*k);break;
   case 7: // Hip-hop pop and lock, wide hits then cross-body pulls
    foot+=k*.125*up(sweep);lift=.12*raise;z=.12*k*s;
    arm=1.02+.45*snap(k*c);bend=1.44*snap(k*c)+.27;reach=.43;paw=.79-.46*snap(k*c);break
  }
  if(move===1)switch(d){
   case 0: // T-step
    foot+=.12*wave+k*.15*up(-sweep);lift=.17*up(-sweep)*hit;z=.12*k*c;toe=.23*k*s;
    arm=.92+.58*k*wave;bend=.68+.62*k*c;reach=.41;paw=.84-.39*k*wave;break;
   case 1: // Rolling disco arms
    foot+=.10*s;lift=.12*step;z=.13*k*c;
    arm=.62+.28*k*c;reach=.72+.32*k*s;bend=.26+1.42*k*s;paw=.83+.42*k*c;break;
   case 2: // Tutting
    foot+=k*.065*snap(s);lift=.08*step;
    arm=.92+.56*snap(long);bend=-.65+1.13*snap(k*c);reach=.5;paw=.71+.42*snap(s);break;
   case 3: // Twist
    foot+=.105*c;toe=.32*k*s;lift=.095*raise;z=.14*k*s;
    arm=.87+.58*k*c;bend=.52+.75*k*s;reach=.18;paw=.93+.36*k*c;break;
   case 4: // Side glide
    foot+=.14*wave+k*.10*up(k*long);lift=.09*up(-k*long);toe=.28*up(-k*long);
    arm=1.36+.23*sin(t/2-k);bend=1.32+.42*sin(t/2-k-1);reach=.12;paw=.21;break;
   case 5: // Bunny kicks
    foot+=.095*s;lift=.24*raise;z=.23*raise;toe=-.24*raise;
    arm=.42+.23*k*s;bend=2.38+.28*k*c;reach=.6;paw=.52+.29*c;break;
   case 6: // Mambo
    foot+=.10*s;lift=.125*step;z=.31*k*c;toe=-.18*step;
    arm=.64+.41*k*s;reach=.34-.51*k*c;bend=1.29+.67*k*s;paw=.84-.37*k*c;break;
   case 7: // Cabbage patch
    foot+=.11*c;lift=.09*raise;
    arm=.47+.59*k*c;reach=.75+.36*s;bend=-.55+.89*k*c;paw=1.03+.45*s;break
  }
  if(move===2)switch(d){
   case 0: // Shuffle kicks
    foot+=.08*s;lift=.235*step;z=.31*step;toe=-.38*step;
    arm=.53+.36*k*s;bend=.45+.39*k*s;reach=-.73*k*c;paw=.65-.74*k*c;break;
   case 1: // Hustle
    foot+=.095*wave;lift=.105*raise;z=.19*k*s;
    arm=1.29+.83*k*long;bend=1.43+.94*k*long;reach=.28;paw=.45+.28*k*s;break;
   case 2: // Mechanical punches
    foot+=k*.085*hit;lift=.09*raise;z=.11*k*c;
    arm=.43+.28*snap(k*c);reach=.74+.72*snap(k*s);bend=1.61-.31*snap(k*c);paw=.92+.53*snap(k*s);break;
   case 3: // Swing kicks
    foot+=k*.18*raise;lift=.21*raise;z=.21*raise;toe=-.31*raise;
    arm=1.07+.58*k*s;bend=1.04+.81*k*c;reach=.23;paw=.41;break;
   case 4: // Body wave
    foot+=.09*c;lift=.13*raise;z=.23*k*s;toe=.31*raise;
    arm=.86+.44*cos(t/2-k*.56);bend=.78+.71*cos(t/2-k*.56-1.4);reach=.58+.34*wave;paw=.81+.46*long;break;
   case 5: // Cheer punches
    foot+=k*.125*up(-c);lift=.12*raise;
    arm=1.29+.98*k*long;bend=1.88+.79*k*long;reach=.19;paw=.43+.17*s;break;
   case 6: // Merengue
    foot+=.15*wave;lift=.15*raise;z=.12*k*s;toe=.18*raise;
    arm=.96+.65*sweep;reach=.22+.39*k*c;bend=1.62+.72*sweep;paw=.77+.37*k*s;break;
   case 7: // Side hits
    foot+=.11*snap(s)+k*.095*raise;lift=.14*step;z=.13*k*c;
    arm=.96+.63*snap(k*s);bend=.45+1.11*snap(k*s);reach=.44-.28*snap(k*s);paw=.69-.46*snap(k*s);break
  }
  if(still){foot=.25*k;lift=z=toe=0;arm=.24;bend=-.28;reach=.05;paw=.49}
  limbs.push({k,boot:[foot,.16+jump+lift,z],toe,arm,bend,reach,paw})
 }
 return {root,roll,yaw,nod,look,bank,limbs}
}
}
// One immutable studio buffer. Draw ranges rotate about their own pivots.
function showcaseDriver(d,parts,background=false){
 const w=driverShape[d][5],suit=paints[d],metal=[gold,silver,aqua,gold,silver,'#ffcb94',gold,silver][d];
 function part(id,pivot,build){
  const start=mesh.length;build();
  if(pivot)for(let i=start;i<mesh.length;i+=9)for(let j=0;j<3;j++)mesh[i+j]-=pivot[j];
  parts[id]={first:start/9,n:(mesh.length-start)/9}
 }
 part('body',[0,.91,0],()=>{
  if(painted)jacket(d,false);else{
   orb(0,1.218,0,w,.442,.295,suit,16,9);
   orb(0,1.29,.277,.125,.132,.036,metal);orb(0,1.29,.31,.085,.094,.018,suit)
  }
  orb(0,.89,0,w*.86,.17,.266,'#161f40');orb(0,.94,.245,.112,.084,.04,metal);
  for(let k of [-1,1])orb(k*w,1.34,0,.156,.153,.159,metal)
 });
 part('head',[0,1.56,0],()=>{if(painted)portraitMesh(d,false,background);else driverHead(d,false,background)});
 function segment(id,len,r,color,trim){
  part(id,null,()=>{
   coachRod([0,0,0],[0,-len,0],r,color,14);
   orb(0,-len,0,r,r,r,color,12,8);
   if(trim)coachRod([0,-len*.62,0],[0,-len*.85,0],r+.011,trim,14)
  })
 }
 segment('thigh',.407,.137,suit);segment('shin',.407,.124,suit,metal);
 segment('sleeve',.335,.109,suit);segment('cuff',.32,.103,suit,metal);
 part('boot',null,()=>{
  orb(0,.005,.066,.17,.161,.256,'#152041',14,8);
  orb(0,-.081,.075,.178,.073,.265,metal,14,7);
  orb(0,.025,.184,.15,.111,.148,suit,14,7)
 });
 part('glove',null,()=>{
  orb(0,0,0,.141,.15,.148,suit,14,8);orb(0,.016,.114,.091,.093,.052,metal,10,6)
 })
}
function drawDancer(m,d,pose,ox=0,oy=0,oz=0){
 const {root,roll,yaw,nod,look,bank,limbs}=pose,w=driverShape[d][5];
 const add=(a,v,r=1)=>a.map((x,i)=>x+v[i]*r);
 function tilt([x,y,z],a){return [x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),z]}
 const show=(id,[x,y,z],pitch=0,r=0,twist=0)=>place(m.parts[id],ox-x*cos(yaw)-z*sin(yaw),oy+y,oz+x*sin(yaw)-z*cos(yaw),Math.PI+yaw+twist,pitch,r);
 const bone=(id,p,v)=>show(id,p,Math.atan2(v[2],-v[1]),Math.asin(lim(v[0]/Math.hypot(...v),-1,1)));
 show('body',root,0,roll);
 show('head',add(root,tilt([0,.65,0],roll)),nod,roll*.68+bank,look);
 for(const {k,boot,toe,upper,lower} of limbs){
  const shoulder=add(root,tilt([k*w,.43,0],roll)),elbow=add(shoulder,upper,.335);
  bone('sleeve',shoulder,upper);bone('cuff',elbow,lower);show('glove',add(elbow,lower,.32));
  // Two-link knee solve keeps the supporting boot planted throughout a dip.
  const hip=add(root,[k*w*.49,-.028,0]),delta=add(boot,hip,-1),length=Math.hypot(...delta);
  const axis=delta.map(x=>x/length),normal=add([k*.21,0,1],axis,-axis[2]-k*.21*axis[0]);
  const half=Math.min(.407,length/2),rise=Math.sqrt(Math.max(0,.407**2-half**2));
  const top=add(axis.map(x=>x*half),normal,rise/Math.hypot(...normal)),bottom=add(delta,top,-1);
  const knee=add(hip,top);
  bone('thigh',hip,top.map(v=>v/.407));bone('shin',knee,bottom.map(v=>v/.407));
  show('boot',boot,toe,0,k*.11)
 }
}



// Motor Club display models. A single depth buffer holds all visible cards in a grid.
const salon=(()=>{
 const pi=Math.PI, navy='#101633',black='#080d24',chrome='#97b4df',sun='#ffac21',ice='#63fffc',pink='#ff3986',violet='#633acf';
 let group='',failed=false;
 function asset(name,build,size=1){
  const id='salon/'+name;
  if(!models.has(id)){
   const m=make(()=>{build();if(size!==1)for(let i=0;i<mesh.length;i+=9)for(let j=0;j<3;j++)mesh[i+j]*=size});
   models.set(id,m)
  }
  return models.get(id)
 }
 function release(){
  if(!gl||dead)return;
  for(const [id,m] of models)if(typeof id==='string'&&id.startsWith('salon/')){
   const i=buffers.indexOf(m.b);if(i>=0)buffers.splice(i,1);gl.deleteBuffer(m.b);models.delete(id)
  }
 }
 function start(name,w,h,t){
  if(dead||failed)return false;
  frustum=null;if(!gl)init();if(!gl||gl.isContextLost())return false;
  if(group!==name){release();group=name}
  if(canvas.width!==w)canvas.width=w;if(canvas.height!==h)canvas.height=h;
  gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  bindPaint();gl.uniform3f(u.keyLight,-.52+.22*sin(t),.85,-.62);gl.uniform3f(u.gradeColor,1.05,1,1.06);
  gl.uniform1f(u.reflectionPower,0);gl.uniform1f(u.airlight,0);gl.uniform1f(u.staticArena,0);gl.uniform1f(u.floorMirror,0);gl.uniform1f(u.arenaMode,0);
  gl.uniform2f(u.bodyTilt,0,0);gl.uniform2f(u.horizon,1,0);gl.uniform2f(u.titan,0,0);gl.uniform2f(u.residue,0,0);
  gl.uniform4f(u.contactFrame,1,0,1,0);gl.uniform4f(u.ride,0,0,0,0);gl.uniform4f(u.axles,-1,1,.42,0);
  gl.uniform3f(u.rigging,0,0,0);gl.uniform3f(u.climate,0,0,t%90);gl.uniform3f(u.wingFlex,0,0,0);
  for(const key of ['acting','mood','cabin','supporter','workshop','kartAura','motion'])gl.uniform4f(u[key],0,0,0,0);
  gl.uniform1f(u.tireLoss,0);return true
 }
 function camera(w,h,az,tilt,dist,target,span,x=0,y=0,cx=0,cz=0){
  const sn=sin(az),cs=cos(az),si=-sin(tilt),co=cos(tilt),f=dist*h/span;
  gl.viewport(x,y,w,h);gl.uniform4f(u.cam,cs,sn,si,co);gl.uniform2f(u.lens,2*f/w,2*f/h);
  gl.uniform3f(u.eye,cx-dist*sn*co,target+span*.095-dist*si,cz-dist*cs*co)
 }
 function copy(out,over=false,x=0,y=0,w=out.width,h=out.height){
  const g=out.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);if(!over)g.clearRect(0,0,out.width,out.height);
  g.drawImage(canvas,x,y,w,h,0,0,out.width,out.height);g.restore()
 }
 // Surfaces of revolution, with hard creases at rolled edges.
 function lathe(x,y,z,profile,n=40){
  for(let j=1;j<profile.length;j++){
   const [r,h]=profile[j-1],[R,H,c]=profile[j],l=Math.hypot(R-r,H-h)||1;
   const normal=a=>[(H-h)*sin(a)/l,(r-R)/l,(H-h)*cos(a)/l],pt=(a,d,v)=>[x+d*sin(a),y+v,z+d*cos(a)];
   for(let i=0;i<n;i++){let a=i*TAU/n,b=(i+1)*TAU/n,A=normal(a),B=normal(b);
    curvedQuad(pt(a,r,h),pt(b,r,h),pt(b,R,H),pt(a,R,H),c,A,B,B,A)}
  }
 }
 function drum(x,y,z,r,h,c,top=c,n=32){
  lathe(x,y,z,[[0,0],[r*.94,0,navy],[r,h*.18,c],[r,h*.88,c],[r*.95,h,top],[0,h,top]],n)
 }
 function rim(r,y,width,c,n=48){
  lathe(0,y,0,[[r-width,0],[r,-width*.42,c],[r+width,0,c],[r,width*.6,c],[r-width,0,c]],n)
 }
 function halo(x,y,z,r,c,w=.04,n=48,arc=TAU){
  const at=t=>[x+r*cos(t),y+r*sin(t),z];
  for(let i=0;i<n;i++)coachRod(at(i*arc/n),at((i+1)*arc/n),w,c,6)
 }
 function jewel(x,y,z,r,c,n=5){
  const p=i=>[x+r*(i%2?.47:1)*sin(pi*i/n),y+r*(i%2?.47:1)*cos(pi*i/n),z];
  for(let i=0;i<2*n;i++){
   const a=p(i),b=p(i+1),N=[sin(pi*i/n)*.65,cos(pi*i/n)*.65,-.78];
   quad(a,b,[x,y,z-r*.42],a,i%2?c:gold,N);quad(b,a,[x,y,z+r*.42],b,c,[N[0],N[1],.78])
  }
 }
 function dais(r,ink,t){
  place(asset('pod'+r+ink,()=>{
   lathe(0,0,0,[[0,-.37],[r*.81,-.37,navy],[r*.96,-.29,chrome],[r,-.25,ice],[r,-.21,navy],[r,-.10,black],[r,-.06,ink],[r*.97,-.016,white],[r*.92,0,chrome],[r*.89,0,ink],[r*.84,0,navy],[0,0,'#1c2150']],64);
   rim(r*.74,.006,.014,ink);rim(r*.6,.007,.009,chrome);
   for(let j=0;j<40;j++){
    const a=j*TAU/40;orb(r*sin(a),-.16,r*cos(a),.038,.037,.038,j%4?ink:white,6,4)
   }
  }),0,0,0,t*.37)
 }
 function hero(d,beat,x,y,z,lead){
  const parts={};
  const m=asset('performer'+d+painted,()=>{
   const prior=geometryTier;
   try{if(!lead)geometryTier=2;showcaseDriver(d,parts,!lead)}finally{geometryTier=prior}
  });
  if(!m.parts){for(const part of Object.values(parts))part.b=m.b;m.parts=parts}
  const p=clubPose(d,beat,calm());if(lead)festCelebrate(d,p);
  gl.uniform4f(u.motion,.001,0,0,0);
  drawDancer(m,d,p,x,y,z);gl.uniform4f(u.motion,0,0,0,0)
 }
 function stage(out,d,beat){
  const w=out.width,h=out.height,t=beat*60/128,c=cast[d].trim,bump=(1+cos(beat*TAU))*.5;
  if(!w||!h||!start('cast'+d,w,h,t))return false;
  camera(w,h,.13*sin(beat*TAU/12),.15+.025*cos(beat*TAU/8),7.5,1.11,Math.max(3.55,4.9*h/w)+.055*cos(beat*pi/2));
  place(asset('rig'+d,()=>{
   for(let k of [-1,1]){
    const x=k*2.55;
    drum(x,-.64,2.32,1.23,.49,navy,c);
    drum(x,-.15,2.32,1.18,.075,chrome,navy);
    for(let j=0;j<7;j++){
     let X=k*(1.25+j*.57),y=.52+1.54*(.5+.5*cos(j*1.74+d));
     block(X,y/2-.45,4.5,.245,y/2,.28,navy);
     block(X,y-.45,4.5,.246,.034,.285,j%2?c:ice);
     for(let i=0;i<y*5-1;i++)block(X,i*.18-.39,4.21,.14,.022,.02,(i+j)%3?c:chrome)
    }
    for(let j=0;j<3;j++){
     const X=k*(3.82+j*.32);block(X,1.6,2.88,.09,2.1,.15,navy);
     for(let i=0;i<12;i++)block(X,i*.32,2.71,.071,.077,.021,(i+j)%2?ice:c)
    }
    for(let i=0;i<7;i++){
     let X=k*(1.68+i*.53);
     orb(X,3.48,3.4,.21,.21,.22,navy);orb(X,3.45,3.21,.145,.13,.08,i%2?c:white)
    }
   }
   halo(0,1.18,2.8,1.99,c,.092);halo(0,1.18,2.8,2.16,ice,.029);
   for(let j=0;j<32;j++){let a=j*TAU/32;orb(2.15*sin(a),1.18+2.15*cos(a),2.78,.055,.055,.055,white,7,4)}
   drum(0,-.75,0,7,.1,navy,black)
  }));
  const pendant=asset('charm'+d,()=>{
   if(d===1){for(let i=0;i<15;i++){let a=i*.29+.99;orb(.22*cos(a),.22*sin(a),0,.035+.06*sin(i*pi/14),.08,.075,c)}}
   else if(d===3||d===5){for(let i=0;i<4;i++)orb(.13*cos(i*pi/2),.13*sin(i*pi/2),0,.12,.12,.086,c);orb(0,0,-.065,.095,.095,.07,sun)}
   else jewel(0,0,0,.27,c,[5,5,4,4,6,4,8,3][d])
  });
  for(let k of [-1,1])for(let i=0;i<3;i++)place(pendant,k*(1.26+i*.49),2.26+.33*sin(beat*pi/2+i),.55+i*.52,t*2+k*i,0,t*k);
  dais(1.49,c,t);
  place(asset('shadow',()=>orb(0,.022,0,.68,.022,.45,black,24,4)),0,0,0);
  for(let k of [-1,1]){
   hero((d+(k<0?7:1))%8,beat,-2.55*k,-.074,2.32,false);
   for(let i=0;i<4;i++){
    const x=k*(1.8+i*.41),l=.22+.45*(.5+.5*cos(i+beat*pi));
    place(asset('bar'+(i%2),()=>block(0,.41,0,.13,.41,.11,i%2?c:ice)),x,l-.88,-.24)
   }
  }
  hero(d,beat,0,0,0,true);
  copy(out,true);return true
 }
 function smallCar(d,x,y,z,h,size=1,pitch=0,roll=0){
  const m=asset('racer'+d+'/'+size+painted,()=>{
   const old=geometryTier;geometryTier=2;
   try{kart(d,d,true,false,false)}finally{geometryTier=old}
  },size);
  place(m,x,y,z,h,pitch,roll)
 }
 function cup(){
  lathe(0,0,0,[[0,0],[.76,0,navy],[.79,.13,sun],[.72,.26,navy],[.64,.34,sun],[.4,.39,gold],[.18,.52,sun],[.14,.92,gold],[.29,1.03,sun],[.24,1.13,gold],[.54,1.26,sun],[.76,1.49,sun],[.89,1.81,gold],[.98,2.32,sun],[1.04,2.39,gold],[1.03,2.48,sun],[.95,2.49,white],[.86,2.29,'#c76b19'],[.54,1.57,'#ad490d'],[0,1.33,sun]],48);
  for(let k of [-1,1]){
   halo(.95*k,1.86,0,.49,gold,.082,28);
   orb(0,1.94,k*.91,.43,.43,.109,'#512580',24,10);jewel(0,1.95,k*1.03,.35,sun);
   for(let i=0;i<5;i++)orb(k*(1.03+.08*i),1.35+.12*i,0,.14,.066,.084,sun)
  }
  block(0,.196,-.75,.38,.093,.025,gold)
 }
 function motor(n,t,c){
  const a=.37+.52*sin(t*1.3),lift=.03*sin(t*(11+n*3)),Y=.97+lift;
  place(asset('motor'+n,()=>{
   block(0,-.17,0,.93,.44,.65,'#314875',.9);
   for(let j=0;j<5;j++)block(0,-.51+j*.144,0,.99,.029,.68,j%2?chrome:navy);
   for(let k of [-1,1]){
    for(let j=-1;j<=1;j++){
     let x=k*.53;
     drum(x,.15,j*.44,.225,.56,chrome,navy,16);
     for(let i=0;i<4;i++)drum(x,.2+i*.095,j*.44,.244,.043,navy,chrome,16);
     coachRod([k*.84,0,j*.41],[k*1.18,.08,j*.41],.106,chrome);
     coachRod([k*1.18,.08,j*.41],[k*1.34,.72,j*.41],.105,chrome);
     drum(k*1.34,.67,j*.41,.126,.116,chrome,black,12)
    }
    block(.53*k,.78,0,.32,.112,.76,c,.85);
    for(let j=-1;j<=1;j++)block(.53*k,.899,j*.42,.24,.02,.064,silver)
   }
   if(n>0){block(0,1,0,.38,.16,.5,chrome,.92);for(let j=-1;j<2;j++)orb(j*.226,1,-.5,.088,.10,.05,black)}
   halo(0,-.02,-.74,.436,silver,.073,28);orb(0,-.02,-.72,.44,.44,.086,black,20,8)
  }),0,Y,0,a);
  place(asset('turbo'+n,()=>{
   for(let i=0;i<10;i++){let u=TAU*i/10;coachRod([0,0,0],[.35*sin(u),.35*cos(u),0],.054,i%2?c:white,6)}
   orb(0,0,-.05,.14,.14,.08,sun)
  }),-.829*sin(a),Y-.02,-.829*cos(a),a,0,t*(4+n*4));
  for(let k of [-1,1])for(let j=-1;j<2;j++){
   let x=1.34*k,z=j*.41,v=(t*(1.5+n*.44)+(j+2)*.37)%1;
   place(asset('plume'+n,()=>{if(n<2)orb(0,0,0,.096,.12,.095,n?ice:silver);else lathe(0,0,0,[[0,0],[.105,.11,gold],[.06,.28,c],[0,.51,n===3?pink:sun]],9)}),x*cos(a)+z*sin(a),Y+.82+v*(n<2?.49:.18),z*cos(a)-x*sin(a),a,0,-k*.2)
  }
 }

 function giant(id,t,H,y){
  const art=giants.get(id);if(!art){place(asset('placeholder',()=>jewel(0,0,0,.72,gold)),0,y,0,t);return}
  gl.activeTexture(gl.TEXTURE0);
  if(!titanMap||!gl.isTexture(titanMap)){titanMap=gl.createTexture();titanSource=null}
  gl.bindTexture(gl.TEXTURE_2D,titanMap);
  if(titanSource!==art){
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,art);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);titanSource=art
  }
  const [x,v,ex,ey]=giantRig[id],a=sin(t*3.1);
  gl.uniform2f(u.titan,t,1);gl.uniform4f(u.upperJoint,...giantJoint(id,H,x,v),.24*a);
  gl.uniform4f(u.lowerJoint,...giantJoint(id,H,ex,ey),.29*a);gl.uniform2f(u.sweep,.12*a,.15*a);
  place(asset('guardian'+id,()=>titanBody(id,art,H,52)),0,y+.05*sin(t*2),0,.22*sin(t*1.4));
  gl.uniform2f(u.titan,0,0);gl.bindTexture(gl.TEXTURE_2D,texture)
 }
 function disco(t,y,r){
  place(asset('glitter',()=>{
   orb(0,0,0,r*.975,r*.975,r*.975,navy,24,14);
   const p=(a,v)=>[sin(a)*cos(v),sin(v),cos(a)*cos(v)],at=(a,b)=>p(a,b).map(x=>x*r);
   const cols=[ice,'#5398ff','#fa63cb','#edddff',white,chrome,violet,pink];
   for(let j=-7;j<7;j++)for(let i=0;i<28;i++){
    let a=i*pi/14,b=j*pi/14,q=pi/14*.93;
    quad(at(a,b),at(a+q,b),at(a+q,b+q),at(a,b+q),cols[(i+3*j+40)%8],p(a+q*.5,b+q*.5))
   }
  }),0,y,0,t,0,.17);
  for(let k=0;k<6;k++)place(asset('laser'+k,()=>coachRod([0,0,0],[r*1.98,-y,0],.02,[pink,ice,gold,white,'#44ff94',violet][k],5)),0,y,0,k*TAU/6+t*.61)
 }
 function cards(buttons,t,home){
  const all=Array.from(buttons),n=all.length;if(!n)return false;
  const compact=detail<2||innerWidth<760;
  const w=home?(compact?304:400):(compact?196:268),h=home?(compact?190:250):(compact?180:246),cols=Math.min(n,3),rows=Math.ceil(n/cols);
  if(!start(panel,cols*w,rows*h,t))return false;
  for(let i=0;i<n;i++){
   const b=all[i],pace=b.hasAttribute('data-pace'),id=home?i:pace?+b.dataset.pace:b.dataset.career?5:+b.dataset.format;
   const c=home?i?pink:ice:pace?festInk[id]:[ice,gold,pink,'#b384ff',ice,sun][id],a=t+i*.39;
   const focused=b.matches(':hover,:focus-visible'),span=(home?3.95:3.84)*(focused?.96:1);
   camera(w,h,.21*sin(a*1.18),home?.21:.255,8.7,home?1.06:1.2,span,i%cols*w,(rows-1-Math.floor(i/cols))*h);
   // Prevent neighboring scenes from writing into the same atlas tile.
   gl.enable(gl.SCISSOR_TEST);gl.scissor(i%cols*w,(rows-1-Math.floor(i/cols))*h,w,h);
   dais(home?2.46:1.58,c,a);
   if(home){
    if(i)smallCar(1,-1.2,.04,.63,2.58+.27*sin(t),.79);
    smallCar(i?0:val('driver'),i?.71:0,.08+.045*sin(4*t),i?-.68:0,3.68+.34*cos(t),i?.81:1.03,0,.04*sin(t*3))
   }else if(pace)motor(id,a,c);
   else if(id===1){
    place(asset('gold cup',cup),0,.04,0,a*.89);
    smallCar(0,1.27*cos(a*1.4),.03,1.27*sin(a*1.4),-a*1.4,.19)
   }else if(id===0){
    smallCar(1,.64,.17+.22*(1+sin(a*3)),.55,3.93+.28*sin(a*2),.67,.13*sin(a*3),-.12);
    smallCar(0,-.49,.18+.11*cos(a*3),-.6,2.5+.23*cos(a*2),.69,-.11,.13)
   }else if(id===2){
    disco(a*1.43,1.86,.78);smallCar(6,1.18*sin(a*1.6),.04,1.18*cos(a*1.6),a*1.6+pi/2,.34);
    place(asset('dart',()=>{orb(0,0,0,.11,.11,.41,white);orb(0,0,.31,.105,.105,.17,pink);orb(0,0,-.46,.09,.09,.22,sun)}),-1.5+3*(a%1),1+.36*sin(a*pi),-.84,pi/2,.24*cos(a*pi))
   }else if(id===3){
    place(asset('chrono',()=>{
     orb(0,0,0,1.06,1.06,.28,navy,36,12);halo(0,0,0,1.05,chrome,.107);halo(0,0,-.14,.95,c,.043);
     for(let i=0;i<12;i++)orb(.83*sin(i*pi/6),.83*cos(i*pi/6),-.203,.047,.047,.045,white);
     block(0,1.17,0,.16,.13,.135,gold);block(0,1.31,0,.24,.065,.18,c)
    }),0,1.4,.12);
    place(asset('hand',()=>{block(0,.37,0,.04,.43,.042,pink);orb(0,0,0,.108,.108,.09,sun)}),0,1.4,-.2,0,0,-a*2.2);
    smallCar(4,.88*sin(a*2.4),0,-.96,1.9+.45*cos(a*2.4),.29)
   }else if(id===4){
    giant(0,a,2.74,1.45);smallCar(2,.82*sin(a*3),0,-.96,2.32,.34);
    place(asset('cog',()=>jewel(0,0,0,.27,sun,8)),1.26*cos(a*3),1+.52*sin(a*3),-.89,0,0,a*4)
   }else{
    place(asset('summit',()=>{
     for(let j=0;j<3;j++){
      let x=[-.82,.73,0][j],z=[0,.12,.4][j],h=[1.1,1.46,2.2][j];
      lathe(x,0,z,[[.79,0],[.37,.68*h,[violet,'#1385cb','#435ba7'][j]],[.33,.73*h,ice],[0,h,white]],8)
     }
     for(let i=0;i<17;i++){let u=i/17,r=1.24-.76*u;drum(r*sin(u*5),u*1.55,-r*cos(u*5),.225,.08,sun,white,10)}
    }),0,0,0,.32*sin(a));
    place(asset('champion',()=>jewel(0,0,0,.46,gold)),0,2.54+.09*sin(3*a),0,a*1.3);
    smallCar(0,-.76,.08,-.76,2.32,.29)
   }
   gl.disable(gl.SCISSOR_TEST)
  }
  all.forEach((b,i)=>{const out=b.querySelector('canvas');if(out.width!==w||out.height!==h){out.width=w;out.height=h}copy(out,false,i%cols*w,Math.floor(i/cols)*h,w,h)});
  return true
 }
 function track(id,t,ink){
  const route=festRoutes[id]??=(()=>{const ps=routePoints(id,false);return {ps,scale:260/Math.max(...ps.map(p=>Math.hypot(p.x,p.z))),high:Math.round(Math.max(...ps.map(p=>p.y||0))-Math.min(...ps.map(p=>p.y||0)))}})();
  const {ps}=route,S=route.scale/52;
  const pt=(p,offset=0)=>[p.x*S*(bonusRun?-1:1),.23+(p.y||0)*S*1.55+offset,p.z*S];
  place(asset('island',()=>{
   lathe(0,0,0,[[.01,-1.47],[2.7,-1.06,'#242252'],[4.4,-.63,'#33427d'],[5.28,-.41,ink],[5.34,-.09,navy],[5.31,0,ice],[0,0,['#277175','#356253','#1b6699','#4b4082'][id%4]]],38);
   for(let i=0;i<32;i++){
    const a=TAU*i/32,x=1.51*sin(a),z=1.51*cos(a),h=.22+.23*(1+sin(i*42+id));
    if(id%3===1)lathe(x,0,z,[[.16,0],[.19,.22,'#2a7663'],[0,h+.26,ink]],6);
    else{block(x,h/2,z,.106,h/2,.12,'#293464');block(x,h,z,.12,.042,.13,i%2?ink:ice)}
   }
   for(let i=0;i<ps.length;i++){
    const p=pt(ps[i]),q=pt(ps[(i+1)%ps.length]);
    coachRod(p,q,.113,i%9===0?white:ink,7);
    if(i%34===0&&p[1]>.29)coachRod([p[0],0,p[2]],p,.054,chrome,6);
    p[1]+=.041;q[1]+=.041;coachRod(p,q,.097,navy,7);
    if(i%5<2){p[1]+=.098;q[1]+=.098;coachRod(p,q,.012,white,4)}
   }
   rim(5.2,.012,.031,ink,72)
  }));
  for(let j=0;j<3;j++){
   const v=(t*.067+j*.31)%1*ps.length,i=Math.floor(v),a=pt(ps[i]),b=pt(ps[(i+1)%ps.length]),p=a.map((x,k)=>x+(b[k]-x)*(v-i)),d=ps[i];
   const hop=d.glideZone?.43:d.type==='jump'?.22:0,h=Math.atan2(b[0]-a[0],b[2]-a[2]);
   smallCar([0,1,6][j],p[0],p[1]+.14+hop,p[2],h,.216,d.pitch||0);
   if(d.glideZone)place(asset('kite',()=>{for(let k of [-1,1])quad([0,0,.33],[k*.74,-.07,-.12],[k*.45,0,-.24],[0,-.05,-.11],ink)}),p[0],p[1]+1,p[2],h)
  }
  giant(id,t,2.8,1.65);
  // Miniature ocean world and twelve orbiting course markers.
  const theta=.61*sin(t*.47)+.47*(1-(calm()?1:ease01(Math.min(1,festAge()*1.5))));
  const X=-5.46*cos(theta)+1.27*sin(theta),Z=5.46*sin(theta)+1.27*cos(theta);
  place(asset('ocean',()=>{
   orb(0,0,0,.83,.83,.83,'#1264dc',36,18);
   for(let j=-6;j<=6;j++)for(let k=0;k<30;k++){
    if(sin(k*.78+j*.83)+cos(k*.5-j*1.41)<.53)continue;
    let a=k*TAU/30,b=j*.195;orb(.82*sin(a)*cos(b),.82*sin(b),.82*cos(a)*cos(b),.095,.094,.093,'#31ecb3',6,4)
   }
   rim(1.19,0,.019,ice)
  }),X,2.15,Z,t*.57,.28,.22);
  for(let i=0;i<12;i++){
   let a=t*.57+i*TAU/12,r=i===id?.137:.081;
   place(asset('moon'+i,()=>orb(0,0,0,r,r,r,sentinels[i][1],9,6)),X+1.26*cos(a),2.15+.27*cos(a),Z+1.26*sin(a))
  }
  return route.high
 }
 function court(id,t,ink){
  const site=festCourts[id]??=courtyard(id),f=.0215;
  if(id){bindVenue(id);gl.uniform1f(u.arenaMode,2);
    place(asset('districtMini'+id,()=>{
      site.mesh({quad,finish:venueQuad});districtArt(site,id);worldStands(id,quad,false,true)
    },f*.83));
    stadiumIcon((name,fn)=>asset(name,fn,f*.83),id,t,0,1.1,0,t*.28,f*.83);
    for(let j=0;j<4;j++){const a=t+j*pi/2,x=3.36*Math.tanh(2.2*sin(a)),z=3.36*Math.tanh(2.2*cos(a));smallCar(j,x,.05+site.surface(x/(f*.83),z/(f*.83)).y*f*.83,z,a+pi/2,.24)}
    gl.uniform1f(u.arenaMode,0);return
  }
  place(asset('court',()=>{
   drum(0,-.47,0,5.65,.45,ink,navy,56);
   for(let j=1;j<6;j++)rim(j,.01,.019,j%2?ink:chrome);
   for(const b of id?site.cover:site.towers){
    let x=b.x*f,z=b.z*f,w=id?b.w*f:.98,l=id?b.l*f:.93,h=id?b.h*.048:.48;
    for(let j=0;j<(id?1:2);j++){
     let y=j*.67;
     block(x,y+h*.5,z,w,h*.5,l,'#273479');block(x,y+h,z,w+.02,.036,l+.02,b.color||ink);
     block(x,y+h+.05,z,w*.91,.024,l*.91,chrome)
    }
   }
   for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++)block(.23*x,.061,.23*z,.104,.051,.104,[ice,pink,violet,gold][(x+z+8)%4])
  }));
  disco(t,2.36,.9);
  for(let j=0;j<4;j++){let a=t+j*pi/2;smallCar(j,4.57*sin(a),.03,4.57*cos(a),a+pi/2,.24)}
  let phase=t%1,k=Math.floor(t)%3;
  if(k===2){for(let j=0;j<9;j++)place(asset('flame'+j%2,()=>orb(0,0,0,.14,.34,.14,j%2?sun:pink)),(j-4)*.37,.48+.19*sin(t*12+j),-2.23,0,0,.32*sin(t*11+j))}
  else place(asset('shot'+k,()=>{if(k)orb(0,0,0,.24,.24,.24,sun);else{orb(0,0,0,.14,.14,.54,white);orb(0,0,.41,.131,.13,.23,pink);orb(0,0,-.61,.12,.12,.29,sun)}}),-3.6+7.2*phase,.62+(k?2.48:.55)*sin(pi*phase),-2.02,pi/2,.24*cos(pi*u))
 }
 function venue(out,id,battle,t,u,ink){
  if(!start('venue'+battle+'/'+id+'/'+bonusRun,800,400,t))return false;
  camera(800,400,.61*sin(t*.47)+.47*(1-u),.55+.1*cos(t*.65),15,0,6.89+2.33*(1-u));
  if(battle)court(id,t,ink);else track(id,t,ink);
  copy(out,true);return true
 }

 function workshop(ch,t,yaw){
  const ink=enamel[ch],v=ease01(festAge()*1.5);
  dais(2.25,ink,yaw*2.7);
  place(asset('lift'+ch,()=>{
   drum(0,-.82,0,6,.36,navy,black,48);
   for(let i=0;i<4;i++)rim(2.42+.58*i,-.432,.026,i%2?ink:chrome);
   for(let k of [-1,1]){
    block(k*3.43,1.58,2.8,.42,2,.43,navy);
    for(let j=0;j<9;j++)block(k*3.43,j*.44,2.35,.33,.067,.056,j%2?ice:ink);
    for(let i=0;i<5;i++)block(k*(1.71+i*.29),1.66,4,.068,2,.14,i%2?chrome:ink)
   }
   halo(0,1.05,3.58,2.39,ink,.12);halo(0,1.05,3.59,2.68,ice,.043)
  }));
  for(let k of [-1,1]){
   const a=k*(.53+.87*v),x=k*3.04,y=3.47,X=x+1.03*sin(a),Y=y-1.03*cos(a);
   place(asset('arm'+ch,()=>{
    block(0,-.5,0,.139,.51,.185,ink);block(0,-.5,-.2,.082,.41,.021,white);
    for(let i=0;i<2;i++){orb(0,-1.03*i,0,.226,.224,.221,chrome);orb(0,-1.03*i,-.14,.15,.15,.106,navy)}
   }),x,y,1.42,0,0,a);
   place(asset('claw',()=>{
    block(0,-.51,0,.096,.49,.13,chrome);block(0,-.93,0,.23,.124,.19,navy);
    for(let j of [-1,1])coachRod([j*.14,-.94,0],[j*.28,-1.36,0],.066,ice)
   }),X,Y,1.42,0,0,-k*(1.13-.71*v))
  }
 }
 function trailer(out,t){
  if(!start('title',gpSmall?576:detail>1?960:704,gpSmall?324:detail>1?540:396,t))return false;
  const a=t*.56,d=9+1.8*cos(a),x=1.32*sin(t*.93);
  camera(canvas.width,canvas.height,.44*sin(a),.19+.15*(1+cos(a)),d,1.22,5.62+.65*cos(a),0,0,x,0);
  place(asset('stadium',()=>{
   block(0,-.32,9,7,.31,19,'#252e55');
   for(let k of [-1,1]){
    block(k*6,-.11,9,.12,.14,18,ice);
    for(let i=0;i<12;i++){
     const z=-9+3*i;
     block(k*7.8,.86,z,1.17,.91,1.5,navy);
     block(k*7.1,1.79,z,.93,.1,1.49,i%2?pink:ice);
     for(let j=0;j<4;j++)block(k*(7+j*.56),2.3+j*.53,z,.39,.21,1.48,[ice,chrome,violet,pink][j]);
     if(i%2)block(k*8.64,4,z,.083,4,.12,white)
    }
   }
   for(let i=0;i<3;i++){halo(0,0,8+i*6,6.46,i%2?ice:pink,.24,48,pi);halo(0,0,8+i*6,6.83,white,.071,48,pi)}
  }));
  place(asset('stripes',()=>{
   for(let j=-5;j<15;j++)for(let k of [-1,1]){
    block(2*k,.015,2*j,.061,.012,.51,white);block(k*5.54,.025,2*j,.31,.043,.94,j%2?white:pink)
   }
  }),0,0,(t*17)%4);
  for(let j=0;j<4;j++){
   const u=t*2.6+j*2,b=Math.max(0,sin(u)),jump=1.06*b*b;
   smallCar([0,1,6,2][j],(j-1.5)*2.57+.64*sin(t+j),.03+jump,1.68*sin(a+j)+.7,pi+.28*cos(t+j),.91,.29*b*cos(u),.11*sin(u))
  }
  const shower=asset('firework',()=>{for(let j=0;j<24;j++){
   const v=j*pi/12;coachRod([1.09*sin(v),1.09*cos(v),.4*cos(3*v)],[1.36*sin(v),1.36*cos(v),.5*cos(3*v)],.033,[gold,ice,pink][j%3],5)
  }});
  for(let k of [-1,1])place(shower,k*4.79,5.9+1.03*sin(a+k),11+4*cos(t+k),a,0,t);
  copy(out,true,0,0,canvas.width,canvas.height);return true
 }
 function run(fn,...args){

  try{return fn(...args)}catch(err){failed=true;console.warn('Menu 3D fallback',err);return false}
  finally{if(gl&&!dead){gl.disable(gl.SCISSOR_TEST);gl.uniform2f(u.titan,0,0);gl.uniform4f(u.motion,0,0,0,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture)}}
 }
 return {stage:(...args)=>run(stage,...args),cards:(...args)=>run(cards,...args),venue:(...args)=>run(venue,...args),trailer:(...args)=>run(trailer,...args),workshop,release}
})();
render.salon=salon;












render.studio=(out,ch,yaw,driver=-1,beat=0,entry=0)=>{const actor=ch===-1;if(actor)ch=0;frustum=null;try{if(dead)return false;if(!gl)init();if(!gl||gl.isContextLost())return false;let w=out.width,h=out.height;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.useProgram(program);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform3f(u.keyLight,-.45,.85,-.3);gl.uniform3f(u.gradeColor,1,1,1);gl.uniform1f(u.reflectionPower,0);gl.uniform1f(u.airlight,0);gl.uniform2f(u.bodyTilt,0,0);gl.uniform3f(u.eye,0,actor?3.66:driver<0?3.2:ch===4?3.76:3.59,-7);gl.uniform4f(u.cam,1,0,-.29,.957);gl.uniform2f(u.horizon,1,0);let f=actor?h*1.99:Math.min(h*(driver<0?2.08:ch===4?1.63:1.81),w*1.42);gl.uniform2f(u.lens,2*f/w,2*f/h);bindPaint();let key=(actor?'driver':'studio')+painted+driver+'/'+ch+tour.paint+!!tour.special+kitKey(ch);if(render.lastKey&&render.lastKey!==key&&models.has(render.lastKey)){const prev=models.get(render.lastKey),index=buffers.indexOf(prev.b);gl.deleteBuffer(prev.b);if(index>=0)buffers.splice(index,1);models.delete(render.lastKey)}render.lastKey=key;if(!models.has(key)){
 const parts={},m=make(()=>actor?showcaseDriver(driver,parts):kart(driver,ch,false,false,true,parts));
 if(actor){for(const part of Object.values(parts))part.b=m.b;m.parts=parts}else m.split=parts.split;
 models.set(key,m)
}// A display stand has a level contact plane. Never inherit a race pose.
gl.uniform4f(u.contactFrame,1,0,1,0);gl.uniform4f(u.ride,0,0,0,0);
coachState({c:ch},true,false,true);gl.uniform1f(u.tireLoss,0);gl.uniform4f(u.axles,...runningGear[ch].slice(1,4),ch===4?.48:0);gl.uniform3f(u.rigging,0,0,0);
gl.uniform3f(u.climate,0,0,calm()?0:performance.now()*.001%90);gl.uniform4f(u.acting,0,0,0,0);gl.uniform4f(u.mood,0,0,0,0);gl.uniform4f(u.cabin,0,0,0,0);gl.uniform4f(u.motion,.001,0,0,0);if(!actor&&panel==='fleet'){
 gl.uniform4f(u.motion,0,0,0,0);salon.workshop(ch,calm()?0:performance.now()/1000,yaw);gl.uniform4f(u.motion,.001,0,0,0)
}if(actor)drawDancer(models.get(key),driver,festCelebrate(driver,clubPose(driver,beat,calm())));else{
 const m=models.get(key);
 if(entry&&m.split){
  place({b:m.b,n:m.split},0,0,0,yaw);
  const x=2.1*ease01(entry);
  place({b:m.b,first:m.split,n:m.n-m.split},x*cos(yaw),1.11*sin(entry*Math.PI)-.37*entry,-x*sin(yaw),yaw,0,-.21*sin(entry*Math.PI))
 }else place(m,0,0,0,yaw)
}gl.uniform4f(u.motion,0,0,0,0);out.getContext('2d').drawImage(canvas,0,0);return true}catch{return false}};render.flatGiantWake=flatGiantWake;render.leaderPoint=challenge;render.axles=runningGear;return render})();

// Project short-lived illustrated effects through the active chase camera.
let fxCamera=null,fxLast=0,fxPath=null;
const quiet=window.matchMedia('(prefers-reduced-motion: reduce)'),palette=['#4affc7','#61e8ff','#58caff','#ff789b','#cf93ff','#ffce52','#ff87dd','#85ffe4','#ff853a','#91eeff','#ffe688','#6ffaff','#fff1c5','#ffbc5c'];
for(const id of techArms)palette[id]=GPItemArt.colors[id];
const light=document.createElement('canvas');light.width=64*palette.length;light.height=64;
palette.forEach((c,i)=>{let g=light.getContext('2d'),x=i*64+32,rad=g.createRadialGradient(x,32,0,x,32,32);rad.addColorStop(0,'#fff9ee');rad.addColorStop(.16,c+'de');rad.addColorStop(.46,c+'56');rad.addColorStop(1,c+'00');g.fillStyle=rad;g.fillRect(i*64,0,64,64)});
function halo(i,x,y,r){ctx.drawImage(light,64*i,0,64,64,x-r,y-r,r*2,r*2)}
function jewel(x,y,r,n=4,inner=.33,angle=0){ctx.beginPath();for(let j=0;j<n*2;j++){let a=j*Math.PI/n+angle,v=j%2?r*inner:r;ctx.lineTo(x+cos(a)*v,y+sin(a)*v)}ctx.closePath();ctx.fill()}
function sigil(i,r){
 ctx.save();ctx.scale(r,r);ctx.lineWidth=.15;ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=ctx.fillStyle='#fff9e7';
 function line(...v){ctx.beginPath();for(let j=0;j<v.length;j+=2)ctx.lineTo(v[j],v[j+1]);ctx.stroke()}
 switch(i){
 case 0:case 13:for(let d of [-.3,.27])line(-.65,d+.29,0,d-.2,.65,d+.29);break;
 case 1:line(0,-.85,.75,-.47,.65,.35,0,.91,-.65,.35,-.75,-.47,0,-.85);break;
 case 2:for(let d of [.38,.79]){ctx.beginPath();ctx.arc(0,0,d,0,TAU);ctx.stroke()}break;
 case 3:line(-.62,.58,0,-.85,.62,.58,0,.22,-.62,.58);break;
 case 4:for(let d of [-1,0,1]){ctx.beginPath();ctx.ellipse(d*.47,.18-d*d*.32,.22,.36,-.25,0,TAU);ctx.fill()}break;
 case 5:for(let d of [-1,0,1])jewel(d*.55,d*d*.35-.23,.42);break;
 case 6:ctx.beginPath();ctx.ellipse(0,.29,.52,.39,0,0,TAU);ctx.fill();for(let d of [-1.5,-.5,.5,1.5]){ctx.beginPath();ctx.ellipse(d*.41,-.52+.15*d*d,.15,.22,d*.28,0,TAU);ctx.fill()}break;
 case 7:line(-.52,-.66,-.52,.25,-.3,.59,.3,.59,.52,.25,.52,-.66);break;
 case 8:jewel(0,0,.91,3,.47,-Math.PI/2);line(-.18,.44,0,.93,.18,.44);break;
 case 9:for(let j=0;j<6;j++){ctx.rotate(TAU/6);line(0,0,.91,0);line(.72,-.18,.5,0,.72,.18)}break;
 default:jewel(0,0,.84)}
 ctx.restore()
}
// Layered silhouettes keep effects legible over bright skies and dark asphalt.
function filament(points,color,width){
 ctx.beginPath();points.forEach(([x,y],j)=>j?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.lineJoin='round';ctx.lineCap='round';
 for(let [tone,w] of [['#18203b99',width+2],[color,width],['#fffcee',width*.29]]){ctx.strokeStyle=tone;ctx.lineWidth=w;ctx.stroke()}
}
function shard(x,y,dir,len,width,color){
 ctx.save();ctx.translate(x,y);ctx.rotate(dir);ctx.beginPath();ctx.moveTo(-len*.28,0);ctx.lineTo(0,-width);ctx.lineTo(len,0);ctx.lineTo(0,width);ctx.closePath();ctx.fillStyle=color;ctx.strokeStyle='#263255b0';ctx.lineWidth=1.5;ctx.stroke();ctx.fill();ctx.beginPath();ctx.moveTo(0,-width);ctx.lineTo(len,0);ctx.lineTo(-len*.14,0);ctx.fillStyle='#fff9ed';ctx.fill();ctx.restore()
}
function bloom(i,kind,r,t){
 let u=1-(1-t)**2,c=palette[i],hit=kind==='hit',block=kind==='block',flat=kind==='land'||i===4||i===6||i===7,rad=r*(.35+.87*u);
 ctx.save();
 if(t<.25){ctx.globalAlpha*=.65*(1-t*4);halo(i,0,0,r*.92)}ctx.restore();
 ctx.save();
 if(block||i===1){for(let j=0;j<6;j++){let a=j*Math.PI/3,pt=d=>[rad*cos(d),rad*sin(d)*.84];filament([pt(a-.44),pt(a),pt(a+.44)],c,r*.075)}}
 else if(i===9&&kind==="use"){ctx.translate(0,r*.43);for(let j=0;j<12;j++){let a=j*TAU/12;shard(cos(a)*rad*1.44,sin(a)*rad*.30,Math.atan2(sin(a)*.31,cos(a)),r*.28,r*.05,c)}}else if(i===9||hit&&i!==4){for(let j=0;j<10;j++){let a=j*TAU/10+.17,reach=rad*(.56+.18*(j%3));shard(cos(a)*reach,sin(a)*reach*.65,a,r*(i===9?.55:.38)*(1-t*.6),r*(i===9?.095:.055),c)}}
 else if(flat||i===2){let squash=flat?.29:.67;for(let wave=0;wave<2;wave++){let size=rad*(wave?.82:1.44);ctx.beginPath();ctx.ellipse(0,flat?r*.32:0,size,size*squash,0,0,TAU);for(let [tone,l] of [['#1a254b99',.084],[c,.061],['#fffcea',.018]]){ctx.strokeStyle=tone;ctx.lineWidth=r*l;ctx.stroke()}}}
 else if(kind==='pickup'||kind==='launch'){for(let j=-2;j<=2;j++)shard(j*rad*.44,-rad*(.2+.23*(j&1)),-1.57+j*.13,r*.38,r*.048,c)}
 ctx.restore()
}
function exhaust(i,x,y,r,side,phase){
 ctx.save();ctx.translate(x,y);ctx.rotate(-side*.25);let len=r*(i===8?1.04:.71)*(1+.09*sin(phase*24));
 halo(i,0,len*.22,r*.36);
 for(let [color,scale] of [[palette[i],1],['#ffebac',.68],['white',.39]]){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-r*.107*scale,0);ctx.quadraticCurveTo(-r*.16*scale,len*.23,0,len*scale);ctx.quadraticCurveTo(r*.17*scale,len*.21,r*.10*scale,0);ctx.fill()}
 ctx.restore()
}
let sightMask=0;
function sightFrame(k,w,h,cam,project){
 const id=k.item>0&&k.item!==4&&!defensive(k.item)?k.item:k.superReady?3:0;
 if(!id||k.down)return null;
 const ahead=Math.min(30,sightRange(id)),point=project({x:k.x+sin(k.h)*ahead,z:k.z+cos(k.h)*ahead},k.battleY+1.15+hoverLift(k));
 if(!point)return null;
 const r=lim(cam.F*.092,20,68),marks=new Map();
 for(const a of W.k){
   if(!sightClear(k,a,id))continue;
   const y=1.15+hoverLift(a),p=project(a,y);
   if(!p||p.x<0||p.y<0||p.x>w||p.y>h)continue;
   const dx=Math.max(0,Math.abs(p.x-point.x)-p.s*docks[a.c][0]),dy=Math.max(0,Math.abs(p.y-point.y)-p.s*1.1);
   const radius=r*(a.slot===k.lock?1.4:1);
   if((Math.hypot(dx,dy)>radius&&!(dx<=radius&&dy<=cam.F*.37&&Math.abs(a.battleY-k.battleY)>3))||arenaCameraHit(cam,{x:a.x,y:a.battleY+y,z:a.z}))continue;
   marks.set(a.slot,p)
 }
 return {point,r,marks}
}
 function screenPoint(cam,w,h,limit,a,y=0){let dx=a.x-cam.x,dz=a.z-cam.z,dy=(cam.flat&&!W.bowl?0:height(a.x,a.z)+(a.q!=null?poseRoad(a).y:0))+y-cam.y,fw=dx*cam.sn+dz*cam.cs,z=fw*cam.co+dy*cam.si;if(z<3||z>115)return null;let s=cam.F/z,x=w/2+(dx*cam.cs-dz*cam.sn)*s,Y=h*(cam.flat?.42:.405)-(dy*cam.co-fw*cam.si)*s;if(cam.roll){let a=x-w/2,b=Y-h*.405;x=w/2+a*cos(cam.roll)-b*sin(cam.roll);Y=h*.405+b*cos(cam.roll)+a*sin(cam.roll)}return x< -limit||x>w+limit||Y< -limit||Y>h+limit?null:{x,y:Y,s}}
function galleryLight(k){
 if(W.bowl||k.cutT!=null||k.fall)return 0;
 const i=trackIndex(k.q),{a,b,t}=segment(k);
 if(a.type!=='tunnel')return 0;
 const entry=path[(i+N-1)%N].type==='tunnel'?1:t;
 const exit=b.type==='tunnel'?1:1-t;
 return lim(Math.min(entry,exit)*1.5,0,1)
}
function raceLighting(k,w,h){
 let small=quiet.matches||$('subtle').checked,cam=fxCamera,limit=Math.min(h,w)*(small?.185:.235);
 const proj=(a,y=0)=>screenPoint(cam,w,h,limit,a,y);
 ctx.save();
 if(!small&&!W.bowl&&W.time>0&&k.q>=(W.trial?1:3)*N-12){
   const left=k.end!=null?0:path[path.length-1].floorMetres-path[trackIndex(k.q)].floorMetres;
   if(left<100&&(k.end==null||W.time-k.end<1.7)){
     ctx.save();ctx.globalAlpha=.86*ease01(1-left/100);
     for(let n=0;n<84;n++){
       const u=(W.time*.81+n*.618)%1;
       ctx.save();ctx.translate(w*((n%2?.78:.02)+.2*(.5+.5*sin(n*37+u))),h*(u*1.18-.16));
       ctx.rotate(n+u*8);ctx.fillStyle=['#ffda43','#ff629f','#54ffff','#fffbea'][n%4];
       ctx.fillRect(-2,-5,4,10*cos(n+u*11));ctx.restore()
     }
     ctx.restore()
   }
 }
 if(detail&&!cam.flat){
   ctx.save();ctx.globalCompositeOperation='lighter';
   for(const a of W.k){
     if(a.fall||a.end!=null&&a!==k||dist(k,a)>39||Math.abs(bankOf(a))>.45)continue;
     const front=cos(a.h-Math.atan2(cam.sn,cam.cs))<0,dir=front?1:-1;
     const spread=a.c===5||a.c===7?.14:.55;
     for(const side of [-1,1]){
       const at={x:a.x+dir*1.35*sin(a.h)+side*spread*cos(a.h),z:a.z+dir*1.35*cos(a.h)-side*spread*sin(a.h)};
       let p=proj(at,poseRoad(a).y+hopHeight(a)+.76+(a.c===4?.48:0));
       if(!p)continue;ctx.globalAlpha=front?.47:.30+.55*lim((a.dive||0)*1.7,0,1);
       halo(front?12:3,p.x,p.y,lim(p.s*.6,3,limit*.31))
     }
   }
   if(!W.bowl)for(let j=0;j<9;j++){
     const p=path[trackIndex(k.q+j)];
     if(!p.magnet&&W.id!==9)continue;
     for(let sign of [-1,1]){
       let q=proj(offset(p,sign*(p.magnet?6:12)*p.width),(p.y||0)+.22);
       if(q){ctx.globalAlpha=.4;halo(1,q.x,q.y,lim(q.s*1.35,5,limit*.37))}
     }
   }
   ctx.restore()
 }
 ctx.restore()
}
// Drift plumes are anchored at the rear axle in world space.
let tyreMist=[],mistTime=-1,mistPath;
function trailMist(k,w,h){
 if(mistPath!==path||W.time<mistTime||calm()||!detail){tyreMist=[];mistPath=path;mistTime=W.time;return}
 if(W.time-mistTime>.037){
   mistTime=W.time;
   for(const a of W.k){
     if(a.fall||a.assist||a.air||a.end!=null||dist(a,k)>32||a.v<10||(!a.charge&&!a.spinUntil))continue;
     const bike=a.c===5||a.c===7;
     for(const s of bike?[0]:[-1,1]){
       const x=a.x-1.15*sin(a.h)+s*.84*cos(a.h),z=a.z-1.15*cos(a.h)-s*.84*sin(a.h);
       tyreMist.push({x,z,y:poseRoad(a).y+.19,t:W.time,s,seed:a.slot+W.time*7})
     }
   }
   tyreMist=tyreMist.filter(p=>W.time-p.t<(W.bowl?.57:.72)).slice(-detail*24)
 }
 ctx.save();
 for(const p of tyreMist){
   if(W.bowl&&arenaCameraHit(fxCamera,p))continue;
   const f=(W.time-p.t)/(W.bowl?.57:.72),q=screenPoint(fxCamera,w,h,80,p,p.y+f*.8);
   if(!q||f>1)continue;
   ctx.globalAlpha=.26*ease01(f/.095)*(1-f)**2;ctx.fillStyle=W.id===5?'#f6cf96':W.id===4?'#ffb57e':'#edf6ff';
   ctx.beginPath();ctx.arc(q.x+q.s*f*(p.s*.5+.25*sin(p.seed)),q.y,Math.min(h*.095,q.s*(.17+f*.77)),0,TAU);ctx.fill()
 }
 ctx.restore()
}
function effects(k,w,h){
 trailMist(k,w,h);
 let small=quiet.matches||$('subtle').checked,cam=fxCamera,limit=Math.min(h,w)*(small?.185:.235);
 const proj=(a,y=0)=>screenPoint(cam,w,h,limit,a,y);
 ctx.save();
 if(W.bowl){
   ctx.save();ctx.textAlign='center';ctx.font='bold 11px system-ui';ctx.shadowColor='#080e20';ctx.shadowBlur=4;
   for(const a of W.k)if(a!==k&&!a.down&&dist(k,a)<66){
     const p=proj(a,3.65);if(!p||arenaCameraHit(cam,{x:a.x,y:a.battleY+2,z:a.z}))continue;
     if(W.rule===1||W.rule===3||W.rule===6){ctx.fillStyle='white';ctx.fillText(allied(k,a)?'ALLY':W.rule===6?'TITAN':'RIVAL',p.x,p.y-7)}ctx.fillStyle='#0b172d';ctx.fillRect(p.x-21,p.y-4,42,6);ctx.fillStyle=a.hp<35?(tour.leagueColor?'#ffc94a':'#ff6c57'):(tour.leagueColor?'#65ceff':'#56fbd1');ctx.fillRect(p.x-20,p.y-3,.4*a.hp,4)
   }
   for(const [i,b] of boxes.entries())if(dist(k,b)<29&&Math.abs(k.battleY-(b.y||0))<3){
     if(W.cool[i]>W.time){
       const p=proj(b,(b.y||0)+1.18);
       if(p&&!arenaCameraHit(cam,{...b,y:b.y+1.18})){ctx.fillStyle='#fff5b4';ctx.fillText('↻ '+Math.ceil(W.cool[i]-W.time)+'s',p.x,p.y)}
       continue
     }
     const p=proj(b,(b.y||0)+3.35);if(!p)continue;
     ctx.fillStyle='#fff';ctx.fillText(arsenal[supply(i)],p.x,p.y)
   }
   if(k.cache){
     const left=k.cache.end-W.time,slot=armTypes[Math.floor(W.time*12)%armTypes.length];
     ctx.fillStyle='#091932df';ctx.fillRect(w/2-88,h*.69-16,176,26);
     ctx.fillStyle='#ffe385';ctx.fillText(small?'Opening crate':arsenal[left<.16?k.cache.id:slot],w/2,h*.69);
     ctx.fillRect(w/2-85,h*.69+5,170*lim(1-left,0,1),2)
   }
   const danger=W.shots.filter(s=>s.i===3&&s.lock===k.slot&&!k.jam&&!k.decoy).sort((a,b)=>dist(k,a)-dist(k,b))[0];
   if(danger){
     const theta=wrap(angle(k,danger)-k.h);
     ctx.save();ctx.translate(w*.5,h*.48);ctx.rotate(theta);ctx.translate(0,-Math.min(w*.27,h*.23));
     ctx.fillStyle='#ff4e52';ctx.strokeStyle='#490f2d';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(10,8);ctx.lineTo(0,4);ctx.lineTo(-10,8);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()
   }
   ctx.restore()
 }
 sightMask=0;
 if(W.bowl&&!photo&&!replay&&W.time>=0){
   const frame=sightFrame(k,w,h,cam,proj);
   if(frame){
     const {point,r,marks}=frame;
     for(const slot of marks.keys())sightMask|=1<<slot;
     const mark=marks.get(k.lock),foe=mark&&W.k[k.lock];
     ctx.save();ctx.lineWidth=2;ctx.shadowColor='#07162b';ctx.shadowBlur=4;
     ctx.strokeStyle=foe?'#5affac':marks.size?'#ffdf7e':'#fff';
     ctx.fillStyle=ctx.strokeStyle;
     ctx.beginPath();ctx.arc(foe?mark.x:point.x,foe?mark.y:point.y,2.2,0,TAU);ctx.fill();
     ctx.save();ctx.translate(foe?mark.x:point.x,foe?mark.y:point.y);
     for(let i=0;i<4;i++){ctx.rotate(TAU/4);ctx.beginPath();ctx.arc(0,0,r,.28,Math.PI/2-.28);ctx.stroke();ctx.beginPath();ctx.moveTo(r-4,0);ctx.lineTo(r+4,0);ctx.stroke()}
     ctx.restore();
     if(foe){
       const b=lim(mark.s*1.65,12,48)*(1+(small?0:.62*lim(1-(W.time-k.lockAt)*5,0,1)));
       ctx.translate(mark.x,mark.y);
       for(let i=0;i<4;i++){ctx.rotate(TAU/4);ctx.beginPath();ctx.moveTo(b*.54,b);ctx.lineTo(b,b);ctx.lineTo(b,b*.54);ctx.stroke()}
       ctx.textAlign='center';ctx.font='bold 12px system-ui';
       const label='LOCKED  ·  '+names[foe.d]+'  '+Math.round(dist(foe,k))+' m',y=-Math.max(b+19,36);
       ctx.fillStyle='#071b2ee8';ctx.fillRect(-83,y-12,166,18);ctx.fillStyle='#77ffbf';ctx.fillText(label,0,y+1);
       ctx.fillStyle='#081422';ctx.fillRect(-35,y+7,70,5);ctx.fillStyle=foe.hp>30?'#64ffb4':'#ff683e';ctx.fillRect(-34,y+8,.68*foe.hp,3);
       if(k.item===2&&k.chainTarget===k.lock&&k.chainUntil>W.time)ctx.fillText('●'.repeat(k.chain)+'○'.repeat(3-k.chain),0,b+15)
     }
     ctx.restore()
   }
 }













 for(let a of W.shots){
 // Nearby meshes already have depth-tested trails. Keep HUD markers for distant threats.
 if(W.bowl&&!cam.flat&&dist(a,k)<35)continue;
 const elevation=W.bowl?(a.y??.8)-.7:(a.y||0);let p=proj(a,elevation+.7);if(!p||!palette[a.i]||W.bowl&&arenaCameraHit(fxCamera,{x:a.x,y:elevation+.7,z:a.z}))continue;let i=a.i,r=lim(p.s*(small?.85:1.15),small?2:5,limit*.39);ctx.save();
 if(!small&&i!==4){let pts=[[p.x,p.y]];for(let n=1;n<=6;n++){let t=proj({x:a.x-sin(a.h)*n*1.6,z:a.z-cos(a.h)*n*1.6},elevation+.69);if(!t||Math.hypot(t.x-p.x,t.y-p.y)>limit*1.6)break;pts.push([t.x+(i===3?sin(n*2+W.time*12)*r*.22:0),t.y])}if(pts.length>1)filament(pts,W.bowl?cast[W.k[a.owner]?.d]?.trim||palette[i]:palette[i],Math.max(2,r*.42));for(let j=5;j>0;j--){let t=proj({x:a.x-sin(a.h)*j*1.55,z:a.z-cos(a.h)*j*1.55},elevation+.65);if(t){ctx.globalAlpha=(6-j)*.10;halo(i,t.x,t.y,r*1.6)}}}
 ctx.globalAlpha=.94;ctx.translate(p.x,p.y);if(i===4)ctx.scale(1.65,.48);halo(i,0,0,r*2.4);ctx.fillStyle=i===4?'#382554':palette[i];jewel(0,0,r,i===5?3:6,.8);sigil(i,r*.74);ctx.restore()}
 if(!small&&W.time>=0)for(let a of W.k){if(a.end!=null&&a!==k)continue;if(!a.mag&&!a.shield&&!a.boost&&!a.charge&&a.air!==2)continue;let p=proj(a,.6);if(!p)continue;let r=Math.min(limit,p.s*1.7);ctx.save();ctx.translate(p.x,p.y);
 if(a.mag||a.shield){ctx.strokeStyle=palette[a.mag?7:1];ctx.globalAlpha=.75;ctx.lineWidth=2;for(let j=0;j<3;j++){let t=W.time*1.8+j*TAU/3;ctx.beginPath();ctx.ellipse(0,-r*.3,r,r*(a.mag?.39:.78),0,t,t+1.42);ctx.stroke();halo(a.mag?7:1,cos(t)*r,-r*.3+sin(t)*r*(a.mag?.39:.78),r*.18)}}
 if(a.shield){for(let j=0;j<8;j++){let d=j*TAU/8+W.time*.38,pt=t=>[cos(t)*r,sin(t)*r*.85-r*.33];filament([pt(d-.24),pt(d),pt(d+.24)],palette[1],Math.max(2,r*.05))}}
 for(let side of [-1,1]){
 if(a.boost)exhaust(a.jet===8?8:0,side*r*.22,r*.28,r,side,W.time);
 if(a.charge>.1&&!W.bowl&&!a.air&&!small){
   const type=W.id,tick=W.time;
    const glow=a.charge>1.2?3:a.charge>.55?5:1;
    ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.68;
    halo(glow,r*side*.62,r*.31,r*.34);
    for(let j=0;j<8;j++){
      const f=j/8;ctx.globalAlpha=.64*(1-f);
      const x=side*r*(.62+.54*f)-a.turn*f*r*.32,y=r*(.31+.57*f);
      ctx.strokeStyle=palette[glow];ctx.lineWidth=Math.max(1,r*.046*(1-f));
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+side*r*.08-a.turn*r*.04,y+r*.09);ctx.stroke()
    }
    ctx.restore();
   for(let n=0;n<4;n++){
     const t=(tick*(type===6?1.65:2.1)+n*.247+a.slot*.07)%1;
     const x=side*r*(.57+t*(.74+.12*n)),y=r*(.32-.38*sin(t*Math.PI)+t*.28);
     ctx.save();ctx.globalAlpha*=.76*(1-t);ctx.translate(x,y);
     if(type===1||type===7){ctx.rotate(side*(t*5+n));ctx.fillStyle=type===1?(n%2?'#ffc4db':'#ff92be'):'#e4bb70';ctx.beginPath();ctx.ellipse(0,0,r*.095,r*.041,0,0,TAU);ctx.fill()}
     else if(type===2||type===8){ctx.strokeStyle='#c1f4ff';ctx.lineWidth=Math.max(1,r*.035);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(side*r*.06,-r*.12,side*r*.10,-r*.14);ctx.stroke()}
     else{ctx.fillStyle=type===6?'#e6f9ff':type===5?'#e5bb72':type===3||type===11?'#c7a7ff':type===4?'#ffb774':'#bac4ce';ctx.beginPath();ctx.arc(0,0,r*(type===6?.09:.045)*(1+t),0,TAU);ctx.fill()}
     ctx.restore();
   }
 }

 if(a.charge>.1){let c=a.charge>1.2?'#ff79cf':a.charge>.55?'#ffcd47':'#50ebff';for(let j=0;j<(!W.bowl&&detail>1&&a.charge>.55?11:7);j++){let u=(W.time*2.8+j*.382)%1;shard(side*r*(.67+u*.59),r*(.22+u*.27-.24*sin(u*3.14+j)),side>0?.41:2.73,r*.19*(1-u*.66),r*.029,c)}}
 if(a.air===2){
   const tip=cam.tips?.get(a.slot*2+(side>0)),color=flightKits[a.d][3];
   if(tip){
     const points=[];
     for(let i=0;i<6;i++){
       const t=i/5,trail={x:tip.x+side*t*.22*cos(a.h)-t*1.42*sin(a.h),z:tip.z-side*t*.22*sin(a.h)-t*1.42*cos(a.h)};
       const q=proj(trail,tip.y-height(trail.x,trail.z)+t*(.06*sin(W.time*9+i)-.13));
       if(!q)break;
       points.push([q.x-p.x,q.y-p.y])
     }
     if(points.length>1){
       ctx.save();ctx.lineCap='round';
       for(let i=1;i<points.length;i++){
         ctx.beginPath();ctx.moveTo(...points[i-1]);ctx.lineTo(...points[i]);
         const power=1-i/6;
         for(const [size,alpha,ink] of [[.115,.33,color],[.046,.92,color],[.018,1,'#fffcee']]){
           ctx.strokeStyle=ink;ctx.lineWidth=Math.max(1,r*size*power);ctx.globalAlpha=power*alpha;ctx.stroke()
         }
       }
       ctx.restore()
     }
   }else if(cam.flat||!cam.tips){
     const x=side*r*2.42*cos(wingSweep(a));shard(x,-r*.75,side>0?.9:2.24,r*.32,r*.048,color)
   }
 }
 }ctx.restore()}
 if(fxPath!==path){fxPath=path;fxLast=0}
 let notice='',badge='',budget=small?3:6,remote=small?1:3,sounded=false,events=Array.isArray(W.fx)?W.fx:[];
 for(let n=events.length-1;n>=Math.max(0,events.length-32);n--){let e=events[n];if(!Array.isArray(e))continue;let [seq,start,kind,item,slot,owner]=e,a=W.k[slot],age=W.time-start;if(!a||!Number.isInteger(item)||!palette[item]||!Number.isFinite(age)||age<0||age>1.05)continue;
 let block=kind==='block',hit=kind==='hit',use=kind==='use',local=slot===me||owner===me,i=block?1:item;
 if(W.bowl&&use&&item===2)continue;
 if(!notice&&slot===me&&!(W.bowl&&kind==='pickup')&&(W.bowl?arsenal[item]:items[item])&&(use||kind==='pickup'))notice=(W.bowl?arsenal[item]:items[item])+(use?' activated':' ready');
 if(!badge&&local&&(hit||block))badge=block?(slot===me?(W.bowl?'Shield active • blocked':'Shield shattered • attack blocked'):'Shield blocked '+(W.bowl?arsenal[item]:items[item])):slot===me?(W.bowl?arsenal[item]:items[item])+' • '+names[W.k[owner]?.d??0]+' • '+(()=>{const h=wrap(angle(k,W.k[owner]||k)-k.h);return Math.abs(h)>2.3?'BEHIND':Math.abs(h)<.75?'AHEAD':h>0?'RIGHT':'LEFT'})():(W.bowl?arsenal[item]:items[item])+' hit '+names[a.d];
 if(W.bowl&&!cam.flat&&['use','hit','block','pickup'].includes(kind))continue;
 let duration=small?.34:hit||block?1.02:use?.83:.69,t=age/duration;if(t>=1||budget<=0)continue;
 let p=proj(a,kind==='land'?.16:1.22);if(!p||!local&&remote<=0)continue;if(!local)remote--;budget--;let u=1-(1-t)**3,r=lim(p.s*(hit?4.05:3.05),small?8:local?19:12,limit)*(local?1:.71)*(small?.60:1),wave=r*(.28+u*.94);
 ctx.save();ctx.translate(p.x,p.y);ctx.globalAlpha=Math.min(1,(1-t)*1.75);ctx.strokeStyle=palette[i];ctx.fillStyle=palette[i];ctx.lineWidth=Math.max(1.3,r*.055);
 if(kind==='guardian'&&sentinels[item]){
   const ink=sentinels[item][1];
   ctx.strokeStyle=ink;ctx.lineWidth=Math.max(2,r*.044);
   ctx.beginPath();ctx.ellipse(0,0,wave,wave*.72,0,0,TAU);ctx.stroke();
   if(!small)for(let j=0;j<14;j++){
     const a=j*TAU/14+item,reach=wave*(1.1+.16*(j%4));
     ctx.strokeStyle=j%2?ink:'#fff9df';ctx.beginPath();
     ctx.moveTo(cos(a)*wave*.77,sin(a)*wave*.56);
     ctx.lineTo(cos(a+.065)*reach*.85,sin(a+.065)*reach*.64);
     ctx.lineTo(cos(a)*reach,sin(a)*reach*.76);ctx.stroke()
   }
   ctx.restore();continue
 }
 if(kind==='land'){ctx.strokeStyle='#d8f8ff';ctx.lineWidth=Math.max(1,r*.04);for(let j=0;j<2;j++){ctx.beginPath();ctx.ellipse(0,r*.15,wave*(1+j*.26),wave*(.22+j*.05),0,0,TAU);ctx.stroke();}if(!small)for(let j=0;j<6;j++){ctx.globalAlpha=(1-t)*.18;ctx.fillStyle='#e4f2f4';ctx.beginPath();ctx.ellipse(cos(j*TAU/6)*wave*1.2,r*.15+sin(j*TAU/6)*wave*.24-t*r*.4,r*(.12+t*.14),r*(.08+t*.12),0,0,TAU);ctx.fill();}ctx.restore();continue;}
 if(!small){bloom(i,kind,r,t);let flat=kind==='land'||use&&[4,6,7,9].includes(i);ctx.beginPath();ctx.ellipse(0,flat?r*.39:0,wave*(flat?1.55:1),wave*(flat?.31:.76),0,0,TAU);ctx.stroke();
 let rays=(hit?11:8)+detail*2;for(let j=0;j<rays;j++){let angle=TAU*j/rays+.18*i,range=wave*(.78+(j*7%5)*.12);if(i===7)range=r*(1.4-u);let x=cos(angle)*range,y=flat?r*.39+sin(angle)*range*.29:sin(angle)*range*.75,sz=r*(.06+.05*(j%3))*(1-t*.53);ctx.save();ctx.translate(x,y);ctx.rotate(angle);halo(i,0,0,sz*2.65);ctx.fillStyle=j%3?palette[i]:'#fffbea';if(i===9){ctx.beginPath();ctx.moveTo(-sz*1.7,0);ctx.lineTo(-sz*.35,-sz*.65);ctx.lineTo(sz*2.35,0);ctx.lineTo(-sz*.35,sz*.65);ctx.fill();ctx.fillStyle='white';ctx.beginPath();ctx.moveTo(-sz*.35,-sz*.65);ctx.lineTo(sz*2.35,0);ctx.lineTo(-sz*.7,0);ctx.fill()}else if(i===6&&j%3===0){ctx.rotate(-angle);sigil(6,Math.max(3,sz*1.45))}else if(i===4){ctx.beginPath();ctx.ellipse(0,0,sz,sz*.65,0,0,TAU);ctx.fill()}else{ctx.scale(i===9||hit?2.3:1.3,1);jewel(0,0,sz,block?6:4,block?.84:.37)}ctx.restore()}}
 if(hit||block||use||kind==='pickup'){ctx.translate(-r*.85,-r*(.43+.52*u));let sz=Math.max(6,r*.24);halo(i,0,0,sz*2.45);ctx.fillStyle='#192035';jewel(0,0,sz*1.1,6,.88);sigil(i,sz*.79)}
 ctx.restore()}
 badge=badge||notice;fxLast=Math.max(fxLast,W.fxId||0);if($('feedback').textContent!==badge)$('feedback').textContent=badge;ctx.restore()
}

function atmosphere(k,w,h){
 if(calm()||detail===0)return;
 const id=W.bowl?12:W.id,t=Math.max(0,W.time),speed=lim(k.v/MAX,0,1),rain=id===8||id===9;
 ctx.save();
 const exposure=(1-ease01(galleryLight(k)))*(id===12?1:.24+.76*raceWeather());
 if(weatherOn&&exposure>0){
   const ink=['#ffdc89','#ffadc8','#cefbff','#a7f2ff','#ff9b40','#efc379','#f5ffff','#ecff74','#cdefff','#96eaff','#fffede','#bad3ff','#deffff'][id];
   if(id===5||id===6||id===10||id===3){const fog=ctx.createLinearGradient(0,h*.16,0,h*.65);fog.addColorStop(0,'transparent');fog.addColorStop(.55,ink);fog.addColorStop(1,'transparent');ctx.globalAlpha=exposure*(.11+.045*sin(t*.8));ctx.fillStyle=fog;ctx.fillRect(0,0,w,h)}
   if(id===8&&t%15>13.65&&t%15<14.55){
     const f=sin((t%15-13.65)*Math.PI/.9);ctx.globalAlpha=exposure*(.13*f);ctx.fillStyle='#c2dbff';ctx.fillRect(0,0,w,h);
     ctx.globalAlpha=exposure*(.75*f);ctx.strokeStyle='#e5faff';ctx.lineWidth=1.6;ctx.beginPath();for(let j=0;j<10;j++)ctx.lineTo(w*(.745+.012*sin(j*4)-j*.006),j*h*.032);ctx.stroke()
   }
   const count=[0,27,55,88][detail]*(rain?1.6:1);
   for(let j=0;j<count;j++){
     const depth=.28+.72*((j*37%97)/97),fall=(id===4||id===7)?-.28:rain?1.47:id===5?.05:.21;
     const f=(j*.618+t*fall*(depth+.32)+200)%1;
     let x=w*((j*.317+sin(t*.9+j)*.025+t*(id===5?.4:rain?-.19:.026)+.09*sin(t*.43+id)*depth+300)%1),y=h*f;
     const r=(.6+depth*1.8)*Math.min(1.5,h/440);
     ctx.globalAlpha=exposure*((.18+.55*depth)*sin(f*Math.PI));ctx.fillStyle=ctx.strokeStyle=ink;
     if(rain||id===5||id===11){
       if(id===11){if(j%10)continue;y*=.34;x=w*(1-f)}
       ctx.lineWidth=Math.max(.65,r*.45);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(id===11?32:id===5?-16:2)*r,y-(id===5?1:6+speed*5)*r);ctx.stroke()
     }else{
       if(id===2||id===12){x=x<w/2?x*.48:w-(w-x)*.48;y=h*(.66-.21*sin(f*Math.PI))}
       ctx.beginPath();ctx.ellipse(x,y,r*(id===1?2.4:1),r*(id===1?.87:1),j+t*2,0,TAU);ctx.fill();
       if(id===7||id===4){ctx.globalAlpha*=.21;ctx.beginPath();ctx.arc(x,y,3*r,0,TAU);ctx.fill()}
     }
   }
 }
 // Keep the image single and sharp at full speed. Peripheral streaks carry the motion.
 if(speed>.64&&!photo){
   ctx.strokeStyle='#c8f5ff';ctx.lineWidth=1.25;
   for(let j=0;j<detail*10;j++){
     const phase=(t*1.9+j*.381)%1,x=(j%2?1:-1)*w*(.34+.18*phase),y=h*(.48*sin(j*18.4));
     ctx.globalAlpha=(speed-.64)*sin(phase*Math.PI)*.72;ctx.beginPath();ctx.moveTo(w*.5+x,h*.45+y);ctx.lineTo(w*.5+x*1.19,h*.45+y*1.19);ctx.stroke()
   }
 }
 ctx.restore();
}
// A small front-facing reaction inset keeps expressions readable in chase view.
function drawFace(g,d,a,x,y,r){
 const p=cast[d],ink='#16172e',fur=p.fur,light=d===2||d===7?'#cbc5dc':'#fff4dc';
 const oval=(x,y,w,h,color,angle=0)=>{g.beginPath();g.ellipse(x,y,w,h,angle,0,TAU);g.fillStyle=color;g.fill()};
 const tri=(x,y,u,v,m,n,color)=>{g.fillStyle=color;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineTo(m,n);g.closePath();g.fill()};
 g.save();g.translate(x,y);g.scale(r/50,r/50);
 oval(0,0,50,50,ink);oval(0,0,47,47,p.trim);oval(0,0,43,43,'#21395a');
 g.rotate(a.glance*.22);g.translate(0,4-12*a.nod);
 for(const s of [-1,1]){
   const tip=s*(33-16*a.ear);
   tri(8*s,-22,tip,-43-a.ear*16,34*s,-1,fur);
   tri(16*s,-22,tip*.94,-34-a.ear*14,28*s,-8,'#ef9398')
 }
 oval(0,0,36,31,fur);oval(0,14,25,16,light);
 if(d===7||d===3)oval(-15,-4,13,17,d===7?'#fff6de':'#b77b51',.35);
 if(d===0||d===6)for(let j=-1;j<=1;j++)tri(j*9-4,-27,j*9+4,-27,j*7,-16,'#b96035');
 if(d<2){
   for(let s of [-1,1]){oval(s*15,-4,18,13,d?'#7342b7':'#c3122a',s*-.19);tri(s*19,-11,s*39,-21,s*30,0,d?'#7342b7':'#c3122a')}
 }
 g.translate(a.glance*7,0);
 for(const s of [-1,1]){
    const x=s*14,h=Math.max(.06,1-a.blink-a.focus*.21);
    oval(x,0,9.5,h*11,ink);oval(x,0,8.4,h*9.6,'white');oval(x+a.glance*4,.6,6.9,8.6*h,p.iris);
    oval(x+a.glance*4,1,4.4,7.2*h,ink);
    if(h>.35)oval(x-2+a.glance*4,-3,2.15,2.15,'white');
    oval(x,-13-a.joy*3+3*a.focus,9,1.9,ink,s*(a.hurt*.44-a.focus*.51-.12));
    oval(s*8,12,10,6,light);
    for(let j=0;j<2;j++)oval(30*s,10+j*5,10,1,light,s*(j*.3-.13))
 }
 oval(0,10,4.7,3.2,'#833c50');
 oval(0,18,6+a.joy*3,1.5+a.mouth*7,ink);
 if(a.mouth>.26)oval(0,19+a.mouth*2,4+a.joy,2.7*a.mouth,'#ff868f');
 g.restore()
}
// Tangent cameras look past the hub. Show the same mesh in a side-on loop view,
// with the locked lane kept separate from the driver's moving position.
function sentinelHUD(k,w,h){
 if(!loopStage||W.bowl||W.time<0||photo)return;
 const {first,end}=loopStage,q=trackIndex(k.q);
 if(q<first-6||k.cutT!=null)return;
 const lap=Math.floor(k.q/N),s=W.volley?.lap===lap?W.volley:null;
 const [name,ink,attack]=sentinels[W.id],t=calm()?0:W.time;
 const age=s?W.time-s.time:99,impact=s?.result!=null?W.time-s.impact:99;
 const live=s&&s.result==null,mine=s?.slot===k.slot;
 const r=Math.min(64,w*.098,h*.116),x=r+Math.max(13,w*.024),y=h*.44;
 const pursuit=q>=end;
 const turn=pursuit?TAU*pursuitMetres(q)/loopStage.run.length:TAU*((q-first)+(k.railT||0))/(end-first);
 const tile=giantTile(W.id);
 const disk=(x,y,r,c,fill=true)=>{
   ctx.beginPath();ctx.arc(x,y,r,0,TAU);
   if(fill){ctx.fillStyle=c;ctx.fill()}else{ctx.strokeStyle=c;ctx.stroke()}
 };
 ctx.save();
 const aura=ctx.createRadialGradient(x,y,0,x,y,r);
 aura.addColorStop(0,ink+'9b');aura.addColorStop(.85,'#101636');aura.addColorStop(1,'#050e29');
 ctx.lineWidth=2;disk(x,y,r+3,'#09112bee');disk(x,y,r,aura);disk(x,y,r,ink,false);
 for(let j=0;j<12;j++){
   const a=j*TAU/12+t*.32;disk(x+cos(a)*r*.91,y+sin(a)*r*.91,j%3?1:1.8,ink)
 }
 ctx.save();ctx.translate(x,y+sin(t*2)*r*.044);
 const cast=live&&t?sin(Math.PI*lim(age/.6,0,1)):0;
 ctx.rotate(-cast*.18);
 const f=r*(1.77+cast*.13)/Math.max(tile.width,tile.height);
 ctx.drawImage(tile,-tile.width*f/2,-tile.height*f/2,tile.width*f,tile.height*f);
 ctx.restore();
 if(live){
   const a=pursuit?TAU*pursuitMetres(trackIndex(s.q))/loopStage.run.length:TAU*(s.q-lap*N-first)/(end-first),u=lim((age-.54)/(s.flight-.54),0,1);
   const dx=r*sin(a),dy=r*cos(a);
   ctx.strokeStyle=ink;ctx.beginPath();ctx.moveTo(x,y);
   for(let j=1;j<=8;j++){
     const d=j*u/8,b=j===8||!t?0:sin(j*7+t*23)*.062;
     ctx.lineTo(x+d*dx+b*dy,y+d*dy-b*dx)
   }
   ctx.stroke();disk(x+u*dx,y+u*dy,5,ink);disk(x+u*dx,y+u*dy,2,'white')
 }
 disk(x+sin(turn)*r,y+cos(turn)*r,5,'#081338');disk(x+sin(turn)*r,y+cos(turn)*r,3.4,'white');
 const label=(str,Y,col)=>{
   ctx.font='900 italic '+Math.max(10,r*.24)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.lineWidth=4;ctx.strokeStyle='#09112b';ctx.strokeText(str,x,Y,r*2.42);
   ctx.fillStyle=col;ctx.fillText(str,x,Y,r*2.42)
 };
 label(name,y-r-13,'white');
 if(!W.trial)label(impact<.8&&mine?s.result.toUpperCase():attack+'  '+(s?.count||0)+'/3',y+r+15,ink);
 if(live&&mine){
   const lane=pursuit?pursuitLane(k,raceProgress(k)):k.lane||0,danger=Math.abs(lane-s.lane)<2.65;
   const width=Math.min(210,w*.31),cx=w*.5,cy=h*.455;
   const unit=width/(2*Math.max(13,Math.abs(s.lane)+2.65,Math.abs(lane)+.7));
   ctx.fillStyle='#061127dd';ctx.fillRect(cx-width/2,cy-5,width,10);
   ctx.fillStyle='#ff525b';ctx.fillRect(cx+(s.lane-2.65)*unit,cy-5,5.3*unit,10);
   disk(cx+lane*unit,cy,5,'white');
   ctx.font='900 italic '+lim(h*.034,12,22)+'px system-ui';ctx.textAlign='center';
   ctx.lineWidth=4;ctx.strokeStyle='#09112b';ctx.fillStyle=danger?'#ffdf59':tour.leagueColor?'#75dfff':'#77ffcf';
   const msg=danger?(s.lane>0?'◀  DODGE':'DODGE  ▶'):'CLEAR ✓';
   ctx.strokeText(msg,cx,cy-12);ctx.fillText(msg,cx,cy-12)
 }
 if(s&&s.result!=='Miss'&&(live||impact<.44)&&Math.abs(k.q-s.q)<16){
   const m=loopMark(s.q,s.lane);
   const pt=screenPoint(fxCamera,w,h,90,m,fxCamera.flat?0:m.y-height(m.x,m.z)+.25*cos(m.pitch));
   if(pt){
     const size=lim(pt.s*2.65,10,Math.min(w,h)*.2);
     ctx.globalAlpha=live?.9:1-impact/.44;
     ctx.lineWidth=3;disk(pt.x,pt.y,size,ink,false);
     disk(pt.x,pt.y,size*.85,'#ff394233');
     for(let i=0;i<8;i++){
       const a=i*TAU/8+t*1.65,R=size*(live?.84:1+impact*3);
       disk(pt.x+cos(a)*R,pt.y+sin(a)*R,2.5,'white')
     }
     if(W.id===10&&live){
       ctx.strokeStyle=ink;ctx.beginPath();ctx.moveTo(pt.x+size*.28,pt.y-size);
       ctx.lineTo(pt.x-size*.28,pt.y);ctx.lineTo(pt.x+size*.28,pt.y);ctx.lineTo(pt.x-size*.28,pt.y+size);ctx.stroke()
     }
   }
 }
 ctx.restore()
}
function reactionInset(k,w,h){
 if(replay||W.time<0||h<300)return;
 const a=expression(k,W,calm());
 if(a.hurt<.18&&a.joy<.22&&a.focus<.55)return;
 const r=Math.min(h*.066,w*.055,38);
 const x=Math.round(w*.025+r),y=Math.min(h*.47,141+r);
 drawFace(ctx,k.d,a,x,y,r);
 if(a.passing){
   const hit=(W.fx||[]).some(e=>e[2]==='hit'&&e[5]===k.slot&&e[4]!==k.slot&&e[1]<=W.time&&W.time-e[1]<=1.05);
   const label=hit?'DIRECT HIT':'OVERTAKE';
   ctx.save();ctx.translate(x+r-2,y);ctx.font='italic 800 11px system-ui';ctx.textAlign='left';ctx.textBaseline='middle';
   const width=ctx.measureText(label).width+18;ctx.fillStyle='#081627ed';ctx.fillRect(0,-12,width,24);
   ctx.fillStyle='#68ffdc';ctx.fillText(label,9,0);ctx.restore()
 }
}
function broadcast(k,w,h){
 const t=W.time;
 if(t>=-3&&t<.92){
    const n=startSignal(t),y=Math.min(h*.196,96),r=lim(Math.min(w,h)*.024,6,13);
    ctx.save();ctx.translate(w*.5,y);ctx.fillStyle='#0b1227ed';
    ctx.beginPath();if(ctx.roundRect)ctx.roundRect(-6*r,-1.6*r,12*r,3.2*r,r);else ctx.rect(-6*r,-1.6*r,12*r,3.2*r);ctx.fill();
    for(let j=-1;j<=1;j++){
      let on=!n||j<=2-n,x=j*r*3.45;
      if(on){ctx.globalAlpha=.73;halo(n?3:0,x,0,r*2.4);ctx.globalAlpha=1}
      ctx.fillStyle=on?n?'#ff413b':'#53ffb2':'#3c445a';
      ctx.beginPath();ctx.arc(x,0,r,0,TAU);ctx.fill()
    }
    ctx.restore()
 }
 if(replay||k.end!=null){
   ctx.save();ctx.translate(w*.5,h*.79);
   ctx.fillStyle='#091029de';ctx.fillRect(-103,-17,206,34);
   ctx.fillStyle='#ffe487';ctx.font='italic 900 15px system-ui';ctx.textAlign='center';
   ctx.fillText(replay?(replay.finish?highlightKind+'  •  REPLAY':replay.mark-t<.48?'PHOTO FINISH  •  0.36×':'◆  FINISH REPLAY  ◆'):'CHEQUERED FLAG',0,6);ctx.restore();
   if(!calm()&&k.end!=null)for(let i=0;i<52;i++){
     const f=(i*.381+Math.max(0,t-k.end)*.59)%1;
     ctx.save();ctx.translate(w*((i*.67)%1),h*f);ctx.rotate(i+f*9);
     ctx.fillStyle=['#ffce51','#60ffd6','#ff6285','#f8fdff'][i%4];ctx.fillRect(-2,-4,5,9);ctx.restore()
   }
 }
}
function gridWelcome(w,h){
 const progress=lim((W.time+GRID_INTRO+START_COUNT)/GRID_INTRO,0,1);
 const width=Math.min(w*.65,390),size=Math.min(width/10,h*.069,28);
 const cup=W.cup?W.id>>2:-1,accent=cup<0?'#8cfff0':cupColors[cup];
 const score=W.cupBoard?.[me],extra=W.cup&&score;
 const half=size*(W.bowl?2.05:extra?1.73:1.31),y=Math.max(49+half,h*(W.bowl?.27:.71));
 if(!W.bowl&&progress<.48&&loopStage&&detail&&!calm()){
  const [name,ink,attack]=sentinels[W.id],tile=giantTile(W.id),s=Math.min(w*.22,h*.31),f=ease01(progress/.1)*ease01((.48-progress)/.11);
  ctx.save();ctx.globalAlpha=f;ctx.translate(w*.5,h*.32);ctx.scale(.87+.13*f,.87+.13*f);
  const glow=ctx.createRadialGradient(0,0,0,0,0,s*.78);glow.addColorStop(0,ink);glow.addColorStop(1,ink+'00');
  ctx.fillStyle=glow;ctx.fillRect(-s,-s,2*s,2*s);const z=s/Math.max(1,tile.width,tile.height);
  ctx.drawImage(tile,-tile.width*z/2,-tile.height*z/2,tile.width*z,tile.height*z);
  ctx.font='italic 900 '+Math.max(12,s*.13)+'px system-ui';ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='#12142c';ctx.fillStyle='white';
  const title=name+' · '+attack;ctx.strokeText(title,0,s*.62,w*.87);ctx.fillText(title,0,s*.62,w*.87);ctx.restore()
 }
 ctx.save();ctx.translate(w/2,y);
 if(!calm())ctx.globalAlpha=lim((1-progress)*6,0,1);
 ctx.fillStyle='#07122bf2';ctx.beginPath();
 if(ctx.roundRect)ctx.roundRect(-width/2,-half,width,half*2,13);else ctx.rect(-width/2,-half,width,half*2);
 ctx.fill();ctx.strokeStyle=accent;ctx.lineWidth=1.4;ctx.stroke();
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=accent;
 ctx.font='900 '+Math.max(10,size*.45)+'px system-ui';
 const label=W.cup?cups[cup].toUpperCase()+'   /   RACE '+(W.id%4+1)+' OF 4':
   W.bowl?'BATTLE  /  5 MIN':'CIRCUIT '+String(W.id+1).padStart(2,'0')+(W.practice?'    •    PRACTICE    •    ':W.trial?'    •    TIME TRIAL    •    ':'    •    3 LAPS    •    ')+shortcuts.length+' ALTERNATE ROUTES';
 ctx.fillText(label,0,-half+size*.62,width-16);
 ctx.fillStyle='#fff';ctx.font='italic 900 '+size+'px system-ui';
 ctx.fillText(raceName(W),0,-half+size*1.61,width-16);
 if(W.bowl){ctx.fillStyle='#c9e5e8';ctx.font='700 '+Math.max(10,size*.43)+'px system-ui';ctx.fillText(courtTips[W.site],0,size*.72,width-16);ctx.fillText(rulesGP[W.rule],0,size*1.35,width-16);}
 if(extra){
   ctx.font='800 '+Math.max(11,size*.49)+'px system-ui';
   ctx.fillStyle=accent;ctx.fillText('Place '+score[0]+'/12    •    +'+score[1]+' last race    •    '+score[2]+' pts',0,size*1.03,width-16)
 }
 if(!calm()){ctx.fillStyle=accent;ctx.fillRect(-width*.4,half-3,width*.8*progress,3)}
 ctx.restore();
}
const itemIconCache=new Map();
function itemIcon(id){if(!itemIconCache.has(id)){const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(GPItemArt.icon(id));itemIconCache.set(id,img);}return itemIconCache.get(id);}
function updateItemButton(id){

 const b=$('use');if(b.dataset.itemId===String(id))return;b.dataset.itemId=String(id);const img=itemIcon(id).cloneNode();img.alt='';img.className='gpItemIcon';const label=document.createElement('span');label.textContent=items[id]||'Item';b.replaceChildren(img,label);b.setAttribute('aria-label',id>=0?'Use '+(W?.bowl?arsenal[id]:items[id]):'Item · empty');b.style.setProperty('--item-ink',GPItemArt.colors[id]||'#8c9aad');b.classList.remove('gpItemReady');if(id>=0)b.classList.add('gpItemReady');
}
const itemStyle=document.createElement('style');itemStyle.textContent=`#use[data-roll]{background:linear-gradient(90deg,#ffe293 var(--draw),#334064 var(--draw)) bottom/100% 5px no-repeat,linear-gradient(145deg,#253867,#10172e);color:#ffebaa}#use{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-width:76px;min-height:86px;padding:7px;border:2px solid var(--item-ink,#8c9aad);background:linear-gradient(145deg,#294258ee,#101c32f5);box-shadow:0 3px 9px #050b1c88,inset 0 1px #ffffff30;color:#fff3d8;font-weight:800}#use .gpItemIcon{width:48px;height:48px;pointer-events:none}#use[data-item-id="-1"] .gpItemIcon{opacity:.38}#use:focus-visible{outline:3px solid white;outline-offset:3px}@media(prefers-reduced-motion:no-preference){#use.gpItemReady{animation:itemReady .55s ease-out}#use.gpItemReady .gpItemIcon{animation:itemFloat 2.3s ease-in-out infinite}@keyframes itemReady{50%{box-shadow:0 0 20px var(--item-ink),inset 0 0 12px #ffffff33}}@keyframes itemFloat{50%{transform:translateY(-2px)}}}@media(max-width:600px){#use{min-width:64px;min-height:72px;padding:4px;font-size:11px}#use .gpItemIcon{width:38px;height:38px}}`;document.head.append(itemStyle);

function stadiumCanvasMaterial(c,face,index,project){
 const tile=stadiumTile(index);if(!tile||face.length<3)return;
 const pattern=tile.stadiumPattern||(tile.stadiumPattern=c.createPattern(tile,'repeat'));
 for(let i=1;i<face.length-1;i++){
   const p=[face[0],face[i],face[i+1]],screen=p.map(project),a=p[0],b=p[1],d=p[2],U=b.u-a.u,V=b.v-a.v,u=d.u-a.u,v=d.v-a.v,det=U*v-u*V;if(Math.abs(det)<.0001)continue;
   const x=screen[0][0],y=screen[0][1],X=screen[1][0]-x,Y=screen[1][1]-y,xx=screen[2][0]-x,yy=screen[2][1]-y,A=(X*v-xx*V)/det,B=(Y*v-yy*V)/det,C=(xx*U-X*u)/det,D=(yy*U-Y*u)/det;
   c.save();c.beginPath();screen.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.clip();c.transform(A,B,C,D,x-A*a.u-C*a.v,y-B*a.u-D*a.v);c.fillStyle=pattern;
   const loU=Math.floor(Math.min(...p.map(a=>a.u))),loV=Math.floor(Math.min(...p.map(a=>a.v)));c.fillRect(loU,loV,Math.ceil(Math.max(...p.map(a=>a.u)))-loU+1,Math.ceil(Math.max(...p.map(a=>a.v)))-loV+1);c.restore();
 }
}
function stadiumCanvasLights(c,local,project){
 c.save();c.globalCompositeOperation='lighter';
 const quality=typeof detail==='undefined'?2:Math.min(detail,typeof measuredFPS==='number'&&measuredFPS>0&&measuredFPS<24?0:1),steps=quality===0?4:quality===1?8:16;
 for(const [beamIndex,beam] of stadiumVisual.beams.entries()){
   if(quality<2&&beamIndex%2)continue;
   const at=t=>({x:beam.from.x+(beam.to.x-beam.from.x)*t,y:beam.from.y+(beam.to.y-beam.from.y)*t,z:beam.from.z+(beam.to.z-beam.from.z)*t});
   for(let j=0;j<steps;j++){
     const center=at((j+.5)/steps),cover=arenaDeck.raycast(fxCamera,center);if(cover&&cover.t<.99)continue;
     let a=local(at(j/steps)),b=local(at((j+1)/steps));if(a.z<1&&b.z<1)continue;
     if(a.z<1){const t=(1-a.z)/(b.z-a.z);a={x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:1};}
     if(b.z<1){const t=(1-b.z)/(a.z-b.z);b={x:b.x+(a.x-b.x)*t,y:b.y+(a.y-b.y)*t,z:1};}
     const A=project(a),B=project(b),radius=clampStadiumRadius(beam.width*B[2]);
     const grad=c.createLinearGradient(A[0],A[1],B[0],B[1]);grad.addColorStop(0,beam.color+'22');grad.addColorStop(1,beam.color+'4a');
     c.globalAlpha=beam.power;c.strokeStyle=grad;c.lineWidth=Math.max(1,radius*.8);c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();
     c.lineWidth=1.2;c.strokeStyle=beam.color+'a0';c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();
   }
   const cover=arenaDeck.raycast(fxCamera,beam.to),v=local(beam.to);
   if(v.z>1&&(!cover||cover.t>.99)){const B=project(v),radius=clampStadiumRadius(beam.width*B[2]),spot=c.createRadialGradient(B[0],B[1],0,B[0],B[1],radius*2);spot.addColorStop(0,beam.color+'a8');spot.addColorStop(1,beam.color+'00');c.fillStyle=spot;c.beginPath();c.ellipse(B[0],B[1],radius*2,radius*.55,0,0,TAU);c.fill();}
 }
 c.restore();
}
function clampStadiumRadius(r){return Math.max(2,Math.min(70,r));}

function championshipHUD(k,w,h){
 if(!photo&&W.time>=0){
   if(W.site){
     let cue='';
     if(W.site===1||W.site===3)for(const g of venueLocks(W.site,W.time)){
       if(Math.abs(k.x)<26&&Math.abs(k.z-g.z)<30)cue=g.warn?'GATE CLOSING':g.solid?(W.site===1?'SHOOT THE ICE':'GATE CLOSED'):'PASS OPEN'
     }
     if(W.site===2||W.site===4){
       const beat=venueBeat(W.site,k.x>0?1:0,W.time);
       if(Math.hypot(Math.abs(k.x)-(W.site===2?90:82),k.z)<39){
         if(W.site===2)cue=beat.warn?'VENT IGNITING':beat.live?'HOT VENT':'';
         else cue=beat.warn?'BRIDGE LIFT SOON':beat.lift>0?(beat.p>=9.5?'BRIDGE LOWERING':beat.p>=8.5?'BRIDGE UP':'BRIDGE RISING'):''
       }
     }
     if(cue){ctx.save();ctx.translate(w/2,h*.3);ctx.fillStyle='#101932db';ctx.fillRect(-74,-12,148,24);ctx.fillStyle='#ffde78';ctx.font='900 13px system-ui';ctx.textAlign='center';ctx.fillText(cue,0,5);ctx.restore()}
   }
   const risk=stadiumThreat(k,W);
   if(risk&&(risk.seeker||risk.miss<3.2)){
     ctx.save();ctx.translate(risk.side<0?Math.max(76,w*.24):Math.min(w-76,w*.76),h*.59);
     ctx.font='900 12px system-ui';ctx.textAlign='center';
     ctx.fillStyle='#260d28e6';ctx.fillRect(-69,-11,138,22);
     ctx.fillStyle=k.shield?'#8efffa':'#ffcb75';
     const label=k.shield?'SHIELD UP':risk.seeker?'SEEKER':'INCOMING';
     ctx.fillText(risk.side<0?'◀  '+label:label+'  ▶',0,4);ctx.restore();
   }
 }

 const t=W.time,phase=championshipPhase(t),quiet=stadiumVisual.quiet;
 ctx.save();
 if(phase&&!photo&&t>=BATTLE_SECONDS-10&&w>790&&h>350){
  const size=Math.min(h*.069,w*.039,44);
  ctx.font='900 '+size+'px system-ui';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#10162a';ctx.fillStyle=t>=270?'#ffde77':'#a4ffee';
  ctx.strokeText(phase,w/2,Math.max(84,h*.225));ctx.fillText(phase,w/2,Math.max(84,h*.225));
 }
 if(!quiet&&detail){
  const event=gpLatest(W.fx,e=>e[2]==='hit'&&e[5]===k.slot);
  const age=event?t-event[1]:3;
  if(age>=0&&age<1.2){
   for(let n=0;n<28;n++){
    const f=n/28,x=(n%2?w:0)+(n%2?-1:1)*w*(.04+.24*f)*age,y=h*(.61-(.8+f*.5)*age+.85*age*age);
    ctx.globalAlpha=Math.max(0,1-age/1.2);ctx.fillStyle=n%3?cast[k.d].trim:'#fff5af';ctx.save();ctx.translate(x,y);ctx.rotate(t*6+n);ctx.fillRect(-2,-4,4,8);ctx.restore();
   }
  }
 }
 ctx.restore();
}
function draw(){
 if(photo&&photo.tour>=0&&!W.bowl&&courseTurns[photo.tour]){
  const c=courseTurns[photo.tour],q=Math.max(c.a,c.j-6),p=path[q];
  const saved=W,real=saved.k[me];
  // A camera double leaves the driver's place, lap and inventory untouched.
  const sample={...real,q,x:p.x,z:p.z,h:p.h,slide:0,air:0,cutT:null,railT:null,fall:0,hop:0,v:0,turn:0,lean:0,dive:0,boost:0,assist:0,spinUntil:0,shield:0,stun:0,charge:0,driftSide:0};
  W={...saved,k:saved.k.map((a,i)=>i===me?sample:{...a,end:0}),fx:[],shots:[],volley:null,cool:saved.cool.map(()=>Infinity)};
  try{return drawScene()}finally{W=saved}
 }
 return drawScene()
}
function hudText(node,value){const text=String(value);if(node.textContent!==text)node.textContent=text}
function hudFlag(node,key,value){if(node[key]!==value)node[key]=value}
// Reuse static course outlines while the markers move every frame.
const mapLines=new WeakMap();
function drawMapLine(points,x,y,scale,closed){
 if(typeof Path2D==='undefined'){
   ctx.beginPath();for(const p of points)ctx.lineTo(x+p.x*scale,y+p.z*scale);
   if(closed)ctx.closePath();ctx.stroke();return
 }
 let cached=mapLines.get(points);
 if(!cached||cached.scale!==scale){
   const line=new Path2D();
   for(const p of points)line.lineTo(p.x*scale,p.z*scale);
   if(closed)line.closePath();
   cached={scale,line};mapLines.set(points,cached)
 }
 ctx.save();ctx.translate(x,y);ctx.stroke(cached.line);ctx.restore()
}
function drawScene(){
 if(W.bowl){
 const first=order()[0]?.slot;
 if(W.time<leaderClock||W.time<0)leaderTime=-10;
 else if(previousLeader>=0&&first!==previousLeader&&W.time>0)leaderTime=W.time;
 previousLeader=first;leaderClock=W.time;
 const quiet=calm()||paused||document.hidden,levels=stadiumMeter.read(performance.now(),musicOn&&!paused&&!document.hidden);stadiumVisual={time:music.currentTime||0,crowdTime:Math.max(0,W.time),quiet,levels,beams:W.site?[]:GPStadium.beams((music.currentTime||0)+Math.max(0,W.time-270)*.65,levels,quiet,arenaDeck.raycast)};if(W.time>=BATTLE_SECONDS-60&&levels.active&&!quiet)for(const beam of stadiumVisual.beams){beam.power=Math.min(.48,beam.power*1.18);if(W.time>=BATTLE_SECONDS-30&&beam.from.side%2===0)beam.color='#ffcf61';}const show=levels.active&&!quiet?'reactive':'ambient';if($('play').dataset.stadiumMusic!==show)$('play').dataset.stadiumMusic=show;}
 battleLayout(W.bowl);let w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 // Draw the HUD at a stable density regardless of the 3D resolution.
 const density=Math.max(gpAppleTouch?.5:1,Math.min(devicePixelRatio||1,[1,1.3,1.6,2][detail],Math.sqrt((gpAppleTouch?1250000:1950000)/(w*h))));
 const ow=Math.round(w*density),oh=Math.round(h*density);
 if(cv.width!==ow||cv.height!==oh){cv.width=ow;cv.height=oh}
 ctx.setTransform(cv.width/w,0,0,cv.height/h,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 let k=W.k[me];
 let district=districts[W.bowl?12:W.id][W.bowl?Math.floor((Math.atan2(k.z,k.x)+TAU)%TAU/TAU*5):Math.floor(Math.max(0,k.q)%N/(N/5))];
 let approaching=null;
 if(!W.bowl){
   const guide=raceGuide(k,district);district=guide[0];approaching=guide[2];
   if($('district').dataset.cue!==guide[1])$('district').dataset.cue=guide[1];
 }else if($('district').dataset.cue)delete $('district').dataset.cue;
 if(W.bowl)district=(k.air===3?'Airborne · ':W.site?'':(k.battleY>27?'Rooftop deck':k.battleY>13?'Lower deck':'Courtyard')+' · ')+grounds[W.site];if($('district').textContent!==district)$('district').textContent=district;artwork(W.bowl?12:W.id);
 ctx.clearRect(0,0,w,h);
 if(!race3D(k,w,h)){
   const message=race3D.problem||'WebGL unavailable';
   if(message==='Restoring WebGL'&&!gridLoad){
     if(!drawScene.waiting)drawScene.waiting=performance.now();
     if(performance.now()-drawScene.waiting<8000){
       hudText($('msg'),'Restoring 3D…');return
     }
   }
   drawScene.waiting=0;
   exit('3D graphics unavailable');
   window.gpLoadIssue?.('3D could not start · '+message);
   return
 }
 drawScene.waiting=0;
 atmosphere(k,w,h);raceLighting(k,w,h);effects(k,w,h);if(photo)return;broadcast(k,w,h);if(loopStage?.run&&trackIndex(k.q)>=loopStage.first-6&&(trackIndex(k.q)<loopStage.end||W.volley?.slot===k.slot&&(!W.volley.result||W.time-W.volley.impact<1.2)))sentinelHUD(k,w,h);else reactionInset(k,w,h);raceInfo(k);
 const gauge=$('speedPod');
 hudFlag(gauge,'hidden',W.time<0||!!replay);
 if(!gauge.hidden){
    gauge.style.setProperty('--velocity',lim(Math.abs(k.v)/MAX,0,1));
    gauge.style.setProperty('--rev',k.boost?'#ffcd55':k.v>MAX*.85?'#ff7481':'#67ffef');
    hudText($('speedMPH'),Math.round(Math.abs(k.v)/MPH));
    const fill=k.boost?lim(k.boost/(k.jet===8?2.6:1.5),0,1):lim(k.charge/1.2,0,1);
    $('chargeBar').style.transform='scaleX('+fill+')';
    hudText($('chargeLabel'),k.boost?'BOOST':k.charge?'DRIFT':'TURBO')
 }
 if(W.bowl)championshipHUD(k,w,h);
 let sc=mapScale,mx=w-52,my=103;ctx.save();ctx.fillStyle='#09162dd9';ctx.beginPath();ctx.arc(mx,my,43,0,TAU);ctx.fill();ctx.strokeStyle='#88ffe59c';ctx.lineWidth=1;ctx.stroke();ctx.lineJoin='round';ctx.strokeStyle='#dbeaffb0';ctx.lineWidth=3;ctx.beginPath();if(W.bowl){for(const t of arenaDeck.towers){ctx.fillStyle=t.color+'85';ctx.fillRect(mx+(t.x-arenaDeck.half)*sc,my+(t.z-arenaDeck.half)*sc,2*arenaDeck.half*sc,2*arenaDeck.half*sc);ctx.rect(mx+(t.x-arenaDeck.half)*sc,my+(t.z-arenaDeck.half)*sc,2*arenaDeck.half*sc,2*arenaDeck.half*sc)}ctx.stroke();for(const p of arenaDeck.pads){ctx.fillStyle='#ffe695';ctx.fillRect(mx+p.x*sc-1.3,my+p.z*sc-1.3,2.6,2.6)}}else{drawMapLine(path,mx,my,sc,true);}
 if(!W.bowl){
   for(const [index,route] of shortcuts.entries()){
     const active=k.cutT!=null&&k.cutIndex===index,near=route.start===approaching;
     ctx.strokeStyle=active?'#ffdd67':near?'#ffffff':'#54efdc';
     ctx.lineWidth=active||near?2.45:1.35;ctx.beginPath();
     drawMapLine(route.pts,mx,my,sc,false);
     if(near){const p=route.pts[2];ctx.fillStyle='#65fff0';ctx.beginPath();ctx.arc(mx+p.x*sc,my+p.z*sc,2.75,0,TAU);ctx.fill()}
   }
   for(const bend of courseTurns){
   const p=path[bend.j];ctx.fillStyle='#ffda5d';ctx.beginPath();ctx.arc(mx+p.x*sc,my+p.z*sc,2.16,0,TAU);ctx.fill()
 }
 const {a,b,t}=segment(k),lap=path[path.length-1].floorMetres+dist(path[path.length-1],path[0]);
   const pace=k.end!=null?1:k.q<0?0:lim((a.floorMetres+t*Math.hypot(dist(a,b),(b.y||0)-(a.lip?0:a.y||0)))/lap,0,1);
   ctx.beginPath();ctx.arc(mx,my,43,-Math.PI/2,pace*TAU-Math.PI/2);ctx.strokeStyle='#ffcf61';ctx.lineWidth=2.8;ctx.stroke();
   const p=path[0];ctx.fillStyle='#ffffff';ctx.fillRect(mx+p.x*sc-2,my+p.z*sc-2,4,4)
 }
 if(W.bowl){
 if(W.site){ctx.fillStyle='#688cc4';for(const b of arenaDeck.banks)ctx.fillRect(mx+(b.x-b.w)*sc,my+(b.z-b.l)*sc,2*b.w*sc,2*b.l*sc);ctx.fillStyle='#fff2ad';for(const p of arenaDeck.zones){ctx.beginPath();ctx.arc(mx+p.x*sc,my+p.z*sc,2.3,0,TAU);ctx.fill()}}
 for(const v of arenaDeck.cover||[]){ctx.fillStyle=siteInk[W.site];ctx.fillRect(mx+(v.x-v.w)*sc,my+(v.z-v.l)*sc,2*v.w*sc,2*v.l*sc)}
 const pin=(p,label,c)=>{ctx.fillStyle=c;ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.fillText(label,mx+p.x*sc,my+p.z*sc+4)};
 if(W.rule===3)flagHomes.forEach((p,i)=>{pin(p,i?'M':'S',i?'#69efff':'#ffd874');if(W.flags[i]>=0)pin(W.k[W.flags[i]],'⚑','#fff')});
 if(W.rule===4)pin({x:0,z:0},'◎','#ffd874');
 if(W.rule===6)pin(W.k[11],'★','#ff985e')
 }
 const phantom=ghostPose();if(phantom){ctx.fillStyle='#53fff6';ctx.fillRect(mx+phantom.x*sc-3,my+phantom.z*sc-3,6,6)}for(let a of [...W.k.filter(a=>a!==k&&!a.down&&a.end==null),k]){ctx.fillStyle=a===k?'#ffce47':W.bowl?(allied(k,a)?'#4be5ff':tour.leagueColor?'#ffbf36':'#ff8065'):'#293043';ctx.beginPath();ctx.arc(mx+a.x*sc,my+a.z*sc,a===k?4:2,0,TAU);ctx.fill()}
 ctx.translate(mx+k.x*sc,my+k.z*sc);ctx.rotate(-k.h);ctx.fillStyle='#ffdb59';ctx.strokeStyle='#121827';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(0,8);ctx.lineTo(-5,-5);ctx.lineTo(0,-3);ctx.lineTo(5,-5);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 hudText($('hud'),W.practice?'Practice · Lap '+lim(1+Math.floor(k.q/N),1,3)+'/3':W.trial?'Time trial':W.bowl?eventsGP[W.rule]+' · '+battleClock(W.time):(order().indexOf(k)+1)+'/12 · Lap '+lim(1+Math.floor(k.q/N),1,3)+'/3');rackHUD(k);const signal=startSignal(W.time);if(signal===null)gridWelcome(w,h);
 const gridCount=!W.bowl&&!calm()&&signal!==null&&signal>0;
 $('msg').classList.toggle('gridCount',gridCount);hudText($('msg'),signal===null?'':signal>0?(signal===1&&!W.bowl&&W.time>=-.48?'GAS!':signal):W.time<.65?'GO!':k.end?'Finished':!W.bowl&&W.playerFinish!=null&&W.time-W.playerFinish>=50?'Finish in '+Math.max(0,Math.ceil(60-W.time+W.playerFinish))+'s':k.spinUntil?'Double spin':k.charge>.55?'Mini-turbo ready':k.driftSide?'Powerslide':k.hop>0?'Hop':'');
}
for(let [id,list] of [['driver',names],['car',cars],['track',courses]])list.forEach((v,i)=>$(id).add(new Option(v,i)));
// Display options stay local. Physics and multiplayer snapshots are independent of detail.
const atmospheres=['Golden hour','Blossom breeze','Sea spray','Crystal mist','Ember shower','Sand squall','Aurora snow','Firefly dusk','Thunder rain','Neon rain','Cloud drift','Meteor shower','Sea spray'];
const calm=()=>quiet.matches||$('subtle').checked;
let detail=(typeof navigator!=='undefined'&&(navigator.deviceMemory||4)>=8&&(navigator.hardwareConcurrency||4)>=8)?2:1,weatherOn=true,film=[],replay=null;
$('botPref').insertAdjacentHTML('beforebegin','<label>3D graphics<select id="gpQuality"><option>Performance</option><option>Medium</option><option>High</option><option>Ultra</option></select></label><label style="display:flex;align-items:center;gap:8px"><input type="checkbox" style="width:20px" id="gpWeather">Circuit weather</label>');
try{const n=localStorage.getItem('gp.detail');if(n!==null&&/^[0-3]$/.test(n))detail=+n;weatherOn=localStorage.getItem('gp.weather')!=='0'}catch{}
$('gpQuality').selectedIndex=detail;$('gpWeather').checked=weatherOn;
if(gpLite){detail=0;$('gpQuality').selectedIndex=0}
$('gpWeather').onchange=$('gpQuality').onchange=()=>{detail=$('gpQuality').selectedIndex;weatherOn=$('gpWeather').checked;try{localStorage.setItem('gp.detail',detail);localStorage.setItem('gp.weather',+weatherOn)}catch{}preview()};
$('route').insertAdjacentHTML('afterend','<div id="gpPreview"><canvas width="220" height="120" aria-label="Circuit map"></canvas><div><small></small><strong></strong><span></span></div></div>');
const gpStyle=document.createElement('style');
gpStyle.textContent=`#gpPreview{position:relative;display:flex;align-items:center;gap:12px;overflow:hidden;min-height:102px;padding:8px 12px;border-radius:16px;background:#121935 center 48%/cover;border:1px solid #fff3;color:white}#gpPreview canvas{width:38%;max-width:195px}#gpPreview strong,#gpPreview span{display:block}#gpPreview strong{font:900 clamp(16px,3vw,25px) system-ui}#gpPreview small{font-size:11px;letter-spacing:2px;color:#77f6e9}#gpPreview span{font-size:13px;color:#ffe4a3}#gpSkip{position:absolute;top:16%;left:50%;transform:translateX(-50%);z-index:15}#podium{filter:drop-shadow(0 10px 12px #04072388)}@media(prefers-reduced-motion:no-preference){.panel:not([hidden]){animation:gpEnter .22s ease-out}@keyframes gpEnter{from{opacity:.45;transform:translateY(6px)}to{opacity:1;transform:none}}}`;
gpStyle.textContent+=`
 #play #district{box-sizing:border-box;max-width:calc(97% - 100px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
 #play #district[data-cue]:not([data-cue=""]){background:#081630e8!important;font-weight:800!important;letter-spacing:.18px;box-shadow:0 2px 7px #02092255}
 #play #district[data-cue="fork"]{color:#88fff3;border-color:#46ffdf!important}
 #play #district[data-cue="merge"]{color:#ffdc81;border-color:#ffb640!important}
 #play #district[data-cue="flight"]{color:#b7edff;border-color:#5fdcff!important}
 #play #district[data-cue="warn"]{color:#ffdfc5;border-color:#ff9567!important}
 @media(max-width:540px){#play #district{font-size:11px!important;letter-spacing:0!important}}
 #gpPreview canvas{filter:drop-shadow(0 3px 6px #02051c9c)}
 #play #msg.gridCount{top:46%;left:50%;width:auto;transform:translateX(-50%);padding:2px 16px;border-radius:12px;color:#fff5cc;background:#071737da;border:1px solid #fff2ae;line-height:1.18}
 #menu #setupPanel #status:empty{display:none}
 #menu #gpPreview>div{min-width:0}
 @media(min-width:850px) and (max-height:880px){
   #menu:has(#setupPanel:not([hidden])){padding-block:10px}
   #menu:has(#setupPanel:not([hidden])) nav{margin-bottom:6px}
   #menu #setupPanel.panel{padding:14px 20px}
   #menu #setupPanel>button[data-back],#menu #setupPanel>button[data-options]{float:right;position:relative;z-index:1;margin:13px 12px 0 0;background:#091739ef}
   #menu #setupPanel>header{min-height:71px;margin:0;padding:8px 14px 8px 18px}
   #menu #setupPanel #garage{height:58px;width:66px;margin-right:16px}
   #menu #setupPanel #eventName{font-size:28px;margin:2px 0 0}
   #menu #setupPanel #heading{margin:7px 0;font-size:20px}
   #menu #setupPanel #fields{gap:6px 10px}
   #menu #setupPanel #fields select{min-height:38px;padding:6px 10px}
   #menu #setupPanel #info{padding:5px 9px}
   #menu #setupPanel #castFace{width:46px;height:46px}
   #menu #setupPanel #circuitRail{margin:6px 0}
   #menu #setupPanel #circuitRail div button{min-height:clamp(76px,12vh,105px)}
   #menu #setupPanel #route{margin:7px 0}
   #menu #setupPanel #gpPreview{min-height:86px;padding:5px 14px}
   #menu #setupPanel #gpPreview canvas{max-width:142px}
   #menu #setupPanel #gpPreview #loopCrest{max-width:76px}
 }
 @media(max-width:520px){
   #menu #gpPreview{display:grid;grid-template-columns:1fr auto;gap:6px 10px;padding:10px}
   #menu #gpPreview>canvas:first-child{width:100%;max-width:152px}
   #menu #gpPreview>div{grid-column:1/-1;grid-row:1}
   #menu #gpPreview #loopCrest{width:72px!important}
 }
`;
document.head.append(gpStyle);
function circuitCard(id){
 if(id===12)loadStadiumArt();
 const el=$('gpPreview'),bowl=id===12,pts=routePoints(bowl?8:id,bowl),c=el.querySelector('canvas').getContext('2d');
 el.style.backgroundImage='linear-gradient(90deg,#080d24cb,#0d122dcf 65%,#0d122d66),url("assets/gp-vistas/'+(bowl?venueSky(venueChoice):id)+'.webp")';
 el.querySelector('small').textContent=bowl?'BATTLE ARENA':'CIRCUIT  '+String(id+1).padStart(2,'0');
 el.querySelector('strong').textContent=bowl?grounds[venueChoice]:bonusNames[bonusRun]||courses[id];
 el.querySelector('span').textContent=bowl?(venueChoice?worldStyles[venueChoice][0]+' · ':'')+eventsGP[ruleChoice]+' · '+courtTips[venueChoice]:(weatherOn?atmospheres[id]:'Clear')+' · 5 alternate routes';
 let crest=$('loopCrest');
 if(!crest){
   crest=document.createElement('canvas');crest.id='loopCrest';crest.width=crest.height=220;
   crest.style.cssText='width:clamp(54px,19%,100px);height:auto;margin-left:auto;flex:none;filter:drop-shadow(0 3px 5px #060b26)';
   el.append(crest)
 }
 crest.hidden=bowl;
 if(!bowl){
   const [name,ink,attack]=sentinels[id];
   crest.dataset.giant=id;paintCrest(crest,id);loadGiant(id);
   crest.setAttribute('aria-label',name);
   const note=document.createElement('b');note.style.cssText='display:block;margin-top:4px;font-size:12px;color:'+ink;
   note.textContent=name+(val('eventMode')===3?' · Time trial': ' · '+giantEffects[id]+' · 3 shots');
   el.querySelector('span').append(note)
 }
 if(bowl){
   const previewDeck=courtyard(venueChoice);el.querySelector('canvas').setAttribute('aria-label',grounds[venueChoice]+' map');
   c.clearRect(0,0,220,120);c.save();c.translate(110,60);c.scale(.56/previewDeck.scale,.56/previewDeck.scale);
   c.fillStyle='#14233d';c.fillRect(-94*previewDeck.scale,-94*previewDeck.scale,188*previewDeck.scale,188*previewDeck.scale);
   if(venueChoice){c.fillStyle='#6388ad';for(const b of previewDeck.banks)c.fillRect(b.x-b.w,b.z-b.l,b.w*2,b.l*2);c.fillStyle=siteInk[venueChoice];for(const p of previewDeck.cover)c.fillRect(p.x-p.w,p.z-p.l,p.w*2,p.l*2);c.fillStyle='#fff';for(const p of previewDeck.zones){c.beginPath();c.arc(p.x,p.z,14,0,TAU);c.fill()}}
   for(const t of previewDeck.towers){c.fillStyle=t.color;c.fillRect(t.x-previewDeck.half,t.z-previewDeck.half,2*previewDeck.half,2*previewDeck.half);c.strokeStyle='#f6e8cb';c.lineWidth=2;c.strokeRect(t.x-previewDeck.half,t.z-previewDeck.half,2*previewDeck.half,2*previewDeck.half);c.fillStyle='#edb658';c.fillRect(t.x-23*previewDeck.scale,t.z-23*previewDeck.scale,46*previewDeck.scale,7*previewDeck.scale);}
   c.strokeStyle='#ffe89a';c.lineWidth=2;c.setLineDash([4,3]);for(const p of previewDeck.pads){c.beginPath();c.moveTo(p.x,p.z);c.lineTo(p.x+p.dx*50*previewDeck.scale,p.z+p.dz*50*previewDeck.scale);c.stroke()}c.restore();return;
 }
 if(bonusRun)for(const p of pts){p.x=-p.x;if(p.rail!=null)p.rail=-p.rail;if(p.bank)p.bank=-p.bank}
 pts.forEach((p,i)=>p.h=p.rail??angle(pts[(i+pts.length-1)%pts.length],pts[(i+1)%pts.length]));
 roundEdges(pts);
 const routes=makeCut(id,false,pts),length=lapMetres(pts),size=(length/1609.344).toFixed(2)+' mi';
 el.querySelector('span').firstChild.nodeValue=size+' per lap · '+(weatherOn?atmospheres[id]:'Clear')+' · '+stageNames[id];
 el.querySelector('canvas').setAttribute('aria-label',courses[id]+', '+size+' per lap. Five hard turns marked in gold. Turquoise cuts distance. Amber routes grant a shield. '+routes.map(c=>c.name).join(', '));
 const all=pts.concat(...routes.map(c=>c.pts));
 const x=all.map(p=>p.x),z=all.map(p=>p.z),l=Math.min(...x),r=Math.max(...x),a=Math.min(...z),b=Math.max(...z),scale=Math.min(192/(r-l),98/(b-a));
 c.clearRect(0,0,220,120);c.save();c.translate(110,60);
 const X=p=>(p.x-(l+r)/2)*scale,Y=p=>(p.z-(a+b)/2)*scale;
 const line=(list,w,ink)=>{
   c.beginPath();for(const p of list)c.lineTo(X(p),Y(p));if(list===pts)c.closePath();
   c.lineWidth=w;c.strokeStyle=ink;c.stroke()
 };
 c.lineJoin=c.lineCap='round';
 for(const route of routes)line(route.pts,5.5,'#06102b');
 line(pts,8.5,'#06102b');line(pts,5.4,colors[id]);line(pts,2.85,'#fffbef');
 for(const route of routes){lapMetres(route.pts);line(route.pts,2.6,route.pts[route.pts.length-1].floorMetres>pts[route.end].floorMetres-pts[route.start].floorMetres?'#ffb447':'#51ffe7')}
 for(const p of pts)if(p.pivot){
   c.beginPath();c.arc(X(p),Y(p),3.8,0,TAU);c.fillStyle='#ffdc4a';c.fill();c.strokeStyle='#281736';c.lineWidth=1.5;c.stroke()
 }
 for(const p of pts)if(p.lip){
   c.beginPath();c.arc(X(p),Y(p),2.8,0,TAU);c.fillStyle='#ff9557';c.fill();c.strokeStyle='#081632';c.lineWidth=1;c.stroke()
 }
 c.translate(X(pts[0]),Y(pts[0]));c.beginPath();c.arc(0,0,7.8,0,TAU);c.fillStyle='#ffcb57';c.fill();
 for(let j=0;j<3;j++)for(let n=0;n<3;n++){c.fillStyle=(j+n)%2?'#fffaf0':'#101a32';c.fillRect(n*3-4.5,j*3-4.5,3,3)}
 c.restore();
}
$('play').insertAdjacentHTML('beforeend','<button id="gpSkip" hidden>Finish replay · Skip ›</button>');
$('play').insertAdjacentHTML('beforeend','<div id="filmDesk" hidden><button id="filmToggle">Pause</button><select aria-label="Replay angle" id="filmView"><option>Auto</option><option>Chase</option><option>Side</option><option>Front</option></select><input type="range" min="0" max="1000" value="0" id="filmTime" aria-label="Replay position"><button id="filmIn">In</button><button id="filmOut">Out</button><button id="filmLoop">Loop</button></div>');
$('filmToggle').onclick=()=>{if(replay){replay.still=!replay.still;$('filmToggle').textContent=replay.still?'Play':'Pause'}};
$('filmView').onchange=()=>{if(replay)replay.view=val('filmView')};
$('filmTime').oninput=()=>{if(replay){replay.cursor=film[0].time+(film[film.length-1].time-film[0].time)*Number($('filmTime').value)/1000;replay.still=true;$('filmToggle').textContent='Play'}};
$('filmIn').onclick=()=>{if(replay){replay.left=replay.cursor??film[0].time;if(replay.right<=replay.left)replay.right=null}};
$('filmOut').onclick=()=>{if(replay&&replay.cursor>(replay.left??film[0].time)+.04)replay.right=replay.cursor};
$('filmLoop').onclick=()=>{if(replay){replay.loop=!replay.loop;$('filmLoop').textContent=replay.loop?'Loop ✓':'Loop'}};
let crossingFilm=[],highlightFilm=[],highlightKind='',highlightAt=-1;
function endFilm(){$('filmDesk').hidden=true;replay=null;film=[];crossingFilm=[];highlightFilm=[];highlightAt=-1;highlightKind='';$('gpSkip').hidden=true}
$('gpSkip').onclick=()=>{if(replay){endFilm();finish()}};
function recordFinish(now){
 if(peer||guest||W.bowl||calm()||detail===0)return false;
 if(!film.length||W.time-film[film.length-1].time>=.032||W.done){
   film.push({...W,k:W.k.map(k=>({...k})),shots:W.shots.map(s=>({...s})),fx:W.fx?.slice(),cool:W.cool.slice()});
   while(film.length>145)film.shift();
   if(!crossingFilm.length&&W.k[me].end==null){
     for(const e of W.fx||[]){
       if(e[1]<=highlightAt||W.time-e[1]>.24||W.time<1.3)continue;
       if((e[2]==='hit'&&e[5]===me&&e[4]!==me)||(e[2]==='pass'&&e[4]===me&&highlightKind!=='DIRECT HIT')){
         highlightKind=e[2]==='hit'?'DIRECT HIT':'OVERTAKE';highlightAt=e[1];highlightFilm=[]
       }
     }
     if(highlightAt>=0&&!highlightFilm.length&&W.time-highlightAt>.84)highlightFilm=film.filter(s=>s.time>=highlightAt-1.12)
   }
   if(!crossingFilm.length&&W.k[me].end!=null)crossingFilm=film.slice(-94);
 }
 if(!W.done||!W.k[me].end||film.length<10)return false;
 const finishTime=W.k[me].end;
 // Retain the player's crossing even when the last bot finishes much later.
 if(crossingFilm.length>=10){film=crossingFilm;crossingFilm=[]}
 replay={start:now,mark:lim(finishTime,film[0].time,film[film.length-1].time)};
 if(highlightFilm.length>=10&&finishTime-highlightAt>3.5){
    replay.finish=film;film=highlightFilm
 }$('filmDesk').hidden=$('gpSkip').hidden=false;$('filmToggle').textContent='Pause';$('filmView').selectedIndex=0;$('filmLoop').textContent='Loop';return true;
}
function playFilm(now){
 const start=film[0].time,dt=Math.min(.1,(now-(replay.last??now))*.001);replay.last=now;
 const at=replay.cursor=(replay.cursor??start)+(replay.still?0:dt*((replay.cursor??start)>replay.mark-.48?.36:1));
 $('filmTime').value=1000*(at-start)/Math.max(.001,film[film.length-1].time-start);
 if(!replay.still&&at>=(replay.right||film[film.length-1].time)){
   if(replay.loop){replay.cursor=replay.left||start;return}
   if(replay.finish){film=replay.finish;replay.finish=null;replay.left=replay.right=replay.cursor=null;replay.start=now;return}
   endFilm();finish();return
 }
 const final=W,i=at>=film[film.length-1].time?film.length-1:Math.max(1,film.findIndex(f=>f.time>=at)),a=film[i-1],b=film[i],u=lim((at-a.time)/Math.max(.001,b.time-a.time),0,1);
 W={...a,time:at,shots:tweenShots(a.shots,b.shots,u),k:a.k.map((k,j)=>tweenKart(k,b.k[j],u))};
 try{draw()}finally{W=final}
}
const val=id=>$(id).selectedIndex,choice=()=>({d:val('driver'),c:val('car')});
function garage(){let c=$('garage').getContext('2d');c.clearRect(0,0,160,140);sprite(c,val('driver'),val('car'),80,138,145);$('info').textContent=cars[val('car')]+' · '+Math.round((val('eventMode')===2?37+val('car')*.65:cruise(val('car')))/MPH)+' mph · '+handling[val('car')].feel;$('track').disabled=val('eventMode')===2}
$('driver').onchange=garage;$('car').onchange=$('eventMode').onchange=garage;
let active=false,keys=new Set(),touch=new Map(),peer=null,up=null,clients=new Map(),inputs=[],stamp=[],guest=false,room='',seq=0,lastNet=0,pending=false,connected=false,reclaiming=false,lastSnap=0,old=null,netBlendMs=54;
// Start each blend at the position currently displayed, rather than jumping to
// the previous authoritative snapshot when a packet arrives mid-blend.
function guestView(now){
 if(!old||now-lastSnap>=netBlendMs)return W;
 const u=lim((now-lastSnap)/netBlendMs,0,1);
 return {...W,time:W.bowl||W.time<0||old.time<0||W.time<old.time?W.time:old.time+(W.time-old.time)*u,
   shots:tweenShots(old.shots,W.shots,u),k:W.k.map((a,i)=>tweenKart(old.k[i],a,u,W.time-old.time))}
}
// Keep the existing race action cluster and mirror preference.
const armBar=document.createElement('div');
armBar.id='armBar';armBar.hidden=true;
armBar.innerHTML='<button data-k="KeyF" id="pulseGun" aria-label="Hold for combo fire or fire selected Mosquito">Combo</button><div id="armSlots"><button data-k="Digit1"></button><button data-k="Digit2"></button><button data-k="Digit3"></button></div><button data-k="KeyT" id="armLock">Target</button><button data-k="KeyC" id="armMode">Combo</button><button data-k="KeyR" id="armUlt">Special</button><div id="comboPad"><button data-k="SeqU" aria-label="Combo up">↑</button><button data-k="SeqD" aria-label="Combo down">↓</button><button data-k="SeqL" aria-label="Combo left">←</button><button data-k="SeqR" aria-label="Combo right">→</button></div><output id="armorRead"></output>';
$('deck').append(armBar);
const armCSS=document.createElement('style');
armCSS.textContent=`
#armBar:not([hidden]){position:absolute;left:0;bottom:calc(100% + 7px);display:flex;gap:4px;align-items:center;padding:4px;border-radius:16px;background:#07142bec;border:1px solid #6596ba;pointer-events:auto}
.mirror #armBar{left:auto;right:0;flex-direction:row-reverse}
#armSlots{display:flex;gap:3px}
#armBar #armUlt{color:#ffdc86;border-color:#ffc64e}
#armBar #armUlt:disabled{opacity:.52}
#armBar #armorRead{position:absolute;bottom:calc(100% + 3px);left:0;white-space:nowrap;font:700 11px system-ui;border:1px solid #497099;padding:5px 9px;pointer-events:none}
.mirror #armBar #armorRead{left:auto;right:0}
#armBar button{overflow:hidden;overflow-wrap:anywhere}
#armBar #comboPad:not([hidden]){display:flex;position:absolute;bottom:calc(100% + 28px);gap:3px;left:0}
#armBar #comboPad button{width:34px;height:32px;font-size:17px;line-height:1}
#armBar #armMode{font-size:10px;line-height:1.03}
#armBar #armorRead{max-width:92vw;overflow:hidden;text-overflow:ellipsis}
.mirror #armBar #comboPad{left:auto;right:0}
@media(max-width:560px){#armBar:not([hidden]){gap:2px}#armBar #armSlots{gap:2px}#armBar:not([hidden]) button{width:calc((100vw - 48px)/7);font-size:10px}}
#armBar button{width:clamp(45px,8vw,68px);min-width:0;height:49px;border-radius:11px;border:1px solid #52627d;padding:2px;color:#d4e4fa;font:bold 11px system-ui;white-space:pre-line;touch-action:none;line-height:1.15}
#armBar #pulseGun{background:#095d66;border-color:#61ffe4;color:white}
#armBar button[aria-pressed=true]{background:#303556;color:#fff;border:2px solid var(--arm);box-shadow:0 0 8px var(--arm)}
#armBar button.down{background:#fbd472!important;color:#152741!important}
#armBar #armLock{font-size:10px;color:#ffe6a7}
@media(max-height:420px){#armBar button{height:39px;font-size:10px}#armBar{bottom:calc(100% + 2px)}}
@media(max-width:460px) and (min-height:421px){#armBar{bottom:calc(100% + 6px)}}`;
document.head.append(armCSS);
function toggleGear(open){
 $('rackToggle').setAttribute('aria-expanded',String(open));
 $('rackToggle').textContent=open?'Close':'Gear';
 $('deck').classList.toggle('gearOpen',open);$('play').classList.toggle('gearShown',open)
}
$('rackToggle').onclick=()=>toggleGear($('rackToggle').getAttribute('aria-expanded')!=='true');
function battleLayout(enabled){
 const deck=$('deck');
 if(deck.classList.contains('combat')===enabled)return;
 deck.classList.toggle('combat',enabled);$('play').classList.toggle('battleView',enabled);
 $('rackToggle').hidden=$('quickSwap').hidden=!enabled;
 toggleGear(false)
}
let armPending={},padMask=0,sequence='',lastDir=-10;
function pushDir(dir){
 if(!active||!W.bowl||paused||W.time<0)return;
 if(W.time-lastDir>1.45)sequence='';
 sequence=(sequence+dir).slice(-3);lastDir=W.time
}
function armPress(code){
 if(!active||!W.bowl||paused||W.time<0)return;
 if(code.startsWith('Seq'))pushDir(code[3]);
 if(code==='KeyF'){
   armPending.tap=true;
   if(W.time-lastDir<=1.45&&sequence.length===3)armPending.seq=sequence;
   sequence=''
 }
 if(code==='KeyC')armPending.mode=true;
 if(code==='KeyR')armPending.ultimate=true;
 if(code==='KeyQ')armPending.swap=true;
 if(code==='KeyT')armPending.focus=true;
 if(/^Digit[123]$/.test(code))armPending.pick=Number(code[5]);
}
function rackHUD(k){
 hudFlag(armBar,'hidden',!W.bowl);
 if(!W.bowl&&$('use').dataset.arm){delete $('use').dataset.arm;delete $('use').dataset.itemId}
 if(W.bowl&&$('use').dataset.arm!=='1')$('use').dataset.arm='1';
 updateItemButton(k.item);
 if(!W.bowl)return;
 const label=$('use').lastChild;
 const put=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t};
 const threat=W.shots.some(s=>s.i===3&&s.lock===k.slot&&!k.jam&&!k.decoy&&dist(s,k)<40);
 const status=k.down&&W.rule===2?'Eliminated':k.down?'Rebuild '+Math.max(1,Math.ceil(k.down-W.time))+'s':threat?'⚠ MISSILE':k.emp?'EMP '+Math.ceil(k.emp):k.cache?'Opening…':k.need>0&&W.time-k.shortAt<1?'Need '+k.need+' ammo':W.time-k.superAt<1.6?heroMoves[k.d]:W.time-k.gotAt<1.4?arsenal[k.got]:[['Reflect',k.reflect],['Ice',k.ice],['Decoy',k.decoy],['Shield',k.shield],['Jam',k.jam],['Amp',k.amp],['Burn',k.burn],['Flat',k.flat],['Bastion',k.bastion],[arsenal[k.pod],k.podTime]].filter(v=>v[1]>0).map(v=>v[0]+' '+Math.ceil(v[1])).join(' ');
 put('armorRead','HP '+k.hp+'   ·   KO '+(k.kos||0)+(sequence&&W.time-lastDir<=1.45?' · '+arrows(sequence):'')+(status?'   ·   '+status:''));
 $('armorRead').style.color=threat||k.hp<=30?'#ff997f':'#bcfff2';
 const id=k.item,m=k.mode;
 put('pulseGun',id>=19?'Tech':id===2?'MG':'Combo');
 const action=id>=19?'Activate '+arsenal[id]:id===2?'Fire Mosquito':'Hold for combo fire';
 if($('pulseGun').getAttribute('aria-label')!==action)$('pulseGun').setAttribute('aria-label',action);
 put('armMode',id<0?'—':id>=19?brief[id]:id===2?'Single':tricks[id][m-1]+'\n'+arrows(combos[id][m-1]));
 hudFlag($('armMode'),'disabled',id<0||id===2||id>=19);
 hudFlag($('pulseGun'),'disabled',id<0);
 hudFlag($('comboPad'),'hidden',id<0||id===2||id>=19);
 hudFlag($('armMode'),'title',id>=19?arsenal[id]+' · 1 ammo':id===2?'Single shot':id<0?'Collect a weapon':arsenal[id]+' · '+(variable(id,m)?'2–':'')+costs[id][m-1]+' ammo');
 put('armUlt',k.superReady?heroMoves[k.d]:'Special');
 hudFlag($('armUlt'),'disabled',!k.superReady);
 hudFlag($('quickSwap'),'disabled',k.rack.filter(Boolean).length<2);
 if($('rackToggle').classList.contains('specialReady')!==!!k.superReady)$('rackToggle').classList.toggle('specialReady',!!k.superReady);
 const text=k.item<0?'Empty':brief[k.item]+' ×'+k.rack[k.selected].ammo;
 const caption=k.item<0?k.cache?'Opening':'Empty':'Fire ×'+k.rack[k.selected].ammo;
 if(k.cache){$('use').dataset.roll='1';$('use').style.setProperty('--draw',lim(100*(1+W.time-k.cache.end),0,100)+'%')}else delete $('use').dataset.roll;
 if(label.textContent!==caption||$('use').title!==text){label.textContent=caption;$('use').title=text;$('use').setAttribute('aria-label',k.item<0?'Empty weapon slot':'Fire '+text)}
 const foe=W.k[k.lock],lock=foe?'Locked\n'+names[foe.d]:defensive(k.item)?'Self':k.item===4?'Rear\nDrop':'Target\nAuto';
 if($('armLock').textContent!==lock)$('armLock').textContent=lock;
 $('armLock').style.color=foe?'#77ffbf':'';
 for(let i=0;i<3;i++){
   const btn=$('armSlots').children[i],w=k.rack[i],t=w?brief[w.id]+'\n'+w.ammo:(i+1)+'\n—';
   if(btn.textContent!==t){btn.textContent=t;btn.style.setProperty('--arm',w?GPItemArt.colors[w.id]:'#4e6789')}
   const on=String(!!w&&k.selected===i);
   if(btn.getAttribute('aria-pressed')!==on)btn.setAttribute('aria-pressed',on)
 }
}
const wheel=$('wheel'),buttons=[...document.querySelectorAll('[data-k]')];
let pointer=null,analog=0,reach=40,mid=0,displayed=null,queued=0,padHeld=false,pausedInput=false;
let stickY=0,stickX=0,midY=0,stick=false;
const loosePointers=new Map();
function gpCapture(node,e){
 if(e.pointerType==='touch'&&e.cancelable)e.preventDefault();
 pausedInput=false;
 try{node.setPointerCapture(e.pointerId);if(node.hasPointerCapture(e.pointerId))return}catch{}
 loosePointers.set(e.pointerId,node)
}
function gpHeld(node,id){return loosePointers.get(id)===node||node.hasPointerCapture?.(id)}
function gpLooseMove(e){
 const owner=loosePointers.get(e.pointerId);
 if(owner&&owner!==e.target&&!owner.contains(e.target))owner.onpointermove?.(e)
}
function gpRelease(e){
 const id=e.pointerId;const owner=loosePointers.get(id);loosePointers.delete(id);touch.delete(id);if(owner&&owner!==wheel&&!buttons.includes(owner))owner.onpointerup?.(e);
 if(pointer===id)wheel.onpointerup(e)
}
window.addEventListener('pointermove',gpLooseMove,true);
for(const type of ['pointercancel','pointerup'])window.addEventListener(type,gpRelease,true);
function gpScreen(){
 const root=$('play'),v=window.visualViewport;
 if(v&&v.scale===1&&v.width>0&&v.height>0){
  root.style.setProperty('--gpHeight',Math.round(v.height)+'px');
  root.style.setProperty('--gpWidth',Math.round(v.width)+'px')
 }else{
  root.style.removeProperty('--gpHeight');root.style.removeProperty('--gpWidth')
 }
 displayed=null;if(pointer!==null)measureWheel()
}
if(gpAppleTouch){
 document.documentElement.classList.add('gpApple');
 gpScreen();window.visualViewport?.addEventListener('resize',gpScreen);
 window.addEventListener('resize',gpScreen);
 window.addEventListener('orientationchange',()=>{clear();requestAnimationFrame(gpScreen)});
 for(const type of ['touchmove','gesturestart'])$('deck').addEventListener(type,e=>{
  if(e.cancelable&&!e.target.closest('#armBar'))e.preventDefault()
 },{passive:false})
}
window.addEventListener('pageshow',()=>{pausedInput=false;clear();if(gpAppleTouch)gpScreen()});

function pulse(){if(active&&W.time>=0)queued=performance.now()+240}
let padFrame=null,padTime,filteredTurn=0,filteredGas=0,braking=false,driftTap=false;
function resetPadMotion(){
 padFrame=null;padTime=undefined;filteredTurn=filteredGas=0;braking=driftTap=false
}
function clear(){resetPadMotion();sightMask=0;sequence='';armPending={};padMask=0;keys.clear();touch.clear();loosePointers.clear();pointer=null;stickX=stickY=0;analog=queued=0;displayed=null;padHeld=true;buttons.forEach(b=>b.classList.remove('down'));$('hub').style.transform='';wheel.setAttribute('aria-valuenow','0')}
window.onblur=()=>{pausedInput=true;clear()};window.onfocus=()=>pausedInput=false;
document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();else pausedInput=false});window.addEventListener('resize',()=>{
   displayed=null;
   if(pointer!==null)measureWheel()
 });window.addEventListener('pagehide',clear);
for(let id of ['steering','hand','response','throttle']){let el=$(id);try{const saved=localStorage.getItem('gp.control.'+id);el.selectedIndex=saved===null&&id==='steering'&&(navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches)?2:lim(parseInt(saved)||0,0,el.options.length-1)}catch{}el.onchange=()=>{layout();try{localStorage.setItem('gp.control.'+id,el.selectedIndex)}catch{}}}
function layout(){clear();stick=val("steering")===2;wheel.classList.toggle("joystick",stick);wheel.setAttribute("aria-label",stick?"Steering joystick":"Steering slider");wheel.hidden=val('steering')===1;$('arrows').hidden=!wheel.hidden;$('deck').classList.toggle('mirror',val('hand')===1)}layout();
function curve(v,dz){if(!Number.isFinite(v))return 0;return Math.sign(v)*lim((Math.abs(v)-dz)/(1-dz),0,1)**[1.18,1.68,.84][val('response')]}
function measureWheel(){
 const rect=wheel.getBoundingClientRect();
 mid=rect.left+rect.width*.5;midY=(rect.top||0)+(rect.height||rect.width)*.5;
 reach=Math.max(1,rect.width*.5-(stick?$('hub').offsetWidth*.5+4:22))
}
wheel.onpointerdown=e=>{if(pointer!==null||e.button!==0)return;measureWheel();pointer=e.pointerId;gpCapture(wheel,e);wheel.onpointermove(e)};
wheel.onpointermove=e=>{
 if(pointer!==e.pointerId)return;
 const x=(e.clientX-mid)/reach,y=stick?((e.clientY??midY)-midY)/reach:0;
 // Vertical hand movement never takes away horizontal steering authority.
 analog=curve(x,stick?.085:.055);
 if(stick){
   const d=Math.max(1,Math.hypot(x,y));
   stickX=x/d;stickY=y/d;displayed=null
 }
};
wheel.onpointerup=wheel.onpointercancel=e=>{if(pointer===e.pointerId){analog=stickX=stickY=0;displayed=null;pointer=null}};
$('deck').oncontextmenu=e=>e.preventDefault();
for(let btn of buttons){btn.onpointerdown=e=>{if(e.button!==0)return;gpCapture(btn,e);touch.set(e.pointerId,btn.dataset.k);armPress(btn.dataset.k);if(btn.dataset.k===' ')pulse()};btn.onpointercancel=btn.onpointerup=e=>touch.delete(e.pointerId)}
// A browser can revoke pointer capture while the finger is still down.
for(const node of [wheel,...buttons])node.onlostpointercapture=e=>{
 const id=e.pointerId;
 if(node===wheel?pointer!==id:!touch.has(id))return;
 if(e.buttons===0&&e.pointerType==='mouse'){gpRelease(e);return}
 loosePointers.set(id,node)
};
// A captured thumb can cross the gap between the two steering buttons.
for(const btn of buttons)if(['ArrowLeft','ArrowRight'].includes(btn.dataset.k)){
 btn.onpointermove=e=>{
   if(!touch.has(e.pointerId)||!gpHeld(btn,e.pointerId))return;
   const r=$('arrows').getBoundingClientRect();
   if(!r.width)return;
   const dx=e.clientX-r.left-r.width/2;
   if(Math.abs(dx)>2)touch.set(e.pointerId,dx<0?'ArrowLeft':'ArrowRight')
 }
}
$('gas').onpointermove=e=>{if(!touch.has(e.pointerId)||!gpHeld($('gas'),e.pointerId))return;let r=$('drift').getBoundingClientRect();touch.set(e.pointerId,e.clientX>=r.left-2&&e.clientX<=r.right+2&&e.clientY>=r.top-6&&e.clientY<=r.bottom+6?'gasDrift':'ArrowUp')};
const binds={KeyW:'ArrowUp',KeyA:'ArrowLeft',KeyD:'ArrowRight',KeyS:'ArrowDown',ShiftLeft:'Shift',ShiftRight:'Shift',Space:' '};
window.onkeydown=e=>{if(active&&W.bowl&&/^(Key[FQTCR]|Digit[123])$/.test(e.code)){keys.add(e.code);if(!e.repeat)armPress(e.code);e.preventDefault();return}let k=binds[e.code]||e.key;if(active&&['ArrowUp','ArrowLeft','ArrowRight','ArrowDown',' ','Shift'].includes(k)){if(W.bowl&&!e.repeat&&k.startsWith('Arrow'))pushDir(k[5]);if(!e.repeat)keys.delete(e.code||k);keys.add(e.code||k);if(k===' '&&!e.repeat)pulse();e.preventDefault()}};window.onkeyup=e=>keys.delete(e.code||e.key);
// One driver per browser. Both menu and driving use the same physical device.
let padChoice='auto',padIndex=-1,padIdentity='',padListKey='',padMap={},padLearn=null,padZone=.13;
let padPauseHeld=false,padLastUI=-Infinity;
const padActions=[['steer','Move the stick RIGHT'],[7,'Accelerate'],[6,'Brake / reverse'],[5,'Drift'],[0,'Use item / fire / confirm'],[1,'Back / cycle combo'],[4,'Swap weapon'],[2,'Combo'],[3,'Change target'],[8,'Special'],[9,'Pause'],[12,'D-pad up'],[13,'D-pad down'],[14,'D-pad left'],[15,'D-pad right']];
function padDevices(){
 try{return Array.from(navigator.getGamepads?.()||[]).filter(p=>p&&p.connected!==false&&p.buttons&&p.axes)}catch{return []}
}
function padValue(p,i){
 const b=p?.buttons[i];return lim(Number(typeof b==='number'?b:b?.value)||Number(!!b?.pressed),0,1)
}
function padKey(p){return 'gp.pad.v1.'+p.id+'/'+p.mapping+'/'+p.axes.length+'/'+p.buttons.length}
function padStore(){
 try{localStorage.setItem(padIdentity,JSON.stringify(padMap));return true}catch{return false}
}
function padEnd(message){
 padLearn=null;$('padMap').textContent='Map buttons';$('padSkip').hidden=true;
 $('padHint').textContent=message
}
function padChoose(list){
 let p=list.find(d=>d.index===(padChoice==='auto'?padIndex:+padChoice));
 if(padChoice==='auto'&&(!active||!p)){
  const used=list.find(d=>d.buttons.some((b,i)=>padValue(d,i)>.55)||Math.abs(d.axes[0]||0)>.6);
  if(!p||(!padLearn&&used&&used.index!==p.index&&!p.buttons.some((b,i)=>padValue(p,i)>.15)&&Math.abs(p.axes[0]||0)<.25))p=used||list[0]
 }
 const id=p?padKey(p):'';
 if(id!==padIdentity||padIndex!==(p?.index??-1)){
  resetPadMotion();padIndex=p?.index??-1;padIdentity=id;padMap={};padMask=0;padHeld=false;
  try{const saved=JSON.parse(localStorage.getItem(id));if(saved&&typeof saved==='object'&&!Array.isArray(saved))padMap=saved}catch{}
  padEnd(p?(p.mapping==='standard'?'Ready to drive.':'Check the meters. Map buttons if needed.'):'Waiting for a controller…')
 }
 return p
}
function padRead(p,key){
 const binding=padMap[key];
 if(!Array.isArray(binding))return key==='steer'?lim(p.axes[0]||0,-1,1):padValue(p,key);
 const [kind,i,base,dir]=binding;
 if(kind==='button')return padValue(p,i);
 const x=(p.axes[i]??base)-base;
 return lim(x*dir/Math.max(.1,1-dir*base),key==='steer'?-1:0,1)
}
function padSample(p){
 if(!p)return null;
 const value=i=>padRead(p,i),press=i=>value(i)>.5;
 return {x:padRead(p,'steer'),y:padMap.steer?.[1]===1?0:p.axes[1]||0,value,press}
}
function padLearnNext(binding){
 const a=padLearn;if(!a)return;
 if(binding){
  const key=padActions[a.i][0];
  // Reassigned physical buttons must not also trigger their old default action.
  if(binding[0]==='button'&&binding[1]!==key&&!a.map[binding[1]])a.map[binding[1]]=['button',-1];
  a.map[key]=binding
 }
 a.i++;a.ready=false;
 if(a.i===padActions.length){
   padMap=a.map;padEnd(padStore()?'Layout saved for this controller.':'Layout ready for this session.');return
 }
 $('padHint').textContent=(a.i+1)+' / '+padActions.length+' · Release controls, then '+padActions[a.i][1]
}
function padCapture(p){
 const a=padLearn;if(!a||!p)return;
 const axis=p.axes.findIndex((v,i)=>Math.abs(v-a.base[i])>.62);
 const button=p.buttons.findIndex((_,i)=>padValue(p,i)>.6);
 if(!a.ready){
   a.ready=button<0&&p.axes.every((v,i)=>Math.abs(v-a.base[i])<.28);return
 }
 if(button>=0&&a.i!==0)padLearnNext(['button',button]);
 else if(axis>=0)padLearnNext(['axis',axis,a.base[axis],Math.sign(p.axes[axis]-a.base[axis])])
}
function padStatus(list,p,sample,now){
 if(now-padLastUI<90)return;
 padLastUI=now;
 const key=list.map(d=>d.index+' '+d.id).join('|');
 if(key!==padListKey){
  padListKey=key;
  if(padChoice!=='auto'&&!list.some(d=>d.index===+padChoice))padChoice='auto';
  $('padSelect').replaceChildren(new Option('Automatic','auto'),...list.map(d=>new Option((d.index+1)+' · '+d.id,String(d.index))));
  $('padSelect').value=padChoice
 }
 const label=p?'Connected · '+(p.id||'Gamepad').split(' (')[0].slice(0,42):typeof navigator.getGamepads==='function'?'Press any button':'Gamepad access unavailable';
 if($('padBadge').textContent!==label)$('padBadge').textContent=label;
 $('padMap').disabled=$('padReset').disabled=!p;
 if(panel==='options'){
  $('padTurn').value=sample?.x||0;$('padGas').value=sample?.value(7)||0;$('padBrake').value=sample?.value(6)||0
 }
}

// The menu and driving callbacks share a browser animation timestamp.
function padPoll(now){
 if(now!==undefined&&padFrame?.now===now)return padFrame;
 const list=padDevices(),p=padChoose(list);
 return padFrame={now,list,p,sample:padSample(p)}
}
// Only damp small fluctuations. Chassis physics handles the actual turn-in.
function padSmooth(last,next,ms){
 if(!(ms>0&&ms<90)||last*next<=0||Math.abs(next)===1||Math.abs(next-last)>=.07)return next;
 return next+(last-next)*Math.exp(-ms/22)
}
function input(now){
 if(pausedInput||document.hidden)return {s:0,g:0,d:false,b:false,u:false};
 let held=new Set([...keys].map(k=>binds[k]||k));touch.forEach(k=>held.add(k));const pad=padPoll(now).sample,ms=now-padTime;
 padTime=now;
 braking=(pad?.value(6)||0)>(braking ? .14 : .20);
 const press=pad?.press||(()=>false);if(press(0)&&!padHeld)pulse();padHeld=press(0);
 if(press(14))held.add('ArrowLeft');if(press(15))held.add('ArrowRight');if(press(5)&&now!==undefined&&W.time>=0)driftTap=true;
 if(press(5)||driftTap)held.add('Shift');if(braking||!W.bowl&&press(13))held.add('ArrowDown');
 if(held.has('gasDrift')){held.add('ArrowUp');held.add('Shift')}
 let g=held.has('ArrowUp')||val('throttle')===1||(!W.bowl&&press(12))?1:lim(((pad?.value(7)||0)-.04)/.96,0,1);
 if(held.has('ArrowDown'))g=0;
 g=filteredGas=padSmooth(filteredGas,g,ms);if(g)held.add('ArrowUp');else held.delete('ArrowUp');
 // When keys overlap during a reversal, honour the latest press.
 let digital=0;
 const direction=key=>{if(key==='ArrowLeft')digital=-1;else if(key==='ArrowRight')digital=1};
 if(press(14)!==press(15))digital=press(15)?1:-1;
 for(const key of keys)direction(binds[key]||key);
 touch.forEach(direction);
 filteredTurn=digital||pointer!==null?0:padSmooth(filteredTurn,curve(pad?.x||0,padZone),ms);
 const s=digital||(pointer!==null?analog:filteredTurn),u=queued>performance.now();
 const n=Math.round(s*100);
 if(n!==displayed){
   displayed=n;
   const heldStick=stick&&pointer!==null&&!digital;
   const x=heldStick?stickX*reach:s*(wheel.clientWidth*.5-(stick?$('hub').offsetWidth*.5+4:22));
   $('hub').style.transform='translate3d('+x+'px,'+(heldStick?stickY*reach:0)+'px,0)';
   wheel.setAttribute('aria-valuenow',n)
 }
 buttons.forEach(b=>b.classList.toggle('down',held.has(b.dataset.k)));$('drift').classList.toggle('charged',W.k[me].charge>.55);
 if(W.bowl){
   const mask=+press(2)+2*press(4)+4*press(3)+8*press(1)+16*press(8)+32*press(12)+64*press(13)+128*press(14)+256*press(15);
   for(let i=0;i<4;i++)if(mask&~padMask&(32<<i))pushDir('UDLR'[i]);
   if(mask&~padMask&1)armPress('KeyF');
   if(mask&~padMask&2)armPress('KeyQ');
   if(mask&~padMask&4)armPress('KeyT');
   if(mask&~padMask&8)armPress('KeyC');
   if(mask&~padMask&16)armPress('KeyR');
   padMask=mask;
   return {sight:sightMask,s,g,d:held.has('Shift'),b:held.has('ArrowDown'),u:u||held.has(' ')||press(0),gun:held.has('KeyF')||press(2),...armPending}
 }
 return {s,g,d:held.has('Shift'),b:held.has('ArrowDown'),u}}
function show(v){if(v&&!active){stopClubMusic();race3D.salon.release()}if(!v){cancelAnimationFrame(castFrame);castFrame=requestAnimationFrame(drawCast)}if(photo)leavePhoto();$('speedPod').hidden=true;paused=false;$('gpBreak').hidden=true;$('gpPause').hidden=!!peer;$('gpTiming').hidden=true;if(active!==v){clear();active=v;pitMixer.state(v);if(!v)musicStop()}$('play').hidden=!v;$('menu').hidden=v;if(v&&panel!=='setup')openPanel('setup',false);}
// PeerJS JSON channels carry ordered packets. Keep each fragment below 16 KiB.
let gpSequence=0,gpRecover=null,gpLastProbe=0;
let gpStopRoom=null,gpLastResult=null;
const gpPacked=new WeakMap();
// Share repeated property names across a full snapshot. Every update is
// self-contained so a slow client can skip a frame without losing state.
function gpTable(rows){
 if(rows.length<3)return rows;
 const keys=Object.keys(rows[0]).filter(key=>rows.every(row=>Object.prototype.hasOwnProperty.call(row,key)&&row[key]!==undefined));
 const common=new Set(keys);
 return {keys,rows:rows.map(row=>{
   const values=keys.map(key=>row[key]);
   let extra;
   for(const key of Object.keys(row))if(!common.has(key))(extra??={})[key]=row[key];
   if(extra)values.push(extra);
   return values
 })}
}
function gpRows(table,max){
 if(Array.isArray(table))return table;
 const keys=table?.keys,rows=table?.rows;
 if(!Array.isArray(keys)||keys.length>256||keys.some(k=>typeof k!=='string'||!/^\w+$/.test(k)||k==='__proto__'||k==='constructor')||
    !Array.isArray(rows)||rows.length>max)throw Error('Invalid snapshot table');
 return rows.map(values=>{
   if(!Array.isArray(values)||values.length<keys.length||values.length>keys.length+1)throw Error('Invalid snapshot row');
   const row={...values[keys.length]};
   for(let i=0;i<keys.length;i++)row[keys[i]]=values[i];
   return row
 })
}
function gpPackets(state,compact=false){
 let cache=gpPacked.get(state);
 if(!cache){cache={};gpPacked.set(state,cache)}
 const key=compact?'table':'plain';
 if(cache[key])return cache[key];
 const data=JSON.stringify(compact?{...state,table:1,k:gpTable(state.k),shots:gpTable(state.shots)}:state,gpRound);
 const size=8000,total=Math.ceil(data.length/size),frame=++gpSequence;
 return cache[key]=Array.from({length:total},(_,part)=>({frame,part,total,data:data.slice(part*size,(part+1)*size)}))
}
function gpReceiver(){
 let frame=-1,parts=[],count=0;
 return packet=>{
  if(packet.frame==null||packet.k)return packet;
  const {frame:id,part,total,data}=packet;
  if(!Number.isSafeInteger(id)||!Number.isInteger(total)||total<1||total>64||
     !Number.isInteger(part)||part<0||part>=total||typeof data!=='string'||data.length>8000)return null;
  if(part===0){frame=id;count=total;parts=[]}
  if(id!==frame||part!==parts.length||count!==total)return null;
  parts.push(data);
  if(parts.length<count)return null;
  frame=-1;
  try{
    const state=JSON.parse(parts.join(''));
    if(state?.table===1){state.k=gpRows(state.k,12);state.shots=gpRows(state.shots,160);delete state.table}
    return Array.isArray(state?.k)?state:null
  }
  catch{return null}finally{parts=[]}
 }
}
const say=s=>$('status').textContent=s,send=(c,m)=>{if(!c?.open)return false;
 if((m.k||typeof m.s==='number')&&(c.dataChannel?.bufferedAmount||0)>=64000)return false;
 try{
   if(m.k&&c.metadata?.frames===1){for(const packet of gpPackets(m,c.metadata.tables===1))c.send(packet)}
   else c.send(m);
   return true
 }catch(err){console.warn('Could not send room update',err);return false}},all=m=>clients.forEach((i,c)=>send(c,m));
function gpRosterStatus(count,event){
 $('gpSeats').hidden=false;
 $('gpSeats').textContent=count+'/12 players · '+(12-count)+' CPU · '+event
}
function gpBroadcast(){
 if(!peer||guest||pending||active)return;
 const count=grid.filter(Boolean).length,event=mode===3?grounds[venueChoice]+' · '+eventsGP[ruleChoice]:raceFormat===1?cups[val('track')>>2]:courses[val('track')];
 gpRosterStatus(count,event);
 clients.forEach((i,c)=>{if(grid[i])send(c,{roster:count,event})})
}
function lobby(){if(panel==='setup')lineup();gpBroadcast();say((quickRoom?'Quick match':'Room '+room)+' · '+grid.filter(Boolean).length+' drivers · remaining seats use bots')}
function exit(reason){gpStopRoom?.();gpStopRoom=null;gpLastResult=null;gpRecover=null;gpLastProbe=0;$('gpSeats').hidden=$('gpInvite').hidden=$('gpLink').hidden=true;if(gridLoad&&!active)musicStop();cancelOpening();stopGridLoad();if(active)pitMixer.raceSound(false);endFilm();seq++;let p=peer;peer=null;clients.clear();up=null;guest=pending=connected=reclaiming=false;grid=[];inputs=[];stamp=[];lastNet=0;me=0;old=null;show(false);p?.destroy();say(reason);if(panel==='setup'){lineup();lobbySong();roomKey=''};$('start').disabled=false;$('driver').disabled=$('car').disabled=false}
$('leave').onclick=$('quit').onclick=()=>exit('Event closed');
// Asset requests are shared with the garage. Keep the clock stationary
// through image decoding, course generation and the first rendered frame.
let gridLoad=null,loadNumber=0;
function stopGridLoad(){
 const ticket=gridLoad;gridLoad=null;
 ticket?.release?.();
 $('gpLoad').hidden=true;$('menu').inert=false;$('play').inert=false
}
function loadProgress(label,n){
 $('loadStep').textContent=label;$('loadMeter').value=n
}
function decodeAsset(img){
 if(!img?.src)return;
 if(img.decode)return img.decode();
 if(img.complete)return;
 return new Promise(done=>{
   img.addEventListener('load',done,{once:true});
   img.addEventListener('error',done,{once:true})
 })
}
// Download the complete arena track once, then reuse it for rematches.
const venueSong=site=>[12,3,4,10,2,11][site]??12;
let arenaTrack=null,arenaURL='';
function cacheArenaMusic(){
 if(!arenaTrack)arenaTrack=fetch('assets/gp-music/12.mp3').then(r=>{
   if(!r.ok)throw Error('Arena music '+r.status);
   return r.blob()
 }).then(blob=>{
   if(!blob.size)throw Error('Empty arena music');
   return arenaURL=URL.createObjectURL(blob)
 }).catch(error=>{arenaTrack=null;throw error});
 return arenaTrack
}
async function bufferArenaMusic(site=0){
 if(!site)try{await loadLimit(cacheArenaMusic(),gpSmall?6000:30000)}catch{ /* Let the normal player try the stream. */ }
 if(!gridLoad&&!guest||active&&!W.done)return;
 prepareSong(venueSong(site));
 if(music.readyState>=(gpAppleTouch?3:4)||music.error)return;
 await new Promise(resolve=>{
   const done=()=>{
     clearTimeout(timer);
     for(const event of events)music.removeEventListener(event,done);
     resolve()
   };
   const events=gpAppleTouch?['canplay','canplaythrough','error']:['canplaythrough','error'],timer=setTimeout(done,gpAppleTouch?2500:8000);
   for(const event of events)music.addEventListener(event,done)
 })
}
async function gridAssets(id,update=()=>{},site=venueChoice){
 artwork(id);loadVista(id===12?venueSky(site):id);if(id===12)loadStadiumArt();
 const images=[bg,sheet,landmark,shopAtlas,heroes,halls,loading,panorama];
 if(id===12)images.push(teamArt,stadiumAudienceArt,stadiumMaterialsArt);
 for(const i of (id===12?armTypes:items.map((_,i)=>i)))images.push(itemIcon(i));
 const jobs=[...images.map(decodeAsset),loadDrivers(),window.gpWarmMotors?.()];
 if(id!==12)jobs.push(loadGiant(id));
 else if(wantMusic)jobs.push(bufferArenaMusic(site));
 let complete=0;
 await Promise.allSettled(jobs.map(job=>Promise.resolve(job).finally(()=>update(++complete/jobs.length))))
}
function loadLimit(job,ms){
 let timer;
 return Promise.race([job,new Promise(resolve=>{timer=setTimeout(resolve,ms)})]).finally(()=>clearTimeout(timer))
}
const paintLoad=()=>loadLimit(new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))),180);
$('loadCancel').onclick=()=>{if(gridLoad)exit('Event cancelled')};
async function launch(){
 if($('gpStartup'))$('gpStartup').hidden=true;
 if(gridLoad)return;
 const id=settings.bowl?12:settings.id+round;
 const ticket=gridLoad={id,site:settings.site,number:++loadNumber,waiting:new Set([...clients.keys()].filter(c=>grid[clients.get(c)]))};
 const current=()=>gridLoad===ticket;
 const peers=new Promise(resolve=>{ticket.release=resolve;if(!ticket.waiting.size)resolve()});
 $('loadName').textContent=id===12?grounds[settings.site||0]:bonusNames[settings.bonus]||courses[id];
 $('gpLoad').hidden=false;$('menu').inert=true;$('play').inert=true;$('loadCancel').hidden=!!peer;
 loadProgress('Loading drivers and vehicles…',3);
 try{
   if(ticket.waiting.size)all({prepareGrid:id,site:settings.site,loadNumber:ticket.number});
   await paintLoad();if(!current())return;
   const assets=gridAssets(id,f=>{if(current()&&!ticket.built)loadProgress(id===12&&f>.92&&wantMusic&&music.readyState<4?'Buffering battle music…':f<.6?'Loading artwork…':'Preparing vehicles and scenery…',5+Math.round(f*74))},settings.site);
   if(id===12){
     const ready=await loadLimit(assets.then(()=>true),gpSmall?12000:45000);
     if(!current())return;
     if(!ready&&!gpSmall){arenaTrack=null;exit('Arena download timed out. Please try again.');return}
     if(ticket.waiting.size){loadProgress('Waiting for other drivers…',81);await loadLimit(peers,45000)}
   }else{
     await loadLimit(assets,8500);if(!current())return;
     if(ticket.waiting.size){loadProgress('Waiting for other drivers…',81);await loadLimit(peers,19000)}
   }
   if(!current())return;
   ticket.built=true;loadProgress(id===12?'Building arena…':'Building course…',84);
   await paintLoad();if(!current())return;
   gpLastResult=null;   inputs=[];stamp=[];endFilm();acc=0;prior=null;gridFrame=true;begin(settings.id+round,settings.bowl,settings.level,settings.site,settings.rule,settings.bonus);W.career=settings.career;W.k[0].hiddenPilot=settings.pilot;W.cup=!!settings.cup;if(W.cup&&round)W.cupBoard=settings.board;W.practice=!!settings.practice;if(W.practice)W.k.length=1;W.trial=!!settings.trial;if(W.trial){W.k.length=1;boxes=[];W.cool=[]}resetTiming();const entering=!active;show(true);
   toggleGear(false);clear();
   loadProgress('Preparing the starting grid…',94);
   await paintLoad();if(!current())return;
   draw();await paintLoad();if(!current())return;
   prev=performance.now();gridFrame=true;fpsTime=prev;frameSamples=0;
   stopGridLoad();if(!calm()){const p=$('play');p.classList.add('festOpen');setTimeout(()=>p.classList.remove('festOpen'),650)}
   if(clients.size&&!guest)all(wireState(W));if(entering)raceAudio();else try{pitMixer.startGrid();score();if(playing>=0)pitMixer.gridIntro();warmCup()}catch(err){gpAudioFallback(err)}lastNet=0
 }catch(error){
   console.error('Grid preparation failed',error);
   if(current())exit('Could not prepare the event. Please try again.')
 }
}
$('start').onclick=()=>{if(gridLoad||active||arming||mode>=2&&!peer)return;if([...clients.values()].some(i=>!grid[i])){say('A driver is connecting. Please wait a moment.');return}if(guest||pending||!ready||!bg.naturalWidth){say('Waiting for artwork or room');return}if(nextHeat){nextHeat=false;clearStandings();startWithAudio();return}let format=val('eventMode'),id=val('track');grid[0]=choice();if(maskedPilot&&mode===0)grid[0].d=maskedPilot===1?2:4;clearStandings();saveGrid();const career=careerRun&&mode===0&&format===1,stage=Math.min(2,tour.career||0);if(career){id=4*stage;$('track').selectedIndex=id}if(format===0&&bonusRun&&mode===0)id=bonusRun===1?4:6;
 settings={site:format===2?venueChoice:0,rule:format===2&&!(mode!==1&&ruleChoice===6)?ruleChoice:0,bonus:format===0&&mode===0?bonusRun:0,pilot:mode===0?maskedPilot:0,career,practice:mode===0&&format===4,trial:mode===0&&format===3,id:format===1?id-id%4:id,bowl:format===2,cup:format===1,scores:[],level:career?stage+1:val('level')};points=Array(12).fill(0);round=0;startWithAudio()};
function result(str){show(false);pitMixer.finish();$('heading').textContent='Standings';$('result').textContent=str;openPanel('setup',false);roomButtons()}
function finish(){let sorted=order();sorted.forEach((k,i)=>points[k.slot]+=12-i);if(settings.cup){
   const earned=[];
   sorted.forEach((k,i)=>earned[k.slot]=12-i);
   settings.scores.push(earned);
   if(round<3){
     settings.board=[];
     // Keep the latest race order as the tiebreaker, just like the final.
     sorted.slice().sort((a,b)=>points[b.slot]-points[a.slot]).forEach((k,i)=>{
       settings.board[k.slot]=[i+1,earned[k.slot],points[k.slot]]
     });
     round++;if(mode===0){nextHeat=true;result(courses[W.id]+'   /   '+round+' of 4\n'+sorted.slice().sort((a,b)=>points[b.slot]-points[a.slot]).map((k,i)=>(i+1)+'. '+names[k.d]+(k.slot===me?'  ★':'')+'   +'+earned[k.slot]+'   ·   '+points[k.slot]+' pts').join('\n'));$('heading').textContent='Cup standings';return}launch();return
   }
 }
 if(settings.cup)sorted.sort((a,b)=>points[b.slot]-points[a.slot]);let str=(W.bowl?grounds[W.site]+' · '+eventsGP[W.rule]:settings.cup?cups[settings.id>>2]+' · Cup final':raceName(W))+'\n'+sorted.map((a,i)=>(i+1)+'. '+pilotName(a)+' #'+(a.slot+1)+(a.bot?' CPU':'')+' · '+(W.bowl?objectiveScore(a):settings.cup?points[a.slot]+' pts':a.end?a.end.toFixed(2)+'s':'DNF')).join('\n');const rows=sorted.map(a=>({slot:a.slot,hiddenPilot:a.hiddenPilot,d:a.d,c:a.c,bot:a.bot,done:W.bowl||a.end!=null,...(W.bowl?{battleStats:arenaStats(a),objective:objectiveScore(a)}:{}),scores:settings.cup?settings.scores.map(r=>r[a.slot]):undefined}));if(peer&&!guest){gpLastResult={result:str,rows};all(gpLastResult)}result(str);awardResult(rows,W.trial)}
const validDriver=r=>r&&[r.d,r.c].every(v=>Number.isInteger(v)&&v>=0&&v<8);
const slotOK=x=>Number.isInteger(x)&&x>=0&&x<12;
function validRack(a){
 return [0,16,17,18].includes(a.pod)&&Array.isArray(a.rack)&&a.rack.length===3&&a.rack.every(w=>w===null||w&&armTypes.includes(w.id)&&Number.isInteger(w.ammo)&&w.ammo>0&&w.ammo<=ammoLimit)&&
 Number.isInteger(a.selected)&&a.selected>=0&&a.selected<3&&a.item===(a.rack[a.selected]?.id??-1)&&(a.fireYaw==null||Number.isFinite(a.fireYaw)&&Math.abs(a.fireYaw)<=.581)&&(a.lock===-1||slotOK(a.lock))&&
 (a.chain==null||Number.isInteger(a.chain)&&a.chain>=0&&a.chain<=2)&&
 (!a.cache||Number.isFinite(a.cache.end)&&(a.cache.id===14||armTypes.includes(a.cache.id)))&&
 (!a.decoy||[a.fakeX,a.fakeY,a.fakeZ,a.fakeH].every(Number.isFinite))
}
function usableFrame(m){
 const finite=v=>Number.isFinite(v)&&Math.abs(v)<1e7;
 return (!m.barriers||Array.isArray(m.barriers)&&m.barriers.length===2&&m.barriers.every(finite))&&(!m.bowl||Array.isArray(m.teams)&&m.teams.length===2&&m.teams.every(finite)&&Array.isArray(m.flags)&&m.flags.length===2&&m.flags.every(f=>f===-1||slotOK(f))&&m.rule!==6)&&(!m.scars||Array.isArray(m.scars)&&m.scars.length<=3&&m.scars.every(s=>s&&[s.q,s.lane,s.until].every(finite)))&&Number.isInteger(m.site)&&m.site>=0&&m.site<=5&&Number.isInteger(m.rule)&&m.rule>=0&&m.rule<=6&&Array.isArray(m.k)&&m.k.length===12&&slotOK(m.id)&&typeof m.bowl==='boolean'&&!m.trial&&finite(m.time)
 &&(!m.volley||(m.volley.run==null||[m.volley.run,m.volley.speed,m.volley.start].every(finite))&&slotOK(m.volley.slot)&&[m.volley.time,m.volley.flight,m.volley.lane,m.volley.q,m.volley.lap,m.volley.count,m.volley.bearing??0,m.volley.elevation??0].every(finite)&&m.volley.flight>.335&&(!m.volley.result||['Miss','Hit','Blocked','Dodged'].includes(m.volley.result)&&finite(m.volley.impact)))
 &&(!m.bowl||Array.isArray(m.pits)&&m.pits.length<=10&&m.pits.every(p=>p&&[p.x,p.y,p.z,p.until].every(finite))&&Array.isArray(m.drops)&&m.drops.length<=18&&m.drops.every(p=>p&&armTypes.includes(p.id)&&Number.isInteger(p.ammo)&&p.ammo>0&&p.ammo<=ammoLimit&&[p.x,p.y,p.z,p.until].every(finite)))
 &&Array.isArray(m.shots)&&m.shots.length<=160&&m.shots.every(s=>s&&[s.x,s.z,s.h].every(finite)&&(m.bowl?finite(s.y):s.y==null||finite(s.y))&&(slotOK(s.i)||m.bowl&&techArms.includes(s.i))&&slotOK(s.owner))
 &&Array.isArray(m.cool)&&m.cool.length<=4096&&m.cool.every(finite)
 &&(!m.fx||Array.isArray(m.fx)&&m.fx.length<=32&&m.fx.every(f=>Array.isArray(f)&&f.length===6&&slotOK(f[4])&&slotOK(f[5])&&typeof f[2]==='string'&&[f[0],f[1],f[3]].every(finite)))
 &&(!m.bowl||Array.isArray(m.pops)&&m.pops.length<=36&&m.pops.every(e=>Array.isArray(e)&&e.length===8&&e.every(finite)&&Number.isInteger(e[1])&&e[1]>=0&&e[1]<=3&&armTypes.includes(e[2])&&Number.isInteger(e[3])&&e[3]>=0&&e[3]<=3))
 &&m.k.every((a,i)=>validDriver(a)&&(a.giantAt==null||!m.bowl&&finite(a.giantAt)&&a.giantAt>=0&&a.giantAt<=m.time+.001)&&a.slot===i&&[a.x,a.z,a.h,a.v,a.turn,a.slide].every(finite)&&validCheckpoint(a.q)&&(!m.bowl||validRack(a)&&(a.coating==null||finite(a.coating)&&a.coating>=0&&a.coating<=1)&&finite(a.hp)&&a.hp>=0&&a.hp<=100&&finite(a.heat)&&[1,2,3].includes(a.mode))&&(!m.bowl||finite(a.battleY)&&a.battleY>=0&&a.battleY<80)&&
 (a.cutT==null||!m.bowl&&Number.isInteger(a.cutIndex)&&a.cutIndex>=0&&a.cutIndex<5&&finite(a.cutT)&&a.cutT>=0&&a.cutT<=72));
}
let quickRoom=false;
const gpParams=new URLSearchParams(location.search);
const gpInviteCode=(gpParams.get?.('room')||'').toLowerCase();
let gpInvited=/^[a-f0-9]{8}$/.test(gpInviteCode);
if(gpInvited)$('code').value=gpInviteCode;
function gpHostInvite(){
 $('gpInvite').hidden=false;$('gpLink').hidden=true;
 $('gpRoomNumber').textContent=room.toUpperCase();
 $('gpCopy').textContent='Copy invite link';
 $('gpLink').value=location.origin+location.pathname+'?v=stadiums-50&room='+room+'&event='+(mode===3?'battle':'race')
}
$('gpCopy').onclick=async()=>{
 const field=$('gpLink');
 try{await navigator.clipboard.writeText(field.value);$('gpCopy').textContent='Link copied'}
 catch{field.hidden=false;field.focus();field.select();field.setSelectionRange(0,field.value.length);$('gpCopy').textContent='Select and copy link'}
};
$('code').onkeydown=e=>{if(e.key==='Enter'&&!peer&&!pending){e.preventDefault();$('join').click()}};
function gpJoinRoom(quick){
 try{primeRoomAudio()}catch(err){gpAudioFallback(err)}
 return quick?network(false,0):network(true)
}
$('private').insertAdjacentHTML('beforeend','<p>Quick match is public. Direct connections can reveal your IP address to other players. Open seats use bots after 15 seconds.</p><button id="gpQuick">Quick match</button>');
// Claim the shared room first. An occupied ID redirects us to its host immediately.
$('gpQuick').onclick=()=>gpJoinRoom(true);
async function network(join,pool=-1,attempt=0){
 if(peer||pending)return;
 const quick=pool>=0;
 quickRoom=quick;
 room=quick?'open-'+mode+'-'+pool:join?$('code').value.trim().toLowerCase():gpRoomId().slice(0,8);
 if(!quick&&!/^[0-9a-f]{8}$/.test(room)){say('Enter the eight-character host code');return}
 const token=++seq,live=()=>token===seq,ticket=gpRoomId(),seats=new Map();
 const gpSeatChoices=grid.held=[];
 const holds=new Map(),owners=new Map(),saved=new Map();
 const forget=key=>{delete gpSeatChoices[seats.get(key)];seats.delete(key);owners.delete(key);holds.delete(key);saved.delete(key)};
 function expire(now){
   if(active||arming||gridLoad)return;
   for(const [key,until] of holds)if(now>=until)forget(key)
 }
 let connectSeat,lastHeard=performance.now(),heartbeat=false,missedSince=0,retryAt=0,nextAttempt=0;
 let wakeAt=0,signalAttempt=0,signalAt=0,stopped=false;
 const clock=()=>performance.now();
 function resume(){
   if(stopped||!live()||document.hidden)return;
   wakeAt=clock();signalAt=0;if(reclaiming)retryAt=wakeAt;
   if(reclaiming&&!up)nextAttempt=wakeAt;
   if(guest&&up?.open&&!reclaiming){send(up,{resync:true});gpLastProbe=wakeAt}
   service()
 }
 function service(){
   if(stopped||!live()||!peer||peer.destroyed)return;
   const now=clock();
   if(peer.disconnected&&now>=signalAt&&navigator.onLine!==false){
     signalAt=now+Math.min(12000,1000*2**Math.min(4,signalAttempt++));
     try{peer.reconnect()}catch{}
   }
   if(!join){
     expire(now);
     for(const [c,i] of clients){
       if(!grid[i]||!c.open||!c.metadata?.keepAlive)continue;
       if(now-Math.max(c.gpSeen||0,wakeAt)>90000&&!document.hidden){
         c.gpRemove();try{c.close()}catch{};continue
       }
       if(!c.bufferSize&&now-(c.gpPing||0)>=2500&&(c.dataChannel?.bufferedAmount||0)<32000){
         c.gpPing=now;send(c,{pulse:1,loading:!!(gridLoad||arming),playing:active})
       }
     }
     return
   }
   if(!connected)return;
   if(reclaiming){
     if(!up&&now>=nextAttempt&&navigator.onLine!==false&&!document.hidden){
       if(now-retryAt>120000&&now-wakeAt>20000){fail();return}
       if(!peer.disconnected)connectSeat()
     }
     return
   }
   if(document.hidden||!up)return;
   const idle=now-Math.max(lastHeard,wakeAt);
   if(!up.open||idle>35000&&(heartbeat||active)){gpRecover?.();return}
   if(active&&now-lastSnap>3000&&now-gpLastProbe>2000){
     gpLastProbe=now;send(up,{resync:true})
   }
   if((up.dataChannel?.bufferedAmount||0)>64000){
     if(!missedSince)missedSince=now;
     if(now-Math.max(missedSince,wakeAt)>18000)gpRecover?.()
   }else missedSince=0
 }
 const timer=setInterval(service,1000);
 window.addEventListener('online',resume);window.addEventListener('pageshow',resume);
 document.addEventListener('visibilitychange',resume);
 gpStopRoom=()=>{
   stopped=true;clearInterval(timer);window.removeEventListener('online',resume);
   window.removeEventListener('pageshow',resume);document.removeEventListener('visibilitychange',resume)
 };
 const trace=event=>{const el=$('play');el.dataset.networkTrace=((el.dataset.networkTrace||'')+'|'+event).split('|').slice(-24).join('|')};trace(join?'join':'host');
 const fail=()=>{if(live())exit('Room unavailable or disconnected. Retry or play solo.')};
 const retry=(busy=false)=>{
   if(!live())return;
   if(!busy&&quick&&!connected&&pending&&attempt<2){
     exit('Trying the same lobby again…');network(true,pool,attempt+1);return
   }
   if(!live())return;
   if(!quick&&busy){exit('Room full or event already starting. Join before the next start.');return}
   if(!quick||connected||pool>=4)return fail();
   exit('Looking for an open race…');network(false,pool+1)
 };
 pending=true;say('Connecting…');$('start').disabled=true;
 setTimeout(()=>{if(live()&&pending)retry()},30000);
 try{
 if(!window.Peer)await new Promise((res,rej)=>{let s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js';s.onload=res;s.onerror=rej;document.head.append(s)});
 if(!live())return;
 const id='pawtopia-gp-'+(quick&&mode===3?'league-v6-':'v10-')+room;
 const local=peer=new Peer(join?undefined:id,{config:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}]}});
 guest=join;
 local.on('error',err=>{
   if(!live())return;
   if(!join&&!pending&&!local.destroyed)return;
   if(quick&&join&&!connected&&err.type==='peer-unavailable'){exit('Creating a lobby');network(false,pool,attempt);return}
   if(quick&&!join&&err.type==='unavailable-id'){if(attempt>=3)return retry(true);exit('Found a lobby');network(true,pool,attempt+1);return}
   if(!connected)retry()
 });
 local.on('disconnected',()=>{if(live()&&!local.destroyed)service()});
 local.on('connection',c=>{
   const key=c.metadata?.ticket;
   if(!live()||join||typeof key!=='string'||key.length!==36){c.close();return}
   expire(clock());
   const reserved=seats.get(key);trace('incoming:'+(reserved??'new')+':'+active);
   if(reserved!=null&&owners.get(key)!==c.peer){c.close();return}
   // A returning driver's new channel may open before the old close reaches the host.
   // Replace only that same peer's reserved channel; ignore its late close notification.
   let waiting=false;
   if(reserved!=null||[...clients.keys()].some(link=>link.peer===c.peer&&link.metadata?.ticket===key)){
     for(const [oldLink,slot] of clients){
       if(oldLink.peer!==c.peer||oldLink.metadata?.ticket!==key)continue;
       if(gridLoad?.waiting.delete(oldLink))waiting=true;
       clients.delete(oldLink);grid[slot]=null;inputs[slot]=null;if(active&&W?.k[slot])W.k[slot].bot=true;
       oldLink.close()
     }
   }
   const taken=new Set([...clients.values(),...seats.values()]);
   if((active||gridLoad||arming||taken.size>=11)&&reserved==null||[...clients.values()].includes(reserved)||clients.size>=11){
     trace('busy');c.on('open',()=>{send(c,{busy:true});setTimeout(()=>c.close(),400)});return
   }
   let i=reserved??1;if(reserved==null)while(taken.has(i))i++;
   if(reserved!=null)holds.delete(key);clients.set(c,i);if(waiting&&gridLoad)gridLoad.waiting.add(c);
   function remove(){
     if(!live()||!clients.has(c))return;
     if(gridLoad?.waiting.delete(c)&&!gridLoad.waiting.size)gridLoad.release();
     trace('remove:'+i+':'+active);clients.delete(c);grid[i]=null;inputs[i]=null;
      if(seats.has(key))holds.set(key,clock()+45000);
      if(active&&W?.k[i])W.k[i].bot=true;
      lobby()
   }
    c.gpRemove=remove;   c.on('close',remove);c.on('error',remove);setTimeout(()=>{if(live()&&clients.has(c)&&!grid[i]){remove();c.close()}},18000);
   c.on('data',m=>{
     if(!live()||!clients.has(c)||!m)return;
      c.gpSeen=clock();
      if(m.echo===1)return;
     if(m.resync===true&&grid[i]){
       if(active&&!gridLoad&&(!c.gpProbe||performance.now()-c.gpProbe>800)){
         c.gpProbe=performance.now();send(c,wireState(W))
        }else if(!active&&!gridLoad&&gpLastResult)send(c,gpLastResult);
       return
     }
     if(gridLoad&&m.gridReady===gridLoad.number&&gridLoad.waiting.delete(c)){
       if(!gridLoad.waiting.size)gridLoad.release();
       return
     }
     if(!grid[i]){
       if((active||gridLoad||arming)&&reserved==null||!validDriver(m)){trace('invalid-driver');remove();c.close();return}
       for(let [prev,n] of seats)if(n===i&&prev!==key)forget(prev);
       owners.set(key,c.peer);holds.delete(key);
       if(!saved.has(key))saved.set(key,{d:m.d,c:m.c});
       trace('accepted:'+i);seats.set(key,i);grid[i]=active?{d:W.k[i].d,c:W.k[i].c}:saved.get(key);
       gpSeatChoices[i]=saved.get(key);inputs[i]=null;stamp[i]=clock();
       if(active){W.k[i].bot=false;W.k[i].botEscapeUntil=0;W.k[i].botStuck=0}
       send(c,{slot:i,keepAlive:1,soundtrack:active?(W.bowl?venueSong(W.site):W.id):selectedSong()});
       if(gridLoad&&!gridLoad.built)send(c,{prepareGrid:gridLoad.id,site:gridLoad.site,loadNumber:gridLoad.number});
       else if(active)send(c,wireState(W));
       else if(reserved!=null&&gpLastResult)send(c,gpLastResult);
       lobby()
     }else if(Number.isFinite(m.s)&&Math.abs(m.s)<=1){
       const prev=inputs[i]||{},armed=W?.bowl&&active&&W.time>=0;
       inputs[i]={...(armed?{sight:Number.isInteger(m.sight)?m.sight&4095:0,seq:typeof m.seq==='string'&&/^[UDLR]{3}$/.test(m.seq)?m.seq:prev.seq||'',mode:m.mode===true||prev.mode===true,ultimate:m.ultimate===true||prev.ultimate===true,gun:m.gun===true,tap:m.tap===true||prev.tap===true,swap:m.swap===true||prev.swap===true,focus:m.focus===true||prev.focus===true,pick:[1,2,3].includes(m.pick)?m.pick:prev.pick||0}:{}),s:m.s,g:Number.isFinite(m.g)?lim(m.g,0,1):0,d:m.d===true||prev.driftEdge===true,driftEdge:m.d===true||prev.driftEdge===true,driftReleased:m.d!==true,b:m.b===true,u:active&&W.time>=0&&(m.u===true||inputs[i]?.u===true)};stamp[i]=performance.now()
     }
   })
 });
 let attempts=0;
 connectSeat=function(){
   if(!live()||stopped||up)return;
   trace('connect:'+attempts);let link;
   try{link=up=local.connect(id,{reliable:true,serialization:'json',metadata:{ticket,frames:1,tables:1,keepAlive:1}})}catch{}
   if(!link){
     if(connected){nextAttempt=clock()+Math.min(8000,800*++attempts);return}
     if(++attempts>3)return retry();setTimeout(connectSeat,650*attempts);return
   }
   function lost(){
     if(!live()||link!==up)return;
     up=null;trace('lost:'+attempts+':'+connected);
     if(!connected){if(++attempts>2)return retry();say('Retrying connection…');setTimeout(connectSeat,600*attempts);return}
     if(!reclaiming)retryAt=clock();
     nextAttempt=clock()+Math.min(8000,600*++attempts);missedSince=0;old=null;
     reclaiming=true;clear();$('msg').textContent='Reconnecting…';say('Reconnecting…')
   }
   gpRecover=()=>{if(up===link&&live()){lost();try{link.close()}catch{}}};
   const unpack=gpReceiver();
   // Match the host handshake window: cold scene work can delay channel-open callbacks.
   setTimeout(()=>{if(live()&&up===link&&(!connected||reclaiming)){lost();link.close()}},connected?15000:8000);
   link.on('open',()=>{if(!live()||up!==link)return;trace('open');send(link,choice())});link.on('error',gpRecover);link.on('close',lost);
   link.on('data',m=>{
     if(!live()||up!==link||!m)return;
      lastHeard=clock();
      if(m.pulse===1){
        heartbeat=true;send(link,{echo:1});
        if(connected&&active!==m.playing&&!m.loading&&clock()-gpLastProbe>1500){gpLastProbe=clock();send(link,{resync:true})}
        return
      }
      m=unpack(m);if(!m)return;
     if(!active&&!musicOn&&wantMusic&&Number.isInteger(m.soundtrack)&&m.soundtrack>=0&&m.soundtrack<=12){
       try{if(m.soundtrack===12)cacheArenaMusic().catch(()=>{});else prepareSong(m.soundtrack)}catch(err){console.warn('Room audio unavailable',err)}
     }
     if(m.busy){if(!connected){retry(true);return}lost();link.close();return}
     if(slotOK(m.slot)&&m.slot>0&&(!active||!connected||me===m.slot)){
       heartbeat=m.keepAlive===1;gpLastProbe=0;lastNet=0;old=null;trace('slot:'+m.slot);me=m.slot;pending=reclaiming=false;connected=true;attempts=0;lastSnap=performance.now();$('driver').disabled=$('car').disabled=true;$('msg').textContent='';if(active){say('Reconnected')}else say('Seat #'+(me+1)+' · waiting for host');return
     }
     if(!connected)return;
     if(Number.isInteger(m.roster)&&m.roster>0&&m.roster<=12&&typeof m.event==='string'){
       gpRosterStatus(m.roster,m.event.slice(0,90));return
     }
     if(m.soundtrack!=null&&!m.k)return;
     if(Number.isInteger(m.prepareGrid)&&m.prepareGrid>=0&&m.prepareGrid<=12&&Number.isSafeInteger(m.loadNumber)){
       if(!active||W.done||W.cup){
         lastSnap=performance.now();say('Loading event assets…');
         loadLimit(gridAssets(m.prepareGrid,undefined,m.site||0),m.prepareGrid===12?44000:18000).catch(()=>{}).then(()=>{if(live()&&up===link){lastSnap=performance.now();send(link,{gridReady:m.loadNumber})}})
       }
       return
     }
     if(typeof m.result==='string'){
       if(!active)return;
       result(m.result.slice(0,800));
       if(Array.isArray(m.rows)&&m.rows.length===12&&new Set(m.rows.map(r=>r?.slot)).size===12&&m.rows.every(r=>validDriver(r)&&slotOK(r.slot)))awardResult(m.rows);
       return
     }
     if(!usableFrame(m)){$('play').dataset.rejectedFrames=String((Number($('play').dataset.rejectedFrames)||0)+1);return;}
     const entering=!active,changed=entering||m.site!==W.site||m.rule!==W.rule||m.id!==W.id||m.bowl!==W.bowl||m.bonus!==W.bonus;
     const received=performance.now();gpLastProbe=0;
     if(changed){netBlendMs=54;venueChoice=m.site;ruleChoice=m.rule;if(!m.bowl)loadGiant(m.id);mode=m.bowl?3:2;
     raceFormat=m.cup?1:0;if(!m.bowl)$('track').selectedIndex=m.cup?m.id-m.id%4:m.id;$('eventMode').selectedIndex=m.bowl?2:raceFormat;circuit(m.id,m.bowl,m.site,m.bonus||0);W=m;show(true);old=null}else{
       // Finish the previous blend using its original arrival time.
       const displayed=guestView(received);
       netBlendMs=lim(.62*netBlendMs+.38*lim((m.time-W.time)*1000,32,120),32,120);
       old=displayed
     }
     W=m;if(changed){toggleGear(false);resetTiming();if(entering)raceAudio();else{score();if(playing>=0)pitMixer.gridIntro()}}lastSnap=received;watchLap()
   })
 }
 local.on('open',()=>{
   if(!live())return;signalAttempt=signalAt=0;
   if(!pending){resume();return}
   if(join){connectSeat();return}
   pending=false;grid[0]=choice();$('start').disabled=false;if(!quick)gpHostInvite();lobby();
   const previous=W;
   if(quick)setTimeout(function countdown(){
     if(!live()||active||W!==previous)return;
     if(!ready||!bg.naturalWidth||[...clients.values()].some(i=>!grid[i])){setTimeout(countdown,400);return}
     $('start').click()
   },15000)
 })
 }catch{fail()}
}
$('host').onclick=()=>network(false);$('join').onclick=()=>gpJoinRoom(false);
let prior=null,gridFrame=false;let prev=performance.now(),acc=0;
// Device-local driving records. Never transmit a player's saved laps or preferences.
const tour=(()=>{
 const key='gp.club.v1',fresh={xp:0,events:0,wins:0,medals:[0,0,0],times:{},badges:[],standings:{},paint:0};
 try{
  const saved=JSON.parse(localStorage.getItem(key)||'{}');
  const record=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  if(!record(saved))return fresh;
  const result={...fresh,...saved};
  const count=v=>Number.isSafeInteger(v)&&v>=0?v:0;
  for(const field of ['xp','events','wins','career','paint','leagueSize','leagueColor'])result[field]=count(result[field]);
  result.career=Math.min(3,result.career);
  if(result.paint>Math.min(3,Math.floor(result.xp/120)))result.paint=0;
  for(const field of ['leagueSize','leagueColor'])if(result[field]>2)result[field]=0;
  result.medals=fresh.medals.map((_,i)=>count(saved.medals?.[i]));
  result.badges=Array.isArray(saved.badges)?saved.badges.filter(v=>typeof v==='string'):[];
  for(const field of ['times','standings','sectors','ribbons','mastery','champs','kits']){
   if(!record(result[field]))result[field]={}
  }
  for(const field of ['times','sectors','standings','mastery','ribbons']){
   for(const [id,v] of Object.entries(result[field]))if(!Number.isFinite(v)||v<0)delete result[field][id]
  }
  if(!record(result.pick))delete result.pick;
  return result
 }catch{return fresh}
})();
const liveries=['Factory finish','Lagoon pearl','Solar gold','Orchid chrome'];
let paused=false,sessionLap=0,tape=[],ghostRun=null,tapeAt=0,position=0,positionNote='',positionUntil=0,wrongSince=null,measuredFPS=0,frameSamples=0,fpsTime=0,rankList=[],notice='',noticeUntil=0;
function clockTime(s){if(!Number.isFinite(s))return '—';const ms=Math.round(s*1000);return Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')+'.'+String(ms%1000).padStart(3,'0')}
function persistTour(){try{localStorage.setItem('gp.club.v1',JSON.stringify(tour));return true}catch{return false}}
// A recorded driving line is only meaningful on the same pavement.
let trialLayout='';
function layoutStamp(){
 let hash=2166136261;
 function point(p){
   for(const v of [p.x,p.z,p.y||0,p.h,p.bank||0,p.width||p.roadHalf||0,p.safe||0])hash=Math.imul(hash^Math.round(v*1000),16777619)
 }
 path.forEach(point);
 for(const cut of shortcuts)cut.pts.forEach(point);
 return (hash>>>0).toString(36)
}
let splitIndex=0,splitAt=0,splitText='',splitUntil=0;
function resetTiming(){
 splitIndex=splitAt=splitUntil=0;splitText='';
 trialLayout=W.trial?layoutStamp():'';
 sessionLap=0;tape=[];tapeAt=0;ghostRun=null;position=0;positionUntil=0;wrongSince=null;noticeUntil=0;
 if(W.trial)try{let saved=JSON.parse(localStorage.getItem('gp.ghost.'+W.id));if(saved&&saved.layout===trialLayout&&Number.isFinite(saved.time)&&saved.time>0&&[saved.d,saved.c].every(v=>Number.isInteger(v)&&v>=0&&v<8)&&Array.isArray(saved.frames)&&saved.frames.length&&saved.frames.every(f=>Array.isArray(f)&&f.length===7&&f.every(Number.isFinite)))ghostRun=saved}catch{}
}
function ghostPose(){
 if(!W.trial||!ghostRun||W.time<0||W.time>ghostRun.time)return;
 const frames=ghostRun.frames,t=W.time*10,i=Math.min(Math.floor(t),frames.length-1),a=frames[i],b=frames[i+1]||a;
 const lerp=(v,j)=>v+(j>=3&&j<=5?wrap(b[j]-v):b[j]-v)*lim(t-i,0,1);
 const [x,z,y,h,pitch,roll,q]=a.map(lerp);
 return {x,z,y,h,pitch,roll,q};
}
function watchLap(){
 const k=W.k[me];if(W.time<0||replay||W.practice)return;
 if(!W.bowl&&k.q>=0){
 const n=Math.floor(k.q*3/N);
 if(n>splitIndex&&n<=9){
  const key=(W.bonus?'mirror'+W.bonus:W.id)+'/'+(W.trial?'T':'R')+'/'+splitIndex%3;
  const time=W.time-splitAt;const record=(tour.sectors??={})[key];
  splitText='S'+(1+splitIndex%3)+'  '+clockTime(time)+(record?'  '+(time>record?'+':'')+(time-record).toFixed(2)+'s':'');splitUntil=W.time+2.7;
  if(!record||time<record)tour.sectors[key]=time;
  splitIndex=n;splitAt=W.time
 }
 }
 if(W.trial&&W.time+1e-6>=tapeAt/10&&tapeAt<7201){
   const pose=poseRoad(k);
   tape.push([k.x,k.z,height(k.x,k.z)+pose.y+hopHeight(k),k.h,pose.pitch,bankOf(k),k.q].map(v=>+v.toFixed(3)));tapeAt++
 }
 if(k.laps>sessionLap){
   sessionLap=k.laps;
   const name=W.bonus?'bonus'+W.bonus:(W.trial?'trial':'race')+W.id;
   if(!k.bot&&Number.isFinite(k.split)&&k.split>0&&k.split<(tour.times[name]||Infinity)){
     tour.times[name]=k.split;const saved=persistTour();
     notice=(saved?'Personal best  ':'Session best  ')+clockTime(k.split);
   }else notice='Lap '+sessionLap+'  '+clockTime(k.split);
   // Preserve the all-time record even if the first lap on a revised layout is slower.
   if(W.trial&&!k.bot&&tape.length&&Number.isFinite(k.split)&&k.split>0&&(!ghostRun||k.split<ghostRun.time)){
     try{localStorage.setItem('gp.ghost.'+W.id,JSON.stringify({layout:trialLayout,frames:tape,time:k.split,d:k.d,c:k.c}))}catch{notice+=' · Ghost storage full'}
   }
   noticeUntil=W.time+3;
 }
}
function raceInfo(k){
 const bar=$('gpTiming');if(!k||W.time<0||replay){hudFlag(bar,'hidden',true);return}
 let parts=[];
 if(!W.bowl){
   const heading=k.cutT!=null?shortcuts[k.cutIndex].pts[Math.floor(k.cutT)].h:segment(k).a.h;
   const backward=!k.fall&&!k.air&&!k.spinUntil&&Math.abs(k.v)>5&&Math.sign(k.v)*cos(k.h+k.slide-heading)<-.45;
   if(!backward)wrongSince=null;else if(wrongSince==null)wrongSince=W.time;
   const wrong=wrongSince!=null&&W.time-wrongSince>.72;
   bar.classList.toggle('warn',wrong);
   if(wrong){hudFlag(bar,'hidden',false);hudText(bar,'WRONG WAY  ·  Turn around');return}
   parts.push(clockTime(k.end!=null&&k.split!=null?k.split:W.time-(k.lapStart||0)));
   const best=tour.times[W.bonus?'bonus'+W.bonus:(W.trial?'trial':'race')+W.id];if(best)parts.push('Best '+clockTime(best));
   if(W.time<noticeUntil)parts=[notice];
   else if(W.cup&&W.time<5)parts=[cups[W.id>>2]+' · Race '+(W.id%4+1)+'/4'];
   if(!W.trial&&!W.practice){const rank=order().indexOf(k)+1;
     if(position&&rank!==position){positionNote=(position>rank?'▲ ':'▼ ')+Math.abs(rank-position);positionUntil=W.time+1.7}
     position=rank;if(positionUntil>W.time)parts.push(positionNote)
   }else if(ghostRun)parts.push('Ghost '+clockTime(ghostRun.time));
   const remaining=giantTime(k);
 if(W.time<splitUntil)parts=[splitText];
 if(k.perfect&&W.time<1.75)parts=['Perfect launch'];
 if(k.combo)parts=['Air trick ×'+k.combo];else if(W.time-(k.trickAt??-3)<1.5)parts=['Landing boost'];
 if(k.draft>.18&&!k.boost)parts.push('Draft '+Math.round(k.draft*100)+'%');
 if(W.time-(k.rewardAt??-5)<2)parts=['Three dodges · Turbo'];
   if(remaining>0)parts=[giantEffects[W.id]+'  ·  −22%  ·  '+(Math.ceil(remaining*10)/10).toFixed(1)+'s'];
 }else{
 const left=Math.ceil(BATTLE_SECONDS-W.time);bar.classList.toggle('warn',left<=10);
 parts=[objectiveText(k),left<=10?'':W.rule?rulesGP[W.rule]:courtTips[W.site]];
 if(left<=10)parts.push('Final '+Math.max(0,left)+'s')
 }
 if($('gpFps').checked&&measuredFPS)parts.push(measuredFPS+' fps');
 hudText(bar,parts.join('   ·   '));hudFlag(bar,'hidden',!parts.length);
}
function clubSummary(){
 const unlocked=Math.min(3,Math.floor(tour.xp/120));
 $('gpLevel').textContent='Level '+(1+Math.floor(tour.xp/120))+'   ·   '+tour.xp+' XP   ·   '+tour.wins+' wins';
 $('gpProgress').value=tour.xp%120;
 $('gpMedals').textContent=['Gold','Silver','Bronze'].map((x,i)=>x+' '+tour.medals[i]).join('   ·   ');
 $('gpBadges').textContent=tour.badges.join('   /   ')||'Finish your first event to earn a badge.';
 $('gpPaint').replaceChildren(...liveries.map((v,i)=>{const o=new Option(v+(i>unlocked?' · '+i*120+' XP':''),i);o.disabled=i>unlocked;return o}));
 $('gpPaint').selectedIndex=tour.paint;
 $('gpVariant').disabled=tour.xp<120;$('gpVariant').checked=!!tour.special&&tour.xp>=120;
 $('gpVariantText').textContent=tour.xp>=120?'Grand Touring edition · extra bodywork':'Grand Touring edition · unlock at 120 XP';
 const rows=courses.map((v,i)=>[v,clockTime(tour.times['race'+i]),clockTime(tour.times['trial'+i])]);
 $('gpTimes').replaceChildren(...[['Circuit','Best lap','Trial'],...rows].map(row=>{let tr=document.createElement('tr');for(let col of row){let td=document.createElement('td');td.textContent=col;tr.append(td)}return tr}));
 $('gpRanks').textContent=Object.entries(tour.standings).sort((a,b)=>b[1]-a[1]).map(([d,p],i)=>(i+1)+'. '+names[d]+'  '+p+' pts').join('   ·   ')||'Multiplayer podium points appear here on this device.';
}
function cupResults(rows){
 if(!W.cup||!rows.every(r=>Array.isArray(r.scores)&&r.scores.length===4&&r.scores.every(v=>Number.isInteger(v)&&v>=1&&v<=12)))return;
 const container=$('result'),index=W.id>>2,table=document.createElement('table');
 table.className='cupTable';table.style.setProperty('--cup',cupColors[index]);
 table.createCaption().textContent=cups[index]+' · Cup final';
 const header=table.createTHead().insertRow();
 for(const title of ['#','Driver','R1','R2','R3','R4','Pts']){
   const th=document.createElement('th');th.scope='col';th.textContent=title;header.append(th)
 }
 const body=table.createTBody();
 rows.forEach((r,i)=>{
   const row=body.insertRow(),local=r.slot===me;
   if(local)row.className='ownFinish';
   const driver=names[r.d]+(local?' · You':r.bot?' · CPU':' #'+(r.slot+1));
   for(const value of [i+1,driver,...r.scores,r.scores.reduce((a,b)=>a+b,0)])row.insertCell().textContent=value
 });
 container.replaceChildren(table)
}
function arenaResults(rows){
 if(!W.bowl){$('gpCeremony').classList.remove('arenaVictory');return;}const table=document.createElement('table');table.className='cupTable arenaResults';table.createCaption().textContent=grounds[W.site]+' • '+eventsGP[W.rule];const head=table.createTHead().insertRow();for(const title of ['#','Driver','Result','Hits','Blocks','Accuracy']){const th=document.createElement('th');th.scope='col';th.textContent=title;head.append(th);}const body=table.createTBody();for(const [i,r] of rows.entries()){const row=body.insertRow();if(r.slot===me)row.className='ownFinish';const raw=r.battleStats||arenaStats(W.k[r.slot]||{}),safe=v=>Number.isFinite(v)?Math.max(0,Math.round(v)):0;for(const value of [i+1,names[r.d]+(r.slot===me?' • You':r.bot?' • CPU':''),String(r.objective||'').slice(0,22),safe(raw.hits),safe(raw.blocks),raw.attacks?safe(Math.min(100,raw.accuracy))+'%':'—'])row.insertCell().textContent=value;}const note=document.createElement('p');note.className='arenaMetricNote';note.textContent='Accuracy: attacks that hit at least one rival. Triple shots count as one attack.';$('result').replaceChildren(table,note);$('gpCeremony').classList.toggle('arenaQuiet',calm());$('gpCeremony').classList.toggle('arenaVictory',rows[0]?.slot===me);
}
function awardResult(rows,trial=false){
 if(W.practice){$('heading').textContent='Practice complete';$('result').textContent=courses[W.id]+' · '+names[W.k[0].d]+' · '+clockTime(W.k[0].end)+' total · '+clockTime(W.k[0].split)+' last lap';return}
 cupResults(rows);arenaResults(rows);
 let rank=rows.findIndex(r=>r.slot===me);if(rank<0)return;
 if(W.rule===1||W.rule===3)rank=W.teams[teamOf(W.k[me])]===W.teams[1-teamOf(W.k[me])]?1:teamOf(rows[0])===teamOf(W.k[me])?0:6;
 if(W.rule===6)rank=W.k[11].down?0:11;
 const player=rows.find(r=>r.slot===me),finished=player.done;
 const xp=finished?(trial?40:40+Math.max(0,12-rank)*5):0;
 tour.xp+=xp;if(finished)tour.events++;
 if(!trial&&finished&&rank<3)tour.medals[rank]++;
 if(!trial&&finished&&!rank)tour.wins++;
 const badge=name=>{if(!tour.badges.includes(name))tour.badges.push(name)};
 if(finished)badge('First finish');if(tour.wins)badge('Race winner');if(trial&&finished)badge('Against the clock');
 if(finished&&W.bowl)badge('Arena ace');if(Object.keys(tour.times).length>=12)badge('Twelve records');
 if(peer&&!trial)rows.forEach((r,i)=>{if(!r.bot&&r.done)tour.standings[r.d]=(tour.standings[r.d]||0)+12-i});
 if(finished&&!trial&&rank<3){let key=W.bowl?'arena'+W.site:W.bonus?'bonus'+W.bonus:W.cup?'cup'+(W.id>>2):'track'+W.id;
 if(!guest){tour.ribbons??={};tour.ribbons[key]=Math.min(tour.ribbons[key]??3,rank)}}
 if(finished)earnLeague(W.k[me],rank,badge);const saved=persistTour();clubSummary();rankList=rows;
 $('gpCeremony').hidden=false;
 $('gpAward').textContent=(W.bowl?eventsGP[W.rule]+' • ':'')+(trial?(finished?'Time trial complete':'Trial ended'):finished?'Place '+(rank+1)+' of '+rows.length:'Did not finish')+'  ·  +'+xp+' XP'+(saved?'':' · Session only');
 $('gpRibbon').textContent=finished&&tour.xp>=120&&tour.xp-xp<120?'Unlocked  ·  Grand Touring edition + Lagoon pearl':trial?notice:W.bowl?'MOST HITS WINS • '+(W.k[player.slot]?.score||0)+' HITS • '+(rank===0?'ARENA CHAMPION':'READY FOR A REMATCH?'):tour.medals.join('  /  ')+'   gold · silver · bronze';
 if(W.bowl)$('gpRibbon').textContent=objectiveText(W.k[me])+' · '+rulesGP[W.rule];
 if(W.rule===6)$('gpAward').textContent=W.k[11].down?'Titan defeated':'Titan survived';
 if(W.rule===1||W.rule===3)$('gpAward').textContent=rank===1?'Draw':rank===0?'Team victory':'Team defeat';
 if(W.career)$('gpRibbon').textContent=rank>=3?'Place in the top three to advance.':'Career '+tour.career+'/3 · '+['','Kestrel and Midnight Foundry unlocked','Nova and Frostfall Reflection unlocked','Motor Club champion'][tour.career];
 podiumStart=performance.now();cancelAnimationFrame(podiumRAF);podiumRAF=requestAnimationFrame(podiumFrame);
}
let podiumStart=0,podiumRAF=0;
function podiumFrame(now){
 if(active||panel!=='setup'||$('gpCeremony').hidden||!rankList.length)return;
 const c=$('gpWinners'),g=c.getContext('2d'),t=calm()?4:(now-podiumStart)/1000;
 g.clearRect(0,0,720,245);
 if(W.bowl){
  g.save();
  if(teamArt.naturalWidth){
   for(let i=0;i<4;i++){
    const u=teamArt.naturalWidth/2,v=teamArt.naturalHeight/2,x=[3,78,568,643][i],y=10+5*sin(t*2+i);
    g.fillStyle=GPStadium.ink[i];g.fillRect(x,y,73,73);
    g.drawImage(teamArt,i%2*u,Math.floor(i/2)*v,u,v,x+2,y+2,69,69);
   }
  }
  const cone=g.createLinearGradient(360,0,360,164);cone.addColorStop(0,'#ffe39718');cone.addColorStop(1,W.site?siteInk[W.site]+'a0':'#ffe39780');
  g.fillStyle=cone;g.beginPath();g.moveTo(339,0);g.lineTo(381,0);g.lineTo(456,143);g.lineTo(264,143);g.fill();
  if(!calm())for(let i=0;i<4;i++){
   const age=(t+i*.45)%1.8,r=72*(1-Math.exp(-age*2)),x=[95,616,206,530][i],y=44+12*i+24*age*age;
   g.globalAlpha=Math.max(0,1-age/1.5);g.lineWidth=3;g.strokeStyle=W.site&&i%2?siteInk[W.site]:['#ffbe67','#88fff5','#ec91ff','#fff5ba'][i];
   g.beginPath();for(let j=0;j<18;j++){const a=j*TAU/18;g.moveTo(x+r*.74*cos(a),y+r*.74*sin(a));g.lineTo(x+r*cos(a),y+r*sin(a));}g.stroke();
  }
  g.restore();
 }

 for(let n=0;n<54;n++){g.fillStyle=W.site&&n%2?siteInk[W.site]:['#ffe48a','#72ffea','#ff81b6'][n%3];g.save();g.translate((n*127+20*sin(t+n))%720,(n*89+t*(49+n%35))%248);g.rotate(t*3+n);g.fillRect(-3,-2,7,4);g.restore()}
 // Backlit crowd and a trophy rising above the podium.
 for(let j=0;j<36;j++){
   const x=j*21,y=221+9*sin(j*4+t*6);
   g.fillStyle=j%2?'#203c62':'#324577';g.beginPath();g.arc(x,y,9,0,TAU);g.fill();
   for(let side of [-1,1]){g.beginPath();g.moveTo(x,y+14);g.lineTo(x+side*13,y-10-6*sin(t*7+j));g.strokeStyle=g.fillStyle;g.lineWidth=5;g.stroke()}
 }
 g.save();g.translate(485,78+20*Math.max(0,1-t));g.rotate(.08*sin(t*4));
 const metal=g.createLinearGradient(-21,0,21,0);['#af590e','#fff6a1','#ffbd24','#fff3a3','#cf7312'].forEach((c,i)=>metal.addColorStop(i/4,c));
 g.strokeStyle=metal;g.lineWidth=4;
 for(let side of [-1,1]){g.beginPath();g.ellipse(side*18,-14,11,13,0,0,TAU);g.stroke()}
 g.fillStyle=metal;g.beginPath();g.moveTo(-21,-31);g.lineTo(21,-31);g.quadraticCurveTo(18,5,0,5);g.quadraticCurveTo(-18,5,-21,-31);g.fill();g.fillRect(-4,3,8,15);g.fillRect(-16,16,32,6);
 g.fillStyle='#764209';g.font='900 19px system-ui';g.textAlign='center';g.fillText('★',0,-7);g.restore();
 for(let i of [1,2,0]){
   let a=rankList[i];if(!a||!a.done)continue;
   const x=[360,146,574][i],y=[142,169,184][i],color=['#ffda62','#bde5ff','#ffa574'][i];
   const emblem=vehicleThemes[a.c];
   if(emblem){
     g.save();g.shadowColor=emblem.base;g.shadowBlur=9;g.strokeStyle=emblem.edge;g.fillStyle=emblem.base;
     for(let j=0;j<(i===0?10:5);j++){
       const angle=TAU*j/(i===0?10:5)+t*(.45+.07*a.c);
       const radius=80+10*sin(t*4+j);
       g.save();g.translate(x+cos(angle)*radius,y-62+sin(angle)*48);g.rotate(a.c===5?0:angle);
       g.beginPath();for(const [u,v] of emblem.outline)g.lineTo(8*u,-8*v);
       g.closePath();g.fill();g.lineWidth=1.7;g.stroke();g.restore()
     }
     g.restore()
   }
   g.fillStyle=color;g.fillRect(x-96,y,192,245-y);g.fillStyle='#101832';g.textAlign='center';g.font='900 24px system-ui';g.fillText((i+1)+'   '+pilotName(a),x,y+34);
   const beat=!calm()?t*(3.8+a.c*.41)+a.d:0;
   const bounce=Math.abs(sin(t*5+i))*Math.max(0,1-t/3)+(i===0&&beat?.38*Math.abs(sin(beat)):0);
   g.save();g.translate(x+((a.d%3)-1)*bounce*14,y-10-bounce*(12+3*a.d));g.rotate((.045+a.d*.009)*bounce*sin(t*(4+a.d*.52))+(i===0&&beat?.08*sin(beat*.5):0));if(beat)g.scale(1+.06*sin(beat)*bounce,1-.06*sin(beat)*bounce);sprite(g,a.d,a.c,0,4,153,2.85);
   const face=expression({d:a.d,slot:a.slot,end:0},{time:t,fx:[]},calm());
   drawFace(g,a.d,face,0,-86,33+3*bounce);g.restore()
 }
 if(t<4)podiumRAF=requestAnimationFrame(podiumFrame)
}

$('eventMode').add(new Option('Time trial · personal ghost','3'));
$('eventMode').add(new Option('Practice','4'));$('level').add(new Option('Champion','3'));
$('heading').insertAdjacentHTML('afterend','<section id="gpCeremony" hidden><strong id="gpAward"></strong><canvas id="gpWinners" width="720" height="245"></canvas><small id="gpRibbon"></small></section>');
$('switchRoom').insertAdjacentHTML('afterend','<details id="gpClub"><summary>Motor Club · rewards & lap records</summary><h3 id="gpLevel"></h3><progress id="gpProgress" max="120"></progress><p id="gpMedals"></p><p id="gpBadges"></p><label>Garage finish<select id="gpPaint"></select></label><label><input type="checkbox" id="gpVariant"> <span id="gpVariantText"></span></label><h3>Multiplayer points by driver · this device</h3><p id="gpRanks"></p><table id="gpTimes"></table></details>');
$('botPref').insertAdjacentHTML('afterend','<label><input type="checkbox" id="gpFps"> Show frame rate</label>');
$('quit').insertAdjacentHTML('beforebegin','<button id="gpPause" aria-label="Pause race">Ⅱ</button>');
$('play').insertAdjacentHTML('beforeend','<span hidden id="gpTiming"></span><div id="gpBreak" hidden><strong>Race paused</strong><button id="gpResume">Resume</button><button id="gpRestart">Restart round</button><button id="gpExit">Exit event</button></div>');
document.head.insertAdjacentHTML('beforeend','<style>#gpBreak:not([hidden]){position:absolute;inset:0;z-index:40;background:#081127e8;display:flex;gap:12px;flex-wrap:wrap;align-content:center;justify-content:center}#gpBreak strong{width:100%;text-align:center;font:900 27px system-ui;color:#79ffe6}#gpCeremony{padding:15px;text-align:center;background:radial-gradient(ellipse at bottom,#18496f,#0b1230);border:1px solid #ffd365;border-radius:18px;color:#ffdc7a}#gpWinners{display:block;width:100%;max-width:510px;margin:auto}#gpTiming{position:absolute;top:86px;left:2%;background:#09132ed9;color:#99ffec;border-radius:6px;padding:3px 7px;font:700 clamp(10px,2vw,13px) monospace;pointer-events:none;max-width:71%}#gpTiming.warn{color:white;background:#b42342}#feedback{top:113px!important}#gpClub summary,#gpLevel{color:#8dffeb}#gpProgress,#gpTimes{width:100%;accent-color:#4effcc}#gpTimes{font-size:13px;font-variant-numeric:tabular-nums}#gpTimes td{padding:5px 2px;border-bottom:1px solid #345171}#gpTimes tr:first-child{color:#ffd96b}#gpPause{min-width:36px;padding:6px}#play aside{gap:3px}#play aside button{flex-shrink:0}@media(max-width:610px){#play aside button{padding:5px;font-size:11px}#hud{font-size:10px;padding:3px}}</style>');
clubSummary();
$('gpVariant').onchange=()=>{tour.special=$('gpVariant').checked;persistTour();redrawStudio()};
$('gpPaint').onchange=()=>{tour.paint=val('gpPaint');persistTour();redrawStudio()};
let photo=null;
$('gpResume').insertAdjacentHTML('afterend','<button id="snap">Photo mode</button>');
$('play').insertAdjacentHTML('beforeend','<div id="speedPod" hidden><div><b id="speedMPH">0</b> MPH</div><span id="chargeLabel">TURBO</span><i><em id="chargeBar"></em></i></div><div id="lensTools" hidden><label>Orbit <input id="lensOrbit" type="range" min="-180" max="180" value="0"></label><label>Distance <input id="lensRange" type="range" min="4" max="14" value="7"></label><label>Height <input id="lensHeight" type="range" min="1" max="5" step=".1" value="2.7"></label><button id="bendView" hidden>Turn tour</button><button id="saveFrame">Save PNG</button><button id="closeLens">Back</button></div>');
document.head.insertAdjacentHTML('beforeend',`<style>
 #atelier{margin:10px 0 0;background:#101933;color:#a8fff4}
 #atelier>div{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0}
 #atelier label{flex:1;min-width:114px}#atelier select{width:100%;margin-top:5px}
 #atelier small{color:#c3d4ee} #atelier[open]{max-height:36vh;overflow:auto;padding:8px;overscroll-behavior:contain}#atelier summary{cursor:pointer}
 #speedPod{position:absolute;right:12px;top:152px;pointer-events:none;color:#b5e5ff;font:800 10px system-ui;letter-spacing:1px;line-height:1.1;background:linear-gradient(125deg,#08132ae0,#182e50d9);border-right:3px solid #6cffe2;border-radius:12px 4px 4px 12px;padding:6px 10px;text-align:right}
 #speedPod:before{content:'';display:block;height:4px;margin:0 0 2px;background:repeating-linear-gradient(108deg,var(--rev) 0 6px,transparent 6px 8px);clip-path:inset(0 calc(100% - var(--velocity,0)*100%) 0 0)}
 #speedMPH{font:italic 900 26px system-ui;letter-spacing:-1px;color:white;font-variant-numeric:tabular-nums}
 #speedPod i,#chargeBar{display:block;height:5px;border-radius:2px}
 #speedPod i{width:82px;margin-top:4px;background:#3a4c67}
 #chargeBar{background:linear-gradient(90deg,#50ffcf,#ffdb61);transform-origin:left}
 @media(max-height:410px){#speedPod{padding:4px 7px;top:149px}#speedMPH{font-size:19px}}
 @media(max-height:330px){#speedPod{top:62px;right:104px}}
 #play.lens> :is(aside,footer,#feedback,#district,#gpTiming,#msg,#speedPod,#gpBreak){display:none!important}
 #lensTools:not([hidden]){position:absolute;bottom:0;width:100%;display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px;background:#07172dd9;padding:7px;box-sizing:border-box;font:bold 12px system-ui;color:white;z-index:45}
 #lensTools label{display:grid}#lensTools input{padding:0;width:clamp(68px,16vw,170px)}
 #lensTools button{font-size:12px}
 #lensTools #bendView{background:linear-gradient(#ffea8c,#ffac39);color:#211740;font-weight:900;border-color:#fff2aa}
 #lensTools #bendView[hidden]{display:none}
 @media(max-width:820px){#lensTools input{width:12vw}#lensTools button{padding:6px 9px}}
 </style>`);
function leavePhoto(){
 photo=null;$('play').classList.remove('lens');$('lensTools').hidden=true;$('gpBreak').hidden=!paused
}
function composePhoto(){
 if(!photo)return;
 photo.angle=+$('lensOrbit').value*Math.PI/180;photo.lift=+$('lensHeight').value;photo.distance=+$('lensRange').value;
 draw()
}
function captureFrame(){
 composePhoto();
 const c=document.createElement('canvas'),layer=$('gp-depth');
 c.width=fxCamera.flat?cv.width:layer.width;c.height=fxCamera.flat?cv.height:layer.height;
 const g=c.getContext('2d');g.fillStyle=colors[W.id];g.fillRect(0,0,c.width,c.height);
 if(!fxCamera.flat)g.drawImage(layer,0,0);g.drawImage(cv,0,0,c.width,c.height);
 return c
}
$('bendView').onclick=()=>{
 if(!photo||W.bowl)return;
 photo.tour=photo.tour===courseTurns.length-1?-1:photo.tour+1;
 const c=courseTurns[photo.tour];
 $('bendView').textContent=c?(c.num+1)+'/5 · '+c.name+' ›':'Turn tour';
 composePhoto()
};
$('snap').onclick=()=>{
 if(!paused||peer)return;
 photo={tour:-1};$('bendView').hidden=W.bowl;$('bendView').textContent='Turn tour';$('play').classList.add('lens');$('lensTools').hidden=false;
 composePhoto();for(let key of ['lensOrbit','lensHeight','lensRange'])$(key).disabled=!!fxCamera.flat
};
for(let key of ['lensOrbit','lensHeight','lensRange'])$(key).oninput=composePhoto;
$('closeLens').onclick=()=>{leavePhoto();draw()};
$('saveFrame').onclick=()=>captureFrame().toBlob(blob=>{
 if(!blob)return;const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Pawtopia-'+(W.bowl?'Beacon-Bowl':courses[W.id].replaceAll(' ','-'))+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
});
function pauseRace(v){
 if(photo){if(!v){leavePhoto();draw()}return}
 if(gridLoad||!active||peer||replay)return;
 clear();paused=v;$('gpBreak').hidden=!v;prev=performance.now();pitMixer.state(!v);
 if(v){token++;pitMixer.fadeIntro();music.pause();playing=-1;$('gpResume').focus()}else score()
}
$('gpPause').onclick=()=>pauseRace(true);$('gpResume').onclick=()=>pauseRace(false);
$('gpRestart').onclick=()=>{pauseRace(false);launch()};$('gpExit').onclick=()=>exit('Event closed');
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active&&!peer)pauseRace(true)});
window.addEventListener('keydown',e=>{if(active&&!peer&&!e.repeat&&(e.key==='Escape'||e.code==='KeyP')){e.preventDefault();pauseRace(!paused)}});
// Keep the network clock independent of the display refresh rate.
// After a stall skip missed deadlines instead of sending a backlog.
function netDue(now){
 const interval=guest?1000/30:50;
 if(lastNet&&now+.5<lastNet+interval)return false;
 lastNet=!lastNet||now-lastNet>=2*interval?now:lastNet+interval;
 return true
}
function broadcastFrame(now){
 let state=null,legacy=null;
 clients.forEach((slot,channel)=>{
   if(!grid[slot]||!channel.open)return;
   const buffered=channel.dataChannel?.bufferedAmount||0;
   if(channel.bufferSize>0||buffered>=64000||buffered>24000&&now-(channel.gpSent||0)<145)return;
   // A fresh wrapper per tick keeps cached packets separate from the mutable world.
   const frame=channel.metadata?.frames===1?(state??={...W}):(legacy??=wireState(W));
   if(send(channel,frame))channel.gpSent=now
 })
}
function frame(now){requestAnimationFrame(frame);let elapsed=Math.max(0,(now-prev)/1000),dt=Math.min(.12,elapsed);prev=now;if(gridLoad||!active||paused||guest&&reclaiming)return;if(++frameSamples&&now-fpsTime>=1000){measuredFPS=Math.round(frameSamples*1000/(now-fpsTime));frameSamples=0;fpsTime=now}
 if(replay){playFilm(now);return}
 const drive=input(now);if(!guest){inputs[0]=drive;clients.forEach(i=>{if(now-stamp[i]>600)inputs[i]=null});if(gridFrame){elapsed=dt=0;gridFrame=false}
 // Use host wall time for the stationary intro and lights, even on slow renderers.
 if(W.time<0){const waiting=Math.min(elapsed,-W.time);step(waiting,inputs);dt=Math.min(.12,elapsed-waiting)}
 acc+=dt;while(acc>=1/60){if(acc<2/60)prior={path,time:W.time,
   shots:W.shots.map(s=>({ref:s,x:s.x,z:s.z,h:s.h,y:s.y,cast:s.cast,owner:s.owner,i:s.i,field:s.field,child:s.child,age:s.age})),
   k:W.k.map(a=>({x:a.x,z:a.z,h:a.h,q:a.q,railT:a.railT,lane:a.lane,fall:a.fall,cutT:a.cutT,cutIndex:a.cutIndex,
     air:a.air,airY:a.airY,vy:a.vy,turn:a.turn,slide:a.slide,v:a.v,hop:a.hop,lean:a.lean,dive:a.dive,battleY:a.battleY}))};step(1/60,inputs);clients.forEach(i=>{const a=inputs[i];if(a){if(a.driftReleased)a.d=false;a.driftEdge=false}});watchLap();armPending={};queued=0;driftTap=false;acc-=1/60}if(W.time>=0&&recordFinish(now))return;if(W.done){finish();return}}
 if((guest||clients.size)&&netDue(now)){
   if(guest){
     if(up?.open&&!reclaiming&&send(up,drive)){armPending={};queued=0;driftTap=false}
   }else broadcastFrame(now)
 }




 // Background peers keep networking and simulation alive without competing for the GPU.
 if(document.hidden)return;
 const from=guest?old:prior?.path===path?prior:null;
 if(!from||guest&&now-lastSnap>=netBlendMs){draw();return}
 const next=W,u=lim(acc*60,0,1);
 W=guest?guestView(now):{...next,
   time:next.bowl?next.time:from.time+(next.time-from.time)*u,
   shots:tweenShots(from.shots,next.shots,u),
   k:next.k.map((a,i)=>tweenKart(from.k[i],a,u))};
 try{draw()}finally{W=next}
}
requestAnimationFrame(frame);

// Keep the selected portrait with the vehicle stats in event setup.
function castPreview(){
 const canvas=$('castFace'),d=val('driver');
 if(!canvas||d<0||active||!$('play').hidden||panel!=='setup'||document.hidden)return;
 const g=canvas.getContext('2d');g.clearRect(0,0,144,144);
 const t=performance.now()/1000,face=expression({d,slot:-1},{time:-6,fx:[]},calm());
 face.glance=calm()?0:.23*sin(t*cast[d].pace*2);
 face.blink=calm()?0:lim(1-Math.abs((t%3.2)-1.6)*10,0,1);
 face.mouth=calm()?.18:.15;face.joy=.45;
 if(!paintedDriver(g,d,72,72,69))drawFace(g,d,face,72,72,69)
}
$('driver').addEventListener('change',castPreview);
let nextFace=0,castFrame=0;
function drawCast(now){if(panel==='setup'&&!active){if(now>=nextFace){castPreview();nextFace=now+15}castFrame=requestAnimationFrame(drawCast)}}
$('info').insertAdjacentHTML('beforebegin','<div id="rideSummary"><canvas id="castFace" width="144" height="144" aria-hidden="true"></canvas></div>');
$('rideSummary').append($('info'));
document.head.insertAdjacentHTML('beforeend','<style>#rideSummary{display:flex;grid-column:1/-1;align-items:center;gap:10px}#rideSummary #info{flex:1;min-width:0}#castFace{width:54px;height:54px;flex:none}</style>');
// Patch layers: material, onset, decay length, initial and final frequency, level.
const pitSounds=(()=>{
const bell=(f,t=0,d=.45,v=.35)=>['bell',t,d,f,f*.998,v],bass=(f=135,d=.22,v=.7,t=0)=>['body',t,d,f,48,v],air=(f,g,d=.32,v=.42,t=0)=>['air',t,d,f,g,v],zap=(f,g,d=.28,t=0,v=.48)=>['reed',t,d,f,g,v],chord=(notes,step=.06,d=.36)=>notes.map((f,j)=>bell(f,j*step,d)),glass=()=>[bell(1175,0,.44),bell(1760,.045,.42,.23),bell(2349,.08,.35,.16)],crack=()=>air(3700,900,.085,.65);
const patches={
 use0:[air(430,2800,.55),zap(115,465,.43),bass()],use1:[...chord([392,587,784]),air(1800,3200)],
 use2:[zap(960,160,.23),zap(720,135,.18,.078,.22),crack()],use3:[bell(880,0,.09),bell(1175,.092,.13),zap(185,810,.38,.13),air(820,2750)],
 use4:[zap(330,74,.18),zap(270,86,.16,.115),air(640,180,.28)],use5:[0,.067,.134].flatMap((t,j)=>[zap(760+j*90,180,.14,t),air(2400,750,.08,.38,t)]),
 use6:[bass(190,.49),...chord([294,440,587,880],.041,.55),air(290,1800,.48)],use7:[zap(180,480,.32),...chord([494,740,988],.096)],
 use8:[crack(),bass(180,.37),air(250,1700,.74,.82),zap(78,245,.56)],use9:[air(2900,5200,.47),...glass(),bell(784,.14,.53)],
 hit2:[crack(),bass(),zap(430,81,.19)],hit3:[bass(178,.4),air(1700,180,.45,.73),bell(370,.04,.23)],hit4:[air(1800,430,.41),zap(520,135,.37),bass(96)],
 hit5:[crack(),bass(),bass(165,.17,.41,.068),bell(640,.06,.22)],hit6:[bass(210,.51),air(1900,230,.43),...chord([587,440,294],.043,.47)],hit9:[crack(),bass(154),...glass(),...Array.from({length:5},(_,j)=>air(4800,2300,.055,.35,.07+j*.037))],
 block:[crack(),bell(554),bell(831,.01),bell(1109,.06),zap(315,870,.18)],pickup:chord([659,988,1319],.042,.25),
 drift:[air(2600,620,.17),zap(147,587,.26),bell(880,.12,.21)],pad:[bass(),air(340,3000,.48),...chord([220,440,659],.055)],
 hop:[zap(185,430,.23),air(420,1500)],wing:[air(420,3200,.64),...chord([330,494,659,988],.075,.46)],
 land:[bass(120,.25),air(930,170,.24),bass(94,.13,.32,.087)],loop:chord([392,494,587,784]),fall:[air(2100,210,.7),zap(415,82,.56)],rescue:chord([247,370,494]),
 bump:[bass(148,.16),air(1600,380,.12)],tick:[bell(392,0,.14)],go:[...chord([523,784],.028),air(540,1850)],
 lap:chord([494,659,988]),finish:chord([392,494,587,784,659,784],.104,.51),ready:[bell(740,0,.17),bell(1109,.045,.18)]
};
patches.targetLock=[bell(1046,0,.105,.32),bell(1568,.065,.13,.27),zap(660,1320,.067)];
patches.upshift=[bass(181,.105,.54),air(1230,360,.115,.28),bell(423,.032,.067,.08)];
patches.spool=[zap(344,1570,.39,0,.23),air(744,3300,.44,.33)];
patches.release=[air(3780,590,.32,.51),zap(1340,297,.2,.025,.17)];
patches.damper=[bass(92,.18,.73),air(682,208,.127,.33),bass(152,.09,.22,.11)];
patches.misfire=[bass(142,.13,.65),air(1410,105,.11,.39),bass(103,.085,.42,.144)];
[296,783,116,1407,2088,391,988,196,494,147].forEach((f,j)=>{
 patches['use'+(19+j)]=[zap(f,f*(j%2?.42:2.1),.18+j*.023),air(f+460,940+j*160,.28,.24),bell(f*1.5,.06,.22)];
 patches['hit'+(19+j)]=[bass(116+9*j,.29),air(1600+j*255,180,.27),zap(f*1.4,f*.35,.21,.03)]
});
// Each powertrain has its own firing harmonics, shift spacing and tuned transients.
const motors=[
 [220,4.8,1.12,[.64,.83,.33,.21,.12,.06,.04]],
 [147,4.1,.82,[.94,.52,.18,.39,.08,.19,.04]],
 [330,5.2,1.34,[.4,.81,.21,.16,.38,.04,.16]],
 [247,4.4,.95,[.62,.77,.19,.08,.18,.21,.06]],
 [110,3.6,.67,[.98,.4,.54,.14,.31,.19,.10]],
 [440,6.2,1.48,[.27,.68,.58,.42,.16,.14,.06]],
 [294,5.8,1.23,[.48,.7,.26,.45,.3,.2,.15]],
 [165,4.7,.86,[.92,.32,.57,.17,.08,.22,.08]]
];
motors.forEach(([f,gears,tone],i)=>{
 const tail=[bell(f*3,.12,.24),bell(f*4,.085,.58),zap(1850,360,.092,.06),bell(f*2,.08,.28),bell(1770,.08,.52),bell(1320,.065,.34),crack(),zap(420,84,.42,.1)][i];
 patches['surge'+i]=[air(220*tone,2600*tone,.53,.53),zap(f*.47,2.24*f,.36),tail];
 patches['touch'+i]=[bass(f*.67,.18+.08/tone),air(1150*tone,170,.21),bass(80,.12,.29,.06/tone),tail];
 patches['slide'+i]=[air(1480*tone,475*tone,.26),zap(f*.82,f*1.67,.22),bell(f*2,.08,.19,.21)];
 patches['stop'+i]=[air(470*tone,1730*tone,.19),zap(f*2.3,f,.14,0,.13)]
});
// Each guardian has a different transient and decay. Keep the punch audible on phone speakers.
const impacts=[
 [bell(356,0,.68,.55),bell(717,.024,.55,.34),bell(1181,.085,.39,.27),bass(270,.24,.63,.096)],
 [...chord([1318,988,784,659],.046,.46),air(480,3200,.4,.53,.04),zap(1150,370,.23,.025,.31)],
 [air(2100,160,.61,.7),...[.045,.11,.16,.24,.29].map((t,j)=>zap(170+j*42,620+j*95,.102,t,.38)),bass(82,.7,.8,.06)],
 [...chord([1568,2093,2637,3111,3920],.034,.63),zap(770,240,.34,.01),air(5200,900,.22,.51)],
 [bass(105,.67,1,.065),air(960,95,.78,.89),air(3100,250,.26,.46,.1),bass(166,.29,.64,.183)],
 [bell(220,.02,.85,.69),bell(332,.035,.91,.45),bell(665,.075,.51,.37),zap(530,88,.31,.04)],
 [air(6200,2000,.19,.66),...[.01,.043,.065,.1,.148,.22,.31].map((t,j)=>bell([2349,3701,1710,4120,2830,1976,3200][j],t,.29,.33-j*.027))],
 [zap(360,68,.135,0,.6),zap(530,110,.165,.084,.48),zap(705,135,.15,.164,.41),air(1600,280,.38,.55)],
 [air(320,2400,.47,.78),air(2450,93,.56,.75,.16),zap(460,60,.62,.03,.41)],
 [zap(1780,76,.19,0,.67),zap(1030,97,.17,.1,.47),zap(693,78,.18,.2,.35),bell(1568,.05,.43,.28)],
 [air(5100,510,.13,.9),air(2700,145,.32,.68,.065),bass(112,.72,1,.044),air(460,68,1.21,.87,.11),
  bass(93,.63,.67,.277),air(335,91,.86,.72,.32),bass(76,.54,.44,.51)],
 [zap(1850,74,.47,0,.48),bass(99,.83,.92,.09),...chord([587,880,1175,1760],.062,.61)]
];
impacts.forEach((layers,i)=>{
 patches['guardian'+i]=[crack(),bass(248,.172,.94),bass(148,.44,.88,.021),air(1280,144,.29,.43,.01),...layers];
});
patches.deflect=[air(3200,660,.17,.57),bass(193,.23,.52),...chord([784,1175,1568,2349],.032,.5),zap(290,940,.23,.025,.24)];
function pcm(key,rate=24000){
 const patch=patches[key];if(!Array.isArray(patch))return null;
 let out=new Float32Array(Math.ceil(rate*(Math.max(...patch.map(v=>v[1]+v[2]))+.09))),seed=971;
 for(let [type,start,d,f,g,v] of patch){let p=0,lp=0,lo=0,n=Math.floor(d*rate),idx=Math.floor(rate*start),step=(g/f)**(1/n),freq=f;
 for(let j=0;j<n;j++,freq*=step){let t=j/n,env=Math.min(1,j/(rate*(type==='air'?.014:.004)))*(1-t)**2,s;
 p+=2*Math.PI*freq/rate;
 if(type==='air'){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let noise=seed/2147483648-1,k=Math.min(.82,5*freq/rate);lp+=(noise-lp)*k;lo+=(lp-lo)*k*.24;s=(lp-lo)*1.6/Math.sqrt(k)}
 else if(type==='bell')s=Math.sin(p)+.31*Math.sin(2.006*p)+.16*(1-t)*Math.sin(3.98*p);
 else if(type==='body')s=Math.sin(p)+.31*Math.sin(2*p)+.18*Math.sin(3*p);
 else s=Math.sin(p+1.35*(1-t)*Math.sin(2*p));
 out[idx+j]+=v*env*s}}
 // Short early reflection and peak headroom.
 if(key.startsWith('guardian')||key==='deflect'){
   // Saturate only the impact layer, leaving the music untouched.
   for(let j=0;j<out.length;j++)out[j]=Math.tanh(out[j]*1.35)
 }
 let peak=.01,delay=Math.floor(.052*rate);for(let j=out.length-1;j>=delay;j--)out[j]+=.10*out[j-delay];for(let v of out)peak=Math.max(peak,Math.abs(v));for(let j=0;j<out.length;j++)out[j]*=.76/peak;
 return out
}
return {pcm,keys:Object.keys(patches),motors}
})();
const pitMixer=(()=>{
 let echo,crowd,rival,rivalGain,panNode;let field,tones,locked=false;let ac,master,bus,engine,motor,wind,tyres,enabled=false,track=null,last=0,count=null,lap=0,flags={},version=0,preview=false;
 let motorWaves=[],motorIndex=-1;
 const buffers=new Map(),effectSources=new Set(),volume=$('mixVolume');
 try{let v=localStorage.getItem('gp.volume');if(v!==null)volume.value=v}catch{}
 function smooth(param,v,t=.045){param.setTargetAtTime(v,ac.currentTime,t)}
 function levels(){if(ac)smooth(master.gain,!document.hidden&&(enabled||preview||(!active&&wantEffects))?Number(volume.value)/100:0,.012)}
 volume.oninput=()=>{levels();try{localStorage.setItem('gp.volume',volume.value)}catch{}};
 function stop(){for(let s of effectSources){s.stop();effectSources.delete(s)}preview=false;if(ac){locked=false;for(let n of [field,motor,wind.g,tyres.g,crowd.g,rivalGain])smooth(n.gain,0,.01)}levels()}
 function init(){
  try{buildMixer()}catch(err){
   // Discard partially initialized nodes so Start and visibility handlers can run silently.
   const failed=ac;ac=null;enabled=false;
   try{failed?.close()?.catch(()=>{})}catch{}
   throw err
  }
 }
 function buildMixer(){
  const AudioCtor=window.AudioContext||window.webkitAudioContext;try{ac=new AudioCtor({latencyHint:'interactive'})}catch{ac=new AudioCtor()};master=ac.createGain();master.gain.value=0;const limiter=ac.createDynamicsCompressor();
  limiter.threshold.value=-2;limiter.knee.value=2;limiter.ratio.value=12;limiter.attack.value=.002;limiter.release.value=.09;
  master.connect(limiter).connect(ac.destination);
  bus=ac.createDynamicsCompressor();bus.threshold.value=-17;bus.knee.value=10;bus.ratio.value=5;bus.attack.value=.004;bus.release.value=.14;bus.connect(master);
  const walls=ac.createDelay(.4);echo=ac.createGain();echo.gain.value=0;walls.delayTime.value=.126;
  bus.connect(walls);walls.connect(echo);echo.connect(master);
  function gain(){let g=ac.createGain();g.gain.value=0;g.connect(bus);return g}
  field=gain();tones=[1,1.028,2.99].map((ratio,j)=>{let o=ac.createOscillator(),g=ac.createGain();g.gain.value=[.56,.32,.12][j];o.connect(g);g.connect(field);o.start();return {o,ratio}});motor=gain();engine=ac.createOscillator();motorWaves=pitSounds.motors.map(p=>ac.createPeriodicWave(new Float32Array(8),Float32Array.from([0,...p[3]])));motorIndex=-1;engine.setPeriodicWave(motorWaves[0]);engine.frequency.value=39;engine.connect(motor);engine.start();
  let noise=ac.createBuffer(1,48000,24000),d=noise.getChannelData(0),seed=832;for(let j=0;j<d.length;j++){seed=Math.imul(seed,1664525)+1013904223|0;d[j]=seed/2147483648}
  function hiss(Q){let s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=gain();s.buffer=noise;s.loop=true;f.type='bandpass';f.Q.value=Q;s.connect(f);f.connect(g);s.start();return {f,g}}
  wind=hiss(.68);tyres=hiss(3.6);crowd=hiss(1.4);
  rival=ac.createOscillator();rival.type='triangle';rivalGain=gain();panNode=ac.createStereoPanner?.();
  if(panNode){rival.connect(panNode);panNode.connect(rivalGain)}else rival.connect(rivalGain);rival.start();
 }
 function prepareCue(key){
  if(!ac||buffers.has(key))return;
  try{const match=/^beast-(call|air|foot)(\d+)$/.exec(key);const data=match&&typeof GuardianWorkshop!=="undefined"?GuardianWorkshop.guardianPCM(+match[2],match[1]):pitSounds.pcm(key);if(!data)return;
  const b=ac.createBuffer(1,data.length,24000);b.copyToChannel(data,0);buffers.set(key,b)}catch(err){console.warn('Skipped sound effect',key,err)}
 }
 // Build the opening cues first. Spread the rest across small menu tasks.
 let warming=false;
 function finishEffects(){
   if(!ac)return;
   // Other courses can finish warming in the background.
   const impact='guardian'+(active?W.id:selectedSong());
   for(const key of pitSounds.keys)if(!key.startsWith('guardian')||key===impact)prepareCue(key)
 }
 function warmEffects(){
   if(!ac||warming||buffers.size===pitSounds.keys.length)return;
   warming=true;
   for(const key of ['tick','go','ready','deflect','guardian'+val('track')])prepareCue(key);
   const queue=pitSounds.keys.filter(key=>!buffers.has(key));
   function batch(){
     const start=performance.now();
     while(queue.length&&performance.now()-start<5)prepareCue(queue.shift());
     if(queue.length)setTimeout(batch,12);else warming=false
   }
   setTimeout(batch,0)
 }
 function cue(key,level=.40,pan=0,priority=false){
  if(!ac||ac.state!=='running'||document.hidden||(!enabled&&!preview))return;
  if(effectSources.size>=(priority?8:4)){if(!priority)return;let s=effectSources.values().next().value;s.stop();effectSources.delete(s)}
  prepareCue(key);if(!buffers.has(key))return;
  let s=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner?.();s.buffer=buffers.get(key);
  if(active&&key.startsWith('guardian'))s.playbackRate.value=[1,1.058,.925][W.volley?.count-1]||1;
  g.gain.value=level;s.connect(g);if(p){p.pan.value=pan;g.connect(p);p.connect(bus)}else g.connect(bus);
  effectSources.add(s);s.onended=()=>{effectSources.delete(s);s.disconnect();g.disconnect();p?.disconnect();if(!effectSources.size){preview=false;levels();sleep()}};s.start();
 }
 function sleep(){if(ac&&!introSource&&!(musicLobby&&wantEffects&&!active&&!document.hidden)&&(!enabled||!active||document.hidden)&&!effectSources.size&&!preview&&ac.state==='running')ac.suspend().catch(()=>{})}
 function labels(){for(let el of [$('sound'),$('garageSound')]){el.textContent=enabled?'Sound on':'Sound off';el.setAttribute('aria-pressed',String(enabled))}}
 async function unlock(sample){let token=++version;try{
  if(!ac)init();if(!sample&&enabled){enabled=false;stop();labels();sleep();return}
  await ac.resume();if(token!==version||document.hidden)return;
  if(sample){stop();preview=true;levels();cue(sample,.44,0,true)}else{enabled=true;labels();levels();cue('ready')}
 }catch{enabled=false;labels();$('garageSound').textContent='Audio unavailable'}}
 $('sound').onclick=$('garageSound').onclick=()=>{wantEffects=!enabled;unlock(null)};
 const titles={deflect:'Guardian · shield deflect',pad:'Loop boost',loop:'Loop cleared',wing:'Wings open',land:'Touchdown',block:'Shield block',ready:'Drift ready',tick:'Countdown',go:'Start',bump:'Cone contact'};
 for(let key of pitSounds.keys){let title=key.startsWith('guardian')?sentinels[Number(key.slice(8))][0]+' · impact':key.startsWith('use')?(items[+key.slice(3)]||arsenal[+key.slice(3)])+' · activate':key.startsWith('hit')?(items[+key.slice(3)]||arsenal[+key.slice(3)])+' · hit':titles[key]||key[0].toUpperCase()+key.slice(1);$('sample').add(new Option(title,key))}
 $('listen').onclick=()=>unlock($('sample').value);
 function primeAudio(effects=true){
   try{
     if(!ac)init();
     if(gpAppleTouch&&ac.state!=='running'){
       const wake=ac.createBufferSource();wake.buffer=ac.createBuffer(1,1,ac.sampleRate);wake.connect(ac.destination);wake.start()
     }
     const resumed=ac.resume().catch(()=>{});if(effects)warmEffects();
     if(wantMusic&&!introBuffer)setTimeout(buildIntro,0);
     return resumed
   }catch{enabled=false;labels()}
 }
 function raceSound(on){
   version++;
   if(on){
     enabled=true;primeAudio();
   }else{enabled=false;stop();sleep()}
   levels();labels()
 }
 function state(v){if(!ac)return;version++;stop();if(v&&enabled&&!document.hidden)ac.resume().catch(()=>{});else if(!v)sleep()}
 document.addEventListener('visibilitychange',()=>state(active&&!paused));window.addEventListener('pagehide',()=>state(false));
 let titanAudio={};
 function titanTick(k){
   if(W.bowl||W.trial||!loopStage?.run||W.time<0||W.done)return;
   if(titanAudio.path!==path||W.time<titanAudio.time)titanAudio={path,time:W.time,at:-4};
   const f=titanAudio;f.time=W.time;
   const a=pursuitFrame();
   if(!a){f.step=null;return}
   const range=dist(k,a),pan=lim(sin(angle(k,a)-k.h)*1.12,-1,1),volume=lim((1330-range)/810,0,1);
   const step=Math.floor(a.phase/Math.PI),s=W.volley;
   if(s&&s.time!==f.call&&W.time-s.time<.24){
     f.call=s.time;cue('beast-call'+W.id,.32*volume,pan)
   }
   if(f.step!=null&&step!==f.step&&W.time-f.at>.31&&volume>0&&a.weight>.5){
     const air=a.fly||a.lift>25;
     cue((air?'beast-air':'beast-foot')+W.id,volume*(air?.17:.27),pan);
     f.at=W.time
   }
   f.step=step
 }
 function tick(){if(paused||!active||!W||!enabled||!ac||ac.state!=='running'||document.hidden)return;
 let k=W.k[me];if(track!==path){track=path;last=0;lap=0;count=null;flags={};if(!W.bowl)for(const sound of ["foot","air","call"])prepareCue("beast-"+sound+W.id)}
 if(k&&typeof GuardianWorkshop!=="undefined")titanTick(k);
 let n=startSignal(W.time);if(n!==null&&count!==n&&W.time<.4)cue(n?'tick':'go');count=n;
 let l=Math.max(0,Math.floor(k.q/N));if(!W.bowl&&l>lap&&l<3)cue('lap');lap=l;
 let on=!!k.assist&&!k.air&&!k.fall&&k.end==null,base=98+.44*k.v+22*(1-cos(poseRoad(k).pitch)*cos(bankOf(k)));
 if(on!==locked){for(let {o,ratio} of tones){let f=o.frequency;f.cancelScheduledValues(ac.currentTime);f.setValueAtTime((on?360:base)*ratio,ac.currentTime);smooth(f,(on?base:58)*ratio,.07)}smooth(field.gain,on?.19:0,on?.022:.045);locked=on}
 else if(on)for(let {o,ratio} of tones)smooth(o.frequency,base*ratio,.085);
 let rail=stunt(segment(k).a);if(k.fall&&!flags.fall)cue('fall');if(!k.fall&&flags.fall)cue('rescue');else if(flags.rail&&!rail&&!k.fall)cue('loop');
 const braking=(k.dive||0)>.44&&k.v>6,stage=k.charge>.9?3:k.charge>.55?2:k.charge?1:0;
 if(braking&&!flags.braking&&W.time-(flags.lastStop??-1)>.28){cue('stop'+k.c,.19);flags.lastStop=W.time}
 if(stage&&stage!==flags.stage)cue('slide'+k.c,.17+stage*.04);
 if(k.boost&&!flags.boost)cue('surge'+k.c,.36,0,true);
 if(W.bowl&&k.lock>=0&&k.lock!==flags.lock&&W.time-(flags.lastPing??-1)>.32){cue('targetLock',.32);flags.lastPing=W.time}
 const driveAudio=flags.audio||{gear:0,shift:-1,spool:-1,skip:-1};
 flags={audio:driveAudio,lock:k.lock,lastPing:flags.lastPing,lastStop:flags.lastStop,fall:k.fall,rail,charged:k.charge>.55,stage,braking,boost:!!k.boost};
 let events=Array.isArray(W.fx)?W.fx.slice(-32):[],selected=[];
 for(let e of events){if(!Array.isArray(e))continue;let [id,start,kind,i,slot,owner]=e,a=W.k[slot];if(id<=last||!a||W.time-start>.24||start>W.time)continue;
 let local=slot===me,confirm=owner===me,range=dist(a,k);if(!local&&!confirm&&range>45)continue;
 const deflected=kind==='block'&&W.volley?.result==='Blocked'&&slot===W.volley.slot&&Math.abs(start-W.volley.impact)<.01;
 let key=kind==='land'?'touch'+a.c:kind==='drift'?'slide'+a.c:kind==='guardian'?'guardian'+i:deflected?'deflect':kind==='warning'?'ready':kind==='use'||kind==='hit'?kind+i:kind==='launch'?(a.air===2?'wing':'hop'):kind;
 if(!pitSounds.keys.includes(key))continue;
 let dx=(a.x-k.x)*cos(k.h)-(a.z-k.z)*sin(k.h);
 selected.push({key,level:local?(kind==='guardian'?.68:deflected?.53:.42):confirm?.31:.16/(1+range*.08),pan:local?0:lim(dx/14,-.68,.68),priority:local||confirm})}
 last=Math.max(last,W.fxId||0);let used=new Set();for(let a of selected.sort((a,b)=>b.level-a.level)){if(used.size>=3)break;if(!used.has(a.key)){cue(a.key,a.level,a.pan,a.priority);used.add(a.key)}}
 if(motorIndex!==k.c){engine.setPeriodicWave(motorWaves[k.c]);motorIndex=k.c}
 const [,gears,tone]=pitSounds.motors[k.c],load=lim(-(k.dive||0)*2,0,1);
 let speed=lim(Math.abs(k.v)/(W.bowl?37+k.c*.65:cruise(k.c)),0,1),rpm=[43,33,38,35,26,68,52,59][k.c]+speed*[67,54,60,57,44,116,98,88][k.c]+(13+9*load)*((speed*gears)%1)+load*6+sin(W.time*(7+k.c))*.8,duck=effectSources.size?.56:1;
 if(W.bowl&&W.site&&W.time>=0){
   const id=W.site,j=k.x>0?1:0,beat=venueBeat(id,j,W.time),range=Math.hypot(Math.abs(k.x)-(id===2?90:82),k.z);
   let sound='';
   if((id===2||id===4)&&range<37)sound=beat.warn?'ready':beat.live?(id===2?'release':'damper'):'';
   if(id===1||id===3)for(const g of venueLocks(id,W.time))if(Math.hypot(k.x,k.z-g.z)<30&&g.warn)sound='ready';
   if(id===5&&k.air&&k.battlePad>0)sound='wing';
   if(id===3&&!sound&&arenaDeck.zones.some(p=>dist(k,p)<p.r))sound='deflect';
   if(sound&&sound!==driveAudio.venue&&W.time>(driveAudio.venueAt??-1)){cue(sound,.19);driveAudio.venueAt=W.time+.7}
   driveAudio.venue=sound
 }
 const nextGear=Math.min(gears-1,Math.floor(speed*gears)),spooling=load>.56&&speed>.42||!!k.boost;
 if(W.time>0&&!k.down){
   if(nextGear>driveAudio.gear&&W.time-driveAudio.shift>.32){cue('upshift',.14);driveAudio.shift=W.time}
   if(spooling&&!driveAudio.live&&W.time-driveAudio.spool>.94){cue('spool',.105);driveAudio.spool=W.time}
   if(!spooling&&driveAudio.live&&W.time-driveAudio.spool<2.4)cue('release',.14);
   if(driveAudio.air&&!k.air)cue('damper',k.c===4?.23:.13);
   if(W.bowl&&k.hp<=20&&W.time-driveAudio.skip>1.38){cue('misfire',.17);driveAudio.skip=W.time}
   if(W.time-driveAudio.shift<.113)rpm*=.91;
   if(W.time-driveAudio.skip<.22)rpm*=.9+.1*sin(W.time*73)
 }
 Object.assign(driveAudio,{gear:nextGear,live:spooling,air:k.air})
 let nearest=null,range=38;for(let a of W.k){const d=dist(k,a);if(a!==k&&a.end==null&&d<range){nearest=a;range=d}}
  if(nearest){smooth(rival.frequency,33+nearest.c*3+nearest.v*.48);if(panNode)smooth(panNode.pan,lim(((nearest.x-k.x)*cos(k.h)-(nearest.z-k.z)*sin(k.h))/9,-1,1))}
  smooth(rivalGain.gain,(1-range/38)*.049*duck);
  smooth(crowd.f.frequency,(W.bowl&&W.site?[690,990,425,1120,710,1500][W.site]:690)+110*sin(W.time*3));smooth(crowd.g.gain,W.bowl?(.024+.014*Math.sin(W.time*.7)**2+(W.fx||[]).some(e=>W.time-e[1]<.7&&['hit','launch','land'].includes(e[2]))*.055)*duck:(segment(k).a.gridZone?.12:terraceVolume(k))*duck,.18);
  smooth(echo.gain,!W.bowl&&k.cutT==null&&segment(k).a.type==='tunnel'?.32:0,.09);smooth(engine.frequency,rpm*[1.04,.88,.92,.97,.74,1.48,1.23,1.14][k.c]+(k.boost?11:0),.055);smooth(motor.gain,(k.down?0:k.air||k.fall?.018:.041+load*.021+speed*.032)*duck);
 const district=W.bowl?W.site:0,near=district?Math.max(0,1-Math.hypot(k.x,k.z)/155):0;
 const ambience=district?.012+.016*near+.008*sin(W.time*(district===4?1.5:2.4)):0;
 smooth(wind.f.frequency,(district?[370,1400,185,860,510,2200][district]+near*180:370)+speed*920);smooth(wind.g.gain,(ambience+speed*.061+(k.air===2?.10:0))*duck);
 const floor=W.bowl?arenaDeck.surface(k.x,k.z,(k.battleY||0)+.5):null,metal=!!floor&&(floor.dance||floor.ramp||floor.level>0);smooth(tyres.f.frequency,tone*(W.bowl?(metal?1250:480):k.rough?360:740)+speed*650+Math.abs(k.turn)*280);smooth(tyres.g.gain,(!k.air&&!k.fall?(braking?.04+speed*.045:k.charge?Math.min(.26,Math.abs(k.slide)*.75):W.bowl?Math.min(.032,Math.abs(k.v)*.0008)*(metal?1:.65):0):0)*duck);
 }
 setInterval(tick,33);
 // A short local fanfare covers a slow stream. Its gain is independent
 // of the effects bus, so muting engines never mutes the music or vice versa.
 let introSource=null,introGain=null,introBuffer=null;
 let introStart=0;
 function fadeIntro(){
   if(!introSource)return;
   const s=introSource;introSource=null;
   smooth(introGain.gain,0,.018);s.stop(ac.currentTime+.10)
 }
 function introLevel(v){if(introSource)smooth(introGain.gain,v,.02)}
 function buildIntro(){
   if(!ac||introBuffer)return;
     const rate=16000,beat=rate/4;
     introBuffer=ac.createBuffer(1,beat*32,rate);
     const data=introBuffer.getChannelData(0);
     const notes=[0,4,7,12,11,7,4,7,9,12,16,14,12,9,7,4,5,9,12,17,16,12,9,5,7,11,14,19,17,14,11,7];
     for(let n=0;n<32;n++){
       const high=TAU*261.626*2**(notes[n]/12),low=TAU*65.406*2**([0,-3,5,-5][n>>3]/12);
       for(let j=0;j<beat;j++){
         const t=j/rate,env=Math.min(1,t*180)*(1-j/beat)**2;
         data[n*beat+j]=env*(.23*sin(high*t)+.055*sin(high*t*2)+.26*sin(low*t)+(n%2?0:.23*sin(TAU*(123*t-158*t*t))))
       }
     }
 }
 function gridIntro(){
   if(!ac||ac.state==='closed'||introSource||document.hidden||paused||(!musicOn&&(!musicLobby||!wantMusic||active))||(music.readyState>=3&&playing>=0&&!music.paused))return;
   // Queue at audio time zero even while the device is waking up.
   if(ac.state!=='running')ac.resume().catch(()=>{});
   buildIntro();
   const s=introSource=ac.createBufferSource(),gain=introGain=ac.createGain();
   gain.gain.value=music.volume;s.buffer=introBuffer;s.loop=true;s.connect(gain);gain.connect(ac.destination);
   s.onended=()=>{if(introSource===s)introSource=null;s.disconnect();gain.disconnect();sleep()};introStart=ac.currentTime;s.start()
 }
 function startGrid(){
   if(!enabled||!ac)return;
   const v=version;
   const start=()=>{if(v===version&&active&&!paused&&!document.hidden){levels();tick()}};
   if(ac.state==='running')start();else ac.resume().then(start).catch(()=>{})
 }

 function menu(key,rev){
  if(!ac||!wantEffects||active||document.hidden)return;
  if(ac.state==='suspended'){ac.resume().then(()=>{if(ac.state==='running')menu(key,rev)}).catch(()=>{});return}
  if(ac.state!=='running')return;
  levels();if(enabled)cue(key,key==='tick'?.10:.23);
  if(rev<0&&enabled)return;
  const at=ac.currentTime,dur=rev<0?.069:.38,base=rev<0?420+((key.charCodeAt(0)*13)%370):[78,60,66,61,46,111,91,85][rev];
  for(let n of (rev<0?[1]:[1,2,3])){
   const o=ac.createOscillator(),g=ac.createGain();o.type=rev<0?'sine':n===1?'triangle':'sawtooth';
   o.frequency.setValueAtTime(base*n,at);o.frequency.exponentialRampToValueAtTime(base*n*(rev<0?1.43:2.6),at+dur*.44);o.frequency.exponentialRampToValueAtTime(base*n*.91,at+dur);
   g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime((rev<0?.034:.071)/n,at+.013);g.gain.exponentialRampToValueAtTime(.0001,at+dur);
   o.connect(g);g.connect(enabled?bus:master);o.start(at);o.stop(at+dur+.01)
  }
 } return {menu,introBeat:()=>introSource?(ac.currentTime-introStart)*2:null,state,primeAudio,raceSound,startGrid,finishEffects,gridIntro,fadeIntro,introLevel,finish:()=>{if(enabled)unlock('finish')},status:()=>({enabled,magneticGain:field?.gain.value||0,effects:effectSources.size,context:ac?.state,loaded:buffers.size,intro:!!introSource})}
})();
const cupColors=['#ffdb75','#6cfac5','#daacff'];
const cups=['Pawprint Cup','Wildlight Cup','Starlight Cup'],meters=courses.map((_,i)=>{let ps=routePoints(i,false);return ps.reduce((v,p,j)=>v+Math.hypot(dist(p,ps[(j+1)%ps.length]),(ps[(j+1)%ps.length].y||0)-(p.lip?0:p.y||0)),0)});
function preview(){garage();$('difficulty').hidden=val('eventMode')===3&&$('difficulty').parentElement===$('fields');let mode=val('eventMode'),id=mode===2?8:val('track'),cup=id>>2;
 $('track').parentElement.hidden=mode===1||mode===2;
 if(mode===1)id=cup*4;
 gallery(mode===2?12:id);document.querySelector('header').style.backgroundPosition='center,'+(id%3*50)+'% '+(Math.floor(id/3)*100/3)+'%';$('route').textContent=mode===4?'Practice · three giant shots per lap · pickups enabled · no records':mode===3?'One timed lap · personal ghost · no traffic':mode===2?grounds[venueChoice]+' · '+eventsGP[ruleChoice]+' · 5 minutes · Hold F for Pulse, Space for weapons. 1–3 select, Q cycles, T targets. C selects a combo, fire both to use it. R fires your special.':mode===1?'':cups[cup]+' · 3 laps · 340 mph boost';
 const route=$('route');route.classList.toggle('cupPlan',mode===1);
 if(mode!==1&&mode!==2)route.textContent+=' · Tap gas in the last 0.48s for a perfect start. Tap drift in the air up to three times.';
 if(mode===1){
   route.style.setProperty('--cup',cupColors[cup]);
   const title=document.createElement('strong');
   title.textContent=cups[cup]+'  ·  4 races  ·  3 laps each';route.append(title);
   for(let i=0;i<4;i++){
     const n=id+i,card=document.createElement('span');
     card.style.setProperty('--view',(n%3*50)+'% '+(Math.floor(n/3)*100/3)+'%');
     card.innerHTML='<b>0'+(i+1)+'</b><em>'+courses[n]+'</em><small>'+(meters[n]/1609.344).toFixed(2)+' mi / lap</small>';
     route.append(card)
   }
 }
}
$('track').onchange=$('eventMode').onchange=preview;

function gallery(id){circuitCard(id);artwork(id);$('tour').textContent=districts[id].join(' → ');$('art').src=artPath(id);$('art').alt=(courses[id]||'Skydeck Clash')+' decoration collection, six exhibits per district in route order'}

try{$('subtle').checked=localStorage.getItem('gp.subtle')==='1'}catch{}$('subtle').onchange=()=>{try{localStorage.setItem('gp.subtle',$('subtle').checked?'1':'0')}catch{}};
const tracks=["The Show Must Be Go","In Your Arms","Beachfront Celebration","The Complex","Mechanolith","Desert City","Hyperfun","Monkeys Spinning Monkeys","The Pyre","EDM Detection Mode","Call to Adventure","Galactic Rap","Five Armies"],music=$('gpScorePlayer')||new Audio();
music.preload=gpSmall?'none':'auto';music.loop=true;
let musicOn=false,playing=-1,token=0,wantMusic=true,wantEffects=true;
let prepared=-1,opening=null,arming=null,nextMusic=null;
const stadiumMeter=GPStadium.createAudioMeter();
function unlockStadiumMusic(){if(settings?.bowl||active&&W.bowl||val('eventMode')===2||stadiumMeter.status().connected)stadiumMeter.unlock(music,window.AudioContext||window.webkitAudioContext);}
function selectedSong(){
 const format=val('eventMode'),i=val('track');
 if((nextHeat||arming)&&settings?.cup)return settings.id+round;return format===2?venueSong(venueChoice):format===1?i-i%4:i
}
// Cover slow starts and sustained buffering without reacting to brief seeks.
let bufferingAt=null;
music.addEventListener('playing',()=>{
 if(music.paused||music.readyState<3||playing<0)return;
 bufferingAt=null;pitMixer.fadeIntro()
});
function coverBuffering(){
 if(!active||paused||document.hidden||!musicOn||playing===-1)return;
 if(playing>=0&&!music.paused&&music.readyState>=3){
   bufferingAt=null;pitMixer.fadeIntro();return
 }
 bufferingAt??=performance.now();
 if(playing>=0&&performance.now()-bufferingAt<350)return;
 pitMixer.gridIntro()
}
function scoreUnavailable(v){
 if(token!==v||!musicOn)return;
 playing=-3;coverBuffering()
}
music.addEventListener('error',()=>{
 if(music.error&&playing>=0&&musicOn)scoreUnavailable(token)
});
function prepareSong(i){
 const url=i===12&&arenaURL?arenaURL:'assets/gp-music/'+i+'.mp3';
 if(i===prepared&&!music.error&&music.getAttribute('src')===url)return;
 bufferingAt=null;prepared=i;playing=-1;token++;opening=null;
 if(music.getAttribute('src')!==url||music.error){
   music.pause();music.src=url;music.load()
 }
}
function prepareSelection(){
 if(active||arming||guest&&connected)return;
 if((wantMusic||musicOn)&&!(gpSmall&&panel==='title')){
   if(selectedSong()===12&&!musicOn)cacheArenaMusic().catch(()=>{});
   else prepareSong(selectedSong());
 }
 if(peer&&!guest){all({soundtrack:selectedSong()});gpBroadcast();if(!quickRoom)gpHostInvite()}
 score()
}
function warmCup(){
 if(W.cup&&W.id%4<3)loadGiant(W.id+1);
 if(!guest&&settings?.cup&&round<3&&wantMusic){
   nextMusic=new Audio();nextMusic.preload='auto';
   nextMusic.src='assets/gp-music/'+(settings.id+round+1)+'.mp3'
 }else nextMusic=null
}
try{$('musicVolume').value=localStorage.getItem('gp.musicVolume')??32}catch{}
$('musicVolume').oninput=()=>{try{localStorage.setItem('gp.musicVolume',$('musicVolume').value)}catch{}};
// Join and Quick match can start on a remote signal. Unlock the media element
// during the tap, using silence so the lobby itself stays quiet.
function primeRoomAudio(){
 if(peer||pending)return;unlockStadiumMusic();
 pitMixer.primeAudio();
 primePlayer()
}
function primePlayer(){


 if(musicOn)return;
 if(!wantMusic)return;
 prepared=-1;music.loop=false;
 music.src='data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==';
 const v=++token;Promise.resolve(music.play()).catch(()=>{}).finally(()=>{if(v===token&&!active&&!musicOn&&!gridLoad)selectedSong()===12?cacheArenaMusic().catch(()=>{}):prepareSong(selectedSong())})
}
function raceAudio(){
 try{unlockStadiumMusic();music.loop=true;musicOn=wantMusic;score();
 if(wantEffects)pitMixer.finishEffects();
 if(musicOn)pitMixer.gridIntro();
 pitMixer.raceSound(wantEffects);pitMixer.startGrid();warmCup()}catch(err){gpAudioFallback(err)}
}
// Start playback from the player's gesture, before synchronous course construction.
// Waiting is bounded so missing audio or an autoplay restriction cannot lock the grid.
function cancelOpening(){
 if(gridLoad&&!active)stopGridLoad();
 if(!arming)return;
 arming=null;musicStop();$('setupPanel').inert=false;roomButtons();say('')
}
function gpAudioFallback(err){
 console.warn('Continuing without event audio',err);
 musicOn=false;playing=-1;token++;opening=null;
 try{music.pause()}catch{}
 try{pitMixer.raceSound(false)}catch{}
}
async function startWithAudio(){
 if(arming||active||gridLoad)return;
 const ticket=arming={};
 $('setupPanel').inert=true;$('start').disabled=true;$('start').textContent='Preparing event…';
 try{
 stopClubMusic();unlockStadiumMusic();
 const effects=wantEffects||wantMusic?pitMixer.primeAudio(wantEffects):null;
 if(settings.bowl){
   // Unlock on the tap but reserve the first beat for the fully drawn grid.
   if(musicOn)musicStop();
   primePlayer();
 }else{
 musicOn=wantMusic;
 if(musicOn){
   prepareSong(settings.id+round);
   // A seek to zero on a freshly buffered track can discard its ready state.
   if(music.readyState>=1&&music.currentTime>0)music.currentTime=0
 }
 score();
 let timer;
 try{
   // A running mixer can cover a slow stream as soon as the grid appears.
   const ready=Promise.resolve(effects).then(()=>{
     if(!musicOn||!opening)return;
     if(pitMixer.status().context!=='running')return opening;
     // Let the media pipeline begin before scene construction blocks the main thread.
     if(music.readyState>=3)return Promise.race([opening,new Promise(resolve=>setTimeout(resolve,180))])
   });
   await Promise.race([ready,new Promise(resolve=>{timer=setTimeout(resolve,500)})])
 }finally{clearTimeout(timer)}
 }
 if(ticket!==arming)return;
 if(wantEffects)pitMixer.finishEffects();
 if(musicOn)pitMixer.gridIntro()
 }catch(err){if(ticket!==arming)return;gpAudioFallback(err)}
 if(ticket!==arming)return;
 arming=null;$('setupPanel').inert=false;roomButtons();
 return launch()
}
function resumeBlockedAudio(event){
 if(!active||paused||document.hidden)return;
 const state=pitMixer.status();
 if((state.enabled||musicOn)&&(state.context==='suspended'||state.context==='interrupted'))pitMixer.primeAudio(state.enabled)?.then(coverBuffering);
 if(musicOn&&playing===-2&&event.target!==$('musicRace')){playing=-1;score()}
}
for(const event of ['pointerup','keydown'])window.addEventListener(event,resumeBlockedAudio,true);
window.addEventListener('pageshow',e=>{if(e.persisted&&active&&!paused){playing=-1;score()}});
if(gpAppleTouch)window.addEventListener('touchend',e=>{
 if(active)resumeBlockedAudio(e);
 else if(musicLobby&&!arming&&!gridLoad&&!document.hidden){
  if(wantEffects&&['interrupted','suspended'].includes(pitMixer.status().context))pitMixer.primeAudio(true);
  if(wantMusic&&clubMusic.paused)lobbySong()
 }
},{passive:true});

function musicStop(){bufferingAt=null;pitMixer.fadeIntro();musicOn=false;playing=-1;token++;music.pause();opening=null;nextMusic=null}
let musicMix=1,mixStamp=0;
function score(){let i=active?(W.bowl?venueSong(W.site):W.id):selectedSong();
 const label=active||musicOn?tracks[i]:'Menu · '+tracks[9]+' / Event · '+tracks[i];if($('song').textContent!==label)$('song').textContent=label;
 for(let id of ['musicRace','musicGarage']){let b=$(id),s=!active?(wantMusic?'Music on':'Music off'):musicOn?(playing===-2?'Tap for music':playing===-3?'Backup music':'Music on'):'Music off';if(b.textContent!==s)b.textContent=s;b.setAttribute('aria-pressed',String(active?musicOn:wantMusic))}
 if(gridLoad||paused||!musicOn||document.hidden)return;
 const mixState=pitMixer.status(),mixNow=performance.now();
 const mixTarget=mixState.effects?.65:active&&(W.fx||[]).some(e=>e[4]===me&&W.time-e[1]<.45&&['hit','block'].includes(e[2]))?.82:1;
 musicMix+=(mixTarget-musicMix)*(1-Math.exp(-Math.max(0,mixNow-mixStamp)/(mixTarget<musicMix?38:335)));
 mixStamp=mixNow;music.volume=Number($('musicVolume').value)/100*musicMix;
 pitMixer.introLevel(music.volume);
 music.playbackRate=active&&W&&W.bowl?1+(W.site?.045:.025)*lim((W.time-120)/8,0,1)+.065*lim((W.time-BATTLE_SECONDS+60)/60,0,1):active&&W&&W.k[me].q>=2*N?1.06:1;if(i===playing||playing<=-2&&prepared===i){coverBuffering();return}
 prepareSong(i);playing=i;let v=++token;music.loop=true;
 opening=Promise.resolve(music.play()).catch(err=>{
   if(token!==v)return;
   if(err.name==='NotAllowedError'){playing=-2;coverBuffering();return}
   scoreUnavailable(v)
 })}
$('musicRace').onclick=$('musicGarage').onclick=()=>{if(!active){wantMusic=!wantMusic;musicLobby=true;lobbySong();return}if(musicOn&&playing===-2)playing=-1;else if(musicOn)musicStop();else musicOn=true;wantMusic=musicOn;if(musicOn)unlockStadiumMusic();score()};
prepareSong(selectedSong());
$('track').addEventListener('change',prepareSelection);
$('eventMode').addEventListener('change',prepareSelection);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(arming&&!peer)cancelOpening();pitMixer.fadeIntro();playing=-1;token++;music.pause()}else score()});window.addEventListener('pagehide',()=>{cancelOpening();if(active){music.pause();playing=-1;token++}else musicStop()});setInterval(score,120);score();

let panel='title',mode=0,trail=[],menuIndex=0,raceFormat=0;
var musicLobby=false,nextHeat=false,garageOnly=false;
let gpHistory=true,returnHome=false;
function menuSnapshot(){
 return {panel,el:document.activeElement,y:scrollY,mode,raceFormat,careerRun,bonusRun,maskedPilot,gpInvited,garageOnly,gpBattleStats,venueChoice,ruleChoice,track:val('track')}
}
function resetMenuEvent(){
 mode=raceFormat=bonusRun=maskedPilot=0;gpBattleStats=careerRun=gpInvited=garageOnly=false;
 $('eventMode').selectedIndex=0;$('track').disabled=false
}
try{history.replaceState({...history.state,gpMenu:panel,gpIndex:0},'')}catch{gpHistory=false}
const modes=['Solo race','Solo battle','Multiplayer race','Multiplayer battle'];
$('musicGarage').addEventListener('click',()=>{try{localStorage.setItem('gp.menuAudio',wantMusic?'1':'0')}catch{}});try{wantMusic=localStorage.getItem('gp.menuAudio')!=='0'}catch{}
function roomButtons(){
 let multi=mode>=2,hosting=multi&&peer&&!guest&&!pending;
 if(panel==='setup')$('setupPanel').querySelector('[data-back]').textContent=peer||pending?'← Leave room':gpInvited?'← Vehicles':trail[menuIndex-1]?.panel==='home'?'← Home':'← Venue';
 $('private').hidden=!multi;$('start').disabled=!!(arming||pending||guest||multi&&!hosting);
 $('start').textContent=arming?'Preparing event…':guest?'Waiting for host':pending?'Connecting…':multi&&!hosting?'Host or join to play':mode%2?'Start battle':val('eventMode')===1?'Start '+cups[val('track')>>2]:val('eventMode')===3?'Start time trial':val('eventMode')===4?'Start practice':'Start race';
 if(!arming&&mode<2&&$('result').textContent)$('start').textContent=nextHeat?'Next race  ·  '+courses[settings.id+round]:'Play again';
 $('switchRoom').hidden=quickRoom||!hosting;$('switchRoom').textContent=mode%2?'Switch room to racing':'Switch room to battle';
 $('gpQuick').disabled=$('host').disabled=$('join').disabled=!!(peer||pending);$('leave').hidden=!peer&&!pending;
}
function clearStandings(){
 $('heading').textContent='Starting grid';$('result').replaceChildren();$('gpCeremony').hidden=true
}
for(const key of ['eventMode','track','driver','car'])$(key).addEventListener('change',clearStandings);
function configure(reset=true){
 let battle=mode%2;if(mode>=2&&raceFormat>=3)raceFormat=0;$('eventMode').options[3].disabled=$('eventMode').options[3].hidden=mode!==0;if(reset)$('gpCeremony').hidden=true;$('eventName').textContent=modes[mode];$('eventMode').parentElement.hidden=!!battle;$('track').parentElement.hidden=!!battle;
 $('eventMode').options[2].hidden=true;$('eventMode').options[2].disabled=true;
 $('eventMode').selectedIndex=battle?2:raceFormat;preview();roomButtons();if(!active)try{prepareSelection()}catch(err){gpAudioFallback(err)}
 if(reset){clearStandings();if(!peer)say('')}
}
function garageKit(ch){return tour.kits?.[ch]||{}}
const bodyColors=['','#ed374f','#146cdc','#20deaa','#ffe053','#fc60c0','#7457ee','#f6faff','#23263b','#fc577f'];
function kitKey(ch){let k=garageKit(ch);return '/'+kitOptions.map(([id])=>k[id]||0).join('/')}
$('fleetPanel').insertAdjacentHTML('beforeend','<details id="atelier"><summary>Customize vehicle</summary><div></div><small>Saved per vehicle on this device. Motor Club paints use the Club color setting. Exhaust upgrades unlock at 60 and 120 XP.</small></details>');
const kitOptions=[['rim','Wheels',['Alloy','Champagne','Graphite','Glacier','Aurora · Lv 2']],['trim','Accents',['Silver','Cherry','Sunburst','Mint','Violet']],['stripe','Stripes',['Clean','Twin','Outboard']],
 ['primary','Body',['Club / factory','Cherry','Cobalt','Jade','Lemon','Candy','Iris','Snow','Onyx','Aurora · Lv 3']],
 ['finish','Finish',['Signature','Metal flake','Pearl','Neon']],
 ['tire','Tires',['Factory','Slick','All terrain']],
 ['kit','Body kit',['Factory','Circuit','Rally']],
 ['plate','Race number',['Off',...Array.from({length:100},(_,i)=>String(i).padStart(2,'0'))]],
 ['badge','Driver decal',['Off','Paw print','Star']],
 ['glow','Underglow',['Signature','Magenta','Electric blue','Lime','Amber']],
 ['jet','Exhaust',['Signature','Twin trails · 60 XP','Starburst · 120 XP','Comet · Lv 4']]
];
for(const [id,title,options] of kitOptions){
 const el=document.createElement('label'),sel=document.createElement('select');
 el.textContent=title;sel.id='kit'+id;options.forEach(x=>sel.add(new Option(x)));el.append(sel);$('atelier').querySelector('div').append(el);
 sel.onchange=()=>{tour.kits??={};tour.kits[highlight]={...garageKit(highlight),[id]:sel.selectedIndex};persistTour();redrawStudio()}
}
let highlight=0,yaw=2.38,spinOn=!still.matches,studioRAF=0,lastStudio=0,down=null;
const enamel=['#ff5473','#ad8aff','#29dcea','#ffc448','#68adff','#ff87ba','#e89561','#9896d7'],editions=['Beetle-style cabriolet','Midsize pickup','Trail 4×4','Touring SUV','Lifted monster truck','Sport motorcycle','Hero kart · driver colors','Cruiser motorcycle'];
function studioFrame(t){studioRAF=0;if(panel!=='fleet'||document.hidden||!$('play').hidden)return;
 if(!lastStudio||t-lastStudio>=(detail?32:42)){if(spinOn&&lastStudio)yaw+=Math.min(.06,(t-lastStudio)*.00042);lastStudio=t;
 let c=$('podium'),density=Math.min(1.65,Math.max(detail>1?1.18:1,devicePixelRatio||1));
 let w=Math.max(1,Math.round(c.clientWidth*density)),h=Math.max(1,Math.round(c.clientHeight*density));if(c.width!==w||c.height!==h){c.width=w;c.height=h}let ctx=c.getContext('2d');ctx.clearRect(0,0,w,h);let drawn=race3D.studio(c,highlight,yaw,val('driver'));c.classList.toggle('depthBay',drawn);if(!drawn){ctx.fillStyle='white';ctx.textAlign='center';ctx.fillText('3D preview unavailable',w/2,h/2)}}
 if(spinOn||!ready)studioRAF=requestAnimationFrame(studioFrame)}
function redrawStudio(){lastStudio=0;if(!studioRAF&&panel==='fleet')studioRAF=requestAnimationFrame(studioFrame)}
function pick(n){highlight=(n+cars.length)%cars.length;for(let i=1;i<=2;i++)$('kitjet').options[i].disabled=!(tour.xp>=60*i);for(const [id,t] of [['rim',2],['primary',4],['jet',6]])$('kit'+id).options[$('kit'+id).options.length-1].disabled=(tour.mastery?.[highlight]||0)<t;for(let [key] of kitOptions)$('kit'+key).selectedIndex=garageKit(highlight)[key]||0;let i=highlight,battle=gpBattleStats,speed=(battle?37+i*.65:cruise(i))/MPH,t=handling[i],acc=launchRate(t,battle)*drivePull[i],steer=(battle?t.yaw:t.fast)*180/Math.PI;
 $('fleetMode').textContent=battle?'Battle ⇄':'Race ⇄';$('fleetMode').setAttribute('aria-label',battle?'Showing battle stats. Show race stats':'Showing race stats. Show battle stats');$('ghost').textContent='0'+(i+1);$('serial').textContent='CHASSIS / 0'+(i+1)+' OF 08';$('modelName').textContent=cars[i];$('modelClass').textContent=editions[i]+' · '+t.feel;$('take').textContent=garageOnly?'Save vehicle':'Select '+cars[i]+' →';$('fleetPanel').style.setProperty('--lac',enamel[i]);$('specs').innerHTML=[[battle?'Top speed':'Cruise speed',Math.round(speed)+' mph',speed/(battle?93:340)],['Launch acceleration',acc.toFixed(1)+' m/s²',acc/(launchRate(handling[5],battle)*drivePull[5])],[battle?'Low-speed steering':'High-speed steering',Math.round(steer)+'°/s',steer/(battle?134:149)],['Braking',Math.round(brakeRate(t,battle))+' m/s²',t.brake/80]].map(([k,v,f])=>'<div><strong>'+v+'</strong>'+k+'<i style="--fill:'+Math.min(100,f*100)+'%"></i></div>').join('');
 [...$('samples').children].forEach((el,j)=>el.setAttribute('aria-pressed',j===i));yaw=2.38;$('spin').textContent=spinOn?'Pause rotation':'Rotate vehicle';redrawStudio();festPick()}
cars.forEach((name,i)=>{let b=document.createElement('button');b.textContent='0'+(i+1);b.setAttribute('aria-label','Preview '+name);b.style.setProperty('--chip',enamel[i]);b.onclick=()=>pick(i);$('samples').append(b)});
$('leftCar').onclick=()=>pick(highlight-1);$('rightCar').onclick=()=>pick(highlight+1);
$('fleetPanel').onkeydown=e=>{if(e.target.closest('dialog')||e.target.tagName==='SELECT')return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();pick(highlight+(e.key==='ArrowRight'?1:-1))}};

$('spin').onclick=()=>{spinOn=!spinOn;$('spin').textContent=spinOn?'Pause rotation':'Rotate vehicle';redrawStudio()};still.addEventListener('change',()=>{spinOn=!still.matches;if(panel==='fleet')pick(highlight)});document.addEventListener('visibilitychange',redrawStudio);window.addEventListener('resize',redrawStudio);
$('take').onclick=()=>{$('car').selectedIndex=highlight;garage();saveGrid();if(garageOnly)back();else if(gpInvited&&mode>=2){
 configure();openPanel('setup');say('Invite loaded · Tap Join to connect to the host.');$('join').scrollIntoView?.({block:'center'})
}else openPanel('venue')};
document.head.insertAdjacentHTML('beforeend',`<style>.gpStage,#fleetPanel,#setupPanel,#optionsPanel{background:linear-gradient(145deg,#253653,#101729 75%);border-color:#536989;position:relative}
.gpStage{padding:clamp(12px,2.4vw,24px);overflow:hidden}
.gpTop{display:flex;align-items:center;justify-content:space-between;gap:6px}
.gpTop small,#fleetPanel .fleetTop small{font-size:11px;color:#72f4de;letter-spacing:.14em}
.gpTop button,.fleetTop button{border-radius:24px;background:#10192eb8;font-size:13px}
.gpTop b{font-size:12px;color:#ffda7a;font-variant-numeric:tabular-nums}
.gpStage h2,#setupPanel h2,#optionsPanel h2{font-weight:950;font-style:italic;letter-spacing:-.04em;line-height:1.04}
.gpStage h2{font-size:clamp(28px,4.6vw,48px);margin:20px 0 8px}
.gpStage p{color:#c7d8ef;margin:6px 0 16px;font-size:14px}
.gpTiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.gpTiles button{position:relative;isolation:isolate;overflow:hidden;border:1px solid #6b829b;min-height:clamp(228px,28vw,320px);text-align:left;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;padding:clamp(12px,1.8vw,22px);border-radius:17px;background:#131d33;transition:transform .18s,border-color .18s}
.gpTiles button:before,.gpTiles button:after{content:"";position:absolute;inset:0;z-index:-1}
.gpTiles button:before{background:url(assets/gp-world.jpg) var(--scene)/300% 400%;transition:transform .35s}
.gpTiles button:after{background:linear-gradient(180deg,#05122a12 12%,#0a13288a 45%,#0b1429 87%);border-bottom:5px solid var(--ink)}
.gpTiles button:hover:before,.gpTiles button:focus-visible:before{transform:scale(1.08)}
.gpTiles button:is(:hover,:focus-visible,[aria-pressed=true]){border-color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink),0 0 18px #0a102966;transform:translateY(-2px)}
.gpTiles button:active{color:white;transform:scale(.98)}
.gpTiles span{color:#dbe8f8;font-size:13px;font-weight:500;line-height:1.4}
.gpTiles strong{font-size:clamp(22px,3.2vw,34px);line-height:1.04;font-weight:950;font-style:italic;margin:7px 0;letter-spacing:-.035em}
.gpTiles small{font-size:10px;letter-spacing:.12em;color:var(--ink)}
.gpTiles svg{width:62px;height:62px;position:absolute;top:14px;left:14px;filter:drop-shadow(0 3px 6px #07132d99);color:var(--ink)}
.gpTiles em{position:absolute;right:12px;top:14px;background:#10172dea;color:var(--ink);padding:6px 10px;font:900 11px system-ui;border-radius:18px}
#gpRooms{display:flex;gap:4px;background:#0c1428;border-radius:28px;padding:4px;width:max-content;max-width:100%;margin:14px 0}
#gpRooms button{min-height:40px;background:transparent;border:none;padding:8px 20px;border-radius:24px;font-size:14px}
#gpRooms [aria-pressed=true]{background:#67ecda;color:#0e1930}
#gpEvents{grid-template-columns:repeat(2,minmax(0,1fr))}
#gpEvents button{min-height:164px;padding-left:clamp(80px,10vw,108px)}
#gpEvents button:after{background:linear-gradient(90deg,#0b1429ed 0%,#10182edb 55%,#10182e42)}
#gpEvents svg{top:calc(50% - 30px)}
#gpEvents strong{font-size:clamp(21px,2.6vw,30px)}
#gpEvents button:last-child:nth-child(odd){grid-column:1/-1}
#gpCast{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(214px,1fr);align-items:center;gap:22px;margin:16px 0}
#gpOrbit{position:relative;isolation:isolate;overflow:hidden;touch-action:pan-y;user-select:none;min-height:320px;border:1px solid #506387;border-radius:18px;background:radial-gradient(ellipse at 50% 72%,var(--glow),transparent 66%),linear-gradient(#0c163562,#0a1836ef 84%),url(assets/gp-world.jpg) var(--scene)/300% 400%}
#gpOrbit:before,#gpOrbit:after{content:"";position:absolute;left:9%;width:82%;top:58%;height:30%;border:2px solid var(--accent);border-radius:50%;box-shadow:0 0 24px var(--glow),inset 0 0 24px var(--glow);background:#101b38a8}
#gpOrbit:after{left:26%;width:48%;top:72%;height:13%;background:#1e324d;border-color:#e7ffff;box-shadow:0 5px var(--accent),0 12px #0b1531,0 16px 28px var(--accent)}
#gpOrbit button{position:absolute;left:50%;top:43%;width:min(47%,245px);padding:0;border:none;aspect-ratio:1;background:none;touch-action:pan-y;border-radius:50%;transition:transform .38s cubic-bezier(.22,.8,.26,1),opacity .28s;transform:translate(-50%,-50%) translate(var(--x),var(--y)) scale(var(--z));opacity:var(--alpha);z-index:var(--layer)}
#gpOrbit canvas,#gpRoster canvas{display:block;width:100%;height:auto;pointer-events:none}
#gpOrbit [aria-pressed=true]{filter:drop-shadow(0 7px 12px #080f2966) drop-shadow(0 0 8px var(--glow))}
#gpBio h2{color:#fff;margin:9px 0;font-size:clamp(34px,5vw,54px);text-shadow:0 3px #0c1429}
#gpBio small{color:#ffda82;font-size:11px}
#gpBio p{margin:0 0 12px}
#gpBio button{width:100%}
#gpRoster{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px;flex:1;max-width:610px}
#gpRoster button{padding:3px;border:1px solid transparent;background:#0e1830;border-radius:50%;min-height:0}
#gpRoster [aria-pressed=true]{border-color:#ffdf83;box-shadow:0 0 0 2px #ffce66}
.gpRail{display:flex;align-items:center;justify-content:center;gap:12px}
.gpRail>button{font-size:30px;line-height:1;min-width:44px;padding:3px}
#fleetMode{cursor:pointer}
@media(max-width:610px) and (orientation:portrait){
.gpTiles,#gpEvents{grid-template-columns:1fr;gap:9px}
.gpTiles button,#gpEvents button{min-height:104px;padding:13px 9px 15px 76px}
.gpTiles button:after{background:linear-gradient(90deg,#0b1429e8 0%,#10182edb 60%,#10182e55)}
.gpTiles svg,#gpEvents svg{width:49px;left:12px;top:calc(50% - 31px)}
.gpTiles em{top:6px;right:6px;font-size:9px;padding:4px 6px}
.gpTiles strong{margin:5px 0}.gpTiles span{font-size:12px}
#gpCast{display:flex;flex-direction:column;gap:8px;margin:10px 0}
#gpOrbit{width:100%;min-height:clamp(178px,32dvh,275px)}
#gpOrbit button{width:min(49%,23dvh)}
#gpBio{width:100%;text-align:center}#gpBio h2{margin:2px 0;font-size:32px}
#gpBio p{font-size:13px;margin:3px 0}
.gpRail{gap:4px}.gpRail>button{min-width:36px}#gpRoster{gap:2px}#gpRoster button{padding:0}
#gpRooms button{padding:8px 14px}
}
@media(max-height:480px) and (orientation:landscape){
#menu:has(.gpStage:not([hidden])) nav{display:none}
.gpStage{padding:8px 12px}.gpStage h2{margin:4px 0;font-size:26px}.gpStage p{margin:4px 0 8px;font-size:12px}
.gpTiles{gap:7px}.gpTiles button{min-height:clamp(164px,53dvh,230px);padding:10px}
.gpTiles svg{width:44px;height:44px;top:7px;left:10px}.gpTiles em{right:5px;top:7px;font-size:9px}
.gpTiles strong{font-size:21px}.gpTiles span{font-size:12px}
#gpCast{margin:5px 0;gap:12px}#gpOrbit{min-height:clamp(164px,55dvh,250px)}
#gpOrbit button{width:min(48%,39dvh)}#gpBio h2{font-size:29px;margin:2px 0}
#gpRoster{max-width:420px}#gpRoster button{padding:0}
#gpRooms{margin:4px 0}#gpEvents button{min-height:87px;padding:8px 8px 10px 58px}
#gpEvents svg{top:calc(50% - 22px);left:8px}#gpEvents strong{font-size:19px;margin:3px 0}
#eventsPanel h2{position:absolute;right:16px;top:68px;font-size:19px}
#eventsPanel>p{display:none}
}
#fleetPanel .fleetTop button{white-space:nowrap;border-radius:24px;background:#10192eb8;padding:6px 10px}
#fleetPanel .fleetTop small{white-space:nowrap;font-size:clamp(8px,2.5vw,11px);letter-spacing:.08em}
#fleetPanel #take{background:linear-gradient(120deg,#ffdf81,#ffae52);color:#161a2c;border-color:#ffda80}
@media(max-width:610px) and (orientation:portrait){
 #eventsPanel h2{margin:10px 0 4px;font-size:26px}
 #eventsPanel>p{margin:4px 0;font-size:13px}
 #gpRooms{margin:8px 0}
 #gpEvents{gap:7px}#gpEvents button{min-height:clamp(84px,13.8dvh,105px);padding-block:8px 10px}
 #gpEvents strong{margin:3px 0}
 #gpOrbit button{width:min(46%,23dvh)}
 #fleetPanel .fleetTop button{padding:4px 7px;font-size:11px}
}
@media(prefers-reduced-motion:reduce){.gpTiles button,.gpTiles button:before,#gpOrbit button{transition:none}}</style>`);
// Motor Club selection screens use the same controls and driver IDs as race setup.
function gpTop(back,step,title){
 return '<div class="gpTop"><button data-back>← '+back+'</button><small>'+title+'</small><b>0'+step+' / 04</b></div>'
}
const gpGlyphs=[
 'M12 40a20 20 0 0 1 40 0M32 40 19 30M22 49h20',
 'M12 40a20 20 0 0 1 40 0M32 40 32 23M18 49h28',
 'M12 40a20 20 0 0 1 40 0M32 40 46 27M14 49h36',
 'M18 49V15l14 4 14-4v22l-14 4-14-4M32 19v22M18 26l14 4 14-4',
 'M20 15h24v10c0 22-24 22-24 0zM20 19H12q0 14 10 14M44 19h8q0 14-10 14M32 42v8m-10 0h20',
 'M32 10V17M32 17a15 15 0 1 0 .01 0M17 32H47M20 24H44M20 40H44M32 17Q18 32 32 47Q46 32 32 17M12 14L19 20M52 14L45 20M11 50L19 44M53 50L45 44',
 'M32 18a17 17 0 1 0 .1 0M32 35l8-9M27 11h10M32 11v6M46 21l4-4'
];
function gpTile(i,tag,title,caption,attrs){
 const ink=['#6ff8cd','#ffdb75','#ff8696','#65f4e2','#ffdb75','#ff899b','#d1adff'][i];
 return '<button '+attrs+' style="--ink:'+ink+';--scene:'+['0% 0%','50% 33.333%','100% 66.667%','50% 0%','0% 66.667%','100% 33.333%','50% 100%'][i]+'"><canvas width="240" height="220" aria-hidden="true"></canvas><svg aria-hidden="true" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0b1733" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" d="'+gpGlyphs[i]+'"/></svg><small>'+tag+'</small><strong>'+title+'</strong><span>'+caption+'</span></button>'
}
$('eventsPanel').insertAdjacentHTML('beforebegin',
 '<div class="panel gpStage" id="pacePanel" hidden>'+gpTop('Start',1,'MOTOR CLUB')+
 '<h2>Choose difficulty</h2><p>Set the pace for computer drivers.</p><div class="gpTiles">'+
 ['Rookie','Sport','Pro','Champion'].map((name,i)=>gpTile(Math.min(i,2),['01 / EASY','02 / NORMAL','03 / HARD','04 / EXPERT'][i],name,['Learn the racing line.','Race a balanced field.','Push your racing line.','Face the fastest field.'][i],'data-pace="'+i+'"')).join('')+
 '</div></div><div class="panel gpStage" id="driversPanel" hidden>'+gpTop('Difficulty',2,'DRIVER SELECT')+
 '<div id="gpCast"><div id="gpOrbit" role="group" aria-label="Driver turntable"></div><div id="gpBio"><small id="gpNumber"></small><h2 id="gpName" aria-live="polite"></h2><p id="gpQuote"></p><button class="gold" id="gpConfirm"></button></div></div>'+
 '<div class="gpRail"><button id="gpPrev" aria-label="Previous driver">‹</button><div id="gpRoster" role="group" aria-label="Driver lineup"></div><button id="gpNext" aria-label="Next driver">›</button></div></div>');
$('eventsPanel').classList.add('gpStage');
$('eventsPanel').innerHTML=gpTop('Vehicles',4,'MOTOR CLUB')+
 '<h2>Choose your event</h2><p id="gpTicket"></p><div id="gpRooms"><button data-room="0">Solo</button><button data-room="1">Multiplayer</button></div><div class="gpTiles" id="gpEvents"></div>';
$('fleetPanel').querySelector('[data-back]').textContent='← Drivers';
$('fleetPanel').querySelector('small').textContent='VEHICLE · 03 / 04';
$('setupPanel').querySelector('[data-back]').textContent='← Events';
$('fleetMode').outerHTML='<button id="fleetMode" aria-label="Switch race and battle stats"></button>';
const gpQuotes=['“Catch my cape!”','“Moonlight magic!”','“Time to rumble!”','“Feeling lucky!”','“Clear skies ahead!”','“Let’s bounce!”','“Turn up the heat!”','“Game on!”'];
// Pair atlases are 3 equal columns (front, profile, rear) by 2 rows.
const driverArt=[],driverPending=new Map();
function paintedDriver(g,d,x,y,r){
 const img=driverArt[d>>1];if(!img)return false;
 const size=img.naturalWidth*.276, cx=img.naturalWidth*.18,cy=img.naturalHeight*((d%2)*.5+.12);
 g.save();g.translate(x,y);
 for(const [radius,color] of [[1,'#101733'],[.95,cast[d].trim],[.90,'#232147']]){
   g.beginPath();g.arc(0,0,r*radius,0,TAU);g.fillStyle=color;g.fill()
 }
 g.clip();g.drawImage(img,cx-size/2,Math.max((d%2)*img.height/2,cy-size/2),size,size,-r*.91,-r*.91,r*1.82,r*1.82);
 g.restore();return true
}
function loadDrivers(){
 for(let pair=0;pair<4;pair++){
  if(driverArt[pair]||driverPending.has(pair))continue;
  const task=
  gpArtTask(()=>fetch('assets/gp-drivers/pair-'+pair+'.txt').then(r=>{if(!r.ok)throw Error(r.status);return r.text()}).then(async src=>{
   const img=new Image();img.src=src.trim();await img.decode();driverArt[pair]=img;fanArtVersion++;if(panel==='fleet')redrawStudio();
   for(const id of ['gpOrbit','gpRoster'])for(let i=pair*2;i<pair*2+2;i++)gpPortrait($(id).children[i].firstChild,i,performance.now()/1000,id==='gpOrbit'&&panel==='drivers'&&val('driver')===i);
   if(driverGallery.open)showDriverArt()
  })).catch(()=>{}).finally(()=>{driverPending.delete(pair);if(driverGallery.open)showDriverArt()})
   driverPending.set(pair,task)
 }
 return Promise.all([...driverPending.values()]);
}

function gpPortrait(c,d,time,live){
 const g=c.getContext('2d'),r=c.width/2,still=calm()||!live;
 if(live&&panel==='drivers'){
   g.clearRect(0,0,c.width,c.height);
   const beat=danceBeat(time||performance.now()/1000);
   const move=Math.floor(beat/8)%3,tag=$('danceTag').lastElementChild;
   const label=danceSets[move][d]+'  ·  '+(move+1)+'/3';
   if(tag.textContent!==label)tag.textContent=label;
    const depthStage=paintStage(d,beat,still);$("gpOrbit").classList.toggle("depthStage",!!depthStage);if(depthStage)return;
   if(race3D.studio(c,-1,Math.PI,d,beat))return
 }
 const face=expression({d,slot:-1},{time:-6,fx:[]},still);
 face.glance=still?0:.32*sin(time*cast[d].pace*2);
 face.blink=still?0:lim(1-Math.abs((time%3.2)-1.6)*10,0,1);
 face.mouth=.17;face.joy=.55;
 g.clearRect(0,0,c.width,c.height);
 const radius=r*(.92+(still?0:.014*sin(time*2)));
 if(!paintedDriver(g,d,r,r,radius))drawFace(g,d,face,r,r,r*.92)
}
let gpFrame=0,gpLast=0,gpSwipe=null,gpBlock=0;
function gpAnimate(t){
 if(panel!=='drivers'||active)return;
 if(t-gpLast>=(calm()?500:detail?30:46)&&!document.hidden&&!driverGallery.open){
   const d=val('driver');gpPortrait($('gpOrbit').children[d].firstChild,d,t/1000,true);gpLast=t
 }
 gpFrame=requestAnimationFrame(gpAnimate)
}
function gpSelect(index){
 const d=(index+8)%8,orbit=$('gpOrbit');loadDrivers();
 if(maskedPilot&&d!==(maskedPilot===1?2:4))maskedPilot=0;const seat=$('secretSeat');if(seat){const count=mode===0?Math.min(2,tour.career||0):0;seat.hidden=!count;if(!count)maskedPilot=0;
 seat.replaceChildren(...['Standard driver','Kestrel · amber visor','Nova · lunar crown'].slice(0,1+count).map(v=>new Option(v)));seat.selectedIndex=maskedPilot}
 if(val('driver')!==d){$('driver').selectedIndex=d;$('driver').dispatchEvent(new Event('change'))}
 $('gpName').textContent=names[d];$('gpNumber').textContent='DRIVER 0'+(d+1)+' / 08';
 $('gpQuote').textContent=gpQuotes[d];$('gpConfirm').textContent='Select '+names[d]+' →';
 if(maskedPilot){$('gpName').textContent=pilotNames[maskedPilot];$('gpConfirm').textContent='Select '+pilotNames[maskedPilot]+' →'}
 $('danceTag').style.setProperty('--trim',cast[d].trim);$('danceTag').lastElementChild.textContent=danceNames[d];if(panel==='drivers'){festArrival();if(maskedPilot)orbit.style.setProperty('--accent',maskedPilot===1?'#ffba38':'#8ce8ff')}
 if(driverGallery.open)showDriverArt();
 orbit.style.setProperty('--accent',cast[d].trim);orbit.style.setProperty('--glow',cast[d].trim+'80');
 orbit.style.setProperty('--scene',(d%3*50)+'% '+Math.floor(d/3)*100/3+'%');
 names.forEach((name,i)=>{
   const b=orbit.children[i],diff=(i-d+12)%8-4,k=Math.abs(diff),z=[1,.54,.33,.23,.2][k];
   b.style.cssText='--x:'+Math.sign(diff)*[0,68,92,70,0][k]+'%;--y:'+[0,8,-24,-34,-40][k]+'%;--z:'+z+';--alpha:'+[1,.88,.5,0,0][k]+';--layer:'+(6-k)+';pointer-events:'+(k>2?'none':'auto');
   b.setAttribute('aria-pressed',i===d);b.setAttribute('aria-hidden',k>2);
   $('gpRoster').children[i].setAttribute('aria-pressed',i===d);
   gpPortrait(b.firstChild,i,0,i===d)
 })
}
for(const id of ['gpOrbit','gpRoster'])names.forEach((name,i)=>{
 const b=document.createElement('button'),c=document.createElement('canvas');
 c.width=c.height=id==='gpOrbit'?480:112;b.append(c);b.setAttribute('aria-label',name);
 if(id==='gpOrbit')b.tabIndex=-1;
 b.onclick=()=>{if(id!=='gpOrbit'||performance.now()>gpBlock)gpSelect(i)};
 $(id).append(b);gpPortrait(c,i,0,false)
});
const artButton=document.createElement('button'),driverGallery=document.createElement('dialog');
artButton.textContent='Full body';artButton.id='viewSuit';artButton.setAttribute('aria-haspopup','dialog');
artButton.style.cssText='left:auto;top:auto;right:7px;bottom:6px;transform:none;aspect-ratio:auto;width:auto;z-index:10;border-radius:20px;background:#101939;color:white;border:2px solid #85fff1;padding:6px 11px;font-size:12px';
$('gpOrbit').append(artButton);
const danceNames=['Running Man','Disco Point','Robot Lock','Charleston','Backslide','Star Hop','Salsa Step','Pop & Lock'];
const danceStage=document.createElement('canvas');
danceStage.id='danceStage';danceStage.setAttribute('aria-hidden','true');
$('gpOrbit').append(danceStage);
$('gpQuote').insertAdjacentHTML('afterend','<div id="danceTag"><i aria-hidden="true"></i><span></span></div>');
let stageW=0,stageH=0,stageR=0,stageUnit=0;
function sizeStage(){
 const orbit=$('gpOrbit'),w=orbit.clientWidth,h=orbit.clientHeight;
 if(!(w&&h))return;
 stageW=w;stageH=h;stageR=Math.min(1.5,Math.max(1.15,devicePixelRatio||1),(detail?960:650)/w);
 stageUnit=orbit.children[val('driver')].offsetWidth;
 const width=Math.round(w*stageR),height=Math.round(h*stageR);if(danceStage.width!==width)danceStage.width=width;if(danceStage.height!==height)danceStage.height=height
}
if(window.ResizeObserver)new ResizeObserver(sizeStage).observe($('gpOrbit'));
window.addEventListener('resize',sizeStage);
const danceSets=[danceNames,
 ['T-Step','Disco Roll','Tutting','Twist','Side Glide','Bunny Kicks','Mambo','Cabbage Patch'],
 ['Shuffle Kicks','Hustle','Robot Punch','Swing Kicks','Body Wave','Cheer Punch','Merengue','Side Hits']];
let lastBeat=0,lastBeatTime=0,trackOffset=0,lastTrackTime=0;

function danceBeat(time){
 if(calm())return 0;
 let b;
 if(!clubMusic.paused&&clubMusic.readyState>=3){
  const now=clubMusic.currentTime;
  if(now+.25<lastTrackTime&&Number.isFinite(clubMusic.duration))
   trackOffset=(trackOffset+Math.round(clubMusic.duration*128/60))%24;
  lastTrackTime=now;b=trackOffset+now*128/60
 }
 else b=pitMixer.introBeat()??(lastBeat+(lastBeatTime?Math.max(0,time-lastBeatTime)*128/60:0));
 lastBeatTime=time;lastBeat=b%24;return lastBeat
}
function paintStage(d,beat,still){let b=beat%8;
 if(!stageW)sizeStage();
 const g=danceStage.getContext('2d'),w=stageW,h=stageH;
 if(!w||!h)return;
 if(still)b=.5;
 const wave=TAU*b,pulse=still?.35:Math.pow(.5+.5*cos(wave),3),ink=cast[d].trim;
 const cx=w/2,cy=.53*h+.275*stageUnit,rx=Math.min(.265*w,.74*stageUnit),ry=Math.min(h*.068,rx*.17);
 const hue=[350,265,182,42,212,330,22,246][d],tone=(n,l=62)=>'hsl('+((hue+n+45*b)%360)+' 96% '+l+'%)';
 g.setTransform(stageR,0,0,stageR,0,0);g.clearRect(0,0,w,h);
 g.fillStyle='#07092e70';g.fillRect(0,0,w,h);
 const glow=g.createRadialGradient(cx,cy,0,cx,cy,rx*1.62);glow.addColorStop(0,ink);glow.addColorStop(1,'transparent');
 g.globalAlpha=.53+.15*pulse;g.fillStyle=glow;g.fillRect(0,0,w,h);g.globalAlpha=1;
 g.globalCompositeOperation='lighter';
 for(let side of [-1,1])for(let j=0;j<3;j++){
  const x=cx+side*rx*(.7+.19*j),end=cx+w*(.29*side+.23*sin(wave/4+j+side)),color=j===0?ink:tone(110*j);
  const fog=g.createLinearGradient(x,cy,end,0);fog.addColorStop(0,color);fog.addColorStop(1,'transparent');
  g.fillStyle=fog;g.globalAlpha=.23+.13*pulse;g.beginPath();g.moveTo(x-3,cy);g.lineTo(end-.11*w,0);g.lineTo(end+.11*w,0);g.lineTo(x+3,cy);g.fill();
  g.strokeStyle=color;g.globalAlpha=.3;g.lineWidth=1.2;g.beginPath();g.moveTo(x,cy);g.lineTo(end,0);g.stroke()
 }
 for(let i=0;i<32;i++){
  const y=cy*(1-((i*.618+b/8)%1)),x=cx+rx*(i%2?1:-1)*(.42+.83*(.5+.5*sin(i*41+wave/8)));
  const r=(1+2.7*(.5+.5*cos(wave+i)))*Math.min(1,h/270);
  g.globalAlpha=.77*sin(Math.PI*y/cy);g.fillStyle=i%3?ink:'#ffffff';g.fillRect(x-r,y-.65,2*r,1.3);g.fillRect(x-.65,y-r,1.3,2*r)
 }
 g.globalCompositeOperation="source-over";g.globalAlpha=1;if(race3D.salon.stage(danceStage,d,beat))return true;festStage(g,w,h,d,b,rx,cy,ink);
 g.globalAlpha=1;g.globalCompositeOperation='source-over';
 function oval(y,r,fill,stroke,lw=1){
  g.beginPath();g.ellipse(cx,y,rx*r,ry*r,0,0,TAU);
  if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.lineWidth=lw;g.strokeStyle=stroke;g.stroke()}
 }
 const depth=ry*.82;
 g.shadowColor=ink;g.shadowBlur=10+pulse*10;oval(cy+depth,1.04,'#060b24',ink,2);g.shadowBlur=0;
 oval(cy+depth*.6,1.045,'#121737','#584f98',2);
 for(let i=0;i<36;i++){
  g.beginPath();g.ellipse(cx,cy+depth*.53,rx*1.015,ry,0,i*Math.PI/36,(i+.75)*Math.PI/36);
  g.lineWidth=depth*.54;g.strokeStyle=tone(9*i,56+21*cos(wave*.5+i*.7));g.stroke()
 }
 const top=g.createRadialGradient(cx,cy,0,cx,cy,rx);top.addColorStop(0,'#fff');top.addColorStop(.3,ink);top.addColorStop(1,'#10153b');
 oval(cy,1.04,top,'#efffff',2);oval(cy,.94,'#151b43a1',tone(135),2);oval(cy,.62+.19*(b%1),null,ink,1.5);
 g.globalAlpha=.32;oval(cy,.45,'#030629');g.globalAlpha=1;
 for(let side of [-1,1])for(let j=0;j<9;j++){
  const width=w*.014,x=cx+side*(rx*1.11+j*width*1.23)-width/2;
  const count=2+Math.round(4*(.5+.5*sin(wave/2+j*.71+side))*(.62+.38*pulse));
  for(let i=0;i<count;i++){g.fillStyle=i===count-1?'#fff':tone(j*13+12*i);g.fillRect(x,cy+ry-i*h*.018,width,h*.013)}
 }
}

driverGallery.setAttribute('aria-labelledby','suitTitle');
driverGallery.style.cssText='margin:auto;padding:14px;background:radial-gradient(ellipse at center,#3967a1,#101430 78%);color:white;border:2px solid #81e7ff;border-radius:22px;width:min(94vw,145dvh,980px);box-sizing:border-box;text-align:center;box-shadow:0 0 0 100vmax #060a21de';
driverGallery.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><button id="suitPrev" aria-label="Previous driver">‹</button><b id="suitTitle"></b><button id="suitNext" aria-label="Next driver">›</button></div><canvas width="1254" height="627" style="display:block;width:100%;margin:6px auto"></canvas><div style="display:grid;grid-template-columns:repeat(3,1fr);color:#aeffff;font-size:13px;font-weight:900"><span>FRONT</span><span>SIDE</span><span>BACK</span></div><button id="suitClose" style="margin-top:10px">Back to drivers</button>';
$('driversPanel').append(driverGallery);
function showDriverArt(){
 const d=val('driver'),img=driverArt[d>>1],c=driverGallery.querySelector('canvas'),g=c.getContext('2d');
 $('suitTitle').textContent=names[d]+(img?'':driverPending.has(d>>1)?' · Loading…':' · Art unavailable');
 g.clearRect(0,0,c.width,c.height);
 if(img)g.drawImage(img,0,(d%2)*img.height/2,img.width,img.height/2,0,0,c.width,c.height)
}
artButton.onclick=()=>{cancelDriverConfirm();loadDrivers();showDriverArt();gpOpenDialog(driverGallery)};
$('suitClose').onclick=()=>gpCloseDialog(driverGallery);
$('suitNext').onclick=()=>gpSelect(val('driver')+1);
$('suitPrev').onclick=()=>gpSelect(val('driver')-1);

$('gpOrbit').onpointerdown=e=>{
 if(!e.isPrimary||e.target.closest('#viewSuit'))return;
 gpSwipe=[e.pointerId,e.clientX,e.clientY];
 if(e.currentTarget.classList.contains('depthStage'))try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}
};
$('gpOrbit').onpointercancel=()=>gpSwipe=null;
$('gpOrbit').onpointerup=e=>{
 if(!gpSwipe||gpSwipe[0]!==e.pointerId)return;
 const dx=e.clientX-gpSwipe[1],dy=e.clientY-gpSwipe[2];gpSwipe=null;
 if(Math.abs(dx)>28&&Math.abs(dx)>Math.abs(dy)){gpBlock=performance.now()+300;gpSelect(val('driver')-Math.sign(dx))}
 else if(Math.hypot(dx,dy)<12&&e.currentTarget.classList.contains('depthStage')){
   const rect=e.currentTarget.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width;
   if(x<.33||x>.67){gpBlock=performance.now()+300;gpSelect(val('driver')+(x<.33?-1:1))}
 }
};
$('gpPrev').onclick=()=>gpSelect(val('driver')-1);$('gpNext').onclick=()=>gpSelect(val('driver')+1);
$('driversPanel').onkeydown=e=>{if(e.target.closest('dialog')||e.target.tagName==='SELECT')return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();gpSelect(val('driver')+(e.key==='ArrowRight'?1:-1))}};
let confirmTimer=0;
function cancelDriverConfirm(){clearTimeout(confirmTimer);confirmTimer=0;festWin=0}
$('gpConfirm').onclick=()=>{if(panel!=='drivers'||confirmTimer)return;festWin=performance.now();const b=$('gpOrbit').children[val('driver')];if(!calm()&&b.animate){b.animate([{scale:'1'},{scale:'1.12',rotate:'-4deg',offset:.5},{scale:'1'}],{duration:480});confirmTimer=setTimeout(()=>{confirmTimer=0;if(panel==='drivers'&&!driverGallery.open)openPanel('fleet')},485)}else openPanel('fleet')};
let gpBattleStats=false;
$('fleetMode').onclick=()=>{gpBattleStats=!gpBattleStats;pick(highlight)};
document.querySelectorAll('[data-pace]').forEach(b=>b.onclick=()=>{
 $('level').selectedIndex=Number(b.dataset.pace);$('level').dispatchEvent(new Event('change'));
 openPanel('drivers')
});
function gpFormats(multi){
 $('gpTicket').textContent=multi?'Multiplayer   /   Host a room or join friends':'Single player   /   Choose your challenge';
 document.querySelectorAll('[data-room]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.room)===multi));
 const format=(i,tag,title,caption)=>gpTile(i===4?0:i+3,tag,title,caption,'data-mode="'+(multi*2+Number(i===2))+'" data-format="'+i+'"');
 $('gpEvents').innerHTML=format(1,'FOUR RACES','Grand Prix','Win a championship.')+format(0,'THREE LAPS','Single Race','Pick any circuit.')+format(2,'FIVE MINUTES','Battle',multi?'6 arenas · 6 rules':'6 arenas · 7 rules')+(multi?'':format(3,'PERSONAL GHOST','Time Trial','Beat your best lap.')+format(4,'FREE RUN','Practice','Dodge giant shots.'));
 if(!multi)$('gpEvents').insertAdjacentHTML('beforeend',gpTile(4,'CAREER  /  '+Math.min(3,(tour.career||0)+1),'Road to glory',tour.career>=3?'Defend your title.':'Master three cups.','data-mode="0" data-format="1" data-career="1"'));






}
document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>gpFormats(Number(b.dataset.room)));
$('gpEvents').onclick=e=>{
 const tile=e.target.closest('[data-format]');if(!tile)return;
 if(tile.hasAttribute('data-cup'))$('track').selectedIndex=Number(tile.dataset.cup)*4;
 careerRun=!!tile.dataset.career;bonusRun=0;maskedPilot=0;
 if(careerRun){$('track').selectedIndex=4*Math.min(2,tour.career||0);$('level').selectedIndex=1+Math.min(2,tour.career||0)}
 mode=Number(tile.dataset.mode);raceFormat=mode%2?0:Number(tile.dataset.format);gpBattleStats=!!(mode%2);configure();openPanel(careerRun||raceFormat>=3?'drivers':'pace')
};

function openPanel(to,push=true,restore=null){
 if(to!==panel){
   if(padLearn)padEnd('Mapping cancelled.');
   cancelDriverConfirm();gpSwipe=null;festDown=null;
   const dialog=document.querySelector('dialog[open]');if(dialog)gpCloseDialog(dialog)
 }
 if(to!=='setup')cancelOpening();
 if(!active&&to==='home'&&(peer||pending))exit('Left room');
 if(push&&to!==panel){
  trail.length=menuIndex;
  trail[menuIndex]=menuSnapshot();
  menuIndex++;
  if(gpHistory)try{history.pushState({gpMenu:to,gpIndex:menuIndex},'','#'+to)}catch{gpHistory=false}
 }
 if(restore?.panel===to&&restore.forward&&to!=='home'&&to!=='title'){
   ({mode,raceFormat,careerRun,bonusRun,maskedPilot,gpInvited,garageOnly,gpBattleStats,venueChoice,ruleChoice}=restore);
   $('track').selectedIndex=restore.track;$('eventMode').selectedIndex=mode%2?2:raceFormat
 }
 if(to==='home')resetMenuEvent();
 if(to==='events'){careerRun=false;bonusRun=maskedPilot=raceFormat=0}
 cancelAnimationFrame(gpFrame);
 panel=to;
 if(to==='pace')document.querySelectorAll('[data-pace]').forEach(b=>{
   const selected=Number(b.dataset.pace)===val('level');b.setAttribute('aria-pressed',selected);
   b.querySelector('em')?.remove();if(selected)b.insertAdjacentHTML('beforeend','<em>Current</em>')
 });
 for(let id of ['home','records','venue','title','pace','drivers','events','fleet','setup','options'])$(id+'Panel').hidden=id!==to;
 if(to==='drivers'){
   sizeStage();
   window.gpWarmMotors?.().catch(()=>{});gpSelect(val('driver'));gpFrame=requestAnimationFrame(gpAnimate)
 }
 if(to==='events')gpFormats(Number(mode>=2));
 if(to==='setup'&&!active){try{prepareSelection();if(wantEffects)pitMixer.primeAudio()}catch(err){gpAudioFallback(err)}}
 if(to==='setup'){cancelAnimationFrame(castFrame);castFrame=requestAnimationFrame(drawCast)}
 if(!calm()&&$(to+'Panel').animate)$(to+'Panel').animate([{opacity:.55,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:185,easing:'ease-out'});
 if(to==='fleet')pick(val('car'));let target=to==='options'?$('botPref'):$('fields');if($('difficulty').parentElement!==target)target.append($('difficulty'));$('difficulty').hidden=to==='setup'&&val('eventMode')===3;
 clubPanel(to);
 roomButtons();if(!active){let focus=(restore?.el?.isConnected&&restore.el)||$(to+'Panel').querySelector('h1,h2');if(focus){if(/^H[12]$/.test(focus.tagName))focus.tabIndex=-1;focus.focus({preventScroll:true})}window.scrollTo(0,restore?.y||0)}
}
function back(){const dialog=document.querySelector('dialog[open]');if(dialog){gpCloseDialog(dialog);return}if(menuIndex>0&&gpHistory){cancelDriverConfirm();return history.back()}if(panel==='setup'&&(peer||pending))exit('Room closed');const prev=menuIndex>0?trail[--menuIndex]:null;openPanel(prev?.panel||'title',false,prev)}
window.addEventListener('popstate',e=>{
 if(active||panel==='setup'&&(peer||pending))exit('Room closed');
 trail[menuIndex]=menuSnapshot();
 const before=menuIndex;menuIndex=e.state?.gpIndex??0;
 if(returnHome){returnHome=false;openPanel('home');return}
 openPanel(e.state?.gpMenu||'title',false,{...trail[menuIndex],forward:menuIndex>before})
});
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!active&&!e.defaultPrevented&&!e.repeat&&panel!=='title'){e.preventDefault();back()}});

const clubShell=(id,from,title,html)=>'<div hidden id="'+id+'Panel" class="panel gpStage">'+gpTop(from,1,title)+html+'</div>';
const pitIcon=path=>'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+path+'"/></svg>';
$('menu').insertAdjacentHTML('beforeend',
 clubShell('home','Title','PAWTOPIA   /   MOTOR CLUB',
 '<h2>Let’s race!</h2><div class="pitCards">'+['Single Player','Multiplayer'].map((s,i)=>'<button data-play="'+i+'"><canvas width="384" height="240"></canvas><small>'+(i?'02   /   UP TO 12':'01   /   SOLO')+'</small><strong>'+s+'</strong><span>'+(i?'Join or host a room':'Race, battle or train')+'</span></button>').join('')+'</div>'+
 '<div class="pitLinks"><button id="pitShop">'+pitIcon('M3 27V11L16 4L29 11V27H3M8 27V14H24V27M8 18H24M8 22H24')+'Garage</button><button id="pitRecords">'+pitIcon('M9 4H23V12Q23 20 16 20Q9 20 9 12ZM9 7H3Q3 16 10 16M23 7H29Q29 16 22 16M16 20V26M9 28H23')+'Records &amp; achievements</button><button data-options>'+pitIcon('M4 8H15M21 8H28M4 16H8M14 16H28M4 24H18M24 24H28M15 5H21V11H15ZM8 13H14V19H8ZM18 21H24V27H18Z')+'Options</button></div><button class="gold wide" id="pitQuick">Quick play</button>')+
 clubShell('records','Home','MOTOR CLUB','<h2>Records &amp; achievements</h2>')+
 clubShell('venue','Vehicles','SELECT VENUE','<h2 id="venueTitle"></h2><div id="pitChoices"></div><div id="pitFeature"><canvas id="pitScene" width="640" height="300"></canvas><div id="pitMap"></div></div><div id="pitRoute"></div><button class="gold wide" id="pitReady">Review grid →</button>'));
$('recordsPanel').append($('gpClub'));$('gpClub').open=true;
$('private').insertAdjacentHTML('beforebegin','<div id="pitLine"></div>');
$('start').insertAdjacentHTML('afterend','<button id="pitMenu">Main menu</button>');
$('pitChoices').insertAdjacentHTML('beforebegin','<div id="leagueRules" hidden><label>Battle rules <select id="leagueMode"></select></label> <strong id="leagueGoal"></strong></div>');
eventsGP.forEach(v=>$('leagueMode').add(new Option(v)));
$('leagueMode').onchange=()=>{ruleChoice=val('leagueMode');$('leagueGoal').textContent=rulesGP[ruleChoice];preview()};
$('gpClub').insertAdjacentHTML('afterbegin','<section id="leagueShelf"><canvas id="silverware" width="810" height="172" aria-label="Trophy gallery"></canvas><p id="leagueRoad"></p><p id="leagueTasks"></p><div id="leagueGarage"></div></section>');
$('gpQuote').insertAdjacentHTML('afterend','<select id="secretSeat" aria-label="Bonus driver" hidden></select>');
$('secretSeat').onchange=()=>{maskedPilot=val('secretSeat');gpSelect(maskedPilot===1?2:maskedPilot===2?4:val('driver'))};
$('botPref').insertAdjacentHTML('beforebegin','<label>Touch size<select id="leagueSize"><option>Standard</option><option>Compact</option><option>Large</option></select></label><label>Color vision<select id="leagueColor"><option>Original</option><option>Blue and gold</option><option>High contrast</option></select></label>');
for(const id of ['leagueSize','leagueColor']){
 const el=$(id);el.selectedIndex=tour[id]||0;
 el.onchange=()=>{tour[id]=val(id);persistTour();applyLeaguePrefs()}
}
function applyLeaguePrefs(){
 $('play').dataset.vision=tour.leagueColor||0;
 $('deck').style.setProperty('--padScale',[1,.86,1.09][tour.leagueSize||0])
}
applyLeaguePrefs();
document.head.insertAdjacentHTML('beforeend',`<style>
#leagueRules[hidden],#secretSeat[hidden],#filmDesk[hidden]{display:none!important}
#leagueRules:not([hidden]),#leagueShelf{background:linear-gradient(118deg,#0b1935,#202751);border:1px solid #7492c6;border-radius:16px;padding:12px;margin:8px auto;color:white}
#leagueRules select,#secretSeat{border:1px solid #72ffe5;background:#111f41;color:#e5fffa;border-radius:9px;padding:7px;max-width:100%}
#leagueGoal{font-size:14px;color:#ffdd81}
#leagueGarage{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:5px;font-size:13px;color:#89fff0}
#leagueGarage span{background:#060f24;border-radius:9px;padding:9px}
#silverware{width:100%;height:auto}#leagueTasks{color:#ffe389}
#play[data-vision="1"] #view{filter:contrast(1.06)}
#play[data-vision="2"] #view{filter:contrast(1.28)}
#play[data-vision="2"] :is(#district,#gpTiming,#hud){background:#000;color:white}
#play #deck :is(#wheel,#actions,#arrows){scale:var(--padScale,1);transform-origin:center bottom}
#play #filmDesk:not([hidden]){position:absolute;bottom:10px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:5px;background:#07162bf5;padding:7px;border-radius:14px;z-index:80;max-width:95vw}
#filmDesk button,#filmDesk select{padding:6px;font-size:12px;width:auto;white-space:nowrap}
#filmDesk input{width:clamp(56px,22vw,260px);padding:0}
#play:has(#filmDesk:not([hidden])) #deck{visibility:hidden}
#play #gpSkip{bottom:auto;top:18%;z-index:81}
</style>`);
function leagueDay(){return Math.floor(Date.now()/86400000)}
function leagueTasks(){
 const day=leagueDay(),week=Math.floor((day+3)/7);
 return {day,week,d:day%8,c:week%8}
}
function trophyCase(){
 const c=$('silverware'),g=c.getContext('2d'),counts=tour.medals;
 const bg=g.createLinearGradient(0,0,0,170);bg.addColorStop(0,'#122147');bg.addColorStop(1,'#060d21');g.fillStyle=bg;g.fillRect(0,0,810,172);
 g.textAlign='center';g.font='900 19px system-ui';
 for(let j=0;j<3;j++){
  const x=135+270*j,colors=[['#9e5613','#ffcd59','#fff6ad'],['#52658e','#bcd5e9','#ffffff'],['#8e432b','#f39466','#ffdfbc']][j];
  g.save();g.translate(x,82);const shine=g.createRadialGradient(0,-30,0,0,-30,118);shine.addColorStop(0,colors[1]+'69');shine.addColorStop(1,'#08102a00');g.fillStyle=shine;g.fillRect(-120,-82,240,165);
  if(!counts[j])g.globalAlpha=.28;
  g.strokeStyle=colors[1];g.lineWidth=6;for(const s of [-1,1]){g.beginPath();g.ellipse(31*s,-30,17,20,0,0,TAU);g.stroke()}
  const rings=[[39,33],[34,33],[31,17],[27,14],[24,7],[5,6],[-1,17],[-14,28],[-50,36],[-55,39],[-59,39]];
  for(let n=1;n<rings.length;n++)for(let i=-14;i<14;i++){
   const p=(j,v)=>[rings[j][1]*sin(v*Math.PI/28),rings[j][0]+cos(v*Math.PI/28)*rings[j][1]*.135];
   g.beginPath();for(let v of [p(n,i),p(n,i+1),p(n-1,i+1),p(n-1,i)])g.lineTo(...v);
   g.fillStyle=colors[Math.abs(i+5)<2||n===10?2:i<-8||i>5&&i<12?0:1];g.strokeStyle=g.fillStyle;g.lineWidth=.8;g.fill();g.stroke()
  }
  g.globalAlpha=1;g.fillStyle=colors[2];g.fillText(['GOLD','SILVER','BRONZE'][j]+'   × '+counts[j],0,70);g.restore()
 }
 const q=leagueTasks();
 $('leagueRoad').textContent='Career · '+(tour.career||0)+'/3 cups · Podium to unlock mirrored circuits and bonus pilots. Mastery levels 2, 3 and 4 unlock rims, paint and exhaust.';
 $('leagueTasks').textContent='Daily · Finish with '+names[q.d]+' '+(tour.daily===q.day?'✓':'+35 XP')+'    /    Weekly · Podium with '+cars[q.c]+' '+(tour.week===q.week?'✓':'+120 XP');
 $('leagueGarage').replaceChildren(...cars.map((v,i)=>{let s=document.createElement('span');s.textContent=v+' · Lv '+(1+Math.floor((tour.mastery?.[i]||0)/2))+'   /   '+names[i]+(tour.champs?.[i]?' ★':' · win');return s}))
}
function earnLeague(k,rank,badge){
 const q=leagueTasks();tour.mastery??={};tour.champs??={};tour.mastery[k.c]=(tour.mastery[k.c]||0)+1;
 if(k.d===q.d&&tour.daily!==q.day){tour.daily=q.day;tour.xp+=35}
 if(!W.trial&&rank<3&&k.c===q.c&&tour.week!==q.week){tour.week=q.week;tour.xp+=120}
 if(!rank&&!W.trial&&!tour.champs[k.d]){tour.champs[k.d]=1;badge(names[k.d]+' champion');tour.xp+=50}
 if(k.cleanLoop)badge('Three clean dodges');if(k.perfect)badge('Launch expert');if(k.trickBest>=3)badge('Triple trick');
 if(W.career&&rank<3){tour.career=Math.min(3,1+(W.id>>2));badge('Career '+tour.career)}
}

$('titlePanel').insertAdjacentHTML('beforeend','<canvas hidden id="pitDemo" width="960" height="540" aria-hidden="true"></canvas>');

// Festival previews use the shared menu clock and stop completely on grid load.
const festInk=['#5dffb0','#47cfff','#ff9d3e','#ff446f'],festRoutes=[],festCourts=[];
let titleRetry=0;
let festAt=0,festDraw=-1,festLast=0,festGap=33,festChoice=-1,festWin=0,festDown=null;
function festAge(){return calm()?8:Math.max(0,(performance.now()-festAt)/1000)}
function festSound(key,rev=-1){
 if(active||document.hidden||!wantEffects)return;
 pitMixer.menu(key,rev)
}
function festPanel(to){
 race3D.salon.release();
 festAt=performance.now();festDraw=-1;festChoice=-1;
 const node=$(to+'Panel');$('menu').classList.toggle('festQuiet',calm());
 if(to==='events'&&!gpSmall){loadGiant(0);window.gpWarmMotors?.().catch(()=>{})}
 if(to==='fleet'&&calm())spinOn=false;if(to==='pace')node.querySelectorAll('[data-pace]').forEach((b,i)=>{b.style.setProperty('--ink',festInk[i]);b.style.setProperty('--scene',['0% 0%','100% 33.333%','50% 33.333%','100% 66.667%'][i])});
 if(to==='setup'){$('raceRibbon').hidden=!!$('result').textContent||!!guest;$('rollIn').hidden=$('raceRibbon').hidden}
 if(!calm())node.querySelectorAll('.gpTiles button,.pitCards button,#pitChoices button').forEach((b,i)=>b.animate?.([{opacity:.3,transform:'perspective(550px) translateY(14px) rotateX(-12deg)'},{opacity:1,transform:'none'}],{duration:290,delay:Math.min(i,5)*33,fill:'backwards'}))
}
function festCanvas(canvas,w,h){
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const g=canvas.getContext('2d');g.clearRect(0,0,w,h);g.lineJoin='round';g.lineCap='round';return g
}
function festOval(g,x,y,a,b,fill,stroke,lw=2){
 g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}
}
function festPath(g,pts,col,w=0){
 g.beginPath();for(const [x,y] of pts)g.lineTo(x,y);
 if(w){g.strokeStyle=col;g.lineWidth=w;g.stroke()}else{g.closePath();g.fillStyle=col;g.fill()}
}
function festGold(g,x,w,ink='#ffae22'){
 const grad=g.createLinearGradient(x,0,x+w,0);
 ['#742c29',ink,'#ffffcf',ink,'#ae4717','#fff288'].forEach((c,i)=>grad.addColorStop(i/5,c));return grad
}
function festKart(g,d,x,y,r,angle=0){
 if(!ready)return;
 g.save();g.translate(x,y);g.rotate(angle);g.drawImage(sprites,d%4*192,(d>>2)*192,192,192,-r/2,-r/2,r,r);g.restore()
}
function festStar(g,x,y,r,c,n=5,angle=0){
 festPath(g,Array.from({length:n*2},(_,i)=>{const a=angle+i*Math.PI/n,s=r*(i%2?.43:1);return [x+s*sin(a),y-s*cos(a)]}),c)
}
function festBox(g,P,x,y,z,a,b,c,ink,top,side){
 const base=[[-a,-c],[a,-c],[a,c],[-a,c]].map(([u,v])=>P(x+u,y,z+v)),cap=base.map(([u,v])=>[u,v-b]);
 for(let i=0;i<4;i++){let j=(i+1)%4;if(base[i][0]>base[j][0])festPath(g,[base[i],base[j],cap[j],cap[i]],i%2?side:ink)}
 festPath(g,cap,top)
}
function festDisc(g,x,y,w,t){
 for(let j=-6;j<=6;j++)for(let i=0;i<16;i++){
  let a=t+i*TAU/16;if(cos(a)<0)continue;
  let r=w*Math.sqrt(1-j*j/45);g.fillStyle='hsl('+((i*22+j*10+t*50)%360)+' 94% '+(52+34*cos(a+j*.32))+'%)';
  g.fillRect(x+r*sin(a)-w*.18,y+j*w/7,w*.34,w*.13)
 }
}
function festEngine(g,n,t,ink){
 const a=.52+.52*sin(t*1.7),P=(x,y,z)=>[120+x*cos(a)-z*sin(a),157-y+.37*(z*cos(a)+x*sin(a))];
 g.save();g.translate(0,(1+n*.55)*sin(t*(17+n*5)));
 const box=(x,y,z,w,h,l,c=ink,top='#efffff',side='#354981')=>festBox(g,P,x,y,z,w,h,l,c,top,side);
 box(0,0,0,60,53,38,'#253970','#94bce0','#101944');
 for(let j=0;j<4;j++)box(0,5+j*10,0,62,5,40,'#678bc1','#d4f1ff','#3e5598');
 for(let k of [-1,1]){
  for(let j=-1;j<2;j++){let x=j*34,u=12+8*sin(13*t+j*2+k);box(x,50,k*26,11,u,9,'#b2ccff');box(x,50+u,k*26,14,8,13)}
  box(0,73,k*26,56,11,16,ink,'#fff9df','#2e3d6d');
  let [x,y]=P(62*k,42,18);
  festPath(g,[[x,y],[x+14*k,y],[x+20*k,y-26]],'#7189aa',14);
  for(let j=0;j<6;j++){
   let p=(t*(1+n*.32)+j/6)%1,X=x+k*(20+p*12),Y=y-28-p*55;
   g.globalAlpha=1-p;festOval(g,X+4*sin(j+t*4),Y,5+7*p,n<2?7+p*5:17,n?ink:'#e8faff')
  }g.globalAlpha=1
 }
 const [x,y]=P(0,29,46);festOval(g,x,y,30,28,'#081234','#caf4ff',5);
 for(let j=0;j<9;j++){let r=j*TAU/9+t*(3+n);festPath(g,[[x,y],[x+23*cos(r),y+23*sin(r)],[x+15*cos(r+.56),y+15*sin(r+.56)]],ink)}
 festOval(g,x,y,8,8,'white');
 if(n===3)for(let k of [-1,1])festPath(g,[[120+k*75,117],[120+k*98,80+8*sin(t*12)],[120+k*72,83],[120+k*93,40]],'#d4fbff',4);
 g.restore()
}
function festTile(b,t){
 const c=b.querySelector('canvas');if(!c)return;
 const g=festCanvas(c,240,220),pace=b.hasAttribute('data-pace'),n=Number(pace?b.dataset.pace:b.dataset.career?5:b.dataset.format);
 const ink=pace?festInk[n]:['#62fff3','#ffcf46','#ff629b','#bc9aff','#94fbff','#ffd751'][n];
 g.save();festOval(g,120,177,107,33,'#091939',ink,4);festOval(g,120,171,94,26,'#243776','#d3faff');
 for(let i=0;i<12;i++){let a=t+i*TAU/12;festOval(g,120+99*cos(a),177+29*sin(a),5,2,ink)}
 if(pace)festEngine(g,n,t,ink);
 else if(n===1){
  const gold=festGold(g,62,117);
  for(let k of [-1,1])festOval(g,120+k*52*cos(t),80,29*Math.abs(cos(t))+1,33,null,gold,10);
  festPath(g,[[61,45],[179,45],[169,98],[151,120],[129,130],[129,151],[154,161],[154,172],[86,172],[86,161],[111,151],[111,130],[89,120],[71,98]],gold);
  festOval(g,120,45,59,11,'#9e571e','#fff392',5);
  if(cos(t)>0)festStar(g,120+31*sin(t),86,20*cos(t),'#a84314');
  festKart(g,1,120+88*cos(t),166+20*sin(t),67)
 }else if(n===0){
  for(let j=0;j<6;j++)festPath(g,[[17,55+18*j],[70+22*sin(t*5+j),55+18*j]],j%2?'#fff':ink,3);
  festKart(g,1,145+32*cos(t*2),80,135,-.19);festKart(g,0,87+31*sin(t*2),136,168,.12)
 }else if(n===2){
  for(let i=0;i<5;i++)festPath(g,[[120,70],[120+101*sin(t*2+i),172]],i%2?ink:'#68fff6',3);
  festDisc(g,120,65,46,t);festKart(g,6,83,152,119);
  festRocket(g,54+(t%1)*145,137-(t%1)*47,-.32,ink)
 }else if(n===3){
  g.fillStyle=ink;g.fillRect(106,16,28,16);festOval(g,120,104,75,75,'#101839',ink,10);
  for(let i=0;i<12;i++)festOval(g,120+60*sin(i*TAU/12),104+60*cos(i*TAU/12),3,3,'white');
  festPath(g,[[120,104],[120+53*sin(t*4),104-53*cos(t*4)]],'#ffff91',6);
  for(let i=3;i>=0;i--){g.globalAlpha=.74/(1+i);festKart(g,4,115+53*sin(t*3)-14*i,153,118)}
 }else if(n===4){
  const tile=giants.get(0);if(tile)g.drawImage(tile,35,8,153,153);else festStar(g,120,83,66,ink,9,t);
  let u=t%1;festOval(g,115+89*u,95-60*sin(u*3.14)+70*u,14,14,'#ff981d','#fff896',4);festKart(g,2,77+32*sin(t*3),166,87)
 }else{
  for(let i=0;i<4;i++){
   let y=178-i*33,x=82+i*14;
   festPath(g,[[x-61,y],[x+7,y-74],[x+61,y]],['#4f6dd1','#717fea','#bd8aff','#fff5de'][i]);
   festPath(g,[[x+7,y-74],[x+61,y],[x+11,y]],'#333b89');
  }
  festStar(g,133,30+5*sin(t*4),25,ink);festKart(g,0,81+21*sin(t),157-12*sin(t),93)
 }
 g.restore()
}
function festRocket(g,x,y,a,ink){
 g.save();g.translate(x,y);g.rotate(a);festPath(g,[[-53,0],[-13,-5],[-13,5]],ink);festPath(g,[[-17,-8],[9,-8],[22,0],[9,8],[-17,8]],'#fff');festPath(g,[[9,-8],[23,0],[9,8]],'#ff4768');g.restore()
}

function festPlanet(g,x,y,r,t,ink){
 const grad=g.createRadialGradient(x-r*.35,y-r*.43,0,x,y,r);
 grad.addColorStop(0,'#7cffff');grad.addColorStop(.46,'#2671f1');grad.addColorStop(.9,'#231b73');grad.addColorStop(1,'#5cddff');
 festOval(g,x,y,r,r,grad,'#90ffff',2);
 g.save();g.translate(x,y);
 for(let i=-4;i<5;i++){
  const v=i*.2,w=Math.sqrt(1-v*v);
  festOval(g,0,r*v,r*w,.065*r*w,null,'#beffff66',1);
  for(let j=0;j<36;j++){
   let a=t*.43+j*TAU/36;
   if(cos(a)<0||sin(j*.8+i*.9)+sin(i*1.55-j*.47)<.55)continue;
   festOval(g,r*w*sin(a),r*v,Math.max(1,r*.115*cos(a)*w),r*.105,ink)
  }
 }
 for(let i=0;i<12;i++){
  const a=i*TAU/12+t*.43;
  if(cos(a)>0)festStar(g,.81*r*sin(a),r*.45*sin(i*9),5,'white')
 }
 g.restore()
}
function festVenue(t){
 const c=$('pitScene'),g=festCanvas(c,800,400),battle=mode%2,cup=!battle&&raceFormat===1,
 id=battle?venueChoice:val('track')+(cup?Math.floor(t/5)%4:0),ink=battle?siteInk[id]:sentinels[id][1];
 if(festChoice!==id){festChoice=id;if(!battle)loadGiant(id)}
 let u=calm()?1:ease01(Math.min(1,(cup?festAge()%5:festAge())*1.5)),a=t*.29+.82+(1-u)*.65;
 g.fillStyle='#091334';g.fillRect(0,0,800,400);
 if(bg.naturalWidth){let i=battle?[8,6,4,1,2,11][id]:id,w=bg.naturalWidth/3,h=bg.naturalHeight/4;g.globalAlpha=.38;g.drawImage(bg,i%3*w,Math.floor(i/3)*h,w,h,0,0,800,400);g.globalAlpha=1}
 for(let i=0;i<45;i++)festStar(g,(i*127.8)%800,(i*67.2)%400,1.9+sin(t*3+i),'#faffff',4);
 if(race3D.salon.venue(c,id,battle,t,u,ink)){
  if(!battle){
   festCaption(g,(cup?'R'+(id%4+1)+'  /  ':'')+(bonusNames[bonusRun]||courses[id]),'↕ '+festRoutes[id].high+' m   ·   '+sentinels[id][0],ink)
  }else festCaption(g,grounds[id],id?worldStyles[id][0]:eventsGP[ruleChoice]+'   •   '+['Rocket','Mortar','Burner'][Math.floor(t)%3],ink);
  return
 }
 festCaption(g,battle?grounds[id]:courses[id],'3D preview unavailable',ink)
}
function festCaption(g,title,info,ink){
 g.fillStyle='#070d29df';g.fillRect(0,350,800,50);g.fillStyle=ink;g.font='italic 1000 26px system-ui';g.fillText(title,18,383,360);
 g.textAlign='right';g.fillStyle='white';g.font='bold 22px system-ui';g.fillText(info,783,383,395);g.textAlign='left'
}
function festStage(g,w,h,d,b,rx,cy,ink){
 const p=b*Math.PI;
 g.save();g.globalAlpha=.78;
 for(let k of [-1,1]){
  for(let j=0;j<10;j++){
   const x=w*.5+k*w*(.18+.033*j),y=h*.58+h*.028*cos(p*2+j);
   festPath(g,[[x-6,y-9],[x,y+5],[x+8,y-9]],ink,3);festOval(g,x,y,4,4,'#fff')
  }
  let x=w*.5+k*rx*1.34,y=cy-h*.06+5*sin(p*2),r=Math.min(w*.048,h*.097);
  for(let q of [-1,1]){
   festPath(g,[[x,y-r*.6],[x+q*r*.87,y-r*(.88+q*cos(p))]],ink,r*.25);
   festPath(g,[[x,y],[x+q*r*.56,y+r*(.53+.24*q*sin(p))]],'#8cb8ff',r*.27)
  }
  festOval(g,x,y-r*.43,.49*r,.66*r,'#302b67',ink);
  paintedDriver(g,(d+(k<0?1:7))%8,x+r*.28*cos(p),y-r*1.35,r*.82)
 }
 for(let i=0;i<15;i++){
  let x=(i*137.5+w*.06*sin(p/4+i)+w)%w,y=h*(1-(i*.61+b/8)%1),r=4+2*cos(i+p);
  if(d===1||d===4)festOval(g,x,y,r,r,null,ink);
  else if(d===3||d===5)for(let k=0;k<4;k++)festOval(g,x+r*cos(k*1.57),y+r*sin(k*1.57),r*.66,r*.66,ink);
  else festStar(g,x,y,r,ink,[5,6,4,4,6,4,7,3][d],p/4+i)
 }
 g.restore()
}

function festGarage(t){
 const g=festCanvas($('workshop'),720,420),ink=enamel[highlight],u=ease01(Math.min(1,festAge()*1.32)),kit=garageKit(highlight);
 g.fillStyle='#071330bb';g.fillRect(0,0,720,420);
 for(let i=0;i<14;i++){
  festPath(g,[[360,176],[i*102-296,423]],'#789aff68',1);
  const y=188+i*i*1.7;festPath(g,[[0,y],[720,y]],'#729fff55',2)
 }
 if(!$("podium").classList.contains("depthBay")){ festOval(g,360,337,307,57,'#17274d',ink,6);festOval(g,360,330,300,56,'#273a6b','#c5f9ff',2);
 for(let i=0;i<30;i++){let a=i*TAU/30+yaw;festOval(g,360+288*cos(a),331+51*sin(a),9,3,i%3?ink:'#fff')}
 for(let k of [-1,1]){
  const x=360+k*325,w=360*(1-u);
  if(w>0){g.fillStyle='#203475';g.fillRect(k<0?0:720-w,0,w,311);for(let j=0;j<8;j++)festPath(g,[[k<0?0:720,40*j],[k<0?w:720-w,40*j]],'#081737',6)}
  const p=[[x,4],[x-k*63,69+40*(1-u)],[x-k*(33+161*(1-u)),122+(1-u)*94]];
  for(let [col,l] of [['#030e28',34],['#809ac6',25],[ink,7]])festPath(g,p,col,l);
  for(let [X,Y] of p)festOval(g,X,Y,17,17,'#122243',ink,5);
  let [X,Y]=p[2];festPath(g,[[X-20,Y+42],[X-25,Y+18],[X,Y],[X+25,Y+18],[X+20,Y+42]],'#e3efff',8);
  let light=g.createLinearGradient(0,0,0,339);light.addColorStop(0,'#b5f3ff55');light.addColorStop(1,'#9fffff00');
  festPath(g,[[x,0],[x-k*300,339],[x+k*66,339]],light);
  for(let j=0;j<7;j++){
   let v=(j/7+t*1.8)%1;
   g.globalAlpha=.62*(1-v)*Math.max(0,cos(yaw));
   let X=360-151*sin(yaw)+k*(38+v*15),Y=280-50*v;
   if(kit.jet)festStar(g,X,Y,9+v*11,['',ink,'#ffed72','#68fffe'][kit.jet],5,t);
   else festOval(g,X,Y,9+12*v,8+12*v,'#a9d9f9')
  }g.globalAlpha=1;
  let f=lim(-cos(yaw),0,1);
  if(f){g.globalAlpha=f;let x=360+145*sin(yaw)+k*62;festPath(g,[[x,276],[x+k*70+77,420],[x+k*70-77,420]],'#fffed848');festOval(g,x,279,20,10,'#fff9d1');g.globalAlpha=1}
 }}
 g.save();g.translate(0,667);g.scale(1,-1);g.globalAlpha=.24;g.drawImage($('podium'),0,0,720,420);g.restore();
 const speed=gpBattleStats?(37+highlight*.65)/MPH:cruise(highlight)/MPH,v=Math.min(1,festAge()*1.4),a=3.1+v*3.2*(speed/(gpBattleStats?93:360));
 festOval(g,93,102,61,61,'#081432cb',ink,3);
 for(let i=0;i<=16;i++){let b=Math.PI*(1+i/16);festPath(g,[[93+47*cos(b),102+47*sin(b)],[93+55*cos(b),102+55*sin(b)]],i>13?'#ff4f70':ink,3)}
 festPath(g,[[93,102],[93+45*cos(a),102+45*sin(a)]],'#fff',4);
 g.textAlign='center';g.fillStyle='white';g.font='italic 900 19px system-ui';g.fillText(Math.round(v*speed)+' MPH',93,133)
}
function festReady(t){
 const c=$('rollIn'),g=festCanvas(c,480,270),j=val('car'),d=val('driver'),u=lim(festAge()/1.12,0,1);
 const spin=3.1+TAU*ease01(lim(festAge()/3.3,0,1))+.28*sin(t*1.7);
 if(!race3D.studio(c,j,spin,d,0,1-u))return;
 if(u>.65){g.globalCompositeOperation='destination-over';for(let k of [-1,1])festPath(g,[[240+k*47,168],[240+k*208,264],[240+k*31,264]],'#ffffca66');g.globalCompositeOperation='source-over'}
}
function festTitle(c,t){
 const w=gpSmall?576:960,g=festCanvas(c,w,w*9/16);
 g.save();g.scale(w/800,w/800);
 g.fillStyle='#1c3576';g.fillRect(0,0,800,450);
 if(bg.complete&&bg.naturalWidth)g.drawImage(bg,0,0,bg.naturalWidth/3,bg.naturalHeight/4,0,0,800,450);
 g.fillStyle='#0c164770';g.fillRect(0,0,800,450);
 const shown=race3D.salon.trailer(c,t);g.restore();return shown
}
function festFrame(now){
 if(document.hidden||active||!$('play').hidden||gridLoad||arming||!['title','events','pace','home','fleet','setup','venue'].includes(panel))return;
 if(festLast&&now-festLast<230)festGap=lim(festGap*.91+(now-festLast)*.09,16,90);festLast=now;
 const quiet=calm(),age=festAge(),gap=panel==='title'&&gpSmall?Math.max(42,festGap*1.25):panel==='setup'||panel==='fleet'?Math.max(32,festGap*1.25):Math.max(30,festGap*1.22);
 if(festDraw>=0&&(now-festDraw<gap||quiet&&now-festDraw<1200))return;
 festDraw=now;const t=quiet?1.68:now*.001;
 if(panel==='title'){
  const c=$('pitDemo');
  if(quiet||now<titleRetry){c.hidden=true;return}
  // Keep the poster until the first complete frame. Never toggle it between laps.
  try{c.hidden=!festTitle(c,age)}
  catch(err){
   c.hidden=true;titleRetry=now+2000;c.width=c.width;
   console.warn('Title animation unavailable',err)
  }
 }else if(panel==='venue')festVenue(quiet?0:age);
 else if(panel==='setup'){if(!$('rollIn').hidden&&!guest&&!$('result').textContent)festReady(age)}
 else if(panel==='fleet')festGarage(t);
 else{
  const wave=quiet?0:Math.pow((1+cos(TAU*danceBeat(t)))/2,3);
  $(panel+'Panel').style.setProperty('--pulse',wave.toFixed(2));
  const trays=$(panel+"Panel").querySelectorAll(panel==="home"?"[data-play]":".gpTiles button");if(race3D.salon.cards(trays,t,panel==="home"))return;
  if(panel==='home')document.querySelectorAll('[data-play] canvas').forEach((c,i)=>{
   const g=festCanvas(c,384,240);if(i)festKart(g,1,106,106-7*wave,194,-.14);festKart(g,i?0:val('driver'),i?251:219,119-6*wave,249,.05*sin(t*3))
  });
  else $(panel+'Panel').querySelectorAll('.gpTiles button').forEach((b,i)=>festTile(b,t+i*.27))
 }
}

$('podium').insertAdjacentHTML('beforebegin','<canvas id="workshop" aria-hidden="true"></canvas>');
$('podium').setAttribute('aria-label','Drag to rotate the vehicle');
$('garage').insertAdjacentHTML('afterend','<canvas id="rollIn" width="480" height="270" aria-hidden="true"></canvas><div id="raceRibbon"></div>');
$('leagueRules').insertAdjacentHTML('beforeend','<div id="festRules" role="group" aria-label="Choose battle rules"></div>');
eventsGP.forEach((name,i)=>{
 let b=document.createElement('button');b.innerHTML='<i aria-hidden="true">'+['✹','◆','♛','⚑','▲','✦','♜'][i]+'</i> '+name;
 b.onclick=()=>{$('leagueMode').selectedIndex=i;$('leagueMode').dispatchEvent(new Event('change'));festRules()};
 $('festRules').append(b)
});
function festRules(){
 Array.from($('festRules').children).forEach((b,i)=>{b.disabled=i===6&&mode!==1;b.setAttribute('aria-pressed',ruleChoice===i)});
 festDraw=-1
}
$('leagueMode').addEventListener('change',festRules);
$('menu').addEventListener('click',e=>{
 let b=e.target.closest('button,summary');if(!b||active||!wantEffects)return;
 if(b.hasAttribute('data-pace'))festSound('ready',Number(b.dataset.pace)+1);
 else if(b.closest('#samples')||['leftCar','rightCar','spin'].includes(b.id))return;
 else if(b.id==='gpConfirm'||b.id==='take'||b.id==='start')festSound('go',b.id==='gpConfirm'?-1:val('car'));
 else if(b.hasAttribute('data-back'))festSound('land');
 else if(b.closest('#pitChoices'))festSound('wing');
 else if(b.closest('#festRules'))festSound('targetLock');
 else if(b.hasAttribute('data-format'))festSound(['pad','finish','targetLock','loop','block','ready'][b.dataset.career?5:+b.dataset.format]);
 else if(!['opt','sound','garageSound','listen'].includes(b.id))festSound('tick')
},true);
let festHover=0;
function festFocus(e){
 const b=e.target.closest?.('.gpTiles button,.pitCards button,#pitChoices button,#gpRoster button,#festRules button');
 if(!b||!musicLobby||performance.now()-festHover<135||(e.relatedTarget?.nodeType&&b.contains(e.relatedTarget)))return;
 festHover=performance.now();festSound('tick',b.hasAttribute('data-pace')?+b.dataset.pace:-1)
}
$('menu').addEventListener('focusin',festFocus);
$('menu').addEventListener('pointerover',e=>{if(e.pointerType==='mouse')festFocus(e)});
$('atelier').addEventListener('change',()=>{festSound('ready',highlight);festDraw=-1});
function festCelebrate(d,pose){
 if(!festWin||calm())return pose;
 let f=lim((performance.now()-festWin)/520,0,1),k=d%2?1:-1;
 if(f>=1)return pose;
 const u=ease01(f*3);pose.root[1]+=.29*sin(f*Math.PI);pose.roll+=k*u*.17;
 pose.nod-=.23*u;pose.yaw+=.28*u*k;
 for(const arm of pose.limbs)if(arm.k===k||d===5||d===3){
  let a=2.48+.4*sin(f*13+d);arm.upper=[arm.k*sin(a),-cos(a),0];arm.lower=[.24*arm.k,.95,.2]
 }return pose
}
function festArrival(){
 const orbit=$('gpOrbit');cancelDriverConfirm();
 if(!calm()){
  orbit.animate?.([{clipPath:'inset(0 48% round 24px)'},{clipPath:'inset(0 0 round 20px)'}],{duration:310,easing:'ease-out'});
  $('gpBio').animate?.([{opacity:.3,transform:'translateX(22px)'},{opacity:1,transform:'none'}],{duration:260})
 }
}
function festPick(){
 festAt=performance.now();festDraw=-1;
 if(panel!=='fleet')return;
 festSound('ready',highlight);
 if(!calm())$('podium').animate?.([{transform:'translateY(43%) scale(.76)',opacity:0},{transform:'translateY(-2%) scale(1.02)',opacity:1,offset:.81},{transform:'none',opacity:1}],{duration:520,easing:'ease-out'})
}
$('podium').onpointerdown=e=>{
 if(!e.isPrimary)return;
 festDown=[e.pointerId,e.clientX,yaw];gpCapture(e.currentTarget,e)
};
$('podium').onpointermove=e=>{
 if(festDown?.[0]!==e.pointerId)return;
 let delta=e.clientX-festDown[1];if(Math.abs(delta)<3)return;
 spinOn=false;$('spin').textContent='Rotate vehicle';yaw=festDown[2]+TAU*delta/Math.max(110,e.target.clientWidth*.81);redrawStudio();festDraw=-1
};
$('podium').onpointerup=$('podium').onpointercancel=$('podium').onlostpointercapture=()=>festDown=null;


$('titlePanel').onclick=e=>{if(!e.target.closest('button,a'))$('enter').click()};
$('enter').innerHTML=gpInvited?'Choose driver · '+gpInviteCode.toUpperCase():'Tap to start <span aria-hidden="true">›</span>';
let pitPad='',pitHold=0,padScreen='',padBlocked=false,padAction='';
document.addEventListener('pointerdown',()=>document.body.classList.remove('padFocus'),true);
function saveGrid(){
 tour.pick={...choice(),track:val('track')};persistTour()
}
// Preload the existing credited Neon Crossing loop independently of course previews.
const clubMusic=new Audio();
clubMusic.loop=true;clubMusic.preload=gpSmall?'none':'auto';clubMusic.src='assets/gp-music/9.mp3';
let clubRequest=0,clubWaiting=false,clubTimer=0;
const clubAllowed=()=>musicLobby&&wantMusic&&!active&&!arming&&!gridLoad&&!musicOn&&!document.hidden;
function stopClubMusic(){
 ++clubRequest;clubWaiting=false;clearTimeout(clubTimer);clubMusic.pause();pitMixer.fadeIntro()
}
function clubBackup(){
 if(clubAllowed()&&(clubMusic.paused||clubMusic.readyState<3))pitMixer.gridIntro()
}
clubMusic.addEventListener('playing',()=>{
 if(!clubAllowed()){clubMusic.pause();return}
 clearTimeout(clubTimer);pitMixer.fadeIntro()
});
clubMusic.addEventListener('waiting',()=>{
 clearTimeout(clubTimer);clubTimer=setTimeout(clubBackup,500)
});
clubMusic.addEventListener('error',clubBackup);
function lobbySong(){
 if(active||arming||gridLoad||musicOn)return;
 if(!clubAllowed()){stopClubMusic();return}
 const volume=Number($('musicVolume').value)/100;
 clubMusic.volume=volume;music.volume=volume;pitMixer.introLevel(volume);
 if(clubWaiting||!clubMusic.paused)return;
 const request=++clubRequest;clubWaiting=true;
 clearTimeout(clubTimer);clubTimer=setTimeout(clubBackup,600);
 Promise.resolve(clubMusic.play()).catch(()=>{if(request===clubRequest)clubBackup()}).finally(()=>{if(request===clubRequest)clubWaiting=false})
}
document.addEventListener('visibilitychange',lobbySong);
window.addEventListener('pagehide',stopClubMusic);
window.addEventListener('pageshow',lobbySong);
$('musicVolume').addEventListener('input',lobbySong);
document.querySelectorAll('[data-play]').forEach(b=>b.onclick=()=>{mode=Number(b.dataset.play)*2;openPanel('events')});
$('pitRecords').onclick=()=>openPanel('records');
$('pitShop').onclick=()=>{garageOnly=true;gpBattleStats=false;openPanel('fleet')};
$('pitQuick').onclick=()=>{careerRun=false;bonusRun=maskedPilot=mode=raceFormat=0;configure();openPanel('setup')};
$('pitMenu').onclick=()=>{
 if(peer||pending)exit('');
 nextHeat=false;clearStandings();
 const home=trail.slice(0,menuIndex).findIndex(entry=>entry?.panel==='home');
 if(gpHistory&&menuIndex>0){returnHome=home<0;history.go(Math.max(0,home)-menuIndex);return}
 menuIndex=Math.max(0,home);openPanel('home',home<0)
};
$('pitReady').onclick=()=>{saveGrid();configure();openPanel('setup')};
function lineup(){
 const el=$('pitLine');el.replaceChildren();
 if($('result').textContent)return;
 const title=document.createElement('strong');
 title.textContent=names[val('driver')]+'  /  '+cars[val('car')]+'    ·    '+(guest?'Host sets the rules':raceFormat===4?'Practice':raceFormat===3?'Time Trial':['Rookie','Sport','Pro','Champion'][val('level')]+' bots');
 el.append(title);
 if(raceFormat>=3||guest)return;
 for(let i=0;i<12;i++){
  const d=i===0?val('driver'):grid[i]?.d??i%8,b=document.createElement('span');
  b.style.setProperty('--chip',cast[d].trim);b.textContent=String(i+1).padStart(2,'0')+'  '+names[d]+(!i?' ★':grid[i]?' •':'');el.append(b)
 }
}
function pitBadge(key){let n=tour.ribbons?.[key];return ['★ Gold','★ Silver','★ Bronze'][n]||''}
function venues(){
 const bowl=mode%2,cup=raceFormat===1,step=cup?4:1,items=bowl?grounds:cup?cups:[...courses,...(mode===0&&raceFormat===0?bonusNames.slice(1,1+Math.min(2,tour.career||0)):[])];
 const list=$('pitChoices');list.replaceChildren();
 $('venueTitle').textContent=bowl?'Battle arena':cup?'Choose a cup':'Choose a circuit';
 list.className=bowl?'courses':cup?'series':'courses';
 $('leagueRules').hidden=!bowl;$('leagueMode').options[6].disabled=mode!==1;if(mode!==1&&ruleChoice===6)ruleChoice=0;
 $('leagueMode').selectedIndex=ruleChoice;$('leagueGoal').textContent=rulesGP[ruleChoice];festRules();
 function choose(i){
  if(bowl){venueChoice=i;preview()}else{bonusRun=i>=12?i-11:0;$('track').selectedIndex=bonusRun?[4,6][bonusRun-1]:i*step;$('track').dispatchEvent(new Event('change'))}
  saveGrid();festChoice=-1;festDraw=-1;festAt=performance.now();
  Array.from(list.children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  const b=list.children[i];list.scrollLeft=b.offsetLeft-(list.clientWidth-b.offsetWidth)/2;
  $('pitReady').textContent=(bowl?'Review battle':raceFormat===4?'Review practice':raceFormat===3?'Review time trial':'Review grid')+'  →'
 }
 items.forEach((name,i)=>{
  const n=bowl?[8,6,4,1,2,11][i]:i>=12?[4,6][i-12]:i*step,b=document.createElement('button');
  b.style.setProperty('--scene',n%3*50+'% '+Math.floor(n/3)*100/3+'%');
  const best=tour.times[(raceFormat===3?'trial':'race')+n];
  b.innerHTML='<small>'+(bowl?'05 MIN':cup?'CUP 0'+(i+1):i>=12?'MIRROR':'TRACK '+String(i+1).padStart(2,'0'))+'</small><strong>'+name+'</strong><span>'+(pitBadge(bowl?'arena'+i:cup?'cup'+i:i>=12?'bonus'+(i-11):'track'+n)||'')+' '+(bowl?courtTips[i]:cup?'4 races':best?'PB '+clockTime(best):(meters[n]/1609.344).toFixed(2)+' mi')+'</span>';
  if(careerRun&&cup&&i!==Math.min(2,tour.career||0))b.disabled=true;
  b.onclick=()=>choose(i);list.append(b)
 });
 choose(bowl?venueChoice:careerRun&&cup?Math.min(2,tour.career||0):bonusRun&&items.length>11+bonusRun?11+bonusRun:Math.floor(val('track')/step))
}
function clubPanel(to){
 festPanel(to);if(to==='setup')$('raceRibbon').textContent=mode%2?'READY TO BATTLE!':'READY TO RACE!';
 $('pitDemo').hidden=true;
 if(to!=='options'&&to!=='setup'){nextHeat=false;clearStandings()}
 if(to==='home'||to==='drivers')garageOnly=false;
 if(to==='drivers')gpLast=0;
 
 if(to==='home'||to==='events')gpInvited=false;
 if(to==='title'){ $('enter').innerHTML=gpInvited?'Choose driver · '+gpInviteCode.toUpperCase():'Tap to start <span aria-hidden="true">›</span>';musicLobby=false;stopClubMusic();lastTrackTime=trackOffset=lastBeat=lastBeatTime=0;if(clubMusic.readyState)clubMusic.currentTime=0}
 if(to==='home')$('pitQuick').textContent='Quick play   ›   '+names[val('driver')]+'  ·  '+courses[val('track')];
 if(to==='records'){clubSummary();trophyCase()}
 if(to==='setup'||to==='venue'){
  if(to==='venue'){$('pitMap').append($('gpPreview'));$('pitRoute').append($('route'));venues()}
  else{
   $('fields').after($('route'),$('gpPreview'));lineup();
   if(!active&&!guest&&!$('result').textContent){preview();gridAssets(selectedSong()).catch(()=>{})}
   if(nextHeat&&wantMusic)try{prepareSong(selectedSong())}catch(err){gpAudioFallback(err)}
  }
 }
 const skipPace=to!=='events'&&(careerRun||raceFormat>=3);
 const steps=gpInvited?['drivers','fleet']:['events',...(skipPace&&to!=='events'?[]:['pace']),'drivers','fleet','venue'];
 const bar=$(to+'Panel').querySelector('.gpTop,.fleetTop'),idx=steps.indexOf(to);
 if(bar){
  bar.querySelector('b')?.remove();
  if(idx>=0){
   const solo=garageOnly&&to==='fleet';
   bar.querySelector('[data-back]').textContent='← '+(solo?'Home':({events:'Home',pace:'Modes',drivers:gpInvited?'Title':skipPace?'Modes':'Difficulty',fleet:'Drivers',venue:'Vehicles'})[to]);
   bar.querySelector('small').innerHTML=solo?'GARAGE':steps.map((s,i)=>'<span class="'+(idx===i?'now':i<idx?'done':'')+'"><i>0'+(i+1)+'</i> '+({events:'Mode',pace:'Difficulty',drivers:'Driver',fleet:'Vehicle',venue:'Venue'})[s]+'</span>').join('')
  }
 }
 if(to==='setup'&&!$('result').textContent)$('eventName').textContent=(mode>=2?'Multiplayer  /  ':'')+(careerRun?'Career · '+cups[Math.min(2,tour.career||0)]:mode%2?grounds[venueChoice]+' · '+eventsGP[ruleChoice]:['Single Race','Grand Prix','','Time Trial','Practice'][raceFormat]);
 
 if(to==='fleet'&&garageOnly)$('take').textContent='Save vehicle';
 try{lobbySong()}catch(err){gpAudioFallback(err)}
}

















































// Move by the rows actually shown, including the compact phone grid.
function pitMove(nodes,current,key){
 const sign=key==='left'||key==='up'?-1:1;
 const i=nodes.indexOf(current);
 if(i<0)return nodes[0];
 if(key==='up'||key==='down'){
   const row=current.closest('.gpTiles,.pitCards,.pitLinks,.padDigits');
   if(row){
     const cards=nodes.filter(n=>row.contains(n));
     const next=cards.filter(n=>sign*(n.offsetTop-current.offsetTop)>4)
       .sort((a,b)=>sign*(a.offsetTop-b.offsetTop)||Math.abs(a.offsetLeft-current.offsetLeft)-Math.abs(b.offsetLeft-current.offsetLeft));
     if(next.length)return next[0];
     const edge=sign<0?cards[0]:cards[cards.length-1];
     return nodes[(nodes.indexOf(edge)+sign+nodes.length)%nodes.length]
   }
 }
 return nodes[(i+sign+nodes.length)%nodes.length]
}
function pitAdjust(node,key){
 const dir=key==='left'?-1:1;
 if(node.tagName==='SELECT'){
   const count=node.options.length;
   for(let j=1;j<=count;j++){
     const i=(node.selectedIndex+dir*j+count)%count,opt=node.options[i];
     if(opt.disabled||opt.hidden)continue;
     if(i!==node.selectedIndex){node.selectedIndex=i;node.dispatchEvent(new Event('change',{bubbles:true}))}
     break
   }
   return true
 }
 if(node.type==='range'&&key!=='go'){
   const step=Number(node.step)||1,n=Math.max(1,Math.round(((Number(node.max)||100)-Number(node.min||0))/step/30));
   if(dir<0)node.stepDown(n);else node.stepUp(n);
   for(const name of ['input','change'])node.dispatchEvent(new Event(name,{bubbles:true}));
   return true
 }
 return false
}
function pitControls(root){
 return [...root.querySelectorAll('button:enabled,summary,select:enabled,input:enabled')].filter(b=>b.tabIndex>=0&&b.getClientRects().length&&!b.closest('[aria-hidden=true],#gpOrbit,#gpRoster,#samples,#gpPrev,#gpNext,#leftCar,#rightCar'))
}
function pitDefault(nodes){
 const byId={title:'enter',drivers:'gpConfirm',fleet:'take',venue:'pitReady',setup:$('start').disabled?(guest||pending?'':gpInvited?'join':'host'):'start',options:'gpPads'};
 const id=byId[panel];
 return nodes.find(n=>id&&(n.id===id||n.parentElement?.id===id))||
   nodes.find(n=>n.matches('[data-play],[data-format],[data-pace][aria-pressed=true]'))||
   nodes.find(n=>!n.hasAttribute('data-back'))||nodes[0]
}
function pitFocus(n){
 if(!n)return;
 n.focus({preventScroll:true});
 n.scrollIntoView?.({block:'nearest',inline:'nearest',behavior:'instant'})
}
function pitNav(key){
 if(active||gridLoad||arming)return;
 const dialog=document.querySelector('dialog[open]'),root=dialog||$(panel+'Panel');
 if(root.hidden)return;
 if(key==='back'){if(dialog||panel!=='title')back();return}
 if(confirmTimer&&!dialog)return;
 const nodes=pitControls(root);
 if(!nodes.length)return;
 const focus=nodes.includes(document.activeElement)?document.activeElement:dialog?nodes[0]:pitDefault(nodes);
 const side=key==='left'||key==='right',dir=key==='left'?-1:1;
 if((side||key==='go')&&pitAdjust(focus,key))return;
 if(side&&dialog&&dialog.id!=='padRoom'){
   const arrow=dialog.querySelector(dir<0?'#suitPrev,header button:first-child':'#suitNext,header button:last-child');
   if(arrow)return arrow.click()
 }
 if(side&&!dialog){
   if(panel==='drivers'){gpSelect(val('driver')+dir);return pitFocus($('gpConfirm'))}
   if(panel==='fleet'){pick(highlight+dir);return pitFocus($('take'))}
   if(panel==='venue'&&(focus.id==='pitReady'||focus.closest('#pitChoices,#festRules'))){
     const rules=focus.closest('#festRules'),group=rules||$('pitChoices');
     const cards=nodes.filter(n=>group.contains(n));
     if(!cards.length)return;
     const index=cards.findIndex(n=>n.getAttribute('aria-pressed')==='true');
     const next=cards[(index+dir+cards.length)%cards.length];
     next.click();return pitFocus(next)
   }
 }
 if(key==='go'){
   if(focus.id==='code')return pitRoomCode();
   if(focus.closest('#pitChoices')){if(focus.getAttribute('aria-pressed')!=='true')focus.click();return $('pitReady').click()}
   if(focus.closest('#festRules')){focus.click();return pitFocus($('pitReady'))}
   if(focus.id==='leave'&&document.activeElement!==focus)return pitFocus(focus);
   return focus.click()
 }
 if(panel==='venue'&&!dialog&&focus.closest('#pitChoices')&&!side){
   const rule=nodes.find(n=>n.closest('#festRules')&&n.getAttribute('aria-pressed')==='true');
   return pitFocus(key==='up'&&rule?rule:$('pitReady'))
 }
 const target=pitMove(nodes,focus,key);
 if(target.closest('#pitChoices')&&!dialog){
   const selected=nodes.find(n=>n.closest('#pitChoices')&&n.getAttribute('aria-pressed')==='true');
   if(selected&&!focus.closest('#pitChoices'))return pitFocus(selected);
   target.click()
 }
 pitFocus(target)
}
function pitRoomCode(){
 let box=$('padRoom');
 if(!box){
   box=document.createElement('dialog');box.id='padRoom';
   box.innerHTML='<strong>Room code</strong><output></output><div class="padDigits"></div><button>Delete</button><button>Done</button>';
   $('setupPanel').append(box);
   for(const digit of '0123456789ABCDEF'){
     const b=document.createElement('button');b.textContent=digit;
     b.onclick=()=>{if(box.dataset.code.length<8)box.dataset.code+=digit;paint()};
     box.querySelector('div').append(b)
   }
   box.children[3].onclick=()=>{box.dataset.code=box.dataset.code.slice(0,-1);paint()};
   box.children[4].onclick=()=>{$('code').value=box.dataset.code;gpCloseDialog(box);pitFocus($('join'))}
 }
 function paint(){
   box.querySelector('output').textContent=box.dataset.code.padEnd(8,'–');
   box.children[4].disabled=box.dataset.code.length!==8
 }
 box.dataset.code=$('code').value.toUpperCase().replace(/[^0-9A-F]/g,'').slice(0,8);
 paint();gpOpenDialog(box);pitFocus(box.querySelector('button'))
}
window.addEventListener('keydown',e=>{
 if(active||e.defaultPrevented||e.altKey||e.ctrlKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||document.querySelector('dialog[open]'))return;
 if(e.key.startsWith('Arrow')){e.preventDefault();pitNav(e.key.slice(5).toLowerCase())}
 if(e.key==='Enter'&&!e.target.closest('button,summary,a')&&!e.repeat){e.preventDefault();pitNav('go')}
});
$('padSelect').onchange=()=>{padChoice=$('padSelect').value;padChoose(padDevices())};
try{const z=Number(localStorage.getItem('gp.padZone'));if([.08,.13,.22].includes(z)){$('padZone').value=z;padZone=z}}catch{}
$('padZone').onchange=()=>{padZone=Number($('padZone').value);try{localStorage.setItem('gp.padZone',padZone)}catch{}};
$('padMap').onclick=()=>{
 if(padLearn){padEnd('Mapping cancelled.');return}
 const p=padChoose(padDevices());if(!p)return;
 padLearn={base:Array.from(p.axes),map:{...padMap},i:-1,ready:false};
 $('padMap').textContent='Cancel';$('padSkip').hidden=false;padLearnNext()
};
$('padSkip').onclick=()=>padLearnNext();
$('padReset').onclick=()=>{padMap={};padStore();padEnd('Default layout restored.')};
window.addEventListener('gamepaddisconnected',e=>{
 if(e.gamepad.index!==padIndex)return;
 padEnd('Controller disconnected.');padIndex=-1;padIdentity='';padMap={};padPauseHeld=false;
 clear();if(active&&!peer&&!paused&&!gridLoad&&!replay)pauseRace(true)
});
function padNavigate(now){
 const {list,p,sample}=padPoll(now);
 if(!active)padStatus(list,p,sample,now);
 if(!sample){if(padScreen)document.body.classList.remove('padFocus');pitPad=padScreen=padAction='';padPauseHeld=false;return}
 const {press,x,y}=sample;
 const start=press(9),toggle=start&&!padPauseHeld;padPauseHeld=start;
 const go=press(0),cancel=press(1),action=go?'go':cancel?'back':'';
 const fresh=action&&!padAction;padAction=action;
 const past=(axis,dir)=>axis>(pitPad===dir ? .42 : .6);
 const horizontal=Math.abs(x)>Math.abs(y)+(pitPad==='up'||pitPad==='down' ? .12 : pitPad==='left'||pitPad==='right' ? -.12 : 0);
 const direction=press(12)?'up':press(13)?'down':press(14)?'left':press(15)?'right':
   horizontal?(past(-x,'left')?'left':past(x,'right')?'right':''):(past(-y,'up')?'up':past(y,'down')?'down':'');
 const screen=active?(replay?'film':photo?'photo':paused?'pause':'drive'):panel+(document.querySelector('dialog[open]')?'/dialog':'');
 if(screen!==padScreen){
   padBlocked=!!padScreen&&!!direction;
   padScreen=screen;pitPad='';
   if(!active&&document.body.classList.contains('padFocus')&&!document.querySelector('dialog[open]')){
     const nodes=pitControls($(panel+'Panel'));
     if(!nodes.includes(document.activeElement)&&!(panel==='setup'&&(guest||pending)))pitFocus(pitDefault(nodes))
   }
 }
 if(!direction)padBlocked=false;
 if(action&&direction)padBlocked=true;
 const key=action||(padBlocked?'':direction);
 const hit=action?fresh:key&&(key!==pitPad||now>=pitHold);
 if(hit)pitHold=now+(key===pitPad?165:355);
 pitPad=key;
 if(padLearn){if(panel!=='options'||!$('gpPads').open)padEnd('Mapping cancelled.');else padCapture(p);return}
 if(arming||gridLoad||pausedInput)return;
 if(active&&peer)return;
 if(active&&!paused&&!replay&&!toggle)return;
 if(hit||toggle)document.body.classList.add('padFocus');
 if(!active){if(hit)pitNav(key);else if(toggle&&panel==='title')$('enter').click();return}
 if(replay){if(toggle||hit&&key==='back')$('gpSkip').click();else if(hit&&key==='go')$('filmToggle').click();return}
 if(toggle||paused&&hit&&key==='back'){pauseRace(!paused);if(paused)pitFocus($('snap'));return}
 if(!paused||!hit)return;
 const nodes=pitControls($(photo?'lensTools':'gpBreak'));
 if(!nodes.length)return;
 const focus=nodes.includes(document.activeElement)?document.activeElement:nodes[0];
 if((key==='left'||key==='right'||key==='go')&&pitAdjust(focus,key))return;
 if(key==='go'){const wasPhoto=!!photo;focus.click();if(photo&&!wasPhoto)pitFocus(pitControls($('lensTools'))[0]);else if(wasPhoto&&!photo)pitFocus($('snap'))}
 else pitFocus(pitMove(nodes,focus,key))
}
function pitLoop(now){
 requestAnimationFrame(pitLoop);
 if(document.hidden)return;
 padNavigate(now);
 if(active||arming||gridLoad)return;
 festFrame(now);










}
if(tour.pick)for(const [key,id] of [['driver','d'],['car','c'],['track','track']]){
 let n=tour.pick[id];if(Number.isInteger(n)&&n>=0&&n<$(key).options.length)$(key).selectedIndex=n
}
requestAnimationFrame(pitLoop);

$('enter').onclick=()=>{
 if(panel!=='title')return;
 try{
  if(gpInvited){mode=gpParams.get('event')==='battle'?3:2;gpBattleStats=mode===3;raceFormat=0;openPanel('drivers')}
  else openPanel('home')
 }catch(err){
  console.error('Start failed',err);
  window.gpLoadIssue?.('Start · '+String(err.message||err).slice(0,110));return
 }
 musicLobby=true;
 try{if(wantEffects||wantMusic)pitMixer.primeAudio(wantEffects);lobbySong()}catch(err){console.warn('Menu audio unavailable',err)}
 if(!gpSmall){loadDrivers();window.gpWarmMotors?.().catch(()=>{})}};$('opt').onclick=()=>openPanel('options');
document.querySelectorAll('[data-options]').forEach(b=>b.onclick=()=>openPanel('options'));document.querySelectorAll('[data-back]').forEach(b=>b.onclick=back);

$('switchRoom').onclick=()=>{mode=mode===2?3:2;configure()};
$('eventMode').addEventListener('change',()=>{if(val('eventMode')!==2)raceFormat=val('eventMode');roomButtons()});
try{let i=localStorage.getItem('gp.level');if(i!==null&&['0','1','2','3'].includes(i))$('level').selectedIndex=Number(i)}catch{}
$('level').onchange=()=>{try{localStorage.setItem('gp.level',val('level'))}catch{}};
let roomKey='';setInterval(()=>{let s=[mode,!!peer,pending,guest,connected].join();if(s!==roomKey){roomKey=s;roomButtons()}},100);
// The setup preview builds a circuit and decodes art. Leave it until a menu needs it.
if(gpSmall)roomButtons();else configure();
clubPanel('title');

window.gpBootDone?.();
