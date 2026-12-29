'use strict';
const fs=require('node:fs'),path=require('node:path');
const rootDir=path.resolve(__dirname,'..');
const {url,sets,names}=require('./catalogue.cjs');
const {head,masthead,footer}=require('./layout.cjs');
const {bag,wheelPage}=require('./products.cjs');
const content={...require('./pages.cjs'),bag};
const skin='corporate', indexOfPages=[];
const out=(file,html)=>{const dest=path.join(rootDir,file);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,html)};
function save(filename,page,titleText,html){
   const nested=filename.includes('/');
   const rendered=`${head(titleText)}
<body class="${skin}" data-page="${page}"><div class="shell">
${masthead(page)}
<main>${html}</main>
${footer()}
</div></body></html>`;
   const result=nested?rendered.replace(/\b(src|href|action)="(?!https?:|#)/g,'$1="../'):rendered;
   out(`${skin}/${filename}`,result);
   indexOfPages.push({skin,filename,page,title:titleText});
 }
 for(const [page,html] of Object.entries(content))save(url(page),page,names[page],html);
 for(const x of sets)save(x.file,'wheels',x.label,wheelPage(x));
// Open straight into the store at / and preserve existing /corporate/ deep links.
const root=fs.readFileSync(path.join(rootDir,'corporate/index.html'),'utf8').replace(/\b(src|href|action)="(?!https?:|#)([^"]+)"/g,
 (_,attr,link)=>attr+'="'+(link.startsWith('../assets/')?link.slice(3):'corporate/'+link)+'"');
out('index.html',root);
console.log(indexOfPages.length+' corporate pages + root home');
