(() => {
  'use strict';
  const get=id=>document.getElementById(id);
  const field=get('rush-field'), start=get('rush-start'), stop=get('rush-stop'), status=get('rush-status');
  const art=window.PawtopiaBattleCharacterArt, dogs=window.PawtopiaBattleFoeArt;
  const data=window.PawtopiaBattleData;
  const fighterSelect=get('rush-fighter'), challenger=get('rush-challenger'), result=get('rush-result');
  let choices=[];
  let scene,cat,foe,state,clock=0,loop=0,last=0,keyCharge=false,origin=null,nextHud=0;
  const hud={life:get('rush-life'),enemy:get('rush-enemy-life'),energy:get('rush-energy'),
    range:get('rush-range'),evade:get('rush-evade'),meter:get('rush-meter'),swap:get('rush-swap'),combo:get('rush-combo'),
    tell:get('rush-tell'),tellName:get('rush-tell-name'),tellTime:get('rush-tell-time'),elapsed:get('rush-elapsed')};
  const DODGE_COOLDOWN=1.15, DODGE_WINDOW=.34, INPUT_BUFFER=.22;
  const BRACE_COST=12, BRACE_WINDOW=.86, BRACE_COOLDOWN=1.25, PERFECT_BRACE_WINDOW=.18;
  const patterns={
    pounce:{name:'Quick pounce',hint:'Retreat or dodge',lead:.92,reach:1.95,gap:1.45,damage:0,pose:'approach'},
    shot:{name:'Ranged shot',hint:'Dodge at impact',lead:1.02,reach:4,gap:3.1,damage:-2,pose:'signature'},
    heavy:{name:'Heavy charge',hint:'Retreat or dodge',lead:1.16,reach:2.45,gap:1.3,damage:6,pose:'approach'},
    feint:{name:'Delayed lunge',hint:'Wait for the flash',lead:1.38,reach:2.25,gap:1.65,damage:3,pose:'slipLeft'},
    boss:{name:'Gear Fang Charge',hint:'Dodge or brace',lead:1.04,reach:3.05,gap:1.3,damage:8,pose:'approach'},
    sweep:{name:'Clockwork Sweep',hint:'Retreat to far range or dodge',lead:1.32,reach:2.88,gap:1.54,damage:5,pose:'approach'},
    brace:{name:'Enemy guard',hint:'Break it with Signature',lead:.96,pose:'guard'}
  };
  const repertoires={
    quick:['pounce','feint','shot'],
    ranged:['shot','feint','pounce'],
    heavy:['heavy','pounce','shot','brace'],
    skirmish:['feint','pounce','brace','shot'],
    boss:['heavy','shot','brace','boss'],
    final:['sweep','boss','shot','feint','brace']
  };
  function stanceFor(foe){
    if(foe.isBoss)return 'boss';
    if([1,6].includes(foe.build))return 'heavy';
    if([3,7,9].includes(foe.build))return 'ranged';
    if([4,5,8,10].includes(foe.build))return 'skirmish';
    return 'quick';
  }
  function nextPattern(enraged){
    const options=repertoires[enraged?'final':state.stance];
    if(!state.turn||(enraged&&!state.bossPhase))return options[0];
    const choices=options.filter(key=>key!==state.lastPattern);
    // Read the range before committing. The foe keeps its chosen attack
    // even if the player changes distance during the warning.
    if(range()==='Far'&&choices.includes('shot'))return 'shot';
    if(range()==='Close'&&state.pressure>=2&&choices.includes('brace'))return 'brace';
    return choices[state.turn%choices.length];
  }
  const sound=(cue,side,options={})=>window.PawtopiaBattleSound?.play(cue,{side,...options});
  const kit=()=>data.kitFor(cat.breed)?.theme;
  const lowEffects=()=>Boolean(reducedMotion?.matches||window.PawtopiaBattleEffects?.low?.());
  let paintedTimers={};
  const stopPaintedTimers=()=>{
    for(const timer of Object.values(paintedTimers))clearTimeout(timer);
    paintedTimers={};
  };
  const keyboard={ArrowUp:'advance',ArrowDown:'retreat',ArrowLeft:'dodge',ArrowRight:'dodge',KeyG:'brace',Space:'strike',KeyX:'burst',KeyT:'swap'};
  const moves=Array.from(document.querySelectorAll('[data-rush]'));
  const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const petHealth=get('rush-life-text'),foeHealth=get('rush-enemy-life-text');
  function pose(side,name,duration,end='idle'){
    if(scene?.active())scene.pose(side,name,duration,end);
    else {
      const paint=poseName=>{
        const value=poseName==='stepIn'?'approach':poseName==='stepOut'?'dodge':poseName;
        if(side==='pet')art.paintFighter(get('rush-cat'),cat.breed,
          value.startsWith('combo')?'swipe':value==='knockback'?'impact':value.startsWith('slip')?'dodge':value,3);
        else dogs.paint(get('rush-dog'),foe,value==='knockback'?'impact':value,3);
      };
      clearTimeout(paintedTimers[side]);
      paint(name);
      if(name!==end)paintedTimers[side]=setTimeout(()=>paint(end),duration);
    }
  }
  function portraits(){
    get('rush-cat-portrait').src='assets/scenes/pawtopia-fighters/cat-'+String(cat.uniq+1).padStart(2,'0')+'.png';
    const model=dogs.profile(foe),portrait=get('rush-foe-portrait');
    const fallback=()=>{portrait.onerror=null;portrait.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(dogs.drawing(model));};
    if(model.dog){portrait.onerror=fallback;portrait.src='assets/scenes/pawtopia-dogs/'+model.id+'.png';}else fallback();
  }
  function enemyHealth(selected){return selected.isBoss?164:80+selected.rank*5;}
  function message(value){if(status.textContent!==value)status.textContent=value;}
  function fightTime(){
    const seconds=Math.floor(clock);
    return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  }
  function refresh(){
    const elapsed=fightTime();
    if(hud.elapsed.textContent!==elapsed)hud.elapsed.textContent=elapsed;
    hud.life.value=state.hp;
    hud.enemy.max=state.enemyMax;
    hud.enemy.value=state.enemy;
    if(petHealth.textContent!==String(state.hp))petHealth.textContent=String(state.hp);
    if(foeHealth.textContent!==String(state.enemy))foeHealth.textContent=String(state.enemy);
    hud.energy.value=Math.floor(state.energy);
    hud.range.textContent=range();
    hud.evade.value=clamp(1-(state.evadeReady-clock)/DODGE_COOLDOWN,0,1);
    hud.meter.value=state.meter;
    const swapLabel=state.reserve[0]?'Tag '+state.reserve[0].cat.breed:'Tag ally';
    if(hud.swap.textContent!==swapLabel)hud.swap.textContent=swapLabel;
    const tell=state.live&&!state.paused&&(state.warning||state.clash||clock<state.counterUntil);
    hud.tell.hidden=!tell;
    let label='', phase='', remaining=0;
    const braceReady=clock>=state.braceReady&&state.energy>=BRACE_COST&&!state.pending;
    const timeToImpact=state.next-clock;
    const perfectBrace=Boolean(tell&&state.warning&&state.warning!==patterns.brace&&
      timeToImpact>0&&timeToImpact<=PERFECT_BRACE_WINDOW&&braceReady);
    if(tell&&state.clash){
      const open=clock>=state.clash.open;
      phase=open?'clash-ready':'clash';
      label=open?'Clash · Strike now!':'Clash · Get ready';
      remaining=open?(state.clash.close-clock)/.46:(state.clash.open-clock)/.38;
    }else if(tell&&state.warning){
      phase=state.warning===patterns.brace?'foe-guard':timeToImpact<=DODGE_WINDOW?'impact':'on';
      label=state.warning.name+' · '+(perfectBrace?'Brace now!':phase==='impact'?'Incoming!':state.warning.hint);
      remaining=timeToImpact/(state.next-state.warningAt);
    }else if(tell){
      phase='counter';
      label='Counter opening · Strike!';
      remaining=(state.counterUntil-clock)/1.25;
    }
    if(field.dataset.warning!==phase)field.dataset.warning=phase;
    const combo=state.live&&!state.paused&&state.combo>0&&clock-state.previous<1.25;
    const comboLabel=combo?state.combo+' hit'+(state.combo===1?'':'s'):'';
    if(hud.combo.textContent!==comboLabel)hud.combo.textContent=comboLabel;
    hud.combo.hidden=!combo;
    if(hud.tellName.textContent!==label)hud.tellName.textContent=label;
    if(tell)hud.tellTime.value=clamp(remaining,0,1);
    stop.hidden=!state.live||!state.paused;
    const charging=state.live&&!state.paused&&Boolean(state.charging);
    if(field.dataset.charging!==String(charging)){
      field.dataset.charging=String(charging);
      get('rush-energy-label').textContent=charging?'Charging':'Energy';
    }
    const braced=state.live&&!state.paused&&clock<state.braceUntil;
    for(const button of moves){
      const move=button.dataset.rush;
      if(move==='brace'){
        const name=braced?'Braced':'Brace';
        if(button.textContent!==name)button.textContent=name;
        button.dataset.active=String(braced);
        button.dataset.perfectReady=String(perfectBrace);
      }
      if(move==='burst'){
        const name=state.meter>=100?'Finisher':'Signature';
        if(button.textContent!==name)button.textContent=name;
      }
      const unable=!state.live||state.paused;
      const unavailable=move==='swap'&&(!state.reserve.length||clock<state.swapReady) ||
        move==='burst'&&state.energy<35&&state.meter<100 || move==='dodge'&&clock<state.evadeReady ||
        move==='brace'&&!braceReady;
      button.disabled=unable||unavailable||Boolean(state.clash&&move!=='strike');
      if(move==='burst')button.dataset.ready=String(state.meter>=100);
    }
  }
  function end(won){
    state.live=false;origin=null;keyCharge=false;stopPaintedTimers();
    cancelAnimationFrame(loop);
    if(state.paused){state.paused=false;scene?.setPaused?.(false);}
    const stopped=won===null;
    if(stopped){
      clearEffects();
      pose('pet','idle',1);pose('foe','idle',1);
      message('Sparring ended');
    }else{
      sound(won?'victory':'defeat','pet');
      pose('pet',won?'victory':'defeat',650,won?'victory':'defeat');
      pose('foe',won?'defeat':'victory',650,won?'defeat':'victory');
      message(won?'Victory!':'Defeat · Try another round');
    }
    get('rush-result-title').textContent=(stopped?'Practice ended against ':won?'Victory over ':'Defeat against ')+foe.name;
    get('rush-result-time').textContent=fightTime();
    get('rush-result-damage').textContent=String(state.enemyMax-state.enemy);
    get('rush-result-dodges').textContent=String(state.dodges);
    get('rush-result-counters').textContent=String(state.counters);
    get('rush-result-perfect-braces').textContent=String(state.perfectBraces);
    get('rush-result-best-combo').textContent=String(state.bestCombo);
    result.hidden=false;
    start.textContent='Fight again';
    fighterSelect.disabled=false;
    challenger.disabled=false;
    refresh();
  }
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  function range(){
    return state.gap<1.65?'Close':state.gap<2.65?'Mid':'Far';
  }
  function aimRange(gap,side){
    const direction=side==='foe'?1:-1;
    state.targetCenter=clamp(state.targetCenter+(gap-state.targetGap)*direction*.5,-1.05,1.05);
    state.targetGap=gap;
  }
  function shift(amount,side='pet'){
    aimRange(clamp(state.gap+amount,1.15,3.8),side);
  }
  function effect(kind,side='pet',duration){
    if(lowEffects())return;
    const theme=side==='pet'?kit():null;
    const tint=kind==='parry'?'#ffe093':kind==='dodge'||kind==='counter'?'#8afce4':kind==='clash'?'#ffd494':theme?.color||'#ffad70';
    if(scene?.active()){
      scene.cue?.(kind,side,tint,theme?.type||(side==='foe'?'gear':undefined),duration);
      return;
    }
    const node=document.createElement('i');
    node.className='rush-echo';
    node.dataset.cue=kind;
    node.dataset.side=side;
    node.style.setProperty('--cue-color',tint);
    node.style.setProperty('--cue-x',kind==='clash'?'50%':side==='pet'?'29%':'71%');
    node.style.setProperty('--cue-end',side==='pet'?'71%':'29%');
    node.style.setProperty('--cue-time',(duration||520)+'ms');
    field.append(node);
    setTimeout(()=>node.remove(),duration||520);
  }
  function cancelShot(side){
    scene?.cancelCue?.('shot',side);
    field.querySelectorAll?.('.rush-echo[data-cue=shot][data-side='+side+']').forEach(node=>node.remove());
  }
  function clearEffects(){
    field.querySelectorAll?.('.rush-echo,.rush-damage').forEach(node=>node.remove());
  }
  function swap(){
    if(!state.reserve.length||clock<state.swapReady)return;
    const ally=state.reserve.shift();
    cancelShot('pet');
    if(state.hp>0)state.reserve.push({cat,hp:state.hp});
    cat=ally.cat;state.hp=ally.hp;
    state.swapReady=clock+8;state.safeUntil=clock+.6;state.pending=null;state.buffer=null;state.ready=clock+.18;state.combo=0;
    state.counterUntil=0;
    state.braceUntil=0;
    scene?.roster(cat,dogs.profile(foe),data.kitFor(cat.breed),{efficient:true});
    portraits();get('rush-pet-name').textContent=cat.breed;pose('pet','guard',480);
    effect('tag');sound('guard','pet');message(cat.breed+' covers!');
  }
  function finishClash(won){
    state.clash=null;
    recover(state.cadence);
    if(won){
      damageFoe(18,true,26,false,'clash');
      if(state.live){state.counterUntil=clock+1.25;message('Clash won · Follow up!');}
    }else{
      damagePet(8);
      if(state.live&&state.hp>0)message('Clash lost');
    }
  }
  function act(move,side=1,allowBuffer=true){
    if(!state?.live||state.paused)return;
    if(state.clash){
      if(move==='strike'&&clock>=state.clash.open)finishClash(clock<=state.clash.close);
      return;
    }
    if(move==='advance'||move==='retreat'){
      const inwards=move==='advance';
      shift(inwards?-1.35:1.65);
      if(!state.pending&&clock>=state.ready&&clock>=state.braceUntil)
        pose('pet',inwards?'stepIn':'stepOut',310);
      return;
    }
    if(move==='swap'){swap();return;}
    if(move==='brace'){
      if(clock<state.braceReady||state.energy<BRACE_COST||state.pending)return;
      state.energy-=BRACE_COST;
      state.braceAt=clock;
      state.braceUntil=clock+BRACE_WINDOW;
      state.braceReady=clock+BRACE_COOLDOWN;
      state.combo=0;
      state.ready=Math.max(state.ready,clock+.25);
      pose('pet','guard',BRACE_WINDOW*1000);
      sound('guard','pet');
      message('Braced · Reduces the next hit');
      return;
    }
    if(move==='dodge'){
      if(clock<state.evadeReady)return;
      cancelShot('pet');
      state.pending=null;state.buffer=null;state.combo=0;
      state.braceUntil=0;
      state.ready=clock+.12;state.dodgedAt=clock;
      state.evadeReady=clock+DODGE_COOLDOWN;
      pose('pet',side<0?'slipLeft':'slipRight',360);
      message('Sidestep');
      return;
    }
    const burst=move==='burst',ultimate=burst&&state.meter>=100;
    const cost=ultimate?0:burst?35:0;
    if(state.energy<cost)return;
    if(clock<state.ready||state.pending){
      if(allowBuffer&&state.ready-clock<=INPUT_BUFFER)state.buffer={move,expires:clock+INPUT_BUFFER};
      return;
    }
    state.braceUntil=0;
    if(ultimate)state.meter=0;
    const band=range(),form=cat.fightingStyle;
    const counter=clock<state.counterUntil;
    state.counterUntil=0;
    if(burst&&form.footwork==='root'&&!ultimate)state.safeUntil=clock+.48;
    const projectile=!ultimate&&((!burst&&band==='Far')||(burst&&['coil','sway'].includes(form.footwork)));
    const pounce=!projectile&&(band==='Mid'||(burst&&form.footwork==='kick'&&band!=='Close'));
    if(pounce)shift(band==='Far'?-2.38:-1.65);
    if(ultimate||(counter&&!projectile))aimRange(1.15,'pet');
    state.energy-=cost;
    const comboStep=!burst&&band==='Close'?(clock-state.previous<1.25?state.combo%3+1:1):0;
    const finisher=comboStep===3;
    const delay=ultimate?.42:projectile?.28:pounce?.30:.14;
    state.ready=clock+delay+(finisher||burst?.33:.16);
    state.pending={at:clock+delay,burst,reach:ultimate||projectile?4:pounce?2:1.85,comboStep,
      damage:ultimate?35:burst?16+Math.round(form.amplitude*.45):projectile?5:finisher?14:8,
      knock:ultimate||finisher||(burst&&form.footwork==='kick'),ultimate,counter,pounce};
    const poseName=ultimate?'ultimate':burst||projectile?'signature':pounce?'charge':'combo'+comboStep;
    pose('pet',poseName,(delay+.22)*1000);
    if(projectile)effect('shot','pet',delay*1000);
    else if(!scene?.active()&&burst)effect(ultimate?'finisher':'signature');
    if(burst||projectile)sound(projectile?'cast':'windup','pet',{theme:kit()?.type,ultimate});
    message(ultimate?'Team finisher':burst?form.form:projectile?'Ranged shot':pounce?'Pounce':'Strike');
  }
  function contactFeedback(side,amount,power){
    if(reducedMotion?.matches)return;
    const anchor=scene?.anchor?.(side);
    const marker=document.createElement('span');
    marker.className='rush-damage'+(power?' rush-damage-power':'');
    marker.setAttribute('aria-hidden','true');
    marker.dataset.side=side;
    marker.textContent='−'+amount;
    marker.style.setProperty('--x',((anchor?.x??(side==='pet'?.32:.68))*100)+'%');
    marker.style.setProperty('--y',((anchor?.y??.47)*100)+'%');
    field.append(marker);
    setTimeout(()=>marker.remove(),690);
  }
  function damageFoe(amount,knock,meter,keepStance=false,kind=knock?'heavy':'strike'){
    state.enemy=Math.max(0,state.enemy-amount);
    state.meter=Math.min(100,state.meter+meter);
    if(!keepStance)pose('foe',knock?'knockback':'impact',knock?390:245);
    const theme=kit();
    if(kind!=='block')scene?.hit('foe',theme?.color||cat.color,knock,kind,theme?.type);
    if(!scene?.active()&&['finisher','counter','clash'].includes(kind))effect(kind,'foe');
    contactFeedback('foe',amount,knock||kind==='counter');
    if(kind==='block')sound('block','foe');
    else if(kind==='counter'||kind==='clash')sound('counter','foe');
    else if(kind==='signature'||kind==='finisher')sound('spellHit','foe',{theme:theme?.type,ultimate:kind==='finisher'});
    else sound('hit','foe',{heavy:knock});
    if(knock)shift(1.45,'foe');
    if(!state.enemy)end(true);
  }
  function damagePet(amount,heavy=false,braced=false){
    cancelShot('pet');
    state.hp=Math.max(0,state.hp-amount);
    state.combo=0;state.pending=null;state.buffer=null;state.ready=clock+.26;
    pose('pet',braced?'guard':heavy?'knockback':'impact',heavy&&!braced?430:250);
    if(!braced)scene?.hit('pet','#ffbc73',heavy);
    contactFeedback('pet',amount,heavy&&!braced);
    sound(braced?'block':'hit','pet',{heavy});
    message((braced?'Blocked':'Hit')+' · −'+amount+' HP');
    if(state.hp)return;
    if(!state.reserve.length){end(false);return;}
    state.swapReady=clock;
    swap();
    message(cat.breed+' takes over!');
  }
  function resolveHit(hit){
    state.pending=null;
    const warning=state.warning;
    const timeLeft=state.next-clock;
    const clashable=warning&&(warning===patterns.pounce||warning===patterns.heavy);
    if(clashable&&hit.pounce&&!hit.counter&&timeLeft>0&&timeLeft<=.33&&state.gap<=hit.reach){
      state.clash={open:clock+.38,close:clock+.84};state.warning=null;state.buffer=null;
      state.combo=0;
      effect('clash');sound('clash','pet');
      message('Clash · Wait for the signal');
      return;
    }
    if(state.gap>hit.reach){state.combo=0;message('Out of reach');return;}
    state.combo=hit.comboStep;
    state.previous=clock;
    const guarded=warning===patterns.brace;
    const guardBreak=guarded&&(hit.burst||hit.ultimate);
    const damage=guarded&&!guardBreak?Math.max(1,Math.round(hit.damage*.29)):hit.damage+(hit.counter?8:0);
    const armored=warning===patterns.heavy||warning===patterns.boss||warning===patterns.sweep||guarded;
    if(!guarded||guardBreak)state.bestCombo=Math.max(state.bestCombo,hit.comboStep);
    state.pressure=range()==='Close'&&!hit.burst?Math.min(state.pressure+1,3):0;
    const keepStance=Boolean(warning&&!guardBreak&&!hit.ultimate&&(armored||!hit.knock&&!hit.counter));
    const kind=hit.ultimate?'finisher':hit.counter?'counter':hit.burst?'signature':hit.knock?'heavy':'strike';
    if(hit.counter&&(!guarded||guardBreak))state.counters++;
    damageFoe(damage,hit.knock&&!keepStance,guarded&&!guardBreak?3:hit.counter?22:hit.comboStep===3?15:8,keepStance,guarded&&!guardBreak?'block':kind);
    if(!state.live)return;
    if(guarded&&!guardBreak){
      state.combo=0;
      message('Guarded · −'+damage+' HP · Try Signature');
      return;
    }
    if(guardBreak||warning&&(hit.ultimate||!armored&&(hit.knock||hit.counter))){
      cancelShot('foe');
      state.warning=null;
      recover(state.cadence);
      if(guardBreak){state.counterUntil=clock+1.25;state.pressure=0;}
      message((guardBreak?'Guard broken':'Interrupted')+' · −'+damage+' HP');
    }else{
      const label=hit.counter?'Counter':hit.comboStep===3?'Combo finisher':hit.comboStep>1?hit.comboStep+' hit combo':'Hit';
      message(label+' · −'+damage+' HP');
    }
  }
  function recover(seconds){
    state.next=clock+seconds;
    state.planAt=clock+Math.max(.65,seconds-1.13);
    state.turn++;
  }
  function enemyTurn(){
    const enraged=foe.isBoss&&state.enemy<=state.enemyMax*.45;
    if(!state.warning){
      if(clock<state.planAt)return;
      const key=nextPattern(enraged);
      const pattern=patterns[key];
      state.warning=pattern;
      state.lastPattern=key;
      if(pattern.gap!==undefined)aimRange(pattern.gap,'foe');
      state.next=Math.max(state.next,clock+pattern.lead);
      state.warningAt=clock;
      state.shotLaunched=false;
      if(enraged&&!state.bossPhase){
        state.bossPhase=true;effect('boss','foe');sound('charge','foe');
        message('Baron powers up!');
      }
      pose('foe',pattern.pose,(state.next-clock)*1000);
    }
    if(state.warning===patterns.shot&&!state.shotLaunched&&state.next-clock<.28){
      state.shotLaunched=true;
      effect('shot','foe',Math.max(70,(state.next-clock)*1000));
      sound('cast','foe',{theme:'gear'});
    }
    if(!state.warning||clock<state.next)return;
    const warning=state.warning, impactAt=state.next;
    state.warning=null;
    if(warning===patterns.brace){
      state.pressure=0;
      state.counterUntil=clock+.85;
      recover(state.cadence);
      pose('foe','idle',1);
      message('Guard lowered · Strike!');
      return;
    }
    const slowRecovery=warning===patterns.heavy||warning===patterns.boss||warning===patterns.sweep;
    recover(state.cadence+(slowRecovery?.40:0)-(enraged?.24:0)+Math.random()*.19);
    pose('foe',warning===patterns.shot?'signature':warning===patterns.sweep?'swipe':'charge',380);
    const dodgeAge=impactAt-state.dodgedAt;
    const dodged=dodgeAge>=0&&dodgeAge<=DODGE_WINDOW;
    if(dodged||clock<=state.safeUntil||state.gap>warning.reach){
      state.counterUntil=clock+1.25;
      state.meter=Math.min(100,state.meter+(dodged?14:7));
      message(dodged?'Perfect dodge · Counter!':'Attack avoided · Counter!');
      if(dodged){state.dodges++;effect('dodge');sound('evade','pet');}
    }else{
      const braced=impactAt<=state.braceUntil;
      const threat=state.foeDamage+warning.damage;
      if(braced){
        state.braceUntil=0;
        const age=impactAt-state.braceAt;
        if(age>=0&&age<=PERFECT_BRACE_WINDOW){
          state.perfectBraces++;
          state.ready=clock;
          state.meter=Math.min(100,state.meter+12);
          state.counterUntil=clock+1.25;
          pose('pet','guard',300);
          effect('parry','pet');
          sound('counter','pet');
          message('Perfect brace · Counter!');
          return;
        }
        state.meter=Math.min(100,state.meter+6);
      }
      damagePet(braced?Math.ceil(threat*.38):threat,warning.damage>=6,braced);
    }
  }
  function tick(time){
    if(!state.live||state.paused)return;
    const dt=clamp((time-last)/1000,0,.08);last=time;clock+=dt;
    const follow=1-Math.exp(-dt*11);
    state.gap+=(state.targetGap-state.gap)*follow;
    state.center+=(state.targetCenter-state.center)*follow;
    scene?.spacing?.(state.gap,state.center);
    field.style.setProperty('--spread',Math.round((state.gap-2)*14)+'px');
    field.style.setProperty('--rush-center',Math.round(state.center*28)+'px');
    const charging=keyCharge||Boolean(origin&&time-origin.time>=230&&!origin.moved);
    state.charging=charging&&!state.pending&&state.energy<100;
    state.energy=Math.min(100,state.energy+dt*(state.charging?30:8));
    if(state.clash){
      if(clock>state.clash.close)finishClash(false);
    }else{
      if(state.pending&&clock>=state.pending.at)resolveHit(state.pending);
      if(state.live&&!state.clash)enemyTurn();
      if(state.live&&state.buffer&&clock>=state.ready&&!state.pending){
        const buffered=state.buffer;state.buffer=null;
        if(clock<=buffered.expires)act(buffered.move,1,false);
      }
    }
    if(!state.live)return;
    if(clock>=nextHud){refresh();nextHud=clock+.035;}
    loop=requestAnimationFrame(tick);
  }
  function pause(){
    cancelAnimationFrame(loop);state.paused=true;keyCharge=false;origin=null;state.buffer=null;
    stopPaintedTimers();clearEffects();
    scene?.setPaused?.(true);
    if(!scene?.active()){pose('pet','idle',0);pose('foe','idle',0);}
    start.textContent='Resume';message('Paused');refresh();
  }
  stop.onclick=()=>{
    if(state?.live&&state.paused){
      end(null);
      start.focus({preventScroll:true});
    }
  };
  start.onclick=()=>{
    if(state?.live){
      if(!state.paused){pause();return;}
      state.paused=false;scene?.setPaused?.(false);start.textContent='Pause';message('Fight');
      field.focus({preventScroll:true});
      last=performance.now();refresh();loop=requestAnimationFrame(tick);return;
    }
    syncFighters();
    const selected=choices[Number(fighterSelect.value)]||choices[0];
    cat=art.getArt(selected.breed);
    foe=data.foes[Number(challenger.value)]||data.foes[0];
    result.hidden=true;
    if(scene===undefined)scene=window.PawtopiaBattle3D?.create(get('rush-canvas'),field,{chase:true})||null;
    field.dataset.painted=String(!scene?.active());
    clearEffects();
    scene?.resetArena();
    scene?.roster(cat,dogs.profile(foe),data.kitFor(cat.breed),{efficient:true});
    pose('pet','idle',1);pose('foe','idle',1);
    portraits();get('rush-pet-name').textContent=cat.breed;get('rush-foe-name').textContent=foe.name;
    const enemyMax=enemyHealth(foe);
    state={live:true,hp:100,enemy:enemyMax,enemyMax,energy:65,dodges:0,counters:0,combo:0,previous:-5,
      bestCombo:0,perfectBraces:0,ready:0,safeUntil:-1,dodgedAt:-2,evadeReady:0,next:2.35};
    const reserve=(selected.guest?[]:choices.filter(pet=>pet!==selected)).slice(0,2)
      .map(pet=>({cat:art.getArt(pet.breed),hp:100}));
    // A solo owner can also practice a cover with a guest training partner.
    if(!reserve.length)reserve.push({cat:art.getArt(cat.breed==='Bengal'?'Siamese':'Bengal'),hp:100});
    const stance=stanceFor(foe),opening=patterns[repertoires[stance][0]];
    Object.assign(state,{reserve,swapReady:0,gap:2.25,targetGap:2.25,center:0,targetCenter:0,meter:0,clash:null,counterUntil:0,
      stance,turn:0,pressure:0,planAt:state.next-opening.lead,warningAt:0,braceAt:-2,braceUntil:0,braceReady:0,
      foeDamage:8+Math.floor(foe.rank*.7),cadence:2.35-foe.rank*.065});
    clock=0;nextHud=0;last=performance.now();start.textContent='Pause';
    scene?.spacing?.(state.gap,state.center);
    field.style.setProperty('--spread','4px');
    field.style.setProperty('--rush-center','0px');
    field.dataset.match=foe.isBoss?'boss':'standard';
    fighterSelect.disabled=true;
    challenger.disabled=true;
    field.focus({preventScroll:true});
    message(selected.guest?'Fight · Guest fighter':'Fight');refresh();loop=requestAnimationFrame(tick);
  };
  function syncFighters(){
    const old=choices[Number(fighterSelect.value)];
    const roster=window.PawtopiaBattleEngine?.fighters(window.PawtopiaSave?.read())||[];
    choices=roster.length?roster:['Maine Coon','Siamese','Bengal'].map(breed=>({breed,guest:true}));
    const options=choices.map((pet,index)=>{
      const option=document.createElement('option');
      option.value=String(index);
      option.textContent=pet.guest?pet.breed+' · Guest':pet.name&&pet.name!==pet.breed?pet.name+' · '+pet.breed:pet.breed;
      return option;
    });
    const same=choices.findIndex(pet=>old&&((old.battleId&&old.battleId===pet.battleId)||
      (old.guest===pet.guest&&old.name===pet.name&&old.breed===pet.breed)));
    const solo=roster.length?Number(get('battle-pet-select').value):0;
    fighterSelect.replaceChildren(...options);
    fighterSelect.value=String(same>=0?same:choices[solo]?solo:0);
  }
  function previewMatchup(){
    if(state?.live)return;
    const selected=choices[Number(fighterSelect.value)]||choices[0];
    const opponent=data.foes[Number(challenger.value)]||data.foes[0];
    // Keep the finished match and its fighter positions visible until a new
    // selection or a rematch replaces the result.
    if(!result.hidden&&state)return;
    cat=art.getArt(selected.breed);
    foe=opponent;
    portraits();
    get('rush-pet-name').textContent=cat.breed;
    get('rush-foe-name').textContent=foe.name;
    hud.life.value=100;
    hud.enemy.max=enemyHealth(foe);
    hud.enemy.value=hud.enemy.max;
    hud.energy.value=65;
    hud.evade.value=1;
    hud.meter.value=0;
    hud.range.textContent='Mid';
    hud.elapsed.textContent='0:00';
    petHealth.textContent='100';
    foeHealth.textContent=String(hud.enemy.max);
    field.dataset.match=foe.isBoss?'boss':'standard';
    scene?.roster(cat,dogs.profile(foe),data.kitFor(cat.breed),{efficient:true});
    if(field.dataset.painted==='true'){pose('pet','idle',1);pose('foe','idle',1);}
  }
  function changeMatchup(){
    if(state?.live)return;
    result.hidden=true;
    start.textContent='Start fight';
    message('Ready to spar');
    previewMatchup();
  }
  const challengerOptions=data.foes.map((opponent,index)=>{
    const option=document.createElement('option');
    option.value=String(index);
    option.textContent=opponent.name+' · Tier '+opponent.rank;
    return option;
  });
  challenger.replaceChildren(...challengerOptions);
  syncFighters();
  previewMatchup();
  fighterSelect.addEventListener('change',changeMatchup);
  challenger.addEventListener('change',changeMatchup);
  window.addEventListener?.('pawtopia-save-changed',()=>{
    if(state?.live)return;
    syncFighters();
    previewMatchup();
  });
  for(const button of moves){
    button.onclick=()=>{
      act(button.dataset.rush);
      if(state){refresh();if(button.disabled)field.focus({preventScroll:true});}
    };
  }
  field.onpointerdown=e=>{
    if(!state?.live||state.paused||origin||e.button!==0||e.target?.closest?.('.rush-dock button'))return;
    origin={pointerId:e.pointerId,x:e.clientX,y:e.clientY,time:performance.now(),moved:false};
    field.setPointerCapture(e.pointerId);
  };
  field.onpointermove=e=>{
    if(origin?.pointerId===e.pointerId&&Math.hypot(e.clientX-origin.x,e.clientY-origin.y)>14)origin.moved=true;
  };
  field.onpointerup=e=>{
    if(origin?.pointerId!==e.pointerId)return;
    const dx=e.clientX-origin.x,dy=e.clientY-origin.y,elapsed=performance.now()-origin.time;
    const moved=origin.moved;origin=null;
    if(Math.abs(dx)>28&&Math.abs(dx)>Math.abs(dy))act('dodge',Math.sign(dx));
    else if(Math.abs(dy)>28)act(dy<0?'advance':'retreat');
    else if(elapsed<230&&!moved&&Math.hypot(dx,dy)<24)act('strike');
  };
  field.onpointercancel=field.onlostpointercapture=e=>{
    if(origin?.pointerId===e.pointerId)origin=null;
  };
  const controls=field.closest('.rush-play');
  controls.addEventListener('keydown',event=>{
    if(event.target!==field && (!event.target.matches('button[data-rush]')||event.code==='Space'))return;
    const action=keyboard[event.code];
    if(!state?.live||state.paused||event.altKey||event.ctrlKey||event.metaKey||(!action&&event.code!=='KeyC'))return;
    event.preventDefault();
    if(event.repeat)return;
    if(event.code==='KeyC')keyCharge=true;
    else act(action,event.code==='ArrowLeft'?-1:1);
  });
  controls.addEventListener('keyup',event=>{if(event.code==='KeyC')keyCharge=false;});
  field.addEventListener('blur',()=>{keyCharge=false;});
  get('rush-canvas').addEventListener('webglcontextlost',()=>{
    if(!state)return;
    field.dataset.painted='true';
    art.paintFighter(get('rush-cat'),cat.breed,'idle',3);
    dogs.paint(get('rush-dog'),foe,'idle',3);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&state?.live&&!state.paused)pause();});
})();