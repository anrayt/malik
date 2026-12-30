'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { a, url } = require('./catalogue.cjs');

const ID = /^[\w-]{11}$/;
const youtube = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com',
  'music.youtube.com', 'www.youtube-nocookie.com', 'youtube-nocookie.com']);

// Discard share tokens and playlist parameters. Neither raw URLs nor arbitrary
// embed markup should end up in the template.
function youtubeId(input) {
  const value = input.trim();
  if (ID.test(value)) return value;
  const message = 'Укажи ссылку YouTube, youtu.be или ID видео из 11 символов.';
  let url;
  try {
    url = new URL(value.includes('://') ? value : 'https://' + value);
  } catch {
    throw new Error(message);
  }
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.port) {
    throw new Error(message);
  }
  const [kind, part] = url.pathname.split('/').filter(Boolean);
  let id;
  if (url.hostname === 'youtu.be') id = kind;
  else if (youtube.has(url.hostname)) {
    if (kind === 'watch') id = url.searchParams.get('v');
    if (['shorts', 'embed', 'live'].includes(kind)) id = part;
  }
  if (!id || !ID.test(id)) throw new Error(message);
  return id;
}

function escapeText(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function film(settings) {
  if (!settings.enabled || !settings.url.trim()) return null;
  const id = youtubeId(settings.url);
  const filename = 'tv-' + id + '.png';
  return {
    id,
    watch: 'https://www.youtube.com/watch?v=' + id,
    title: escapeText(settings.title.trim() || 'Humon TV'),
    author: escapeText((settings.author || '').trim()),
    poster: fs.existsSync(path.join(__dirname, '../assets', filename))
      ? '../assets/' + filename : null
  };
}

const signal = '<span class="tv-screen" aria-hidden="true"><span class="tv-mark"></span><span class="tv-bars"></span></span>';
const play = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3 21 12 5 21Z"/></svg>';
const external = item => `<a href="${item.watch}" target="_blank" rel="noopener">Watch on YouTube ↗</a>`;
const poster = item => item.poster ? `<img src="${item.poster}" width="1280" height="720" alt="">` : signal;

function videoBlock(settings) {
  if (!settings.enabled) return '';
  const item = film(settings);
  if (!item) return `<div class="tv-card" data-video="teaser">${signal}
    <span class="tv-label"><strong>Humon TV</strong><span>Coming soon</span></span></div>`;
  return `<div class="tv-card">
    <a class="tv-feature" href="${url('tv')}">
      <span class="tv-thumb">${poster(item)}</span>
      <span class="tv-label"><span>Humon TV</span><strong>${item.title}</strong></span>
    </a>
    <a class="tv-play" data-video="${item.id}" aria-label="Play ${item.title}" href="${item.watch}" target="_blank" rel="noopener">${play}</a>
  </div>
  <dialog class="tv-player" aria-labelledby="video-title">
    <div class="tv-head"><h2 id="video-title">${item.title}</h2>
      <form method="dialog"><button autofocus aria-label="Close video">Close ×</button></form>
    </div>
    <div class="tv-frame"></div>
    ${external(item)}
  </dialog>`;
}

function videoPage(settings) {
  const item = film(settings);
  const heading = `<div class="section-title"><h1>Humon TV</h1>${a('home','← Back to home')}</div>`;
  if (!item) return `<section class="inner cinema">${heading}
    <p class="film-empty">${settings.enabled ? 'Coming soon' : 'No video is currently featured.'} ${a('products','Browse products')}</p></section>`;
  return `<section class="inner cinema">
    ${heading}
    <article class="film" aria-labelledby="video-title">
      <div class="tv-frame">
        <a class="film-poster" data-video="${item.id}" aria-label="Play ${item.title}" href="${item.watch}" target="_blank" rel="noopener">
          ${poster(item)}<span class="tv-play">${play}</span>
        </a>
      </div>
      <div class="film-details">
        <div><h2 id="video-title">${item.title}</h2>${item.author ? `<span>by ${item.author}</span>` : ''}</div>
        ${external(item)}
      </div>
    </article>
    <nav class="film-more" aria-label="Explore Humon">
      ${a('letter','A letter from the CEO')}${a('products','View wheel sets ›')}
    </nav>
  </section>`;
}

module.exports = { youtubeId, videoBlock, videoPage };
