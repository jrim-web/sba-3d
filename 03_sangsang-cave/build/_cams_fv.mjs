// node build/_cams.mjs <html> <outdir> '<json [[name,"px,py,pz","tx,ty,tz",fov,view?],...]>'  — 한 번 불러서 여러 컷(1920×1080)
import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const[,,f,od,J]=process.argv;const L=JSON.parse(fs.existsSync(J)?fs.readFileSync(J,'utf8'):J);fs.mkdirSync(od,{recursive:true});
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log('CONSOLE',m.text().slice(0,300))});
await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__app?.ready',null,{timeout:240000});await p.evaluate(m=>__app.setMode(m),process.env.MODE||'day');await p.evaluate(k=>__app.setFridge(k),process.env.FV||'orig');
for(const[n,P,T,fov,view]of L){const u=await p.evaluate(([P,T,fov,view])=>{if(view){__app.goView(__app.views.indexOf(view))}else __app.goView(__app.views.indexOf('14-intro'));
  return new Promise(r=>setTimeout(()=>{if(P){const a=P.split(',').map(Number),t=T.split(',').map(Number),c=__app.camera,pl=__app.player;pl.x=a[0];pl.y=a[1];pl.z=a[2];pl.yaw=Math.atan2(a[0]-t[0],a[2]-t[2]);pl.pitch=Math.atan2(t[1]-a[1],Math.hypot(t[0]-a[0],t[2]-a[2]));c.position.set(...a);c.rotation.set(pl.pitch,pl.yaw,0);c.fov=+fov;c.updateProjectionMatrix()}r(__app.capture(1920,1080))},700))},[P,T,fov,view]);
  fs.writeFileSync(path.join(od,n+'.png'),Buffer.from(u.split(',')[1],'base64'));console.log('shot',n)}
console.log('programs',await p.evaluate(()=>__app.programs()));await b.close();
