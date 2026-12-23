// B1 상상케이브 — 평면 재구성 v3 (사용자 1216 PPT 배치) · COLLECTOR HIDEOUT 톤 (261216) — 본문은 _ch_body.txt · 1217 확장은 _ch_ext1217.txt
// 천장 · 설비는 기본 마감(평천장 + 붙박이 선형등). 조명은 가구 · 벽 · 프레임에.
import {Geo,V} from './geo.mjs';import {kit} from './kit.mjs';import {label,MATS} from './mats.mjs';
import {wireTri} from './wirenet.mjs';
import fs from 'node:fs';
export const CEIL=3.0;const PI=Math.PI;
export function buildRoom(){
  const g=new Geo(12),K=kit(g),{pipe,solid,shelf}=K;const R2=K.R;
  const fl=(m,x0,x1,z0,z1,y=.006,d=14)=>g.quad(m,[x0,y,z1],[x1-x0,0,0],[0,0,z0-z1],{dens:d,uv0:[x0,-z1]});
  const ce=(m,x0,x1,z0,z1,y,d=10)=>g.quad(m,[x0,y,z0],[x1-x0,0,0],[0,0,z1-z0],{dens:d,uv0:[x0,z0]});
  const bx=(m,x0,x1,y0,y1,z0,z1,o={})=>g.box(m,[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],[x1-x0,y1-y0,z1-z0],o);
  // 글자판: 라이트박스 · LED
  const sign=(id,text,w,h,p,U,o={})=>{const M=label(id,{w,h,plain:1,text,bg:o.bg,fg:o.fg,glow:o.glow??1.05});g.quad(M,p,V.mul(U,w),[0,h,0],{unlit:true,uvn:1})};
  const led=(id,text,w,h,p,U)=>{const M=label(id,{w,h,led:1,text,glow:1.3});g.quad(M,p,V.mul(U,w),[0,h,0],{unlit:true,uvn:1})};
  // 돌출 라이트박스(양면). ax: 판이 펼쳐지는 방향
  const boxSign=(id,text,c,w,h,ax,o={})=>{const d=.12,U=ax==='x'?[1,0,0]:[0,0,1],N=ax==='x'?[0,0,1]:[-1,0,0];g.box(o.frame??'cr',c,ax==='x'?[w+.06,h+.06,d]:[d,h+.06,w+.06],{r:.025});
    for(const s of[1,-1]){const u=V.mul(U,s),p=V.add(V.add(c,V.mul(N,s*(d/2+.002))),V.add(V.mul(u,-w/2),[0,-h/2,0]));sign(id+s,text,w,h,p,u,o)}};
  // 둥근 끝 판(스타디움)
  const stad=(m,cx,cz,L,W,y0,y1,o={})=>{const r=W/2,a=L/2-r;bx(m,cx-a,cx+a,y0,y1,cz-r,cz+r,{skip:'x+x-',dens:o.dens??10});for(const s of[-1,1])g.cyl(m,[cx+s*a,y0,cz],[cx+s*a,y1,cz],r,r,{seg:36,dens:o.dens??8})};
  // 그래스 화분
  const grass=(x,y,z,R=.3,n=26)=>{const k=Math.max(5,n/9|0);for(let i=0;i<k;i++){const a=i/k*PI*2+R2(),q=R*(.25+R2()*.55),r=R*(.28+R2()*.18);g.ell(i%3?'plant':'sageG',[x+Math.cos(a)*q,y+r*.55+R2()*.05,z+Math.sin(a)*q],[r,r*.8,r],{seg:12,nv:7,dens:3})}
    g.ell('plant',[x,y+R*.75,z],[R*.45,R*.6,R*.45],{seg:12,nv:7,dens:3});for(let i=0;i<26;i++){const a=R2()*PI*2,q=R2()*R*.6,h=.4+R2()*.4;g.cyl('sageGF',[x+Math.cos(a)*q,y+.1,z+Math.sin(a)*q],[x+Math.cos(a)*(q+.12),y+h,z+Math.sin(a)*(q+.12)],.006,.004,{seg:5})}};


  const disc=(x,z,dx,dz,h=2.25,r=.26,m='verm',L=34)=>{g.cyl(m,[x,0,z],[x,.025,z],.2,.19,{seg:28});const tx=x+dx,tz=z+dz;pipe(m,[[x,.02,z],[x,h,z],[tx,h,tz],[tx,h-.12,tz]],.024,.14,{seg:10});
    g.cyl(m,[tx,h-.2,tz],[tx,h-.12,tz],r,r*.98,{seg:40});g.disc('lampIn',[tx,h-.202,tz],r*.9,[0,-1,0],{unlit:true,seg:32});g.light([tx-r*.6,h-.21,tz-r*.6],[r*1.2,0,0],[0,0,r*1.2],L*2.6,[0,-1,0],{warm:1});solid(x-.2,x+.2,z-.2,z+.2)};
  // ───────── THE IMAGINATION DEN — 디자인 언어: 동굴 지층 · 등고선(콘투어). 웜 크림 + 실버 기본, 코발트 시그니처, 레드 · 오렌지는 콘텐츠 포켓에만
  Object.assign(MATS,{cob:{c:'#2149a6',r:.4},cobF:{c:'#2149a6',r:.9,tex:'fab'},crG:{c:'#f1ebe0',r:.22},crF2:{c:'#efe7da',r:.9,tex:'fab'},silv:{c:'#b9bcbf',r:.4,m:.8,tex:'brush'},redG:{c:'#d13a2a',r:.14},oraG:{c:'#e0782f',r:.45},hScr:{c:'#b9d3d6',glow:1.0},creamTop:{c:'#efe8dc',r:.75,tex:'fab'},glowL:{c:'#ffe7c2',glow:1.25}});
  const D=.18;
  // ───────── 바닥 · 천장(기본 마감)
  fl('chips',8.56,24.4,.1,8.8);fl('floorIn',.1,8.56,.1,5.0);
  ce('ceilPerf',8.56,24.4,.1,8.8,CEIL,10);
  const typeB=(x,z,L=22)=>{bx('trim',x-.31,x+.31,CEIL-.01,CEIL,z-.31,z+.31,{skip:'y+'});g.quad('panel',[x-.29,CEIL-.012,z-.29],[.58,0,0],[0,0,.58],{unlit:true});g.light([x-.29,CEIL-.014,z-.29],[.58,0,0],[0,0,.58],L,[0,-1,0],{ceil:1})};
  const sa=(x,z)=>{g.cyl('trim',[x,CEIL-.02,z],[x,CEIL,z],.19,.19,{seg:28,caps:false});for(const r of[.19,.13,.07])g.disc(r===.13?'ink':'trim',[x,CEIL-.02-(.19-r)*.05,z],r,[0,-1,0],{seg:28,ri:r-.035})};
  const LX=[9.16,11.57,13.98,16.37,18.76,21.17,23.58],LZ=[2.75,4.95,7.15];
  const dl=(x,z,L=150)=>{g.disc('trim',[x,CEIL-.004,z],.075,[0,-1,0],{seg:24});g.disc('panel',[x,CEIL-.006,z],.055,[0,-1,0],{seg:24,unlit:true});g.light([x-.08,CEIL-.008,z-.08],[.16,0,0],[0,0,.16],L,[0,-1,0],{ceil:1,warm:1})};
  for(const s of[[7.96,9.16,-.07,1.13],[16.06,16.86,.13,.93],[24.06,24.66,.23,.83],[8.41,8.71,8.28,8.58],[16.31,16.61,8.28,8.58],[24.21,24.51,8.28,8.58],[8.48,8.63,2.85,3.0],[8.48,8.63,4.8,4.96],[4.54,4.68,2.85,3.0],[4.54,4.68,6.41,6.55]])solid(...s);
  solid(.1,4.73,.1,5.0);solid(4.7,6.55,.85,2.25);solid(2.9,4.4,2.7,4.9);solid(-.2,.15,0,9);solid(0,24.5,-.2,.75);solid(0,17.93,8.78,9.2);solid(19.89,24.5,8.78,9.2);solid(0,6.05,15.86,16.3);solid(16.06,28.4,15.7,16.0);solid(.2,.6,8.9,16.3);solid(24.36,24.8,0,9);
  // 12-18 표시1: 기둥 하부 1.1m 커버 삭제(도면에 없는 임의 마감)
  // ───────── 형태 도구: 등고선 블롭 · 압출 · 링
  const blob=(cx,cz,rx,rz,a=.05,k=3,ph=0)=>t=>{const s=1+a*Math.sin(k*t+ph);return[cx+rx*s*Math.cos(t),cz+rz*s*Math.sin(t)]};
  const P3=(p,y)=>[p[0],y,p[1]];
  const quad4=(m,a,b,c,d)=>g.poly(m,[a,b,c,d],[[0,1,2],[0,2,3]],{two:true,dens:16});
  const ring=(m,fo,fi,y0,y1,t0=0,t1=PI*2,n=120,o={})=>{const T=k=>t0+(t1-t0)*k/n;for(let k=0;k<n;k++){const a=T(k),b=T(k+1),Oa=fo(a),Ob=fo(b),Ia=fi(a),Ib=fi(b);
      quad4(m,P3(Ia,y1),P3(Ib,y1),P3(Ob,y1),P3(Oa,y1));if(!o.noOut)quad4(m,P3(Oa,y0),P3(Ob,y0),P3(Ob,y1),P3(Oa,y1));if(!o.noIn)quad4(m,P3(Ia,y0),P3(Ib,y0),P3(Ib,y1),P3(Ia,y1))}
    if(t1-t0<PI*2-1e-3)for(const t of[t0,t1]){const O=fo(t),I=fi(t);quad4(m,P3(O,y0),P3(I,y0),P3(I,y1),P3(O,y1))}};
  const disk=(m,f,cx,cz,y0,y1,n=120)=>{const ctr=t=>{const p=f(t);return[cx+(p[0]-cx)*.03,cz+(p[1]-cz)*.03]};const mid=t=>{const p=f(t);return[cx+(p[0]-cx)*.5,cz+(p[1]-cz)*.5]};ring(m,mid,ctr,y1-.001,y1,0,PI*2,n,{noOut:true,noIn:true});ring(m,f,mid,y0,y1,0,PI*2,n,{noIn:true})};
  const scale=(f,cx,cz,dr)=>t=>{const p=f(t),dx=p[0]-cx,dz=p[1]-cz,l=Math.hypot(dx,dz);return[cx+dx*(l+dr)/l,cz+dz*(l+dr)/l]};

  // ════════ IMAGINATION CAVE — 레퍼런스 4장 기반 평면(261216): S자 북 아일랜드 · 물결 컬렉션 월 · 열차 창 시트 · 오렌지 아치 아케이드 · 곡선 숍
  Object.assign(MATS,{oraF:{c:'#e0692a',r:.9,tex:'fab'},cobC:{c:'#2b48a8',r:.95,tex:'fab'},trzC:{c:'#ece3d3',r:.35}});
  const prism=(mTop,mSide,pts,y0,y1)=>{const cx=pts.reduce((s,p)=>s+p[0],0)/pts.length,cz=pts.reduce((s,p)=>s+p[1],0)/pts.length;
    const P=[...pts].sort((a,b)=>Math.atan2(a[1]-cz,a[0]-cx)-Math.atan2(b[1]-cz,b[0]-cx)),n=P.length;
    for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];g.poly(mTop,[[cx,y1,cz],P3(b,y1),P3(a,y1)],[[0,1,2]],{two:true,dens:12});quad4(mSide,P3(a,y0),P3(b,y0),P3(b,y1),P3(a,y1))}};
  const CR=(P,n=12,closed=true)=>{const o=[],N=P.length,M=closed?N:N-1;for(let i=0;i<M;i++){const p0=P[closed?(i-1+N)%N:Math.max(i-1,0)],p1=P[i],p2=P[(i+1)%N],p3=P[closed?(i+2)%N:Math.min(i+2,N-1)];
    for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*((2*p1[j])+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3)))}}if(!closed)o.push(P[N-1]);return o};
  // 곡선을 따라 상자 띠: fn(k,mid,U,N,len,ry) 로 조각마다 짓는다
  const along=(C,fn)=>{for(let k=0;k<C.length-1;k++){const a=C[k],b=C[k+1],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),U=[dx/l,dz/l],N=[-U[1],U[0]];fn(k,[(a[0]+b[0])/2,(a[1]+b[1])/2],U,N,l,Math.atan2(-dz,dx))}};
  const at=(m,N,d)=>[m[0]+N[0]*d,m[1]+N[1]*d];
  const mush=(x,y,z,s=1,m='silv',sh='glowL')=>{g.cyl(m,[x,y,z],[x,y+.32*s,z],.025*s,.025*s,{seg:10});g.cyl(m,[x,y,z],[x,y+.02,z],.09*s,.09*s,{seg:18});g.ell(sh,[x,y+.34*s,z],[.16*s,.11*s,.16*s],{seg:22,nv:10});g.light([x-.1*s,y+.3*s,z-.1*s],[.2*s,0,0],[0,0,.2*s],10,[0,-1,0],{warm:1})};

  // ════════ THE COLLECTOR'S HIDEOUT v4 — 레퍼런스 재배치 + 공간 기획 검토 반영(261216)
  Object.assign(MATS,{pixO:{c:'#ff7a2a',glow:1.6},pixB:{c:'#5a86ff',glow:1.4},pixW:{c:'#fff1da',glow:1.5},cobGl:{c:'#22307f',r:.08,m:.2},oraAc:{c:'#ff8f45',glow:.75},oraLt:{c:'#ffa560',glow:1.2},steelM:{c:'#e8ebee',r:.04,m:1}});
  Object.assign(MATS.cob,{c:'#222f7c'});Object.assign(MATS.cobC,{c:'#26337f'});
  const FM=['oraG','cob','redG','crG'];
  const fig=(x,y,z,m,s=1)=>{g.ell(m,[x,y+.07*s,z],[.06*s,.07*s,.055*s],{seg:16,nv:8});g.ell(m==='crG'?'cob':'crG',[x,y+.165*s,z],[.048*s,.048*s,.048*s],{seg:14,nv:7});g.cyl('ink',[x,y+.205*s,z],[x,y+.245*s,z],.005*s,.005*s,{seg:6});g.ell('oraG',[x,y+.25*s,z],[.012*s,.012*s,.012*s],{seg:8,nv:5})};
  // 아일랜드 단: 스테인리스 상판 · 걸레받이 · 코발트 안쪽, 지정한 면은 책 니치(칸막이 0.6 m)
  const isl=(x0,x1,z0,z1,h,topM,F={})=>{const d=.24;
    bx('silv',x0,x1,h-.045,h,z0,z1,{});bx(topM,x0+.03,x1-.03,h,h+.05,z0+.03,z1-.03,{r:.02});bx('ink',x0+.05,x1-.05,0,.05,z0+.05,z1-.05,{});bx('glowL',x0+.04,x1-.04,.045,.05,z0+.04,z1-.04,{});bx('crG',x0+d,x1-d,.05,h-.045,z0+d,z1-d,{});
    const face=(k,lo,hi,rg)=>{const S=[];let c=lo;for(const[a,b]of(rg||[]).slice().sort((p,q)=>p[0]-q[0])){if(a>c)S.push([c,a,0]);S.push([Math.max(a,lo),Math.min(b,hi),1]);c=Math.min(b,hi)}if(c<hi)S.push([c,hi,0]);
      for(const[a,b,bk]of S){if(b-a<.02)continue;
        if(!bk){if(k==='n')bx('silv',a,b,.05,h-.045,z0,z0+.02,{});if(k==='s')bx('silv',a,b,.05,h-.045,z1-.02,z1,{});if(k==='w')bx('silv',x0,x0+.02,.05,h-.045,a,b,{});if(k==='e')bx('silv',x1-.02,x1,.05,h-.045,a,b,{});continue}
        const n=Math.max(1,Math.round((b-a)/.6)),w=(b-a)/n;
        for(let i=0;i<n;i++){const s0=a+i*w,s1=s0+w;
          if(k==='n'||k==='s'){const zf=k==='n'?z0:z1,sg=k==='n'?-1:1;bx('silv',s0,s0+.02,.05,h-.045,Math.min(zf,zf-sg*d),Math.max(zf,zf-sg*d),{});
            g.books([sg>0?s0+.03:s1-.01,.055,zf-sg*.01],[sg,0,0],[0,0,sg],w-.05,h-.12,K.R,{fam:i%3,depth:.18})}
          else{const xf=k==='w'?x0:x1,sg=k==='w'?-1:1;bx('silv',Math.min(xf,xf-sg*d),Math.max(xf,xf-sg*d),.05,h-.045,s0,s0+.02,{});
            g.books([xf-sg*.01,.055,sg>0?s1-.01:s0+.03],[0,0,-sg],[sg,0,0],w-.05,h-.12,K.R,{fam:(i+1)%3,depth:.18})}}}};
    face('n',x0,x1,F.n);face('s',x0,x1,F.s);face('w',z0,z1,F.w);face('e',z0,z1,F.e);solid(x0,x1,z0,z1)};

  // ════════ 평면 재구성 v3 (사용자 1216 PPT 배치) — COLLECTOR'S HIDEOUT 톤
  Object.assign(MATS,{soffit:{c:'#f4efe6',r:.9},crE:{c:'#f2ece2',r:.3},cobW:{c:'#22307f',r:.55},oraBk:{c:'#ff7f2e',glow:.8},exitG:{c:'#19a35a',glow:1.2}});
  const CF=[16.88,24.4,.93,5.7],cy=(x,z)=>CEIL; // 우물천장 없음(A-704 평면도 기준, 12-17 사용자 확인)
  const DL=(x,z,y=cy(x,z),L=130)=>{g.disc('trim',[x,y-.004,z],.075,[0,-1,0],{seg:24});g.disc('panel',[x,y-.006,z],.055,[0,-1,0],{seg:24,unlit:true});g.light([x-.08,y-.008,z-.08],[.16,0,0],[0,0,.16],L,[0,-1,0],{ceil:1,warm:1})};
  // 내부 조명 = 도면대로(E-11-1 지하1층 전등설비 · A-704): 600각 LED 평판등 21개 3열×7 (2.4 m 간격) + 다운라이트(C, 비상 겸용) 2
  {const LX=[9.16,11.57,13.98,16.37,18.76,21.17,23.58],LZ=[2.55,4.95,7.35]; /* 12-18: 600 모듈 맞춤 — 도면 열 간격 2.2 m 는 600 의 배수가 아니라 남 · 북 열을 0.2 m 씩 바깥으로 옮겨 패널 한 장 자리에(열 간격 2.4 m) */
    // 12-18: 조명 2안 — set:'sq' = 600각 평판등(기존, '사각조명' 모드) · set:'line' = 천장 길이 방향(x) 매입 라인 LED 4줄('라인조명' 모드). 두 안의 기구는 모두 지오메트리에 있고, 굽기 · 뷰어에서 모드별로 한쪽만 보인다
    Object.assign(MATS,{ceilPerf:{c:'#ece6da',r:.92,tex:'perf'},trimSq:{...MATS.trim},panelSq:{...MATS.panel},lineLed:{c:'#fff4e4',glow:2.4}});
    const pan=(x,z,L=70)=>{const y=cy(x,z);bx('trimSq',x-.32,x+.32,y-.012,y,z-.32,z+.32,{skip:'y+'});g.quad('panelSq',[x-.3,y-.014,z-.3],[.6,0,0],[0,0,.6],{unlit:true});g.light([x-.3,y-.016,z-.3],[.6,0,0],[0,0,.6],L,[0,-1,0],{ceil:1,warm:1,set:'sq'})};
    for(const x of LX)for(const z of LZ)pan(x,z);
    {const w=.05,ln=(a,b,z)=>{g.quad('lineLed',[a,CEIL-.004,z-w/2],[b-a,0,0],[0,0,w],{unlit:true});g.light([a,CEIL-.006,z-w/2],[b-a,0,0],[0,0,w],230,[0,-1,0],{ceil:1,warm:1,set:'line'})};
      // 설비 피해서(12-18 도면 재배치): 디퓨저 z 1.95 · 6.15(600각) · 스프링클러 z 1.60 · 4.12~4.42 · 7.23 · 감지기 z 4.35 · 7.95 · 유도등 z 4.35 · 다운라이트(비상) z 6.75 — 라인 z 1.05 · 3.45 · 5.25 · 7.65 · 컬렉션 타워 상부 x 11.9~14.4 / z 3.0~5.0 — 라인은 모두 패널 줄눈(z=0.45+0.6k, x=8.86+0.6k) 위
      const lz=(a,b,x)=>{g.quad('lineLed',[x-w/2,CEIL-.004,a],[w,0,0],[0,0,b-a],{unlit:true});g.light([x-w/2,CEIL-.006,a],[w,0,0],[0,0,b-a],230,[0,-1,0],{ceil:1,warm:1,set:'line'})};
      /* 12-18 v2(사용자: 탑뷰에서 라운지에 사각형 + 양옆으로 쭉): 라운지 위 사각 프레임 x 13.66~17.86 · z 4.05~6.45(줄눈) + 그 가운데 줄 z 5.25 를 서쪽 9.46 · 동쪽 23.26 까지
         타워(중심 12.6, 4.3 · 반지름 0.7)와 아크릴판(z 3.55)은 사각형 바깥, 가장자리 라인 z 1.05 · 7.65(창가석 앞)는 유지 */
      ln(8.86,23.26,2.55);ln(13.66,18.46,4.05);ln(13.66,18.46,6.45);lz(4.05,6.45,13.66);lz(4.05,6.45,18.46);ln(9.46,23.26,7.65)} /* 12-18: 7.65 = 북쪽 창가석 앞 천장(사용자 요청) · 서쪽 벽 서가(x≤8.97, z 5.0~8.25)와 동쪽 벽 서가(x≥23.85) 위는 피함 */for(const x of[12.77,20.18])DL(x,6.75,CEIL,90)}
  // 라이브러리 천장 — A-704 · 마감표 B105: THK15 흡음패널 3,000(단타공) · 평천장 3,000 단일 — 마감표의 우물천정 문구는 평면도에 표기 없어 제외
  {Object.assign(MATS,{acP:{c:'#e9e3d8',r:.95,tex:'fab'},acL:{c:'#a9a194',r:.9}});
    Object.assign(MATS,{exitW:{c:'#f4f6f2',glow:1.1},diffG:{c:'#b3aea6',r:.8}});
    // 12-18 도면 재배치 — 천장 설비 전부 도면 좌표(1:400 소방 · 1:300 기계, 문 · 남쪽 벽 · 기둥으로 맞춤)에서, 600 패널 칸 가운데로 맞춤
    // 공조: 기계 B1 공조덕트 평면도 ⑮ SA · ⑯ RA SQUARE DIFFUSER 각 5 — 도면 z 2.16 · 6.54 → 1.95 · 6.15(다운라이트 6.75 피함), x 10.5 · 12.8 · 15.3 · 20.0 · 22.4 → 칸 가운데
    const sq=(x,z)=>{const y=cy(x,z);bx('trim',x-.29,x+.29,y-.012,y,z-.29,z+.29,{skip:'y+'});
      for(const[h,m,d]of[[.23,'diffG',.013],[.17,'trim',.014],[.11,'diffG',.015],[.06,'trim',.016]])g.quad(m,[x-h,y-d,z-h],[2*h,0,0],[0,0,2*h],{})};
    for(const z of[1.95,6.15])for(const x of[10.36,12.76,15.16,19.96,22.36])sq(x,z);
    // 스프링클러: 소방기계 B1 소화설비 평면도 18개 — 하향식 72°C, 범례 17 「복도 및 거실(천장하부) = 플러쉬형」 → 천장면에 거의 붙는 납작한 헤드(돌출 약 1 cm) · 도면 좌표 그대로
    const SP=[];for(const x of[9.84,12.52,15.20,17.89,20.57,23.26])SP.push([x,1.60],[x,7.23]);for(const x of[9.84,12.52,20.57,23.26])SP.push([x,4.42]);SP.push([15.20,4.12],[17.89,4.12]);
    for(const[x,z]of SP){const y=cy(x,z);g.disc('silv',[x,y-.002,z],.038,[0,-1,0],{seg:20});g.cyl('silv',[x,y-.01,z],[x,y-.002,z],.022,.022,{seg:14});g.disc('silv',[x,y-.01,z],.022,[0,-1,0],{seg:14})}
    // 감지기: 소방전기 B1 경보설비 평면도 — 라이브러리 안 천장 감지기는 □A 아날로그 연기감지기 1개 (15.8, 4.1) → 천장 노출형 흰 원형(Ø100 · 돌출 3.5 cm)
    //   ⊛ (16.6, 7.9) 는 감지기가 아니라 청각장애인용 시각경보장치(동조식) — 남쪽 기둥(x 16.24~16.68) 북쪽 면 z 8.15, 높이 2.2 m 벽부형
    {const x=16.46,z=8.15;bx('trim',x-.05,x+.05,2.14,2.27,z-.03,z,{});bx('redG',x-.035,x+.035,2.17,2.24,z-.033,z-.03,{})}
    for(const[x,z]of[[15.76,4.35]]){const y=cy(x,z);g.cyl('trim',[x,y-.035,z],[x,y,z],.05,.05,{seg:24});g.disc('trim',[x,y-.035,z],.05,[0,-1,0],{seg:24})}
    // 12-18 플로어박스: 전기 E-12 지하1층 전열설비 평면도 — SYSTEM BOX(CONCRETE TYPE, 바닥 매입) 3개: 도면 (11.9, 1.3) · (10.6, 8.1) · (20.5, 8.1)
    //   남쪽 둘은 창가 부스 발판과 겹쳐 부스 바로 앞(z 7.95)으로 — 바닥면과 같은 높이의 헤어라인 스테인리스 커버 160각 + 테
    for(const[x,z]of[[11.92,1.31],[10.58,7.95],[20.75,7.95]]){const h=.08;g.quad('twSt',[x-h,.0095,z-h],[0,0,2*h],[2*h,0,0],{});g.quad('ink',[x-h-.008,.0085,z-h-.008],[0,0,2*h+.016],[2*h+.016,0,0],{})}
    // 유도등: 소방전기 B1 유도등설비 평면도 — 천장 통로유도등 (19.04, 4.37) + 출입문 위 피난구유도등
    {const x=19.04,z=4.37,y=cy(x,z);
      for(const d of[-.12,.12])g.cyl('silv',[x+d,y-.16,z],[x+d,y,z],.003,.003,{seg:6});
      bx('trim',x-.19,x+.19,y-.31,y-.16,z-.02,z+.02,{});g.quad('exitW',[x-.17,y-.3,z-.021],[.34,0,0],[0,.13,0],{unlit:true});g.quad('exitW',[x+.17,y-.3,z+.021],[-.34,0,0],[0,.13,0],{unlit:true});
      for(const s of[-1,1])bx('exitG',x-.05,x+.05,y-.27,y-.19,z+s*.0215-.001,z+s*.0215+.001,{});
      bx('trim',18.73,19.09,2.42,2.57,8.7,8.76,{});bx('exitG',18.75,19.07,2.44,2.55,8.695,8.7,{})}}

  // ───────── v20 서가 진열 규칙(1217 피드백 s2 · s8 · s9 · s10): 시드 하나로 칸마다 책 수 · 높이 · 눕힌 더미 · 오브제 섞기 · 빈 공간을 다르게 — 모든 서가 공용
  const rng=s=>{let a=((s+1)*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
  const fillCell=(P,UB,N3,ry,u0,u1,y0,y1,D,seed,o={})=>{const r=rng(seed),w=u1-u0,h=y1-y0,FX=o.figM??FM,pk=a=>a[Math.floor(r()*a.length)];
    const bk=(a,b,q={})=>{if(b-a<.05)return;const p=P(a,D-.02);g.books([p[0],y0+.003,p[1]],UB,N3,b-a,h-.03,r,{fam:Math.floor(r()*3),depth:Math.min(.24,D-.06),hmin:q.hmin??Math.min(h-.07,.15+r()*.13),hvar:q.hvar??(.03+r()*.1),gap:q.gap??.05})};
    const st=(u,n)=>{const c=P(u,D*.5);K.stack(c[0],y0,c[1],n,ry+(r()-.5)*.4)};
    const fg=(u,k=1)=>{const c=P(u,D*.55),s=Math.max(.55,Math.min(2.1,(h-.05)/.262)*k*(.7+r()*.3));fig(c[0],y0+.002,c[1],pk(FX),s);return .065*s};
    const ob=o.obj??.35,T=r();
    if(h<.24||w<.2){bk(u0+.02,u1-.02);return}
    if(T<ob*.45){const v=r();                                                     // 오브제 칸
      if(v<.35||w<.34)fg(u0+w/2);
      else if(v<.7){fg(u0+w*.3);st(u0+w*.74,2+Math.floor(r()*4))}
      else{const c=P(u0+w*.55,D*.5),bh=Math.min(.36,h-.04);g.box('film3',[c[0],y0+bh/2,c[1]],[Math.min(.3,w*.6),bh,.24],{ry});const s2=P(u0+w*.55,D*.5);fig(s2[0],y0+.004,s2[1],pk(FX),Math.max(.55,(bh-.04)/.262))}}
    else if(T<ob){const fw=fg(r()<.5?u0+.13:u1-.13,.8);if(r()<.5)bk(u0+.27,u1-.03,{gap:.02});else bk(u0+.03,u1-.27,{gap:.02})}    // 책 + 오브제
    else if(T<ob+.2){const n=2+Math.floor(r()*4);if(r()<.5){st(u0+.14,n);bk(u0+.27,u1-.02)}else{bk(u0+.02,u1-.29);st(u1-.15,n)}}   // 책 + 눕힌 더미
    else if(T<ob+.3){const f=.4+r()*.25;r()<.5?bk(u0+.02,u0+w*f):bk(u1-w*f,u1-.02)}                              // 빈 공간 조금
    else if(T<ob+.36&&w>.4){st(u0+w*.3,2+Math.floor(r()*3));st(u0+w*.7,4+Math.floor(r()*3))}                       // 더미 두 개
    else bk(u0+.02,u1-.02,{gap:.12})};                                                                             // 꽉 찬 칸(높이 들쭉날쭉)
  // ───────── 벽 서가 공통: o=[x,z] 시작점, N=방 안쪽 법선, 길이 L, 깊이 D. 칸 = 큰 모듈, 1.5 m 아래 책 · 위는 전시
  //   v20 op.disp = 공용 진열 규칙 · op.feat=[[i0,i1,r0,r1,뒤판색]] 크기가 다른 칸(칸막이 · 선반 생략) · op.inset={side,panel} 바깥 판 안에서 몸체를 바닥 · 양옆에서 띄움 · op.base 몸체 시작 높이
  const wallShelf=(o,N,L,D,H,op={})=>{const U=[N[1],-N[0]],P=(u,d)=>[o[0]+U[0]*u+N[0]*d,o[1]+U[1]*u+N[1]*d];
    const B=(m,u0,u1,y0,y1,d0,d1,q={})=>{const a=P(u0,d0),b=P(u1,d1);bx(m,Math.min(a[0],b[0]),Math.max(a[0],b[0]),y0,y1,Math.min(a[1],b[1]),Math.max(a[1],b[1]),q)};
    if(op.inset){const s=op.inset.side,pm=op.inset.panel??'cob',tt=op.top??H,y0=op.rows[0]-(op.t??.03);
      B(pm,0,s,0,tt,0,D);B(pm,L-s,L,0,tt,0,D);B(pm,s,L-s,0,y0,0,D-.004);if(tt<H)B(op.cap??pm,0,L,tt,H,0,D);
      const res=wallShelf(P(s,0),N,L-2*s,D,H,{...op,inset:null,noCap:1,kick:'none',base:y0});const a=P(0,0),b=P(L,D);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1]));return res}
    const fr=op.frame??'crG',bk=op.back??'cob',bay=op.bay??1.1,YS=op.rows??[.08,.46,.84,1.22,1.6,2.1,2.6],top=op.top??H,t=op.t??.03,base=op.base??0,FT=op.feat??[];
    const n=Math.max(1,Math.round(L/bay)),w=L/n,ry=Math.atan2(N[0],N[1]),N3=[N[0],0,N[1]],UB=[N[1],0,-N[0]];
    const inF=(i,r)=>FT.find(([i0,i1,r0,r1])=>i>=i0&&i<=i1&&r>=r0&&r<=r1);
    B(op.mix?'crE':bk,0,L,base,top,0,.012);if(op.kick!=='none')B(op.kick??'ink',0,L,base,YS[0],.02,D-.02);
    if(top<H&&!op.noCap)B(op.cap??fr,0,L,top,H,0,D);
    for(let i=0;i<n;i++)YS.slice(1).forEach((y,ri)=>{if(!op.disp&&op.mix&&y===2.1&&(i+(op.seed??0))%3===1)return;if(FT.some(([i0,i1,r0,r1])=>i>=i0&&i<=i1&&ri>=r0&&ri+1<=r1))return;B(fr,i*w,(i+1)*w,y-t/2,y+t/2,0,D)});B(fr,0,L,YS[0]-t,YS[0],0,D);
    for(let i=0;i<=n;i++){const gp=FT.filter(([i0,i1])=>i0<i&&i<=i1).map(([,,r0,r1])=>[YS[r0]+t/2,YS[r1+1]-t/2]).sort((p,q)=>p[0]-q[0]);let y=base;
      for(const[a,b]of[...gp,[top,top]]){if(a>y)B(fr,Math.max(0,i*w-t/2),Math.min(L,i*w+t/2),y,a,0,D+.004);y=Math.max(y,b)}}
    // 12-18: op.cellLit = 칸마다 뒤판 백라이트(위가 밝은 빛 번짐) + 선반 밑 뒤쪽 LED 줄 + 줄마다 실제 빛(승인 이미지 오렌지 서가)
    if(op.cellLit){Object.assign(MATS,{cellG:{c:'#ffb070',cellg:1,glass:1},cellW:{c:'#fff0dc',cellg:2,glass:1},ledS:{c:'#ffd6a0',glow:2.6}});
      for(let r=0;r<YS.length-1;r++){const y1=YS[r+1]-t/2,y0=YS[r]+t/2;
        g.light([...P(.05,.06)].flatMap((v,k)=>k?[y1-.03,v]:[v]),[U[0]*(L-.1),0,U[1]*(L-.1)],[N[0]*.08,0,N[1]*.08],op.cellLit*L,[0,-1,0],{warm:1});
        for(let i=0;i<n;i++){const u0=i*w+t/2,u1=(i+1)*w-t/2;if(inF(i,r))continue;B('ledS',u0+.01,u1-.01,y1-.008,y1,.03,.045);
          const q=P(u0,.016);g.quad(op.cellBk??'cellG',[q[0],y0,q[1]],[U[0]*(u1-u0),0,U[1]*(u1-u0)],[0,y1-y0,0],{unlit:true,uvn:1})}}}
    if(op.rim){const R=op.rim,e=.018,dd=D+.008;B(R,-.006,e,0,top+.012,0,dd);B(R,L-e,L+.006,0,top+.012,0,dd);B(R,-.006,L+.006,top-.006,top+.012,0,dd);B(R,-.006,L+.006,YS[0]-t-.008,YS[0]-t+.01,D-.01,dd)}   // 12-18 표시5·6(정정2): 서가 바깥 네모 테두리(양 끝 옆면 + 앞 가는 띠 1.8cm)만 실버 · 격자는 아이보리
    if(op.glow)g.light([...P(.1,D+.05)].flatMap((v,k)=>k?[top-.05,v]:[v]),[U[0]*(L-.2),0,U[1]*(L-.2)],[N[0]*.04,0,N[1]*.04],op.glow*L,[0,-1,0],{warm:1});
    for(let i=0;i<n;i++)for(let r=0;r<YS.length-1;r++){const u0=i*w+t/2,u1=(i+1)*w-t/2,y0=YS[r]+t/2,y1=YS[r+1]-t/2,h=y1-y0,cu=(u0+u1)/2,k=(i*5+r*3+(op.seed??0))%7;
      if(op.skip&&op.skip(i,r))continue;
      const F=inF(i,r);if(F){if(i!==F[0]||r!==F[2])continue;const[i0,i1,r0,r1,m]=F,a=i0*w+t/2,b=(i1+1)*w-t/2,c0=YS[r0]+t/2,c1=YS[r1+1]-t/2,fw=b-a,fh=c1-c0,R=rng((op.seed??0)*977+i*31+r*7);
        B(m,a,b,c0,c1,.012,.026);B(m,a,a+.012,c0,c1,.012,D-.01);B(m,b-.012,b,c0,c1,.012,D-.01);B(m,a,b,c1-.012,c1,.012,D-.01);B(m,a,b,c0,c0+.012,.012,D-.01);
        if(op.featLit){Object.assign(MATS,{cellG:{c:'#ffb070',cellg:1,glass:1},cellW:{c:'#fff0dc',cellg:2,glass:1},ledS:{c:'#ffd6a0',glow:2.6}});   // 12-18: 오렌지 · 파랑 상자 칸 백라이트 + 윗면 LED + 실제 빛
          const q=P(a,.028);g.quad(m==='cob'?'cellW':'cellG',[q[0],c0+.012,q[1]],[U[0]*fw,0,U[1]*fw],[0,fh-.024,0],{unlit:true,uvn:1});B('ledS',a+.02,b-.02,c1-.02,c1-.012,.03,.045);
          const lq=P(a+.04,.08);g.light([lq[0],c1-.04,lq[1]],[U[0]*(fw-.08),0,U[1]*(fw-.08)],[N[0]*.1,0,N[1]*.1],op.featLit*fw,[0,-1,0],{warm:1})}
        const yb=c0+.012,sMax=Math.min(2.7,(fh-.09)/.262),fc=(u,s)=>{const q=P(u,D*.5);fig(q[0],yb,q[1],FM[Math.floor(R()*4)],s)};
        if(fw<.75){fc(a+fw/2,sMax*(.8+R()*.15));if(fh>.6&&R()<.5){const q=P(a+fw*.78,D*.45);K.stack(q[0],yb,q[1],3,ry)}}
        else{fc(a+fw*.3,sMax*(.8+R()*.15));const q=P(a+fw*.72,D*.48);if(R()<.55){g.box('acrT',[q[0],yb+.09,q[1]],[.3,.18,.24],{ry:ry+.06});g.box('acrT',[q[0],yb+.27,q[1]],[.26,.18,.22],{ry:ry-.1});fig(q[0],yb+.36,q[1],FM[Math.floor(R()*4)],.75)}
          else{K.stack(q[0],yb,q[1],4,ry);fig(q[0],yb+.1,q[1],FM[Math.floor(R()*4)],Math.min(1.3,(fh-.2)/.262))}}
        {const q=P(a+.05,D*.6);g.light([q[0],c1-.03,q[1]],[U[0]*(fw-.1),0,U[1]*(fw-.1)],[N[0]*.1,0,N[1]*.1],4,[0,-1,0],{warm:1})}continue}
      if(op.mix&&(i*2+r)%3===0)B(bk,u0,u1,y0,y1,.012,.016);
      if(op.layout){const T=op.layout[YS.length-2-r][i],R=rng((op.seed??0)*500+i*13+r*29),pc=P(cu,D*.5);   // v20b 칸 하나 = 책만 또는 오브제만
        if(T==='O'||T==='A'){const bh=Math.min(.36,h-.03);if(T==='A')g.box('filmAcr',[pc[0],y0+bh/2,pc[1]],[.28,bh,Math.min(.4,u1-u0-.06)],{});const s=(bh-.05)/(.262+.09)*(.9+R()*.1),c=FM[Math.floor(R()*4)];
          g.cyl(c==='crG'?'cob':'crG',[pc[0],y0,pc[1]],[pc[0],y0+.09*s,pc[1]],.075*s,.06*s,{seg:18});fig(pc[0],y0+.09*s,pc[1],c,s)}
        else if(T==='L'){const n=2+Math.floor(R()*3);K.stack(pc[0],y0,pc[1],n,ry+(R()-.5)*.3)}
        else{const lean=R()<.75,e=lean?.13:.02;const p=P(u0+.02,D-.02);g.books([p[0],y0+.003,p[1]],UB,N3,u1-u0-.02-e,h-.03,R,{fam:Math.floor(R()*3),depth:.22,hmin:Math.min(h-.08,.2+R()*.08),hvar:.08+R()*.06,gap:.02});
          if(lean){const bhh=Math.min(h-.06,.24+R()*.05),a=.32,q=P(u1-.075,D*.5);g.box(['redMat','cream','blue','burg','oak'][Math.floor(R()*5)],[q[0],y0+bhh/2*Math.cos(a)+.012,q[1]],[.2,bhh,.028],{rx:a})}}
        continue}
      if(op.disp){fillCell(P,UB,N3,ry,u0,u1,y0,y1,D,(op.seed??0)*1000+i*37+r*11,op.disp);continue}
      if(op.mix&&YS[r]===2.1&&(i+(op.seed??0))%3===1)continue;
      if(op.mix&&YS[r]===1.6&&(i+(op.seed??0))%3===1){const c=P(cu,D*.5),hh=YS[r+2]-YS[r]-.1;B('glowL',u0+.02,u1-.02,y0,YS[r+2]-.05,.016,.02);g.box('film3',[c[0],y0+.3,c[1]],[.55,.6,.28],{ry});fig(c[0],y0+.005,c[1],FM[i%4],2.1);continue}
      if(YS[r]<1.5){if(k===6&&h>.3){const m=4;for(let q=0;q<m;q++){const c=P(u0+(u1-u0)*(q+.5)/m,D-.09);g.cover([c[0],y0+.002,c[1]],.17,Math.min(.24,h-.05),ry,.16,(i*7+r*5+q)%32)}}
        else{const p=P(u0+.02,D-.02);g.books([p[0],y0+.003,p[1]],UB,N3,u1-u0-.04,h-.05,K.R,{fam:(i+r)%3,depth:Math.min(.28,D-.06)})}}
      else{const c=P(cu,D*.55);if(k%3===0){{const bh=Math.min(.38,h-.04);g.box('film3',[c[0],y0+bh/2,c[1]],[.34,bh,.28],{ry});fig(c[0],y0+.005,c[1],FM[(i+r)%4],Math.max(.6,(bh-.05)/.262))}}
        else if(k%3===1){fig(c[0],y0,c[1],FM[(i+r+1)%4],2.1);const s=P(cu+.25,D*.55);K.stack(s[0],y0,s[1],3,ry)}
        else{const p=P(u0+.02,D-.02);g.books([p[0],y0+.003,p[1]],UB,N3,(u1-u0)*.55,h-.05,K.R,{fam:r%3,depth:.24});const s=P(u1-.2,D*.5);fig(s[0],y0,s[1],FM[(i+2*r)%4],1.4)}}}
    const a=P(0,0),b=P(L,D);solid(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1]));return{P,B}};

  // ───────── ① 북쪽 책벽: 크림 프레임 · 코발트 뒤판 · 천장까지, 점검문 2곳 = 오렌지 책장 문
  // v20(1217 피드백 s2): 칸 0.55 로 촘촘히 + 중간중간 크기가 다른 칸(2칸 너비 · 2단 높이, 파랑 · 오렌지 상자 뒤판)에 오브제 · 나머지 칸은 공용 진열 규칙
  wallShelf([9.2,.86],[0,1],18.85-9.2,.35,CEIL,{rows:[.08,.46,.84,1.22,1.6,2.1,2.6],top:2.6,glow:9,mix:1,bay:.55,disp:{obj:.22},featLit:8,rim:'silv',feat:[[1,2,2,3,'cob'],[4,4,0,1,'oraG'],[6,7,4,5,'oraG'],[9,10,1,1,'cob'],[12,12,3,4,'oraG'],[14,15,2,3,'cob'],[16,17,4,4,'oraG'],[17,17,0,1,'cob']]});
  wallShelf([19.66,.86],[0,1],23.14-19.66,.35,CEIL,{rows:[.08,.46,.84,1.22,1.6,2.1,2.6],top:2.6,seed:3,glow:9,mix:1,bay:.55,disp:{obj:.22},featLit:8,rim:'silv',feat:[[1,2,3,4,'oraG'],[4,4,1,2,'cob']]});
  bx('crG',23.93,24.2,0,CEIL,1.21,2.1,{});
  for(const[a,b]of[[18.89,19.62],[23.18,23.93]]){bx('crG',a-.04,b+.04,0,CEIL,.86,.9,{});bx('oraG',a,b,.02,2.2,.9,1.2,{r:.02});bx('crG',a-.04,b+.04,2.2,CEIL,.9,1.21,{});
    for(const y of[.5,1.0,1.5,1.95])bx('oraLt',a+.06,b-.06,y,y+.012,1.2,1.205,{});g.cyl('silv',[b-.12,.95,1.22],[b-.12,1.25,1.22],.012,.012,{seg:8})}

  // ───────── ② 동쪽 격자 서가: 코발트 프레임 + 실버 격자
  // v20(s8): 칸 나눔(10×5) 그대로 · 파랑 바깥 판 안에서 몸체를 바닥 0.35 · 양옆 0.2 띄움 · 공용 진열 규칙
  wallShelf([24.2,2.1],[-1,0],8.2-2.1,.35,CEIL,{frame:'silv',back:'cob',bay:.6,rows:[.38,.82,1.26,1.7,2.14,2.58],top:2.58,cap:'cob',t:.025,seed:1,glow:7,inset:{side:.2,panel:'cob'},disp:{obj:.42},cellLit:6,cellBk:'cellW'}); // 12-18 표시4: 전 칸 간접조명
  bx('cob',23.83,23.85,0,CEIL,2.06,2.12,{});bx('cob',23.83,23.85,0,CEIL,8.18,8.24,{});

  // ───────── ③ 서측 격자 서가 = 주인공 벽: 코발트 + 실버 격자 + 오렌지 빛 뒤판 · 상단 사인 · 책장문 없음(12-17: 히든룸 출입은 북 프리지 문 하나)
  {const S=wallShelf([8.6,8.25],[1,0],3.2,.35,CEIL,{frame:'silv',back:'oraBk',bay:.56,rows:[.38,.8,1.22,1.64,2.05,2.45],top:2.45,cap:'cob',t:.025,seed:2,glow:10,inset:{side:.2,panel:'cob'},layout:['BOBBA','OBLAB','BABOB','LBOBB','ABBLO'],cellLit:6}); // v20(s8): 칸 5×5 그대로 · 바닥 0.35 · 양옆 0.2 띄움 · v20b(1217 피드백): 레퍼런스대로 칸마다 책만(B · 눕힌 L) 또는 오브제만(O · 아크릴 상자 A), 오브제 9칸 지그재그
    bx('cob',8.6,8.97,0,CEIL,8.25,8.3,{});bx('cob',8.6,8.97,0,CEIL,5.0,5.05,{});
    sign('sgA','SANGSANG CAVE',3.2,.27,[8.955,2.62,8.244],[0,0,-1],{bg:'none',fg:'#ffffff',glow:1.25});
    sign('sgB',"THE COLLECTOR'S HIDEOUT",3.2,.1,[8.955,2.5,8.244],[0,0,-1],{bg:'none',fg:'#ffd9b8',glow:1.1});
    }

  // ───────── 계단 도착 자리 · 볼록 거울
  g.ell('steel',[8.56,2.25,2.8],[.16,.16,.04],{seg:20,nv:10});

  // ───────── ④ 컬렉션 타워 v20(1217 피드백 s1 레퍼런스): 헤어라인 스테인리스 받침(웜 빛 링 · 공중전화 니치 2) · 유리 원통 · 실버 기둥 6 · 유리 선반 4(실버 링) · 가운데 스테인리스 기둥
  //   높이 = 천장(3.0) 8 cm 아래(2.92) · 타워 왼쪽(s1 캡처 = 서쪽에서 동쪽을 본 시점 → 왼쪽 = 북쪽)에 바닥~천장 오렌지 아크릴 판(바닥 · 천장 실버 채널)
  {Object.assign(MATS,{filmAcr:{c:'#ff8a3d',glass:1},twSt:{c:'#c2c5c9',r:.35,m:.9,tex:'brush'},acrT:{c:'#ff7a28',glass:1,acr:1}});
    const X=12.6,Z=4.3,RB=.7,YB=.85,TOP=CEIL-.08,YG=TOP-.12,RG=.62,NI=[.49,.49+PI],nw=.34,ny0=.16,ny1=.7,rb=.46,da=Math.asin(nw/2/RB);
    const arc=(m,r,a0,a1,y0,y1)=>{const n=Math.max(2,Math.ceil((a1-a0)/(PI*2)*72));g.patch(m,[...Array(n+1)].map((_,i)=>i/n),[0,1],(u,v)=>{const a=a0+(a1-a0)*u,c=Math.cos(a),s=Math.sin(a);return{p:[X+r*c,y0+(y1-y0)*v,Z+r*s],n:[c,0,s]}},r*(a1-a0),y1-y0,{dens:8})};
    arc('twSt',RB,0,PI*2,0,YB);   // v20c(1217 피드백 s14): 받침 공중전화 니치 2 삭제 → 원래대로 헤어라인 스테인리스 원통
    g.disc('twSt',[X,YB,Z],RB,[0,1,0],{seg:72});
    g.cyl('glowL',[X,YB-.035,Z],[X,YB-.005,Z],RB+.006,RB+.006,{seg:72,caps:false});                       // 받침 위 가장자리 웜 빛 링
    g.light([X-.5,YB+.01,Z-.5],[1,0,0],[0,0,1],12,[0,1,0],{warm:1});
    g.cyl('steelM',[X,YB,Z],[X,YG,Z],.085,.085,{seg:32});                                                  // 가운데 스테인리스 기둥
    for(let k=0;k<6;k++){const a=k/6*PI*2+.3;g.cyl('silv',[X+(RG+.006)*Math.cos(a),YB,Z+(RG+.006)*Math.sin(a)],[X+(RG+.006)*Math.cos(a),YG,Z+(RG+.006)*Math.sin(a)],.01,.01,{seg:8})}
    g.cyl('showGlass',[X,YB,Z],[X,YG,Z],RG,RG,{seg:72,caps:false});
    g.cyl('twSt',[X,YG,Z],[X,TOP,Z],.665,.665,{seg:72});g.cyl('glowL',[X,YG-.004,Z],[X,YG,Z],.6,.6,{seg:48,caps:false});g.disc('lampIn',[X,YG-.006,Z],.58,[0,-1,0],{seg:64,unlit:true});g.cyl('lampIn',[X,TOP,Z],[X,CEIL-.004,Z],.64,.64,{seg:72,caps:false});Object.assign(MATS,{twHalo:{c:'#fff1dc',halo2:1,glass:1}});g.quad('twHalo',[X-1.6,CEIL-.003,Z-1.6],[3.2,0,0],[0,0,3.2],{unlit:true,uvn:1});g.light([X-.4,YG-.03,Z-.4],[.8,0,0],[0,0,.8],14,[0,-1,0],{warm:1});   // 윗 갓(천장 8 cm 아래)
    const LV=[YB,1.26,1.64,2.02,2.40];
    for(const y of LV.slice(1)){g.cyl('showGlass',[X,y-.008,Z],[X,y+.008,Z],RG-.012,RG-.012,{seg:64});g.cyl('silv',[X,y-.012,Z],[X,y+.012,Z],RG-.008,RG-.008,{seg:64,caps:false})}   // 유리 선반 + 실버 링
    const R=rng(41);
    LV.forEach((y0,l)=>{const y=y0+(l?.009:0),top=(LV[l+1]??YG)-(l<4?.012:0),h=top-y;
      for(let j=0;j<7;j++){const a=j/7*PI*2+l*.45,px=X+.37*Math.cos(a),pz=Z+.37*Math.sin(a),t=Math.floor(R()*5),ry=-a+PI/2;
        if(t<2)fig(px,y,pz,FM[(j+l)%4],Math.min(1.3,(h-.04)/.262)*(.75+R()*.25));
        else if(t===2)K.stack(px,y,pz,3+Math.floor(R()*3),ry);
        else if(t===3){const s=K.stack(px,y,pz,2,ry);fig(px,s,pz,FM[(j+l+1)%4],Math.min(1,(top-s-.03)/.262))}
        else{const p=[px-Math.sin(a)*.1,0,pz+Math.cos(a)*.1];g.books([p[0],y+.002,p[2]],[Math.sin(a),0,-Math.cos(a)],[Math.cos(a),0,Math.sin(a)],.2,h-.05,R,{fam:l%3,depth:.15,hmin:.17,hvar:.08,gap:0})}}
      g.light([X-.3,top-.03,Z-.3],[.6,0,0],[0,0,.6],9,[0,-1,0],{warm:1})});
    solid(X-.72,X+.72,Z-.72,Z+.72);
    // 오렌지 아크릴 판(바닥~천장, 은은히 빛나는 반투명) + 바닥 · 천장 실버 채널(지지)
    // v20b(s13 탑뷰): 타워 동쪽 위 · 라운지 단 북서 모서리 바로 북쪽, 동서로 긴 판(면은 남북), 길이 0.9
    {const az=3.55,x0=13.12,x1=14.02;bx('silv',x0-.03,x1+.03,0,.07,az-.045,az+.045,{r:.006});bx('silv',x0-.03,x1+.03,CEIL-.06,CEIL,az-.045,az+.045,{});
      // v20c(s14 레퍼런스): 반투명 오렌지 아크릴 + 발광 — 면은 가장자리가 밝은 그라데이션(뷰어 acrGlow), 네 모서리 엣지 발광 띠, 채널 속 LED 줄, 바닥 · 천장으로 번지는 주황 빛(가산 데칼). 실제 조명 추가 없음
      Object.assign(MATS,{acrGlow:{c:'#ff7a1c',glow:1.25,glass:1},acrEdge:{c:'#ffc27a',glow:2.4},acrHalo:{c:'#ff8a3d',glow:1,glass:1}});
      bx('acrGlow',x0,x1,.07,CEIL-.06,az-.012,az+.012,{uvn:1});for(const x of[x0,x1])bx('acrEdge',x-.005,x+.005,.07,CEIL-.06,az-.0135,az+.0135,{});
      for(const y of[.07,CEIL-.06])bx('acrEdge',x0,x1,y-.004,y+.004,az-.0135,az+.0135,{});
      g.quad('acrHalo',[x0-.55,.016,az+.75],[x1-x0+1.1,0,0],[0,0,-1.5],{unlit:true,uvn:1});g.quad('acrHalo',[x0-.45,CEIL-.004,az-.6],[x1-x0+.9,0,0],[0,0,1.2],{unlit:true,uvn:1});
      for(const s of[-1,1])g.light([x0+.02,.15,az+s*.03],[x1-x0-.04,0,0],[0,2.6,0],7,[0,0,s],{warm:1});solid(x0-.04,x1+.04,az-.05,az+.05)}}

  // ───────── ⑤ 라운지: 코발트 원형 러그 + 크림 계단 단(낮은 단 ㄱ자 · 윗단 쿠션 · 볼스터 · 정면 앞표지 진열 턱)
  {const P=[];for(let k=0;k<64;k++){const t=k/64*PI*2;P.push([15.8+3.6*Math.cos(t),4.75+1.7*Math.sin(t)])}prism('cobC','cobC',P,0,.012)}
  {const x0=13.6,x1=18.2,z0=3.8,z1=5.8,xs=14.1,zs=5.3,h1=.26,h2=.56;
    bx('ink',x0+.05,x1-.05,.012,.06,z0+.05,z1-.05,{});bx('glowL',x0+.04,x1-.04,.055,.06,z0+.04,z1-.04,{});
    // r16 몸통 = 바닥판 · 속(뒤판 면만 오렌지 무광) · 칸막이 · 윗판 — 북 · 동 · 남 세 면이 실제로 들어간 책 칸(깊이 0.28)
    {Object.assign(MATS,{cubBk:{c:'#e27834',r:.7},lgSt:{c:'#b9bcbf',r:.4,m:.8,tex:'brush'}});const d=.28,t=.022,yb=.08,yN=h2-.2,R=K.R;
      const row=(a,b,n,f)=>{const w=(b-a)/n;for(let i=0;i<=n;i++){const c=a+i*w;f(i===0?a:i===n?b-t:c-t/2,i===0?a+t:i===n?b:c+t/2)}for(let i=0;i<n;i++)f(null,null,a+i*w+(i?t/2:t),a+(i+1)*w-(i<n-1?t/2:t),i);return w};
      bx('lgSt',x0,x1,.06,yb,z0,z1,{});                                                   // 바닥판
      bx('lgSt',x0,xs,yb,h1-.02,z0,z1-d,{mats:{'z+':'cubBk'}});                            // 서쪽 낮은 단 속(남 칸 뒤판)
      bx('lgSt',xs,x1,yb,h1-.02,zs,z1-d,{mats:{'z+':'cubBk'}});                            // 남쪽 낮은 단 속(남 칸 뒤판)
      bx('lgSt',xs,x1-d,yb,h2-.02,z0+d,zs,{mats:{'z-':'cubBk','x+':'cubBk'}});             // 윗단 속(북 · 동 칸 뒤판)
      bx('lgSt',xs,x1-d-.02,yN,h2-.02,z0,z0+d,{});                                        // 북 칸 위(진열 턱 뒤)
      bx('lgSt',x1-d-.02,x1-d,yb,h2-.02,z0,z0+d,{mats:{'x+':'cubBk'}});                    // 동 첫 칸 뒤판 = 북 줄 끝 칸막이
      bx('lgSt',x0,x1,h1-.02,h1,zs,z1,{});bx('lgSt',x0,xs,h1-.02,h1,z0,zs,{});bx('lgSt',xs,x1,h2-.02,h2,z0,zs,{}); // 윗판
      // 북쪽 정면: 칸 8(폭 ≈0.47, 높이 0.28) — 진열 턱 아래
      row(xs,x1-d-.02,8,(p,q,u0,u1,i)=>{if(p!==null)return bx('lgSt',p,q,yb,yN,z0,z0+d,{});g.books([u0+.01,yb+.003,z0+.02],[1,0,0],[0,0,-1],u1-u0-.02,yN-yb-.01,R,{fam:i%3,depth:.22})});
      // 동쪽 끝: 칸 3(폭 0.5, 높이 0.46)
      row(z0,zs,3,(p,q,u0,u1,i)=>{if(p!==null)return bx('lgSt',x1-d,x1,yb,h2-.02,p,q,{});g.books([x1-.02,yb+.003,u0+.01],[0,0,1],[1,0,0],u1-u0-.02,h2-.02-yb-.02,R,{fam:(i+1)%3,depth:.22,hmin:.22,hvar:.12})});
      // 남쪽 낮은 단 앞면: 칸 10(폭 0.46, 높이 0.16) — 낮은 판형 책
      row(x0,x1,10,(p,q,u0,u1,i)=>{if(p!==null)return bx('lgSt',p,q,yb,h1-.02,z1-d,z1,{});g.books([u0+.01,yb+.003,z1-.02],[1,0,0],[0,0,1],u1-u0-.02,h1-.02-yb,R,{fam:(i+2)%3,depth:.22,hmin:.1,hvar:.04,gap:.2})})}
    bx('cobC',x0+.03,x1-.03,h1,h1+.07,zs+.02,z1-.03,{r:.03});bx('cobC',x0+.03,xs-.03,h1,h1+.07,z0+.03,zs,{r:.03});
    bx('cobC',xs+.03,x1-.03,h2,h2+.09,z0+.03,zs-.03,{r:.04});
    g.cyl('oraF',[x1-.2,h2+.2,z0+.15],[x1-.2,h2+.2,zs-.15],.13,.13,{seg:24});g.cyl('cobC',[xs+.4,h2+.18,z0+.22],[x1-.45,h2+.18,z0+.22],.11,.11,{seg:24});
    // 북쪽 정면 위: 앞표지 진열 턱(아래는 책 칸)
    bx('lgSt',xs,x1,h2-.2,h2-.17,z0-.16,z0,{});bx('lgSt',xs,x1,h2-.17,h2-.07,z0-.17,z0-.15,{});
    for(let k=0;k<12;k++){const x=xs+.18+k*.335;g.cover([x,h2-.17,z0-.08],.16,.23,PI,.28,(k*5)%32)}
    mush(17.45,h2+.09,4.3,1.25,'silv','lampIn');g.box('film3',[15.0,h2+.09+.18,4.15],[.36,.36,.36],{});fig(15.0,h2+.095,4.15,'oraG',1.15);K.stack(16.1,h2+.09,4.9,3,.3);K.openBook(14.6,h2+.1,4.85,.4,.45);
    for(const[x,z,m]of[[14.9,4.75,'crF2'],[16.6,4.65,'oraF']])g.ell(m,[x,h2+.15,z],[.24,.07,.24],{seg:22,nv:8});
    solid(x0,x1,z0-.17,z1)}
  for(const[x,z,m]of[[18.85,4.15,'oraF'],[18.8,5.4,'crF2'],[13.15,6.05,'crF2'],[17.0,6.3,'oraF']]){g.ell(m,[x,.15,z],[.3,.15,.28],{seg:26,nv:10});solid(x-.25,x+.25,z-.25,z+.25)}

  // ───────── ⑥ 낮은 서가 2: 크림 양면 · 위 경사 앞표지 진열 · 아래 책 칸
  for(const z0 of[2.5,5.0]){const x0=21.2,x1=21.9,z1=z0+1.5,h=.62;bx('crE',x0,x1,0,h,z0,z1,{r:.04});bx('ink',x0+.03,x1-.03,0,.05,z0+.03,z1-.03,{});
    for(const[xf,sg]of[[x0,-1],[x1,1]]){bx('crG',sg<0?xf-.002:xf-.3,sg<0?xf+.3:xf+.002,.12,.4,z0+.06,z1-.06,{});
      g.books([xf+sg*.005,.13,sg<0?z0+.08:z1-.08],[0,0,sg<0?1:-1],[sg,0,0],1.34,.25,K.R,{fam:z0>3?1:2,depth:.2});
      for(let k=0;k<4;k++)g.cover([xf+sg*-.12,h,z0+.22+k*.35],.17,.24,sg<0?-PI/2:PI/2,.35,(k*3+(z0|0))%32)}
    solid(x0,x1,z0,z1)}

  // ───────── ⑦ 창가석 4: 실버 핀 · 오렌지 안감 · 실버 캐노피 · 코발트 방석 · 크림 등쿠션 · 벽 조명
  // v20(s6): 출입문 동쪽 부스(W4)가 벽 창 개구(20.52~22.92, 탐사값)보다 동쪽으로 밀려 있던 것 → 부스를 창 중심(21.72)으로 옮김(20.7~22.89 → 20.57~22.87). 나머지 3개는 개구와 중심 일치(오차 1 cm 이하)
  for(const[a,b,sill]of[[9.21,11.13,1.12],[12.11,12.93,.62],[14.21,15.93,.62],[20.57,22.87,.62]]){const z0=8.05,z1=8.66,L0=a-.14,R0=b+.14;
    bx('silv',L0,L0+.1,0,2.55,z0,z1,{r:.02});bx('silv',R0-.1,R0,0,2.55,z0,z1,{r:.02});bx('oraG',L0+.1,L0+.11,.05,2.45,z0+.02,z1,{});bx('oraG',R0-.11,R0-.1,.05,2.45,z0+.02,z1,{});
    bx('silv',L0,R0,2.45,2.55,z0,z1,{});bx('oraG',L0+.1,R0-.1,2.44,2.45,z0+.02,z1,{});
    bx('silv',a,b,0,.38,8.2,8.62,{});bx('cobC',a+.02,b-.02,.38,.46,8.2,8.6,{r:.03});bx('crF2',a+.02,b-.02,.46,sill>1?1.05:.58,8.5,8.62,{r:.04});
    g.cyl('silv',[L0+.108,1.7,8.3],[L0+.126,1.7,8.3],.09,.09,{seg:28});g.ell('lampIn',[L0+.126,1.7,8.3],[.038,.074,.074],{seg:28,nv:10});g.cyl('silv',[R0-.108,1.7,8.3],[R0-.126,1.7,8.3],.09,.09,{seg:28});g.ell('lampIn',[R0-.126,1.7,8.3],[.038,.074,.074],{seg:28,nv:10}); // 12-18 표시8: 창가석 조명 볼록(돔)
    g.light([L0+.2,2.3,z0+.1],[R0-L0-.4,0,0],[0,0,.5],14,[0,-1,0],{warm:1});solid(L0,R0,z0,z1);
    // v20(s5): 부스 앞 오렌지 아크릴 사이드 테이블(ㄷ자, 0.5×0.35×0.45) — 홀 창가 부스 4개만
    {const c=(a+b)/2,t0=7.71,t1=8.06,th=.45,e=.02;bx('acrT',c-.25,c+.25,th-e,th,t0,t1,{r:.005});for(const s of[-1,1])bx('acrT',s<0?c-.25:c+.25-e,s<0?c-.25+e:c+.25,0,th-e,t0,t1,{r:.004});
      bx('oraLt',c-.25,c+.25,th-.003,th+.001,t0+.004,t0+.008,{});K.stack(c+.08,th,(t0+t1)/2,2,.25);solid(c-.27,c+.27,t0-.02,z0)}}
  for(const[a,b]of[[11.27,11.97],[13.07,14.07]])wallShelf([b,8.7],[0,-1],b-a,.35,CEIL,{rows:[.08,.46,.84,1.22,1.6,2.1,2.6],top:2.6,bay:.7,seed:a>12?15:5,disp:{obj:.45}}); // v20(s9) 책 · 오브제 섞어 진열
  for(const[a,b]of[[8.74,9.07],[16.07,16.29]])bx('crG',a,b,0,CEIL,8.35,8.7,{});
  // v20(s3): 반납함 · 셀프 대출기 삭제 → 책 소독기 1대(0.6 × 0.45 × 1.5) — 흰 몸체 · 위 유리문 안 책 · 작은 화면 · 버튼, 브랜드 · 로고 없음
  {Object.assign(MATS,{stW:{c:'#f3f4f2',r:.3}});const x0=16.88,x1=17.48,z0=8.17,z1=8.62,yc=.8,yt=1.38;
    bx('ink',x0+.03,x1-.03,0,.06,z0+.03,z1-.03,{});bx('stW',x0,x1,.06,yc,z0,z1,{r:.015});bx('silv',x0,x1,yt,1.5,z0,z1,{r:.015});bx('ink',x0+.3,x1-.06,yt+.04,yt+.08,z0-.003,z0,{});for(const[k,m]of[[.06,'oraLt'],[.13,'lampIn']])g.disc(m,[x0+k,yt+.06,z0-.004],.012,[0,0,-1],{seg:12});
    bx('stW',x0,x0+.035,yc,yt,z0,z1,{});bx('stW',x1-.035,x1,yc,yt,z0,z1,{});bx('glowL',x0+.035,x1-.035,yc,yt,z1-.03,z1-.02,{});
    bx('silv',x0+.035,x1-.035,yc+.27,yc+.285,z0+.04,z1-.03,{});for(const y of[yc,yc+.285])g.books([x0+.06,y+.003,z0+.09],[1,0,0],[0,0,-1],x1-x0-.12,.25,K.R,{fam:1,depth:.18,gap:.35,hmin:.17,hvar:.05});
    bx('showGlass',x0+.035,x1-.035,yc,yt,z0+.004,z0+.01,{});bx('silv',x0+.03,x1-.03,yc-.012,yc,z0-.004,z0+.02,{});bx('silv',x0+.03,x1-.03,yt,yt+.012,z0-.004,z0+.02,{});
    bx('silv',x0+.035,x0+.05,yc,yt,z0-.004,z0+.02,{});bx('silv',x1-.05,x1-.035,yc,yt,z0-.004,z0+.02,{});bx('silv',x1-.09,x1-.075,yc+.15,yc+.4,z0-.025,z0-.004,{});
    bx('ink',x0+.07,x0+.27,1.405,1.475,z0-.004,z0,{});bx('hScr',x0+.08,x0+.26,1.413,1.467,z0-.006,z0-.004,{});
    for(const[k,m]of[[0,'pixB'],[1,'pixO'],[2,'pixW']])g.disc(m,[x0+.36+k*.055,1.44,z0-.003],.016,[0,0,-1],{seg:16});
    for(let k=0;k<5;k++)bx('ink',x0+.12,x1-.12,.14+k*.04,.155+k*.04,z0-.002,z0,{});bx('ink',(x0+x1)/2-.002,(x0+x1)/2+.002,.22,yc-.04,z0-.002,z0,{});
    g.light([x0+.05,yt-.03,z0+.08],[x1-x0-.1,0,0],[0,0,.3],4,[0,-1,0],{});solid(x0-.03,x1+.03,z0-.04,8.7)}

  // ───────── ⑪ 계단 발치 → 냉장고 문: 오렌지 바닥 띠 · 계단 끝 비움 · 신발 벤치
  {const L=[[8.3,1.65],[7.3,2.55],[6.8,3.5],[6.5,4.45]];for(let i=0;i<L.length-1;i++){const[a,b]=[L[i],L[i+1]],dx=b[0]-a[0],dz=b[1]-a[1];g.box('oraG',[(a[0]+b[0])/2,.009,(a[1]+b[1])/2],[Math.hypot(dx,dz)+.12,.006,.22],{ry:Math.atan2(-dz,dx)})}}
  fl('chips',4.7,8.56,.6,4.96,.007);
  bx('silv',4.8,5.9,0,.4,4.5,4.88,{r:.02});bx('cobF',4.82,5.88,.4,.47,4.52,4.86,{r:.03});for(let k=0;k<4;k++)bx('ink',4.86+k*.26,5.08+k*.26,.06,.34,4.49,4.5,{});solid(4.8,5.9,4.5,4.88);

  // ───────── ⑧ 쇼케이스 냉장고 문(히든룸 입구): 크림 에나멜 · 오렌지 헤더 · 실버 손잡이 · 옆 2칸 조명 책 냉장고
  bx('crG',.72,6.0,0,2.6,4.96,5.1,{dens:8});bx('crG',8.4,8.56,0,2.6,4.96,5.1,{});bx('crG',6.0,8.4,2.15,2.6,4.96,5.1,{});bx('crG',4.5,8.56,2.6,4.02,4.96,5.1,{});
  bx('oraG',5.95,8.45,2.15,2.5,4.70,4.98,{});sign('frg','THE BOOK FRIDGE',2.5,.35,[8.45,2.15,4.697],[-1,0,0],{bg:'#e8702c',fg:'#ffffff',glow:1.2});
  {bx('crE',6.0,6.95,0,2.15,4.72,4.96,{r:.06});bx('crE',6.03,6.92,.22,2.1,4.68,4.72,{r:.06});for(let k=0;k<6;k++)bx('ink',6.12+k*.12,6.18+k*.12,.04,.18,4.7,4.72,{});g.cyl('silv',[6.25,1.6,4.66],[6.55,1.6,4.66],.018,.018,{seg:10});bx('silv',6.2,6.6,1.9,1.96,4.675,4.68,{});g.cyl('silv',[6.82,.9,4.66],[6.82,1.5,4.66],.016,.016,{seg:10});
    for(const y of[.9,1.5])g.cyl('silv',[6.82,y,4.66],[6.82,y,4.71],.012,.012,{seg:8});}
  for(const[a,b]of[[6.97,7.67],[7.7,8.4]]){bx('crE',a,a+.05,0,2.15,4.62,4.98,{});bx('crE',b-.05,b,0,2.15,4.62,4.98,{});bx('crE',a,b,0,.25,4.62,4.98,{});bx('crE',a,b,2.05,2.15,4.62,4.98,{});bx('glowL',a+.06,b-.06,.25,2.05,4.95,4.96,{});
    for(const y of[.28,.72,1.16,1.6])bx('silv',a+.06,b-.06,y,y+.015,4.66,4.95,{}),g.books([a+.08,y+.016,4.68],[1,0,0],[0,0,-1],b-a-.16,.4,K.R,{fam:(y*10|0)%3,depth:.22});
    bx('showGlass',a+.05,b-.05,.25,2.05,4.64,4.65,{});bx('silv',a+.03,a+.05,.25,2.05,4.64,4.66,{});bx('silv',b-.05,b-.03,.25,2.05,4.64,4.66,{});bx('ink',a+.04,b-.04,.02,.22,4.615,4.62,{});
    g.cyl('silv',[b-.1,.9,4.61],[b-.1,1.4,4.61],.012,.012,{seg:8});g.light([a+.08,2.0,4.7],[b-a-.16,0,0],[0,0,.2],10,[0,-1,0],{warm:1})}
  solid(5.95,8.45,4.6,5.1);solid(.6,5.95,4.96,5.12);

  // ───────── ⑨ 히든룸: 코발트 카펫 · 크림 벽 · 2.6 m 평천장(원형 매입등) · 스텝 좌석 · 방석 무리 · 아케이드 · 공중전화 · 나무 아치 니치
  // r16 히든룸 전용 재질: 깊은 네이비 한 계열(벽 · 가구 #202C50 / 바닥 · 카펫 한 톤 밝게) · 무광 헤어라인 스테인리스(거칠기 0.5 · 금속감 유지). 홀 라운지의 cob · cobC 는 그대로
  Object.assign(MATS,{hNav:{c:'#202c50',r:.6},hNavF:{c:'#222e55',r:.9,tex:'fab'},hFl:{c:'#28355e',r:.93,tex:'fab'},hCar:{c:'#2e3d6b',r:.95,tex:'fab'},hSt:{c:'#b9bdc1',r:.45,m:.85,tex:'brush'},hPst:{c:'#e8772f',r:.8},
    tnBg:{c:'#1a2238',glow:.9},tnO:{c:'#ffb27a',glow:1.3},tnN:{c:'#3a4a7c',glow:1.1},tnK:{c:'#262d40',glow:1.0}});
  fl('hFl',.72,8.5,5.1,8.62,.01); // r18(1217 피드백): 벽 · 천장 · 바닥 전부 네이비 → 계단 밑면 아래 얇은 네이비 천장판(hNav)
  // 실제 구조(SKP · A-446): 서쪽 x0.56~4.73 위 = 계단참 L2(+2.88) 밑면 2.67 / 동쪽 x4.73~8.4 위 = 계단참 L3(+4.23) 밑면 4.02
  ce('hNav',.2,4.73,5.1,8.62,2.655);ce('hNav',.2,2.54,8.62,8.88,2.655);ce('hNav',4.73,8.42,5.1,8.62,3.995);bx('hNav',4.72,4.74,2.655,3.995,5.1,8.62,{});
  bx('hNav',2.535,2.54,0,2.655,8.62,8.88,{}); // r18 굴 남서 모서리(창가 구성 서쪽 끝) 벽 되돌림 면도 네이비
  for(const[x,z]of[[2.1,6.0],[2.1,7.5],[3.6,6.0],[3.6,7.5]]){g.disc('hSt',[x,2.651,z],.1,[0,-1,0],{seg:28});g.disc('lampIn',[x,2.649,z],.072,[0,-1,0],{seg:28,unlit:true});g.light([x-.08,2.645,z-.08],[.16,0,0],[0,0,.16],75,[0,-1,0],{warm:1})}   // 12-18: 낮은 천장 매입등 — 승인 이미지처럼 또렷하게(Ø200 스테인리스 테 + 발광면, 밝기 45→75)   // 서쪽 낮은 쪽: 계단참 밑면 직부등
  g.light([4.8,3.95,5.2],[3.5,0,0],[0,0,3.3],14,[0,-1,0],{warm:1}); // 동쪽 높은 쪽: 간접광이 L3 밑면에서 튕겨 내려오는 바탕광(보이는 기구 없음)
  // r18: 북벽 덧판을 천장(4.0)까지 · 냉장고 문 위 인방 히든룸 쪽 면도 네이비(홀 쪽 크림 면은 그대로)
  bx('hNav',.72,4.73,0,2.67,5.1,5.115,{});bx('hNav',4.73,6.0,0,4.0,5.1,5.115,{});bx('hNav',6.95,8.42,0,4.0,5.1,5.115,{});bx('hNav',6.0,6.95,2.15,4.0,5.1,5.115,{});
  bx('crE',8.42,8.5,0,4.0,5.1,8.3,{});bx('hNav',8.4,8.42,0,4.0,5.1,8.3,{});
  // r18: 남벽(복도 쪽) — 히든룸 쪽 면(z-)만 네이비, 복도 쪽 면 · 창 측면은 크림 그대로
  {const IN={dens:8,mats:{'z-':'hNav'}};for(const[a,b,h]of[[2.54,4.73,2.67],[4.73,6.41,4.0],[7.91,8.5,4.0]])bx('crE',a,b,0,h,8.62,8.7,a===2.54?{dens:8,mats:{'z-':'hNav','x-':'hNav'}}:IN);bx('crE',6.41,7.91,0,.25,8.62,8.7,IN);bx('crE',6.41,7.91,2.25,4.0,8.62,8.7,IN)}
  // ── 1217 히든룸 C안 수정: 서쪽(천장 2.67) 단 없는 네이비 카펫 굴 · 동쪽(천장 4.0) 아케이드 · 공중전화. 나무색 · 레드 없음(PPT 1216 가이드 팔레트: 네이비 · 오렌지 · 스테인리스 · 아이보리)
  Object.assign(MATS,{navC:{c:'#1c2766',r:.95,tex:'fab'},navF:{c:'#1f2c70',r:.9,tex:'fab'},acrO:{c:'#ff7a28',glass:1,acr:1},bou:{c:'#f1ebdf',r:.95,tex:'fab'},silvM:{c:'#b3b7bb',r:.5,m:.65}});
  fl('hFl',.2,.72,5.1,8.62,.01);fl('hFl',.2,2.54,8.62,8.88,.01);bx('hNav',.2,.72,0,2.67,5.1,5.115,{});
  fl('hCar',.22,4.35,5.42,8.6,.016);bx('hSt',4.34,4.37,0,.022,5.42,7.6,{});   // 신발 벗는 굴 = 카펫 경계(바닥 그대로) + 스테인리스 띠
  // E 북쪽 벽 스테인리스 2단 스텝(h0.84 / 0.42) · 네이비 쿠션 · r18 아랫단 앞 = 실제로 파인 책 칸 6(깊이 0.28, 뒤판 cubBk 한 색) — 오렌지 아크릴 판 삭제
  bx('hSt',.95,4.3,0,.78,5.115,5.6,{r:.01});bx('hNavF',.97,4.28,.78,.84,5.135,5.58,{r:.03});
  {const x0=.95,x1=4.3,z1=6.1,d=.28,t=.022,yb=.06,yt=.33,n=6,w=(x1-x0)/n;
    bx('hSt',x0,x1,0,yb,z1-d,z1,{});                                   // 바닥판(걸레받이 겸)
    bx('hSt',x0,x1,0,.36,5.6,z1-d,{mats:{'z+':'hNav'}});               // 몸통 · 칸 뒤판 면만 한 색
    bx('hSt',x0,x1,yt,.36,z1-d,z1,{});                                  // 윗판(쿠션 받침)
    for(let i=0;i<=n;i++){const c=x0+i*w,p=i===0?x0:i===n?x1-t:c-t/2,q=i===0?x0+t:i===n?x1:c+t/2;bx('hSt',p,q,yb,yt,z1-d,z1,{})} // 칸막이
    for(let i=0;i<n;i++){const u0=x0+i*w+(i?t/2:t),u1=x0+(i+1)*w-(i<n-1?t/2:t);g.books([u0+.01,yb+.003,z1-.02],[1,0,0],[0,0,1],u1-u0-.02,yt-yb-.01,K.R,{fam:(i+1)%3,depth:.22,hmin:.15,hvar:.07})}
    bx('hNavF',.97,4.28,.36,.42,5.62,6.08,{r:.03})}
  solid(.95,4.3,5.1,6.1);
  for(const[z,y]of[[5.6,.74],[6.1,.338]]){bx('glowL',1.0,4.25,y,y+.017,z,z+.006,{});g.light([1.0,y-.02,z+.02],[3.25,0,0],[0,-.05,0],4,[0,-.3,1],{warm:1})}
  // C 방석(아이보리 부클 · 오렌지 · 네이비) + 오렌지 아크릴 박스 테이블
  for(const[x,z,r,m]of[[.9,6.75,.26,'bou'],[1.0,7.55,.24,'oraF'],[2.0,6.95,.26,'bou'],[2.75,7.75,.24,'hNavF'],[3.55,6.95,.24,'oraF'],[3.4,7.8,.22,'bou']])g.ell(m,[x,.12,z],[r,.1,r*.92],{seg:22,nv:9});
  for(const[x,z]of[[1.45,7.2],[2.6,6.6]]){bx('acrO',x,x+.45,.016,.38,z,z+.45,{r:.02});K.stack(x+.22,.38,z+.22,2,.3)}
  // H 기둥(150 각 철골) 무광 헤어라인 스테인리스 감싸기 (12-17: 오렌지 프레임 삭제)
  {const X=4.61;bx('hSt',X-.15,X+.15,0,2.66,6.33,6.63,{r:.01});solid(X-.15,X+.15,6.33,6.63)}
  // 스텝 동쪽 끝 일체형 신발장(h0.84, 스텝과 한 덩어리) — 카펫 경계에서 바로 벗어 넣음. 동쪽 · 남쪽 면 칸
  bx('hSt',4.3,4.72,0,.78,5.115,6.1,{r:.01});bx('hNavF',4.31,4.71,.78,.84,5.135,6.08,{r:.03});
  for(const y of[.06,.42])for(let k=0;k<3;k++){const z0=5.18+k*.31;bx('ink',4.718,4.722,y,y+.3,z0,z0+.27,{});bx('hNavF',4.6,4.718,y+.005,y+.012,z0+.01,z0+.26,{})}
  for(const y of[.06])bx('ink',4.34,4.68,y,y+.3,6.098,6.102,{});solid(4.3,4.72,5.1,6.1);
  // A 아케이드 2대 — 동쪽 벽, 화면이 서쪽 굴을 봄. 3학년 이하(앉은 눈 0.95): 의자 0.33 · 조작대 0.60 · 화면 중심 0.96 · 전체 1.43
  {const cab=(cx,cz,nx,nz,scr,name,id)=>{const ux=nz,uz=-nx,ry=Math.atan2(nx,nz),P=(u,n)=>[cx+ux*u+nx*n,cz+uz*u+nz*n];
      const ob=(m,u,y,n,su,sy,sn,o={})=>{const q=P(u,n);g.box(m,[q[0],y,q[1]],[su,sy,sn],{ry,...o})};
      ob('hSt',0,.04,-.03,.5,.08,.32,{r:.02});                       // 받침(무광 헤어라인)
      ob('hNav',0,.33,-.03,.56,.5,.34,{r:.035});                        // 아랫몸 네이비
      ob('pixO',0,.36,.142,.18,.1,.012,{r:.004});ob('ink',0,.37,.149,.11,.012,.004);  // 책 넣는 구멍(아크릴 창)
      ob('crG',0,.6,.16,.6,.06,.36,{r:.025,rx:.18});                    // 조작대(아이보리, 앞으로 기울기)
      {const q=P(-.13,.2);g.disc('ink',[q[0],.618,q[1]],.035,[0,1,0],{seg:18});g.cyl('hSt',[q[0],.615,q[1]],[q[0],.69,q[1]],.009,.009,{seg:8});g.ell('oraG',[q[0],.71,q[1]],[.03,.03,.03],{seg:16,nv:8})}
      for(const[k,m]of[[.03,'pixO'],[.11,'pixW'],[.19,'oraG']]){const q=P(k,.17);g.cyl(m,[q[0],.6,q[1]],[q[0],.645,q[1]],.026,.026,{seg:14})}
      ob('hNav',0,.91,-.09,.56,.66,.22,{r:.02});                        // 화면 탑
      for(const s of[-1,1])ob('oraG',s*.29,.92,-.05,.03,.7,.32,{r:.012}); // 오렌지 옆 귀
      const rx=-.26;ob('ink',0,.95,.03,.48,.42,.04,{r:.015,rx});           // 화면 베젤(뒤로 기운 화면)
      // r16 화면 = 세로 스크롤 웹툰(만화 칸 3이 세로로 이어진 지면 + 스크롤 막대). 게임 화면 아님 · 실제 IP 없음
      const cr=Math.cos(rx),sr=Math.sin(rx),sp=(m,du,dv,df,su,sv,sd=.002)=>ob(m,du,.956+dv*cr-df*sr,.052+dv*sr+df*cr,su,sv,sd,{rx});
      sp('tnBg',0,0,0,.41,.33,.008);sp('pixW',0,0,.0055,.19,.33,.003);sp('tnO',.185,.07-(id-1)*.05,.0055,.008,.09,.003);
      for(const[v0,v1,m]of[[.088,.152,'tnO'],[-.03,.07,'tnN'],[-.152,-.048,'pixW']]){sp('tnK',0,(v0+v1)/2,.0075,.172,v1-v0+.008);sp(m,0,(v0+v1)/2,.0088,.164,v1-v0)}
      if(id===1){sp('tnK',-.045,.112,.0102,.028,.032);sp('pixW',.03,.13,.0102,.07,.024);sp('tnO',.05,.045,.0102,.03,.03);sp('pixW',-.04,-.005,.0102,.024,.05);sp('tnK',-.05,-.1,.0102,.026,.058);sp('tnK',.03,-.097,.0102,.022,.05);sp('tnO',0,-.142,.0102,.15,.008)}
      else{sp('pixW',-.03,.12,.0102,.08,.026);sp('tnK',.045,.112,.0102,.026,.034);sp('tnO',-.045,.035,.0102,.022,.022);sp('pixW',.035,.0,.0102,.03,.055);sp('tnO',-.03,-.075,.0102,.07,.024);sp('tnK',.045,-.105,.0102,.028,.06);sp('tnK',0,-.142,.0102,.15,.006)}
      ob('oraG',0,1.215,.0,.6,.06,.4,{r:.025,rx:.1});                    // 화면 차양
      ob('oraG',0,1.34,-.07,.6,.18,.26,{r:.045});                         // 둥근 마키
      const s=P(-.22,.06+.003);sign('acm'+id,name,.44,.08,[s[0],1.30,s[1]],[ux,0,uz],{bg:'#fff4e2',fg:'#1f2c70',glow:1.15}); // r16 네이비 판 · 흰 글씨(사인 서체 통일)
      ob('hSt',0,1.435,-.07,.5,.01,.2,{});
      const q=P(0,.62);g.cyl('hSt',[q[0],0,q[1]],[q[0],.02,q[1]],.16,.16,{seg:24});g.cyl('hSt',[q[0],.02,q[1]],[q[0],.25,q[1]],.024,.024,{seg:10});
      g.cyl('oraG',[q[0],.25,q[1]],[q[0],.27,q[1]],.165,.165,{seg:24});g.cyl('bou',[q[0],.27,q[1]],[q[0],.33,q[1]],.16,.155,{seg:24});
      const l=P(-.2,.2);g.light([l[0],.75,l[1]],[ux*.4,0,uz*.4],[0,.35,0],3,[nx,0,nz],{})};
    cab(8.17,5.95,-1,0,null,'BOOK RUN',1);cab(8.17,6.7,-1,0,null,'CAVE HOP',2);solid(7.85,8.42,5.65,7.0)}
  // B 공중전화 오디오북 부스 2 — 오렌지 유광 부스 · 네이비 전화기. 걸이 0.97 · 작은 화면 1.08 · 걸터앉는 의자 0.38 · 후드 1.78
  // r18: 창가석 · 서가와 한 줄 벽 구성으로 묶으며 서쪽으로 0.5 m 옮김(형태 · 라벨 그대로)
  for(const[i,x]of[[1,4.95],[2,5.57]]){
    for(const s of[-1,1])bx('oraG',x+(s<0?-.3:.265),x+(s<0?-.265:.3),0,1.6,8.18,8.62,{r:.016});
    bx('hNav',x-.265,x+.265,0,1.6,8.58,8.62,{}); // r18 부스 안 뒤 벽도 네이비
    bx('oraG',x-.315,x+.315,1.58,1.78,8.12,8.62,{r:.04});
    sign('ppc'+i,'STORY CALL '+i,.5,.1,[x+.25,1.63,8.117],[-1,0,0],{bg:'#fff4e2',fg:'#1f2c70',glow:1.15}); // r16 흰 스티커 → 네이비 판 · 흰 글씨
    bx('glowL',x-.25,x+.25,1.574,1.58,8.2,8.24,{});
    bx('hSt',x-.24,x+.24,.7,.72,8.4,8.58,{r:.006});
    bx('hNav',x-.12,x+.12,.82,1.16,8.48,8.58,{r:.035});
    led('ppl'+i,'♪ 0'+i,.15,.05,[x+.075,1.06,8.474],[-1,0,0]);
    for(let a=0;a<3;a++)for(let b=0;b<3;b++)g.disc('hSt',[x-.04+a*.04,.9+b*.04,8.477],.012,[0,0,-1],{seg:12});
    bx('hSt',x+.06,x+.1,1.125,1.14,8.474,8.48,{});
    bx('hSt',x-.155,x-.12,.93,.99,8.5,8.55,{r:.008});
    g.cyl('hSt',[x-.17,.86,8.51],[x-.17,1.04,8.51],.017,.017,{seg:10});
    for(const y of[.85,1.05])g.ell('hSt',[x-.17,y,8.505],[.03,.028,.036],{seg:14,nv:7});
    pipe('ink',[...Array(25)].map((_,k)=>{const t=k/24,a=t*PI*14;return[x-.17+t*.07+Math.cos(a)*.01,.82-Math.sin(t*PI)*.12+Math.sin(a)*.01,8.52]}),.004,0,{seg:5});
    g.light([x-.2,1.565,8.22],[.4,0,0],[0,0,.32],4,[0,-1,0],{warm:1});
    g.cyl('hSt',[x,0,7.92],[x,.02,7.92],.15,.15,{seg:20});g.cyl('hSt',[x,.02,7.92],[x,.32,7.92],.022,.022,{seg:8});g.cyl('hNavF',[x,.32,7.92],[x,.38,7.92],.15,.145,{seg:20})}
  solid(4.635,5.885,8.1,8.62);
  // r18(1217 피드백) 굴 북벽 '숨 · 굴' 판 · 스테인리스 테 삭제
  // ── r18 남벽 '창가석 벽 구성'(서→동): 서가 S1 · 벤치 니치 N1 · 공중전화 2 · 좁은 서가 S2 · 창가 벤치 N3 · 좁은 서가 S3
  //    윗선 한 줄: 오렌지 띠(2.25~2.40) + 스테인리스 갓(2.40~2.42)이 x2.85~8.40 을 가로지름 · 서가는 모두 2.25 로 맞춤(종전 흰 서가 2.2 → 2.25, 프레임 스테인리스 · 뒤판 네이비)
  //    종전 창 앞 회색 쇼케이스 · 아크릴 상자 · 책더미 · 창밖 현무 컷아웃 삭제
  {const ZF=8.12,TOP=2.25,RW=[.08,.5,.92,1.34,1.76,TOP],HF=['oraG','crG','hNav'],SO={rows:RW,top:TOP,frame:'crG',back:'oraBk',kick:'hNav',cellLit:4,bay:.52,disp:{obj:.5,figM:HF}};   // v20(s9) 책 · 오브제 섞어 진열(히든룸 오브제 색 = 오렌지 · 아이보리 · 네이비)
    wallShelf([3.9,8.62],[0,-1],1.05,.3,TOP,{...SO,seed:6});                 // S1 종전 흰 서가 자리(높이 · 프레임만 바꿈)
    wallShelf([6.29,8.62],[0,-1],.39,.3,TOP,{...SO,seed:9});                 // S2 공중전화 ↔ 창 사이 좁은 서가
    wallShelf([8.4,8.62],[0,-1],.37,.3,TOP,{...SO,seed:10});                 // S3 창 동쪽 좁은 서가
    // v20(s10) 공중전화 2칸 위(후드 1.78 ~ 윗선 띠 2.25) 빈 네이비 면 → 얕은 서가 3칸, 책 · 오브제 들쭉날쭉
    wallShelf([5.87,8.62],[0,-1],1.22,.28,TOP,{...SO,rows:[1.81,TOP],base:1.78,kick:'none',bay:.41,seed:12,disp:{obj:.55,figM:HF}});
    bx('oraG',2.85,8.4,TOP,2.4,ZF,8.62,{r:.012});Object.assign(MATS,{ledS:{c:'#ffd6a0',glow:2.6}});bx('ledS',2.9,8.35,TOP-.008,TOP,ZF+.02,ZF+.05,{});g.light([2.9,TOP-.03,ZF+.06],[5.45,0,0],[0,0,.15],18,[0,-1,0],{warm:1});   // 12-18: 띠 밑 LED 줄(승인 이미지 #8-4)
    bx('hSt',2.83,8.42,2.4,2.42,ZF-.02,8.62,{});   // 윗선 띠 · 갓
    const seat=(a,b)=>{bx('hSt',a,b,0,.38,8.17,8.62,{r:.01});bx('hNavF',a+.02,b-.02,.38,.46,8.19,8.6,{r:.03});
      bx('glowL',a+.03,b-.03,TOP-.007,TOP,ZF+.03,ZF+.07,{});g.light([a+.05,TOP-.02,ZF+.05],[b-a-.1,0,0],[0,0,.3],(b-a)*5,[0,-1,0],{warm:1})};
    // N1 벤치 니치(창 없는 1인석) — 오렌지 두꺼운 테 · 안쪽 벽등
    bx('oraG',3.9,3.96,0,TOP,ZF,8.62,{r:.01});bx('oraG',4.59,4.635,0,TOP,ZF,8.62,{r:.01});seat(3.96,4.59);solid(3.9,4.635,ZF,8.62);
    // N3 창가 벤치(AW02-A 창 x6.41~7.91 아래) — 창 둘레 오렌지 두꺼운 테(양옆 0.12 + 윗띠), 네이비 쿠션 · 아이보리 · 오렌지 등쿠션
    bx('oraG',6.29,6.41,0,TOP,ZF,8.62,{r:.012});bx('oraG',7.91,8.03,0,TOP,ZF,8.62,{r:.012});seat(6.41,7.91);
    g.ell('bou',[6.75,.6,8.5],[.17,.14,.06],{seg:20,nv:8});g.ell('oraF',[7.55,.58,8.5],[.15,.12,.055],{seg:20,nv:8});solid(6.29,8.03,ZF,8.62)}
  // I 동쪽 벽(아케이드 남쪽): r16 색면 사각형 2 삭제 → 얇은 스테인리스 액자 + 단색 포스터 하나
  bx('hSt',8.384,8.4,.98,1.72,7.44,7.96,{});bx('hPst',8.381,8.384,1.0,1.7,7.46,7.94,{});
  // r18 둥근 벽부등 5(천장 매달기 없음): 헤어라인 스테인리스 링 + 유백 발광 갓 + 벽 쪽 작은 warm 광
  {const wl=(x,y,z,nx,nz)=>{const p=d=>[x+nx*d,y,z+nz*d],ux=nz,uz=-nx;g.cyl('hSt',p(0),p(.03),.12,.12,{seg:32});
      g.ell('lampIn',p(.03),[nx?.04:.095,.095,nz?.04:.095],{seg:28,nv:10});
      const q=p(.08);g.light([q[0]-ux*.2,y-.2,q[2]-uz*.2],[ux*.4,0,uz*.4],[0,.4,0],3.5,[nx,0,nz],{warm:1})};
    wl(4.275,1.5,8.62,0,-1);   // 창가 구성 N1 니치 안
    wl(1.7,1.6,5.115,0,1);wl(3.5,1.6,5.115,0,1);   // 굴 북벽(스텝 위)
    wl(5.35,1.7,5.115,0,1);    // 북벽 동쪽(신발장 ↔ 냉장고 문 사이)
    wl(8.4,1.75,6.325,-1,0)}   // 아케이드 쪽 동벽(두 대 사이 위)
  // ① 벽 위 간접조명(동쪽 오픈 구간): 북쪽 · 동쪽 칸막이 윗면(h2.5) 라인 업라이트 — r18 턱도 네이비
  // v19b: 칸막이 윗면 턱 · 업라이트 삭제(네이비 벽에서 어두운 선으로만 보임). SketchUp 기존 벽 끝(동남 모서리)과 복도 천장 끝(3.34)이 방 안으로 삐져나와 크림으로 보이던 것 → 네이비 덮개
  bx('hNav',.2,2.54,0,2.66,7.8,7.83,{});bx('hNav',4.7,8.43,2.42,4.0,8.12,8.63,{});   // 12-18: 턱 · 모서리 세로 덮개 삭제 → 오렌지 띠(앞면 8.12) 위 ~ 천장을 한 면으로 평평하게(스케치업 벽 끝 · 복도 천장 끝을 벽 속에 가둠)
  // ② 기둥 상부 업라이트(쇼케이스 삭제로 쇼케이스 조명도 삭제)
  g.light([4.4,2.2,6.25],[.42,0,0],[0,0,.42],8,[0,1,0],{warm:1});

  // ───────── ⑩ 계단 밑 어린이 굴(머리 위 1.32 m): 쿠션 바닥 · 낮은 서가 · 둥근 입구 · 원형 창 2
  bx('navC',.72,4.54,0,.06,.6,4.9,{r:.02,skip:'y-'});
  wallShelf([.75,4.7],[1,0],3.95,.3,.9,{rows:[.06,.45,.9],top:.9,cap:'crE',bay:.8,seed:7});
  wallShelf([1.1,.62],[0,1],3.35,.3,.9,{rows:[.06,.45,.9],top:.9,cap:'crE',bay:.8,seed:8});
  for(const[x,z,m]of[[2.1,2.3,'bou'],[3.0,2.0,'oraF'],[2.6,3.2,'bou'],[3.6,3.0,'oraF'],[2.0,3.9,'cobF'],[3.2,4.1,'bou']])g.cyl(m,[x,.06,z],[x,.22,z],.27,.25,{seg:24});
  // v20(1217 피드백 s7): 키즈 굴을 막던 벽 전부 삭제(아치 벽 · 인방 · 문설주 · 반원 메움 · 오렌지 아치 파이프 · 원형 창 2 달린 계단 옆 벽) → 계단참 밑(높이 1.32) 열린 러그 공간
  //   파란 카펫 · 쿠션 스툴 유지, 바깥 벽(서 · 북)에 붙은 낮은 책칸 0.9 유지, 열린 앞쪽(동)에 큰 바닥 쿠션 2 · 카펫 앞 끝 스테인리스 띠
  for(const[x,z,m]of[[4.05,1.4,'bou'],[4.1,4.35,'oraF']])g.ell(m,[x,.13,z],[.34,.08,.3],{seg:24,nv:9});bx('silv',4.535,4.555,0,.065,.6,4.9,{});
  g.light([1.2,1.25,1.2],[2.6,0,0],[0,0,3.2],8,[0,-1,0],{warm:1});

  // ───────── 식재 · 기둥 감싸기
  // v19c: 입구 화분 2개 삭제(사용자 요청)
  // ════════ 외관(복도 쪽 남측 입면) — 사용자 PPT 2장: 창 4 컬러 프레임 · 빼꼼 캐릭터 양면 패널 · 라이팅 간판 · 컬처고멧 같은 문(코발트)
  {const ZO=8.885;
    // 창 프레임(밖 · 안 양면): 코발트 / 오렌지 교대
    for(const[a,b,y0,y1,m]of[[6.41,7.91,.25,2.25,'oraG'],[9.21,11.13,1.12,2.38,'cob'],[12.11,12.93,.62,1.78,'oraG'],[14.21,15.93,.62,2.38,'cob'],[20.56,22.89,.93,2.07,'oraG']]){const t=.11;
      for(const[z0,z1]of[[ZO,ZO+.07]]){bx(m,a-t,b+t,y0-t,y0,z0,z1,{r:.015});bx(m,a-t,b+t,y1,y1+t,z0,z1,{r:.015});bx(m,a-t,a,y0,y1,z0,z1,{r:.015});bx(m,b,b+t,y0,y1,z0,z1,{r:.015})}}
    // 빼꼼 캐릭터(오리지널): 납작한 양면 패널, 창 가장자리에서 얼굴 반쯤
    const face=(x,y,z,r,col,o={})=>{const d=.018;g.ell(col,[x,y,z],[r,r*(o.sy??1),d],{seg:36,nv:12});
      for(const s of[-1,1]){const zf=z+s*(d+.002),ex=o.look??0;for(const k of[-1,1]){g.disc('crG',[x+k*r*.33+ex*r*.12,y+r*.12,zf],r*.2,[0,0,s],{seg:24});g.disc('ink',[x+k*r*.33+ex*r*.2,y+r*.1,zf+s*.001],r*.09,[0,0,s],{seg:18})}
        g.disc('oraLt',[x+ex*r*.15,y-r*.3,zf],r*.07,[0,0,s],{seg:16})}
      if(o.ant){g.cyl('ink',[x,y+r*(o.sy??1)*.95,z],[x,y+r*(o.sy??1)*1.3,z],.008,.008,{seg:8});g.ell(o.ant,[x,y+r*(o.sy??1)*1.36,z],[.045,.045,.03],{seg:14,nv:7})}
      if(o.hand)for(const[hx,hy]of o.hand)g.ell(col,[hx,hy,z],[r*.22,r*.16,d*1.2],{seg:18,nv:8})};
    Object.assign(MATS,{hPink:{c:'#f08cbf',r:.85,tex:'fab'},hMint:{c:'#5cc3b5',r:.6},hWht:{c:'#f7f3f4',r:.8,tex:'fab'},hRed:{c:'#e0463c',r:.4},dBlue:{c:'#7cc4ee',r:.5},dYel:{c:'#f5cf45',r:.5},jCor:{c:'#ef7a56',r:.8,tex:'fab'},tLav:{c:'#a8a2e2',r:.6},tPur:{c:'#8a63c9',r:.5},mOra:{c:'#f29a52',r:.5}});
    // 서울 캐릭터(해치와 소울 프렌즈) 빼꼼 패널 — 실제 제작은 공식 원화 인쇄 패널(서울시 사용 신청)
    const ch=(k,x,y,z,r,look,hands)=>{const d=.02,col={haechi:'hPink',baekho:'hWht',cheong:'dBlue',jujak:'jCor'}[k],sy=k==='cheong'?.85:1.05;
      g.ell(col,[x,y,z],[r,r*sy,d],{seg:36,nv:12});
      for(const s of[-1,1]){const zf=z+s*(d+.002),ex=look*r*.12;
        if(k==='haechi'){g.disc('hWht',[x+ex*.5,y-r*.55,zf],r*.38,[0,0,s],{seg:24});g.ell('hRed',[x+ex,y-r*.02,zf],[r*.13,r*.1,.012],{seg:14,nv:6})}
        if(k==='baekho')for(const q of[-1,0,1])g.ell('tLav',[x+q*r*.18,y+r*.72,zf],[r*.05,r*.16,.006],{seg:10,nv:5});
        if(k==='baekho')g.ell('tPur',[x+ex,y-r*.35,zf],[r*.38,r*.2,.008],{seg:18,nv:7});
        if(k==='cheong')g.ell('mOra',[x+ex,y-r*.3,zf],[r*.42,r*.22,.008],{seg:18,nv:7});
        if(k==='jujak'){g.ell('dYel',[x+look*r*.75,y-r*.1,z],[r*.45,r*.22,d*1.5],{seg:18,nv:8});for(const q of[-1,1])bx('hRed',x+q*r*.33-r*.2,x+q*r*.33+r*.2,y+r*.33,y+r*.42,zf-.004,zf+.004,{})}
        for(const q of[-1,1]){g.disc('hWht',[x+q*r*.33+ex,y+r*.15,zf+s*.002],r*.17,[0,0,s],{seg:20});g.disc('ink',[x+q*r*.33+ex*1.6,y+r*.13,zf+s*.004],r*.08,[0,0,s],{seg:14})}}
      if(k==='haechi')for(const q of[-1,1]){g.ell('hMint',[x+q*r*.5,y+r*1.0,z],[r*.17,r*.22,d],{seg:14,nv:7});g.ell('hPink',[x+q*r*1.0,y+r*.25,z],[r*.22,r*.14,d*.8],{seg:14,nv:7})}
      if(k==='cheong')for(const q of[-.4,0,.4])g.ell('dYel',[x+q*r,y+r*sy*.95,z],[r*.12,r*.2,d],{seg:12,nv:6});
      for(const[hx,hy]of hands)g.ell(k==='haechi'?'hMint':col,[hx,hy,z],[r*.22,r*.16,d*1.2],{seg:18,nv:8})};
    // 서울시 캐릭터 5(해치와 소울프렌즈) — 공식 원화(서울시 Haechi_AI_v1.1)를 그대로 인쇄한 양면 컷아웃 패널. 창 가장자리에서 빼꼼(벽 두께에 일부 가려짐). 실제 제작은 서울시 사용 신청
    {const cut=(k,cx,y0,h,z=8.845)=>{const P=fs.readFileSync('data/seoul_cut/'+k+'.png'),wh=[P.readUInt32BE(16),P.readUInt32BE(20)],w=h*wh[0]/wh[1];
      MATS['cut_'+k]={c:'#ffffff',cut:'data:image/png;base64,'+P.toString('base64')};
      g.quad('cut_'+k,[cx-w/2,y0,z],[w,0,0],[0,h,0],{unlit:true,uvn:1})};
      // r18: 히든룸 창(AW02-A) 현무 컷아웃 삭제(1217 피드백 — 창가석으로 바꿈)
      cut('hou',9.55,.98,.98);       // W1: 돌격 백호 — 왼쪽 아래에서
      cut('joo',12.56,.66,.7);       // W2: 화난 주작 — 창턱 아래에서
      cut('young',14.62,1.15,.78);   // W3: 댕댕 청룡 — 왼쪽에서
      cut('haechi',20.82,.78,1.02)}  // W4: 소울 해치 — 출입문 쪽 왼쪽에서
    // 라이팅 간판(작은 창 크기): 코발트 라이트박스
    // v20(s4): 흰 라이트박스 + 코발트 글자(문구 그대로)
    Object.assign(MATS,{lbW:{c:'#fbfbf8',glow:1.0}});bx('lbW',16.75,17.6,1.2,2.25,ZO,ZO+.1,{r:.03});// v20b: 왼쪽 정렬 3줄 — SANGSANG / CAVE(같은 크기 · 굵게) / 간격 두고 작은 '상상케이브'
    for(const[id,t,y,h,wt]of[['fs1','SANGSANG',1.9,.17,600],['fs2','CAVE',1.71,.17,800],['fs3','상상케이브',1.43,.075,500]]){const M=label(id,{w:.7,h,plain:1,text:t,bg:'#fbfbf8',fg:'#2149a6',glow:1.0,al:'left',wt});g.quad(M,[16.84,y,ZO+.102],[.7,0,0],[0,h,0],{unlit:true,uvn:1})}
    g.light([16.8,1.7,ZO+.2],[.75,0,0],[0,.5,0],10,[0,0,1],{warm:1});
    // 출입문: 실버 양개문 + 알약형 비전창(코발트 테) · 문틀
    Object.assign(MATS,{doorSt:{c:'#c0c5c9',r:.32,m:1},doorFr:{c:'#a9aeb2',r:.38,m:1}}); // 새틴 스테인리스(거울 X)
    const Y1=2.32;bx('doorFr',17.83,19.99,Y1,Y1+.1,8.66,8.95,{});bx('doorFr',17.83,17.93,0,Y1,8.66,8.95,{});bx('doorFr',19.89,19.99,0,Y1,8.66,8.95,{}); // 실측: 문 17.88~19.93(D001 · D002), 19.93~20.51 벽, W4 20.51~
    // v20(s4): 알약형 비전창 = 문짝에 실제 구멍 + 투명 유리(테 위치 그대로) — 안이 비쳐 보임
    for(const[a,b]of[[17.93,18.9],[18.92,19.89]]){const cx=(a+b)/2,r=.17,Ya=1.05,Yb=1.75,dz=[8.7,8.92];
      bx('doorSt',a,cx-r,0,Y1,...dz,{});bx('doorSt',cx+r,b,0,Y1,...dz,{});bx('doorSt',cx-r,cx+r,0,Ya-r,...dz,{});bx('doorSt',cx-r,cx+r,Yb+r,Y1,...dz,{});
      for(let k=0;k<20;k++){for(const[c,sg]of[[Yb,1],[Ya,-1]]){const e0=c+sg*r*k/20,e1=c+sg*r*(k+1)/20,hw=Math.sqrt(Math.max(0,r*r-(r*k/20)**2));bx('doorSt',cx-r,cx-hw,Math.min(e0,e1),Math.max(e0,e1),...dz,{});bx('doorSt',cx+hw,cx+r,Math.min(e0,e1),Math.max(e0,e1),...dz,{})}}
      {const P=[];for(let k=0;k<=40;k++){const t=k/40*PI*2,yy=Math.sin(t)>0?Yb:Ya;P.push([cx+.165*Math.cos(t),yy+.165*Math.sin(t),8.81])}g.patch('doorSt',[...Array(81)].map((_,i)=>i/80),[0,1],(u,v)=>{const t=u*PI*2,yy=Math.sin(t)>1e-9||(u>.5&&u<.5001)?Yb:Ya,c=Math.cos(t),s2=Math.sin(t);return{p:[cx+r*c,yy+r*s2,dz[0]+(dz[1]-dz[0])*v],n:[-c,-s2,0]}},PI*2*r,.22,{dens:8});g.poly('glass',P.slice(0,40),[...Array(38)].map((_,k)=>[0,k+1,k+2]),{unlit:true,two:true})}
      for(const[zz,s]of[[8.925,1],[8.695,-1]]){const P=[];for(let k=0;k<=40;k++){const t=k/40*PI*2,yy=Math.sin(t)>0?1.75:1.05;P.push([cx+.17*Math.cos(t),yy+.17*Math.sin(t),zz])}
        pipe('cob',[...P],.03,0,{seg:8})}
      const hx=a<18.5?b-.08:a+.08;g.cyl('cob',[hx,.8,8.96],[hx,1.5,8.96],.018,.018,{seg:10});g.cyl('cob',[hx,.8,8.66],[hx,1.5,8.66],.018,.018,{seg:10})}
  }
    // ════════ 라이브러리 앞 홀 천장 — A-704 천장평면도 + 마감표 B101 메인홀: 석고보드 친환경수성페인트 2,900 · 우물천장 5.0×3.9 스페셜페인트(아모아코트) 3,250/3,300 · 바닥 폴리머수지몰탈 · 걸레받이 세라민페인트 100 · 600각 평판등(TYPE B) · 천장형 냉난방기 · SA/RA 디퓨저 · 스프링클러
  {Object.assign(MATS,{fhC:{c:'#eceae4',r:.9},emet:{c:'#e4ddd1',r:.85,tex:'fab'},skirt:{c:'#5e6163',r:.9},resin:{c:'#b9bbb9',r:.3},acW:{c:'#f2f2ef',r:.6},acG:{c:'#8d9196',r:.6},chrm:{c:'#e6e8ea',r:.08,m:1}});
    const CB=2.9,CH=3.25,Z0=8.9,Z1=15.86,X0=.6,X1=28,cz=[10.75,14.71];
    const cof=[[11.31,16.32],[18.5,23.51],[25.69,28]];
    const inC=(x,z)=>z>cz[0]&&z<cz[1]&&cof.some(([a,b])=>x>a&&x<b),yAt=(x,z)=>inC(x,z)?CH:CB;
    bx('fhC',X0,X1,CB,CB+.05,Z0,cz[0],{});bx('fhC',X0,X1,CB,CB+.05,cz[1],Z1,{});
    let px=X0;for(const[a,b]of cof){bx('fhC',px,a,CB,CB+.05,cz[0],cz[1],{});px=b}
    for(const[a,b]of cof){bx('emet',a,b,CH,CH+.04,cz[0],cz[1],{});
      for(const x of[a,b])if(x<X1)bx('fhC',x-.01,x+.01,CB,CH,cz[0],cz[1],{});for(const z of cz)bx('fhC',a,b,CB,CH,z-.01,z+.01,{});
    }
    const r1=11.34,r2=14.13,mid=12.74;
    bx('skirt',X0,17.83,0,.1,8.885,8.889,{});bx('skirt',19.99,X1,0,.1,8.885,8.889,{});bx('skirt',X0,6.05,0,.1,Z1-.004,Z1,{});bx('skirt',16.06,X1,0,.1,Z1-.004,Z1,{}); /* 1217: x6.05~16.06 은 복도(역사전시실 방향)로 열림 */ // 세라민페인트 H100 도장 걸레받이(무광 진회색, 색 지정 없음 → 가정)
    const pan=(x,z)=>{const y=yAt(x,z);bx('trim',x-.31,x+.31,y-.012,y,z-.31,z+.31,{skip:'y+'});g.quad('panel',[x-.29,y-.014,z-.29],[.58,0,0],[0,0,.58],{unlit:true});g.light([x-.29,y-.016,z-.29],[.58,0,0],[0,0,.58],24,[0,-1,0],{ceil:1})};
    for(const x of[6.62,8.42,12.05,15.63,19.25,22.83,26.43])for(const z of[r1,r2])pan(x,z);
    const ac=(x,z)=>{const y=yAt(x,z);bx('acW',x-.42,x+.42,y-.035,y,z-.42,z+.42,{skip:'y+'});bx('acG',x-.17,x+.17,y-.037,y-.035,z-.17,z+.17,{});
      for(const s of[-1,1]){bx('acG',x-.3,x+.3,y-.037,y-.035,z+s*.3-.025,z+s*.3+.025,{});bx('acG',x+s*.3-.025,x+s*.3+.025,y-.037,y-.035,z-.3,z+.3,{})}};
    const df=(x,z)=>{const y=yAt(x,z);bx('acW',x-.25,x+.25,y-.02,y,z-.25,z+.25,{skip:'y+'});for(const k of[.18,.11])for(const s of[-1,1]){bx('acG',x-k,x+k,y-.022,y-.02,z+s*k-.008,z+s*k+.008,{});bx('acG',x+s*k-.008,x+s*k+.008,y-.022,y-.02,z-k,z+k,{})}};
    for(const x of[7.66,10.96,14.54,18.14,23.88,27.45]){ac(x,r1);df(x,r2)}
    for(const x of[9.48,16.86,25.17])for(const z of[r1,r2]){const y=yAt(x,z);g.disc('chrm',[x,y-.004,z],.045,[0,-1,0],{seg:18});g.cyl('chrm',[x,y-.06,z],[x,y-.004,z],.012,.012,{seg:8});g.disc('chrm',[x,y-.062,z],.03,[0,-1,0],{seg:14})}
    for(const x of[8.42,26.4]){g.disc('acW',[x,CB-.03,mid],.06,[0,-1,0],{seg:20});g.cyl('acW',[x,CB-.03,mid],[x,CB,mid],.06,.06,{seg:20})}
    for(const x of[9.15,22.68]){const y=yAt(x,mid);bx('acW',x-.16,x+.16,y-.05,y,mid-.06,mid+.06,{});g.quad('panel',[x-.12,y-.052,mid-.04],[.24,0,0],[0,0,.08],{unlit:true})}
  }
  // ════════ 1217 확장 1단계 — 설계자 시공 기본 마감만(인테리어 디자인 없음)
  //   B1 복도(Y4~Y3) · 역사전시실(X1~X3 / Y4~Y1) · 메인홀 줄(X3~X5) / 1F 카툰라이브러리 / 계단실 외벽 유리 컬러 필름
  //   출처: A-260 · A-263 · A-704 · A-705 · 마감표 A-181~184 · 역사전시실 최종보고서 기획설계도면(구조만) · 디벨롭 가이드 5p · 팀 3D 링크
  {
    Object.assign(MATS,{xWall:{c:'#eeefef',r:.9},xBlk:{c:'#1d1d1f',r:.85},xBlkS:{c:'#29292b',r:.45,m:.35},xFl:{c:'#cdccc8',r:.5,tex:'mortar'},
      pitW:{c:'#d6d3cc',r:.85,tex:'mortar'},earth:{c:'#6b5e50',r:.95,tex:'fab'},stA:{c:'#5d5f60',r:.8},stB:{c:'#77736b',r:.85},stC:{c:'#4b4844',r:.85},brk:{c:'#985a45',r:.9},
      ledW:{c:'#fff2d8',glow:1.7},hyd:{c:'#b9bcbf',r:.35,m:.8},rail:{c:'#d9dcdf',r:.2,m:1},
      carpet:{c:'#8d8a85',r:.95,tex:'fab'},carpetD:{c:'#615f5b',r:.95,tex:'fab'},f1C:{c:'#f1f0ec',r:.9},xNich:{c:'#d9d9d7',r:.9},
      filmTeal:{c:'#1fa5b8',glass:1},filmLav:{c:'#9a8ee6',glass:1},filmPink:{c:'#ee5fa3',glass:1},filmBlush:{c:'#f27f98',glass:1},filmYel:{c:'#f2c33c',glass:1},filmOr:{c:'#f39a3c',glass:1}});
    const S1=(x0,x1,z0,z1)=>g.solids.push([x0,x1,z0,z1,1].map(v=>+v.toFixed(3)));   // 1F 층 충돌(다섯째 값 = 층)
    // 평면 다각형: 법선을 nrm 쪽으로 맞춘다(한 조각 = 라이트맵 한 장)
    const pg=(m,pts,tris,nrm,o={})=>{let n=[0,0,0];for(const t of tris)n=V.add(n,V.cross(V.sub(pts[t[1]],pts[t[0]]),V.sub(pts[t[2]],pts[t[0]])));
      g.poly(m,pts,V.dot(n,nrm)<0?tris.map(t=>[t[0],t[2],t[1]]):tris,{dens:o.dens??5,unlit:o.unlit,two:o.two})};
    const qd=(m,a,b,c,d,nrm,o)=>pg(m,[a,b,c,d],[[0,1,2],[0,2,3]],nrm,o);
    // 벽 마감 판(두께 없는 면): 축 정렬. ax='x' 이면 z=c 평면에 x0~x1, nz=±1 이 방 쪽
    const wz=(m,x0,x1,y0,y1,z,nz,o)=>qd(m,[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z],[0,0,nz],o);
    const wx=(m,z0,z1,y0,y1,x,nx,o)=>qd(m,[x,y0,z0],[x,y0,z1],[x,y1,z1],[x,y1,z0],[nx,0,0],o);
    // 스케치업 기둥(구조/03 기둥) 자리 → 걷기 충돌(B1 · 1F)
    const COLS=[];{const seen=new Set();for(const l of fs.readFileSync('data/skp_faces.jsonl','utf8').split('\n')){if(!l||!l.includes('03 기둥'))continue;const f=JSON.parse(l),F=f.p.startsWith('/1F')?1:f.p.startsWith('/B1')?0:-1;if(F<0)continue;
      const P=f.v.map(v=>[v[0]/1000+.66,36.08-v[1]/1000]);const x0=Math.min(...P.map(p=>p[0])),x1=Math.max(...P.map(p=>p[0])),z0=Math.min(...P.map(p=>p[1])),z1=Math.max(...P.map(p=>p[1]));
      if(x1-x0>1.5||z1-z0>1.5||x1-x0<.15||z1-z0<.15)continue;const k=[F,x0,z0].map(v=>v.toFixed?v.toFixed(1):v).join();if(seen.has(k))continue;seen.add(k);
      if(F===0&&x0>1.2&&x1<28.6&&z0>20.1&&z1<35.6)COLS.push([x0,x1,z0,z1]);if(F===0&&((x0>-1&&x1<47.8&&z0>15.3&&z1<36.5)||(x0>27.5&&x1<47.8&&z0>7.9&&z1<27)))solid(x0,x1,z0,z1);
      if(F===1&&x0>-1&&x1<25.5&&z0>-1&&z1<25.5)S1(x0,x1,z0,z1)}}

    // ───────── ① B1 복도(X1~X2 / Y4~Y3): 앞 홀에서 남쪽으로 열린 띠 — 바닥 폴리머수지몰탈(앞 홀과 같은 SKP 바닥재) · 천장 2,900 도장 · A-704 평판등 한 줄
    {const X0=.66,X1=16.06,Z0=15.86,Z1=20.06,CB=2.9;
      fl('skp:실내_바닥',X0,X1,Z0,Z1,.0,5);
      bx('fhC',X0,X1,CB,CB+.05,Z0,Z1,{skip:'y+',dens:5});
      bx('skirt',.75,6.05,0,.1,16.06,16.064,{});bx('skirt',1.29,X1,0,.1,20.056,20.06,{});
      for(const x of[1.78,4.81,8.32,11.99,15.65]){bx('trim',x-.31,x+.31,CB-.012,CB,18.2-.31,18.2+.31,{skip:'y+'});g.quad('panel',[x-.29,CB-.014,18.2-.29],[.58,0,0],[0,0,.58],{unlit:true});g.light([x-.29,CB-.016,18.2-.29],[.58,0,0],[0,0,.58],24,[0,-1,0],{zb:[.5,16.2,15.75,20.15,-1,3]})}
      for(const x of[3.53,7.2,10.71,14.22]){g.disc('trim',[x,CB-.004,18.2],.075,[0,-1,0],{seg:20});g.disc('panel',[x,CB-.006,18.2],.055,[0,-1,0],{seg:20,unlit:true})}
      // 역사전시실 북벽(Y3)의 옥내소화전함(A-260 「소」)
      bx('hyd',8.35,9.95,.35,1.85,20.04,20.065,{});bx('ink',8.4,9.9,1.55,1.8,20.035,20.04,{});
      solid(0,6.05,15.86,16.1);solid(.2,1.1,15.8,20.3);solid(0,16.06,20.0,20.3)}

    // ───────── ② 역사전시실(B119) — 디벨롭 가이드 5p: 오픈 천장 블랙(슬래브 · 철골보 노출, 트랙 라인 3,600) · 4면 민자 화이트 벽(바닥에서 약 4.7 m) · 색 칸 3개 → 민자 화이트, 움푹 들어간 구조 유지
    //    실 치수 = SKP 벽 안쪽면(x 1.29~28.51 · z 20.22~35.50, 전시 인트로 x 16.86~24.19 · z 15.86~20.73) — 최종보고서 26,560 × 19,720 과 차이 0.66 m 는 SKP · 도면 기준
    //    바닥유구 오픈부 = 보고서 기획설계도면의 타원(유리난간 H1,200 · FL −1,200) 자리 · 크기. 전시물 · 곡면 칸막이 · 바닥 유리는 넣지 않음
    const H=4.3,SL=4.7,cx=14.60,cz=27.91,ea=6.99,eb=5.22,PH=-15.5*PI/180;   // v18: 타원 = 보고서 평면 p.67 유리난간 실선을 화면에서 자동 추출해 맞춤(중심 14.60·27.91, 장축 13.98 · 단축 10.44, 동쪽 끝 북으로 15.5°)
    {const RX0=1.29,RX1=28.51,RZ0=20.22,RZ1=35.5;
      // 바닥(타원 구멍) — 한 장
      const er=t=>1/Math.sqrt((Math.cos(t-PH)/ea)**2+(Math.sin(t-PH)/eb)**2);
      const inEl=(x,z,A=ea,B=eb)=>{const u=x-cx,v=z-cz,p=u*Math.cos(PH)+v*Math.sin(PH),q=-u*Math.sin(PH)+v*Math.cos(PH);return(p/A)**2+(q/B)**2<1};
      // 1217g v18: 바닥유리 관람부 2곳 — 보고서 p.67 평면 모양 그대로(타원 호 + 바깥 곡선 + 남벽 끝), 곡면 격자 프레임
      const E=(t,d=0)=>{const k=er(t)+d;return[cx+Math.cos(t)*k,cz+Math.sin(t)*k]};
      const ang=(x,z)=>Math.atan2(z-cz,x-cx);
      const ZD=[[ang(9.94,32.38),ang(12.9,33.3),[[12.82,35.49],[10.05,35.49],[9.94,35.28],[9.26,34.55],[8.94,34.15]]],[ang(20.89,29.44),ang(16.92,32.61),[[17.94,35.49],[20.74,35.49],[20.79,34.52],[20.94,32.81],[21.39,31.15],[21.84,29.99]]]];
      const NA=24,ZT=[];for(const[a,b]of ZD)for(let k=0;k<=NA;k++)ZT.push(a+(b-a)*k/NA);
      const ZP=ZD.map(([a,b,ch])=>{const p=[];for(let k=0;k<=NA;k++)p.push(E(a+(b-a)*k/NA));return{a,b,p:[...p,...ch]}});
      const pip=(P,x,z)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[xi,zi]=P[i],[xj,zj]=P[j];if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c}return c};
      const inWG=(x,z)=>ZP.some(Z=>pip(Z.p,x,z));
      const area=P=>{let s=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];s+=a[0]*b[1]-b[0]*a[1]}return s/2};
      const cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
      const ear=P=>{const s=Math.sign(area(P)),idx=P.map((_,i)=>i),out=[];let gd=0;while(idx.length>3&&gd++<5000){let ok=false;for(let k=0;k<idx.length;k++){const i0=idx[(k+idx.length-1)%idx.length],i1=idx[k],i2=idx[(k+1)%idx.length],A=P[i0],B=P[i1],C=P[i2];if(s*cr(A,B,C)<=1e-10)continue;let bad=false;for(const j of idx){if(j===i0||j===i1||j===i2)continue;const Q=P[j];if(s*cr(A,B,Q)>=0&&s*cr(B,C,Q)>=0&&s*cr(C,A,Q)>=0){bad=true;break}}if(bad)continue;out.push([A,B,C]);idx.splice(k,1);ok=true;break}if(!ok)break}if(idx.length===3)out.push(idx.map(i=>P[i]));return out};
      for(const Z of ZP){Z.s=Math.sign(area(Z.p));Z.tri=ear(Z.p);Z.bb=[Math.min(...Z.p.map(p=>p[0])),Math.max(...Z.p.map(p=>p[0])),Math.min(...Z.p.map(p=>p[1])),Math.max(...Z.p.map(p=>p[1]))]}
      const sgn=W=>{let s=0;for(let i=0;i<W.length;i++){const a=W[i],b=W[(i+1)%W.length];s+=a[0]*b[1]-b[0]*a[1]}return Math.sign(s)};
      const clipH=(poly,a,b,keepIn,s)=>{const o=[],sd=p=>s*((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]));for(let i=0;i<poly.length;i++){const P=poly[i],Q=poly[(i+1)%poly.length],dp=keepIn?sd(P):-sd(P),dq=keepIn?sd(Q):-sd(Q);if(dp>=0)o.push(P);if((dp>=0)!==(dq>=0)){const t=dp/(dp-dq);o.push([P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t])}}return o};
      const split=(poly,W)=>{const s=sgn(W),out=[];let rem=poly;for(let i=0;i<W.length&&rem.length>=3;i++){const a=W[i],b=W[(i+1)%W.length],o=clipH(rem,a,b,false,s);if(o.length>=3&&Math.abs(area(o))>1e-6)out.push(o);rem=clipH(rem,a,b,true,s)}return{out,inn:rem.length>=3?rem:null}};
      const rr=t=>{const c=Math.cos(t),s=Math.sin(t);let k=1e9;if(c>1e-9)k=Math.min(k,(RX1-cx)/c);if(c<-1e-9)k=Math.min(k,(RX0-cx)/c);if(s>1e-9)k=Math.min(k,(RZ1-cz)/s);if(s<-1e-9)k=Math.min(k,(RZ0-cz)/s);return k};
      let T=[...Array(192)].map((_,i)=>i/192*PI*2);for(const[x,z]of[[RX1,RZ1],[RX0,RZ1],[RX0,RZ0],[RX1,RZ0]])T.push((Math.atan2(z-cz,x-cx)+PI*2)%(PI*2));for(const t of ZT)T.push((t+PI*2)%(PI*2));T.sort((a,b)=>a-b);T=T.filter((t,i)=>i===0||t-T[i-1]>1e-7);
      const pts=[],tris=[],N=T.length;for(const t of T){const k=rr(t);pts.push([cx+Math.cos(t)*k,.004,cz+Math.sin(t)*k])}for(const t of T){const k=er(t);pts.push([cx+Math.cos(t)*k,.004,cz+Math.sin(t)*k])}
      for(let i=0;i<N;i++){const j=(i+1)%N;tris.push([i,j,N+j],[i,N+j,N+i])}{const FP=[],FT=[],GP=[],GT=[],add=(P,T,poly,y)=>{const b=P.length;for(const p of poly)P.push([p[0],y,p[1]]);for(let k=1;k<poly.length-1;k++)T.push([b,b+k,b+k+1])};
        for(const t of tris){let pieces=[t.map(i=>[pts[i][0],pts[i][2]])];const xs=pieces[0].map(p=>p[0]),zs=pieces[0].map(p=>p[1]);
          for(const Z of ZP){if(Math.max(...xs)<Z.bb[0]||Math.min(...xs)>Z.bb[1]||Math.max(...zs)<Z.bb[2]||Math.min(...zs)>Z.bb[3])continue;for(const W of Z.tri){const nx=[];for(const pc of pieces)nx.push(...split(pc,W).out);pieces=nx}}
          for(const pc of pieces)add(FP,FT,pc,.004)}
        for(const Z of ZP)for(const W of Z.tri)add(GP,GT,W,.012);
        pg('xFl',FP,FT,[0,1,0],{dens:5});pg('glass',GP,GT,[0,1,0],{unlit:true,two:true})}
      // 바닥유리 관람부: 유리 아래 구덩이(오픈부와 이어짐 · 측벽 · 흙 · 석재) · 유리 프레임 40 mm(짙은 회색 금속) · 그 바로 밑 같은 무늬의 차콜 보
      {const R=K.R;Object.assign(MATS,{gFrm:{c:'#55585b',r:.4,m:.5},gBeam:{c:'#2c2e31',r:.6,m:.3}});
        const sg=(m,a,b,w,h,y)=>{const Lx=Math.hypot(b[0]-a[0],b[1]-a[1]);if(Lx<.01)return;g.box(m,[(a[0]+b[0])/2,y,(a[1]+b[1])/2],[w,h,Lx],{ry:Math.atan2(b[0]-a[0],b[1]-a[1]),dens:2})};
        const fr=(a,b,ed)=>{sg('gFrm',a,b,ed?.05:.035,.012,.018);sg('gBeam',a,b,ed?.16:.12,ed?.3:.26,ed?-.165:-.145)};
        const runs=(f,n)=>{const o=[];let cur=null;for(let i=0;i<=n;i++){const p=f(i/n);if(inWG(p[0],p[1])){(cur??=(o.push([]),o[o.length-1])).push(p)}else cur=null}return o.filter(r=>r.length>1)};
        for(const Z of ZP){const P=Z.p,n=P.length,s=Z.s;
          for(let i=NA;i<n;i++){const a=P[i],b=P[(i+1)%n],nn=[-s*(b[1]-a[1]),0,s*(b[0]-a[0])];qd('pitW',[a[0],-1.2,a[1]],[b[0],-1.2,b[1]],[b[0],0,b[1]],[a[0],0,a[1]],nn,{dens:4})}
          for(let i=0;i<NA;i++){const a=P[i],b=P[i+1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];qd('earth',[a[0],-1.2,a[1]],[b[0],-1.2,b[1]],[b[0],-.755,b[1]],[a[0],-.755,a[1]],[cx-m[0],0,cz-m[1]],{dens:4})}
          const ep=[],et=[];for(const W of Z.tri){const b0=ep.length;for(const p of W)ep.push([p[0],-.755,p[1]]);et.push([b0,b0+1,b0+2])}pg('earth',ep,et,[0,1,0],{dens:5});
          const[x0,x1,z0,z1]=Z.bb;for(let x=x0+.25;x<x1;x+=.42)for(let z=z0+.25;z<z1;z+=.36){const X=x+(R()-.5)*.06,Z2=z+(R()-.5)*.06;if(!pip(P,X,Z2)||!pip(P,X+.25,Z2)||!pip(P,X-.25,Z2)||!pip(P,X,Z2+.25)||!pip(P,X,Z2-.25)||inEl(X,Z2,ea+.1,eb+.1)||R()<.2)continue;const h=.05+R()*.06;g.box(R()<.4?'stA':R()<.6?'stB':'stC',[X,-.755+h/2,Z2],[.36,h,.3],{ry:(R()-.5)*.2,dens:3})}
          for(let i=0;i<n;i++)fr(P[i],P[(i+1)%n],true);
          const arcL=Math.abs(Z.b-Z.a)*er((Z.a+Z.b)/2),nr=Math.max(2,Math.round(arcL/1.2));
          for(let k=1;k<nr;k++){const t=Z.a+(Z.b-Z.a)*k/nr;for(const r of runs(u=>E(t,.02+u*5),250))fr(r[0],r[r.length-1],false)}
          for(const d of[1.2,2.4,3.6,4.8]){const t0=Math.min(Z.a,Z.b)-.9,t1=Math.max(Z.a,Z.b)+.9;for(const r of runs(u=>E(t0+(t1-t0)*u,d),400))for(let i=0;i+1<r.length;i+=4)fr(r[i],r[Math.min(i+4,r.length-1)],false)}}}
      fl('xFl',16.06,24.19,15.86,20.22,.004,5);   // 인트로 바닥
      // 바닥유구 오픈부: 콘크리트 측벽(−1.2~0) · 흙 바닥 · 석재 포장 · 기단석 · 벽돌 열 · 유리난간 H1.2 · 스테인리스 손스침 · 측벽 상단 LED 띠
      const NS=96;
      for(let i=0;i<NS;i++){const t0=i/NS*PI*2,t1=(i+1)/NS*PI*2,a=E(t0),b=E(t1),m=E((t0+t1)/2),inw=[cx-m[0],0,cz-m[1]];
        const mo=E((t0+t1)/2,.05);if(!inWG(mo[0],mo[1]))qd('pitW',[a[0],-1.2,a[1]],[b[0],-1.2,b[1]],[b[0],0,b[1]],[a[0],0,a[1]],inw,{dens:4});
        const a2=E(t0,-.025),b2=E(t1,-.025);qd('ledW',[a2[0],-.11,a2[1]],[b2[0],-.11,b2[1]],[b2[0],-.07,b2[1]],[a2[0],-.07,a2[1]],inw,{unlit:true});
        const a3=E(t0,.06),b3=E(t1,.06);qd('glass',[a3[0],.03,a3[1]],[b3[0],.03,b3[1]],[b3[0],1.17,b3[1]],[a3[0],1.17,a3[1]],inw,{unlit:true,two:true});}
      for(let i=0;i<NS;i++){const t0=i/NS*PI*2,t1=(i+1)/NS*PI*2,a=E(t0,.03),b=E(t1,.03),c=E(t1,.09),d=E(t0,.09);qd('xWall',[a[0],.035,a[1]],[b[0],.035,b[1]],[c[0],.035,c[1]],[d[0],.035,d[1]],[0,1,0],{dens:2})}
      pipe('rail',[...Array(NS+1)].map((_,i)=>{const p=E(i/NS*PI*2,.06);return[p[0],1.2,p[1]]}),.025,0,{seg:10});
      for(let i=0;i<24;i++){const p=E(i/24*PI*2,.06);g.cyl('rail',[p[0],.03,p[1]],[p[0],1.18,p[1]],.012,.012,{seg:8})}
      // v18: 바닥 매립 LED 줄(평면 p.67 점선) — 유리난간 밖 0.15 m, 폭 30 mm, 바닥유리 구간 제외
      for(let i=0;i<NS*2;i++){const t0=i/NS/2*PI*2,t1=(i+1)/NS/2*PI*2,m=E((t0+t1)/2,.15);if(inWG(m[0],m[1]))continue;const a=E(t0,.135),b=E(t1,.135),c=E(t1,.165),d=E(t0,.165);qd('ledW',[a[0],.006,a[1]],[b[0],.006,b[1]],[c[0],.006,c[1]],[d[0],.006,d[1]],[0,1,0],{unlit:true})}
      {const bp=[[cx,-1.2,cz]],bt=[];for(let i=0;i<NS;i++){const p=E(i/NS*PI*2);bp.push([p[0],-1.2,p[1]])}for(let i=0;i<NS;i++)bt.push([0,1+i,1+(i+1)%NS]);pg('earth',bp,bt,[0,1,0],{dens:5})}
      // 단면 p.72: 오픈부 안 유구층 — 둘레 골(간접조명 · 마사토, −1.2)만 남기고 안쪽은 흙 −0.75 위로 석단이 −0.2 까지 올라온다
      {const fp=[[cx,-.75,cz]],ft=[];for(let i=0;i<NS;i++){const p=E(i/NS*PI*2,-1.0);fp.push([p[0],-.75,p[1]])}for(let i=0;i<NS;i++)ft.push([0,1+i,1+(i+1)%NS]);pg('earth',fp,ft,[0,1,0],{dens:5});for(let i=0;i<NS;i++){const t0=i/NS*PI*2,t1=(i+1)/NS*PI*2,a=E(t0,-1.0),b=E(t1,-1.0),m=E((t0+t1)/2,-1.0);qd('earth',[a[0],-1.2,a[1]],[b[0],-1.2,b[1]],[b[0],-.75,b[1]],[a[0],-.75,a[1]],[m[0]-cx,0,m[1]-cz],{dens:3})}}
      // 유구: 석재 포장 무리(옛 길 바닥) · 기단석 줄 · 벽돌 열 — 단순 형태만
      {const R=K.R,inE=(x,z,m=1.15)=>inEl(x,z,ea-m,eb-m);
        // 1217d: 투시도1 · 평면 '바닥유구'(격자 해치) — 흙바닥 위로 0.45~0.6 m 올라온 석단 덩어리(가장자리 들쭉날쭉)
        for(let x=9.75;x<14.8;x+=.6)for(let z=25.3;z<32.9;z+=.6){if(!inEl(x,z,ea-1.15,eb-1.15))continue;const edge=!inEl(x,z,ea-1.6,eb-1.6)||x>14.2||z<25.9||z>32.3;if(edge&&R()<.35)continue;const h=.5+R()*.1-(edge?.12:0);g.box(R()<.5?'stA':'stB',[x,-.75+h/2,z],[.6,h,.6],{dens:3})}
        for(let gx=cx+.9;gx<cx+5.4;gx+=.42)for(let gz=cz-3.6;gz<cz+3.8;gz+=.36){const x=gx+(R()-.5)*.06,z=gz+(R()-.5)*.06;if(!inE(x,z)||R()<.45)continue;const h=.05+R()*.05;g.box(R()<.5?'stA':'stB',[x,-.75+h/2,z],[.36+R()*.05,h,.3+R()*.04],{ry:(R()-.5)*.16,dens:3})}
        for(const[x0,z0,x1,z1]of[[cx+1.2,cz-4.2,cx+1.2,cz+4.3],[cx+1.2,cz-.6,cx+5.3,cz-.6],[cx+3.6,cz-3.4,cx+3.6,cz+3.0]]){const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L/.7);for(let k=0;k<n;k++){const t=(k+.5)/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;if(!inE(x,z,1.15))continue;const h=.18+R()*.12;g.box(R()<.6?'stC':'stB',[x,-.75+h/2,z],[x1!==x0?.62:.5,h,x1!==x0?.5:.62],{ry:(R()-.5)*.1,dens:3})}}
        for(let k=0;k<9;k++){const x=cx+2.0+k*.28,z=cz+2.4;if(inE(x,z))g.box('brk',[x,-.67,z],[.24,.16,.11],{dens:3})}
        for(const[x,z,s]of[[cx-2.6,cz+2.9,.9],[cx+4.4,cz+1.5,.7],[cx-.8,cz-4.3,.8]])if(inE(x,z,1.15))g.box('stC',[x,-.75+s*.2,z],[s,s*.4,s*.7],{ry:R(),dens:3})}
      // 타원 충돌(띠)
      for(let z=cz-ea-.2;z<cz+ea+.2;z+=.45){let a=1e9,b=-1e9;for(const zz of[z,z+.15,z+.3,z+.45])for(let x=cx-8;x<cx+8;x+=.05)if(inEl(x,zz,ea+.1,eb+.1)){a=Math.min(a,x);b=Math.max(b,x)}if(b>a)solid(a,b,z,z+.45)}
      // v20(1217 피드백 s11): 흰 벽(0~4.3, 큰보 밑 +4.34 에 맞춤) + 그 위 검정(4.3~4.7) — 큰보가 흰 벽을 뚫고 지나가 보이던 것 해소 — SKP 벽 안쪽면 1 cm 앞
      for(const[a,b,c,d]of COLS)bx('xBlk',a-.012,b+.012,H,SL-.004,c-.012,d+.012,{skip:'y+y-',dens:2});   // v20: 전시실 기둥도 4.3 위는 검정
      const band=(f,a,b,c,n)=>{f('xWall',a,b,0,H,c,n,{dens:4});if(SL-H>.01)f('xBlk',a,b,H,SL,c,n,{dens:2})};
      band(wx,RZ0,RZ1,RX0+.01,1);   // 서 · 남벽 마감 라이닝은 A-260(8") 대로 평평하게 — 구조벽 · 기둥은 그 뒤 그대로
      band(wx,20.91,RZ1,RX1-.01,-1);band(wz,RX0,RX1,RZ1-.01,-1);band(wz,RX0,16.06,RZ0+.01,1);
      band(wz,27.58,27.91,20.89,1);
      // v20: 라이닝 없이 SKP 벽이 그대로 보이던 돌출부(북벽 x8.29~9.96 · 인트로 개구 서쪽 x16.06~16.86 · 북동 모서리) 4.3 위도 검정
      wz('xBlk',8.29,9.96,H,SL,20.495,1,{dens:2});wx('xBlk',20.23,20.5,H,SL,8.285,-1,{dens:2});wx('xBlk',20.23,20.5,H,SL,9.965,1,{dens:2});
      wz('xBlk',16.06,16.86,H,SL,20.875,1,{dens:2});wx('xBlk',20.23,20.88,H,SL,16.055,-1,{dens:2});wx('xBlk',20.72,20.88,H,SL,16.865,1,{dens:2});wz('xBlk',27.9,28.51,H,SL,20.905,1,{dens:2});wz('xWall',26.54,27.58,2.2,H,20.89,1,{dens:4});if(SL-H>.01)wz('xBlk',26.54,27.58,H,SL,20.89,1,{dens:2});
      // 인트로(전시 출입부): 남벽 뒷면 · 사무실 칸막이 · 북벽 색 칸 3개(민자 화이트, 깊이 0.3 유지)
      band(wz,19.95,23.76,20.72,-1);band(wx,16.93,19.68,24.18,-1);
      // v18 B: 모빌리티 스테이션 → 방 안 북벽 동쪽(인트로 개구 x19.95 ~ 사무실 문 26.54) 덧벽 깊이 0.55(면 z 21.44) · 4.7 까지, 니치 3칸 1.6×2.6 민자 화이트 · 기둥(23.76~24.96)은 덧벽 속
      const FZ=21.44,NB=20.9,NH=2.6,nich=[[20.55,22.15],[22.6,24.2],[24.65,26.25]];
      {bx('xWall',19.95,26.54,0,H,20.73,FZ,{skip:'z-y+y-',dens:14});   // v20h(1217 피드백): 니치 3칸 메움 → 움푹 없는 민자벽(면 z 21.44), 프로젝션 면으로 씀
        if(SL-H>.01)bx('xBlk',19.95,26.54,H,SL,20.73,FZ,{skip:'z-y+',dens:2});   // v20: 스테이션 덧벽도 4.3 까지 흰색, 위는 검정 덩어리solid(19.9,26.6,20.6,FZ+.02);
        band(wz,16.86,23.76,15.87,1);   // 인트로 북벽: 니치 뺌 → 평평한 민자 벽
        // 칸마다 모빌리티 1대(캐릭터 조형 없이 둥근 1~2인승 차체 · 무광 아이보리, L1.4 · W0.9 · H0.9)
        Object.assign(MATS,{mobW:{c:'#efebe2',r:.75},mobD:{c:'#3a3a3c',r:.6}});
        // 1217f v18: 레퍼런스(mobility_ref) 3종 — 바닥에 낮은 둥근 욕조형 차체(캐릭터 색 무광) · 앞뒤 2인 짙은 회색 쿠션 시트 · SST 손잡이 레일 · 바퀴 숨김
        //   파랑 = 파랑 공룡 목 · 머리 + 노란 등지느러미 + 꼬리 / 분홍 = 앞면 분홍 몬스터 얼굴(눈 · 송곳니 · 붉은 코 · 민트 귀) + 날개 / 초록 = 뒤 끝에 초록 공룡(흰 배 · 송곳니 · 뿔, H≈1.1)
        // v20c(1217 피드백 s16 · 레퍼런스 mobility): 앞뒤 2인(어른 + 아이) 탠덤 라이드온 — 길이 1.8 · 폭 0.75 · 차체 높이 0.45(바닥 틈 0.15 는 스커트로 가림) · 앞 큰 캐릭터 머리(위 ≈ 1.0) · 뒤 꼬리 · 유광 파스텔 플라스틱
        //   하늘색 용(노란 가시 · 꼬리) / 분홍 둥근 몬스터(작은 날개 · 민트 뿔) / 민트 공룡(흰 배 · 흰 뿔) — 해치 · 소울프렌즈 느낌의 단순 · 귀여운 형태(구 · 캡슐 · 둥근 상자만)
        Object.assign(MATS,{mobB:{c:'#86cdf2',r:.26},mobBs:{c:'#c4e9fb',r:.28},mobY:{c:'#ffd23f',r:.3},mobP:{c:'#f7a2cb',r:.26},mobPl:{c:'#ffd3e8',r:.3},mobMint:{c:'#7fded0',r:.28},
          mobG:{c:'#9fe3be',r:.26},mobGd:{c:'#5fbf96',r:.3},mobWh:{c:'#fbfaf6',r:.22},mobK:{c:'#19191c',r:.12},mobBl:{c:'#ff8fae',r:.45},mobSeat:{c:'#5d626d',r:.75,tex:'fab'},mobChr:{c:'#eceef0',r:.07,m:1}});
        const sgp=(x,e)=>Math.sign(x)*Math.abs(x)**e;
        // v20d(1217 피드백 · 레퍼런스 사진): 모빌리티 3대는 블렌더 GLB(out/mob/mob_<type>.glb — TripoSG 공식 캐릭터 + 해치 v2 + SDF 한 덩어리 차체)로 화면에 그린다.
        //   여기서는 자리 기록(meta.mob) + 굽기용 그림자 대역(mobHid, 화면에 안 보임) + 걷기 충돌만
        Object.assign(MATS,{mobHid:{c:'#a4a8ad',r:.5,hid:1}});
        const mob=(x,z,d,type)=>{const nd=[-d[1],d[0]],P=(f,s,y)=>[x+d[0]*f+nd[0]*s,y,z+d[1]*f+nd[1]*s];
          (g.mob??=[]).push({type,x:+x.toFixed(4),z:+z.toFixed(4),d:d.map(v=>+v.toFixed(6))});
          const rell=(m,f,s,y,R,e=1)=>{const c=P(f,s,y),nu=20,nv=10;g.patch(m,[...Array(nu+1)].map((_,i)=>i/nu),[...Array(nv+1)].map((_,i)=>i/nv),(u,v)=>{const A=u*PI*2,B=(v-.5)*PI*.999,a=R[0]*sgp(Math.cos(B),e)*sgp(Math.cos(A),e),yy=R[1]*sgp(Math.sin(B),e),b=R[2]*sgp(Math.cos(B),e)*sgp(Math.sin(A),e);
              const ln=[sgp(a/R[0],2/e-1)/R[0],sgp(yy/R[1],2/e-1)/R[1],sgp(b/R[2],2/e-1)/R[2]],l=Math.hypot(...ln)||1;return{p:[c[0]+nd[0]*a+d[0]*b,c[1]+yy,c[2]+nd[1]*a+d[1]*b],n:[(nd[0]*ln[0]+d[0]*ln[2])/l,ln[1]/l,(nd[1]*ln[0]+d[1]*ln[2])/l]}},PI*2*Math.max(R[0],R[2]),PI*R[1],{dens:3})};
          const E={blue:[-1.23,.98,.9],pink:[-.92,1.09,.5],green:[-1.15,.89,.56]}[type];
          rell('mobHid',(E[2]-.9)/2,0,.25,[.35,.21,(E[2]+.9)/2-.03],.4);
          for(const xs of[.14,-.46])rell('mobHid',xs-.2,0,.55,[.3,.22,.04],.4);
          if(type==='blue'){rell('mobHid',.68,0,.86,[.24,.26,.27]);rell('mobHid',-1.0,0,.5,[.09,.22,.14])}
          if(type==='pink')rell('mobHid',.62,0,.52,[.34,.5,.28]);
          if(type==='green'){rell('mobHid',.66,0,.58,[.26,.53,.22]);rell('mobHid',-.95,0,.38,[.1,.1,.18])}
          const cs=[P(E[1]+.02,-.45,0),P(E[1]+.02,.45,0),P(E[0]-.02,-.45,0),P(E[0]-.02,.45,0)];solid(Math.min(...cs.map(p=>p[0])),Math.max(...cs.map(p=>p[0])),Math.min(...cs.map(p=>p[2])),Math.max(...cs.map(p=>p[2])))};
        // v19(s7): 모빌리티는 3대만 — 주차 2대(분홍 몬스터 · 초록 공룡, 니치 가운데 · 동쪽), 서쪽 니치는 비움(주행 중인 파랑이 나간 칸)
        {const run=(t,a,type)=>{const p=E(t,1.3),q=E(t+.01,1.3),l=Math.hypot(q[0]-p[0],q[1]-p[1]),d=[(q[0]-p[0])/l,(q[1]-p[1])/l];mob(p[0],p[1],[d[0]*Math.cos(a)-d[1]*Math.sin(a),d[0]*Math.sin(a)+d[1]*Math.cos(a)],type)};
          run(4.17,.08,'pink');run(6.24,.1,'green')}   // v20h(1217 피드백): 주차 없음 → 3대 모두 주행 — 분홍 = 유구 북쪽, 초록 = 동쪽(사용자 표시 자리), 파랑과 같은 방향
        {const t=PI*.97,p=E(t,1.3),q=E(t+.01,1.3),l=Math.hypot(q[0]-p[0],q[1]-p[1]),a=.21,d=[(q[0]-p[0])/l,(q[1]-p[1])/l];mob(p[0],p[1],[d[0]*Math.cos(a)-d[1]*Math.sin(a),d[0]*Math.sin(a)+d[1]*Math.cos(a)],'blue')}   // 주행 1대(파랑 공룡): 타원 둘레 주행로 위, 진행 방향에서 12° 핸들 꺾은 자세
        solid(16.8,23.8,15.6,15.95)}
      // ───── v20d(1217 피드백 s15): 매단 라이트박스 사인 삭제(라이팅 삭제). 복도 쪽 입구 왼쪽 벽(개구 북쪽 판, x 16.06 서향면 · z 15.86~16.93)에 스카시 타이틀 — 진회색 돌출 글자 2 cm(동대문역사문화공원처럼 톤온톤), 오른쪽 맞춤(목업처럼 개구 쪽)
      //   글자 기하 = build/text3d.json(블렌더 text3d.py: 맑은 고딕 굵게/보통/얇게 → 앞면 삼각형 + 옆면 외곽 루프)
      {const T3=JSON.parse(fs.readFileSync(new URL('./text3d.json',import.meta.url),'utf8')),Y=[0,1,0];
        Object.assign(MATS,{skasi:{c:'#8e9093',r:.5},infTxK:{c:'#8e9093',r:.5},infTxG:{c:'#a5a7aa',r:.5},infW:{c:'#f6f6f3',r:.3},tvK:{c:'#151618',r:.3},ledStrip:{c:'#fff1dc',glow:2.4},ledWash:{c:'#ffe9c8',wash:1}});
        // key: 글자, p: 기준선 왼쪽 점, N: 바깥 법선(벽에서 나오는 쪽), s: 배율, d: 돌출
        const txt3d=(key,m,p,N,s,d,o={})=>{const t=T3[key],U=V.cross(Y,N),at=(q,dd)=>V.add(V.add(p,V.add(V.mul(U,q[0]*s),V.mul(Y,q[1]*s))),V.mul(N,dd));
          pg(m,t.pts.map(q=>at(q,d)),t.tris,N,{dens:o.dens??80});
          for(const L of t.loops){const n=L.length,Q=L.map(i=>t.pts[i]),en=Q.map((a,i)=>{const b=Q[(i+1)%n],tx=b[0]-a[0],ty=b[1]-a[1],l=Math.hypot(tx,ty)||1;return[ty/l,-tx/l]});
            let per=0;for(let i=0;i<n;i++){const b=Q[(i+1)%n];per+=Math.hypot(b[0]-Q[i][0],b[1]-Q[i][1])*s}
            g.patch(m,[...Array(n+1)].map((_,i)=>i/n),[0,1],(u,v)=>{const i=Math.round(u*n)%n,a=en[(i+n-1)%n],b=en[i],nx=a[0]+b[0],ny=a[1]+b[1],l=Math.hypot(nx,ny)||1;return{p:at(Q[i],v*d),n:V.norm(V.add(V.mul(U,nx/l),V.mul(Y,ny/l)))}},per,d,{dens:o.sdens??24})}
          return t.w*s};
        // 스카시: 판 오른쪽 끝(개구 쪽) z 16.84 에 맞춤 · 위 2.2
        const SN=[-1,0,0],XS=16.034,ZR=16.84;   // 복도 쪽 SKP 마감면 = x 16.034
        wx('skp:벽체_통합_밝은회색~n',15.88,16.92,1.45,2.35,XS-.0015,-1,{dens:120});   // 글자 그림자 받는 고밀도 덧판(같은 흰 회색)
        for(const[k,s,y,d]of[['sk1906',1,2.0,.02],['skHist',.16/.17,1.755,.02],['skArc',1,1.625,.012]]){const w=T3[k].w*s;txt3d(k,'skasi',[XS-.0025,y,ZR-w],SN,s,d)}
        // ───── v20d(s15 · 사용자 평면 표시): INFORMATION — 인트로 동쪽, 기존 뒷벽 구조(기둥 23.76~) 앞에 새 흰 벽 3.6 m(x 23.5~23.62, 남북 벽에서 벽까지) ·
        //   그 앞 벽에서 벽까지 꽉 찬 흰 데스크(x 21.3~21.9, 높이 1.04) — 방문객은 데스크 서쪽(개구 ~ 전시실 사이 4.4 m)으로 지나 전시실로. 직원 쪽 1.6 m
        const Z0=15.88,Z1=20.71,ZL=Z1-Z0,ZC=(Z0+Z1)/2,WX=23.5,DX0=21.3,DX1=21.9;
        bx('xWall',WX,WX+.12,0,3.6,Z0,Z1,{dens:14,skip:'z-z+'});
        {const sE=.7,wE=T3.infEN.w*sE;txt3d('infEN','infTxK',[WX-.001,3.0,ZC-wE/2],SN,sE,.006,{dens:60})}   // v20e: 「안내」 삭제 · INFORMATION 만 가운데 · 70% · 회색
        // 세로형 55" TV 3대(0.72 × 1.25, 1.4~2.65) — 검정 슬림 프레임 + 밝은 회색 안내 화면(가상 내용)
        [ZC-1.45,ZC,ZC+1.45].forEach((zc,i)=>{bx('tvK',WX-.045,WX,1.4,2.65,zc-.36,zc+.36,{r:.006,dens:8});
          const M=label('infTv'+i,{w:.69,h:1.22,ui:i+1,glow:.92});g.quad(M,[WX-.0465,1.415,zc-.345],[0,0,.69],[0,1.22,0],{unlit:true,uvn:1})});
        // 데스크: 0.08 들어간 걸레받이(높이 0.1) 위 몸체 · 상판 · 직원 쪽 낮은 작업 선반
        bx('infW',DX0+.08,DX1-.04,0,.1,Z0+.02,Z1-.02,{dens:8});
        bx('infW',DX0,DX1,.1,1.0,Z0,Z1,{r:.02,dens:12});
        bx('infW',DX0-.03,DX1+.02,1.0,1.04,Z0,Z1,{r:.01,dens:10});
        bx('infW',DX1,DX1+.42,.72,.75,Z0+.02,Z1-.02,{r:.008,dens:8});bx('infW',DX1+.38,DX1+.41,0,.72,Z0+.02,Z1-.02,{dens:6});
        // 데스크 아래 간접광: 몸체 밑면 앞쪽 LED 띠(발광) + 바닥에 번지는 빛(덧칠 판) — 실제 광원 없음
        g.quad('ledStrip',[DX0+.012,.097,Z0+.04],[.03,0,0],[0,0,ZL-.08],{unlit:true});
        g.quad('ledWash',[DX0+.08,.007,Z0+.02],[-.75,0,0],[0,0,ZL-.04],{unlit:true,uvn:1});
        // 데스크 앞면 작은 안내 글자 3개(회색) — 레퍼런스처럼 간격 두고
        [['lab1',1/6],['lab2',1/2],['lab3',5/6]].forEach(([k,f])=>{const w=T3[k].w;txt3d(k,'infTxG',[DX0-.001,.84,Z0+ZL*f-w/2],SN,1,.0025,{dens:60,sdens:8})});
        solid(DX0-.05,DX1+.45,15.6,Z1+.05);solid(DX1+.4,WX+.15,15.6,Z1+.05)}
      // ───── v20c(s16): 4면 빔프로젝션 — 레이저 16:9 · 영상 높이 4.3 → 폭 ≈ 7.6 · 겹침 15 % 이상. 북 5 · 남 5 · 서 3 · 동 3 = 16대.
      //   천장 슬래브(4.7)에서 짧은 행거 파이프로 내려 4.08~4.26(최저 ≈ 4.03), 벽 쪽으로 약 10° 숙여 겨눔. 큰보(x 4.61 … 24.36) 밑은 피함. 보기용 상자 · 렌즈만(빛 없음)
      {Object.assign(MATS,{prjW:{c:'#eeeeec',r:.35},prjK:{c:'#202022',r:.45,m:.3},prjL:{c:'#0b1116',r:.05,m:.4},prjR:{c:'#55595e',r:.3,m:.8}});
        const prj=(x,z,ax,az)=>{const ry=Math.atan2(ax,az),rx=.18,cs=Math.cos(ry),sn=Math.sin(ry),cx2=Math.cos(rx),sx=Math.sin(rx),C=[x,4.165,z];
          const W=p=>{const y=p[1]*cx2-p[2]*sx,zz=p[1]*sx+p[2]*cx2;return[C[0]+p[0]*cs+zz*sn,C[1]+y,C[2]-p[0]*sn+zz*cs]},F=V.sub(W([0,0,1]),C);
          g.box('prjW',C,[.46,.16,.52],{ry,rx,r:.03,dens:6});
          g.box('prjK',W([0,.083,-.02]),[.3,.008,.3],{ry,rx,dens:3});
          g.cyl('prjR',W([.09,-.01,.26]),W([.09,-.01,.3]),.055,.052,{seg:20});g.disc('prjL',W([.09,-.01,.301]),.046,F,{seg:20});
          g.disc('prjK',W([-.08,0,.2601]),.05,F,{seg:16});
          g.cyl('prjK',[x,4.235,z],[x,SL,z],.022,.022,{seg:10});g.cyl('prjK',[x,SL-.012,z],[x,SL,z],.07,.07,{seg:16})};
        const XN=[5.09,9.99,14.9,19.8,24.81],ZW=[24.02,27.86,31.7];
        for(const x of XN){prj(x,24.4,0,-1);prj(x,31.3,0,1)}
        for(const z of ZW){prj(6.79,z,-1,0);prj(23.01,z,1,0)}}
      // 걷기 충돌: 북벽(Y3) · 인트로 남벽 · 사무실 칸막이
      // ───── 1217d 투시도1 · 2 / 평면 p.67 공간 구조(콘텐츠 없이 형태 · 마감만) ─────
      {Object.assign(MATS,{xSeat:{c:'#ecebe7',r:.85},jnt:{c:'#b9b8b3',r:.7}});
        // (1) 유구 오픈부 안쪽 흰 벤치형 단: 유리난간 바로 안쪽에서 한 단 내려간 링(윗면 −0.45, 폭 0.73)
        for(let i=0;i<NS;i++){const t0=i/NS*PI*2,t1=(i+1)/NS*PI*2,m=E((t0+t1)/2);{const mo=E((t0+t1)/2,.05);if(inWG(mo[0],mo[1]))continue}const a=E(t0,-.02),b=E(t1,-.02),c=E(t1,-.62),d=E(t0,-.62),inw=[cx-m[0],0,cz-m[1]];
          qd('xSeat',[a[0],-.25,a[1]],[b[0],-.25,b[1]],[c[0],-.25,c[1]],[d[0],-.25,d[1]],[0,1,0],{dens:4});qd('xSeat',[d[0],-1.2,d[1]],[c[0],-1.2,c[1]],[c[0],-.25,c[1]],[d[0],-.25,d[1]],inw,{dens:4})}
      }

      // KBS 건축부재 v19b: 보고서 p.41 투시도(p42_zoom) · p.28 평면 — 남벽: 녹슨 철골 부재 묶음 1 / 서벽 남쪽 끝: 검은 파이프 기둥 · E자 브래킷 · 녹슨 ㄱ형강 / 그 북쪽: 깨진 L자 콘크리트
      {Object.assign(MATS,{kR1:{c:'#6a3420',r:.85},kR2:{c:'#5a2e1e',r:.85},kR3:{c:'#7a3b22',r:.85},kBk:{c:'#2a2522',r:.7,m:.2},kHole:{c:'#140d0a',r:.9},kPaint:{c:'#e8e4dc',r:.8},kConc:{c:'#b5afa6',r:.97,tex:'mortar'},kStone:{c:'#a9a49c',r:.9}});
        const WF={w:1.30,s:35.49},KW=(wl,Y,U,d)=>wl==='w'?[WF.w+d,Y,U]:[U,Y,WF.s-d],RY=wl=>wl==='w'?0:PI/2;
        const seg=(wl,m,A,B,w,dep,d)=>{const Lx=Math.hypot(B[0]-A[0],B[1]-A[1]);g.box(m,KW(wl,(A[0]+B[0])/2,(A[1]+B[1])/2,d),[dep,w,Lx],{rx:Math.atan2(-(B[0]-A[0]),B[1]-A[1]),ry:RY(wl),dens:2})};
        const brk=(wl,Y,U,d)=>g.box('kBk',KW(wl,Y,U,d/2),[d,.08,.08],{ry:RY(wl),dens:1});
        const lerp=(A,B,t)=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t];
        // ── A. 남벽(z 35.49) 녹슨 묶음 x 4.8~8.7, 높이 0.7~2.2, 벽에서 0.1
        {const W='s',R=K.R;
          // 위: 납작한 판형 보(볼트 구멍 줄 · 끝 불규칙) — 3토막 두 톤으로 이어 얼룩
          const tA=[2.02,4.75],tB=[2.12,8.65];for(let k=0;k<3;k++)seg(W,k%2?'kR2':'kR1',lerp(tA,tB,k/3),lerp(tA,tB,(k+1)/3),.24,.035,.12);
          seg(W,'kR3',[1.9,4.75],[2.12,4.75+.16],.1,.035,.12);seg(W,'kR2',[2.2,8.65],[2.0,8.85],.13,.035,.12);   // 찢긴 끝
          for(let k=0;k<14;k++){const p=lerp(tA,tB,.05+k*.065);g.box('kHole',KW(W,p[0]+.04,p[1],.143),[.006,.035,.035],{ry:PI/2,dens:1})}
          // 아래: 긴 ㄷ형강(웨브 + 위아래 플랜지) · 동쪽 끝이 휘어 내려감
          const cA=[.82,4.65],cB=[.98,8.05],cC=[.72,8.75];for(const[a,b,m]of[[cA,cB,'kR2'],[cB,cC,'kR1']]){seg(W,m,a,b,.2,.025,.12);for(const v of[-.1,.1])seg(W,m,[a[0]+v,a[1]],[b[0]+v,b[1]],.018,.11,.17)}
          // 사다리 세로 짧은 형강 3
          for(const u of[5.3,6.75,8.2]){const y0=.86+(u-4.65)*.047,y1=2.02+(u-4.75)*.026;seg(W,'kR1',[y0,u],[y1,u+.02],.08,.025,.16);seg(W,'kR2',[y0,u+.04],[y1,u+.06],.025,.08,.2)}
          // 흰 페인트 벗겨진 사선 판 + 녹 얼룩
          const pA=[.78,5.0],pB=[2.05,6.35];seg(W,'kPaint',pA,pB,.2,.022,.24);for(const t of[.18,.42,.66,.85])seg(W,'kR3',lerp(pA,pB,t),lerp(pA,pB,t+.06+R()*.05),.08+R()*.08,.006,.253);
          // 녹슨 꺾인 보(H 근사) + 거싯 판 3
          const bA=[1.0,6.0],bB=[1.62,7.45],bC=[1.86,8.35];for(const[a,b]of[[bA,bB],[bB,bC]]){seg(W,'kR1',a,b,.16,.02,.3);for(const v of[-.08,.08])seg(W,'kR2',[a[0]+v,a[1]],[b[0]+v,b[1]],.016,.1,.3)}
          for(const[t,s]of[[.25,.2],[.7,.16],[1.0,.22]]){const p=t<1?lerp(bA,bB,t):bB;g.box('kR3',KW(W,p[0]+.13,p[1],.3),[.012,s,s],{rx:.6,ry:PI/2,dens:1})}
          for(const[y,u]of[[1.95,5.3],[1.95,8.2],[.9,5.3],[.95,8.2]])brk(W,y,u,.1)}
        // ── B. 서벽(x 1.30) 남쪽 끝: 검은 파이프 기둥 · E자 브래킷 · 녹슨 ㄱ형강
        {const W='w';
          g.cyl('kBk',KW(W,.55,34.75,.2),KW(W,1.0,34.62,.2),.055,.055,{seg:12});g.cyl('kBk',KW(W,1.0,34.62,.2),KW(W,2.55,34.62,.2),.055,.055,{seg:12});   // 아래 끝 꺾임
          g.box('kBk',KW(W,1.55,34.62,.2),[.13,.06,.13],{dens:1});g.box('kBk',KW(W,2.68,34.62,.2),[.3,.26,.3],{dens:2});brk(W,2.2,34.62,.14);brk(W,1.2,34.62,.14);   // 이음 · 상자 머리
          // E자 검은 브래킷 0.9 × 0.6, 높이 1.6~2.2(플랜지 겹)
          {const u0=33.1,u1=33.95,y0=1.62,y1=2.2;seg(W,'kBk',[y0,u1],[y1,u1],.07,.14,.17);for(const[y,l]of[[y1-.035,0],[y0+.035,0],[(y0+y1)/2,.2]])seg(W,'kBk',[y,u0+l],[y,u1],.05,.14,.17);for(const y of[y1-.1,y0+.1])seg(W,'kBk',[y,u0+.12],[y,u1],.03,.06,.26);brk(W,(y0+y1)/2,u1-.05,.1)}
          // 녹슨 ㄱ형강 1.2 m, 살짝 기울어짐
          seg(W,'kR1',[1.22,33.0],[1.0,34.15],.09,.012,.16);seg(W,'kR2',[1.22-.045,33.0],[1.0-.045,34.15],.012,.09,.2);brk(W,1.12,33.55,.1)}
        // ── C. 깨진 L자 콘크리트(서벽 z 29.3~31.2): 세로 기둥 토막 + 벽 따라 북쪽으로 뻗은 깨진 슬래브 + 녹슨 철근 + 둥근 돌
        {const R=K.R,X=1.30;
          g.box('kConc',[X+.19,.95,30.98],[.35,1.9,.4],{dens:3});g.box('kConc',[X+.2,1.55,31.02],[.3,.42,.36],{ry:.08,rx:.05,dens:2});g.box('kConc',[X+.17,.3,30.92],[.32,.5,.44],{ry:-.06,dens:2});
          g.box('kConc',[X+.25,1.78,30.25],[.5,.25,1.35],{rx:.02,dens:3});g.box('kConc',[X+.22,1.74,29.55],[.44,.2,.38],{ry:.18,rx:-.12,dens:2});g.box('kConc',[X+.3,1.82,29.75],[.3,.16,.26],{ry:-.3,rx:.2,dens:2});g.box('kConc',[X+.36,1.7,30.6],[.2,.12,.5],{ry:.15,dens:2});
          for(let k=0;k<12;k++){const top=k<7,z=top?29.42+R()*.08:30.8+R()*.4,y=top?1.65+R()*.22:(k%2?1.62:.1+R()*.2),x=X+.08+R()*.38,a=[x,y,z],b=[x+(R()-.5)*.25,y+(top?(R()-.3)*.2:-.15-R()*.15),z+(top?-.12-R()*.18:(R()-.5)*.3)],c=[b[0]+(R()-.5)*.12,b[1]-.06-R()*.1,b[2]+(top?-.05:.0)];g.cyl('kR2',a,b,.0075,.0075,{seg:5});g.cyl('kR3',b,c,.0075,.0075,{seg:5})}
          g.ell('kStone',[X+.27,2.02,30.0],[.17,.14,.15],{seg:12,nv:8})}
        solid(1.29,1.65,32.9,35.5);solid(1.29,8.9,35.15,35.5);solid(1.29,1.85,29.2,31.25)}
      solid(19.9,28.7,20.6,21.0);solid(24.1,28.7,15.7,21.0);solid(16.0,16.9,19.6,20.95)}
    // 오픈 천장(블랙): 1F 슬래브 밑면 · 철골 큰보(남북, X 그리드 3,950 간격 H-700) · 작은보(동서 Y2C · Y2B · Y2, H-450) · 트랙 레일 3,600
    {const hb=(x,z0,z1,d,w)=>{bx('xBlkS',x-.008,x+.008,SL-d,SL,z0,z1,{dens:2});bx('xBlkS',x-w/2,x+w/2,SL-d,SL-d+.025,z0,z1,{dens:2})};
      const hbz=(z,x0,x1,d,w)=>{bx('xBlkS',x0,x1,SL-d,SL,z-.008,z+.008,{dens:2});bx('xBlkS',x0,x1,SL-d,SL-d+.025,z-w/2,z+w/2,{dens:2})};
      g.quad('xBlk',[1.29,SL,15.86],[27.22,0,0],[0,0,35.5-15.86],{dens:2});
      // v19: 노출 철골보 — 구조평면도 S-205(지상1층 구조평면도, N_S-201~209 5쪽): X1B·X1D·X2B = B14, X1C = EG4, X2 = EG1, X2C = EG3, X3 = G19 (모두 H-912×302, 남북 방향), Y2C·Y2 = B2(H-294×200, 동서)
      //   1F SL = B1 FL+5.4, 데크 약 0.15 → 큰보 밑 ≈ +4.34: 단열재 평천장(4.7) 아래로 0.36 m 내려온 검은 보. B2(밑 ≈ +4.96)는 단열재 속이라 안 보임
      for(const x of[4.61,8.56,12.51,16.46,20.41,24.36,28.31]){const a=x>19.9&&x<26.6?21.44:20.23;bx('xBlk',x-.151,Math.min(x+.151,28.5),4.34,SL-.005,a,35.49,{skip:'y+',dens:2})}

      // 덕트(검정 도장) 한 줄 — 서벽 따라
      g.cyl('xBlk',[3.0,3.95,21.0],[3.0,3.95,34.6],.25,.25,{seg:20,dens:2});   // 작은보 밑(4.61)보다 낮게 · 벽 앞 0.6~0.9 m 에서 끝
      // 트랙 레일(3,600) + 스폿(보에서 내린 행어)
      const TY=3.6,spot=(x,z,ax,az)=>{g.cyl('trackB',[x,TY-.035,z],[x,TY-.06,z],.012,.012,{seg:8});g.cyl('trackB',[x,TY-.06,z],[x+ax*.06,TY-.2,z+az*.06],.045,.04,{seg:14});g.disc('lampIn',[x+ax*.065,TY-.205,z+az*.065],.034,V.norm([ax*.35,-1,az*.35]),{seg:12,unlit:true})};
      Object.assign(MATS,{trackB:{c:'#161616',r:.4,m:.4}});
      const rail=(x0,z0,x1,z1,ax,az)=>{bx('trackB',Math.min(x0,x1)-.02,Math.max(x0,x1)+.02,TY-.035,TY,Math.min(z0,z1)-.02,Math.max(z0,z1)+.02,{dens:2});const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L/1.6);
        for(let k=0;k<=Math.round(L/2.4);k++){const t=k/Math.round(L/2.4),x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;g.cyl('trackB',[x,TY,z],[x,SL,z],.006,.006,{seg:6})}
        for(let k=0;k<n;k++){const t=(k+.5)/n;spot(x0+(x1-x0)*t,z0+(z1-z0)*t,ax,az)}};
      rail(2.5,22.0,27.3,22.0,0,-1);rail(2.5,34.3,27.3,34.3,0,1);rail(2.5,22.0,2.5,34.3,-1,0);rail(27.3,22.0,27.3,34.3,1,0);   // v18: 북쪽 레일은 스테이션 덧벽(면 21.44) 앞 0.56 m 로rail(4.0,25.0,25.0,25.0,0,.6);rail(4.0,30.8,25.0,30.8,0,-.6);rail(17.4,18.0,23.6,18.0,0,-1);
      // 굽는 빛: 벽 쪽으로 기운 띠 4 + 유구 쪽 띠 2 + 인트로 1 + 유구 안 2
      g.light([2.5,TY-.2,21.6],[0,0,12.5],[.2,0,0],24,[-.55,-.83,0],{zb:[1.2,28.6,15.75,35.6,-1.5,5.2]});g.light([27.1,TY-.2,21.6],[0,0,12.5],[.2,0,0],24,[.55,-.83,0],{zb:[1.2,28.6,15.75,35.6,-1.5,5.2]});
      g.light([2.8,TY-.2,21.8],[24.2,0,0],[0,0,.2],26,[0,-.83,-.55],{zb:[1.2,28.6,15.75,35.6,-1.5,5.2]});g.light([2.8,TY-.2,34.3],[24.2,0,0],[0,0,.2],26,[0,-.83,.55],{zb:[1.2,28.6,15.75,35.6,-1.5,5.2]});
      g.light([4.2,TY-.2,24.9],[20.6,0,0],[0,0,.2],28,[0,-1,0],{zb:[1.2,28.6,15.75,35.6,-1.5,5.2]});g.light([4.2,TY-.2,30.7],[20.6,0,0],[0,0,.2],28,[0,-1,0],{zb:[1.2,28.6,15.75,35.6,-1.5,5.2]});
      g.light([17.4,TY-.2,17.9],[6.2,0,0],[0,0,.2],12,[0,-.85,-.5],{zb:[1.2,28.6,15.75,35.6,-1.5,5.2]});
      g.light([cx-4.5,-.2,cz-3.2],[9,0,0],[0,0,6.4],10,[0,-1,0],{zb:[1.2,28.6,15.75,35.6,-1.5,5.2]})}

    // ───────── ③ 메인홀 줄(X3~X5, 앞 홀에서 동쪽): SKP 벽 · 기둥 · 천장 + 바닥(SKP 폴리머수지몰탈). 천장 빛은 A-704 평판등 자리 근사(굽는 빛 5)
    {for(const x of[30.3,34.3,38.3,42.3,46.3])g.light([x-.5,2.6,11.9],[1,0,0],[0,0,1],45,[0,-1,0],{zb:[28.2,49,8.8,37,-1,5.2]});
      g.light([30.5,2.6,16],[16,0,0],[0,0,13],40,[0,-1,0],{zb:[28.2,49,8.8,37,-1,5.2]})}

    // ───────── ④ 1F 카툰라이브러리(102) — A-263 · A-705 · 마감표: 바닥 THK7.5 카펫타일(독립기둥 주변 이색) · 벽 친환경수성페인트 · 천장 CH 3,500 + 우물천장 3,800 · 600각 평판등 · 다운라이트
    {const F=5.4,CY=F+3.5,CC=F+3.8,dn=6;
      fl('carpet',8.31,24.2,.45,8.6,F+.012,dn);fl('carpet',.14,18.85,8.6,24.6,F+.012,dn);fl('carpet',1.15,8.31,8.56,8.6,F+.012,dn);
      for(const[x,z]of[[16.46,8.43],[8.56,16.33],[16.46,16.33],[8.56,20.28],[16.46,20.28]])fl('carpetD',x-.8,x+.8,z-.8,z+.8,F+.014,dn);
      // 천장: 우물(구멍) 빼고 띠로 나눠 깐다
      const cof=[[11.07,22.36,2.88,6.12],[3.04,15.93,10.72,14.02],[3.04,15.93,18.56,21.85]];
      const ceil=(x0,x1,z0,z1)=>{const H2=cof.filter(c=>c[0]<x1&&c[1]>x0&&c[2]<z1&&c[3]>z0),zs=[...new Set([z0,z1,...H2.flatMap(c=>[Math.max(z0,c[2]),Math.min(z1,c[3])])])].sort((a,b)=>a-b);
        for(let i=0;i<zs.length-1;i++){const a=zs[i],b=zs[i+1],m=(a+b)/2;let x=x0;for(const c of H2.filter(c=>c[2]<m&&c[3]>m).sort((p,q)=>p[0]-q[0])){if(c[0]>x)ce('f1C',x,c[0],a,b,CY,4);x=c[1]}if(x<x1)ce('f1C',x,x1,a,b,CY,4)}};
      ceil(.12,24.2,-.01,8.6);ceil(.12,18.85,8.6,24.6);
      for(const[x0,x1,z0,z1]of cof){ce('f1C',x0,x1,z0,z1,CC,4);wz('f1C',x0,x1,CY,CC,z0,1,{dens:3});wz('f1C',x0,x1,CY,CC,z1,-1,{dens:3});wx('f1C',z0,z1,CY,CC,x0,1,{dens:3});wx('f1C',z0,z1,CY,CC,x1,-1,{dens:3})}
      const pan=y=>(x,z)=>{bx('trim',x-.31,x+.31,y-.012,y,z-.31,z+.31,{skip:'y+'});g.quad('panel',[x-.29,y-.014,z-.29],[.58,0,0],[0,0,.58],{unlit:true})};
      const dlt=(x,z,y,r=.075)=>{g.disc('trim',[x,y-.004,z],r,[0,-1,0],{seg:20});g.disc('panel',[x,y-.006,z],r*.73,[0,-1,0],{seg:20,unlit:true})};
      for(const x of[2.23,4.63,7.01,9.42,11.79,14.17,17.17])for(const z of[9.69,15.04,17.56,22.88])pan(CY)(x,z);
      for(const x of[2.23,17.17])for(const z of[12.37,20.2])pan(CY)(x,z);
      for(const x of[10.77,13.15,15.52,17.93,20.31,22.69])for(const z of[1.8,7.15])pan(CY)(x,z);for(const x of[9.9,23.3])pan(CY)(x,4.5);
      for(const[x0,x1,z0,z1]of cof){const nx=Math.max(2,Math.round((x1-x0)/2.6));for(let i=0;i<nx;i++)for(const z of[z0+(z1-z0)*.3,z0+(z1-z0)*.7])dlt(x0+(x1-x0)*(i+.5)/nx,z,CC,.06)}
      for(const[x,z]of[[2.47,2.69],[6.44,2.69],[2.47,6.66],[6.44,6.66]])dlt(x,z,CY,.09);
      // 굽는 빛(모두 천장면 아래 아래 방향): 우물 3 · 남쪽 띠 3 · 북쪽 2 · 보이드 1
      for(const[x0,x1,z0,z1]of cof)g.light([x0+.3,CC-.05,z0+.3],[x1-x0-.6,0,0],[0,0,z1-z0-.6],6,[0,-1,0],{zb:[-.5,25,-.5,25,5.3,10.5]});
      for(const z of[9.69,16.3,22.88])g.light([1.6,CY-.03,z-.3],[16.2,0,0],[0,0,.6],4,[0,-1,0],{zb:[-.5,25,-.5,25,5.3,10.5]});
      for(const z of[1.8,7.15])g.light([10.4,CY-.03,z-.3],[12.6,0,0],[0,0,.6],3,[0,-1,0],{zb:[-.5,25,-.5,25,5.3,10.5]});
      g.light([1.8,CY-.03,2.0],[5.2,0,0],[0,0,5.2],2.5,[0,-1,0],{zb:[-.5,25,-.5,25,5.3,10.5]});
      // 보이드(계단 위) 난간: 유리 H1.2 + 손스침 — 동쪽(계단 도착 z0.9~2.2 는 열림) · 남쪽
      // 1217e: 1F 보이드 난간 HE-5(A-557 ③): H1,300 · 상부 SST F.B-50×10 · 기둥 F.B-50×12 @1,200 · Ø1.5 SST 와이어넷 · 손스침 Ø38 SST(H≈850) — 헤어라인
      Object.assign(MATS,{sstHL:{c:'#c3c6c8',r:.35,m:.3},wireSST:{c:'#b9bdc0',unlit:1}});
      const gr=(a,b,fix)=>{const L=Math.hypot(b[0]-a[0],b[2]-a[2]),u=[(b[0]-a[0])/L,(b[2]-a[2])/L],ry=Math.atan2(u[0],u[1]),M=t=>[a[0]+(b[0]-a[0])*t,a[2]+(b[2]-a[2])*t];
        {const c0=[a[0],F+.06,a[2]],c1=[b[0],F+.06,b[2]],c2=[b[0],F+1.28,b[2]],c3=[a[0],F+1.28,a[2]];for(const T of[[c0,c1,c2],[c0,c2,c3]])wireTri(g,'wireSST',T,c0,.05,[0,PI/2],.0035)}   // Ø1.5 SST 와이어넷(@50 격자, 선으로)
        {const m=M(.5);g.box('sstHL',[m[0],F+1.295,m[1]],[.05,.01,L],{ry,dens:2});g.box('sstHL',[m[0],F+.04,m[1]],[.012,.05,L],{ry,dens:2})}
        {const m=M(.5);g.cyl('sstHL',[a[0]+fix[0]*.07,F+.85,a[2]+fix[2]*.07],[b[0]+fix[0]*.07,F+.85,b[2]+fix[2]*.07],.019,.019,{seg:12})}
        const n=Math.max(1,Math.ceil(L/1.2));for(let k=0;k<=n;k++){const p=M(k/n);g.box('sstHL',[p[0],F+.65,p[1]],[.012,1.3,.05],{ry,dens:2});if(k<n){const q=M((k+.5)/n);g.box('sstHL',[q[0]+fix[0]*.035,F+.85,q[1]+fix[2]*.035],[.012,.05,.06],{ry:ry+PI/2,dens:1})}}};
      gr([8.33,F,2.25],[8.33,F,8.2],[1,0,0]);gr([1.15,F,8.52],[7.17,F,8.52],[0,0,1]);
      S1(-.5,8.6,-.5,8.78);S1(8.3,8.65,2.2,8.78)}

    // ───────── ⑤ 계단실(카툰라이브러리 계단) 외벽 유리 컬러 필름 — 팀 3D 링크 색(틸 · 라벤더 · 핫핑크 · 연분홍 · 옐로) · 위치는 근사
    //    B1 상부(3.25~5.35)와 1F(5.45~8.85) 유리만 — 아래쪽(히든룸 · 키즈 굴 창)은 그대로 투명
    {const fN=(m,x0,x1,y0,y1)=>g.quad(m,[x0,y0,.015],[x1-x0,0,0],[0,y1-y0,0],{unlit:true}),fW=(m,z0,z1,y0,y1)=>g.quad(m,[.015,y0,z0],[0,0,z1-z0],[0,y1-y0,0],{unlit:true});
      // v19b: 필름을 유리면(x 0 · z 0) 바로 안쪽에 붙임(전에는 0.2 m 안으로 떠 있었음). s4 정면 = 서면(출입문 쪽), 왼쪽면 = 북면. 유리 칸 경계: 서면 세로 z 0/2.5/5.025/7.0/8.975, 가로 y 2.4/3.2/5.425/8.4
      fW('filmTeal',.03,2.47,7.55,8.38);fW('filmPink',5.05,6.97,7.1,7.97);
      fW('filmYel',2.53,5.0,3.23,5.4);fW('filmPink',.03,2.47,2.43,3.18);fW('filmLav',2.53,5.0,.25,.95);
      fN('filmLav',2.8,4.9,7.1,7.97);
      fN('filmPink',5.0,6.6,3.25,5.2);fN('filmTeal',1.6,2.8,3.23,5.4);fN('filmTeal',6.8,7.8,2.43,3.18);fN('filmYel',2.8,5.0,2.43,3.18);fN('filmOr',5.0,6.6,.6,2.4)}
  }
  return g}
