const prefix = 'synthtrack-' + self.registration.scope + '-'
const cacheName = prefix + '9b1c358f19fe'
const files = new Set(["./.nojekyll","./assets/ibm-plex-mono-cyrillic-400-normal-BSMlKf0J.woff2","./assets/ibm-plex-mono-cyrillic-400-normal-CEL4l2ZJ.woff","./assets/ibm-plex-mono-cyrillic-600-normal-CTOM6hUh.woff2","./assets/ibm-plex-mono-cyrillic-600-normal-fLZuRloM.woff","./assets/ibm-plex-mono-cyrillic-700-normal-Bp80XfeI.woff2","./assets/ibm-plex-mono-cyrillic-700-normal-O_YjL27c.woff","./assets/ibm-plex-mono-cyrillic-ext-400-normal-DMdlQ8Kv.woff","./assets/ibm-plex-mono-cyrillic-ext-400-normal-xuaO2J-f.woff2","./assets/ibm-plex-mono-cyrillic-ext-600-normal-9HEixskS.woff","./assets/ibm-plex-mono-cyrillic-ext-600-normal-V-xxqcpd.woff2","./assets/ibm-plex-mono-cyrillic-ext-700-normal-BDQ-w_bc.woff2","./assets/ibm-plex-mono-cyrillic-ext-700-normal-CtgKGIh5.woff","./assets/ibm-plex-mono-latin-400-normal-CvHOgSBP.woff","./assets/ibm-plex-mono-latin-400-normal-DMJ8VG8y.woff2","./assets/ibm-plex-mono-latin-600-normal-BgSNZQsw.woff2","./assets/ibm-plex-mono-latin-600-normal-DWFSQ4vo.woff","./assets/ibm-plex-mono-latin-700-normal-7sUh57Bg.woff2","./assets/ibm-plex-mono-latin-700-normal-CNHXzs6v.woff","./assets/ibm-plex-mono-latin-ext-400-normal-BmRBH3aV.woff2","./assets/ibm-plex-mono-latin-ext-400-normal-D3D2R8hC.woff","./assets/ibm-plex-mono-latin-ext-600-normal-D38SheWl.woff2","./assets/ibm-plex-mono-latin-ext-600-normal-DmB0ttJJ.woff","./assets/ibm-plex-mono-latin-ext-700-normal-Cwsjk1Jb.woff","./assets/ibm-plex-mono-latin-ext-700-normal-Dhimjc7-.woff2","./assets/ibm-plex-mono-vietnamese-400-normal-BulugwFq.woff2","./assets/ibm-plex-mono-vietnamese-400-normal-DDuiU_S-.woff","./assets/ibm-plex-mono-vietnamese-600-normal-D2EvbN8M.woff2","./assets/ibm-plex-mono-vietnamese-600-normal-iLQfcSjf.woff","./assets/ibm-plex-mono-vietnamese-700-normal-Bs14ezHR.woff","./assets/ibm-plex-mono-vietnamese-700-normal-apsD3J7v.woff2","./assets/ibm-plex-sans-cyrillic-400-normal-BTotfTJu.woff","./assets/ibm-plex-sans-cyrillic-400-normal-DZqxrq2p.woff2","./assets/ibm-plex-sans-cyrillic-500-normal-ByOcLdNv.woff","./assets/ibm-plex-sans-cyrillic-500-normal-CocWQlwt.woff2","./assets/ibm-plex-sans-cyrillic-600-normal-71GNu3SW.woff2","./assets/ibm-plex-sans-cyrillic-600-normal-BGq0mW3O.woff","./assets/ibm-plex-sans-cyrillic-700-normal-D_uavGvn.woff2","./assets/ibm-plex-sans-cyrillic-700-normal-RFb1v-CK.woff","./assets/ibm-plex-sans-cyrillic-ext-400-normal-Dsrv2Tcn.woff","./assets/ibm-plex-sans-cyrillic-ext-400-normal-g30qAdWV.woff2","./assets/ibm-plex-sans-cyrillic-ext-500-normal-Cs5J6C77.woff2","./assets/ibm-plex-sans-cyrillic-ext-500-normal-DB5PtV2g.woff","./assets/ibm-plex-sans-cyrillic-ext-600-normal-Bz0x94Yp.woff","./assets/ibm-plex-sans-cyrillic-ext-600-normal-DUMzJB7m.woff2","./assets/ibm-plex-sans-cyrillic-ext-700-normal-BmRLXWpJ.woff2","./assets/ibm-plex-sans-cyrillic-ext-700-normal-DCQwxkRk.woff","./assets/ibm-plex-sans-greek-400-normal-D9ESIMu3.woff","./assets/ibm-plex-sans-greek-400-normal-_efipK4i.woff2","./assets/ibm-plex-sans-greek-500-normal-CuWXN6rf.woff","./assets/ibm-plex-sans-greek-500-normal-JMMifIXV.woff2","./assets/ibm-plex-sans-greek-600-normal-D-CqTdkO.woff","./assets/ibm-plex-sans-greek-600-normal-DzTrcv_p.woff2","./assets/ibm-plex-sans-greek-700-normal-CkZN0sRy.woff","./assets/ibm-plex-sans-greek-700-normal-wyJ6jzdA.woff2","./assets/ibm-plex-sans-latin-400-normal-CDDApCn2.woff2","./assets/ibm-plex-sans-latin-400-normal-CYLoc0-x.woff","./assets/ibm-plex-sans-latin-500-normal-6ng42L7E.woff2","./assets/ibm-plex-sans-latin-500-normal-BgVn5rGT.woff","./assets/ibm-plex-sans-latin-600-normal-Cu4Hd6ag.woff","./assets/ibm-plex-sans-latin-600-normal-CuJfVYMP.woff2","./assets/ibm-plex-sans-latin-700-normal-Bth3BMcD.woff","./assets/ibm-plex-sans-latin-700-normal-Bxkt5Cjx.woff2","./assets/ibm-plex-sans-latin-ext-400-normal-C5H60-Va.woff2","./assets/ibm-plex-sans-latin-ext-400-normal-RBey6euL.woff","./assets/ibm-plex-sans-latin-ext-500-normal-D0aIdm-b.woff","./assets/ibm-plex-sans-latin-ext-500-normal-DakdToA3.woff2","./assets/ibm-plex-sans-latin-ext-600-normal-DIrixKbi.woff","./assets/ibm-plex-sans-latin-ext-600-normal-DOrvGEcy.woff2","./assets/ibm-plex-sans-latin-ext-700-normal-DZH6Xh-4.woff","./assets/ibm-plex-sans-latin-ext-700-normal-aMgXseD4.woff2","./assets/ibm-plex-sans-vietnamese-400-normal-DG4YqDda.woff2","./assets/ibm-plex-sans-vietnamese-400-normal-fK1oJ5dG.woff","./assets/ibm-plex-sans-vietnamese-500-normal-BEb3_waV.woff","./assets/ibm-plex-sans-vietnamese-500-normal-e4dixQRQ.woff2","./assets/ibm-plex-sans-vietnamese-600-normal-DgdngZtN.woff","./assets/ibm-plex-sans-vietnamese-600-normal-DpPYBSTl.woff2","./assets/ibm-plex-sans-vietnamese-700-normal-BV5B8Are.woff","./assets/ibm-plex-sans-vietnamese-700-normal-CkEo6LDy.woff2","./assets/index-DmPp2o3r.js","./assets/index-GmOsEOgG.css","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./media/acylation.jpg","./media/acylation.mp4","./media/default-reaction.mp4","./media/default-reaction.svg","./media/reduction.jpg","./media/reduction.mp4"].map((file) => new URL(file, self.registration.scope).href))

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
