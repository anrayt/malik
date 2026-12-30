'use strict';
const { a } = require('./catalogue.cjs');
const { lineup, notice } = require('./blocks.cjs');
const { video } = require('../site.json');
const { videoBlock } = require('./video.cjs');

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

module.exports=`${banner}
 <section class="lineup-block featured">
 <div class="section-title"><h2>Featured wheel sets</h2>
 <div class="shape-tags" role="group" aria-label="Wheel shape"><button data-family="top" aria-pressed="true">TOP</button><button data-family="top-s" aria-pressed="false">TOP-S</button><button data-family="both" aria-pressed="false">Both shapes</button></div>
 ${a('products','All products')}</div>
 <div data-line="top">${lineup(false)}</div><div data-line="top-s">${lineup(true)}</div>${notice}
 <div class="spotlights">
 ${videoBlock(video)}
 <a class="carry" href="product/bag.html"><img src="../assets/bag.webp" alt=""><span class="carry-heading"><small>Accessories</small><strong>Utility Carry Module</strong></span><span class="carry-link">View bag <span aria-hidden="true">›</span></span></a>
 </div></section>`;
