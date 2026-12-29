'use strict';
const {colors,names,wheel,url,sets,a}=require('./catalogue.cjs');
const {photo,drawing,specs,pluses,dim,counter,pageTitle,notice,part,lineup,related,wheelNav,demoText,email,confirm}=require('./blocks.cjs');
 const wheelPage=({c,s,file,label})=>{
  const size=s?'TOP-S':'TOP',d=s?'7.5':'8.2',w=s?'5.1':'5.3',name=c.toUpperCase(),pic=s?'-s':'';
  const emptyLabel=c==='frosted'?'wide-name':'';
  const sidebar=wheelNav(c,s);
  return `<div class="catalogue" data-sku-page="${c}-${size.toLowerCase()}">${sidebar}
  <section class="photo-view gallery" aria-label="${label} gallery">${pluses}
  <div class="stage" data-panel="side">${dim(c,pic,'data-main')}</div>
  <div class="stage detail-photo" data-panel="close" hidden><div class="detail-window ${s?'short':''}">${photo(c,pic)}</div><span>${name} · ${size}</span></div>
  <div class="stage exploded" data-panel="bearing" hidden>${drawing}<span>ABEC-9 bearing assembly</span></div>
  <div class="viewlinks" role="group" aria-label="Product views"><button type="button" data-view="side" aria-pressed="true">Side view</button><span>/</span><button type="button" data-view="close" aria-pressed="false">Close-up</button><span>/</span><button type="button" data-view="bearing" aria-pressed="false">Bearing</button></div>
  </section>
  <div class="info"><h1 class="item-title ${emptyLabel}"><b data-name>${name}</b><span data-shape>${size}</span></h1>
  <p>Polyurethane fingerboard wheels</p>
  <nav class="variants" aria-label="Wheel shape">${[false,true].map(small=>`<a href="${wheel(c,small)}" data-size="${small?'top-s':'top'}" ${s===small?'aria-current="page"':''}>${small?'TOP-S':'TOP'}</a>`).join('')}</nav>
  ${specs([['Diameter',d+' mm'],['Width',w+' mm'],['Bearing','ABEC-9'],['Set','4 + 1']])}
  <div class="price"><strong>35,00 €</strong><mark>Sold out</mark></div>
  <a class="notify" href="alerts.html?color=${c}&amp;shape=${size.toLowerCase()}" data-notify>Notify me</a>
  <a class="diagram" href="lab.html" title="Explore bearing assembly">${drawing}</a></div>
  </div><section class="pack-detail"><div><h2>Inside the pack</h2><p>Four ${name} wheels and one spare, each with a locking ABEC-9 bearing. The set includes adhesive stickers.</p></div><div><h2>Profile</h2><p>${size} · ${d} × ${w} mm</p><a href="shape-guide.html?color=${c}">Compare both shapes</a></div><div><h2>Photography</h2><p>Humon Industries</p><a href="https://www.humoncorp.com/${file.replace('.html','')}" target="_blank" rel="noopener">Original gallery (${c==='ocean'?3:2} photos)</a></div></section>${related({c,s})}`;
 };
const bag=`<section class="inner">${pageTitle('Accessories',a('products','All products'))}<div class="duo bag-page">
 <div class="photo-view">${pluses}<img class="bag-shot" src="../assets/bag.webp" alt="Black tote with mint HUMON Fingerboard Corporation print"></div>
 <div class="bodycopy"><h2>Utility Carry Module</h2><p>A black cotton tote with the Humon globe screen printed in mint.</p>
 ${specs([['Material','100% organic cotton'],['Weave','Twill'],['Weight','240 GSM'],['Print','Screen print']])}
 <div class="price"><strong>15,00 €</strong></div><div class="buy">${counter()}<button class="primary" data-add>Add to cart</button></div>
 <p class="fine">Demo cart. No payment or shipment.</p></div></div></section>`;
module.exports={wheelPage,bag};
