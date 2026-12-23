// 상상케이브 CH: 출입문 → 앞 홀 실제 키 걷기 + 시점 버튼 컷
import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1600,height:900}});const err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto(pathToFileURL(path.resolve(process.argv[2])).href);await p.waitForFunction('window.__app?.ready',null,{timeout:120000});
const pose=()=>p.evaluate('__app.pose()');const hold=async(k,ms)=>{await p.keyboard.down(k);await p.waitForTimeout(ms);await p.keyboard.up(k)};
console.log('spawnBlocked',await p.evaluate('__app.spawnBlocked'),'views',await p.evaluate('__app.views.join(",")'));
await p.evaluate(()=>{__app.goView(0);__app.player.x=18.9;__app.player.z=8.2;__app.player.yaw=Math.PI;__app.player.pitch=0});
await hold('KeyW',3500);let q=await pose();console.log('문 통과 후 z',q.z.toFixed(2),'(9 이상이면 홀)');
await hold('KeyW',4000);q=await pose();console.log('남벽 앞 멈춤 z',q.z.toFixed(2));
const ids=await p.evaluate('__app.views');for(const id of['06-hidden','06b-den','07-hall']){await p.evaluate(i=>__app.goView(i),ids.indexOf(id));await p.waitForTimeout(1500);await p.screenshot({path:`out/CH_3d/shots/v_${id}.png`})}
console.log('오류',err.length,err.slice(0,3));await b.close();
