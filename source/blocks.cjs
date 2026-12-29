'use strict';
const {colors,names,wheel,url,sets,a}=require('./catalogue.cjs');
const photo=(c,s='',attrs='')=>`<img class="stack" src="../assets/${c}${s}.webp" width="800" height="800" alt="${c.toUpperCase()} ${s? 'TOP-S':'TOP'} wheel set" ${attrs}>`;
const drawing = `<span class="schematic" role="img" aria-label="Exploded view of a polyurethane wheel and bearing"></span>`;
const specs=(rows)=>`<dl class="specs">${rows.map(([t,v])=>`<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const pluses='<i></i>'.repeat(4);
const dim = (c,s='',attrs='')=>`<div class="measure ${s?'short':''}">${photo(c,s,attrs)}
<span class="h-dim"><b data-diameter>${s?'7.5':'8.2'} mm</b></span><span class="v-dim"><b data-width>${s?'5.1':'5.3'} mm</b></span></div>`;
const counter=()=>`<div class="counter"><button type="button" data-step="-1" aria-label="Decrease quantity">−</button><output aria-label="Quantity" data-qty>1</output><button type="button" data-step="1" aria-label="Increase quantity">+</button></div>`;
const pageTitle=(name,action='')=>`<div class="section-title"><h1>${name}</h1>${action}</div>`;
 const notice=`<div class="notice"><b>Stock notice</b><span>TOP and TOP-S sets are currently sold out.</span>${a('alerts')}</div>`;
 const part=(x)=>`<a href="${x.file}" data-sku="${x.label.toLowerCase()}" class="part">${photo(x.c,x.s?'-s':'')}<strong>${x.c.toUpperCase()}</strong><small>${x.s?'TOP-S':'TOP'}</small><span>35,00 €</span></a>`;
 const lineup=(s=false)=>`<div class="lineup">${sets.filter(x=>x.s===s).map(part).join('')}</div>`;
 const related=(current)=>`<section class="lineup-block others"><h2>You might also like</h2><div class="lineup">${sets.filter(x=>x.s===current.s&&x.c!==current.c).map(part).join('')}${part(sets.find(x=>x.c===current.c&&x.s!==current.s))}</div></section>`;
 const wheelNav=(c,s=false)=>`<nav class="wheel-list" aria-label="Wheel sets"><h2>Wheel sets</h2>
  ${colors.map(color=>`<a href="${wheel(color,s)}" data-color="${color}" ${color===c?'aria-current="page"':''}>${photo(color,s?'-s':'').replace(/alt="[^"]*"/,'alt=""')}<span>${color.toUpperCase()}</span></a>`).join('')}</nav>`;
const demoText=`<p class="fine">Demo only. Nothing is sent or saved.</p>`;
 const email=`<label>Email address<input name="email" type="email" autocomplete="off" placeholder="you@example.com" required></label>`;
 const confirm=`<section class="confirmation" role="status" hidden><h2>Preview complete</h2><p></p><button class="primary" data-again>Back to form</button></section>`;
module.exports={photo,drawing,specs,pluses,dim,counter,pageTitle,notice,part,lineup,related,wheelNav,demoText,email,confirm};
