(function(root){
'use strict';
const colors=['#4affc7','#61e8ff','#58caff','#ff789b','#cf93ff','#ffce52','#ff87dd','#85ffe4','#ff853a','#91eeff'],TAU=Math.PI*2;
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
 return '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="17" fill="#142438" stroke="'+c+'" stroke-width="3"/><g fill="none" stroke="'+c+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">'+(shapes[id]||'<circle cx="32" cy="32" r="14"/>')+'</g></svg>';
}
const api={version:2,colors,model,battleModel,trail,icon};if(typeof module==='object'&&module.exports)module.exports=api;else root.GPItemArt=api;
})(typeof window==='object'?window:globalThis);
