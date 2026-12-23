import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const[,,f,o,modes,cutsJson]=process.argv;const CUTS=JSON.parse(fs.readFileSync(cutsJson,'utf8'));fs.mkdirSync(o,{recursive:true});
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1600,height:900}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__angle?.ready',null,{timeout:240000});
for(const mode of modes.split(',')){const lab=mode==='day'?'사각조명':'라인조명';await p.evaluate(m=>__app.setMode(m),mode);
 for(const[name,v]of CUTS){const png=await p.evaluate(async v=>{let c=__ui.S.find(k=>k.id===v.id);if(!c){c={...v};__ui.S.push(c)}Object.assign(c,v);__ui.pick(c);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));await new Promise(r=>setTimeout(r,400));return __app.capture(2400,1350)},v);
  fs.writeFileSync(`${o}/${name}_${lab}_3D.png`,Buffer.from(png.split(',')[1],'base64'));console.log(name,lab)}}
await b.close();
