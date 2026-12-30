'use strict';
const {colors,names,wheel,url,sets,a}=require('./catalogue.cjs');
const lens=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M16 16l6 6"/></svg>`;
const head = (pageTitle,base='..')=>`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${pageTitle} — Humon Industries</title>
<link rel="icon" href="${base}/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${base}/assets/palette.css">
<link rel="stylesheet" href="${base}/assets/style.css">
<script src="${base}/assets/palette.js"></script>
<script src="${base}/assets/demo.js" defer></script></head>`;
const cartIcon=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="21" height="21" aria-hidden="true"><path d="M1 3h3l4 13h12l2-9H5m2 4h14"/><circle cx="9" cy="20" r="1.4"/><circle cx="19" cy="20" r="1.4"/></svg>`;
const brand=url=>`<a class="brand" href="${url}" aria-label="Humon Industries home"><span class="brand-orb" aria-hidden="true"></span><b>HUMON INDUSTRIES</b></a>`;
const showColours=true;  // Demo tool. Disable to hide the editor on a public storefront.
const palette=`<button type="button" class="tone-toggle" aria-expanded="false" aria-controls="colour-box" data-tone-toggle hidden><span class="chips" aria-hidden="true"></span>Colours</button>`;
 const panel=`<section hidden id="colour-box" class="colour-box" aria-label="Site colours">
 <div class="colour-title"><h2>Site colours</h2><button type="button" data-tone-close aria-label="Close colours">×</button></div>
 <div class="tone-presets" role="group" aria-label="Palettes">
 <button type="button" data-tone="mint"><i class="chips" aria-hidden="true"></i>Utility Mint</button>
 <button type="button" data-tone="blue"><i class="chips" aria-hidden="true"></i>Corporate Blue</button>
 </div>
 <div class="tone-custom">${['brand','ink'].map((k,i)=>`<div><label for="colour-${k}">${i?'Dark ink':'Accent'}</label><span><i class="colour-sample ${k}"><input type="color" aria-label="Pick ${k} colour" data-picker="${k}"></i><input type="text" id="colour-${k}" data-hex="${k}" maxlength="7" spellcheck="false" autocomplete="off"></span></div>`).join('')}</div>
 <p class="tone-status" data-tone-status role="status"></p>
 <div class="tone-actions"><button data-tone-reset type="button">Reset</button><button type="button" class="primary" data-tone-copy>Copy CSS</button></div>
 <textarea data-tone-code hidden readonly aria-label="Site colours CSS" rows="3"></textarea>
 </section>`;
const sectionFor={tv:'home',wheels:'products',bag:'products',cart:'products',search:'products',
 project:'products',company:'letter',alerts:'contact',lab:'shape'};
const mainNav=page=>['home','products','shape','letter','contact'].map(p=>
 `<a href="${url(p)}"${p===(sectionFor[page]||page)?' aria-current="page"':''}>${names[p]}</a>`).join('');
const masthead=page=>`<header><div class="mast">${brand('index.html')}<nav class="utility" aria-label="Utilities">
 ${showColours?palette:''}
 <a href="search.html" aria-label="Search" title="Search" class="find-open" data-find>${lens}</a>
 ${a('cart',`${cartIcon}<span>Cart (<span data-count>0</span>)</span>`)}</nav></div>
 <nav class="mainnav" aria-label="Main">${mainNav(page)}</nav>
 ${showColours?panel:''}
 <div class="findbar" hidden><form role="search" data-findform action="search.html"><label for="quick">Search</label><input id="quick" type="search" name="search" placeholder="Colour, shape or accessory" required maxlength="80"><button class="primary">Search</button><button type="button" class="closer" aria-label="Close search" data-close>×</button></form></div>
 </header>`;
 const footer=()=>`<footer><div class="footline"><span>© Humon Industries</span><nav aria-label="Information">
 ${a('lab','R&amp;D')} ${a('alerts')} <a href="https://www.instagram.com/humon.industries/" target="_blank" rel="noopener">Instagram</a>
 </nav><a class="domain" href="https://www.humoncorp.com/" target="_blank" rel="noopener">www.humoncorp.com</a></div></footer>`;
module.exports={head,masthead,footer};
