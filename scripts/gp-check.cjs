const fs=require('fs'),assert=require('assert');new Function('assert',fs.readFileSync('assets/gp.js','utf8').split('const $=')[0]+`
for(let i=0;i<13;i++){begin(i%12,i===12,1);if(i<12){assert(exhibits.length>=200);assert(exhibits.every(a=>clearSite(a,a.r)));for(let z=0;z<5;z++)assert(exhibits.some(a=>Math.floor(a.i*5/N)===z))}assert.equal(new Set(scenery.map(a=>a.tile)).size,30);for(let s of scenery){assert.equal(Math.floor(s.index/(N/5)),Math.floor(s.tile/6));assert(dist(s,path[s.index])>=(i===12?8:16))}}for(let id=0;id<12;id++){begin(id,false,1);let length=path.reduce((v,p,i)=>v+dist(p,path[(i+1)%N]),0);assert(length>=3*[1427,1616,1633,1526,1744,1633,1721,1690,1652,1737,1785,1909][id]-2)}
for(let ch=0;ch<8;ch++){begin(0,false,1);path=path.map((p,i)=>({x:0,z:i*15,h:0}));Object.assign(W.k[0],{x:0,z:0,h:0});W.time=0;for(let k of W.k.slice(1)){k.end=0;k.x=5000+k.slot*5}let car=W.k[0];car.bot=false;car.c=ch;let sustained=0;
 for(let i=0;i<600;i++){if(i===300&&ch!==7){car.item=8;fire(car)}if(ch===7)car.boost=0;let goal=path[(car.q+3)%N],s=lim(wrap(angle(car,goal)-car.h)*3,-1,1),prev={...car};step(1/60,[{s,g:1}]);assert(car.v<=230*.44704+1e-8);if(Math.abs(dist(car,prev)*60/.44704-230)<.001)sustained++;}assert(sustained>=60,'230 mph displacement chassis '+ch+' frames '+sustained)}
for(let id=0;id<12;id++){
 begin(id,false,1);assert.equal(new Set(path.map(p=>p.type).filter(Boolean)).size,7);
 for(let type of ['jump','glider','loop','bridge','hairpin','screw','tunnel']){
 begin(id,false,1);W.time=0;for(let k of W.k.slice(1)){k.end=0;k.x=6000+k.slot*5}
 let i=path.findIndex(p=>p.type===type),k=W.k[0];Object.assign(k,{x:path[i].x,z:path[i].z,h:path[i].h,q:i,assist:['loop','screw'].includes(type)?1:0,v:type==='loop'?MAX:type==='hairpin'?46:85});
 let high=0,frames=0,inverted=false,land=false;
 for(let j=0;j<2100;j++){let prev=k.air;step(1/60,[]);let p=poseRoad(k);high=Math.max(high,p.y);if(cos(p.pitch)<-.95)inverted=true;if(k.air){frames++;assert.equal(k.air,type==='glider'?2:1);if(!prev)assert(path[k.q].lip)}if(prev&&!k.air){land=true;assert(k.v>4)}if(path[k.q].type!==type&&!k.air)break}
 assert(path[k.q].type!==type,'stuck '+id+type);if(type==='loop')assert(inverted&&high>=67);if(type==='bridge')assert(high>15);
 if(type==='glider'||type==='jump')assert(land&&frames>(type==='glider'?130:38),'landing '+id+type+frames);
 }}
for(let id=0;id<12;id++){
 begin(id,false,1);let i=path.findIndex(p=>p.type==='loop');assert(!path.some(p=>p.turbo));for(let j=1;j<N;j++)if(['loop','screw'].includes(path[j].type)&&path[j-1].type!==path[j].type)assert.equal(path[j-1].magnet,path[j].type);
 {let j=path.findIndex(a=>a.magnet==='screw'),p=path[j],k=W.k[0];W.time=1;Object.assign(k,{q:j,x:p.x,z:p.z,h:p.h,v:45,assist:0});loopDrive(k,1/60,{});assert(k.assist&&k.v===45);k.q++;for(let n=0;n<2400&&path[k.q%N].type==='screw';n++){assert(k.assist);step(1/60,[])}assert(!k.assist);begin(id,false,1)}
 for(let pad of [1,0]){
 let k=W.k[0],q=N+i-pad,p=path[q%N];Object.assign(k,{q,x:p.x,z:p.z,h:p.h,v:pad?58:MAX,railT:null,assist:0,fall:0});
 if(pad){Object.assign(k,offset(p,15));loopDrive(k,1/60,{});assert(!k.assist);Object.assign(k,offset(p,0));loopDrive(k,1/60,{});assert(k.assist&&k.v===58)}
 k.q=N+i;k.x=path[i].x;k.z=path[i].z;let fell=false,high=0;
 for(let j=0;j<4000;j++){if(pad)assert(k.assist);loopDrive(k,1/60,{});if(k.fall)fell=true;high=Math.max(high,poseRoad(k).y);if(path[k.q%N].type!=='loop')break}
 if(pad)assert(!fell&&!k.assist&&high>=347&&k.q===N+i+96,'charged '+id);
 else assert(fell&&!k.fall&&k.q===N+i-8&&!k.assist,'retry '+id);
 }}
for(let bowl of [true,false])for(let i=0;i<10;i++){
 begin(0,bowl,1);W.time=1;for(let a of W.k){a.bot=false;a.item=-1;if(a.slot>1)a.end=0}
 let [a,b]=W.k;Object.assign(b,{x:a.x,z:a.z,q:a.q});a.item=i;fire(a);assert(W.fx.some(e=>e[2]==='use'&&e[3]===i));step(1/120,[]);
 let attack=[2,3,4,5,6,9].includes(i);assert.equal(W.fx.some(e=>e[2]==='hit'&&e[3]===i&&e[4]===1&&e[5]===0),attack);
 W.fx=[];b.immune=0;b.shield=1;let score=a.score;hit(b,0,i);hit(b,0,i);assert.equal(a.score,score);assert.equal(W.fx.length,1);assert.equal(W.fx[0][2],'block');
 W.fx=[];b.x+=400;b.immune=0;W.shots=[];a.item=i;fire(a);step(1/120,[]);assert(!W.fx.some(e=>e[2]==='hit'));
 for(let n=0;n<80;n++)emitFX('pickup',10,b);assert.equal(W.fx.length,32);W.time+=2;step(1/60,[]);assert(!W.fx.some(e=>e[1]<2));
}
for(let id=0;id<12;id++){
 begin(id,false,1);assert(scenery.every(a=>clearSite(a,a.ht*.51)));assert.equal(exhibits.filter(a=>a.kind==='mural').length,5);
 let screw=path.filter(a=>a.type==='screw');assert(Math.abs(screw.at(-1).bank)>6.28);assert(path.some(a=>a.type==='hairpin'&&a.bank>.3));
 let k=W.k[0];Object.assign(k,{...path[cut.start],h:cut.h,q:N+cut.start,v:60});assert(!bypass(k,1/60,{}));Object.assign(k,cut.pts[0]);assert(bypass(k,1/60,{}));for(let j=0;j<300&&k.cutT!=null;j++)bypass(k,1/60,{});assert.equal(k.q,N+cut.end);assert(dist(k,path[cut.end])<1);
}for(let bowl of [false,true]){begin(0,bowl,1);for(let k of W.k.slice(1)){k.end=0;k.x=5000+k.slot*5}let k=W.k[0];k.bot=false;W.time=0;for(let j=0;j<540;j++)step(1/60,[{}]);assert.equal(k.v,0);for(let j=0;j<40;j++)step(1/60,[{g:1}]);let v=k.v;assert(v>10);step(1/60,[{}]);let drag=v-k.v;assert(drag>0&&drag<.25);v=k.v;step(1/60,[{g:1,b:true}]);assert(v-k.v>drag*2)}
let seed=42;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let id=0;id<12;id++)for(let level=0;level<3;level++){begin(id,false,level);while(!W.done)step(1/30,[]);assert(W.finish && W.finish<405,'course '+id+' tier '+level);assert(W.k.filter(k=>k.q>1.5*N).length>=9,'bot progress '+id)}
begin(0,true,1);while(!W.done)step(1/60,[]);assert(order()[0].score>0);
begin(0,false,1);W.time=0;let k=W.k[0];k.bot=false;k.v=30;for(let i=0;i<36;i++)step(1/60,[{s:1,d:true}]);step(1/60,[{}]);assert(k.boost>0);
`)(assert)
{let s=fs.readFileSync('assets/gp.js','utf8'),bank=new Function(s.slice(s.indexOf('const pitSounds='),s.indexOf('const pitMixer='))+'return pitSounds')(),hashes=new Set();assert.equal(bank.keys.length,32);for(let key of bank.keys){let a=bank.pcm(key),peak=0,sum=0;for(let v of a){assert(Number.isFinite(v));peak=Math.max(peak,Math.abs(v));sum+=v*v}assert(peak<.8&&peak>.7&&sum/a.length>.0001&&a[0]===0&&a.at(-1)===0,key);hashes.add(require('crypto').createHash('sha256').update(Buffer.from(a.buffer)).digest('hex'))}assert.equal(hashes.size,32)}

;new Function('assert',fs.readFileSync('assets/gp.js','utf8').split('const $=')[0]+`
let ordinary=0,loops=0,screws=0;
for(let id=0;id<12;id++){begin(id,false,1);
 for(let i=0;i<N;i++){
 let a=path[i],b=path[(i+1)%N],h=angle(a,b),nx=cos(h),nz=-sin(h);
 for(let side of [-1,1]){
 let k={x:(a.x+b.x)/2+side*21*nx,z:(a.z+b.z)/2+side*21*nz,h:h+side*.9,v:95,slot:0};
 let before=JSON.stringify(k);roadEdge(k,i);
 if(a.type==='loop'||a.type==='screw'){assert(before===JSON.stringify(k));a.type==='loop'?loops++:screws++;continue}
 let lane=(k.x-a.x)*nx+(k.z-a.z)*nz;
 assert(Math.abs(lane-side*(13.25*cos(((a.bank||0)+(b.bank||0))/2)-1.4))<.001);assert(k.v>0&&k.v<95);ordinary++;
 for(let flag of ['air','fall','cutT']){let free={...JSON.parse(before),[flag]:1},old=JSON.stringify(free);roadEdge(free,i);assert(old===JSON.stringify(free))}
 }
 }
}
assert(ordinary&&loops&&screws);return {ordinary,loops,screws}`)(assert);
