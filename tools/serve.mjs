// A tiny static server for docs/, with byte ranges so the trailer can be scrubbed.
import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = process.argv[3] ?? fileURLToPath(new URL('../docs/', import.meta.url))
const port = Number(process.argv[2] ?? 4617)
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.mp4': 'video/mp4', '.vtt': 'text/vtt', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.txt': 'text/plain; charset=utf-8' }
export const server = createServer((req, res) => {
  try {
    let path = join(root, normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)))
    let stat = statSync(path)
    if (stat.isDirectory()) {
      if (!req.url.split('?')[0].endsWith('/')) { res.writeHead(301, { location: req.url.split('?')[0] + '/' }); return res.end() }
      path = join(path, 'index.html'); stat = statSync(path)
    }
    const head = { 'content-type': types[extname(path)] ?? 'application/octet-stream', 'cache-control': 'no-store', 'accept-ranges': 'bytes' }
    const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? '')
    if (range) {
      const from = range[1] ? Number(range[1]) : stat.size - Number(range[2]), to = range[1] && range[2] ? Number(range[2]) : stat.size - 1
      res.writeHead(206, { ...head, 'content-range': `bytes ${from}-${to}/${stat.size}`, 'content-length': to - from + 1 })
      return createReadStream(path, { start: from, end: to }).pipe(res)
    }
    res.writeHead(200, { ...head, 'content-length': stat.size })
    createReadStream(path).pipe(res)
  } catch { res.writeHead(404); res.end('Not here') }
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/`))
