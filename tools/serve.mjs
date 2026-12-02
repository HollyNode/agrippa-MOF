// Serves game/ at http://localhost:8000 (or the port given: node tools/serve.mjs 8080).
// Unlike "python -m http.server" this answers byte-range requests, which the browser needs in order to seek inside a
// recording. Without them, skipping ahead in a conversation leaves its audio behind until the file has been preloaded.
import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'game'), port = +process.argv[2] || 8000;
const TYPES = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css', '.json':'application/json', '.mp3':'audio/mpeg', '.mp4':'video/mp4', '.jpg':'image/jpeg', '.png':'image/png', '.webp':'image/webp', '.glb':'model/gltf-binary' };

createServer((req, res) => { let rel = decodeURIComponent(req.url.split('?')[0]); if(rel.endsWith('/')) rel += 'index.html';
  const file = normalize(join(root, rel)); if(!file.startsWith(root)){ res.writeHead(403).end(); return; }
  let st; try { st = statSync(file); if(!st.isFile()) throw 0; } catch(e){ res.writeHead(404).end('Not found'); return; }
  const head = { 'Content-Type':TYPES[extname(file).toLowerCase()] || 'application/octet-stream', 'Accept-Ranges':'bytes', 'Cache-Control':'no-cache' }, m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if(m && (m[1] || m[2])){ const start = m[1] ? +m[1] : Math.max(0, st.size - +m[2]), end = m[1] && m[2] ? Math.min(+m[2], st.size - 1) : st.size - 1;
    if(start >= st.size){ res.writeHead(416, { 'Content-Range':`bytes */${st.size}` }).end(); return; }
    res.writeHead(206, { ...head, 'Content-Range':`bytes ${start}-${end}/${st.size}`, 'Content-Length':end - start + 1 }); createReadStream(file, { start, end }).pipe(res); }
  else { res.writeHead(200, { ...head, 'Content-Length':st.size }); createReadStream(file).pipe(res); }
}).listen(port, () => console.log(`Agrippa at http://localhost:${port}   (add ?nointro to skip the opening; Ctrl+C to stop)`));
