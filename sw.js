/* 由 pwa/build.js 生成；改源站后重新运行 */
const CACHE = 'gaoshu-pwa-87189b5a554e';
const ASSETS = [
  "./",
  "./app.js",
  "./gaoshu-checklist.html",
  "./gaoshu-learn.html",
  "./icons/icon-512.png",
  "./index.html",
  "./katex/README.md",
  "./katex/contrib/auto-render.js",
  "./katex/contrib/auto-render.min.js",
  "./katex/contrib/auto-render.mjs",
  "./katex/contrib/copy-tex.js",
  "./katex/contrib/copy-tex.min.js",
  "./katex/contrib/copy-tex.mjs",
  "./katex/contrib/mathtex-script-type.js",
  "./katex/contrib/mathtex-script-type.min.js",
  "./katex/contrib/mathtex-script-type.mjs",
  "./katex/contrib/mhchem.js",
  "./katex/contrib/mhchem.min.js",
  "./katex/contrib/mhchem.mjs",
  "./katex/contrib/render-a11y-string.js",
  "./katex/contrib/render-a11y-string.min.js",
  "./katex/contrib/render-a11y-string.mjs",
  "./katex/fonts/KaTeX_AMS-Regular.ttf",
  "./katex/fonts/KaTeX_AMS-Regular.woff",
  "./katex/fonts/KaTeX_AMS-Regular.woff2",
  "./katex/fonts/KaTeX_Caligraphic-Bold.ttf",
  "./katex/fonts/KaTeX_Caligraphic-Bold.woff",
  "./katex/fonts/KaTeX_Caligraphic-Bold.woff2",
  "./katex/fonts/KaTeX_Caligraphic-Regular.ttf",
  "./katex/fonts/KaTeX_Caligraphic-Regular.woff",
  "./katex/fonts/KaTeX_Caligraphic-Regular.woff2",
  "./katex/fonts/KaTeX_Fraktur-Bold.ttf",
  "./katex/fonts/KaTeX_Fraktur-Bold.woff",
  "./katex/fonts/KaTeX_Fraktur-Bold.woff2",
  "./katex/fonts/KaTeX_Fraktur-Regular.ttf",
  "./katex/fonts/KaTeX_Fraktur-Regular.woff",
  "./katex/fonts/KaTeX_Fraktur-Regular.woff2",
  "./katex/fonts/KaTeX_Main-Bold.ttf",
  "./katex/fonts/KaTeX_Main-Bold.woff",
  "./katex/fonts/KaTeX_Main-Bold.woff2",
  "./katex/fonts/KaTeX_Main-BoldItalic.ttf",
  "./katex/fonts/KaTeX_Main-BoldItalic.woff",
  "./katex/fonts/KaTeX_Main-BoldItalic.woff2",
  "./katex/fonts/KaTeX_Main-Italic.ttf",
  "./katex/fonts/KaTeX_Main-Italic.woff",
  "./katex/fonts/KaTeX_Main-Italic.woff2",
  "./katex/fonts/KaTeX_Main-Regular.ttf",
  "./katex/fonts/KaTeX_Main-Regular.woff",
  "./katex/fonts/KaTeX_Main-Regular.woff2",
  "./katex/fonts/KaTeX_Math-BoldItalic.ttf",
  "./katex/fonts/KaTeX_Math-BoldItalic.woff",
  "./katex/fonts/KaTeX_Math-BoldItalic.woff2",
  "./katex/fonts/KaTeX_Math-Italic.ttf",
  "./katex/fonts/KaTeX_Math-Italic.woff",
  "./katex/fonts/KaTeX_Math-Italic.woff2",
  "./katex/fonts/KaTeX_SansSerif-Bold.ttf",
  "./katex/fonts/KaTeX_SansSerif-Bold.woff",
  "./katex/fonts/KaTeX_SansSerif-Bold.woff2",
  "./katex/fonts/KaTeX_SansSerif-Italic.ttf",
  "./katex/fonts/KaTeX_SansSerif-Italic.woff",
  "./katex/fonts/KaTeX_SansSerif-Italic.woff2",
  "./katex/fonts/KaTeX_SansSerif-Regular.ttf",
  "./katex/fonts/KaTeX_SansSerif-Regular.woff",
  "./katex/fonts/KaTeX_SansSerif-Regular.woff2",
  "./katex/fonts/KaTeX_Script-Regular.ttf",
  "./katex/fonts/KaTeX_Script-Regular.woff",
  "./katex/fonts/KaTeX_Script-Regular.woff2",
  "./katex/fonts/KaTeX_Size1-Regular.ttf",
  "./katex/fonts/KaTeX_Size1-Regular.woff",
  "./katex/fonts/KaTeX_Size1-Regular.woff2",
  "./katex/fonts/KaTeX_Size2-Regular.ttf",
  "./katex/fonts/KaTeX_Size2-Regular.woff",
  "./katex/fonts/KaTeX_Size2-Regular.woff2",
  "./katex/fonts/KaTeX_Size3-Regular.ttf",
  "./katex/fonts/KaTeX_Size3-Regular.woff",
  "./katex/fonts/KaTeX_Size3-Regular.woff2",
  "./katex/fonts/KaTeX_Size4-Regular.ttf",
  "./katex/fonts/KaTeX_Size4-Regular.woff",
  "./katex/fonts/KaTeX_Size4-Regular.woff2",
  "./katex/fonts/KaTeX_Typewriter-Regular.ttf",
  "./katex/fonts/KaTeX_Typewriter-Regular.woff",
  "./katex/fonts/KaTeX_Typewriter-Regular.woff2",
  "./katex/katex.css",
  "./katex/katex.js",
  "./katex/katex.min.css",
  "./katex/katex.min.js",
  "./katex/katex.mjs",
  "./lessons-t1.js",
  "./lessons-t2.js",
  "./lessons-t3.js",
  "./lessons-t4.js",
  "./quizzes.js"
];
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
