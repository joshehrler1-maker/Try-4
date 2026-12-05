'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');

function fixture({query='',storefront='',cats=true}={}){
  const makeCat=(name,breed)=>({name,breed,fullness:50,happiness:50,updatedAt:Date.now(),
    stats:{level:1,strength:2,defence:2,endurance:2,movement:2,intelligence:2}});
  const progress={coins:10000,food:0,shards:0,townCollection:{},otherCompanions:[]};
  if(cats){
    progress.companion=makeCat('Mochi','Maine Coon');
    progress.otherCompanions=[makeCat('Nova','Bengal')];
  }
  const elements=new Map();
  const part=(tag='div',textContent='')=>({
    tag,textContent,value:'',children:[],style:{},dataset:{},events:{},
    append(...children){this.children.push(...children);},
    add(child){this.append(child);},replaceChildren(...children){this.children=children;},
    addEventListener(name,fn){this.events[name]=fn;},
    setAttribute(){},focus(){},querySelector(){return null;}
  });
  const get=id=>{
    if((id==='market-pet'&&storefront)||id==='local-stock')return null;
    if(!elements.has(id))elements.set(id,part());
    return elements.get(id);
  };
  const document={getElementById:get,createElement:tag=>part(tag),body:{dataset:{}}};
  if(storefront)document.body.dataset.storefront=storefront;
  const window={location:{search:query},addEventListener(){},PawtopiaSave:{
    read:()=>JSON.parse(JSON.stringify(progress)),update:async fn=>fn(progress)
  }};
  const Option=function(label,value){return {...part('option',label),value};};
  const context={window,document,location:window.location,URLSearchParams,Option,addEventListener(){}};
  const load=name=>vm.runInNewContext(read('assets/'+name+'.js'),context);
  for(const name of ['pawtopia-item-tiers','pawtopia-items','pawtopia-battle-data','pawtopia-battle-engine'])load(name);
  const market=window.PawtopiaItems,engine=window.PawtopiaBattleEngine;
  const armor=market.items.find(item=>item.slot==='armor'&&item.price&&((item.arena?.health||0)>0||(item.arena?.marketHealth||0)>0));
  const food=market.items.find(item=>item.price&&item.care?.[0]>0&&!item.daily&&!item.below);
  const buttons=node=>node.children.flatMap(child=>child.tag==='button'?[child]:buttons(child));
  const click=async(root,pattern)=>{
    const button=buttons(get(root)).find(choice=>pattern.test(choice.textContent)&&!choice.disabled);
    assert.ok(button,'Missing enabled '+pattern);
    await button.events.click();
  };
  return {get,load,window,progress,market,engine,armor,food,click};
}

test('the linked market pet buys and equips armor and enters Solo with the correct gear',async()=>{
  const game=fixture({query:'?pet=1'});
  const {get,load,progress,market,engine,armor}=game;
  game.window.location.search+='&item='+armor.id;
  load('pawtopia-items-ui');
  assert.equal(get('market-pet').value,'1');
  assert.equal(get('market-arena-return').href,'pawtopia-battle-arena.html?pet=1#arena-play-area');
  assert.equal(get('market-equipment-return').href,'pawtopia-pet-equipment.html?pet=1');
  await game.click('market-list',/^Buy/);
  await game.click('market-list',/^Equip$/);
  assert.equal(market.worn(progress,progress.companion,'armor'),null);
  assert.equal(market.worn(progress,progress.otherCompanions[0],'armor').id,armor.id);
  assert.ok(engine.start(progress,1,0).ok);
  let view=engine.matchInfo(progress);
  assert.equal(view.cat.name,'Nova');
  assert.ok(view.petMaxHp>engine.maxHp(view.cat));
  await game.click('market-list',/^Unequip$/);
  assert.equal(market.worn(progress,progress.otherCompanions[0],'armor'),null);
  view=engine.matchInfo(progress);
  assert.ok(view.match.gearArt.includes(armor.id),'Gear is locked for a fight already in progress');
  engine.forfeit(progress);
  assert.ok(engine.start(progress,1,0).ok);
  assert.equal(engine.matchInfo(progress).petMaxHp,engine.maxHp(progress.otherCompanions[0]));
});

test('consumables use the selected cat and duel return links retain the pet',async()=>{
  const game=fixture({query:'?pet=1&mode=duel'});
  game.window.location.search+='&item='+game.food.id;
  game.load('pawtopia-items-ui');
  assert.equal(game.get('market-arena-return').href,'pawtopia-battle-arena.html?pet=1#arena-duels');
  assert.equal(game.get('market-equipment-return').href,'pawtopia-pet-equipment.html?pet=1&mode=duel');
  await game.click('market-list',/^Buy/);
  await game.click('market-list',/^Use$/);
  assert.equal(game.progress.companion.fullness,50);
  assert.ok(game.progress.otherCompanions[0].fullness>50);
  assert.equal(game.market.stock(game.progress,game.food.id),0);
});

test('equipment links round-trip and an empty roster disables item use',()=>{
  const game=fixture({query:'?pet=1&mode=duel'});
  game.load('pawtopia-pet-equipment');
  assert.equal(game.get('equipment-pet').value,'1');
  assert.equal(game.get('equipment-return').href,'pawtopia-battle-arena.html?pet=1#arena-duels');
  assert.equal(game.get('equipment-market').href,'pawtopia-items.html?pet=1&mode=duel');
  const empty=fixture({query:'?pet=4',cats:false});
  empty.load('pawtopia-items-ui');
  assert.equal(empty.get('market-pet').disabled,true);
  assert.equal(empty.get('market-equipment-return').href,'pawtopia-pet-equipment.html');
});

test('feeding a secondary cat earns the same care quest credit',async()=>{
  const game=fixture();
  const {window,progress,food,market}=game;
  let record=JSON.stringify(progress);
  const localStorage={getItem:()=>record,setItem:(_key,value)=>{record=value;}};
  vm.runInNewContext(read('assets/pawtopia-save.js'),{window,localStorage,navigator:{}});
  const save=window.PawtopiaSave;
  await save.update(current=>market.buy(current,food.id));
  await save.update(current=>market.use(current,food.id,current.otherCompanions[0]));
  assert.equal(save.questJournal().daily.care,1);
  await save.update(current=>{
    [current.companion,current.otherCompanions[0]]=[current.otherCompanions[0],current.companion];
    return 'Switched cats';
  });
  assert.equal(save.questJournal().daily.care,1);
});

test('a first Tier 1 win saves equippable starter gear once for the correct cat',async()=>{
  const game=fixture();
  const {progress,window,market,engine}=game;
  let record=JSON.stringify(progress);
  const localStorage={getItem:()=>record,setItem:(_key,value)=>{record=value;}};
  vm.runInNewContext(read('assets/pawtopia-save.js'),{window,localStorage,navigator:{}});
  const save=window.PawtopiaSave;

  const win=async pet=>{
    const message=await save.update(current=>{
      assert.ok(engine.start(current,pet,0).ok);
      for(let round=0;round<12&&!engine.matchInfo(current).match.finished;round++){
        assert.ok(engine.takeTurn(current,'swipe').ok);
      }
      assert.equal(engine.matchInfo(current).match.result,'win');
      return 'Battle complete';
    });
    assert.equal(message,'Battle complete');
  };
  await win(1);
  let saved=save.read();
  assert.equal(market.stock(saved,'paw-spring'),1);
  assert.ok(engine.matchInfo(saved).match.victoryRewards.includes('Paw Spring Bracer'));

  window.location.search='?pet=1&item=paw-spring';
  game.load('pawtopia-pet-equipment');
  assert.equal(game.get('equipment-pet').value,'1');
  assert.equal(game.get('equipment-compare').hidden,false);
  await game.click('equipment-compare',/^Equip Paw Spring Bracer$/);
  assert.equal(market.worn(save.read(),save.read().otherCompanions[0],'weapon').id,'paw-spring');
  await win(0);
  saved=save.read();
  assert.equal(market.stock(saved,'paw-spring'),1);
  assert.equal(market.worn(saved,saved.companion,'weapon'),null);
  assert.equal(market.worn(saved,saved.otherCompanions[0],'weapon').id,'paw-spring');
  assert.ok(!engine.matchInfo(saved).match.victoryRewards.includes('Paw Spring Bracer'));
});
