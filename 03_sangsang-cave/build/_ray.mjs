import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage();
await p.goto(pathToFileURL(path.resolve(process.argv[2])).href);await p.waitForFunction('window.__app?.ready',null,{timeout:180000});
const r=await p.evaluate(async(rays)=>{const T={Raycaster:__app.scene.constructor.prototype.constructorconst T=await import('three');const T=await import('three');null};const rc=new T.Raycaster();const out=[];for(const[o,d]of rays){rc.set(new T.Vector3(...o),new T.Vector3(...d).normalize());const h=rc.intersectObjects(__app.scene.children,true).slice(0,3);out.push(h.map(x=>[x.object.name,x.point.toArray().map(v=>+v.toFixed(3))]))}return out},JSON.parse(process.argv[3]));
console.log(JSON.stringify(r,null,0));await b.close();
