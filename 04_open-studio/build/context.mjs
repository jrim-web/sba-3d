// 스케치업 모델에서 오픈스튜디오 밖(필로티 · 건물 · 마당)을 가져온다. 실내는 room.mjs 가 대신한다
import fs from 'node:fs';import {Geo} from './geo.mjs';
export function buildContext(MATS){
  const glassRe=/glass|유리/;const g=new Geo(3);g.quad('glass',[17.13,.06,.0],[4.09,0,0],[0,3.9,0],{unlit:true});g.two=true;const info=JSON.parse(fs.readFileSync('data/skp_mats.json'));
  const lines=fs.readFileSync('data/skp_faces.jsonl','utf8').split('\n');let n=0;
  for(const l of lines){if(!l)continue;const f=JSON.parse(l);
    if(f.p.startsWith('/B1'))continue;
    if(/실내가구|실내문|승강기/.test(f.p)&&!/^\/1F/.test(f.p))continue;
    const P=f.v.map(v=>[v[0]/1000-31.05,v[2]/1000,8.45-v[1]/1000]);const lo=[0,1,2].map(i=>Math.min(...P.map(p=>p[i]))),hi=[0,1,2].map(i=>Math.max(...P.map(p=>p[i])));
    if(hi[0]<-50||lo[0]>70||hi[2]<-60||lo[2]>45||hi[1]<-7)continue;
    if(lo[0]>-.35&&hi[0]<16.42&&lo[2]>-.35&&hi[2]<6.75&&hi[1]<4.06&&lo[1]>-.6)continue;         // 스튜디오 안
    if(/실내가구/.test(f.p)&&lo[0]<17&&hi[0]>-.5&&hi[2]>-.4&&lo[2]<7)continue;
    if(/2F|3F/.test(f.p)&&/실내 바닥|천장|실내가구/.test(f.p))continue;
    if(/05-D003|2F.*실내문/.test(f.p))continue;
    if(/1F 실내 천장/.test(f.p)){f.t=f.t.filter(t=>!(t.some(i=>P[i][2]<-.3&&P[i][2]>-.5)&&t.some(i=>P[i][0]<17)&&Math.abs(P[t[0]][1]-3.52)<.05));if(!f.t.length)continue}          // 문 위 캐노피(삭제 지시)
    if(/^\/1F/.test(f.p)&&!/(슬래브|바닥|대지)/.test(f.p)){ // 스튜디오 자리에 겹치는 조각과 문 위 캐노피(삭제 지시)는 뺀다
      const cap=/1F 실내 천장/.test(f.p)?-1:-.06;f.t=f.t.filter(t=>{const m=[0,1,2].map(k=>(P[t[0]][k]+P[t[1]][k]+P[t[2]][k])/3);return!((m[0]>-.08&&m[0]<16.3&&m[2]>cap&&m[2]<6.55&&m[1]<4.02)||(m[0]>16&&m[0]<17.13&&Math.abs(m[2]-.05)<.16&&m[1]<4.02))});if(!f.t.length)continue}
    if(glassRe.test(f.m)&&/^\/1F/.test(f.p)&&hi[0]>17.2&&lo[0]<17&&Math.abs(hi[2])<.15&&Math.abs(lo[2])<.15)continue;
    if(/페이비잉 09/.test(f.m)){for(const p of P)p[1]-=.006}
    const dx=Math.max(0,lo[0]-16,-hi[0]),dz=Math.max(0,lo[2]-7,-5-hi[2]),dy=Math.max(0,lo[1]-5),d=Math.hypot(dx,dz,dy);
    const glass=/glass|유리/.test(f.m);let m='skp:'+f.m;
    if(glass)m=f.p.startsWith('/1F')&&lo[1]<3.9?'glass':'glassFar';else if(!MATS[m]){let c=info[f.m]||[200,200,195];if(/천장패널/.test(f.m))c=[232,230,223];else if(/b_wall 01|b_col|벽체_통합/.test(f.m))c=[233,231,225];MATS[m]={c:'#'+c.slice(0,3).map(x=>x.toString(16).padStart(2,'0')).join(''),r:.85,two:1,tex:/b_col|b_wall/.test(f.m)?'ceramic':undefined}}
    const big=Math.max(hi[0]-lo[0],hi[2]-lo[2],hi[1]-lo[1]);g.poly(m,P,f.t,{unlit:glass,dens:Math.min(d<3?7:d<12?3:d<30?1:.35,160/big),two:true});n++}
  g.quad('paveA',[-12,.007,-6.585],[36,0,0],[0,0,-7.4],{dens:6,two:false});
  // 필로티 바닥 석재(A-263 패턴: 띠 구간은 막힘줄눈, 나머지는 긴 판)
  const pave=(m,x0,x1,z0,z1)=>g.quad(m,[x0,.006,z1],[x1-x0,0,0],[0,0,z0-z1],{dens:9,two:false});
  pave('paveB',-3.2,-.01,-2.88,-.005);pave('paveB',17.19,22,-2.88,-.005);pave('paveA',-12,-.01,-6.59,-2.88);pave('paveA',17.19,24,-6.59,-2.88);pave('paveN',-3.2,-.01,0,8.2);
  // 우물천장 둘레 조명(A-705 굵은 선)
  for(const[x0,x1,z0,z1,h]of[[1.45,3.69,-6.5,-4.2,4],[4.2,7.65,-3.7,-.26,4],[8.15,12.7,-3.7,-.26,4],[13.2,16.65,-3.7,-.26,4],[8.15,12.7,-6.5,-4.2,3.5],[-2.6,.95,-6.5,-.26,4],[-6.55,-3.1,-6.5,-3.1,3.5],[-3.09,-.26,.26,3.09,4],[-3.09,-.26,3.6,5.7,4],[17.35,20.6,-7.3,-4.2,8],[4.2,7.65,6.75,8.45,3.5],[13.25,15.6,6.75,8.45,4],[-6.55,-3.45,.25,4.75,3.5]]){
    const y=h-.03,w=.05;for(const[p,U,W]of[[[x0+.2,y,z0],[x1-x0-.4,0,0],[0,0,w]],[[x0+.2,y,z1-w],[x1-x0-.4,0,0],[0,0,w]],[[x0,y,z0+.2],[w,0,0],[0,0,z1-z0-.4]],[[x1-w,y,z0+.2],[w,0,0],[0,0,z1-z0-.4]]]){
      g.quad('cove',p,U,W,{unlit:true});g.light([p[0],y-.01,p[2]],U,W,12,[0,-1,0])}}
  console.log('context faces',n,'charts',g.charts.length);return g}
