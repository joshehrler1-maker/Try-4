
/* Real-time arena scene. Battle rules and saved results live in PawtopiaBattleEngine. */
(() => {
  'use strict';

  const PI=Math.PI, TAU=PI*2;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
  const colorCache=new Map();
  function rgb(hex) {
    if (!/^#[0-9a-f]{6}$/i.test(hex)) hex='#a4b2cb';
    if (!colorCache.has(hex)) colorCache.set(hex,[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255));
    return colorCache.get(hex);
  }
  const identity=()=>[1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];
  function multiply(a,b) {
    const out=Array(16);
    for(let col=0;col<4;col++) for(let row=0;row<4;row++) {
      const j=col*4;
      out[j+row]=a[row]*b[j]+a[row+4]*b[j+1]+a[row+8]*b[j+2]+a[row+12]*b[j+3];
    }
    return out;
  }
  const position=(x,y,z)=>[1,0,0,0, 0,1,0,0, 0,0,1,0, x,y,z,1];
  const size=(x,y,z)=>[x,0,0,0, 0,y,0,0, 0,0,z,0, 0,0,0,1];
  const turnX=a=>{const c=Math.cos(a),s=Math.sin(a);return [1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1];};
  const turnY=a=>{const c=Math.cos(a),s=Math.sin(a);return [c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1];};
  const tilt=a=>{const c=Math.cos(a),s=Math.sin(a);return [c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1];};
  function perspective(aspect) {
    const f=1/Math.tan(.36),near=.1,far=44;
    return [f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)/(near-far),-1, 0,0,2*far*near/(near-far),0];
  }
  function sphere(rows,cols,almond=false) {
    const points=[];
    const vertex=(row,col)=>{
      const a=PI*row/rows,b=TAU*col/cols;
      const p=[Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b)];
      if(almond){
        const taper=1-.58*Math.abs(p[0]);
        points.push(p[0],p[1]*taper,p[2],p[0],p[1]/taper,p[2]);
      }else points.push(...p,...p);
    };
    for(let y=0;y<rows;y++) for(let x=0;x<cols;x++){
      vertex(y,x);vertex(y+1,x);vertex(y+1,x+1);
      vertex(y,x);vertex(y+1,x+1);vertex(y,x+1);
    }
    return points;
  }
  function plane(){
    return [-1,0,-1,0,1,0, -1,0,1,0,1,0, 1,0,1,0,1,0,
      -1,0,-1,0,1,0, 1,0,1,0,1,0, 1,0,-1,0,1,0];
  }
  function cone() {
    const points=[];
    const vert=(angle,y,rad)=>points.push(Math.cos(angle)*rad,y,Math.sin(angle)*rad,
      Math.cos(angle)*.895,.447,Math.sin(angle)*.895);
    for(let i=0;i<18;i++){
      const a=i*TAU/18,b=(i+1)*TAU/18;
      vert(a,-1,1);vert(b,-1,1);vert((a+b)/2,1,0);
      points.push(0,-1,0,0,-1,0,Math.cos(b),-1,Math.sin(b),0,-1,0,Math.cos(a),-1,Math.sin(a),0,-1,0);
    }
    return points;
  }
  function compile(gl,type,source) {
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
    return shader;
  }

  const houndStyles=[
    ['Braced trainer','shield',.33,.12,.18,1],['Copper stalker','feint',.28,.17,.29,-1],
    ['Terrier snap','thunder',.24,.22,.32,1],['Garden pouncer','pounce',.36,.12,.20,-1],
    ['Frost glider','wave',.29,.19,.11,1],['Bolt dash','rush',.30,.25,.32,-1],
    ['Iron mauler','maul',.42,.11,.23,1],['Iron spear','lance',.32,.16,.32,-1],
    ['Cryowolf corkscrew','whirl',.31,.21,.27,1],['Brass hammer','maul',.43,.09,.30,-1],
    ['Commander counter','shield',.37,.18,.13,1],['Clockwork comet','comet',.41,.15,.34,-1]
  ];
  const breedCombos={
    "Maine Coon": ["brace","bridge","drive"],
    "Siamese": ["brush","cross","flurry"],
    "Bengal": ["check","crescent","wheel"],
    "British Shorthair": ["circle","brace","drive"],
    "Ragdoll": ["yield","spiral","turn"],
    "Sphynx": ["sway","sweep","wheel"],
    "Abyssinian": ["hook","check","flurry"],
    "American Bobtail": ["circle","arc","wheel"],
    "American Curl": ["turn","brush","spiral"],
    "American Shorthair": ["step","cross","drive"],
    "American Wirehair": ["check","bridge","spring"],
    "Balinese": ["sway","turn","sweep"],
    "Birman": ["brush","step","spring"],
    "Bombay": ["slip","cross","hook"],
    "Burmese": ["step","hook","drive"],
    "Burmilla": ["yield","brush","circle"],
    "Chartreux": ["brace","step","drive"],
    "Cornish Rex": ["sway","wheel","crescent"],
    "Devon Rex": ["balance","brush","spring"],
    "Egyptian Mau": ["step","rise","crescent"],
    "European Shorthair": ["sway","check","wheel"],
    "Exotic Shorthair": ["brace","push","drive"],
    "Havana Brown": ["check","turn","wheel"],
    "Japanese Bobtail": ["slip","step","cross"],
    "Khao Manee": ["balance","cross","arc"],
    "Korat": ["check","knee","turn"],
    "LaPerm": ["coil","brush","spiral"],
    "Lykoi": ["step","crescent","sweep"],
    "Manx": ["yield","turn","arc"],
    "Nebelung": ["yield","circle","push"],
    "Norwegian Forest Cat": ["brace","turn","sweep"],
    "Ocicat": ["slip","knee","drive"],
    "Oriental Shorthair": ["step","bridge","spring"],
    "Persian": ["balance","step","turn"],
    "Peterbald": ["slip","check","spring"],
    "Pixiebob": ["step","sweep","knee"],
    "Ragamuffin": ["yield","step","sweep"],
    "Russian Blue": ["sway","coil","turn"],
    "Savannah": ["brace","cross","drive"],
    "Scottish Fold": ["brush","circle","spring"],
    "Selkirk Rex": ["balance","turn","sweep"],
    "Siberian": ["step","hook","sweep"],
    "Singapura": ["coil","bridge","spring"],
    "Snowshoe": ["sway","brush","push"],
    "Somali": ["sway","crescent","wheel"],
    "Tonkinese": ["slip","hook","cross"],
    "Toyger": ["brace","hook","arc"],
    "Turkish Angora": ["brush","cross","flurry"],
    "Turkish Van": ["yield","bridge","turn"],
    "York Chocolate": ["check","knee","drive"],
    "Australian Mist": ["circle","slip","sweep"],
    "Cymric": ["balance","hook","turn"],
    "Donskoy": ["brace","coil","spring"],
    "German Rex": ["coil","arc","flurry"],
    "Kurilian Bobtail": ["check","turn","knee"],
    "Sokoke": ["balance","rise","wheel"]
  };
  // The shared action clock peaks when the combat rules resolve contact.
  function comboPose(p,style,state,t){
    const beat=Number(state.slice(-1))-1;
    const move=style.combo[beat];
    const contact=.405;
    const load=Math.sin(PI*clamp(t/.23,0,1));
    const extend=t<contact?smooth((t-.20)/(contact-.20)):1-smooth((t-contact-.035)/(1-contact-.035));
    const lead=style.lead*(beat===1?-1:1);
    const curve=Math.sin(PI*t);
    p.curl=.29+.34*load;p.lift=-.09*load;
    p.shift=-(.10+style.depth*.16)*load+extend*.25*style.reach;
    p.turn=lead*(-.25*load+.42*extend);p.bend=.20*extend;
    p.paw=beat===1?.17:extend*style.reach;p.offhand=beat===1?extend*style.reach:.19;
    p.force=extend;
    if(['knee','crescent','wheel','sweep','rise'].includes(move)){
      p.kicking=lead;p.knee=(.28+.35*(move!=='sweep'))*curve;
      p.kick=(move==='knee'?.33:.93)*extend;p.arcKick=(move==='crescent'||move==='wheel')?.38*curve:0;
      p.turn+=lead*(move==='wheel'?1.28:.45)*extend;p.bend=-.20*extend;p.paw*=.38;
    }else if(['brush','hook','arc','circle','spiral','turn'].includes(move)){
      p.turn+=lead*(move==='spiral'||move==='turn'?.91:.47)*curve;p.overhead=curve*(move==='arc'?.55:.19);
      p.z=lead*.19*curve;
    }else if(['yield','slip','sway','check','balance','brace','coil'].includes(move)){
      p.shift-=.33*curve;p.bend-=.23*curve;p.z=lead*.25*curve;p.curl+=.46*curve;
      p.offhand+=.32*extend;
    }else if(move==='flurry'){
      p.offhand+=.62*Math.sin(2*PI*t)**2;p.paw+=.22*curve;
    }else{
      p.shift+=.28*extend;p.bend+=.16*extend;p.offhand+=move==='bridge'||move==='push'?.51*extend:0;
    }
    return p;
  }
  // Width, height, chest depth, skull width, muzzle projection, ear size, and leg thickness.
  // Values follow the adopted breed art in catalog order.
  const catAnatomy={
    'Maine Coon':[1.11,1.08,1.12,1.08,1.16,1.16,1.12],
    'Siamese':[.83,1.06,.88,.84,1.02,1.16,.80],
    'Bengal':[.97,1.03,1.06,.96,1.12,.90,1.02],
    'British Shorthair':[1.16,.95,1.12,1.16,.72,.81,1.15],
    'Ragdoll':[1.08,1.09,1.13,1.05,.93,.96,1.10],
    'Sphynx':[.89,.98,1.08,.89,.9,1.28,.85],
    'Abyssinian':[.91,1.02,.94,.90,1.03,1.13,.87],
    'American Bobtail':[1.07,1.00,1.10,1.06,1.04,1.00,1.04],
    'American Curl':[.96,1.00,.98,.98,.96,1.06,.90],
    'American Shorthair':[1.03,1.00,1.05,1.04,.95,.92,1.03],
    'American Wirehair':[1.05,.99,1.04,1.03,.98,.90,1.01],
    'Balinese':[.84,1.04,.90,.86,1.06,1.11,.83],
    'Birman':[1.07,1.02,1.10,1.08,.87,.86,1.02],
    'Bombay':[.99,1.00,1.02,1.06,.85,.86,.96],
    'Burmese':[1.01,.97,1.05,1.07,.86,.87,1.00],
    'Burmilla':[.97,1.00,1.02,1.00,.89,.94,.96],
    'Chartreux':[1.12,.98,1.17,1.07,.94,.84,.96],
    'Cornish Rex':[.80,1.05,.87,.83,1.05,1.18,.78],
    'Devon Rex':[.89,.94,1.04,.98,.84,1.31,.82],
    'Egyptian Mau':[.91,1.04,.93,.94,1.02,1.05,.85],
    'European Shorthair':[1.00,1.00,1.01,1.02,.96,.98,1.00],
    'Exotic Shorthair':[1.16,.92,1.17,1.19,.59,.76,1.15],
    'Havana Brown':[.95,1.00,.96,.89,1.12,1.08,.90],
    'Japanese Bobtail':[.87,1.01,.93,.90,1.00,1.08,.85],
    'Khao Manee':[.91,1.02,.94,.94,.93,1.07,.89],
    'Korat':[.96,.96,1.08,1.03,.91,1.05,.92],
    'LaPerm':[.95,.98,.98,.94,1.01,.98,.92],
    'Lykoi':[.87,1.00,.95,.94,1.08,1.07,.85],
    'Manx':[1.10,.96,1.13,1.08,.91,.88,1.08],
    'Nebelung':[.91,1.07,.95,.92,1.00,1.02,.87],
    'Norwegian Forest Cat':[1.13,1.10,1.12,.98,1.11,1.10,1.13],
    'Ocicat':[1.01,1.05,1.05,.98,1.07,1.03,1.02],
    'Oriental Shorthair':[.79,1.08,.84,.80,1.15,1.32,.76],
    'Persian':[1.19,.92,1.20,1.20,.55,.75,1.14],
    'Peterbald':[.80,1.07,.88,.83,1.13,1.20,.77],
    'Pixiebob':[1.11,1.04,1.13,1.05,1.10,.87,1.13],
    'Ragamuffin':[1.17,1.05,1.15,1.13,.89,.87,1.10],
    'Russian Blue':[.90,1.04,.93,.93,.96,1.06,.87],
    'Savannah':[.89,1.17,.95,.88,1.10,1.33,.86],
    'Scottish Fold':[1.10,.95,1.08,1.13,.79,.74,1.01],
    'Selkirk Rex':[1.13,1.00,1.12,1.11,.84,.90,1.08],
    'Siberian':[1.16,1.03,1.16,1.10,.95,1.00,1.11],
    'Singapura':[.87,.89,.92,.98,.90,1.15,.82],
    'Snowshoe':[.97,1.01,1.02,.97,.97,1.01,.93],
    'Somali':[.93,1.03,.98,.94,1.04,1.12,.88],
    'Tonkinese':[.94,1.00,.96,.94,.94,1.04,.90],
    'Toyger':[1.07,1.01,1.12,1.02,1.13,.87,1.05],
    'Turkish Angora':[.88,1.05,.92,.91,1.02,1.10,.82],
    'Turkish Van':[1.08,1.06,1.09,1.00,1.02,.99,1.06],
    'York Chocolate':[1.02,1.03,1.03,1.01,.96,1.02,.99],
    'Australian Mist':[1.00,.98,1.01,1.06,.90,.95,.95],
    'Cymric':[1.15,.96,1.14,1.12,.91,.91,1.10],
    'Donskoy':[.94,1.00,1.08,.96,1.05,1.20,.90],
    'German Rex':[.97,.98,1.00,1.02,.90,1.00,.93],
    'Kurilian Bobtail':[1.10,1.01,1.12,1.09,.98,.92,1.10],
    'Sokoke':[.90,1.09,.93,.88,1.02,1.07,.87]
  };
  // Distinctive silhouettes where a breed departs from its build family.
  const dogDetails={
    'Pomeranian':{ears:'upright',tail:'plume',coat:'silky',leg:27,colors:['#b46733','#f6d7a3','#874620']},
    'Maltese':{ears:'long',tail:'plume',coat:'silky'},
    'Chinese Crested':{ears:'upright',tail:'feather',coat:'crest',leg:40},
    'Pug':{ears:'fold',tail:'curved',muzzle:3,coat:'mask',colors:['#c9a47a','#ecceaa','#32282d']},
    'Pekingese':{ears:'long',tail:'plume',muzzle:3,coat:'mane',leg:22},
    'Shih Tzu':{ears:'long',tail:'plume',muzzle:4,coat:'silky',leg:25},
    'French Bulldog':{ears:'butterfly',tail:'nub',muzzle:5,coat:'mask'},
    'Boston Terrier':{ears:'upright',tail:'nub',muzzle:5},
    'Basset Hound':{ears:'long',tail:'upright',leg:20,muzzle:22,coat:'saddle',colors:['#a76437','#fff0dd','#302927']},
    'Bloodhound':{ears:'long',tail:'straight',muzzle:23,coat:'mask',colors:['#985b37','#d5a677','#493027']},
    'Dachshund':{ears:'drop',tail:'straight',leg:20,muzzle:22,coat:'points',colors:['#332a29','#d59862','#1d2029']},
    'Pembroke Welsh Corgi':{ears:'butterfly',tail:'nub',leg:24,coat:'blaze',colors:['#c68248','#f8e8d0','#7b4b2f']},
    'Cardigan Welsh Corgi':{ears:'butterfly',tail:'feather',leg:25,coat:'merle',colors:['#748092','#f3e6df','#33374c']},
    'Italian Greyhound':{ears:'half',tail:'whip',leg:53,muzzle:23,coat:'solid',colors:['#7a818d','#dad7d4','#494852']},
    'Greyhound':{ears:'half',tail:'whip',leg:56,muzzle:24,coat:'brindle'},
    'Whippet':{ears:'half',tail:'whip',leg:55,muzzle:23,coat:'blaze'},
    'Borzoi':{ears:'half',tail:'feather',leg:59,muzzle:31,coat:'silky',colors:['#e9d8c2','#fff4e6','#a9775e']},
    'Afghan Hound':{ears:'long',tail:'curved',leg:56,muzzle:23,coat:'silky',colors:['#bd9567','#e9c899','#413837']},
    'German Shepherd Dog':{ears:'upright',tail:'feather',muzzle:23,coat:'saddle',colors:['#b58551','#e2b780','#292733']},
    'Belgian Malinois':{ears:'upright',tail:'straight',muzzle:21,coat:'mask',colors:['#b9834e','#ca9b69','#322c32']},
    'Siberian Husky':{ears:'upright',tail:'plume',coat:'blaze',eyes:'#93c9e8',colors:['#596475','#f1ebdf','#303645']},
    'Alaskan Malamute':{ears:'upright',tail:'plume',coat:'blaze',colors:['#62606b','#e7ddd0','#463e48']},
    'Shiba Inu':{ears:'upright',tail:'curved',coat:'cream',colors:['#bc6b37','#f9e7cb','#8e5332']},
    'Chow Chow':{ears:'fold',tail:'plume',coat:'mane',muzzle:10,colors:['#a56540','#e6be88','#663337']},
    'Poodle':{ears:'long',tail:'pom',coat:'poodle',leg:48,colors:['#e4c5a4','#fff1dc','#aa7d6b']},
    'Bichon Frise':{ears:'drop',tail:'pom',coat:'curly',colors:['#e5e0db','#fff1e5','#bfb8bc']},
    'Puli':{ears:'drop',tail:'curved',coat:'corded',colors:['#38363f','#625a69','#21222d']},
    'Komondor':{ears:'drop',tail:'feather',coat:'corded',colors:['#d9cdb8','#fff0d6','#9e8f80']},
    'Dalmatian':{ears:'drop',tail:'whip',leg:47,coat:'spots',colors:['#e9e4db','#fff4e6','#292733']},
    'Australian Shepherd':{ears:'half',tail:'nub',coat:'merle',eyes:'#9ad6ec',colors:['#81879d','#f5e4cc','#38394e']},
    'Golden Retriever':{ears:'drop',tail:'feather',coat:'silky'},
    'Flat-Coated Retriever':{ears:'drop',tail:'feather',coat:'silky',colors:['#302d34','#66525a','#1d1d27']},
    'Doberman Pinscher':{ears:'fold',tail:'short',muzzle:24,leg:49,coat:'points',colors:['#302c36','#b57c4b','#201e26']},
    'Great Dane':{ears:'fold',tail:'whip',muzzle:22,leg:57,coat:'merle',colors:['#c5c0b9','#faf0df','#393646']},
    'Saint Bernard':{ears:'drop',tail:'feather',coat:'blaze',colors:['#a16545','#efe4d4','#484037']},
    'Bernese Mountain Dog':{ears:'drop',tail:'feather',coat:'tricolor',colors:['#333141','#f2e5d4','#a96a44']},
    'Newfoundland':{ears:'drop',tail:'feather',coat:'mane',colors:['#38333d','#756069','#23212f']},
    'Great Pyrenees':{ears:'drop',tail:'plume',coat:'mane',colors:['#dfd7c6','#faf0dc','#b8a696']}
  };
  function designFor(actor){
    if(!actor)return null;
    if(!actor.dog)return catAnatomy[actor.breed]||null;
    const [back,depth,head,leg,paw,muzzle,ears,tail,coat,fur,light,dark]=actor.shape;
    const details=Object.hasOwn(dogDetails,actor.breed)?dogDetails[actor.breed]:{};
    const seed=Array.from(actor.id).reduce((value,char)=>(Math.imul(value,31)+char.charCodeAt(0))>>>0,7);
    const [base,cream,shade]=details.colors||[fur,light,dark];
    return {back,depth,head,paw,leg:details.leg??leg,muzzle:details.muzzle??muzzle,ears:details.ears||ears,
      tail:details.tail||tail,coat:details.coat||coat,base,cream,shade,eyes:details.eyes||'#a66a46',
      seed:(seed%509)/37};
  }
  function profileFor(actor,foe=false){
    if(foe){
      const [label,technique,spread,depth,crouch,lead]=houndStyles[(actor.rank||1)-1]||houndStyles[0];
      return {label,technique,spread,depth,crouch,lead,reach:1.13+actor.rank*.022,
        arc:.18+actor.rank*.022,speed:1.7+actor.rank*.09,weight:(actor.rank%3-1)*.052,index:actor.rank-1};
    }
    const n=actor.uniq,style=actor.fightingStyle||{},spin=(n*19)%56;
    return {combo:breedCombos[actor.breed]||breedCombos['Maine Coon'],label:style.label||actor.breed,technique:style.technique||'pounce',
      lead:style.lead==='left'?-1:1,spread:.21+(spin%8)*.018,
      depth:.10+((spin*3)%11)*.015,crouch:.055+((n*13)%17)*.012,
      reach:.79+(style.reach||24)*.014,arc:.12+(style.arc||23)*.011,
      speed:1.6+(style.tempo||5)*.09,weight:((spin%9)-4)*.018,index:n};
  }
  function techniquePose(p,style,t,force,power){
    const arc=style.arc, tech=style.technique;
    switch(tech){
      case 'maul': p.paw=force*1.08;p.bend=force*.24;p.lift=force*.15;p.shift+=force*.31;p.overhead=force*.64;break;
      case 'prism': p.paw=force*.73;p.offhand=force*.55;p.lift=force*.29;p.turn=Math.sin(t*TAU)*.34;p.overhead=force*.27;break;
      case 'rush': p.shift+=force*.79;p.bend=force*.45;p.paw=force*.74;p.step=Math.sin(t*TAU*3)*force*.35;break;
      case 'shield': p.shift-=force*.16;p.curl=force*.95;p.paw=force*.43;p.lift=-force*.10;break;
      case 'comet': p.lift=force*(.39+arc);p.paw=force*.72;p.shift+=force*.27;p.overhead=force*.36;break;
      case 'feint': p.z=Math.sin(t*TAU)*force*.32;p.turn=Math.sin(t*TAU)*.36;p.shift+=Math.sin(t*PI*2)*.28*force;p.paw=force*.58;break;
      case 'whirl': p.turn=style.lead*TAU*smooth(t);p.paw=force*.96;p.offhand=force*.45;p.lift=force*.27;break;
      case 'wave': p.turn=Math.sin(t*TAU)*.36;p.paw=force*.88;p.z=Math.sin(t*TAU)*.19;p.offhand=force*.24;break;
      case 'lance': p.shift+=force*.55;p.paw=force*1.17;p.bend=force*.30;p.overhead=force*.21;break;
      case 'thunder': p.paw=force*(.56+.34*Math.sin(t*TAU*2)**2);p.offhand=force*.42*Math.sin(t*TAU*2)**2;p.shift+=force*.24;break;
      default: p.lift=force*(.32+arc*.58);p.shift+=force*.46;p.paw=force*.76;p.step=force*.21;
    }
    p.paw*=power;
    p.overhead+=force*(power-1)*.55;
  }
  function motion(state,t,style,steady) {
    const p={shift:0,lift:0,bend:0,paw:0,offhand:0,curl:0,step:0,turn:0,force:0,eyes:1,
      overhead:0,z:0,stance:style};
    const peak=Math.sin(clamp(t,0,1)*PI), n=style.index;
    if(state.startsWith('combo')&&style.combo)return comboPose(p,style,state,t);
    if(state==='idle'){
      p.curl=.08+style.crouch*.7;
      p.bend=style.weight*.6;
      if(!steady){p.lift=Math.sin(t*style.speed+n*.2)*.018;p.step=Math.sin(t*style.speed*.5+n)*.02;}
      if(!steady&&(t+n*.12)%5.2>5.04)p.eyes=.12;
      return p;
    }
    if(state==='slipLeft'||state==='slipRight'){
      const direction=state==='slipLeft'?-1:1;
      const slip=t<.23?smooth(t/.23):1-smooth((t-.23)/.77);
      p.z=direction*.91*slip;p.turn=direction*.41*slip;p.curl=.48*slip;p.step=.38*slip;
    }else if(state==='stepIn'||state==='stepOut'){
      const direction=state==='stepIn'?1:-1;
      p.step=direction*Math.sin(t*TAU*1.5)*peak*.32;
      p.bend=(.18*direction+style.weight)*peak;
      p.curl=.25*peak;
      p.lift=.035*peak;
    }else if(state==='walk'||state==='run'||state==='approach'){
      p.shift=peak*(state==='run'?.87:.52)*style.reach;
      p.step=Math.sin(t*TAU*(1+n%3*.5))*peak*(state==='walk'?.2:.36);
      p.bend=(.12+style.crouch*.38)*peak;
      p.z=style.weight*peak*2;
    }else if(state==='swipe'||state==='cross'||state==='charge'){
      const contact=.40+(n%7)*.012, prep=.19+(n%4)*.019;
      const attack=t<prep?-.36*smooth(t/prep):t<contact?
        mix(-.36,1,smooth((t-prep)/(contact-prep))):1-smooth((t-contact)/(1-contact));
      p.shift=(state==='charge'?1.0:.82)*attack*style.reach;
      techniquePose(p,style,t,Math.max(0,attack),state==='charge'?1.05:.90);
      p.bend+=attack*.12;
      p.force=Math.max(0,attack);
      p.step+=attack*.15;
      p.turn+=style.lead*attack*(state==='cross'?-.48:.28);
      if(state==='cross'){const lead=p.paw;p.paw=p.offhand+.14*peak;p.offhand=lead;}
      p.curl+=Math.max(0,-attack)*.8;
      p.lift-=Math.max(0,-attack)*.22;
    }else if(state==='guard'){
      p.curl=peak*(.72+style.crouch*.5);p.bend=(-.13+style.weight)*peak;
      p.shift=-.13*peak;p.lift=-.12*peak;p.force=peak;p.offhand=peak*.24;
    }else if(state==='signature'||state==='ultimate'||state==='cast'){
      const force=peak, power=state==='ultimate'?1.23:1;
      p.shift=.13*peak;p.force=peak;
      techniquePose(p,style,t,force,power);
     }else if(state==='impact'||state==='knockback'){
      const heavy=state==='knockback';
      const recoil=t<.16?smooth(t/.16):1-smooth((t-.16)/.84);
      const landing=Math.sin(PI*clamp((t-.52)/.48,0,1));
      p.shift=-(heavy?.76:.32)*recoil;p.turn=-style.lead*.31*recoil;
      p.bend=-.46*recoil+.19*landing;p.step=.35*landing;
      p.lift=heavy?.29*recoil-.13*landing:-.055*recoil;
      p.paw=.21*recoil;p.offhand=.32*recoil;p.eyes=1-.73*recoil;
    }else if(state==='victory'){
      p.lift=Math.abs(Math.sin(t*PI*2))*(.16+style.arc*.45);
      p.paw=.58+style.depth*.8+.12*peak;p.turn=(.13+style.arc*.31)*Math.sin(t*TAU);p.force=peak;
    }else if(state==='defeat'){
      p.lift=-.43*smooth(t);p.bend=(-.48-style.depth)*smooth(t);p.curl=.4*smooth(t);p.eyes=1-.85*smooth(t);
    }
    return p;
  }
  function create(canvas,stage,{floorOnly=false,chase=false,showcase=false}={}) {
    if(!canvas||!stage)return null;
    let gl;
    try{gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});}catch{return null;}
    if(!gl)return null;

    const vertex=`
      attribute vec3 point,normal;
      uniform mat4 model,view;
      uniform mat3 orientation;
      varying vec3 n,w,p;
      void main(){
        vec4 pos=model*vec4(point,1.0);
        p=point;n=normalize(orientation*normal);w=pos.xyz;
        gl_Position=view*pos;
      }`;
    const fragment=`
      precision mediump float;
      uniform vec3 base,coatShade,eyePosition;
      uniform float arenaLighting;
      uniform vec4 spark;
      uniform vec3 sparkColor;
      uniform vec4 coat;
      uniform float roughness,alpha,glow,stone;
      varying vec3 n,w,p;
      void main(){
        vec3 v=normalize(n);
        vec3 sun=normalize(vec3(-.56,.85,.56));
        vec3 rim=normalize(vec3(.6,.35,-.7));
        vec3 eye=normalize(eyePosition-w);
        float coverage=alpha;
        float diffuse=max(0.0,dot(v,sun));
        float edge=pow(1.0-max(0.0,dot(v,eye)),2.5);
        float highlight=pow(max(0.0,dot(v,normalize(sun+eye))),mix(20.0,75.0,roughness));
        float fiber=sin(p.y*97.0+sin(p.x*63.0)*2.7)*sin(p.z*81.0);
        float band=.38*smoothstep(.10,.16,diffuse)+.34*smoothstep(.48,.53,diffuse)+.12*diffuse;
        vec3 light=mix(vec3(.49,.52,.67),vec3(.59,.63,.80),arenaLighting)+band*vec3(.93,.78,.61);
        vec3 tint=base;
        float bristle=0.0;
        if(coat.x>.5){
          float mark=0.0;
          float twist=sin(p.x*3.0+coat.z)*.6;
          if(coat.y<1.5){
            float wave=sin(p.y*11.0 + p.z*2.3 + 1.9*p.x*p.x + twist + coat.z*.56);
            mark=smoothstep(.34,.97,wave)*(.25+.51*abs(p.x));
          }else if(coat.y<2.5){
            vec2 d=fract(vec2(atan(p.z,p.x)*2.7,p.y*4.1)+vec2(coat.z,.34))-0.5;
            mark=(1.0-smoothstep(.09,.27,length(d*vec2(1.0,1.38))))*.91;
          }else if(coat.y<3.5){
            mark=smoothstep(.45,.86,sin(p.x*3.1+p.y*2.7+coat.z)*cos(p.z*4.0-p.y*1.8));
          }else if(coat.y<4.5){
            mark=smoothstep(.26,.83,p.z*.76-p.y*.40)*.82;
          }else if(coat.y<5.5){
            mark=smoothstep(.19,.88,-p.y*.72+p.x*.12)*.58;
          }else if(coat.y<6.5){
            mark=.15+.10*sin(p.y*6.2+p.x*3.2);
          }else if(coat.y<7.5){
            mark=smoothstep(.12,.32,p.y+.32*p.z+.11*sin(p.z*7.0+coat.z))*.94;
          }else if(coat.y<8.5){
            mark=(1.0-smoothstep(.17,.38,abs(p.x)+.45*abs(p.y+.1)))*smoothstep(-.18,.36,p.z);
          }else if(coat.y<9.5){
            mark=smoothstep(.18,.56,sin(p.x*11.0+p.y*9.0)*sin(p.z*8.0+coat.z))*.84;
          }else if(coat.y<10.5){
            mark=smoothstep(.12,.90,sin(p.y*15.0+p.z*4.0+sin(p.x*6.0)+coat.z))*.80;
          }else if(coat.y<11.5){
            vec2 d=fract(vec2(atan(p.z,p.x)*2.7,p.y*4.5)+vec2(coat.z,.28))-.5;
            float edge=length(d*vec2(1.0,1.25))+.035*sin(d.x*33.0+d.y*27.0);
            mark=smoothstep(.075,.125,edge)*(1.0-smoothstep(.19,.27,edge))*.86;
          }else{
            mark=(1.0-smoothstep(.10,.55,p.y+.30*abs(p.x)))*.83;
          }
          if(coat.w>.5) mark*=.79;
          float grain=sin(p.x*151.0+p.z*103.0+sin(p.y*17.0)*4.0)
            *sin(p.x*137.0+p.z*93.0+p.y*23.0);
          bristle=grain*coat.x;
          tint=mix(base,coatShade,mark);
          if(coat.w>1.5){
            float bib=smoothstep(.36,.89,p.z-p.x*p.x*.68+p.y*.13);
            tint=mix(tint,base*1.18+vec3(.04,.022,.013),bib*.48);
          }
          tint*=.97+bristle*.065;
        }
        // Roll off bright coats before adding the colored edge lights.
        light=mix(light,vec3(.47,.49,.65)+band*vec3(.74,.64,.47),arenaLighting);
        vec3 lit=tint*light + vec3(.54,.71,1.0)*max(0.0,dot(v,rim))*edge*.36;
        lit+=vec3(1.0,.85,.66)*highlight*mix(.085,.53,roughness)*(coat.x>.5?.44:1.0);
        // Ink the silhouette and flatten the specular response on fur.
        if(stone<.5 && coat.x>.5){
          lit=mix(lit,tint*vec3(.43,.48,.68),.36*(1.0-smoothstep(.14,.20,diffuse)));
          lit=mix(lit,vec3(.09,.09,.14),mix(.82,.67,arenaLighting)*smoothstep(.61,.86,edge));
          lit+=arenaLighting*vec3(.28,.47,.88)*edge*max(.12,dot(v,rim))*.43;
        }else lit*=1.0-.46*smoothstep(.62,.96,edge);
        lit+=tint*fiber*.020*(1.0-roughness);
        lit+=tint*edge*max(0.0,bristle)*.12;
        if(stone>4.5){
          float hem=-p.y+.36*p.x*p.x;
          float seam=1.-smoothstep(.009,.021,abs(hem-.59));
          float diamond=abs(p.x)+.67*abs(p.y+.28);
          float badge=(1.-smoothstep(.008,.017,abs(diamond-.091)))+
            (1.-smoothstep(.019,.035,diamond));
          lit=mix(lit,vec3(.98,.75,.38)*(.79+.28*diffuse),max(seam,badge));
        }else if(stone>2.5){
          float radius=length(p.xz);
          float halo=1.0-smoothstep(.025,.14,abs(radius-.72));
          if(stone>3.5){
            float rails=1.0-smoothstep(.014,.053,abs(radius-.80));
            float teeth=smoothstep(.68,.87,cos(atan(p.z,p.x)*14.0))*
              (1.0-smoothstep(.025,.105,abs(radius-.70)));
            halo=clamp(rails+teeth*.85+halo*.24,0.0,1.0);
          }
          coverage*=halo;
          lit=base;
        }else if(stone>.5){
          vec2 bricks=w.xz*vec2(1.23,1.42);
          bricks.x+=.5*mod(floor(bricks.y),2.0);
          vec2 tile=fract(bricks);
          vec2 border=min(tile,1.0-tile);
          float surface=smoothstep(.008,.035,min(border.x,border.y));
          float grain=fract(sin(dot(floor(bricks),vec2(13.2,76.1)))*17431.31);
          vec3 slate=mix(vec3(.20,.23,.30),vec3(.37,.41,.49),grain);
          slate+=.047*sin(w.x*59.0+sin(w.z*43.0))*sin(w.z*48.0);
          lit=mix(vec3(.23,.23,.25),slate,surface);
          lit+=vec3(.16,.075,.022)*(1.0-smoothstep(-4.0,2.0,w.x));
          float ring=1.0-smoothstep(.025,.05,abs(length(w.xz*vec2(1.0,1.42))-2.05));
          lit=mix(lit,vec3(.60,.46,.29),ring*.65);
          lit*=mix(.80,1.12,clamp((w.z+2.1)*.18,0.0,1.0));
          if(stone>1.5){
            float r=length(w.xz*vec2(1.0,1.26));
            float inlay=(1.0-smoothstep(.016,.059,abs(r-2.58)))+
              .55*(1.0-smoothstep(.013,.042,abs(r-2.43)));
            float glyph=(1.0-smoothstep(.05,.11,abs(r-2.505)))*
              smoothstep(.84,.96,cos(atan(w.z,w.x)*28.0));
            lit=mix(lit,lit*.54+vec3(.03,.07,.15),.70);
            lit+=vec3(.10,.20,.38)*exp(-.11*dot(w.xz+vec2(2.6,1.4),w.xz+vec2(2.6,1.4)));
            lit+=vec3(.43,.33,.18)*inlay+vec3(.20,.29,.46)*glyph;
            // Brass paw set into a dark enamel center disk.
            vec2 uv=vec2(w.z,w.x);
            float disk=length(uv);
            vec2 mirror=vec2(abs(uv.x),uv.y);
            float pad=length((uv-vec2(0.,-.12))*vec2(.83,1.))-.16;
            float innerToe=length((mirror-vec2(.10,.18))*vec2(1.2,.85))-.078;
            float outerToe=length((mirror-vec2(.27,.06))*vec2(1.2,.92))-.071;
            float crest=1.-smoothstep(-.012,.014,min(pad,min(innerToe,outerToe)));
            float bezel=1.-smoothstep(.009,.029,abs(disk-.52));
            lit=mix(lit,vec3(.105,.16,.24),1.-smoothstep(.50,.54,disk));
            lit=mix(lit,vec3(.84,.59,.31)+.14*cos(uv.y*12.+uv.x*7.),max(crest,bezel));
            coverage*=1.0-smoothstep(.39,1.0,max(abs(p.x),abs(p.z)));
          }
        }
        if(arenaLighting>.5 && stone<.5){
          vec3 kicker=mix(vec3(.99,.61,.29),vec3(.34,.78,1.),smoothstep(-.30,.30,v.z));
          lit+=kicker*smoothstep(.07,.46,edge)*(1.-smoothstep(.53,.96,edge))*.27;
          lit*=mix(.79,1.,smoothstep(.0,.62,w.y));
        }
        if(spark.w>.001){
          vec3 ray=spark.xyz-w;
          float d2=dot(ray,ray);
          float facing=max(0.,dot(v,ray)*inversesqrt(.02+d2));
          lit+=sparkColor*spark.w*(.32+.68*facing)/(1.+.85*d2);
        }
        gl_FragColor=vec4(clamp(mix(lit,base,glow),0.0,1.0),coverage);
      }`;
    let program;
    try {
      program=gl.createProgram();
      gl.attachShader(program,compile(gl,gl.VERTEX_SHADER,vertex));
      gl.attachShader(program,compile(gl,gl.FRAGMENT_SHADER,fragment));
      gl.linkProgram(program);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
    }catch{return null;}
    gl.useProgram(program);
    const uniforms=Object.fromEntries(['model','view','orientation','base','roughness','alpha','glow','stone','coat','coatShade','eyePosition','arenaLighting','spark','sparkColor'].map(key=>[key,gl.getUniformLocation(program,key)]));
    const locPoint=gl.getAttribLocation(program,'point'),locNormal=gl.getAttribLocation(program,'normal');
    // Curved shoulder mantle with flared pleats. Build once per context.
    const mantle=[];
    function fabric(u,v){
      const width=.26+.14*v, fold=.018+.024*v;
      return [u*width,-.65*v+.055*u*u*v,-.42*v-.115*Math.sin(Math.PI*v)+.08*u*u+fold*Math.cos(u*9),
        (.24*u-9*fold*Math.sin(u*9))/width,.42,-1];
    }
    for(let j=0;j<6;j++)for(let i=0;i<24;i++){
      const u=i/12-1,v=j/6,a=fabric(u,v),b=fabric(u+1/12,v),c=fabric(u+1/12,v+1/6),d=fabric(u,v+1/6);
      mantle.push(...a,...b,...c,...a,...c,...d);
    }
    const meshes={};
    for(const [name,values] of Object.entries({mantle,portrait:sphere(14,22),round:sphere(12,19),detail:sphere(8,12),almond:sphere(9,16,true),cone:cone(),plane:plane()})){
      const buffer=gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(values),gl.STATIC_DRAW);
      meshes[name]={buffer,length:values.length/6};
    }

    let meshInUse=null,pet=null,foe=null,style=null,petStance=null,foeStance=null,efficient=false,visible=true,raf=0,lost=false,lastFrame=0;
    let catDesign=null,dogDesign=null,showcaseAngle=.46;
    const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const tracks={pet:{name:'idle',time:0,duration:1,end:'idle'},foe:{name:'idle',time:0,duration:1,end:'idle'}};
    let impact=null;
    const pawPaths=new Map();
    let tracing=false,traceMove='',tracePhase=0,traceTime=0;
    function samplePaw(key,matrix,local){
      if(!tracing)return;
      const trail=pawPaths.get(key)||[];
      while(trail.length&&traceTime-trail[0].time>95)trail.shift();
      if(trail.length&&traceTime-trail[trail.length-1].time<12)return;
      trail.push({time:traceTime,p:world(matrix,local)});
      pawPaths.set(key,trail);
    }
    function paintTrails(){
      gl.depthMask(false);
      for(const trail of pawPaths.values())for(let i=1;i<trail.length;i++){
        const a=trail[i-1],b=trail[i],d=b.p.map((v,j)=>v-a.p[j]),len=Math.hypot(...d);
        if(len>.95||len<.0035*(b.time-a.time))continue;
        const fade=Math.max(0,1-(traceTime-b.time)/95);
        const rotate=multiply(turnY(Math.atan2(d[0],d[2])),turnX(Math.acos(clamp(d[1]/len,-1,1))));
        draw(identity(),a.p.map((v,j)=>v+d[j]*.5),[.054*fade+.004,len*.65,.031*fade+.003],
          i===trail.length-1?'#fff1cf':pet.color,{rotate,shape:'detail',emit:1,opacity:.62*fade});
      }
      gl.depthMask(true);
    }

    function draw(parent,at,scale,tint,options={}) {
      const {shape='round',rotate=identity(),metal=.12,opacity=1,emit=0,stone=0,coat=null}=options;
      const transform=multiply(multiply(parent,position(...at)),rotate);
      const model=multiply(transform,size(...scale));
      const mesh=meshes[shape==='round'&&efficient?'detail':shape];
      if(mesh!==meshInUse){
        meshInUse=mesh;
        gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buffer);
        gl.enableVertexAttribArray(locPoint);
        gl.vertexAttribPointer(locPoint,3,gl.FLOAT,false,24,0);
        gl.enableVertexAttribArray(locNormal);
        gl.vertexAttribPointer(locNormal,3,gl.FLOAT,false,24,12);
      }
      gl.uniformMatrix4fv(uniforms.model,false,model);
      gl.uniformMatrix3fv(uniforms.orientation,false,[
        transform[0]/scale[0],transform[1]/scale[0],transform[2]/scale[0],
        transform[4]/scale[1],transform[5]/scale[1],transform[6]/scale[1],
        transform[8]/scale[2],transform[9]/scale[2],transform[10]/scale[2]
      ]);
      gl.uniform3fv(uniforms.base,rgb(tint));
      gl.uniform1f(uniforms.roughness,metal);
      gl.uniform1f(uniforms.alpha,opacity);
      gl.uniform1f(uniforms.glow,emit);
      gl.uniform1f(uniforms.stone,stone);
      gl.uniform4fv(uniforms.coat,coat?.params || [0,0,0,0]);
      if(coat)gl.uniform3fv(uniforms.coatShade,rgb(coat.shade));
      gl.drawArrays(gl.TRIANGLES,0,mesh.length);
    }
    function limb(parent,a,b,width,tint,metal=.1,coat=null) {
      const d=b.map((x,i)=>x-a[i]),length=Math.hypot(...d);
      if(length<.001)return;
      const yaw=Math.atan2(d[0],d[2]);
      const pitch=Math.acos(clamp(d[1]/length,-1,1));
      const rotate=multiply(turnY(yaw),turnX(pitch));
      draw(parent,a.map((x,i)=>(x+b[i])*.5),[width,length*.63,width*.92],tint,{rotate,metal,coat,shape:'detail'});
    }

    // Sweep a continuous tapered sleeve through the shoulder, elbow and wrist.
    // Fixed topology keeps the outline intact as the elbow folds.
    const sides=10, rings=7, limbVertices=new Float32Array((rings-1)*sides*36);
    const limbRing=new Float32Array(rings*sides*6);
    meshes.skin={buffer:gl.createBuffer(),length:limbVertices.length/6};
    function skinLimb(parent,a,b,c,width,tint,coat){
      for(let row=0;row<rings;row++){
        const t=row/(rings-1),u=1-t;
        const center=a.map((v,i)=>u*u*v+2*u*t*b[i]+t*t*c[i]);
        const tangent=a.map((v,i)=>u*(b[i]-v)+t*(c[i]-b[i]));
        const len=Math.hypot(...tangent)||1;
        const [x,y,z]=tangent.map(v=>v/len);
        const planar=Math.hypot(y,z)||1;
        const radius=width*(.94-.28*t+.13*Math.sin(PI*t));
        for(let col=0;col<sides;col++){
          const angle=TAU*col/sides,co=Math.cos(angle),si=Math.sin(angle);
          const nx=si*planar,ny=(co*z-si*x*y)/planar,nz=(-co*y-si*x*z)/planar;
          limbRing.set([center[0]+radius*nx,center[1]+radius*ny,center[2]+radius*nz,nx,ny,nz],(row*sides+col)*6);
        }
      }
      let out=0;
      for(let row=0;row<rings-1;row++)for(let col=0;col<sides;col++){
        const a=row*sides+col,b=row*sides+(col+1)%sides;
        for(const v of [a,b,b+sides,a,b+sides,a+sides]){
          const offset=v*6;
          for(let i=0;i<6;i++)limbVertices[out++]=limbRing[offset+i];
        }
      }
      gl.bindBuffer(gl.ARRAY_BUFFER,meshes.skin.buffer);
      gl.bufferData(gl.ARRAY_BUFFER,limbVertices,gl.DYNAMIC_DRAW);
      draw(parent,[0,0,0],[1,1,1],tint,{shape:'skin',coat});
    }
    function world(m,v){
      return [0,1,2].map(i=>m[i]*v[0]+m[i+4]*v[1]+m[i+8]*v[2]+m[i+12]);
    }
    function leg(body,feet,hip,toe,width,color,metal=0,coat=null){
      const a=world(body,hip),b=world(feet,toe);
      const knee=a.map((v,i)=>mix(v,b[i],.54)+(i===2?.10:0));
      if(chase){skinLimb(identity(),a,knee,b,width,color,coat);return;}
      limb(identity(),a,knee,width,color,metal,coat);
      limb(identity(),knee,b,width*.82,color,metal,coat);
    }
    function shadow(x,z,lift) {
      const floor=position(x,0,z);
      gl.depthMask(false);
      for(let i=0;i<3;i++)draw(floor,[0,.005+i*.003,0],
        [.93-i*.12,.004,.58-i*.07],'#080e19',{shape:'detail',emit:1,opacity:(.14+i*.10)*(1-clamp(lift,0,.7))});
      gl.depthMask(true);
    }
    function actorMatrices(x,p,direction,scale) {
      const yaw=turnY(showcase?showcaseAngle+direction*p.turn:direction*((chase?1.24:.44)+p.turn));
      const dimensions=size(scale,scale,scale);
      const root=multiply(multiply(multiply(position(x,p.lift-p.stance.crouch,p.z),
        tilt(-p.bend*direction)),yaw),dimensions);
      const feet=multiply(multiply(position(x,p.lift>.04?p.lift:0,p.z),yaw),dimensions);
      return {root,feet};
    }

    const patternTypes={tabby:1,ticked:1,wave:1,spots:2,calico:3,patch:3,point:4,solid:5,smoke:5,curly:6,shag:6};
    function catPaw(root,center,color,coat,fore=false){
      const [x,y,z]=center;
      draw(root,center,fore?[.122,.098,.137]:[.134,.100,.192],color,{coat});
      if(efficient)return;
      for(let i=-1;i<=1;i++){
        draw(root,[x+i*.063,y-(fore?.019:.023),z+(fore?.085:.140)-Math.abs(i)*.014],
          [.039,fore?.052:.051,.062],color,{shape:'detail',coat});
      }
    }
    function catModel(root,feet,a,p,t) {
      const [build,height,chest,shape,projection,earSize,limbWidth]=catDesign||[1,1,1,1,1,1,1];
      root=multiply(root,size(build,height,chest));
      feet=multiply(feet,size(build,height,chest));
      const long=a.tail==='plume'||a.ears==='tuft';
      const slim=build<.96;
      const fur=a.fur, trim=a.shade, marks=a.marks, jewel=a.color;
      const pattern=a.breed==='Bengal'?11:patternTypes[a.pattern]||5;
      const coat=a.pattern==='skin'?null:{params:[long?1.0:.76,pattern,(a.uniq%17)*.43,0],shade:pattern===11?marks:trim};
      const faceCoat=coat?{params:[...coat.params.slice(0,3),1],shade:trim}:null;
      const neutralCoat=coat?{params:[coat.params[0],5,coat.params[2],0],shade:trim}:null;
      const pawColor=a.pattern==='point'&&!['Birman','Snowshoe'].includes(a.breed)?trim:fur;
      const cheekColor=a.pattern==='point'?trim:a.pattern==='skin'?marks:
        ['solid','smoke','shag'].includes(a.pattern)?fur:marks;

      const bodyCoat=coat?{params:[...coat.params.slice(0,3),2],shade:trim}:null;
      draw(root,[0,1.02,.025],[.413*shape,.57,.324],fur,{coat:bodyCoat});
      draw(root,[0,1.39,.065],[long?.373:.296,.237,.272],fur,{coat});
      if(long){
        draw(root,[0,1.30,.11],[.44,.266,.31],fur,{coat});
        for(const side of [-1,1])for(let i=0;i<3;i++)
          draw(root,[side*(.30+.035*i),1.46+i*.09,.18],[.095,.19,.11],i===1?marks:fur,
            {shape:'cone',rotate:tilt(PI+side*(.41+i*.15)),coat:neutralCoat});
      }
      if(chase){
        const flare=.16+.065*Math.sin(t*3.1)+Math.min(.48,Math.abs(p.turn)*.17+Math.abs(p.paw)*.22);
        draw(root,[0,1.40,-.19],[1.12,1,1],a.cape||a.color,{shape:'mantle',rotate:turnX(flare),stone:5});
      }
      draw(root,[0,1.40,.11],[.356,.066,.299],a.cape,{metal:.28});
      draw(root,[0,1.343,.405],[.063,.074,.035],jewel,{metal:.65});

      draw(root,[0,1.934,.116],[.505*shape,slim?.437:.417,.388],fur,{coat:faceCoat,shape:chase?'portrait':'round'});
      draw(root,[0,1.72,.307],[.331*shape,.225,.218*projection],a.pattern==='point'?trim:fur,{coat:faceCoat});
      const muzzleZ=.31+.215*projection;
      draw(root,[0,1.685,muzzleZ-.076],[.186*shape,.097,.112*projection],cheekColor,{coat:neutralCoat});
      if(a.pattern==='skin'){
        for(let i=0;i<3;i++)draw(root,[0,2.045+i*.054,.477-i*.023],
          [.133-i*.022,.012,.019],trim,{shape:'detail'});
      }
      if(a.breed==='Snowshoe'){
        draw(root,[0,1.91,.473],[.085,.174,.029],fur,{shape:'almond',rotate:tilt(PI)});
      }
      const noseColor=a.pattern==='point'||a.fur==='#30313c'?'#4f3a46':'#8e5660';
      draw(root,[0,1.792,muzzleZ+.096],[.058,.044,.033],noseColor,{shape:'cone',rotate:tilt(PI),metal:.43});
      draw(root,[0,1.742,muzzleZ+.081],[.011,.035,.009],'#674550',{shape:'detail'});
      for(const side of [-1,1]){
        const earX=side*(slim?.397:.366)*shape,fold=a.ears==='fold',round=a.ears==='round'||fold;
        const earY=fold?2.194:round?2.263:2.31+(a.ears==='large'?.056:0)+(earSize-1)*.17;
        const earHeight=(round?.156:a.ears==='large'?.303:.252)*earSize;
        const earTurn=side*(a.ears==='curl'?-.39:-.225);
        const rotation=tilt(earTurn);
        draw(root,[earX,earY,.043],[round?.144:.144,earHeight,.099],fur,
          {shape:round?'round':'cone',rotate:rotation,coat:neutralCoat});
        draw(root,[earX,earY-.026,.125],[.088,earHeight*.59,.030],
          a.pattern==='point'?trim:'#ad777c',{shape:round?'round':'cone',rotate:rotation});
        if(fold)draw(root,[earX,earY-.041,.144],[.104,.063,.094],fur,
          {shape:'detail',rotate:tilt(earTurn),coat:neutralCoat});
        if(a.ears==='curl')draw(root,[earX+side*.034,earY+.104,-.024],[.068,.108,.068],fur,
          {rotate:turnX(-.9),coat:neutralCoat});
        if(a.ears==='tuft')draw(root,[earX+side*.025,earY+.21,.021],[.031,.093,.026],trim,
          {shape:'cone',rotate:tilt(earTurn-side*.08),coat:neutralCoat});

        const blink=Math.max(.1,p.eyes),eyeY=1.956+p.step*.07,eyeX=side*.204*shape;
        const eyeAngle=tilt(side*(slim?.24:.12)),eyeZ=.440;
        const eyeColor=a.breed==='Khao Manee'&&side===1?'#dbad62':a.eyes;
        draw(root,[eyeX,eyeY,eyeZ],[.134,.082*blink,.068],'#342b35',{shape:'almond',rotate:eyeAngle});
        if(blink>.23){
          draw(root,[eyeX+side*.011,eyeY,eyeZ+.044],[.108,.059*blink,.042],eyeColor,
            {shape:'almond',rotate:eyeAngle,metal:.38});
          draw(root,[eyeX+side*.014,eyeY-.004,eyeZ+.077],[.019,.055*blink,.018],'#171925',
            {shape:'detail',rotate:tilt(side*.07),metal:.42});
          draw(root,[eyeX-side*.009,eyeY+.030,eyeZ+.084],[.013,.014,.008],'#eaf5ff',{shape:'detail',emit:.68});
        }
        draw(root,[side*.102,1.738,muzzleZ],[.126,.083,.088],cheekColor,{coat:neutralCoat});
        draw(root,[side*.087,1.696,muzzleZ+.061],[.047,.010,.009],'#6d5354',
          {shape:'detail',rotate:tilt(side*.29)});
        if(!efficient||chase){
          for(let whisker=0;whisker<(efficient?2:3);whisker++){
            const origin=[side*(.108+whisker*.029),1.746-whisker*.019,muzzleZ+.076];
            draw(root,origin,[.008,.009,.006],trim,{shape:'detail'});
            const middle=[side*(.279+whisker*.024),origin[1]+.008+whisker*.015,muzzleZ+.039];
            const tip=[side*(.414+whisker*.032),origin[1]+.042+whisker*.024,muzzleZ-.018];
            const tint=a.pattern==='point'?'#d1bcb3':'#e8d7c4';
            limb(root,origin,middle,.0045,tint);
            limb(root,middle,tip,.0033,tint);
          }
          if(long){
            for(let tuft=0;tuft<2;tuft++)draw(root,[side*(.354+tuft*.027),1.74+tuft*.045,.208+tuft*.008],
              [.095,.15,.126],fur,{shape:'cone',rotate:tilt(side*(2.04+tuft*.16)),coat:neutralCoat});
          }
        }
        const lead=side===p.stance.lead,step=p.step*side;
        const hip=[side*.211,.67,.017];
        const kicking=p.kicking===side;
        const toe=[side*p.stance.spread,.100+Math.max(0,step)*.31,.20+(lead?1:-1)*p.stance.depth+step*.42];
        if(kicking){toe[0]+=side*p.arcKick;toe[1]+=p.knee;toe[2]+=p.kick;}
        leg(root,feet,hip,toe,.116*limbWidth,pawColor,.05,neutralCoat);
        samplePaw('toe'+side,feet,toe);
        catPaw(feet,toe,pawColor,neutralCoat);

        const reach=lead?p.paw:p.offhand, stanceGuard=p.stance.depth*(lead?1:.46), lift=p.overhead*(lead?1:.36);
        const shoulder=[side*.324,1.203,.018];
        const elbow=[side*(.405+reach*.17),.96+reach*.19+p.curl*.19+lift*.52,.16+reach*.21+stanceGuard];
        const hand=[side*(.35-reach*.10),.83+reach*.43+p.curl*.40+lift,.25+reach*.66+stanceGuard];
        if(chase)skinLimb(root,shoulder,elbow,hand,.122*limbWidth,fur,neutralCoat);
        else{
          limb(root,shoulder,elbow,.109*limbWidth,fur,.05,neutralCoat);
          limb(root,elbow,hand,.094*limbWidth,pawColor,.05,neutralCoat);
        }
        samplePaw('hand'+side,root,hand);
        catPaw(root,hand,pawColor,neutralCoat,true);
      }
      if(chase&&a.tail!=='none'&&a.tail!=='bob'){
        const thick=a.tail==='plume'?.134:a.tail==='thick'?.095:.065;
        const tip=[-.51+.08*Math.sin(t*2.4),1.18+.10*Math.cos(t*2.4),-.99-.08*Math.sin(p.turn)];
        skinLimb(root,[-.16,.72,-.15],[-.54,.39,-.94],tip,thick,fur,coat);
        draw(root,tip,[thick*.66,thick*.72,thick*.66],fur,{coat:neutralCoat});
      }else if(a.tail!=='none'){
        const count=a.tail==='bob'?2:6,thick=a.tail==='plume'?.131:a.tail==='thick'?.094:.061;
        let last=[-.218,.675,-.226];
        for(let i=1;i<=count;i++){
          const end=[-.231-i*.093,.67+i*.087+.074*Math.sin(t*2.8-i*.50),-.22-i*.073-p.turn*i*.024];
          limb(root,last,end,thick*(1-i*.088),i%2===0&&a.pattern==='tabby'?trim:fur,.04,neutralCoat);
          last=end;
        }
        draw(root,last,[thick*.58,thick*.64,thick*.58],fur,{shape:'detail',coat:neutralCoat});
      }
    }
    const dogPatterns={
      spots:2,merle:9,brindle:10,saddle:7,blaze:8,tuxedo:12,tricolor:12,cream:12,
      corded:6,curly:6,poodle:6
    };
    function dogModel(root,feet,a,p,t){
      const d=dogDesign;
      const longCoat=['silky','mane','corded','poodle','curly'].includes(d.coat);
      const height=.65+(d.leg-21)*.017, length=d.back*.0085;
      const width=d.depth*.0078, head=d.head*.0104, paw=d.paw*.0054;
      const foreZ=length*.50, hindZ=-length*.59;
      const headY=height+head*.91, headZ=foreZ+head*.32;
      const muzzleLength=.064+d.muzzle*.0086, noseZ=headZ+head*.66+muzzleLength;
      const darkMask=['mask','points'].includes(d.coat);
      const bodyTint=['blaze','tuxedo','tricolor','cream'].includes(d.coat)?d.cream:d.shade;
      const coat=(pattern=5,shade=d.shade)=>({params:[longCoat?.97:.71,pattern,d.seed,0],shade});
      const fur=coat(), bodyCoat=coat(dogPatterns[d.coat]||5,bodyTint);
      const faceCoat=['blaze','tuxedo','tricolor'].includes(d.coat)?coat(8,d.cream):
        ['spots','merle','brindle'].includes(d.coat)?bodyCoat:fur;
      const muzzle=d.coat==='mask'?d.shade:darkMask||['tuxedo','tricolor','blaze','cream','saddle'].includes(d.coat)?d.cream:d.base;

      draw(root,[0,height,-length*.06],[width,.27+width*.17,length],d.base,{coat:bodyCoat});
      draw(root,[0,height-.025,hindZ],[width*.87,width*.89,length*.43],d.base,{coat:bodyCoat});
      draw(root,[0,height+.036,foreZ],[width*.90,width*1.10,length*.46],d.base,{coat:bodyCoat});
      draw(root,[0,height+head*.28,foreZ+.025],[head*.78,head*.90,head*.70],d.base,{coat:fur,rotate:turnX(.31)});
      if(['cream','tuxedo','tricolor','blaze','saddle','mane'].includes(d.coat)){
        draw(root,[0,height-.034,foreZ+length*.364],[width*.59,width*.80,.104],d.cream,{coat:coat(5,d.base)});
      }
      if(d.coat==='mane'||d.tail==='plume'){
        draw(root,[0,height+head*.27,foreZ+.02],[head*1.09,head*.97,head*.74],d.base,{coat:bodyCoat});
      }
      if(d.coat==='corded'||d.coat==='silky'){
        for(const side of [-1,1])for(let i=0;i<4;i++){
          draw(root,[side*width*.75,height-width*.36,hindZ+(i+.4)*length*.40],
            [.077,width*.66,.10],i===0?d.shade:d.base,{shape:'detail',rotate:tilt(-side*.17),coat:fur});
        }
      }

      const liftHead=chase?-.18-.035*Math.sin(t*2.2)+Math.min(.15,Math.abs(p.paw)*.11):0;
      const skull=multiply(multiply(root,position(0,headY,headZ)),turnX(liftHead));
      const snout=multiply(skull,position(0,-headY,-headZ));
      draw(skull,[0,0,0],[head,head*.83,head*.78],d.base,{coat:faceCoat,shape:chase?'portrait':'round'});
      if(d.coat==='mask'){
        draw(skull,[0,-head*.095,head*.63],[head*.70,head*.56,head*.28],d.shade,{coat:fur});
      }
      const muzzleY=headY-head*.29, muzzleZ=noseZ-muzzleLength*.57;
      draw(snout,[0,muzzleY-.024,muzzleZ],[head*.52,head*.28,muzzleLength*.91],muzzle,{coat:coat(5,d.shade)});
      draw(snout,[0,muzzleY-head*.19,muzzleZ-.025],[head*.49,head*.12,muzzleLength*.78],'#49313a',{shape:'detail'});
      draw(snout,[0,muzzleY+.040,noseZ],[head*.35,head*.194,.048],'#272432',{metal:.43});
      if(chase)for(const side of [-1,1]){
        draw(snout,[side*head*.235,muzzleY-.023,muzzleZ+.018],[head*.33,head*.25,muzzleLength*.67],muzzle,{coat:fur});
        draw(snout,[side*head*.15,muzzleY+.044,noseZ+.042],[head*.069,head*.051,.008],'#110e16',{shape:'detail'});
      }
      if(['poodle','curly','crest'].includes(d.coat)){
        for(let i=-1;i<=1;i++)draw(skull,[i*head*.35,head*.65+(.06-Math.abs(i)*.045),.02],
          [head*.48,head*.44,head*.46],d.cream,{coat:bodyCoat});
      }
      for(const side of [-1,1]){
        const eyeX=side*head*.54, eyeY=head*.13, eyeZ=head*.55;
        const blink=Math.max(.25,p.eyes);
        if(d.coat==='points'||d.coat==='tricolor'){
          draw(skull,[eyeX,eyeY+head*.23,eyeZ+.014],[head*.24,head*.10,.035],d.coat==='points'?d.cream:d.shade,{coat:fur});
        }
        draw(skull,[eyeX,eyeY,eyeZ],[head*.247,head*.198*blink,head*.17],'#282435',{shape:'almond',rotate:tilt(side*.17)});
        if(blink>.3){
          draw(skull,[eyeX,eyeY,eyeZ+head*.125],[head*.134,head*.143*blink,.026],d.eyes,{shape:'detail',metal:.38});
          draw(skull,[eyeX,eyeY-.002,eyeZ+head*.174],[head*.072,head*.102*blink,.018],'#1c1725',{shape:'detail'});
          draw(skull,[eyeX-head*.048,eyeY+head*.062,eyeZ+head*.202],[.013,.012,.008],'#fff7e9',{shape:'detail'});
        }
        const hanging=['drop','long','fold'].includes(d.ears);
        const earLength=d.ears==='long'?head*.94:d.ears==='drop'?head*.68:d.ears==='fold'?head*.42:
          d.ears==='half'?head*.53:d.ears==='butterfly'?head*.91:head*.79;
        const earX=side*head*(hanging?.79:.69);
        const earY=hanging?head*.04:head*.76, earZ=hanging?.012:-head*.14;
        const angle=tilt(side*(hanging?.31:d.ears==='butterfly'?-.48:-.22) + p.step*.07);
        draw(skull,[earX,earY,earZ],[head*(d.ears==='butterfly'?.44:.34),earLength,head*.24],
          hanging&&d.coat!=='solid'?d.shade:d.base,{shape:hanging?'round':'cone',rotate:angle,coat:fur});
        if(!hanging){
          draw(skull,[earX,earY-.022,earZ+head*.17],[head*.208,earLength*.64,head*.09],
            '#bd8080',{shape:'cone',rotate:angle});
        }

        for(const front of [false,true]){
          const z=front?foreZ:hindZ;
          const stride=side*(front?1:-1)*p.step;
          const lift=Math.max(0,stride)*.28;
          const spread=width*(front?.70:.79);
          const lunge=front?p.paw*.24*(side===p.stance.lead?1:.55):0;
          const ankle=[side*spread,.080+lift+lunge*.52,z+.064+stride*.33+lunge];
          const hip=[side*spread,height-.09,z];
          const knee=[side*spread*1.035,height*.51,z+(front?.015:.18)+stride*.15];
          const a0=world(root,hip),a1=world(root,knee),a2=world(feet,ankle);
          const legColor=(d.coat==='points'||d.coat==='tricolor')?d.cream:d.base;
          limb(identity(),a0,a1,paw*(front?1.0:1.13),d.base,.05,fur);
          limb(identity(),a1,a2,paw*.79,legColor,.05,fur);
          const marked=['blaze','tuxedo','tricolor','cream'].includes(d.coat);
          draw(feet,[ankle[0],ankle[1],ankle[2]+.045],[paw*1.10,.074,paw*1.40],
            marked?d.cream:legColor,{shape:'detail',coat:fur});
          if(d.coat==='poodle')draw(feet,[ankle[0],ankle[1]+.105,ankle[2]-.04],
            [paw*1.30,.11,paw*1.26],d.cream,{coat:bodyCoat});
        }
      }
      const tiny=d.tail==='nub',short=d.tail==='short'||tiny, curved=['curved','plume','pom'].includes(d.tail);
      const thick=d.tail==='plume'||d.tail==='feather';
      const tailWidth=paw*(thick?.87:tiny?.8:.61), tailLength=(short?tiny?.15:.25:d.tail==='whip'?.75:.60);
      const y=height+.09,z=-length*.91;
      let last=[0,y,z];
      const segments=short?2:4;
      for(let i=1;i<=segments;i++){
        const q=i/segments;
        const bend=Math.sin(t*3.3+d.seed+q*.6)*q*.25;
        const rise=curved?Math.sin(q*2.34)*.48:d.tail==='upright'?q*.54:short?q*.105:q*.03-q*q*.20;
        const next=[bend,y+rise,z-q*tailLength*(curved?.57:1)];
        limb(root,last,next,tailWidth*(1-q*.55),i===segments&&d.coat==='saddle'?d.cream:d.base,.04,fur);
        last=next;
      }
      if(thick||d.tail==='pom')draw(root,last,[tailWidth*.93,tailWidth*1.13,tailWidth*1.34],d.cream,{coat:fur});
    }
    function houndModel(root,feet,a,p,t) {
      if(a.dog&&dogDesign){
        dogModel(root,feet,a,p,t);
        return;
      }
      const brass=a.color,iron=a.body,bone=a.metal,led=a.eye;
      const big=a.rank>=9;
      draw(root,[0,.97,0],[.48,.58,.37],iron,{metal:.65});
      draw(root,[0,1.11,.27],[big?.47:.385,.35,.197],brass,{metal:.74});
      draw(root,[0,1.07,.447],[.162,.157,.046],bone,{metal:.82});
      draw(root,[0,1.07,.487],[.088,.085,.038],led,{emit:.68});
      draw(root,[0,1.54,.09],[.322,.19,.295],bone,{metal:.73});
      draw(root,[0,1.82,.13],[.57,.40,.37],iron,{metal:.68});
      draw(root,[0,1.74,.58],[.404,.19,.30],bone,{metal:.82});
      draw(root,[0,1.815,.813],[.14,.094,.068],'#25283c',{metal:.64});
      draw(root,[0,1.654,.755],[.248,.055,.079],'#36304b',{metal:.21});
      for(const side of [-1,1]){
        draw(root,[side*.43,1.97+a.ear*.045,.055],[.126,.233+a.ear*.038,.145],brass,
          {shape:a.ear%2?'round':'cone',rotate:tilt(side*(a.ear%2?.53:-.36)),metal:.63});
        draw(root,[side*.24,1.92,.438],[.17,.105,.075],'#182337',{metal:.77});
        draw(root,[side*.24,1.92,.509],[.116,.045*Math.max(.28,p.eyes),.031],led,{emit:.78});
        draw(root,[side*.32,1.12,.425],[.044,.043,.026],bone,{metal:.83,shape:'detail'});
        const lead=side===p.stance.lead;
        const step=p.step*side;
        const toe=[side*p.stance.spread,.115+Math.max(0,step)*.32,.23+step*.26+(lead?1:-1)*p.stance.depth];
        leg(root,feet,[side*.28,.68,0],toe,.157,iron,.7);
        draw(feet,toe,[.20,.115,.265],bone,{metal:.76});
        const thrust=lead?p.paw:p.offhand;
        const shoulder=[side*.43,1.23,.02];
        draw(root,shoulder,[.22,.226,.225],brass,{metal:.77});
        const elbow=[side*.53,1.00+p.curl*.32+thrust*.28,.10+thrust*.29];
        const fist=[side*(.55+thrust*.15),.71+thrust*.58+p.curl*.42+p.overhead*(lead?1:.3),.25+thrust*.55+p.curl*.29];
        limb(root,shoulder,elbow,.14,iron,.74);
        limb(root,elbow,fist,.16,bone,.78);
        draw(root,fist,[.208,.159,.204],brass,{metal:.79});
      }
      if(big)for(let i=-1;i<=1;i++){
        draw(root,[i*.205,2.228+(i===0?.09:0),.107],[.08,.19,.082],brass,{shape:'cone',metal:.85});
      }
      const tail=[-.49,.80+Math.sin(t*4)*.115,-.53];
      limb(root,[-.22,.76,-.27],tail,.094,brass,.77);
      draw(root,tail,[.112,.104,.105],bone,{metal:.81,shape:'detail'});
    }
    const skillLooks={
      spark:{edge:'#fff1b3',kind:'spark',speed:1.0},
      frost:{edge:'#e3fcff',kind:'crystal',speed:.48},
      leaf:{edge:'#dbf9b0',kind:'petal',speed:.77},
      star:{edge:'#fff1d7',kind:'comet',speed:1.0},
      water:{edge:'#d5f9ff',kind:'wave',speed:.62},
      wind:{edge:'#e7ffef',kind:'ribbon',speed:1.27},
      gear:{edge:'#ffe3b5',kind:'gear',speed:.54},
      shadow:{edge:'#e2cdff',kind:'eclipse',speed:.66}
    };
    const looks=theme=>Object.hasOwn(skillLooks,theme)?skillLooks[theme]:skillLooks.spark;
    const cueDuration={shot:280,dodge:390,parry:420,clash:480,tag:530,boss:880};
    const cues=[];
    const effectsLow=()=>Boolean(window.PawtopiaBattleEffects?.low?.());
    function seal(point,radius,tint,opacity,etched=false,heading=0){
      draw(identity(),[point[0],.024,point[2]],[radius,1,radius],tint,
        {shape:'plane',stone:etched?4:3,opacity,emit:1,rotate:turnY(heading)});
    }
    function skillEffect(root,profile,p,action,t,theme){
      const ultimate=action==='ultimate',guard=action==='guard';
      if(p.force<.10||(!guard&&!ultimate&&action!=='signature'&&action!=='cast'))return;
      const tint=guard?'#76e6ca':profile.color;
      const look=looks(theme);
      const count=efficient?8:16;
      gl.depthMask(false);
      if(ultimate||guard){
        seal(world(root,[0,0,0]),.64+p.force*(ultimate?1.34:.44),tint,p.force*.68,ultimate,t*2.5);
      }
      for(let i=0;i<count;i++){
        const a=i*TAU/count+t*5.1*look.speed;
        const wave=Math.sin(i*2.4+t*8.0);
        let radius=(.48+p.force*.52)*(ultimate?1.34:1);
        let height=(guard?.95:1.48)+wave*.24;
        let scale=[.065,.038,.045],shape='detail';
        switch(guard?'wave':look.kind){
          case 'spark': radius*=1+.19*wave;scale=[.18,.022,.027];break;
          case 'crystal': height+=p.force*.42;scale=[.057,.18,.060];shape='cone';break;
          case 'petal': height+=.13*Math.cos(a);scale=[.12,.052,.036];shape='almond';break;
          case 'comet': height+=.57*(i%4)/4;scale=[.13,.027,.044];break;
          case 'wave': height=guard?.94+Math.sin(a)*.16:1.18+Math.sin(a*2)*.21;scale=[.12,.026,.048];break;
          case 'ribbon': radius*=1.20;height+=Math.sin(a*2)*.22;scale=[.23,.020,.034];break;
          case 'gear': height=1.30+.27*(i%2);scale=[.081,.048,.058];break;
          case 'eclipse': height=1.05+.16*wave;radius*=1.18;scale=[.18,.037,.070];break;
        }
        const x=Math.cos(a)*radius,z=.22+Math.sin(a)*radius*.72;
        draw(root,[x,height,z],scale,i%4===0?look.edge:tint,
          {shape,rotate:tilt(a*.9),opacity:p.force*(i%4===0?.91:.69),emit:.92});
      }
      gl.depthMask(true);
    }
    function renderCues(now){
      for(let i=cues.length-1;i>=0;i--){
        const cue=cues[i],progress=(now-cue.time)/cue.duration;
        if(progress>=1){cues.splice(i,1);continue;}
        const t=clamp(progress,0,1),fade=(1-t)**1.3;
        const {point,to,tint,kind}=cue;
        const white=looks(cue.theme).edge;
        gl.depthMask(false);
        if(kind==='shot'){
          const count=efficient?5:8;
          const angle=Math.atan2(to[0]-point[0],to[2]-point[2]);
          for(let j=count-1;j>=0;j--){
            const flight=clamp(t-j*.062,0,1);
            const at=point.map((value,axis)=>mix(value,to[axis],flight));
            at[1]+=.23*Math.sin(PI*flight);
            draw(identity(),at,j===0?[.105,.089,.25]:[.054,.043,.15],j===0?white:tint,
              {shape:'detail',rotate:turnY(angle),opacity:(1-j/(count+.5))*(j>0?.79:1),emit:1});
          }
        }else{
          const limit=kind==='boss'?1.86:kind==='clash'||kind==='parry'?1.40:1.12;
          seal(point,.25+t*limit,tint,fade*.76,kind!=='dodge',t*2);
          const count=efficient?6:11;
          for(let j=0;j<count;j++){
            const a=j*TAU/count+t*(kind==='clash'?1.7:.55),radius=.24+t*limit;
            const y=(kind==='clash'?point[1]:.25)+Math.sin(PI*t)*(.46+j%3*.15);
            const at=[point[0]+Math.cos(a)*radius,y,point[2]+Math.sin(a)*radius];
            draw(identity(),at,kind==='dodge'?[.24,.026,.039]:[.038,.10,.042],
              j%3===0?white:tint,{shape:'detail',rotate:tilt(a),emit:.9,opacity:fade*.75});
          }
        }
        gl.depthMask(true);
      }
    }
    function current(side,now) {
      const tr=tracks[side],dt=Math.max(0,now-tr.time);
      if(tr.name==='idle')return ['idle',now*.001];
      if(tr.end==='victory'&&tr.name==='victory')return ['victory',(dt%1250)/1250];
      if(dt>=tr.duration)return tr.end==='idle'?['idle',now*.001]:[tr.end,1];
      return [tr.name,clamp(dt/tr.duration,0,1)];
    }
    let fighterGap=3.18,fighterCenter=0;
    const pillars=[{x:2.3,z:-1.6},{x:2.7,z:1.8},{x:-1.4,z:-2.2},{x:3.4,z:-.3}];
    const breaks=new Map();
    const contact={};
    function templePillars(now,steady){
      for(const pillar of pillars){
        const {x,z}=pillar;
        draw(identity(),[x,.09,z],[.47,.11,.47],'#42516a',{shape:'detail'});
        if(!breaks.has(pillar)){
          draw(identity(),[x,.40,z],[.23,.42,.23],'#384a68',{shape:'cone'});
          draw(identity(),[x,.75,z],[.19,.49,.19],'#557fd0',{shape:'cone',rotate:tilt(.19),metal:.55});
          draw(identity(),[x,.86,z],[.134,.23,.134],'#8eedec',{shape:'cone',rotate:tilt(.19),emit:.57});
          continue;
        }
        const t=steady?1:clamp((now-breaks.get(pillar))/590,0,1);
        for(let i=0;i<5;i++){
          const a=i*2.4,travel=(.28+i*.083)*t;
          const height=(1-t)*.72+t*.09+Math.sin(PI*t)*(.28+i*.045);
          draw(identity(),[x+Math.cos(a)*travel,height,z+Math.sin(a)*travel],
            [.095+i*.014,.13,.11],i%2?'#67d6de':'#596785',{shape:'cone',rotate:tilt(a+2*t)});
        }
      }
    }
    let cameraX=0,cameraZ=0,cameraTime=0,pausedAt=null;
    function render(now) {
      raf=0;
      if(lost||!visible||document.hidden)return;
      if(pausedAt!==null)now=pausedAt;
      if(pausedAt===null&&efficient&&now-lastFrame<31){schedule();return;}
      lastFrame=now;
      const width=canvas.clientWidth,height=canvas.clientHeight;
      if(width<2||height<2){if(!floorOnly)schedule();return;}
      const pixel=Math.min(window.devicePixelRatio||1,efficient?(chase&&!effectsLow()?clamp(Math.sqrt(260000/(width*height)),1,1.5):1):1.65);
      const w=Math.round(width*pixel),h=Math.round(height*pixel);
      if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;}
      gl.viewport(0,0,w,h);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0,0,0,0);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      const ratio=w/h, steady=Boolean(reduced?.matches);
      const low=steady||effectsLow();
      const after=impact&&!low?clamp((now-impact.time)/impact.duration,0,1):1;
      const kick=Math.sin(after*PI)*.12*(impact?.kind==='finisher'?1.86:impact?.power?1.38:1);
      // Preserve the contact pose briefly without delaying input, attacks or the warning clock.
      const age=impact?Math.max(0,now-impact.time):0;
      const hold=chase&&!low&&(impact?.power||impact?.kind==='counter')?(impact.kind==='finisher'?72:42):0;
      const lag=Math.min(age,hold)*clamp(1-Math.max(0,age-hold)/105,0,1);
      const actorTime=now-lag;
      const [petAction,phase]=current('pet',actorTime);
      const body=pet?motion(petAction,phase,petStance,steady):{shift:0,z:0};
      const follow=1-Math.exp(-clamp((now-cameraTime)/1000,0,.12)*9);
      cameraTime=now;
      cameraX+=(fighterCenter-fighterGap*.32+body.shift*.40-cameraX)*follow;
      cameraZ+=(body.z*.43-cameraZ)*follow;
      const portrait=clamp((1.3-ratio)/.75,0,1);
      const distance=showcase?Math.max(4.65,3.10/Math.max(.45,ratio)):
        chase?Math.max(5.25+Math.max(0,fighterGap-2.0)*.27,4.95/Math.max(.55,ratio)):Math.max(6.4,8.3/ratio);
      const baseView=multiply(position(-kick*.25,showcase?-1.18:chase?-1.29:-1.42,-distance+kick),turnX(showcase?.08:chase?.10:.18));
      const angle=chase?.91-portrait*.18-.19*clamp((2.6-fighterGap)/1.5,0,1)+(steady?0:kick*.16):0;
      const view=chase?multiply(multiply(baseView,turnY(angle)),position(-cameraX-.54+portrait*.30,0,-cameraZ-.13)):baseView;
      const projection=multiply(perspective(ratio),view);
      gl.uniformMatrix4fv(uniforms.view,false,projection);
      const eye=chase?[0,4,8].map(col=>{
        return -(view[col]*view[12]+view[col+1]*view[13]+view[col+2]*view[14]);
      }):[0,2.4,8];
      gl.uniform3fv(uniforms.eyePosition,eye);
      gl.uniform1f(uniforms.arenaLighting,chase?1:0);
      const flare=chase&&!low&&impact?Math.max(0,1-age/210)**2:0;
      if(flare){
        gl.uniform4f(uniforms.spark,...impact.point,flare*(impact.power?.88:.55));
        gl.uniform3fv(uniforms.sparkColor,rgb(impact.kind==='counter'?'#75ffdb':impact.tint));
      }else gl.uniform4f(uniforms.spark,0,0,0,0);
      tracing=chase&&!low&&petAction.startsWith('combo');
      if(!tracing||traceMove!==petAction||phase<tracePhase)pawPaths.clear();
      traceMove=petAction;tracePhase=phase;traceTime=actorTime;
      draw(identity(),[0,0,0],[5.5,1,4.4],'#596171',
        {shape:'plane',stone:chase?2:1,opacity:chase?.88:1});
      if(chase)templePillars(now,steady);
      const elapsed=steady?0:actorTime*.001;
      for(const [side,profile,stance,direction] of [['pet',pet,petStance,1],['foe',foe,foeStance,-1]]){
        if(!profile)continue;
        const [action,t]=current(side,actorTime);
        const p=motion(action,t,stance,steady);
        const x=showcase?direction*p.shift*.22:fighterCenter+direction*(-fighterGap*.5+Math.min(p.shift,Math.max(.08,fighterGap-.83)));
        shadow(x,p.z,p.lift);
        const scale=side==='foe'?
          (showcase&&profile.dog?1.12:(profile.dog?Math.max(chase?.96:.70,profile.size):profile.size)*(profile.rank>=9?1.10:1)):
          .96+(profile.uniq%5)*.018;
        const {root,feet}=actorMatrices(x,p,direction,scale);
        if(chase&&side==='pet'&&action.startsWith('combo')){
          // Anchor the foot frame to the starting stance while the hips transfer weight.
          feet[12]=fighterCenter+direction*(-fighterGap*.5);
          feet[14]=0;
        }
        if(chase){
          const point=world(root,[0,side==='foe'&&profile.dog?1.48:2.14,.06]);
          const clip=[0,1,3].map(i=>projection[i]*point[0]+projection[i+4]*point[1]+projection[i+8]*point[2]+projection[i+12]);
          contact[side]={x:clamp(.5+clip[0]/(2*clip[2]),.1,.9),y:clamp(.5-clip[1]/(2*clip[2]),.25,.80),world:point};
        }
        if(side==='pet')catModel(root,feet,profile,p,elapsed);
        else houndModel(root,feet,profile,p,elapsed);
        if(!low)skillEffect(root,side==='pet'?{color:style?.color||profile.color}:profile,p,action,t,side==='pet'?style?.type:'gear');
      }
      if(chase&&pet&&!low&&['charge','slipLeft','slipRight'].includes(petAction)){
        const pulse=Math.sin(PI*phase);
        for(let i=0;i<5;i++){
          const lane=(i-2)*.12;
          draw(identity(),[cameraX-.32-phase*.38,1.10+lane,body.z+lane*.7],[.35*pulse+.012,.013,.018],pet.color,{shape:'detail',emit:.85,opacity:.60*pulse});
        }
      }
      if(tracing)paintTrails();
      if(chase&&!low)renderCues(now);
      if(after<1 && impact){
        const count=efficient?7:14;
        const fade=1-after;
        const special=['finisher','signature','counter','clash'].includes(impact.kind);
        const color=impact.kind==='counter'?'#75ffdb':impact.tint;
        const core=looks(impact.theme).edge;
        gl.depthMask(false);
        const [baseX,baseY,baseZ]=impact.point;
        if(impact.power||special){
          const spread=.28+after*(impact.kind==='finisher'?2.25:1.56);
          seal(impact.point,spread,color,fade*.75,special,after*1.9);
          if(impact.kind==='finisher')seal(impact.point,spread*.72,core,fade*.66,true,-after*2.1);
        }
        for(let i=0;i<count;i++){
          const a=i*TAU/count+i*.43, radius=.14+after*((special?1.05:.72)+i%3*.21);
          const x=baseX+Math.cos(a)*radius,y=baseY+Math.sin(a)*radius+after*.22;
          draw(identity(),[x,y,baseZ+.17+after*.12],[.077+fade*(special?.19:.11),.027,.039],
            i%3===0?core:color,{shape:'detail',rotate:tilt(a),opacity:fade,emit:.96});
        }
        gl.depthMask(true);
      }
      if(pausedAt===null&&!floorOnly&&(!steady||Object.values(tracks).some(t=>t.name!=='idle'&&now-t.time<t.duration)))schedule();
    }
    function schedule(){
      if(!raf && !lost && visible && !document.hidden)raf=window.requestAnimationFrame(render);
    }
    function pose(side,name,duration=1,end='idle'){
      tracks[side]={name,time:window.performance.now(),duration:Math.max(1,duration),end};
      schedule();
    }
    function roster(cat,enemy,kit,options={}){
      pet=cat;foe=enemy;style=kit?.theme;
      catDesign=designFor(cat);
      dogDesign=enemy?.dog?designFor(enemy):null;
      petStance=cat?profileFor(cat):null;
      foeStance=enemy?profileFor(enemy,true):null;
      efficient=options.efficient===true;
      if(options.finished==='win'||options.finished==='loss'){
        const won=options.finished==='win';
        pose('pet',won?'victory':'defeat',1,won?'victory':'defeat');
        pose('foe',won?'defeat':'victory',1,won?'defeat':'victory');
      }else if(!options.busy){
        pose('pet','idle');pose('foe','idle');
      }
      schedule();
    }
    canvas.addEventListener('webglcontextlost',event=>{
      event.preventDefault();
      lost=true;
      if(raf)window.cancelAnimationFrame(raf);
      stage.classList.remove(floorOnly?'battle-has-floor':'battle-has-3d');
    });
    if(typeof IntersectionObserver==='function'){
      new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting!==false;schedule();}).observe(stage);
    }
    if(typeof ResizeObserver==='function')new ResizeObserver(schedule).observe(canvas);
    document.addEventListener('visibilitychange',schedule);
    reduced?.addEventListener?.('change',schedule);
    stage.classList.add(floorOnly?'battle-has-floor':'battle-has-3d');
    schedule();
    return {roster,pose,spacing(gap,center=0){fighterGap=gap;fighterCenter=center;},
      setView(degrees){showcaseAngle=degrees*PI/180;schedule();},
      setPaused(value){
        const now=window.performance.now();
        if(value){
          if(pausedAt===null)pausedAt=now;
        }else if(pausedAt!==null){
          const elapsed=now-pausedAt;
          for(const track of Object.values(tracks))track.time+=elapsed;
          for(const [pillar,time] of breaks)breaks.set(pillar,time+elapsed);
          if(impact)impact.time+=elapsed;
          for(const cue of cues)cue.time+=elapsed;
          pausedAt=null;
          cameraTime=now;
        }
        schedule();
      },
      resetArena(){
        breaks.clear();cues.length=0;impact=null;
        delete contact.pet;delete contact.foe;
        schedule();
      },
      active:()=>!lost,
      anchor(who){return contact[who];},
      cue(kind,side,tint,theme,duration){
        if(!chase||lost||effectsLow()||reduced?.matches||!Object.hasOwn(cueDuration,kind))return;
        const other=side==='pet'?'foe':'pet';
        const from=contact[side]?.world||[fighterCenter+(side==='pet'?-1:1)*fighterGap*.5,1.12,.35];
        const to=contact[other]?.world||[fighterCenter+(side==='pet'?1:-1)*fighterGap*.5,1.12,.35];
        const point=kind==='clash'?from.map((v,i)=>(v+to[i])*.5):from;
        if(cues.length>=4)cues.shift();
        cues.push({kind,side,point,to,tint,theme,duration:duration||cueDuration[kind],time:window.performance.now()});
        schedule();
      },
      cancelCue(kind,side){
        for(let i=cues.length-1;i>=0;i--){
          if(cues[i].kind===kind&&cues[i].side===side)cues.splice(i,1);
        }
      },
      hit(who,tint,power,kind='strike',theme='spark'){
        if(chase&&power){
          const targetX=fighterCenter+(who==='pet'?-1:1)*fighterGap*.5;
          const nearest=pillars.filter(p=>!breaks.has(p)).sort((a,b)=>Math.hypot(a.x-targetX,a.z)-Math.hypot(b.x-targetX,b.z))[0];
          if(nearest)breaks.set(nearest,window.performance.now());
        }
        const point=contact[who]?.world||[fighterCenter+(who==='pet'?-1:1)*fighterGap*.5,1.25,.42];
        impact={time:window.performance.now(),point,tint,power,kind,theme,
          duration:kind==='finisher'?640:kind==='counter'||kind==='clash'?485:385};
        schedule();
      }
    };
  }
  window.PawtopiaBattle3D=Object.freeze({create,profileFor,designFor});
})();
