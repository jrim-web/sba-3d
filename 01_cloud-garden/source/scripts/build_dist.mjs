// 배포용 정적 폴더 dist/ — cache(받아 둔 배포본) + public(우리 파일) + .glb→.txt(base64) + index 에 addon 주입
import fs from 'node:fs'; import path from 'node:path';
const D='dist', SKIP=/cloud_(arch|big|small|lounge|lira_n|lira_s|ridge|poom)\.glb$/;
fs.rmSync(D,{recursive:true,force:true}); fs.cpSync('cache',D,{recursive:true});
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
for (const f of walk('public')) { const rel=path.relative('public',f); if (SKIP.test(rel)) continue;
  const o=path.join(D,rel); fs.mkdirSync(path.dirname(o),{recursive:true}); fs.copyFileSync(f,o);
  if (rel.endsWith('.glb')) fs.writeFileSync(o+'.txt', fs.readFileSync(f).toString('base64')); }
const ADD=['./pz/addons/cloud_garden.js','./pz/addons/rail_fix.js','./pz/addons/cg_lira.js','./pz/addons/cg_photo_A.js','./pz/addons/cg_photo_B.js'];
let h=fs.readFileSync(path.join(D,'index.html'),'utf8');
for (const a of ADD) if(!h.includes(a)) h=h.replace('</body>',`<script type="module" src="${a}"></script></body>`);
fs.writeFileSync(path.join(D,'index.html'),h);
fs.writeFileSync(path.join(D,'vercel.json'),JSON.stringify({headers:[{source:'/(.*)',headers:[{key:'cache-control',value:'public, max-age=0, must-revalidate'}]}]}));
console.log('files',walk(D).length);
