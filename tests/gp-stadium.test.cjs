const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const arena=require(process.argv[2]||require('node:path').join(__dirname,'../assets/gp-battle-decks.js')),show=require(process.argv[3]||require('node:path').join(__dirname,'../assets/gp-stadium.js'));
assert.equal(show.fans.length,960);assert.equal(show.rigs.length,12);
for(const side of [0,1,2,3])assert.equal(show.fans.filter(f=>f.side===side).length,240);
assert.ok(show.fans.every(f=>Math.max(Math.abs(f.x),Math.abs(f.z))>arena.bound&&f.y<34));
const low={bass:.1,mid:.1,treble:.1,active:true},loud={bass:.9,mid:.7,treble:.6,active:true};
for(const t of [0,.4,1,8,15.9,24,60,160])for(const levels of [low,loud,{bass:0,mid:0,treble:0,active:false}]){
 const lights=show.beams(t,levels,false,arena.raycast);assert.equal(lights.length,12);
 for(const beam of lights){assert.ok(beam.from.y>beam.to.y+15,'all roof fixtures must aim down');assert.ok(beam.to.y>=0&&beam.to.y<=28.05);const hit=arena.raycast(beam.from,beam.target);assert.ok(hit);assert.deepEqual(beam.contact,hit,'contact must be the first exact intersection along the original ray');assert.ok(Math.hypot(beam.to.x-hit.x,beam.to.y-hit.y,beam.to.z-hit.z)<.041,'beam end stays just before the floor along its ray');assert.ok(beam.power>=0&&beam.power<=1);assert.ok([beam.to.x,beam.to.y,beam.to.z].every(Number.isFinite));}
}
assert.notDeepEqual(show.beams(8,low,false,arena.raycast),show.beams(8,loud,false,arena.raycast));
assert.deepEqual(show.beams(8,loud,true,arena.raycast),show.beams(80,loud,true,arena.raycast),'reduced motion freezes beams');
assert.deepEqual(show.beams(8,{active:false},false,arena.raycast),show.beams(80,{active:false},false,arena.raycast),'silence does not pretend to track music');
assert.ok(show.fans.some(f=>show.pose(f,2,loud,false).frame!==show.pose(f,4,loud,false).frame));
assert.deepEqual(show.pose(show.fans[0],2,loud,true),{frame:0,bob:0});
let blocks=0,faces=0,orbs=0,tiles=0;
show.mesh({block:(...p)=>{blocks++;p.slice(0,6).forEach(x=>assert.ok(Number.isFinite(x)));},quad:(...p)=>{faces++;},orb:()=>orbs++,tile:(ps,index)=>{tiles++;assert.ok([2,3].includes(index));ps.forEach(p=>Object.values(p).forEach(x=>assert.ok(Number.isFinite(x))));}});
assert.ok(blocks>1400&&orbs===32&&tiles>600);show.faces().forEach(f=>f.points.forEach(p=>Object.values(p).forEach(x=>assert.ok(Number.isFinite(x)))));
// Real analyser wiring with a deterministic Web Audio stand-in: one source per
// media element, no duplicate contexts on resume, and different spectral bands.
let constructions=0,sources=0,connected=0,spectrum=0;
class Context{
 constructor(){constructions++;this.state='running';this.sampleRate=48000;this.destination={};}
 createAnalyser(){return {fftSize:512,frequencyBinCount:256,connect:()=>connected++,getByteFrequencyData:a=>{a.fill(0);if(spectrum===1)a.fill(240,1,3);if(spectrum===2)a.fill(220,25,90);}};}
 createMediaElementSource(){sources++;return {connect:()=>connected++};}
 resume(){this.state='running';return Promise.resolve();}
}
const audio={paused:false,muted:false,volume:.6},meter=show.createAudioMeter();meter.unlock(audio,Context);meter.unlock(audio,Context);assert.equal(constructions,1);assert.equal(sources,1);assert.equal(connected,2);
spectrum=1;const bass=meter.read(100,true);assert.ok(bass.bass>.4&&bass.treble===0&&bass.active);
spectrum=2;const treble=meter.read(220,true);assert.ok(treble.treble>0&&treble.bass<bass.bass);
audio.paused=true;assert.equal(meter.read(340,true).active,false);audio.paused=false;audio.muted=true;assert.equal(meter.read(460,true).active,false);audio.muted=false;audio.volume=0;assert.equal(meter.read(580,true).active,false);
const unsupported=show.createAudioMeter();unsupported.unlock(audio,null);assert.equal(unsupported.read(100,true).active,false);
console.log('PASS 960 seated spectators, animated poses, tier/canopy geometry, 12 downward music-responsive beams, exact deck hits, silence/reduced motion and single-source FFT wiring');
console.log(JSON.stringify({spectators:show.fans.length,blocks,orbs,tiles,faces}));
const runtime=fs.readFileSync(process.argv[4]||require('node:path').join(__dirname,'../assets/gp.js'),'utf8'),start=runtime.indexOf('function stadiumCanvasLights('),end=runtime.indexOf('function draw(){',start);
assert.ok(start>0&&end>start);
let strokes=0,spots=0;const c={save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},stroke(){strokes++;},fill(){spots++;},ellipse(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})};
const context={stadiumVisual:{beams:[{from:{x:0,y:50,z:20},to:{x:0,y:.1,z:60},color:'#44eeee',power:.7,width:2}]},arenaDeck:{raycast:()=>({t:.4})},fxCamera:{x:0,y:4,z:0},TAU:Math.PI*2};
vm.createContext(context);vm.runInContext(runtime.slice(start,end),context);context.c=c;context.local=p=>p;context.project=p=>[p.x,p.y,1];
vm.runInContext('stadiumCanvasLights(c,local,project)',context);assert.equal(strokes,0);assert.equal(spots,0);
context.arenaDeck.raycast=()=>null;vm.runInContext('stadiumCanvasLights(c,local,project)',context);assert.ok(strokes>0&&spots===1);
console.log('PASS Canvas roof beams and floor spots stay hidden behind an occluding deck');

assert.equal(show.sections.length,4);assert.equal(show.aisles.length,6);
for(let side=0;side<4;side++)for(const aisle of show.aisles){
 const nearest=Math.min(...show.fans.filter(f=>f.side===side).map(f=>Math.abs((side<2?1:-1)*(side%2?f.z:f.x)-aisle*show.scale)));
 assert.ok(nearest>4.9,'stairs and handrails must follow actual unoccupied audience gaps');
}
console.log('PASS four concourse identities and six correctly aligned aisles per stand');

// The Canvas fallback must be able to update the shared board without WebGL scope.
const boardStart=runtime.indexOf('function updateStadiumBoard(){'),boardEnd=runtime.indexOf('function stadiumBoard(){',boardStart);
assert.ok(boardStart>0&&boardEnd>boardStart&&boardEnd<runtime.indexOf('const race3D='));
let text=[];const boardContext={stadiumBoardFrame:-1,stadiumVisual:{quiet:true},W:{time:4,site:0},grounds:[arena.name],stadiumBoard:()=>({getContext:()=>({fillRect(){},fillText:s=>text.push(s)})}),order:()=>[{d:0,score:3}],names:['Whisker'],GPStadium:show};
function boardHelper(name){const start=runtime.indexOf('function '+name+'('),brace=runtime.indexOf('{',start);let end=brace+1,depth=1;while(depth){const c=runtime[end++];if(c==='{')depth++;if(c==='}')depth--;}return runtime.slice(start,end);}
boardContext.BATTLE_SECONDS=300;vm.createContext(boardContext);vm.runInContext(boardHelper('gpLastIndex')+'\n'+boardHelper('gpLatest')+'\n'+boardHelper('battleClock')+'\n'+boardHelper('arenaPulse')+'\n'+runtime.slice(boardStart,boardEnd),boardContext);
assert.equal(vm.runInContext('updateStadiumBoard()',boardContext),true);assert.ok(text.some(s=>s.includes('3 HITS')));assert.equal(vm.runInContext('updateStadiumBoard()',boardContext),false);
boardContext.W.time=6;assert.equal(vm.runInContext('updateStadiumBoard()',boardContext),true);assert.ok(text.some(s=>s.includes('4:54')));
boardContext.W.time=295;text.length=0;vm.runInContext('updateStadiumBoard()',boardContext);
assert.ok(text.includes('5')&&text.some(s=>s.includes('0:05')),'motion reduction retains the final countdown and score');
boardContext.stadiumVisual.quiet=false;boardContext.W.time=120;boardContext.W.k=[{d:0},{d:1}];boardContext.names.push('Luna');boardContext.W.fx=[[1,119,'hit',2,1,0]];text.length=0;
vm.runInContext('updateStadiumBoard()',boardContext);assert.ok(text.includes('Whisker tags Luna'));
console.log('PASS shared scoreboard works outside WebGL and keeps reduced-motion scores live');

// A uniform shared by both stages must use the same explicit precision in WebGL 1.
assert.equal((runtime.match(/uniform mediump float arenaMode;/g)||[]).length,2);
assert.ok(!runtime.includes('uniform float arenaMode;'));
console.log('PASS matched cross-stage arena lighting uniform precision');

for(const t of [19.999,20.001,23.999,24.001,47.999,48.001,71.999,72.001]){const a=show.beams(t,loud,false,arena.raycast),b=show.beams(t+.002,loud,false,arena.raycast);a.forEach((v,i)=>{assert.ok(v.power<=.48&&v.width<=1.8);assert.ok(Math.hypot(v.target.x-b[i].target.x,v.target.z-b[i].target.z)<.2);for(const j of [1,3,5])assert.ok(Math.abs(parseInt(v.color.slice(j,j+2),16)-parseInt(b[i].color.slice(j,j+2),16))<3);});}
assert.ok(arena.faces(0).length<arena.faces(2).length);
console.log('PASS continuous laser phrases/colors, restrained glare and simplified fallback geometry');
