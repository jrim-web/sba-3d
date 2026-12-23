// node build/_shot_view.mjs <html> <outpng> <viewId> — 뷰어 시점 버튼(클립 포함) 그대로 1920×1080 캡처
import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const[,,f,o,id]=process.argv;const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__app?.ready',null,{timeout:120000});await p.evaluate(()=>__app.setMode('day'));
await p.evaluate(id=>__app.goView(__app.views.indexOf(id)),id);await p.waitForTimeout(1500);const u=await p.evaluate(()=>__app.capture(1920,1080));fs.writeFileSync(o,Buffer.from(u.split(',')[1],'base64'));await b.close();
