// B1 상상케이브: 스케치업 모델의 B1(벽 · 기둥 · 창호 · 문 · 계단) + 1F 카툰라이브러리 바닥판 · 벽 · 창호를 가져온다. B1 바닥 +5.4 → 0
import {addSite} from './site.mjs';import {wireTri} from './wirenet.mjs';
// 홀 · 계단 밑의 바닥과 홀 천장은 room.mjs 가 대신한다
// 1217 확장 1단계: B1 은 메인홀 · 역사전시실까지(x −14..50, z −8..38), 1F 는 카툰라이브러리 전체(x −1.5..25.6, z −1.5..25.6)
//   새 구역(x ≥ 28.45 또는 z > 15.86)의 B1 바닥 · 천장은 반평면으로 잘라 그 부분만 남긴다(복도 · 역사전시실 바닥 · 천장은 본문이 그린다)
import fs from 'node:fs';import {Geo} from './geo.mjs';
export const inHall=(x,z)=>x>8.5&&x<24.45&&z>-.2&&z<8.85;
export const inBlock=(x,z)=>x>-.05&&x<8.7&&z>-.05&&z<8.85;
// 다각형을 f(p) ≥ 0 쪽만 남긴다(Sutherland–Hodgman)
const clip=(poly,f)=>{const o=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],fa=f(a),fb=f(b);if(fa>=0)o.push(a);if((fa>=0)!==(fb>=0)){const t=fa/(fa-fb);o.push(a.map((v,k)=>v+(b[k]-v)*t))}}return o};
export function buildContext(MATS){
  Object.assign(MATS,{stTread:{c:'#8d8e8b',r:.92},stStr:{c:'#3a3c3f',r:.55,m:.25},sstHL:{c:'#c3c6c8',r:.35,m:.3},meshSST:{c:'#b3b7ba',unlit:1}});const TREAD=[];const glassRe=/glass|유리/;const g=new Geo(3);g.two=true;const info=JSON.parse(fs.readFileSync('data/skp_mats.json'));
  const lines=fs.readFileSync('data/skp_faces.jsonl','utf8').split('\n');let n=0;
  // 잘라서 남길 영역들(각각 볼록 = 반평면 묶음)
  const KEEP_B1=[[p=>p[0]-28.45],[p=>28.45-p[0],p=>15.86-p[2]]];          // 메인홀 쪽 · 기존(라이브러리 · 앞 홀 줄)
  const KEEP_1F=[[p=>p[0]+2,p=>50-p[0],p=>p[2]+2,p=>38-p[2]]];             // 1F 슬래브: B1 보이는 범위 위만
  for(const l of lines){if(!l)continue;const f=JSON.parse(l);
    let P=f.v.map(v=>[v[0]/1000+.66,v[2]/1000+5.4,36.08-v[1]/1000]);const lo=[0,1,2].map(i=>Math.min(...P.map(p=>p[i]))),hi=[0,1,2].map(i=>Math.max(...P.map(p=>p[i])));
    const B1=f.p.startsWith('/B1'),F1=f.p.startsWith('/1F');
    if(!B1&&!F1)continue;if(/실내가구/.test(f.p)||/승강기/.test(f.p.replace('계단·승강기','')))continue;
    const slab1=F1&&/01 슬래브/.test(f.p)&&!/원본 확인/.test(f.p);
    if(!slab1&&(hi[0]<-14||lo[0]>50||hi[2]<-8||lo[2]>38))continue;
    if(F1&&!slab1){const inBlk=lo[0]>-1.5&&hi[0]<9.9&&lo[2]>-1.5&&hi[2]<10,inLib=lo[0]>-1.5&&hi[0]<25.6&&lo[2]>-1.5&&hi[2]<25.6;
      if(/원본 확인/.test(f.p)?!inBlk:!inLib)continue;if(lo[1]>10.2)continue;if(/천장/.test(f.p))continue}
    if(B1&&lo[1]>5.45&&!/계단/.test(f.p))continue;
    // 역사전시실 서측(x=1.29) · 남측(z=35.50) 덧벽 면은 뺀다 — KBS 부재 구역(남서) 벽 단차는 몸체(ext)가 그린다
    if(B1&&/02 벽체/.test(f.p)&&((hi[0]-lo[0]<.02&&Math.abs(lo[0]-1.29)<.015&&lo[2]>20.1&&hi[2]>35.4)||(hi[2]-lo[2]<.02&&Math.abs(lo[2]-35.50)<.015&&lo[0]<1.4&&hi[0]>28.4)))continue;
    // v19(s4): 라이브러리 북 · 서 외벽 — 유리 밖으로 튀어나온 캐노피 같은 판(y≈3.0)과 1F 슬래브 끝 세로 띠(y 5.0~5.45)는 뺀다. 공간팀 렌더처럼 1F 바닥선은 커튼월 안쪽 얇은 선만
    if(B1&&lo[0]<17&&lo[2]<10&&hi[1]-lo[1]<.08&&lo[1]>2.9&&hi[1]<3.12&&(hi[2]<-.05||hi[0]<-.05))continue;
    if(lo[0]<17&&lo[2]<10&&lo[1]>4.95&&hi[1]<5.5&&((hi[2]-lo[2]<.02&&hi[2]<-.05)||(hi[0]-lo[0]<.02&&hi[0]<-.05)))continue;
    // 홀 · 계단 블록 안 바닥 · 천장은 뺀다
    if(/06 천장|01 슬래브/.test(f.p)){f.t=f.t.filter(t=>{const c=[0,1,2].map(k=>(P[t[0]][k]+P[t[1]][k]+P[t[2]][k])/3);if(/천장/.test(f.p))return!(inHall(c[0],c[2])||inBlock(c[0],c[2]));return!((inHall(c[0],c[2])||inBlock(c[0],c[2]))&&c[1]<.4)});if(!f.t.length)continue;
      // 1217: 새 구역 자르기
      const K=B1?KEEP_B1:slab1?KEEP_1F:null;
      if(K){const NP=[],NT=[];for(const t of f.t)for(const hs of K){let poly=t.map(i=>P[i]);for(const h of hs){poly=clip(poly,h);if(poly.length<3)break}if(poly.length<3)continue;const b=NP.length;NP.push(...poly);for(let k=1;k<poly.length-1;k++)NT.push([b,b+k,b+k+1])}
        if(!NT.length)continue;P=NP;f.t=NT;for(let i=0;i<3;i++){lo[i]=Math.min(...P.map(p=>p[i]));hi[i]=Math.max(...P.map(p=>p[i]))}}}
    const glass=glassRe.test(f.m);let m='skp:'+f.m;
    // 새 구역(역사전시실 · 복도 · 메인홀 · 1F) 벽 · 기둥 · 천장은 흰 도장(친환경수성페인트) — 기존 구역 재질은 그대로
    const cx=(lo[0]+hi[0])/2,cz=(lo[2]+hi[2])/2,nz=F1?'~1':(B1&&(cx>=28.45||cz>15.86))?'~n':'';
    const wallish=/b_wall 01|b_col|벽체_통합|천장_백색/.test(f.m);if(nz&&wallish&&!glass)m+=nz;
    // 1217e: 카툰라이브러리 계단(A-557 HE-6 · A-446) 재질 — 형상은 스케치업 그대로
    const stair=B1&&/05 계단·승강기\/원본 추가/.test(f.p);
    if(stair&&/Wood_Pecan/.test(f.m)){m='stTread';const e1=[0,1,2].map(i=>P[f.t[0][1]][i]-P[f.t[0][0]][i]),e2=[0,1,2].map(i=>P[f.t[0][2]][i]-P[f.t[0][0]][i]),ny=e1[2]*e2[0]-e1[0]*e2[2],nl=Math.hypot(e1[1]*e2[2]-e1[2]*e2[1],ny,e1[0]*e2[1]-e1[1]*e2[0])||1;if(hi[1]-lo[1]<.01&&Math.abs(ny/nl)>.9)TREAD.push({lo:[...lo],hi:[...hi]});}
    else if(stair&&/b_frame02/.test(f.m))m='stStr';
    else if(stair&&/b_glass 하부/.test(f.m)){for(const t of f.t)wireTri(g,'meshSST',t.map(i=>P[i]),P[f.t[0][0]],.045,[Math.PI/6,-Math.PI/6],.004);continue}   // HE-6 다이아몬드 메탈메쉬(선으로)
    else if(stair&&/b_난간|b_meji/.test(f.m))m='sstHL';
    else if(glass)m='glass'; // 1217: 계단 유리 난간은 투명(팀 3D 기준) — 컬러 필름은 본문에서 계단실 외벽 유리에 붙인다
    else if(!MATS[m]){let c=info[f.m]||[200,200,195];if(/b_wall 01|b_col|벽체_통합|천장_백색/.test(f.m))c=m.includes('~')?[240,239,235]:process.env.ROOM?[243,234,216]:[236,233,226];else if(/실내_바닥/.test(f.m))c=[178,173,164];else if(/b_frame01|b_meji/.test(f.m))c=[62,65,68];MATS[m]={c:'#'+c.slice(0,3).map(x=>x.toString(16).padStart(2,'0')).join(''),r:.85,two:1}}
    const big=Math.max(hi[0]-lo[0],hi[2]-lo[2],hi[1]-lo[1]);const d=Math.hypot(Math.max(0,lo[0]-24.5,-hi[0]),Math.max(0,lo[2]-9,-hi[2]));
    const foc=(B1&&hi[2]>15&&lo[0]<29.5)||(F1&&hi[1]>5.3&&lo[0]<25&&lo[2]<25);   // 새로 걸어 다니는 곳: 역사전시실 · 복도 · 1F
    g.poly(m,P,f.t,{unlit:glass,dens:Math.min(d<.1?8:d<4?5:foc?4:2,200/big),two:true});n++}
  // 1217e: 디딤판 코 SST 논슬립 띠(헤어라인) — 아래 단 쪽 모서리
  {const T=[];for(const t of TREAD){if(!T.some(u=>Math.abs(u.lo[1]-t.lo[1])<.01&&Math.abs(u.lo[0]-t.lo[0])<.02&&Math.abs(u.lo[2]-t.lo[2])<.02))T.push(t)}
    const C=t=>[(t.lo[0]+t.hi[0])/2,(t.lo[2]+t.hi[2])/2];
    for(const t of T){const y=t.hi[1],c=C(t);let best=null,bd=1e9;for(const u of T){const dy=y-u.hi[1];if(dy<.12||dy>.22)continue;const cu=C(u),d=Math.hypot(cu[0]-c[0],cu[1]-c[1]);if(d<bd){bd=d;best=cu}}if(!best||bd>1.6)continue;
      const dx=best[0]-c[0],dz=best[1]-c[1];if(Math.abs(dx)>Math.abs(dz)){const ex=dx>0?t.hi[0]-.02:t.lo[0]+.02;g.box('sstHL',[ex,y+.002,c[1]],[.04,.004,t.hi[2]-t.lo[2]-.02],{dens:2})}else{const ez=dz>0?t.hi[2]-.02:t.lo[2]+.02;g.box('sstHL',[c[0],y+.002,ez],[t.hi[0]-t.lo[0]-.02,.004,.04],{dens:2})}}
    // 12-18: 막힌 계단 — A-446 단면대로 모든 단에 철판 챌판(옆판과 같은 도장). 구간마다 첫 챌판(바닥 · 계단참 → 첫 단)과 마지막 챌판(마지막 단 → 계단참)까지
    {const S=[...T].sort((a,b)=>a.hi[1]-b.hi[1]),F=[];for(const t of S){const f=F[F.length-1],l=f&&f[f.length-1];if(l&&t.hi[1]-l.hi[1]<.22&&Math.hypot(C(t)[0]-C(l)[0],C(t)[1]-C(l)[1])<.5)f.push(t);else F.push([t])}
      let nr=0;for(const f of F){if(f.length<2)continue;const ax=Math.abs(C(f[1])[0]-C(f[0])[0])>Math.abs(C(f[1])[1]-C(f[0])[1])?0:2,sg=Math.sign((ax?C(f[1])[1]-C(f[0])[1]:C(f[1])[0]-C(f[0])[0])),rise=(f[f.length-1].hi[1]-f[0].hi[1])/(f.length-1),o=ax?0:2;
        const plate=(e,y0,y1,t)=>{const a=t.lo[o]+.005,b=t.hi[o]-.005,h=y1-y0;if(h<.03)return;nr++;if(ax===0)g.box('stStr',[e,(y0+y1)/2,(a+b)/2],[.008,h,b-a],{dens:2});else g.box('stStr',[(a+b)/2,(y0+y1)/2,e],[b-a,h,.008],{dens:2})};
        f.forEach((t,i)=>{const front=sg>0?t.lo[ax]+.025:t.hi[ax]-.025;plate(front,(i?f[i-1].hi[1]:t.hi[1]-rise)-.004,t.hi[1]-.004,t)});
        const l=f[f.length-1],back=sg>0?l.hi[ax]:l.lo[ax];if(l.hi[1]<5.3)plate(back+sg*.004,l.hi[1]-.004,l.hi[1]+rise-.004,l)}
      console.log('stair flights',F.map(f=>f.length).join('/'),'risers',nr)}
    console.log('stair treads',T.length);if(process.env.DUMPT)console.log(JSON.stringify(T.map(t=>[t.lo.map(v=>+v.toFixed(3)),t.hi.map(v=>+v.toFixed(3))])))}
  g.two=false;if(process.env.SITE!=='0')addSite(g,MATS);
  // 복도 · 바깥 테라스 빛(가정)
  const spot=(x,z,y,s,L)=>{g.quad('panel',[x-s/2,y,z-s/2],[s,0,0],[0,0,s],{unlit:true});g.light([x-s/2,y-.01,z-s/2],[s,0,0],[0,0,s],L,[0,-1,0],{out:1})};
  if(!/room_ch/.test(process.env.ROOM||''))for(let x=7;x<25;x+=3.2)spot(x,10.2,2.68,.4,22); // room_ch: 앞 홀은 A-704 천장도대로 본문에서
  console.log('context faces',n,'charts',g.charts.length);return g}
