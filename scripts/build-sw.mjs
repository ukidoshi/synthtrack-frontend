import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = new URL('../dist-pages/', import.meta.url)
const files = (await readdir(dist, { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile() && entry.name !== 'sw.js')
  .map((entry) => './' + pathToFileURL(join(entry.parentPath, entry.name)).href.slice(dist.href.length))
  .sort()
const hash = createHash('sha256')
const worker = await readFile(new URL('./service-worker.js', import.meta.url), 'utf8')
hash.update(worker)
for (const file of files) hash.update(await readFile(new URL(file, dist)))
const version = hash.digest('hex').slice(0, 12)
await writeFile(new URL('sw.js', dist), worker
  .replace('__CACHE_VERSION__', version)
  .replace('__PRECACHE_FILES__', JSON.stringify(files)))
