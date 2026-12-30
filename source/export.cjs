
const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(__dirname,'..');
const outputDir=path.resolve(process.argv[2]||path.join(dir,'exports'));
fs.mkdirSync(outputDir,{recursive:true});
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const pages={},images={};
for(const name of fs.readdirSync(path.join(dir,'assets'))){
 const ext=path.extname(name).slice(1);
 if(['png','webp'].includes(ext))images[name]='data:image/'+ext+';base64,'+fs.readFileSync(path.join(dir,'assets',name)).toString('base64');
}
const {names, url, sets} = require('./catalogue.cjs');
const routes = ['index.html', ...Object.keys(names).map(url).concat(sets.map(s => s.file))
  .map(file => 'corporate/' + file)];
for(const route of routes){
 const html=read(route);
 const [,skin,page,body]=html.match(/<body class="([^"]+)"(?: data-page="([^"]+)")?>([\s\S]+?)<\/body>/);
 pages[route]={skin,page:page||'start',body,title:html.match(/<title>(.+?)<\/title>/)[1]};
}
const css=read('assets/palette.css')+'\n'+read('assets/style.css').replace('url(panorama.png)','var(--banner)').replace('url(catalog-art.png)','var(--drawing)');
const js=read('assets/palette.js')+'\n'+read('assets/demo.js').split('// Multi-file entry')[0];
for (const edition of ['Corporate','Structure','CEO-Letter','TV']){
const guide=edition==='Structure';
const startRoute=edition==='TV'?'corporate/tv.html':guide?'structure.html':edition==='CEO-Letter'?'corporate/ceo-letter.html':'index.html';
const output=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Humon Industries</title><style>${css}${guide?read('source/guide.css'):''}</style></head>
<body><noscript>Open this file with JavaScript enabled.</noscript>
<script>
${js}
const pages=${JSON.stringify(guide?{...pages,...require('./guide.cjs')}:pages)};
const withGuide=${guide};
let guideRoute='structure.html';
const images=${JSON.stringify(images)};
const directory='https://demo.invalid/';
let offlineBasket=0;
const asset=name=>images[name];
document.documentElement.style.setProperty('--banner','url('+asset('panorama.png')+')');
document.documentElement.style.setProperty('--drawing','url('+asset('catalog-art.png')+')');
function render(){
 let [route,parameters]=location.hash.slice(1).split('?');
 if(!Object.hasOwn(pages,route))route='${startRoute}';
 const model=pages[route], host=document.body;
 document.title=model.title;host.className=model.skin;host.dataset.page=model.page;
 const t=document.createElement('template');t.innerHTML=model.body;
 for(const el of t.content.querySelectorAll('img'))el.src=images[el.getAttribute('src').split('/').pop()];
 const href=u=>'#'+u.pathname.slice(1)+u.search;
 for(const link of t.content.querySelectorAll('a[href]')){
  let url=new URL(link.getAttribute('href'),directory+route);
  if(url.origin===new URL(directory).origin)link.href=href(url);
 }
 host.replaceChildren(t.content);
 document.documentElement.lang=model.page==='guide'?'ru':'en';
 if(model.page==='guide'){
  guideRoute=route;
  document.querySelector('[data-top]').onclick=e=>{e.preventDefault();window.scrollTo(0,0)};
  window.scrollTo(0,0);
  return;
 }
 if(withGuide){
  const back=document.createElement('a');
  back.href='#'+guideRoute;back.textContent='← Вернуться к структуре';back.className='map-return';
  back.lang='ru';host.prepend(back);
 }
 mountHumon({
  parameters,queryBag:false,asset,
  read:link=>new URL(link.hash.slice(1),directory),href,
  getBag:()=>offlineBasket,setBag:n=>{offlineBasket=n},
  update:params=>{try{history.replaceState(null,'','#'+route+(params?'?'+params:''))}catch{}},
  go:url=>location.hash=new URL(url,location.href).hash
 });
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
</script></body></html>`;
fs.writeFileSync(path.join(outputDir,'Humon-'+edition+'.html'),output);
}
console.log(Object.keys(pages).length,'pages',Object.keys(images).length,'embedded assets');
