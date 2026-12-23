import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';
const[,,f]=process.argv;const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage();
await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__app?.ready',null,{timeout:120000});
const r=await p.evaluate(async()=>{const T=window.THREE||(await import('three'));const rc=new T.Raycaster();const sc=__app.scene;const out={};
const scan=(key,mk)=>{let prev='',s=[];for(let u=-.5;u<=12;u+=.025){const[O,D]=mk(u);rc.set(new T.Vector3(...O),new T.Vector3(...D));const h=rc.intersectObjects(sc.children,true).filter(x=>x.object.visible&&!/^film/.test(x.object.material?.name||''))[0];
 const n=h?(h.object.name+'|'+(h.object.material?.name||'')).slice(0,40)+'@'+h.distance.toFixed(1):'none';if(n!==prev){s.push(u.toFixed(3)+' '+n);prev=n}}out[key]=s};
for(const z of[1.2,3.7,6,8]){scan('Wv z'+z,u=>[[-3,u,z],[1,0,0]])}for(const x of[1,3,5,7]){scan('Nv x'+x,u=>[[x,u,-3],[0,0,1]])}
return out});
for(const k in r){console.log('== '+k);console.log(r[k].join('\n'))}await b.close();
