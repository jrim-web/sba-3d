// node build/walk_b1.mjs <html> — 실제 키 입력으로 걷기 · 끌기 · 벽 막힘 · 히든 방 들어가기
import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1600,height:900}});const err=[];p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));
await p.goto(pathToFileURL(path.resolve(process.argv[2])).href);await p.waitForFunction('window.__app?.ready',null,{timeout:120000});
const info=await p.evaluate('({boot:__app.bootMs,spawnBlocked:__app.spawnBlocked,programs:__app.programs()})');console.log('부팅',info);
const pose=()=>p.evaluate('__app.pose()');const hold=async(k,ms)=>{await p.keyboard.down(k);await p.waitForTimeout(ms);await p.keyboard.up(k)};
const put=(x,z,yaw)=>p.evaluate(([x,z,yaw])=>{__app.goView(0);__app.player.x=x;__app.player.z=z;__app.player.yaw=yaw;__app.player.pitch=0},[x,z,yaw]);
await put(18.9,8.3,0);await p.keyboard.press('KeyW');let a=await pose();await hold('KeyW',1500);let c=await pose();console.log('W 앞(북쪽)',(a.z-c.z).toFixed(2),'m');
await hold('KeyD',700);let d=await pose();console.log('D 오른쪽(동쪽)',(d.x-c.x).toFixed(2));await hold('KeyS',600);let e=await pose();console.log('S 뒤(남쪽)',(e.z-d.z).toFixed(2));
await p.mouse.move(800,400);await p.mouse.down();await p.mouse.move(1000,400,{steps:5});await p.mouse.up();const f=await pose();console.log('끌기 오른쪽 → yaw',(f.yaw-e.yaw).toFixed(2),'(음수면 오른쪽을 봄)');
await put(16.2,7.9,Math.PI);await hold('KeyW',2500);let w=await pose();console.log('남쪽 벽으로 걷기 → z',w.z.toFixed(2),'(8.6 이하면 막힘)');
// 라운지 북쪽 통로 → 책장 문 앞 → 히든 방 안으로
await put(15.5,3.4,Math.PI/2);await hold('KeyW',2400);let h=await pose();console.log('북쪽 통로 서쪽으로 →',h.x.toFixed(2),h.z.toFixed(2));
await put(9.45,4.9,Math.atan2(9.45-8.2,4.9-5.9));await hold('KeyW',1600);let k=await pose();console.log('책장 문 안으로 →',k.x.toFixed(2),k.z.toFixed(2),k.x<8.6?'히든 방 도착':'못 들어감');
await p.evaluate('__app.goView(5)');const pg=await p.evaluate('__app.programs()');console.log('시점 전환 뒤 셰이더',pg,'오류',err.length?err:'없음');await b.close();
