// B1 상상케이브: 스케치업 모델의 B1(벽 · 기둥 · 창호 · 문 · 계단) + 계단 위 1F 일부를 가져온다. B1 바닥 +5.4 → 0
// 홀 · 계단 밑의 바닥과 홀 천장은 room.mjs 가 대신한다
import fs from 'node:fs';import {Geo} from './geo.mjs';
export const inHall=(x,z)=>x>8.5&&x<24.45&&z>-.2&&z<8.85;
export const inBlock=(x,z)=>x>-.05&&x<8.7&&z>-.05&&z<8.85;
export function buildContext(MATS){
  const glassRe=/glass|유리/;const g=new Geo(3);g.two=true;const info=JSON.parse(fs.readFileSync('data/skp_mats.json'));
  const lines=fs.readFileSync('data/skp_faces.jsonl','utf8').split('\n');let n=0;
  for(const l of lines){if(!l)continue;const f=JSON.parse(l);
    const P=f.v.map(v=>[v[0]/1000+.66,v[2]/1000+5.4,36.08-v[1]/1000]);const lo=[0,1,2].map(i=>Math.min(...P.map(p=>p[i]))),hi=[0,1,2].map(i=>Math.max(...P.map(p=>p[i])));
    const B1=f.p.startsWith('/B1'),F1=f.p.startsWith('/1F');
    if(!B1&&!F1)continue;if(/실내가구/.test(f.p)||/승강기/.test(f.p.replace('계단·승강기','')))continue;
    if(hi[0]<-14||lo[0]>34||hi[2]<-8||lo[2]>18)continue;
    if(F1){if(!(lo[0]>-1.5&&hi[0]<9.9&&lo[2]>-1.5&&hi[2]<10)||lo[1]>10.2)continue;if(/천장/.test(f.p))continue}
    if(B1&&lo[1]>5.45&&!/계단/.test(f.p))continue;
    // 홀 · 계단 블록 안 바닥 · 천장은 뺀다
    if(/06 천장|01 슬래브/.test(f.p)){f.t=f.t.filter(t=>{const c=[0,1,2].map(k=>(P[t[0]][k]+P[t[1]][k]+P[t[2]][k])/3);if(/천장/.test(f.p))return!(inHall(c[0],c[2])||inBlock(c[0],c[2]));return!((inHall(c[0],c[2])||inBlock(c[0],c[2]))&&c[1]<.4)});if(!f.t.length)continue}
    const glass=glassRe.test(f.m);let m='skp:'+f.m;
    if(glass)m=/계단/.test(f.p)?'film'+(n%4):'glass';
    else if(!MATS[m]){let c=info[f.m]||[200,200,195];if(/b_wall 01|b_col|벽체_통합|천장_백색/.test(f.m))c=process.env.ROOM?[243,234,216]:[236,233,226];else if(/실내_바닥/.test(f.m))c=[178,173,164];else if(/b_frame01|b_meji/.test(f.m))c=[62,65,68];MATS[m]={c:'#'+c.slice(0,3).map(x=>x.toString(16).padStart(2,'0')).join(''),r:.85,two:1}}
    const big=Math.max(hi[0]-lo[0],hi[2]-lo[2],hi[1]-lo[1]);const d=Math.hypot(Math.max(0,lo[0]-24.5,-hi[0]),Math.max(0,lo[2]-9,-hi[2]));
    g.poly(m,P,f.t,{unlit:glass,dens:Math.min(d<.1?8:d<4?5:2,200/big),two:true});n++}
  g.two=false;
  // 복도 · 바깥 테라스 빛(가정)
  const spot=(x,z,y,s,L)=>{g.quad('panel',[x-s/2,y,z-s/2],[s,0,0],[0,0,s],{unlit:true});g.light([x-s/2,y-.01,z-s/2],[s,0,0],[0,0,s],L,[0,-1,0],{out:1})};
  if(!/room_ch/.test(process.env.ROOM||''))for(let x=7;x<25;x+=3.2)spot(x,10.2,2.68,.4,22); // room_ch: 앞 홀은 A-704 천장도대로 본문에서
  console.log('context faces',n,'charts',g.charts.length);return g}
