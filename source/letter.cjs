'use strict';
const {a,wheel}=require('./catalogue.cjs');
const {pageTitle}=require('./blocks.cjs');

// English adaptation of Mykyta Malkov’s WeOuri × Humon Industries interview.
// Keep the editorial copy separate from the navigation and page furniture.
const letter=`
  <p class="salutation">Dear colleagues,</p>
  <p>If you’ve ever bought a set of Humon wheels, you already work here. The numbered ID card in your package makes you a member of our Research and Analysis Department. I’m Mykyta, the CEO. I make every set myself.</p>
  <p>I’m from Dnipro, Ukraine. I got my first Tech Deck in 2008 and I’ve been fingerboarding ever since. I used to make decks under the name Normal Human. When my friend Rocco suggested I give the wheels a name of their own, I’d just finished watching <i>Severance</i>. Somewhere between Normal Human and Lumon Industries, I found Humon. Naturally, the wheels became Polyurethane Rotational Modules.</p>
  <p>By day I’m a molecular and cell biologist. After work I spend an hour or two at a big desk in a shared workshop in Amsterdam. Add a small lathe, a pressure chamber, some silicone moulds and a few shelves, and you’ve seen our entire manufacturing facility.</p>
  <p>The colours always come first. For <a href="${wheel('frosted')}">Frosted</a>, I kept thinking about foggy November days and the last green leaves on the trees. Four wheels for the fog. One for the leaves.</p>
  <p>My friend Anton and I organised the first Normies Humon Day at Tiesto DIY in Barcelona to celebrate our birthdays. That’s my idea of a company party. I get to see you ride something I made with my own hands, hear your stories and share a beer with you.</p>
  <p>Thank you for believing in me. Humon Industries highly appreciates and values your input.</p>
  <div class="sign-off">
   <p>Much love,</p>
   <strong>Mykyta Malkov</strong>
   <span>CEO, Humon Industries</span>
  </div>`;

const departments=[
 ['RAD','Research and Analysis Department','Everyone who buys a set of wheels'],
 ['RKD','Rotation &amp; Kinetics Department','Mykyta, making the wheels'],
 ['SOB','Senior Operators Bureau','The Humon team riders']
];
const directory=`<aside class="ceo-directory" aria-labelledby="team">
  <div class="rad-pass" aria-hidden="true">
   <div class="pass-top"><b>HUMON INDUSTRIES</b><span>Employee ID</span></div>
   <div class="pass-field"><span class="brand-orb"></span><strong>RAD</strong><span>Research and Analysis<br>Department</span></div>
   <div class="pass-end"><span></span><i></i></div>
  </div>
  <h2 id="team">Department directory</h2>
  <dl>${departments.map(([key,name,detail])=>`<div><dt>${key}</dt><dd><b>${name}</b><span>${detail}</span></dd></div>`).join('')}</dl>
  <nav aria-label="Company information">${a('company','Company profile')}${a('project','Wheel index')}</nav>
 </aside>`;
const print=`<button hidden type="button" class="print-letter" data-print-letter><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v7H6zM17 11.5h2"/></svg>Print letter</button>`;

module.exports=`<section class="inner ceo-page">
 ${pageTitle('A letter from the CEO',print)}
 <div class="ceo-layout">
  <article class="ceo-letter">
${letter}
   <p class="letter-credit">Adapted from the <cite>WeOuri × Humon Industries</cite> interview.</p>
  </article>
  ${directory}
 </div>
</section>`;
