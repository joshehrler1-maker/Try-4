'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const assets = path.join(__dirname, '..', 'assets');
function world(window = {}, document = {}){
  for(const name of ['battle-data','battle-character-art','battle-foe-art','battle-3d']){
    const source = fs.readFileSync(path.join(assets, 'pawtopia-' + name + '.js'), 'utf8');
    vm.runInNewContext(source, {window, document}, {filename:name});
  }
  return window;
}

test('every roster design has distinct anatomy before applying fur colors or decals', () => {
  const {PawtopiaBattle3D:art,PawtopiaBattleCharacterArt:cats,PawtopiaBattleFoeArt:foes} = world();
  const catShapes = new Set(cats.collection.map(cat => {
    const shape = art.designFor(cat);
    assert.equal(shape.length,7);
    assert.ok(shape.every(value => Number.isFinite(value) && value > 0));
    return shape.join('/');
  }));
  const dogShapes = new Set(foes.models.filter(dog => dog.dog).map(dog => {
    const {back,depth,head,leg,paw,muzzle,ears,tail} = art.designFor(dog);
    return [back,depth,head,leg,paw,muzzle,ears,tail].join('/');
  }));
  assert.equal(catShapes.size,56);
  assert.equal(dogShapes.size,207);
  assert.equal(art.designFor(foes.profile('foe-12')),null);
  assert.ok(art.designFor(cats.getArt('Siamese'))[0] < art.designFor(cats.getArt('British Shorthair'))[0]);
  assert.ok(art.designFor(foes.profile('dog-basset-hound')).leg < art.designFor(foes.profile('dog-greyhound')).leg);
  assert.equal(art.designFor(foes.profile('dog-dalmatian')).coat,'spots');
  assert.equal(art.designFor(foes.profile('dog-siberian-husky')).coat,'blaze');
});

test('the sparring renderer submits finite geometry for every fighter, including the final boss', () => {
  const callbacks = [];
  let drawCount = 0, now = 500, low = false;
  const noop = () => {};
  const gl = new Proxy({
    createBuffer:() => ({}),
    getProgramParameter:() => true,
    getShaderParameter:() => true,
    getUniformLocation:(_program, uniform) => uniform,
    uniformMatrix4fv(uniform,_transpose,values){
      assert.ok(Array.from(values).every(Number.isFinite), 'invalid ' + uniform + ' matrix');
      if(uniform === 'model')drawCount++;
    }
  }, {get:(target,key) => Reflect.get(target,key) ?? noop});
  const window = world({
    performance:{now:() => now},
    PawtopiaBattleEffects:{low:() => low},
    cancelAnimationFrame:noop,
    requestAnimationFrame(fn){callbacks.push(fn);return 1;}
  }, {addEventListener:noop});
  const canvas = {getContext:() => gl,clientWidth:640,clientHeight:360,addEventListener:noop};
  const stage = {classList:{add:noop,remove:noop}};
  const {PawtopiaBattle3D:renderer,PawtopiaBattleCharacterArt:cats,PawtopiaBattleFoeArt:foes} = window;
  const scene = renderer.create(canvas,stage,{chase:true});
  assert.ok(scene?.active());
  function frame(cat,foe){
    drawCount = 0;
    scene.roster(cat,foe,null,{efficient:true});
    callbacks.shift()(now += 40);
    assert.ok(drawCount >= 24);
    assert.ok(drawCount < 90,'Keep a single fighter within the arena draw budget');
  }
  for(const cat of cats.collection)frame(cat,null);
  for(const foe of foes.models)frame(null,foe);

  // Exercise projected contact and heavy impact while the two fighters are
  // idle at opposite ends of the ring, including a narrow portrait viewport.
  scene.roster(cats.getArt('Maine Coon'),foes.profile('foe-12'),null,{efficient:true});
  for(const [width,height,gap] of [[640,360,2.25],[340,480,3.8]]){
    canvas.clientWidth=width;
    canvas.clientHeight=height;
    scene.spacing(gap);
    callbacks.shift()(now+=40);
    const pet=scene.anchor('pet'),foe=scene.anchor('foe');
    for(const anchor of [pet,foe]){
      assert.ok(anchor.x>.1&&anchor.x<.9,'Contact should remain clear of horizontal edges');
      assert.ok(anchor.y>=.25&&anchor.y<=.8,'Contact should remain below the HUD');
    }
    assert.ok(pet.x<foe.x,'Chase camera should keep the player on the near left');
  }
  drawCount=0;
  callbacks.shift()(now+=40);
  const idleDraws=drawCount;
  scene.hit('foe','#ffad69',true,'finisher','gear');
  scene.cue('shot','pet','#ffad69','gear',280);
  drawCount=0;
  callbacks.shift()(now+=40);
  const fxDraws=drawCount;
  assert.ok(fxDraws>idleDraws+8&&fxDraws<idleDraws+30);
  scene.cancelCue('shot','pet');
  drawCount=0;
  callbacks.shift()(now+=40);
  assert.ok(drawCount<=fxDraws-5);
  low=true;
  drawCount=0;
  callbacks.shift()(now+=40);
  assert.ok(drawCount<fxDraws-9);
  scene.resetArena();
  assert.equal(scene.anchor('pet'),undefined);
});
