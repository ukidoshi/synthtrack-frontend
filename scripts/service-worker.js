const prefix = 'synthtrack-' + self.registration.scope + '-'
const cacheName = prefix + '__CACHE_VERSION__'
const files = new Set(__PRECACHE_FILES__.map((file) => new URL(file, self.registration.scope).href))

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) =>
    cache.addAll([...files].map((url) => new Request(url, { cache: 'reload' }))),
  ))
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})

async function serveCached(request, url) {
  const cache = await caches.open(cacheName)
  const response = await cache.match(url)
  if (!response) return fetch(request)
  const range = request.headers.get('range')
  if (!range) return response
  const match = /^bytes=(\d*)-(\d*)$/.exec(range)
  const body = await response.arrayBuffer()
  const size = body.byteLength
  const start = match?.[1] ? Number(match[1]) : Math.max(0, size - Number(match?.[2]))
  const end = match?.[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1
  if (!match || (!match[1] && !match[2]) || start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } })
  }
  return new Response(body.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': response.headers.get('content-type') || 'application/octet-stream',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  })
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (!url.href.startsWith(self.registration.scope)) return
  if (request.mode === 'navigate' &&
      [self.registration.scope, new URL('index.html', self.registration.scope).href]
        .includes(url.origin + url.pathname)) {
    event.respondWith(serveCached(request, new URL('index.html', self.registration.scope).href))
  } else if (files.has(request.url)) {
    event.respondWith(serveCached(request, request.url))
  }
})
