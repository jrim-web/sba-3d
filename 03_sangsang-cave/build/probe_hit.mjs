import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';
const[,,f,js]=process.argv;const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage();
await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__app?.ready',null,{timeout:120000});
const r=await p.evaluate(async(rays)=>{const T=window.THREE||(await import('three'));const rc=new T.Raycaster();const out=[];const sc=__app.scene;
for(const[o,t]of rays){const O=new T.Vector3(...o),D=new T.Vector3(...t).sub(O).normalize();rc.set(O,D);const h=rc.intersectObjects(sc.children,true).filter(x=>x.object.visible)[0];
if(!h){out.push('none');continue}const bb=new T.Box3().setFromObject(h.object);out.push([h.point.toArray().map(v=>+v.toFixed(2)),h.object.name,h.object.material?.name||h.object.material?.color?.getHexString?.(),bb.min.toArray().map(v=>+v.toFixed(2)),bb.max.toArray().map(v=>+v.toFixed(2))])}return out},JSON.parse(js));
console.log(JSON.stringify(r,null,0));await b.close();
