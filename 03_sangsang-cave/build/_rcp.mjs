import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const[,,f,o]=process.argv;fs.mkdirSync(o,{recursive:true});
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1600,height:900}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__angle?.ready',null,{timeout:240000});
const P={x0:8.46,x1:24.5,z0:0,z1:8.88,s:150,y:2.88};
for(const m of['day','line']){await p.evaluate(m=>__app.setMode(m),m);await new Promise(r=>setTimeout(r,500));
 const u=await p.evaluate(async(P)=>{const T=await import('three');const A=__app,r=A.renderer,W=Math.round((P.x1-P.x0)*P.s),H=Math.round((P.z1-P.z0)*P.s),cx=(P.x0+P.x1)/2,cz=(P.z0+P.z1)/2;
  // 아래에서 위로: up=(0,0,-1) 이면 화면 위=북(z-)… 위를 보면 좌우가 뒤집히므로 left/right 를 바꿔 평면(위에서 본) 방향과 같게
  const cam=new T.OrthographicCamera(P.x0-cx,P.x1-cx,cz-P.z0,cz-P.z1,.001,5);cam.position.set(cx,P.y,cz);cam.up.set(0,0,-1);cam.lookAt(cx,P.y+10,cz);cam.updateProjectionMatrix();
  const cp=r.clippingPlanes;const sv=cp.map(c=>c.constant);for(let i=0;i<cp.length;i++)cp[i].constant=1000;
  const pr=r.getPixelRatio(),s=r.getSize(new T.Vector2());r.setPixelRatio(1);r.setSize(W,H,false);r.render(A.scene,cam);const url=r.domElement.toDataURL('image/png');
  r.setPixelRatio(pr);r.setSize(s.x,s.y,false);cp.forEach((c,i)=>c.constant=sv[i]);return url},P);
 fs.writeFileSync(`${o}/rcp_${m}.png`,Buffer.from(u.split(',')[1],'base64'));console.log(m)}
fs.writeFileSync(`${o}/rcp_meta.json`,JSON.stringify(P));await b.close();
