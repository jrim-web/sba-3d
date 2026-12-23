// node build/_cam.mjs <html> <out.png> "px,py,pz" "tx,ty,tz" fov [baseView] [top]  — 임의 카메라 1920×1080 캡처
import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const[,,f,o,P,T,fov,base,top]=process.argv;const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__app?.ready',null,{timeout:180000});await p.evaluate(()=>__app.setMode('day'));
const u=await p.evaluate(([P,T,fov,base,top])=>{if(base)__app.goView(__app.views.indexOf(base));const a=P.split(',').map(Number),t=T.split(',').map(Number);const c=__app.camera,pl=__app.player;
 return new Promise(r=>setTimeout(()=>{if(top){c.up.set(0,0,-1);c.position.set(...a);c.lookAt(...t)}else{pl.x=a[0];pl.y=a[1];pl.z=a[2];pl.yaw=Math.atan2(a[0]-t[0],a[2]-t[2]);pl.pitch=Math.atan2(t[1]-a[1],Math.hypot(t[0]-a[0],t[2]-a[2]));c.position.set(...a);c.rotation.set(pl.pitch,pl.yaw,0)}c.fov=+fov;c.updateProjectionMatrix();r(__app.capture(1920,1080))},600))},[P,T,fov,base||'14-intro',top||'']);
fs.writeFileSync(o,Buffer.from(u.split(',')[1],'base64'));await b.close();console.log('saved',o);
