// node build/shotc.mjs <html> <out> '<json [[name,[px,py,pz],[tx,ty,tz],fov],...]>'
import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const[,,f,o,js]=process.argv;fs.mkdirSync(o,{recursive:true});const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__app?.ready',null,{timeout:120000});await p.evaluate(()=>__app.setMode('day'));
for(const[n,P,Tg,fov]of JSON.parse(js)){const u=await p.evaluate(([P,Tg,fov])=>{__app.goView(0);const pl=__app.player,c=__app.camera;pl.x=P[0];pl.y=P[1];pl.z=P[2];pl.yaw=Math.atan2(P[0]-Tg[0],P[2]-Tg[2]);pl.pitch=Math.atan2(Tg[1]-P[1],Math.hypot(Tg[0]-P[0],Tg[2]-P[2]));
  c.position.set(...P);c.lookAt(...Tg);c.fov=fov;c.updateProjectionMatrix();return __app.capture(1920,1080)},[P,Tg,fov]);fs.writeFileSync(`${o}/c_${n}.png`,Buffer.from(u.split(',')[1],'base64'))}await b.close();
