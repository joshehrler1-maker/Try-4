(() => {
  'use strict';
  const byId=id=>document.getElementById(id);
  const group=byId('showcase-group'), fighter=byId('showcase-fighter');
  const stage=byId('showcase-stage'), canvas=byId('showcase-canvas'), image=byId('showcase-art');
  const angle=byId('showcase-angle'), animate=byId('showcase-animate'), caption=byId('showcase-caption');
  const data=window.PawtopiaBattleData, cats=window.PawtopiaBattleCharacterArt, dogs=window.PawtopiaBattleFoeArt;
  if(!stage||!data||!cats||!dogs)return;
  const rosters={
    cats:data.breeds.map((name,index)=>({id:name,name,path:'assets/scenes/pawtopia-fighters/cat-'+String(index+1).padStart(2,'0')+'.png'})),
    dogs:data.foes.filter(foe=>!foe.isBoss),
    boss:data.foes.filter(foe=>foe.isBoss)
  };
  const scene=window.PawtopiaBattle3D?.create(canvas,stage,{showcase:true});
  const current=()=>rosters[group.value].find(entry=>entry.id===fighter.value);
  function draw(){
    const entry=current();
    if(!entry)return;
    const isCat=group.value==='cats', has3D=Boolean(scene?.active());
    const model=isCat?cats.getArt(entry.name):dogs.profile(entry);
    const kit=isCat?data.kitFor(entry.name):null;
    canvas.hidden=!has3D;
    image.hidden=has3D;
    animate.disabled=angle.disabled=!has3D;
    canvas.setAttribute('aria-label','3D model of '+entry.name);
    if(has3D){
      scene.roster(isCat?model:null,isCat?null:model,kit,{efficient:true});
      scene.setView(Number(angle.value));
    }else{
      image.alt='Battle artwork for '+entry.name;
      const fallback=()=> 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(
        isCat?cats.svgForBreed(entry.name,'idle',3):dogs.drawing(model));
      image.onerror=()=>{image.onerror=null;image.src=fallback();};
      image.src=entry.path||(model.dog?'assets/scenes/pawtopia-dogs/'+model.id+'.png':fallback());
    }
    const detail=isCat?kit.signature:entry.isBoss?'Final boss':entry.sizeLabel;
    caption.textContent=entry.name+' · '+detail+(has3D?'':' · Illustration preview');
    animate.textContent=isCat?'Play signature move':'Play charge';
  }
  function selectRoster(){
    fighter.replaceChildren(...rosters[group.value].map(entry=>{
      const option=document.createElement('option');
      option.value=entry.id;
      option.textContent=entry.name;
      return option;
    }));
    fighter.disabled=rosters[group.value].length===1;
    draw();
  }
  group.addEventListener('change',selectRoster);
  fighter.addEventListener('change',draw);
  angle.addEventListener('input',()=>scene?.setView(Number(angle.value)));
  animate.addEventListener('click',()=>{
    if(group.value==='cats')scene?.pose('pet','signature',850);
    else scene?.pose('foe','charge',700);
  });
  canvas.addEventListener('webglcontextlost',draw);
  selectRoster();
})();