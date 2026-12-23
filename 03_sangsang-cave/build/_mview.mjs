import {chromium} from 'playwright';import path from 'path';import {pathToFileURL} from 'url';import fs from 'fs';
const V=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1600,height:900}});
await p.goto(pathToFileURL(path.resolve(process.argv[2])).href);await p.waitForFunction('window.__angle?.ready',null,{timeout:240000});
for(const v of V){await p.evaluate(v=>window.__app.setPose(v.x,v.y,v.z,v.yaw,v.fov,v.pitch),v.view);await p.waitForTimeout(1200);
 const pp=await p.evaluate(q=>window.__app.proj(...q),v.p);
 await (await p.$('#shot')).screenshot({path:`${process.argv[4]}/m${v.n}.png`});console.log(v.n,pp.map(x=>x.toFixed(2)).join(','))}
await b.close();
