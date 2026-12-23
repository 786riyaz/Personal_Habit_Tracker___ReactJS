// Generates dist/sw.js with the list of built files, so the app works offline.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const worker = (version, files) => `const PREFIX = 'habit-tracker-';
const CACHE = PREFIX + '${version}';
const FILES = ${JSON.stringify(files)};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const options = { cacheName: CACHE, ignoreSearch: true, ignoreVary: true };

  // Pages: network first, so a new deployment shows up right away.
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('./index.html', options)));
    return;
  }
  // Other files: cache first.
  event.respondWith(caches.match(request, options).then((hit) => hit || fetch(request)));
});
`

export default function pwa() {
  let outDir
  return {
    name: 'simple-pwa',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const hash = createHash('sha256')
      const files = readdirSync(outDir, { recursive: true, withFileTypes: true })
        .filter((e) => e.isFile() && e.name !== 'sw.js')
        .map((e) => join(e.parentPath, e.name))
        .sort()
        .map((path) => {
          const name = relative(outDir, path).replaceAll('\\', '/')
          hash.update(name).update(readFileSync(path))
          return './' + name
        })
      const source = worker('', files)
      const version = hash.update(source).digest('hex').slice(0, 10)
      writeFileSync(join(outDir, 'sw.js'), worker(version, files))
    },
  }
}
