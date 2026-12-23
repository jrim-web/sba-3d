import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1600,height:900}});
await p.goto(pathToFileURL(path.resolve(process.argv[2])).href);await p.waitForFunction('window.__app?.ready',null,{timeout:180000});
const R=JSON.parse(process.argv[3]);const out=await p.evaluate(R=>{const P=__app.player,o=[];__app.goView(0);Object.assign(P,{x:R.start[0],z:R.start[1],y:R.start[2]??1.6,pitch:0});
 for(const [tx,tz] of R.wp){for(let i=0;i<400;i++){const dx=tx-P.x,dz=tz-P.z,d=Math.hypot(dx,dz);if(d<.15)break;P.yaw=Math.atan2(-dx,-dz);const bx=P.x,bz=P.z;__app.step(0,Math.min(.08,d));if(Math.hypot(P.x-bx,P.z-bz)<1e-4){o.push(`막힘 @${P.x.toFixed(2)},${P.z.toFixed(2)} feet ${P.feet.toFixed(2)} → ${tx},${tz}`);break}}o.push(`${P.x.toFixed(2)},${P.z.toFixed(2)} feet ${P.feet.toFixed(2)} lvl ${P.lvl}`)}return o},R);
console.log(out.join('\n'));if(R.shot){await p.evaluate(()=>{});for(let i=0;i<30;i++)await p.waitForTimeout(30);await p.screenshot({path:R.shot})}await b.close();
