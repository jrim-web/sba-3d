import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const T={'.js':'text/javascript','.html':'text/html; charset=utf-8','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.txt':'text/plain','.glb':'model/gltf-binary'};
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join('dist',p);
 if(fs.existsSync(f)&&fs.statSync(f).isFile()){r.setHeader('content-type',T[path.extname(f)]||'application/octet-stream');return r.end(fs.readFileSync(f));}
 console.log('404',p);r.statusCode=404;r.end();}).listen(5181,()=>console.log('up'));
