import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1600,height:900}});
const err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto(pathToFileURL(path.resolve(process.argv[2])).href);await p.waitForFunction('window.__app?.ready',null,{timeout:240000});
console.log('buttons',await p.$$eval('[data-lt]',a=>a.map(x=>x.textContent+':'+x.getAttribute('aria-pressed'))));
const O=process.argv[3];await p.waitForTimeout(1500);await p.screenshot({path:O+'_day.png'});
await p.click('[data-lt=line]');await p.waitForTimeout(1500);await p.screenshot({path:O+'_line.png'});
console.log('buttons',await p.$$eval('[data-lt]',a=>a.map(x=>x.textContent+':'+x.getAttribute('aria-pressed'))));console.log('errors',err);await b.close();
