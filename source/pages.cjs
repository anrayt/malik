'use strict';
const {colors,names,wheel,url,sets,a}=require('./catalogue.cjs');
const {photo,drawing,specs,pluses,dim,counter,pageTitle,notice,part,lineup,related,wheelNav,demoText,email,confirm}=require('./blocks.cjs');
const banner=`<section class="panorama">
 <div class="panorama-photo" aria-hidden="true"></div>
 <svg class="orbit" aria-hidden="true" viewBox="0 0 1000 260" preserveAspectRatio="none" fill="none" stroke="currentColor">
  <g stroke-width=".65" opacity=".39">
  <ellipse cx="509" cy="122" rx="157" ry="113"/>
  <ellipse cx="509" cy="122" rx="110" ry="113"/>
  <ellipse cx="509" cy="122" rx="61" ry="113"/>
  <ellipse cx="509" cy="122" rx="20" ry="113"/>
  <path d="M352 122Q509 93 666 122 M372 67Q509 26 646 67 M415 32Q509 5 603 32 M364 165Q509 140 654 165 M396 201Q509 184 622 201"/>
  </g><path opacity=".95" stroke-width="1.25" d="M363 220C190 202 678 27 843 27"/>
 </svg>
 <div class="hero-copy"><h1>Rotation &amp; Kinetics<br>Department</h1>
 <p>Polyurethane wheels for fingerboards</p></div>
 </section>`;

const content={letter:require('./letter.cjs')};
content.home=`${banner}
 <section class="lineup-block featured">
 <div class="section-title"><h2>Featured wheel sets</h2>
 <div class="shape-tags" role="group" aria-label="Wheel shape"><button data-family="top" aria-pressed="true">TOP</button><button data-family="top-s" aria-pressed="false">TOP-S</button><button data-family="both" aria-pressed="false">Both shapes</button></div>
 ${a('products','All products')}</div>
 <div data-line="top">${lineup(false)}</div><div data-line="top-s">${lineup(true)}</div>${notice}
 <div class="spotlights">
 <a class="carry" href="product/bag.html"><img src="../assets/bag.webp" alt=""><span class="carry-heading"><small>Accessories</small><strong>Utility Carry Module</strong></span><span class="carry-link">View bag <span aria-hidden="true">›</span></span></a>
 </div></section>`;

 content.products=`<section class="inner">${pageTitle('Product catalogue',a('shape','Compare shapes'))}
 <div class="tabbar" role="group" aria-label="Filter products">${[[0,'All'],[1,'TOP'],[2,'TOP-S'],[3,'Accessories']].map(([i,l])=>`<button data-filter="${i}" aria-pressed="${i===0}">${l}</button>`).join('')}</div>
 ${[false,true].map((s,i)=>`<section class="family" data-group="${i+1}"><h2>${s?'TOP-S':'TOP'} <small>${s?'7.5 × 5.1':'8.2 × 5.3'} mm</small><mark>Sold out</mark></h2>${lineup(s)}</section>`).join('')}
 <section class="family" data-group="3"><h2>Accessories</h2><a class="bag-row" href="product/bag.html">${photo('bag').replace('BAG TOP wheel set','Black Humon tote')}<div><strong>Utility Carry Module</strong><p>Organic cotton twill · 240 GSM</p></div><b>15,00 €</b></a></section></section>`;
content.shape=`<section class="inner">${pageTitle('Shape Guide',a('products','All wheels'))}
 <div class="compare">${['TOP','TOP-S'].map((s,i)=>`<article><div class="shape-top"><h2>${s}</h2><span>${i?'Shorter and slimmer':'Larger contact surface'}</span></div><div class="stage">${dim('ufo',i?'-s':'','data-sample')}</div>
 <div class="shape-foot"><span>${i?'7.5 × 5.1':'8.2 × 5.3'} mm</span><a data-sample-link href="${wheel('ufo',i)}">View ${s}</a></div></article>`).join('')}</div>
 <div class="palette"><b>Compare in</b>${colors.map(c=>`<button data-preview="${c}" aria-pressed="${c==='ufo'}">${c.toUpperCase()}</button>`).join('')}</div></section>`;
 content.lab=`<section class="inner">${pageTitle('Research & Development',a('shape'))}
 <div class="duo"><div class="assembly photo-view">${pluses}${drawing}<span>Wheel body &nbsp; / &nbsp; ABEC-9 bearing</span></div>
 <div class="bodycopy"><h2>Bearing assembly</h2><p>The steel bearing sits inside a polyurethane wheel. A retaining lip locks the bearing in place.</p>
 ${specs([['Wheel body','Polyurethane'],['Bearing','ABEC-9'],['Retention','Bearing lock'],['Profiles','TOP / TOP-S']])}
 <h3>What’s in a set?</h3><p>Four wheels for the board and one spare. Each of the six colourways has its own fifth wheel.</p>${a('products','Explore wheel sets','primary')}</div></div></section>`;
 content.company=`<section class="inner">${pageTitle('Company Profile',a('contact'))}
 <div class="duo"><div class="identity"><div><img src="../assets/humon.webp" alt="Humon"><span>FINGERBOARD<br>CORPORATION</span></div></div>
 <div class="bodycopy"><h2>Humon Industries</h2><p>The Rotation &amp; Kinetics Department works on the smallest moving parts of a fingerboard.</p><p>Our current range covers two wheel profiles and six colourways. Every set includes a spare.</p>
 <h3>Company directory</h3><div class="directory">${a('letter')}${a('products','Product catalogue')}${a('lab','Research & Development')}${a('shape','Dimensions and profiles')}${a('alerts','Stock notifications')}</div>
 </div></div></section>`;
content.contact=`<section class="inner">${pageTitle('Contact',a('company','Company Profile'))}
 <div class="duo"><div class="bodycopy"><h2>Technical support</h2><p>For a question about a specific wheel, include its colour and shape in your message.</p>
 <h3>Quick links</h3><div class="directory">${a('shape','Compare TOP and TOP-S')}${a('lab','Bearing specifications')}${a('alerts','Restock alerts')}<a href="https://www.instagram.com/humon.industries/" target="_blank" rel="noopener">@humon.industries</a></div></div>
 <div class="bodycopy forms"><form data-demo="contact" autocomplete="off"><label>Name<input name="sender" required maxlength="90" autocomplete="off"></label>${email}<label>Subject<input name="subject" required maxlength="130"></label><label>Message<textarea rows="5" required maxlength="1600" placeholder="Your question"></textarea></label>${demoText}<button class="primary">Preview message</button></form>${confirm}</div></div></section>`;
 content.alerts=`<section class="inner">${pageTitle('Restock alerts',a('products','View catalogue'))}
 <div class="duo alerts"><div class="photo-view">${pluses}<div class="stage">${photo('ufo','','data-alert-photo')}</div></div>
 <div class="bodycopy forms"><form data-demo="alert" autocomplete="off"><h2>Notify me</h2><p>Choose the wheel set you’re waiting for.</p>
 <div class="fields"><label>Colour<select name="color">${colors.map(c=>`<option value="${c}">${c.toUpperCase()}</option>`).join('')}</select></label>
 <label>Shape<select name="shape"><option value="top">TOP</option><option value="top-s">TOP-S</option></select></label></div>${email}${demoText}<button class="primary">Preview alert</button></form>${confirm}</div></div></section>`;
 content.cart=`<section class="inner">${pageTitle('Shopping cart',a('home','Continue shopping'))}
 <div data-empty class="empty"><h2>Your cart is empty.</h2><p>TOP and TOP-S sets are sold out. The Utility Carry Module is available in this demo.</p>${a('bag','View Utility Carry Module','primary')}</div>
 <section data-basket hidden><div class="cart-row"><img src="../assets/bag.webp" alt="Humon tote"><div>${a('bag')}<p>Black / Mint · 15,00 €</p><button data-remove>Remove</button></div>${counter()}<b data-total>15,00 €</b></div>
 <div class="total"><p>Subtotal <strong data-total>15,00 €</strong></p><p class="fine">Demo order only. No payment or shipment.</p><button class="primary" data-checkout>Complete demo order</button></div></section>
 <div class="empty" role="status" data-done hidden><h2>Demo order complete</h2><p>The demo cart has been cleared. No order was placed and no payment was taken.</p>${a('products','Return to products','primary')}</div></section>`;



 const lineupIntro=`<div class="project-summary"><div><h2>Rotation &amp; Kinetics</h2><p>Humon makes polyurethane wheels for fingerboards. TOP and TOP-S sets include four riding wheels and a spare. Each wheel has a locking ABEC-9 bearing.</p>${a('lab','Inside a wheel')}</div>${drawing}</div>`;
 content.project=`<section class="inner">${pageTitle('Wheel index',a('letter'))}${lineupIntro}
 <div class="shape-header"><h2>Wheel sets</h2>${a('shape','Compare shapes')}</div>
 <div class="wheel-index">${colors.map(c=>`<div class="wheel-entry"><a class="wheel-pic" href="${wheel(c)}">${photo(c)}<strong>${c.toUpperCase()}</strong></a><div><a href="${wheel(c)}">TOP</a><a href="${wheel(c,true)}">TOP-S</a></div></div>`).join('')}</div>
 <div class="notice"><b>Accessories</b><span>Utility Carry Module</span>${a('bag','View bag')}</div></section>`;
 content.search=`<section class="inner search-page">${pageTitle('Search results',a('products','All products'))}
 <form class="searchform" role="search" data-findform action="search.html"><input type="search" name="search" aria-label="Search products" placeholder="Search products" maxlength="80"><button class="primary">Search</button></form>
 <p class="results" role="status" data-result>${sets.length+1} products</p>
 <div class="search-list">${sets.map(x=>`<a data-result-key="${x.label.toLowerCase()} wheels polyurethane abec-9 ${x.s?'7.5 5.1':'8.2 5.3'}" href="${x.file}">${photo(x.c,x.s?'-s':'')}<b>${x.label}</b><span>35,00 €</span><mark>Sold out</mark></a>`).join('')}<a data-result-key="utility carry module bag tote cotton accessory" href="product/bag.html"><img src="../assets/bag.webp" alt="Black tote"><b>Utility Carry Module</b><span>15,00 €</span><strong>In stock</strong></a></div>
 <div class="empty" data-missing hidden><h2>No matches</h2><p>Try a colour, TOP-S or “bag”.</p>${a('search','Clear search','primary')}</div></section>`;
module.exports=content;
