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
// Share each run between mesh, camera, shots and swept vehicle contacts.
// dy is the rise from the midpoint to the positive X end, in vertical units.
const rails=[];
for(const t of towers){
 const across=(z,a,b,start,end=start)=>rails.push({x:t.x+(a+b)/2,z:t.z+z,w:(b-a)/2,l:.35,y:(start+end)/2,dy:(end-start)/2});
 const along=(x,a,b,y)=>rails.push({x:t.x+x,z:t.z+(a+b)/2,w:.35,l:(b-a)/2,y,dy:0});
 // Lower entry, switchback and turning aprons. Keep both ramp mouths open.
 // Leave the ground-level flare clear where the dance floor meets the ramp.
 across(-24,-21,24,.875,14);
 across(-12,-21,12,.875,10.5);
 across(-12,-24,16,14);
 across(-24,24,40,14);
 along(40,-24,34,14);
 across(34,24,40,14);
 across(32,-24,-6,14);
 across(32,6,24,14);
 along(-24,-12,-6,14);
 along(-24,6,32,14);
 across(32,-24,24,28,14);
 across(16,-12,24,24.5,14);
 across(32,-40,-24,28);
 along(-40,0,32,28);
 // Centre gaps are the launch and landing lanes.
 for(const x of [-24,24])along(x,-24,-6,28);
 along(24,6,16,28);
 for(const x of [-6,6])along(x,16,32,28);
 for(const [a,b] of [[-24,-6],[6,24]]){
   across(-24,a,b,28);
   across(16,Math.max(-14,a),b,28);
 }
}
function atRail(r,x,y){
 if(r.dy===undefined)return true;
 const base=r.y+r.dy*clamp((x-r.x)/r.w,-1,1);
 return y>=base-.45&&y<base+1.82;
}
function railHit(x,z,y,margin=1/scale){return rails.find(r=>Math.abs(x-r.x)<r.w+margin&&Math.abs(z-r.z)<r.l+margin&&atRail(r,x,y))}
// Use the same sloping solid for both renderers. Cap the full length of each run.
function railFaces(emit){
 for(const r of rails){
   const horizontal=r.w>r.l,span=Math.max(r.w,r.l);
   const v=(u,d,h)=>({x:r.x+(horizontal?u:d),z:r.z+(horizontal?d:u),y:r.y+r.dy*u/span+h});
   function beam(a,b,w,lo,hi,color){
     const ring=h=>[v(a,-w,h),v(a,w,h),v(b,w,h),v(b,-w,h)];
     const bottom=ring(lo),top=ring(hi);
     if(!horizontal){bottom.reverse();top.reverse()}
     emit(top,color);
     for(let i=0;i<4;i++){const j=(i+1)%4;emit([bottom[i],bottom[j],top[j],top[i]],color)}
     emit(bottom.reverse(),color)
   }
   beam(-span,span,.35,-.06,.44,'#15243d');
   beam(-span,span,.25,1.35,1.61,'#a6b9cd');
   beam(-span,span,.23,1.61,1.79,'#65f3df');
   const bays=Math.ceil(2*span/8);
   for(let j=0;j<=bays;j++){
     const u=(2*j/bays-1)*(span-.21);
     beam(u-.15,u+.15,.19,.44,1.35,'#d6dce3')
   }
 }
}
// Swept chassis footprint: thin rails cannot be skipped at boost speed.
const kartRadius=1.8/scale;
const columnSolids=columns.map(p=>({...p,w:.85,l:.85})),floorSolids=new Map();
function obstacles(y){if(floorSolids.has(y))return floorSolids.get(y);const list=[...rails.filter(r=>y>=r.y-Math.abs(r.dy)-.45&&y<r.y+Math.abs(r.dy)+1.82),...(y<27?columnSolids:[])];if(y===0||y===14||y===28)floorSolids.set(y,list);return list;}
function segmentHit(a,b,r,margin=kartRadius,y){
 // Reject rails outside the swept bounds before allocating intersection data.
 if(Math.max(a.x,b.x)<r.x-r.w-margin||Math.min(a.x,b.x)>r.x+r.w+margin||
    Math.max(a.z,b.z)<r.z-r.l-margin||Math.min(a.z,b.z)>r.z+r.l+margin)return null;
 const lo=[r.x-r.w-margin,r.z-r.l-margin],hi=[r.x+r.w+margin,r.z+r.l+margin],p=[a.x,a.z],d=[b.x-a.x,b.z-a.z];let enter=-Infinity,leave=Infinity,axis=0,sign=0;
 for(let i=0;i<2;i++){if(Math.abs(d[i])<1e-10){if(p[i]<=lo[i]||p[i]>=hi[i])return null;continue;}
 let near=(lo[i]-p[i])/d[i],far=(hi[i]-p[i])/d[i],n=-Math.sign(d[i]);if(near>far)[near,far]=[far,near];if(near>enter){enter=near;axis=i;sign=n;}leave=Math.min(leave,far);if(enter>leave)return null;}
 if(r.dy&&!atRail(r,a.x+d[0]*Math.max(0,enter),y))return null;return enter>=-1e-8&&enter<=1&&leave>1e-8?{t:Math.max(0,enter),axis,sign,r}:null;
}
function resolve(k,previous){
 const endX=k.x,endZ=k.z,obs=obstacles(k.battleY||0),epsilon=.0001;let p={x:previous.x,z:previous.z},end={x:k.x,z:k.z},blocked=false;
 // Repair embedded snapshots/spawn pushes, including a zero-length move.
 for(let pass=0;pass<4;pass++){let moved=false;for(const r of obs){const w=r.w+kartRadius,l=r.l+kartRadius;if(Math.abs(p.x-r.x)>=w||Math.abs(p.z-r.z)>=l||!atRail(r,p.x,k.battleY||0))continue;
 const faces=[{d:p.x-(r.x-w),x:r.x-w-epsilon,z:p.z},{d:r.x+w-p.x,x:r.x+w+epsilon,z:p.z},{d:p.z-(r.z-l),x:p.x,z:r.z-l-epsilon},{d:r.z+l-p.z,x:p.x,z:r.z+l+epsilon}].sort((a,b)=>a.d-b.d),f=faces[0],dx=f.x-p.x,dz=f.z-p.z;p={x:f.x,z:f.z};end.x+=dx;end.z+=dz;k.battleNormalX=Math.sign(dx);k.battleNormalZ=Math.sign(dz);blocked=moved=true;}if(!moved)break;}
 for(let pass=0;pass<4;pass++){let hit=null;for(const r of obs){const h=segmentHit(p,end,r,kartRadius,k.battleY||0);if(h&&(!hit||h.t<hit.t))hit=h;}if(!hit){p=end;break;}
 const dx=end.x-p.x,dz=end.z-p.z;p={x:p.x+dx*hit.t,z:p.z+dz*hit.t};if(hit.axis===0){p.x+=hit.sign*epsilon;end={x:p.x,z:p.z+dz*(1-hit.t)};}else{p.z+=hit.sign*epsilon;end={x:p.x+dx*(1-hit.t),z:p.z};}k.battleNormalX=hit.axis===0?hit.sign:0;k.battleNormalZ=hit.axis===1?hit.sign:0;blocked=true;}
 const edge=bound-kartRadius;k.x=clamp(p.x,-edge,edge);k.z=clamp(p.z,-edge,edge);if(k.x!==p.x){k.battleNormalX=-Math.sign(p.x);k.battleNormalZ=0;blocked=true;}if(k.z!==p.z){k.battleNormalX=0;k.battleNormalZ=-Math.sign(p.z);blocked=true;}
 if(blocked){const travel=Math.hypot(k.x-previous.x,k.z-previous.z),attempt=Math.hypot(endX-previous.x,endZ-previous.z);k.v*=attempt>.0001 ? .72+.28*Math.min(1,travel/attempt):1;k.battleBlocked=true;}return k;
}
function navigate(k,goal){
 if(k.air===3)return goal;const obs=obstacles(k.battleY||0),clear=(a,b)=>!obs.some(r=>segmentHit(a,b,r,kartRadius+.35,k.battleY||0));
 if(k.navGoal&&Math.hypot(k.x-k.navGoal.x,k.z-k.navGoal.z)>1.4&&!clear(k,goal)&&clear(k,k.navGoal))return k.navGoal;
 k.navGoal=null;if(clear(k,goal))return goal;
 let hit=null;for(const r of obs){const h=segmentHit(k,goal,r,kartRadius+.35,k.battleY||0);if(h&&(!hit||h.t<hit.t))hit=h;}
 if(!hit)return goal;const r=hit.r,candidates=[];for(const sx of [-1,1])for(const sz of [-1,1]){const p={x:r.x+sx*(r.w+kartRadius+1.2),z:r.z+sz*(r.l+kartRadius+1.2)};if(Math.max(Math.abs(p.x),Math.abs(p.z))>bound-kartRadius||!clear(k,p))continue;const floor=surface(p.x,p.z,(k.battleY||0)+.6);if((k.battleY||0)-floor.y>1)continue;candidates.push({p,score:Math.hypot(p.x-k.x,p.z-k.z)+Math.hypot(p.x-goal.x,p.z-goal.z)+(clear(p,goal)?0:8)});}
 candidates.sort((a,b)=>a.score-b.score);if(candidates.length)k.navGoal=candidates[0].p;return k.navGoal||goal;
}
function update(k,dt,previous){
 let y=k.battleY||0;k.battlePad=Math.max(0,(k.battlePad||0)-dt);
 k.battleBlocked=false;resolve(k,previous);
 if(k.air===3){
   const was=y;k.vy-=34*dt;y+=k.vy*dt;
   const floor=surface(k.x,k.z,was+.4);
   if(k.vy<=0&&y<=floor.y){y=floor.y;k.air=0;k.vy=0;k.deckRoute=5;k.battleLanded=true;}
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
 if(railHit(s.x,s.z,y,.15/scale))return true;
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
 railFaces((points,color)=>Q(...points,color));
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
 railFaces((points,color)=>flatFaces.push({points,color}));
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
const api={version:18,starts:starts.map(world),scale,towers:towers.map(world),patches:patches.map(p=>({...p,t:world(p.t),x0:p.x0*scale,x1:p.x1*scale,z0:p.z0*scale,z1:p.z1*scale})),pads:pads.map(world),boxes:boxes.map(world),rails:rails.map(r=>({...world(r),w:r.w*scale,l:r.l*scale})),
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
