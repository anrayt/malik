'use strict';

const fs = require('node:fs');
const { youtubeId } = require('../source/video.cjs');
const file = require.resolve('../site.json');
const config = require(file);
const input = process.argv[2]?.trim();

if (!input || process.argv.length > 3) {
  console.error('npm run video -- "YouTube URL" | off | on | teaser');
  process.exit(1);
}

try {
  const video = config.video;
  video.enabled = input !== 'off';
  if (input === 'teaser') video.url = '';
  else if (!['on', 'off'].includes(input)) {
    const id = youtubeId(input);
    if (!video.url || youtubeId(video.url) !== id) {
      video.title = 'Humon TV';
      video.author = '';
    }
    video.url = 'https://youtu.be/' + id;
  }
  if (video.enabled && video.url) youtubeId(video.url);

  fs.writeFileSync(file, JSON.stringify(config, null, 2) + '\n');
  require('../source/build.cjs');
  console.log('Humon TV —', video.enabled ? video.url || 'Coming soon' : 'off');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
