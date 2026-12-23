// node build/chk.mjs <html> <outdir> <prefix> <mode>  — 점검용 임의 시점
import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const[,,f,o,pre='a',mo='day']=process.argv;fs.mkdirSync(o,{recursive:true});
const V={
 jb:[[23.0,1.6,6.0],[20.6,1.05,8.5],58],      // 주크박스 정면
 jb2:[[21.9,1.2,7.4],[21.5,1.05,8.6],70],     // 주크박스 가까이
 sides:[[13.2,1.6,8.2],[11.7,1.25,11.2],60],  // 여행 서가 위 거치대
 sides2:[[13.6,1.15,11.0],[11.7,1.25,11.3],62],// 휠체어 눈높이
 genre:[[8.85,1.55,16.5],[8.85,2.0,9.5],62],  // 장르 사인
 genreS:[[12.4,1.6,15.5],[11.7,1.6,11],62],
 ko:[[10.7,1.6,14.4],[14.6,2.7,17],55],       // 안쪽 콘텐츠 라이브러리
 koOut:[[20.5,1.6,24],[17.2,2.7,18.5],55],    // 바깥 동쪽면
 koS:[[11.5,1.6,26],[11.5,2.7,21.9],55],      // 바깥 남쪽면
};
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1600,height:900}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__app?.ready',null,{timeout:120000});await p.evaluate(m=>__app.setMode(m),mo);
for(const[k,[ps,t,fov]]of Object.entries(V)){const u=await p.evaluate(([ps,t,fov])=>{__app.goView(0);const P=__app.player;P.x=ps[0];P.y=ps[1];P.z=ps[2];P.yaw=Math.atan2(ps[0]-t[0],ps[2]-t[2]);P.pitch=Math.atan2(t[1]-ps[1],Math.hypot(t[0]-ps[0],t[2]-ps[2]));const c=__app.camera;c.fov=fov;c.updateProjectionMatrix();c.position.set(...ps);c.rotation.set(P.pitch,P.yaw,0);return __app.capture(1600,900)},[ps,t,fov]);fs.writeFileSync(`${o}/${pre}_${k}.png`,Buffer.from(u.split(',')[1],'base64'))}
await b.close();
