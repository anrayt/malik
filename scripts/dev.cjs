'use strict';

// Local-only server for the static storefront. Nothing in .git or source/ is served.
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const port = Number(process.env.PORT || 4173);
const types = {
  '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8', '.png':'image/png', '.webp':'image/webp',
  '.svg':'image/svg+xml'
};

function build() {
  const result = spawnSync(process.execPath, ['source/build.cjs'], { cwd: root, stdio: 'inherit' });
  return result.status === 0;
}
if (!build()) process.exit(1);
let timer;
function rebuild() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (build()) console.log('Updated. Refresh your browser.');
  }, 125);
}
// Poll this small set of inputs. Native directory watchers can hit EMFILE
// on macOS, especially when an editor also watches the project.
const source = path.join(root, 'source');
const watch = file => fs.watchFile(file, { interval: 600 }, rebuild);
watch(path.join(root, 'site.json'));
const watched = new Set();
function syncTemplates() {
  const files = new Set(fs.readdirSync(source).filter(name => name.endsWith('.cjs')));
  for (const name of watched) {
    if (!files.has(name)) {
      fs.unwatchFile(path.join(source, name), rebuild);
      watched.delete(name);
    }
  }
  for (const name of files) {
    if (!watched.has(name)) {
      watch(path.join(source, name));
      watched.add(name);
    }
  }
}
syncTemplates();
fs.watchFile(source, { interval: 600 }, () => { syncTemplates(); rebuild(); });

const server = http.createServer((req, res) => {
  const missing = () => { res.writeHead(404); res.end('Not found'); };
  if (!['GET','HEAD'].includes(req.method)) return missing();
  let route = req.url.split('?')[0];
  if (route.endsWith('/')) route += 'index.html';
  if (!/^\/(?:index\.html|corporate\/(?:product\/)?[\w-]+\.html|assets\/[\w-]+\.(?:png|webp|svg|css|js))$/.test(route)) return missing();
  // Use one browser origin for the shop and YouTube, even with an older IP bookmark.
  if (route.endsWith('.html') && req.headers.host === '127.0.0.1:' + server.address().port) {
    res.writeHead(302, { Location: 'http://localhost:' + server.address().port + req.url, 'Cache-Control':'no-store' });
    return res.end();
  }
  const file = path.join(root, route);
  fs.realpath(file, (err, target) => {
    if (err || target !== file) return missing();
    fs.readFile(file, (err, data) => {
      if (err) return missing();
      res.writeHead(200, {
        'Content-Type': types[path.extname(target)], 'Cache-Control':'no-store',
        'Referrer-Policy':'strict-origin-when-cross-origin'
      });
      res.end(req.method === 'HEAD' ? undefined : data);
    });
  });
});
server.on('error', error => {
  console.error(error.code === 'EADDRINUSE' ? 'Port busy. Try PORT=4174 npm run dev' : error.message);
  process.exit(1);
});
server.listen(port, '127.0.0.1', () => {
  const url = 'http://localhost:' + server.address().port + '/';
  console.log('Humon Industries  ' + url + '  (Ctrl+C to stop)');
  if (process.argv.includes('--open') && process.platform === 'darwin') spawnSync('open', [url]);
});
