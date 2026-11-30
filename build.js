#!/usr/bin/env node
/* 生成可部署到 GitHub Pages 的 PWA 目录（pwa/）。
 * 源站仍在 workflie 根目录；改完源站后运行：node pwa/build.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const PWA = __dirname;
const ICON = path.join(PWA, 'icons', 'icon-512.png');

const COPY = ['gaoshu-learn.html', 'gaoshu-checklist.html', 'app.js', 'lessons-t1.js', 'lessons-t2.js', 'lessons-t3.js', 'lessons-t4.js'];
const KEEP = new Set(['build.js', 'icons', 'README.md']);

for (const name of fs.readdirSync(PWA)) {
  if (KEEP.has(name)) continue;
  fs.rmSync(path.join(PWA, name), { recursive: true, force: true });
}

for (const name of COPY) {
  let html = fs.readFileSync(path.join(ROOT, name), 'utf8');
  // 离线/PWA 不依赖 Google Fonts，避免国内网络或离线时首屏等字体
  html = html.replace(/<link[^>]+fonts\.(googleapis|gstatic)\.com[^>]*>\s*/g, '');
  if (name.endsWith('.html')) {
    const head = [];
    if (!/name="theme-color"/i.test(html)) {
      head.push('<meta name="theme-color" content="#f5efe3">');
    }
    head.push(
      '<link rel="manifest" href="manifest.json">',
      '<link rel="apple-touch-icon" href="icons/icon-512.png">',
      '<meta name="apple-mobile-web-app-capable" content="yes">',
      '<meta name="mobile-web-app-capable" content="yes">',
      '<meta name="apple-mobile-web-app-status-bar-style" content="default">',
      '<meta name="apple-mobile-web-app-title" content="高数图文课">'
    );
    html = html.replace(/<\/head>/i, head.join('\n') + '\n</head>');
    const sw = `\n<script>\nif ('serviceWorker' in navigator) {\n  window.addEventListener('load', function () {\n    navigator.serviceWorker.register('sw.js').catch(function () {});\n  });\n}\n</script>\n`;
    html = html.replace(/<\/body>/i, sw + '</body>');
  }
  fs.writeFileSync(path.join(PWA, name), html);
}
fs.copyFileSync(path.join(PWA, 'gaoshu-learn.html'), path.join(PWA, 'index.html'));

fs.cpSync(path.join(ROOT, 'katex'), path.join(PWA, 'katex'), { recursive: true });
fs.mkdirSync(path.join(PWA, 'icons'), { recursive: true });
if (!fs.existsSync(ICON)) throw new Error('缺少 pwa/icons/icon-512.png');

const manifest = {
  name: '高数图文课',
  short_name: '高数图文课',
  description: '28 节高数（上）图文速学：公式、图、例题和自测',
  lang: 'zh-CN',
  start_url: './',
  scope: './',
  display: 'standalone',
  orientation: 'portrait',
  background_color: '#f5efe3',
  theme_color: '#f5efe3',
  icons: [
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }
  ]
};
fs.writeFileSync(path.join(PWA, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
fs.writeFileSync(path.join(PWA, '.nojekyll'), '');
fs.writeFileSync(path.join(PWA, 'README.md'),
  '# 高数图文课\n\n28 节高数（上）图文速学。打开 Pages 地址后，可用 Safari「添加到主屏幕」或 Chrome「安装应用」。\n');

function walk(dir, base = '') {
  const out = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, name);
    const rel = base ? base + '/' + name : name;
    const st = fs.statSync(full);
    if (st.isDirectory()) out.push(...walk(full, rel));
    else out.push(rel);
  }
  return out;
}

const files = walk(PWA).filter(f => !['build.js', 'sw.js', 'manifest.json', '.nojekyll', 'README.md'].includes(f));
const hash = crypto.createHash('sha256');
for (const f of files) {
  hash.update(f);
  hash.update(fs.readFileSync(path.join(PWA, f)));
}
const version = hash.digest('hex').slice(0, 12);
const assets = ['./'].concat(files.map(f => './' + f));
if (!assets.includes('./index.html')) assets.push('./index.html');

const sw = `/* 由 pwa/build.js 生成；改源站后重新运行 */
const CACHE = 'gaoshu-pwa-${version}';
const ASSETS = ${JSON.stringify(assets, null, 2)};
const OFFLINE = new URL('index.html', self.location.href).href;

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  var url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then(function (hit) {
        return hit || fetch(event.request).catch(function () {
          return caches.match(OFFLINE);
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(event.request).then(function (resp) {
        var copy = resp.clone();
        caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
        return resp;
      });
    })
  );
});
`;
fs.writeFileSync(path.join(PWA, 'sw.js'), sw);

console.log('PWA built:', PWA);
console.log('version:', version, 'files:', files.length, 'cache entries:', assets.length);
