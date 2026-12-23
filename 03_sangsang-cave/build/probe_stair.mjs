import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1600,height:900}});
await p.goto(pathToFileURL(path.resolve(process.argv[2])).href);await p.waitForFunction('window.__app?.ready',null,{timeout:180000});
const rows=await p.evaluate((TOP)=>{const o=[];for(let z=.5;z<=9;z+=.5){let s=z.toFixed(1)+':';for(let x=.5;x<=12;x+=.5){const f=__app.floorAt(x,z,TOP);s+=' '+(f===null?'  -':f.toFixed(1).padStart(4))}o.push(s)}return o},+(process.env.TOP||6));
console.log('x: '+Array.from({length:24},(_,i)=>(0.5+i*.5).toFixed(1).padStart(4)).join(' '));console.log(rows.join('\n'));await b.close();
