// 3F 테라스 · RF 구름 정원(12-22) — 배포본(sba-3f-terrace-rf-3d)을 받아 쓰고, public/ 에 있는 파일만 덮어 씀.
// 실행: node server.mjs → http://localhost:5180/
// 배포본은 .glb/.bin/.gz 를 「경로.txt」(base64)로 받음(index 의 fetch 훅). public/ 에 원본 .glb 를 두면 .txt 요청에 base64 로 바꿔 줌.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const UP = 'https://sba-3f-terrace-rf-3d.vercel.app';
const PORT = +(process.env.PORT || 5180);
const CACHE = path.join(ROOT, 'cache'), PUB = path.join(ROOT, 'public');
const TYPES = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.glb': 'model/gltf-binary', '.json': 'application/json', '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.bin': 'application/octet-stream', '.woff2': 'font/woff2', '.txt': 'text/plain', '.ktx2': 'image/ktx2' };
const ADD = ['./pz/addons/cloud_garden.js', './pz/addons/rail_fix.js', './pz/addons/cg_lira.js', './pz/addons/cg_photo_A.js', './pz/addons/cg_photo_B.js'];
const safe = (base, p) => { const f = path.join(base, p); return f.startsWith(base) ? f : null; };
http.createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p === '/' || p === '/index.html') p = '/index.html';
    const rel = p.replace(/^\/+/, '');
    // 1) 우리 파일
    const pf = safe(PUB, rel);
    if (pf && fs.existsSync(pf) && fs.statSync(pf).isFile()) {
      let buf = fs.readFileSync(pf);
      if (rel === 'index.html') { /* 그대로 */ }
      res.setHeader('content-type', TYPES[path.extname(pf)] || 'application/octet-stream'); res.setHeader('cache-control', 'no-store'); return res.end(buf);
    }
    if (rel.endsWith('.txt')) { const raw = safe(PUB, rel.slice(0, -4)); if (raw && fs.existsSync(raw)) { res.setHeader('content-type', 'text/plain'); res.setHeader('cache-control', 'no-store'); return res.end(fs.readFileSync(raw).toString('base64')); } }
    // 2) 받아 둔 것 / 배포본
    const cf = safe(CACHE, rel);
    let buf, type;
    if (cf && fs.existsSync(cf) && fs.statSync(cf).isFile()) { buf = fs.readFileSync(cf); type = TYPES[path.extname(cf)] || 'application/octet-stream'; }
    else {
      const r = await fetch(UP + '/' + rel.split('/').map(encodeURIComponent).join('/'));
      if (!r.ok) { res.statusCode = r.status; return res.end(); }
      buf = Buffer.from(await r.arrayBuffer()); type = r.headers.get('content-type') || TYPES[path.extname(rel)] || 'application/octet-stream';
      if (cf) { fs.mkdirSync(path.dirname(cf), { recursive: true }); fs.writeFileSync(cf, buf); }
    }
    if (rel === 'index.html') {
      let html = buf.toString('utf8');
      for (const a of ADD) if (!html.includes(a)) html = html.replace('</body>', `<script type="module" src="${a}"></script></body>`);
      res.setHeader('content-type', 'text/html; charset=utf-8'); res.setHeader('cache-control', 'no-store'); return res.end(html);
    }
    res.setHeader('content-type', type); res.end(buf);
  } catch (e) { res.statusCode = 502; res.end(String(e)); }
}).listen(PORT, () => console.log('구름 정원 — http://localhost:' + PORT + '/'));
