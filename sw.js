/* Offline cache. Network first so updates show up immediately; cache when offline.
   Bump CACHE when the asset list changes. */
const CACHE = 'ielts-zh-vocab-v10-mxm72hmg'
const ASSETS = [
  './',
  'index.html',
  'css/app.css',
  'css/skills.css',
  'css/study-desk.css',
  'css/hig.css',
  'js/icons.js',
  'data/vocabulary.js',
  'data/skills.js',
  'data/reading.js',
  'data/cambridge-reading.json',
  'data/writing.js',
  'data/sent-keys.js',
  'data/grammar.js',
  'data/dict-en.js',
  'data/speaking.js',
  'js/judge.js',
  'js/core.js',
  'js/answers.js',
  'data/chinglish-bank.js',
  'js/lang-check.js',
  'data/translate-100-variants.js',
  'data/speaking-jan27.js',
  'js/translate-check.js',
  'js/grammar-gen.js',
  'js/bank-store.js',
  'js/wv-match.js',
  'js/writing-check.js',
  'js/util.js',
  'js/store.js',
  'js/speech.js',
  'js/scheduler.js',
  'js/session.js',
  'js/db.js',
  'js/practice.js',
  'js/views.js',
  'js/train.js',
  'js/train-home.js',
  'js/skill-kit.js',
  'js/score-ui.js',
  'js/private-store.js',
  'js/sent-drill.js',
  'js/grammar-drill.js',
  'js/writing-handouts.js',
  'js/wv-drill.js',
  'js/syn-drill.js',
  'js/book-train.js',
  'js/expression-practice.js',
  'js/daily.js',
  'js/today.js',
  'js/focus.js',
  'js/listening.js',
  'js/paper-model.js',
  'js/paper-library.js',
  'js/papers.js',
  'js/bank.js',
  'js/reading.js',
  'js/writing.js',
  'js/speaking-asr.js',
  'js/asr-worker.js',
  'js/speaking.js',
  'js/speaking-feedback.js',
  'data/speaking-may26.js',
  'data/speaking-aut26.js',
  'js/vendor/gsap.min.js',
  'icons/study-cat.jpg',
  'icons/ielts-cats.jpg',
  'data/materials/solution-sentences.pdf',
  'data/materials/speaking-may-aug-2026.docx',
  'js/resources.js',
  'js/main.js',
  'manifest.webmanifest',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('ielts-zh-vocab-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  const url = new URL(req.url)
  // The private reading bank (served only by the local server) is kept in IndexedDB, not here.
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.indexOf('/bank/') >= 0)
    return
  // Transformers.js caches model files through the Cache API. The pinned runtime
  // is also only fetched when needed and survives normal app cache rotations.
  if (url.pathname.includes('/data/asr-en-v1/')) {
    if (url.pathname.includes('/whisper-base.en/')) return
    event.respondWith((async () => {
      const cache = await caches.open('speaking-runtime-v1')
      const hit = await cache.match(req)
      if (hit) return hit
      const res = await fetch(req)
      if (res.ok) {
        try { await cache.put(req, res.clone()) } catch { /* Storage may be full. */ }
      }
      return res
    })())
    return
  }
  event.respondWith(
    // Revalidate with the server so a new deployment shows up on the next open.
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res.ok) {
          const copy = res.clone()
          caches.open(CACHE).then(cache => cache.put(req, copy))
        }
        // Server or tunnel down (5xx): the cached copy still opens the app with its saved progress.
        else if (res.status >= 500) {
          return caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : null)).then(hit => hit || res)
        }
        return res
      })
      .catch(async () => (await caches.match(req, { ignoreSearch: true })) ||
        (req.mode === 'navigate' && await caches.match('index.html')) || Response.error()),
  )
})
