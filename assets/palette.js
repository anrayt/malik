
'use strict';
const HumonPalette=(()=>{
 const root=document.documentElement;
 const key='humon.corporate.colours.v1';
 const presets={mint:['#5DCCB8','#0A1412'],blue:['#0844C7','#102342']};
 const styles=getComputedStyle(root);
 const defaults=['brand','ink'].map((k,i)=>styles.getPropertyValue('--'+k).trim().toUpperCase()||presets.mint[i]);
 function luminance(col){
  const rgb=col.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
 }
 const valid=pair=>pair?.length===2&&pair.every(s=>/^#[0-9A-F]{6}$/i.test(s))&&luminance(pair[1])<=.1;
 const base=valid(defaults)?defaults:presets.mint;
 const decode=s=>/^[0-9a-f]{6}-[0-9a-f]{6}$/i.test(s)?s.toUpperCase().split('-').map(x=>'#'+x):null;
 let saved;
 try{saved=localStorage.getItem(key)}catch{}
 const carried=location.protocol==='file:'?new URLSearchParams(location.search).get('colours'):null;
 const initial=decode(carried||saved);
 let current=base;
 const value=()=>current.map(c=>c.slice(1)).join('-');
 function apply(pair){
  current=pair;
  const [brand,ink]=pair;
  root.style.setProperty('--brand',brand);
  root.style.setProperty('--ink',ink);
  const light=luminance(brand);
  const onWhite=1.05/(light+.05);
  const onInk=(light+.05)/(luminance(ink)+.05);
  root.dataset.tone=onWhite>=4.5?'deep':'bright';
  root.style.setProperty('--on-brand',onWhite>=4.5?'#FFFFFF':onInk>=4.5?ink:'#000000');
  root.style.setProperty('--logo-ink',onInk>=4.5?brand:'#FFFFFF');
  root.style.setProperty('color-scheme','light');
 }
 apply(valid(initial)?initial:base);
 let cleanup=()=>{};
 function mount(changed){
  cleanup();
  const $=sel=>document.querySelector(sel);
  const button=$('[data-tone-toggle]'),box=$('#colour-box');
  if(!button||!box)return;
  button.hidden=false;
  const status=$('[data-tone-status]'),code=$('[data-tone-code]');
  const fields=['brand','ink'];
  function sync(){
   fields.forEach((f,i)=>{
    $('[data-picker='+f+']').value=current[i];
    $('[data-hex='+f+']').value=current[i];
   });
   for(const name in presets)$('[data-tone='+name+']').setAttribute('aria-pressed',String(current.join()===presets[name].join()));
   status.textContent='Changes apply only in this browser.';
   code.hidden=true;
  }
  function update(pair){
   if(!valid(pair)){status.textContent='Choose darker ink for readable text on white.';return false}
   apply(pair);sync();
   try{if(pair.join()===base.join())localStorage.removeItem(key);else localStorage.setItem(key,value())}
   catch{status.textContent='Preview applies to this session.'}
   changed();return true;
  }
  function toggle(open,focus=false){
   box.hidden=!open;button.setAttribute('aria-expanded',String(open));
   if(open){
    if($('[data-find]')?.getAttribute('aria-expanded')==='true')$('[data-close]').click();
    sync();$('[data-tone=mint]').focus({preventScroll:true});
   }else if(focus)button.focus({preventScroll:true});
  }
  const outside=e=>{if(!box.hidden&&!box.contains(e.target)&&!button.contains(e.target))toggle(false)};
  const escape=e=>{if(e.key==='Escape'&&!box.hidden)toggle(false,true)};
  document.addEventListener('click',outside);document.addEventListener('keydown',escape);
  cleanup=()=>{document.removeEventListener('click',outside);document.removeEventListener('keydown',escape)};
  button.onclick=()=>toggle(box.hidden);
  $('[data-tone-close]').onclick=()=>toggle(false,true);
  $('[data-tone-reset]').onclick=()=>update(base);
  for(const name in presets)$('[data-tone='+name+']').onclick=()=>update(presets[name]);
  fields.forEach((f,i)=>{
   const picker=$('[data-picker='+f+']'),input=$('[data-hex='+f+']');
   if(picker.type!=='color'){picker.hidden=true;picker.parentElement.onclick=()=>input.select()}
   const set=v=>{
    const pair=current.slice();
    pair[i]='#'+v.replace(/^#/,'').toUpperCase();
    return update(pair);
   };
   picker.oninput=()=>{if(!set(picker.value))picker.value=current[i]};
   const commit=()=>{
    if(!/^#?[0-9a-f]{6}$/i.test(input.value.trim())){
     status.textContent='Enter a six-digit HEX colour.';input.value=current[i];
    }else if(!set(input.value.trim()))input.value=current[i];
   };
   input.onchange=commit;
   input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();commit();input.select()}};
  });
  $('[data-tone-copy]').onclick=async()=>{
   code.value=`:root {\n  --brand: ${current[0]};\n  --ink: ${current[1]};\n}`;
   try{
    await navigator.clipboard.writeText(code.value);
    status.textContent='Copied. Paste into palette.css.';
   }catch{
    code.hidden=false;code.focus();code.select();status.textContent='Copy these lines into palette.css.';
   }
  };
  sync();
 }
 return {mount,value};
})();
