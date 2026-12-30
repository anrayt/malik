'use strict';
const colors = ['zen','ocean','ufo','cola','frosted','dream'];

const names={home:'Home',tv:'Humon TV',products:'Products',shape:'Shape Guide',contact:'Contact',cart:'Cart',search:'Search',letter:'CEO Letter',project:'Wheel index',bag:'Utility Carry Module',lab:'Research & Development',company:'Company Profile',alerts:'Restock alerts'};
const wheel=(c,s=false)=>`product/${c}-top${s?'-s':''}.html`;
const target={letter:'ceo-letter.html',home:'index.html',shape:'shape-guide.html',bag:'product/bag.html',wheels:wheel('ufo')};
const url=p=>target[p]||p+'.html';
const sets=[false,true].flatMap(s=>colors.map(c=>({c,s,file:wheel(c,s),label:c.toUpperCase()+' | '+(s?'TOP-S':'TOP')})));
const a=(p,label=names[p],css='')=>`<a href="${url(p)}" class="${css}">${label}</a>`;
module.exports={colors,names,wheel,target,url,sets,a};
