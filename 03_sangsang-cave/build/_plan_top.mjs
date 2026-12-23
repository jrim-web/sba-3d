import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const[,,f,o]=process.argv;
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1600,height:900}});
await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__angle?.ready',null,{timeout:240000});
await p.evaluate(()=>__app.setMode('day'));
const P={x0:8.46,x1:24.5,z0:0,z1:8.88,s:150,clip:2.4};
const u=await p.evaluate(async(P)=>{const T=await import('three');const A=__app,r=A.renderer,W=Math.round((P.x1-P.x0)*P.s),H=Math.round((P.z1-P.z0)*P.s),cx=(P.x0+P.x1)/2,cz=(P.z0+P.z1)/2;
 const cam=new T.OrthographicCamera(P.x0-cx,P.x1-cx,cz-P.z0,cz-P.z1,.1,200);cam.position.set(cx,60,cz);cam.up.set(0,0,-1);cam.lookAt(cx,0,cz);cam.updateProjectionMatrix();
 const cp=r.clippingPlanes;cp[0].constant=P.clip;for(let i=1;i<cp.length;i++)cp[i].constant=1000;
 const pr=r.getPixelRatio(),s=r.getSize(new T.Vector2());r.setPixelRatio(1);r.setSize(W,H,false);r.render(A.scene,cam);const url=r.domElement.toDataURL('image/png');
 r.setPixelRatio(pr);r.setSize(s.x,s.y,false);cp[0].constant=1000;return url},P);
fs.writeFileSync(`${o}/top.png`,Buffer.from(u.split(',')[1],'base64'));fs.writeFileSync(`${o}/top_meta.json`,JSON.stringify(P));await b.close();console.log('ok')
