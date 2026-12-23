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
// 1217b: 계단 걷기(B1 → 1F) · 외부 지형 걷기 · 오른쪽 끌기 · 휠 · F 둘러보기
const route=(start,wp)=>p.evaluate(([start,wp])=>{const P=__app.player;__app.goView(0);Object.assign(P,{x:start[0],z:start[1],y:start[2],pitch:0});for(const [tx,tz] of wp)for(let i=0;i<400;i++){const dx=tx-P.x,dz=tz-P.z,d=Math.hypot(dx,dz);if(d<.15)break;P.yaw=Math.atan2(-dx,-dz);const bx=P.x,bz=P.z;__app.step(0,Math.min(.08,d));if(Math.hypot(P.x-bx,P.z-bz)<1e-4)break}return{x:P.x,z:P.z,feet:P.feet,lvl:P.lvl}},[start,wp]);
q=await route([8.5,1.5,1.6],[[4.0,1.5],[3.5,2.5],[3.5,6.0],[2.5,7.5],[4.8,7.5],[5.6,6],[5.6,1.5],[9.5,1.5],[12,3]]);console.log('계단',JSON.stringify(q));ok(q.feet>5.3&&q.lvl===1&&q.x>11,'라이브러리 계단 B1 → 1F 걸어 오르기');
q=await route([-13,13.5,2],[[-8,13],[-4,12.5],[0,12.5]]);console.log('숲속마당',JSON.stringify(q));ok(q.x>-0.5,'숲속마당 → B1 서측 출입구 걷기');
q=await route([40,60,8],[[40,50],[45,45],[55,44]]);console.log('소파로',JSON.stringify(q));ok(q.x>54&&q.feet>3,'소파로 보도 걷기(컷 튐 없음)');
await p.evaluate(i=>__app.goView(i),ids.indexOf('25-court'));await p.mouse.move(800,450);await p.keyboard.down('KeyW');await p.waitForTimeout(1500);await p.keyboard.up('KeyW');q=await pose();ok(q.x>-12.5&&q.x<0,'외부 시점에서 W 걷기 — 다른 컷으로 튀지 않음 x '+q.x.toFixed(2));
let a=await pose();await p.mouse.move(800,450);await p.mouse.down({button:'right'});await p.mouse.move(600,450,{steps:8});await p.mouse.up({button:'right'});let c=await pose();ok(Math.hypot(c.x-a.x,c.z-a.z)>.5,'오른쪽 끌기 화면 이동');
a=c;await p.mouse.wheel(0,-600);await p.waitForTimeout(200);c=await pose();ok(Math.hypot(c.x-a.x,c.z-a.z)>.3,'휠 앞으로');
await p.keyboard.press('KeyF');a=await pose();await p.keyboard.down('KeyE');await p.waitForTimeout(800);await p.keyboard.up('KeyE');c=await pose();ok(await p.evaluate('__app.fly')&&c.y>a.y+.5,'F 둘러보기 · E 위로');await p.keyboard.press('KeyF');
for(const id of['06-hidden','06b-den','07-hall','11-corr','12-hist','14-intro','17-stairUp','18-1F']){await p.evaluate(i=>__app.goView(i),ids.indexOf(id));await p.waitForTimeout(1500);await p.screenshot({path:`out/CH_3d/shots/v_${id}.png`})}
console.log('걷기 실패',fails);console.log('오류',err.length+fails,err.slice(0,3));await b.close();
