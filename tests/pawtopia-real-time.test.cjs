const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { runInNewContext } = require('node:vm');
const assert = require('node:assert/strict');
const test = require('node:test');

const asset = name => readFileSync(resolve(__dirname, '../assets', name), 'utf8');
const dataSource = asset('pawtopia-battle-data.js');
const engineSource = asset('pawtopia-battle-engine.js');
const rushSource = asset('pawtopia-real-time.js');

function setup(foeIndex=0, owned=false, lowEffects=false){
  const elements=new Map(), queue=new Map(), paint=[], docEvents={}, effects=[];
  let now=0,id=0;
  function node(id){
    if(!elements.has(id)){
      elements.set(id,{id,value:'',textContent:'',dataset:{},hidden:false,disabled:false,events:{},
        style:{values:{},setProperty(key,value){this.values[key]=value;}},replaceChildren(...children){this.children=children; if(children.length) this.value=children[0].value;},
        append(element){if(this.id==='rush-field')effects.push(element);},
        setAttribute(){},remove(){},focus(){},setPointerCapture(){},
        matches(){return Boolean(this.dataset.rush);},closest(){return node('controls');},
        addEventListener(type,fn){this.events[type]=fn;}});
    }
    return elements.get(id);
  }
  for(const name of ['strike','dodge','brace','burst','advance','retreat','swap'])node(name).dataset.rush=name;
  const document={getElementById:node,querySelectorAll:()=>['strike','dodge','brace','burst','advance','retreat','swap'].map(node),
    addEventListener(type,fn){docEvents[type]=fn;},createElement:()=>node('dynamic'+ ++id)};
  const fixedMath=Object.create(Math);
  fixedMath.random=()=>.5;
  const ctx={window:{},document,Math:fixedMath,performance:{now:()=>now},requestAnimationFrame(fn){const key=++id;queue.set(key,fn);return key;},
    cancelAnimationFrame(key){queue.delete(key);},setTimeout:()=>++id,clearTimeout(){},encodeURIComponent};
  const run = code => runInNewContext(code, ctx);
  ctx.window.PawtopiaBattleEffects={low:()=>lowEffects};
  run(dataSource);
  ctx.window.PawtopiaBattleCharacterArt={getArt(breed='Maine Coon'){return {breed,uniq:0,color:'#fff',fightingStyle:{footwork:'root',amplitude:8,form:'Root Strike'}};},paintFighter(...args){paint.push(args);}};
  ctx.window.PawtopiaBattleFoeArt={profile:foe=>({id:foe.id,dog:true}),paint(...args){paint.push(args);}};
  ctx.window.PawtopiaSave={read:()=>owned?{companion:{breed:'Siamese'},otherCompanions:[{breed:'Bengal'}]}:{}};
  run(engineSource);
  run(rushSource);
  const tick=ms=>{
    const end=now+ms;
    while(now<end){
      now=Math.min(end,now+10);
      const callbacks=[...queue.values()];
      queue.clear();
      for(const cb of callbacks)cb(now);
    }
  };
  const move=name=>node(name).onclick();
  const click=()=>node('rush-start').onclick();
  node('rush-challenger').value=String(foeIndex<0?ctx.window.PawtopiaBattleData.foes.length-1:foeIndex);
  click();
  return {node,tick,move,click,paint,queue,document,docEvents,effects};
}

const status=g=>g.node('rush-status').textContent;
const phase=g=>g.node('rush-field').dataset.warning;

test('208 challengers and adopted fighter selection',()=>{
  const g=setup(0,true);
  assert(g.node('rush-challenger').children.length===208,'roster count');
  assert(g.node('rush-pet-name').textContent==='Siamese','selected cat');
  g.move('swap');
  assert(g.node('rush-pet-name').textContent==='Bengal','tag adopted cat');
  assert(g.node('swap').disabled,'tag cooldown');
});
test('Late dodge opens a damaging counter',()=>{
  const g=setup();
  g.tick(2140);
  assert(phase(g)==='impact','impact cue');
  g.move('dodge');
  g.tick(260);
  assert(g.node('rush-life').value===100,'dodge must avoid damage');
  assert(phase(g)==='counter'&&status(g).includes('Perfect dodge'),'counter cue');
  const before=g.node('rush-enemy-life').value;
  g.move('strike');g.tick(400);
  assert(before-g.node('rush-enemy-life').value>=16,'counter damage');
});
test('Early dodge fails when left in range',()=>{
  const g=setup(); g.tick(1550);g.move('dodge');g.tick(880);
  assert(g.node('rush-life').value<100,'early dodge expired');
});
test('Retreat avoids the pounce',()=>{
  const g=setup();g.tick(1940);g.move('retreat');g.tick(490);
  assert(g.node('rush-life').value===100&&status(g).includes('Attack avoided'),'spacing evasion');
});
test('Buffered follow-up and three-hit combo land',()=>{
  const g=setup();g.move('advance');g.tick(380);
  g.move('strike');g.tick(175);
  const hp=g.node('rush-enemy-life').value;
  g.move('strike');g.tick(350);
  assert(g.node('rush-enemy-life').value===hp-8,'buffered follow-up hit');
  g.move('strike');g.tick(250);
  assert(g.node('rush-enemy-life').value===hp-22&&status(g).includes('Combo finisher'),'third strike');
});
test('Successful clash has explicit timing and follow-up',()=>{
  const g=setup();g.tick(1900);g.move('retreat');g.tick(85);
  g.move('strike');g.tick(310);
  assert(phase(g)==='clash','clash setup');
  g.tick(430);
  assert(phase(g)==='clash-ready','clash window');
  g.move('strike');g.tick(50);
  assert(status(g).includes('Clash won')&&g.node('rush-enemy-life').value===67,'clash payoff');
});
test('Timeout loses a clash only once',()=>{
  const g=setup();g.tick(1900);g.move('retreat');g.tick(85);
  g.move('strike');g.tick(310);g.tick(1000);
  assert(g.node('rush-life').value===92,'clash timeout');
});
test('Switching tabs pauses the clock, and resume restores play',()=>{
  const g=setup();g.tick(1600);g.document.hidden=true;g.docEvents.visibilitychange();
  g.tick(5000);
  assert(g.node('rush-start').textContent==='Resume'&&g.node('rush-life').value===100,'pause');
  g.document.hidden=false;g.click();g.tick(1000);
  assert(g.node('rush-start').textContent==='Pause'&&g.node('rush-life').value<100,'resume');
});
test('Boss health and opening telegraph',()=>{
  const g=setup(-1);
  assert(g.node('rush-enemy-life').value===164,'boss health');
  g.tick(1400);
  assert(g.node('rush-tell-name').textContent.startsWith('Heavy charge'),'boss opening');
});
test('Victory, restart, forced tag, and team defeat',()=>{
  const g=setup();
  g.move('advance');g.tick(400);
  for(let i=0;i<75&&g.node('rush-start').textContent!=='Fight again';i++){
    if(phase(g)==='impact'&&!g.node('dodge').disabled)g.move('dodge');
    else if(i%3===0&&!g.node('burst').disabled)g.move('burst');
    else g.move('strike');
    g.tick(120);
  }
  assert(status(g)==='Victory!'&&!g.node('rush-challenger').disabled,'victory');
  g.click();assert(g.node('rush-life').value===100&&g.node('rush-enemy-life').value===85,'restart');
  g.tick(180000);
  assert(status(g).startsWith('Defeat')&&g.node('rush-pet-name').textContent==='Bengal','team defeat and auto-tag');
});

test('health labels and non-WebGL damage feedback match actual combat damage',()=>{
  const game=setup();
  game.move('advance');
  game.tick(400);
  game.move('strike');
  game.tick(250);
  assert.equal(game.node('rush-enemy-life-text').textContent,String(game.node('rush-enemy-life').value));
  const marker=game.effects.find(effect=>effect.className==='rush-damage');
  assert.equal(marker?.textContent,'−8');
  assert.equal(marker?.dataset.side,'foe');
});

test('perfect dodge and counter have distinct contact feedback, with a low-effects path',()=>{
  for(const low of [false,true]){
    const game=setup(0,false,low);
    game.tick(2140);
    game.move('dodge');
    game.tick(260);
    assert.equal(game.node('rush-life').value,100);
    const dodge=game.effects.find(effect=>effect.dataset.cue==='dodge');
    assert.equal(Boolean(dodge),!low);
    game.move('strike');
    game.tick(400);
    const damage=game.effects.find(effect=>effect.dataset.side==='foe' && effect.className.startsWith('rush-damage'));
    assert.equal(damage?.textContent,'−16');
    assert.equal(Boolean(game.effects.find(effect=>effect.dataset.cue==='counter')),!low);
  }
});

test('a swap shows an arrival cue and the challenger can launch a shot',()=>{
  const game=setup(16,true);
  game.move('swap');
  assert.ok(game.effects.some(effect=>effect.dataset.cue==='tag'&&effect.dataset.side==='pet'));
  game.tick(2290);
  assert.ok(game.effects.some(effect=>effect.dataset.cue==='shot'&&effect.dataset.side==='foe'));
});

test('Brace spends energy, reduces one hit and expires',()=>{
  const braced=setup(), early=setup(), exposed=setup();
  early.tick(1450);
  early.move('brace');
  early.tick(1000);
  braced.tick(1940);
  const energy=braced.node('rush-energy').value;
  braced.move('brace');
  assert.equal(braced.node('rush-energy').value,energy-12);
  assert.equal(braced.node('brace').dataset.active,'true');
  braced.tick(490);
  exposed.tick(2430);
  assert.equal(braced.node('rush-life').value,96);
  assert.equal(early.node('rush-life').value,exposed.node('rush-life').value);
  assert.ok(braced.node('rush-life').value>exposed.node('rush-life').value);
  assert.ok(status(braced).startsWith('Blocked'));
  assert.equal(braced.node('brace').dataset.active,'false');
});

test('breed builds have different opening plans',()=>{
  const quick=setup(), ranged=setup(16), heavy=setup(10), skirmisher=setup(1);
  for(const [game,label] of [[quick,'Quick pounce'],[ranged,'Ranged shot'],[heavy,'Heavy charge'],[skirmisher,'Delayed lunge']]){
    game.tick(1580);
    assert.ok(game.node('rush-tell-name').textContent.startsWith(label),label);
  }
});

test('a heavy challenger guards against close pressure and Signature breaks the guard',()=>{
  const game=setup(10);
  game.move('advance');
  game.tick(380);
  game.move('strike');
  game.tick(380);
  game.move('strike');
  game.tick(1380);
  game.move('dodge');
  game.tick(260);
  for(let i=0;i<20&&phase(game)!=='foe-guard';i++)game.tick(100);
  assert.equal(phase(game),'foe-guard');

  const hp=game.node('rush-enemy-life').value;
  game.move('strike');
  game.tick(350);
  assert.equal(game.node('rush-enemy-life').value,hp-2);
  assert.ok(status(game).startsWith('Guarded'));
  game.move('burst');
  game.tick(230);
  assert.equal(game.node('rush-enemy-life').value,hp-22);
  assert.equal(phase(game),'counter');
  assert.ok(status(game).startsWith('Guard broken'));
});

test('Baron introduces Clockwork Sweep below 45 percent health',()=>{
  const game=setup(-1);
  game.move('advance');
  const tell=()=>game.node('rush-tell-name').textContent;
  for(let i=0;i<420&&!tell().startsWith('Clockwork Sweep');i++){
    if(phase(game)==='impact'&&!game.node('dodge').disabled)game.move('dodge');
    else if(i%7===0&&game.node('rush-range').textContent==='Far')game.move('advance');
    else if(i%7===0&&!game.node('burst').disabled)game.move('burst');
    else game.move('strike');
    game.tick(80);
  }
  assert.ok(game.node('rush-enemy-life').value<=164*.45);
  assert.ok(tell().startsWith('Clockwork Sweep'));
  assert.ok(game.node('rush-life').value>0);
});

test('an on-screen card press never starts a ring gesture or double-fires',()=>{
  const game=setup();
  const field=game.node('rush-field');
  const captured=[];
  field.setPointerCapture=id=>captured.push(id);
  const event={button:0,pointerId:11,clientX:200,clientY:220};
  field.onpointerdown({...event,target:{closest:selector=>selector==='.rush-dock button'?game.node('strike'):null}});
  field.onpointerup(event);
  game.tick(350);
  assert.deepEqual(captured,[]);
  assert.equal(game.node('rush-enemy-life').value,85);
  game.move('strike');
  game.tick(350);
  assert.equal(game.node('rush-enemy-life').value,77);

  field.onpointerdown({...event,pointerId:12,target:{closest:()=>null}});
  assert.deepEqual(captured,[12]);
  game.move('brace');
  assert.equal(game.node('brace').dataset.active,'true');
  field.onpointercancel({pointerId:12});
});

test('adopted cats can be selected directly and lineup is locked only during a fight',()=>{
  const game=setup(0,true);
  const fighter=game.node('rush-fighter');
  assert.equal(fighter.children.length,2);
  assert.equal(fighter.disabled,true);
  game.tick(180000);
  assert.equal(fighter.disabled,false);
  fighter.value='1';
  fighter.events.change();
  assert.equal(game.node('rush-pet-name').textContent,'Bengal');
  assert.equal(game.node('rush-result').hidden,true);
  game.click();
  assert.equal(game.node('rush-pet-name').textContent,'Bengal');
  assert.equal(fighter.disabled,true);
});

test('results record completed combat and a rematch clears the recap and timers',()=>{
  const game=setup();
  game.tick(2140);
  game.move('dodge');
  game.tick(260);
  game.move('strike');
  game.tick(400);
  game.tick(180000);
  assert.equal(game.node('rush-result').hidden,false);
  assert.equal(game.node('rush-result-dodges').textContent,'1');
  assert.equal(game.node('rush-result-counters').textContent,'1');
  assert.equal(game.node('rush-result-damage').textContent,'16');
  game.click();
  assert.equal(game.node('rush-result').hidden,true);
  assert.equal(game.node('rush-enemy-life').value,85);
  assert.equal(game.node('rush-life').value,100);
});

test('ending a paused practice unlocks matchup changes and leaves a result',()=>{
  const game=setup();
  game.tick(1400);
  game.click();
  assert.equal(game.node('rush-stop').hidden,false);
  game.node('rush-stop').onclick();
  assert.equal(game.node('rush-stop').hidden,true);
  assert.equal(game.node('rush-challenger').disabled,false);
  assert.equal(game.node('rush-result-title').textContent,'Practice ended against Chihuahua');
  assert.equal(game.node('rush-result-time').textContent,'0:01');
  assert.equal(game.queue.size,0);
});

test('a last-moment brace deflects damage and allows an immediate counter',()=>{
  const game=setup();
  game.tick(2230);
  assert.equal(game.node('brace').dataset.perfectReady,'true');
  assert.match(game.node('rush-tell-name').textContent,/Brace now/);
  game.move('brace');
  game.tick(140);
  assert.equal(game.node('rush-life').value,100);
  assert.match(status(game),/Perfect brace/);
  assert.equal(phase(game),'counter');
  assert.ok(game.effects.some(effect=>effect.dataset.cue==='parry'));
  game.move('strike');
  game.tick(400);
  assert.equal(game.node('rush-enemy-life').value,69);
  game.click();
  game.node('rush-stop').onclick();
  assert.equal(game.node('rush-result-perfect-braces').textContent,'1');
  assert.equal(game.node('rush-result-counters').textContent,'1');
  assert.equal(game.node('rush-elapsed').textContent,'0:02');
});

test('manual retreat leaves the rival planted until their own attack begins',()=>{
  const game=setup();
  const field=game.node('rush-field');
  game.move('retreat');
  game.tick(430);
  const spread=parseFloat(field.style.values['--spread']);
  const center=parseFloat(field.style.values['--rush-center']);
  assert.ok(spread>=23);
  assert.ok(Math.abs(center+spread-4)<=1,'opponent position stays at its starting distance');
  assert.ok(center-spread<-42,'retreat carries the player backwards');
});

test('warning progress uses the full scheduled wind-up',()=>{
  const game=setup();
  game.tick(2450);
  assert.notEqual(phase(game),'on');
  for(let tick=0;tick<245&&!game.node('rush-tell-name').textContent.startsWith('Ranged shot');tick++)game.tick(10);
  assert.match(game.node('rush-tell-name').textContent,/^Ranged shot/);
  const initial=game.node('rush-tell-time').value;
  assert.ok(initial>.94 && initial<=1);
  game.tick(300);
  assert.ok(game.node('rush-tell-time').value>0&&game.node('rush-tell-time').value<initial);
});
