// 상상케이브 CH: 출입문 → 앞 홀 실제 키 걷기 + 시점 버튼 컷 · 1217: 앞 홀 → 복도 → 역사전시실 인트로 → 전시실(유구 난간 앞 멈춤) · 메인홀 줄 · 1F 걷기
import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1600,height:900}});const err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto(pathToFileURL(path.resolve(process.argv[2])).href);await p.waitForFunction('window.__app?.ready',null,{timeout:180000});
const pose=()=>p.evaluate('({...__app.pose(),y:__app.player.y,lvl:__app.player.lvl})');const hold=async(k,ms)=>{await p.keyboard.down(k);await p.waitForTimeout(ms);await p.keyboard.up(k)};
const put=(x,z,yaw)=>p.evaluate(([x,z,yaw])=>{__app.goView(0);Object.assign(__app.player,{x,z,yaw,pitch:0,lvl:0})},[x,z,yaw]);
let fails=0;const ok=(c,msg)=>{console.log(c?'통과':'실패',msg);if(!c)fails++};
console.log('spawnBlocked',await p.evaluate('__app.spawnBlocked'),'views',await p.evaluate('__app.views.join(",")'));
await p.evaluate(()=>{__app.goView(0);__app.player.x=18.9;__app.player.z=8.2;__app.player.yaw=Math.PI;__app.player.pitch=0});
await hold('KeyW',3500);let q=await pose();console.log('문 통과 후 z',q.z.toFixed(2),'(9 이상이면 홀)');ok(q.z>9,'라이브러리 → 앞 홀');
// 1217: 앞 홀에서 남쪽 복도로 — 옛 남벽(15.86) 자리를 지나 역사전시실 북벽(20.0) 앞에서 멈춤
await put(11.0,13.0,Math.PI);await hold('KeyW',4000);q=await pose();console.log('복도 남쪽 끝 z',q.z.toFixed(2));ok(q.z>17&&q.z<19.9,'앞 홀 → 복도(북벽 앞 멈춤)');
// 동쪽으로 → 인트로 입구(X2) 통과
await p.evaluate(()=>{__app.player.z=18.3;__app.player.yaw=-Math.PI/2});await hold('KeyW',3600);q=await pose();console.log('인트로 x',q.x.toFixed(2));ok(q.x>17.2&&q.x<24.2,'복도 → 역사전시실 인트로');
// 남쪽 → 전시실, 유구 난간 앞 멈춤
await p.evaluate(()=>{__app.player.x=18.4;__app.player.yaw=Math.PI});await hold('KeyW',4000);q=await pose();console.log('전시실 z',q.z.toFixed(2));ok(q.z>21&&q.z<24.4,'인트로 → 전시실 · 유구 난간 앞 멈춤');
// 메인홀 줄(동쪽)
await put(24.0,12.3,-Math.PI/2);await hold('KeyW',4000);q=await pose();console.log('메인홀 줄 x',q.x.toFixed(2));ok(q.x>30,'앞 홀 → 메인홀 줄');
// 1F: 시점 버튼으로 올라가 걷기(바닥 +5.4 유지)
const ids=await p.evaluate('__app.views');await p.evaluate(i=>__app.goView(i),ids.indexOf('18-1F'));await p.waitForTimeout(500);
await p.evaluate(()=>{__app.player.yaw=Math.atan2(17.6-5,23.6-10)});await hold('KeyW',3000);await p.waitForTimeout(800);q=await pose();console.log('1F 걷기',q.x.toFixed(2),q.z.toFixed(2),'y',q.y.toFixed(2),'층',q.lvl);ok(q.lvl===1&&q.y>6.6&&q.y<7.4&&q.z<22,'1F 걷기');
// 1F 보이드 난간: 북쪽 영역에서 서쪽으로 걸으면 x 8.6 부근에서 멈춤
await p.evaluate(()=>{Object.assign(__app.player,{x:12,z:5,yaw:Math.PI/2,lvl:1})});await hold('KeyW',3000);q=await pose();console.log('1F 보이드 앞 x',q.x.toFixed(2));ok(q.x>8.5,'1F 보이드 난간에서 멈춤');
for(const id of['06-hidden','06b-den','07-hall','11-corr','12-hist','14-intro','17-stairUp','18-1F']){await p.evaluate(i=>__app.goView(i),ids.indexOf(id));await p.waitForTimeout(1500);await p.screenshot({path:`out/CH_3d/shots/v_${id}.png`})}
console.log('걷기 실패',fails);console.log('오류',err.length+fails,err.slice(0,3));await b.close();
