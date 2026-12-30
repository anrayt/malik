
'use strict';
// Lazy-load the YouTube IFrame API only when someone presses Play.
let tvAPI;
function youtubeAPI(){
 if(window.YT?.Player) return Promise.resolve(window.YT);
 if(!tvAPI) tvAPI = new Promise((resolve,reject) => {
  const script = document.createElement('script');
  window.onYouTubeIframeAPIReady = () => resolve(window.YT);
  script.src = 'https://www.youtube.com/iframe_api';
  script.onerror = () => { tvAPI = null; reject(new Error('YouTube API unavailable')); };
  document.head.append(script);
 });
 return tvAPI;
}

function mountVideo(page){
 const trigger = document.querySelector('a[data-video]');
 const dialog = page==='home' && document.querySelector('.tv-player');
 const scope = dialog || document;
 // Direct YouTube links still work without JS or when opened as a local file.
 if(!trigger || !/^https?:$/.test(location.protocol) || (page==='home' && !dialog?.showModal)) return;
 const slot = scope.querySelector('.tv-frame');
 const title = scope.querySelector('#video-title').textContent;
 let cancel = () => {};
 trigger.onclick = event => {
  if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
  event.preventDefault();
  cancel();
  const frame = document.createElement('iframe');
  frame.title = title;
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  const params = new URLSearchParams({autoplay:'1',playsinline:'1',rel:'0',enablejsapi:'1',origin:location.origin});
  frame.src = 'https://www.youtube-nocookie.com/embed/' + trigger.dataset.video + '?' + params;
  let active = true;
  let player;
  const fallback = () => {
   if(!active || !slot.isConnected) return;
   cancel();
   const link = document.createElement('a');
   link.className = 'watch-direct';
   link.href = trigger.href;
   link.target = '_blank';
   link.rel = 'noopener';
   const image = trigger.querySelector('img') || document.querySelector('.tv-thumb img');
   if(image) link.append(image.cloneNode(true));
   const label = document.createElement('span');
   label.textContent = 'Watch on YouTube ↗';
   link.append(label);
   slot.replaceChildren(link);
   link.focus({preventScroll:true});
  };
  const timer = setTimeout(fallback, 12000);
  cancel = () => {
   active = false;
   clearTimeout(timer);
   player?.destroy();
   slot.replaceChildren();
  };
  if(dialog) dialog.showModal();
  slot.replaceChildren(frame);
  if(!dialog) frame.focus();
  youtubeAPI().then(YT => {
   if(!active || !slot.isConnected) return;
   player = new YT.Player(frame, { events: {
    onReady: () => clearTimeout(timer),
    onError: fallback
   }});
  }).catch(fallback);
 };
 if(dialog){
  dialog.onclick = event => {
   if(event.target !== dialog) return;
   const box = dialog.getBoundingClientRect();
   if(event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  };
  dialog.onclose = () => { cancel(); cancel = () => {}; };
 }
}

function mountHumon(app){
 const $=(s,ctx=document)=>ctx.querySelector(s);
 const each=(s,f)=>document.querySelectorAll(s).forEach(f);
 const page=document.body.dataset.page;
 const printButton=$('[data-print-letter]');
 if(printButton && typeof window.print==='function'){
  printButton.hidden=false;
  printButton.onclick=()=>window.print();
 }
 const qp=new URLSearchParams(app.parameters);
 const cap=n=>Math.min(99,Math.max(0,parseInt(n,10)||0));
 const amount=n=>(15*n)+',00 €';
 const text=(sel,t)=>each(sel,e=>e.textContent=t);
 const pressed=(sel,key,v)=>each(sel,e=>e.setAttribute('aria-pressed',String(e.dataset[key]===v)));
 const colors=['zen','ocean','ufo','cola','frosted','dream'];
 const colorArg=colors.includes(qp.get('color'))?qp.get('color'):'ufo';
 const sizeArg=qp.get('shape')==='top-s'?'top-s':'top';
 const src=(c,s)=>app.asset(c+(s==='top-s'?'-s':'')+'.webp');
 let bag=cap(app.getBag());
 if(app.queryBag && qp.has('bag'))bag=cap(qp.get('bag'));
 const linkState=(link,key,value)=>{
  const u=app.read(link);
  if(!value)u.searchParams.delete(key);else u.searchParams.set(key,value);
  link.href=app.href(u);
 };
 function syncNav(){
  if(app.queryBag)each('a[href]',e=>{if(e.protocol==='file:')linkState(e,'bag',String(bag));if(e.protocol==='file:')linkState(e,'colours',HumonPalette.value())});
  text('[data-count]',bag);
 }
 function change(values){
  for(const [k,v] of Object.entries(values)){
   if(v)qp.set(k,v);else qp.delete(k);
  }
  if(app.queryBag)qp.set('bag',bag);
  app.update(qp.toString());syncNav();
 }
 function saveBag(q){
  bag=cap(q);app.setBag(bag);change({});
 }
 HumonPalette.mount(()=>{if(app.queryBag)change({colours:HumonPalette.value()})});
 syncNav();
 const finder=$('[data-find]'), panel=$('.findbar');
 if(finder){
  function toggle(open){
   panel.hidden=!open;finder.setAttribute('aria-expanded',String(open));
   if(open)$('input',panel).focus();else finder.focus();
  }
  finder.onclick=e=>{if(!e.metaKey&&!e.ctrlKey){e.preventDefault();toggle(panel.hidden)}};
  $('[data-close]').onclick=()=>toggle(false);
  panel.onkeydown=e=>{if(e.key==='Escape')toggle(false)};
 }
 function search(needle){
  const words=needle.toLowerCase().trim().split(/\s+/);
  let hits=0;
  each('[data-result-key]',row=>{
   const full=row.dataset.resultKey;
   row.hidden=!words.every(word=>word==='top'?full.includes('| top '):full.includes(word));
   if(!row.hidden)hits++;
  });
  text('[data-result]',hits+(hits===1?' product':' products')+(needle?' for “'+needle+'”':''));
  $('[data-missing]').hidden=!!hits;
 }
 if(page==='search'){
  const field=$('.searchform input');
  field.value=(qp.get('search')||'').slice(0,80);
  search(field.value);
  field.oninput=()=>{search(field.value);change({search:field.value})};
 }
 each('[data-findform]',form=>form.onsubmit=e=>{
  e.preventDefault();
  const q=form.elements.search.value.trim();
  if(page==='search'){
   $('.searchform input').value=q;
   search(q);change({search:q});panel.hidden=true;finder.setAttribute('aria-expanded','false');
   $('.searchform input').focus();
  }else{
   linkState(finder,'search',q);
   app.go(finder.href);
  }
 });
 if(page==='home' || page==='tv') mountVideo(page);
 if(page==='home'){
  const pick=family=>{
   pressed('[data-family]','family',family);
   each('[data-line]',line=>line.hidden=family!=='both'&&line.dataset.line!==family);
   change({family});
  };
  each('[data-family]',b=>b.onclick=()=>pick(b.dataset.family));
  pick(['top','top-s','both'].includes(qp.get('family'))?qp.get('family'):'top');
 }
 if($('.gallery')){
  const select=view=>{
   pressed('[data-view]','view',view);
   each('[data-panel]',p=>p.hidden=p.dataset.panel!==view);
   change({view});
  };
  each('[data-view]',b=>b.onclick=()=>select(b.dataset.view));
  const active=Array.from(document.querySelectorAll('[data-view]')).find(b=>b.dataset.view===qp.get('view'));
  select(active?active.dataset.view:'side');
 }
 if(page==='products'){
  function show(filter){
   pressed('[data-filter]','filter',filter);
   each('[data-group]',g=>g.hidden=filter!=='0'&&g.dataset.group!==filter);
   change({filter});
  }
  each('[data-filter]',b=>b.onclick=()=>show(b.dataset.filter));
  const active=Array.from(document.querySelectorAll('[data-filter]')).find(b=>b.dataset.filter===qp.get('filter'));
  show(active?active.dataset.filter:'0');
 }
 if(page==='shape'){
  function compare(c){
   pressed('[data-preview]','preview',c);
   each('[data-sample]',(img,i)=>{
     const shape=i?'top-s':'top';
     img.src=src(c,shape);img.alt=c.toUpperCase()+' '+shape.toUpperCase();
   });
   each('[data-sample-link]',a=>{
    const u=app.read(a);u.pathname=u.pathname.replace(/[^/]+-top(-s)?\.html$/,c+'-top$1.html');a.href=app.href(u);
   });
   change({color:c});
  }
  each('[data-preview]',b=>b.onclick=()=>compare(b.dataset.preview));
  compare(colorArg);
 }
 if(page==='bag'||page==='cart'){
  let qty=page==='cart'?bag:1;
  function show(){
   if(page==='cart'){
    $('[data-basket]').hidden=!qty;
    $('[data-empty]').hidden=!!qty;
    text('[data-total]',amount(qty));
   }
   text('[data-qty]',qty);
   $('[data-step="-1"]').disabled=qty<=1;
   $('[data-step="1"]').disabled=qty>=99;
  }
  each('[data-step]',button=>button.onclick=()=>{
   qty=Math.max(1,cap(qty+Number(button.dataset.step)));
   if(page==='cart')saveBag(qty);
   show();
  });
  if(page==='bag'){
   $('[data-add]').onclick=()=>{
    saveBag(bag+qty);
    app.go($('header a[href*="cart.html"]').href);
   };
  }else{
   $('[data-remove]').onclick=()=>{qty=0;saveBag(0);show()};
   $('[data-checkout]').onclick=()=>{
     saveBag(0);qty=0;show();$('[data-empty]').hidden=true;
     $('[data-done]').hidden=false;
   };
  }
  show();
 }
 const form=$('[data-demo]');
 if(form){
  const alertMode=form.dataset.demo==='alert',done=$('.confirmation');
  if(alertMode){
   const c=form.elements.color,s=form.elements.shape;
   c.value=colorArg;s.value=sizeArg;
   function show(){
    const img=$('[data-alert-photo]');
    img.src=src(c.value,s.value);img.alt=c.value.toUpperCase()+' '+s.value.toUpperCase();
    change({color:c.value,shape:s.value});
   }
   c.onchange=s.onchange=show;show();
  }
  form.onsubmit=e=>{
   e.preventDefault();
   const email=form.elements.email.value;
   const message=alertMode?`${form.elements.color.value.toUpperCase()} | ${form.elements.shape.value.toUpperCase()}\nRestock notification for ${email}.\n\nThis is a demo. No subscription was created.`:`${form.elements.subject.value}\nFrom ${form.elements.sender.value} (${email})\n\n${$('textarea',form).value}\n\nDemo preview only. No message was sent.`;
   $('p',done).textContent=message;
   form.hidden=true;done.hidden=false;
   $('[data-again]').focus();
  };
  $('[data-again]').onclick=()=>{done.hidden=true;form.hidden=false;$('select,input',form).focus()};
 }
}
// Multi-file entry
const humonCount='humon.sample.bag.v2';
mountHumon({
 parameters:location.search,queryBag:location.protocol==='file:',
 asset:name=>new URL(name,document.querySelector('script[src$="demo.js"]').src).href,
 read:a=>new URL(a.href),href:url=>url.href,
 update:params=>{try{const u=new URL(location.href);u.search=params;history.replaceState(null,'',u.href)}catch{}},
 getBag:()=>{try{return localStorage.getItem(humonCount)}catch{return 0}},
 setBag:n=>{try{localStorage.setItem(humonCount,String(n))}catch{}},
 go:href=>location.assign(href)
});
window.addEventListener('pageshow',e=>{
 if(e.persisted && location.protocol!=='file:')location.reload();
});
