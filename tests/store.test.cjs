'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { names, sets, url } = require('../source/catalogue.cjs');
const { video } = require('../site.json');
const { videoBlock, youtubeId, videoPage } = require('../source/video.cjs');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const pages = ['index.html', ...Object.keys(names).map(url).concat(sets.map(s => s.file))
  .map(file => 'corporate/' + file)];

test('Storefront routes, products and shared layout', () => {
  assert.equal(new Set(pages).size, 26);
  assert.equal(sets.length, 12);
  for (const route of pages) {
    const html = read(route);
    for (const marker of ['<header>', '<main>', '<footer>', 'aria-label="Main"']) {
      assert.ok(html.includes(marker), route + ' missing ' + marker);
    }
    const home = route === 'index.html' || route === 'corporate/index.html';
    assert.equal(html.includes('class="tv-card"'), home && video.enabled, route);
    if (home) {
      const expected = route === 'index.html'
        ? videoBlock(video).replaceAll('href="tv.html"', 'href="corporate/tv.html"').replaceAll('../assets/', 'assets/')
        : videoBlock(video);
      assert.ok(html.includes(expected), 'Build stale: ' + route);
    }
    if (route === 'corporate/tv.html') assert.ok(html.includes(videoPage(video)));
    assert.doesNotMatch(html, /normies[- ]pro[- ]model/i);
  }
});

test('Links work at /malik/ and all pages are reachable', () => {
  const reachable = new Set(['index.html']);
  const prefix = 'https://example.org/malik/';
  for (const file of reachable) {
    for (const [, ref] of read(file).matchAll(/\b(?:src|href|action)="([^"]+)"/g)) {
      if (/^(?:https?:|mailto:|#)/.test(ref)) continue;
      const link = new URL(ref, prefix + file);
      assert.ok(link.href.startsWith(prefix), file + ': ' + ref);
      const target = link.pathname.slice('/malik/'.length);
      assert.ok(fs.statSync(path.join(root, target)).isFile(), file + ': ' + ref);
      if (target.endsWith('.html')) reachable.add(target);
    }
  }
  const expected = new Set(pages);
  if (!video.enabled || !video.url) expected.delete('corporate/tv.html');
  assert.deepEqual(reachable, expected);
});

test('Video accepts IDs, regular URLs, short links, Shorts, live and embed URLs', () => {
  const id = 'aBc_123-xyZ';
  for (const value of [
    id, 'https://www.youtube.com/watch?list=z&v=' + id, 'https://youtu.be/' + id + '?si=x',
    'm.youtube.com/shorts/' + id, 'youtube.com/live/' + id,
    'https://www.youtube-nocookie.com/embed/' + id
  ]) assert.equal(youtubeId(value), id);
  for (const invalid of ['', 'https://youtube.com/watch?v=short',
    'https://youtube.com.invalid/watch?v=' + id, 'javascript:alert(1)', '<iframe>']) {
    assert.throws(() => youtubeId(invalid));
  }
});

test('Video has distinct off, teaser and watch states. No preload or markup injection', () => {
  const custom = { enabled: true, url: '', title: 'R&D <clip>' };
  const teaser = videoBlock(custom);
  assert.match(teaser, /Coming soon/);
  assert.doesNotMatch(teaser, /<a |iframe|youtube|dialog/i);
  const ready = videoBlock({ ...custom, url: 'https://youtu.be/aBc_123-xyZ?si=private' });
  assert.match(ready, /R&amp;D &lt;clip&gt;/);
  assert.match(ready, /href="https:\/\/www.youtube.com\/watch\?v=aBc_123-xyZ"/);
  assert.match(ready, /<dialog/);
  assert.match(ready, /href="tv.html"/);
  const detail = videoPage({ ...custom, url: 'https://youtu.be/aBc_123-xyZ?si=private' });
  assert.match(detail, /data-video="aBc_123-xyZ"/);
  assert.match(detail, /R&amp;D &lt;clip&gt;/);
  assert.doesNotMatch(detail, /private|<iframe|Coming soon/);
  assert.doesNotMatch(videoPage({ ...custom, enabled: false }), /data-video|youtube/);
  assert.doesNotMatch(ready, /private|<iframe|Coming soon/);
  assert.equal(videoBlock({ ...custom, enabled: false }), '');
});

test('Player loads on click, unloads on close and uses a normal link on disk', async () => {
  const vm = require('node:vm');
  const js = read('assets/demo.js').split('// Multi-file entry')[0];
  const trigger = { dataset: { video: 'aBc_123-xyZ' }, href: 'https://www.youtube.com/watch?v=aBc_123-xyZ', querySelector: () => null };
  let events, destroyed = 0;
  const window = { YT: { Player: function(frame, opts) {
    events = opts.events;
    this.destroy = () => { destroyed++; };
  } } };
  const slot = { isConnected:true, replaceChildren(frame) { this.frame = frame; } };
  const player = {
    querySelector: key => key === '.tv-frame' ? slot : { textContent: 'Humon TV' },
    showModal() { this.open = true; },
    close() { this.open = false; this.onclose(); }
  };
  const document = {
    body: { dataset: { page: 'home' } },
    querySelector: key => ({ 'a[data-video]': trigger, '.tv-player': player })[key],
    querySelectorAll: () => [],
    createElement: tag => ({ tag })
  };
  const mount = protocol => vm.runInNewContext(js + '\nmountHumon({ getBag: () => 0, update() {} });', {
    document, window, setTimeout, clearTimeout, location: { protocol, origin: protocol + '//localhost:4173' }, URLSearchParams, HumonPalette: { mount() {} }
  });
  mount('file:');
  assert.equal(trigger.onclick, undefined);
  mount('https:');
  assert.equal(slot.frame, undefined);
  trigger.onclick({ ctrlKey: true });
  assert.equal(slot.frame, undefined);
  trigger.onclick({ preventDefault() {} });
  assert.equal(player.open, true);
  assert.equal(slot.frame.tag, 'iframe');
  assert.equal(new URL(slot.frame.src).origin, 'https://www.youtube-nocookie.com');
  assert.equal(new URL(slot.frame.src).pathname, '/embed/' + trigger.dataset.video);
  await Promise.resolve();
  await Promise.resolve();
  events.onReady();
  player.close();
  assert.equal(destroyed, 1);
  assert.equal(slot.frame, undefined);
  document.body.dataset.page = 'tv';
  document.querySelector = key => key === 'a[data-video]' ? trigger :
    ['.tv-frame', '#video-title'].includes(key) ? player.querySelector(key) : null;
  document.createElement = tag => ({ tag, focus() { this.focused = true; }, append(child) { this.child = child; } });
  trigger.onclick = undefined;
  mount('http:');
  assert.equal(slot.frame, undefined);
  trigger.onclick({ preventDefault() {} });
  assert.equal(player.open, false);
  assert.equal(slot.frame.title, 'Humon TV');
  assert.equal(slot.frame.focused, true);
  assert.equal(new URL(slot.frame.src).pathname, '/embed/' + trigger.dataset.video);
  await Promise.resolve();
  await Promise.resolve();
  events.onError({ data: 150 });
  assert.equal(slot.frame.tag, 'a');
  assert.equal(slot.frame.href, trigger.href);
  assert.equal(slot.frame.child.textContent, 'Watch on YouTube ↗');
  assert.equal(destroyed, 2);
});

test('Maintenance player remains separate from the corporate storefront', () => {
  const html = read('corporate/video.html');
  assert.match(html, /youtube\.com\/watch\?v=/);
  assert.doesNotMatch(html, /class="mainnav"|class="tv-card"|assets\/demo\.js/);
  assert.ok(!pages.includes('corporate/video.html'));
});
