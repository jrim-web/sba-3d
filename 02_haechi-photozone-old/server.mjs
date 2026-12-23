// RF 해치 포토존 — 공간팀 워킹 3D(hub-3d-1214)를 그대로 받아 쓰고, 해치 포토존만 덧입혀 보여 주는 로컬 서버.
// 실행: node server.mjs  →  http://localhost:5174/?mode=3d
// 한 번 받은 공간팀 자료는 cache/ 에 저장해 두고 다음부터는 거기서 꺼내 쓴다(두 번째부터 빠름).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const UP = 'https://hub-3d-1214-uoniti.vercel.app';
const PORT = +(process.env.PORT || 5174);
const CACHE = path.join(ROOT, 'cache');
const PUB = path.join(ROOT, 'public');
const TYPES = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.glb': 'model/gltf-binary', '.json': 'application/json', '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.bin': 'application/octet-stream', '.woff2': 'font/woff2', '.ktx2': 'image/ktx2' };
const INJECT = '<script type="module" src="/__pz/inject.js"></script>';

function cacheFile(u) {
  const p = u.split('?')[0];
  const f = path.join(CACHE, p === '/' ? '__index.html' : decodeURIComponent(p).replace(/^\/+/, ''));
  if (!f.startsWith(CACHE)) return null;
  return f;
}

http.createServer(async (req, res) => {
  try {
    const u = req.url;
    const pathname = u.split('?')[0];
    // 우리 파일
    if (pathname.startsWith('/__pz/')) {
      const f = path.join(PUB, decodeURIComponent(pathname));
      if (!f.startsWith(PUB) || !fs.existsSync(f)) { res.statusCode = 404; return res.end(); }
      res.setHeader('content-type', TYPES[path.extname(f)] || 'application/octet-stream');
      res.setHeader('cache-control', 'no-store');
      return fs.createReadStream(f).pipe(res);
    }
    const isIndex = pathname === '/' || pathname === '/index.html';
    const cf = cacheFile(isIndex ? '/' : u);
    let buf, type;
    if (cf && fs.existsSync(cf) && fs.statSync(cf).isFile()) {
      buf = fs.readFileSync(cf);
      type = TYPES[path.extname(isIndex ? '.html' : cf)] || 'application/octet-stream';
    } else {
      const r = await fetch(UP + (isIndex ? '/' : u));
      if (!r.ok) { res.statusCode = r.status; return res.end(); }
      buf = Buffer.from(await r.arrayBuffer());
      type = r.headers.get('content-type') || 'application/octet-stream';
      if (cf) { fs.mkdirSync(path.dirname(cf), { recursive: true }); fs.writeFileSync(cf, buf); }
    }
    if (isIndex) {
      let html = buf.toString('utf8');
      if (!html.includes('/__pz/inject.js')) html = html.replace('</body>', INJECT + '</body>');
      res.setHeader('content-type', 'text/html; charset=utf-8');
      res.setHeader('cache-control', 'no-store');
      return res.end(html);
    }
    res.setHeader('content-type', type);
    res.end(buf);
  } catch (e) {
    res.statusCode = 502; res.end(String(e));
  }
}).listen(PORT, () => console.log(`RF 해치 포토존 — http://localhost:${PORT}/?mode=3d`));
