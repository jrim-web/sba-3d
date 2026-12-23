import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const[,,f,o]=process.argv;const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__app?.ready',null,{timeout:120000});
const u=await p.evaluate(()=>{const i=__app.views.indexOf('21-topB1');__app.goView(i);const c=__app.camera;c.up.set(0,0,-1);c.position.set(14.9,70,27.86);c.lookAt(14.9,0,27.86);c.fov=24;c.updateProjectionMatrix();return __app.capture(1920,1080)});
fs.writeFileSync(o,Buffer.from(u.split(',')[1],'base64'));await b.close();
