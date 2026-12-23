import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const[,,f,o,...ids]=process.argv;const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__app?.ready',null,{timeout:120000});await p.evaluate(()=>__app.setMode('day'));
for(const id of ids){const u=await p.evaluate(id=>{__app.goView(__app.views.indexOf(id));return new Promise(r=>setTimeout(()=>r(__app.capture(1920,1080)),400))},id);fs.writeFileSync(`${o}/v_${id}.png`,Buffer.from(u.split(',')[1],'base64'))}await b.close();
