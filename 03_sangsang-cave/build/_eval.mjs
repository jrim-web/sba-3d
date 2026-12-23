import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage();
await p.goto(pathToFileURL(path.resolve(process.argv[2])).href);await p.waitForFunction('window.__app?.ready',null,{timeout:240000});
console.log(JSON.stringify(await p.evaluate(process.argv[3])));await b.close();
