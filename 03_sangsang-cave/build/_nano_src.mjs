import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const[,,f,o]=process.argv;
const CUTS=[["01_입구에서 전경",{id:'b1_01_hero',a:-2.2515,fov:73,h:1.4,pm:2,tilt:-0.04,x:19.6,y:8}],["02_라운지",{id:'b1_02_lounge',a:-0.8722,fov:65,h:1.6059,pm:3,tilt:-0.0807,x:11.8043,y:7.2631}]];
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1600,height:900}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__angle?.ready',null,{timeout:240000});
for(const[mode,lab]of[['day','사각조명'],['line','라인조명']]){await p.evaluate(m=>__app.setMode(m),mode);
 for(const[name,v]of CUTS){const png=await p.evaluate(async v=>{const c=__ui.S.find(k=>k.id===v.id);Object.assign(c,v);__ui.pick(c);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));await new Promise(r=>setTimeout(r,400));return __app.capture(2400,1350)},v);
  fs.writeFileSync(`${o}/${name}_${lab}_3D.png`,Buffer.from(png.split(',')[1],'base64'));console.log(name,lab)}}
await b.close();
