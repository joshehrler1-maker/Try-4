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
const api={version:1,colors,model,trail,icon};if(typeof module==='object'&&module.exports)module.exports=api;else root.GPItemArt=api;
})(typeof window==='object'?window:globalThis);
