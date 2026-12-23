// node build/shot.mjs <html> <출력폴더> [시점번호,…]
import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const[,,f,o,l]=process.argv;fs.mkdirSync(o,{recursive:true});const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('console',m=>console.log(m.type(),m.text().slice(0,400)));p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__app?.ready',null,{timeout:120000});
const n=await p.evaluate('__app.views.length');for(const i of l?l.split(',').map(Number):[...Array(n).keys()]){const u=await p.evaluate(i=>{__app.goView(i);return __app.capture(1920,1080)},i);fs.writeFileSync(`${o}/v${i+1}.png`,Buffer.from(u.split(',')[1],'base64'))}await b.close();
