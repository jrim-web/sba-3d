// B1 상상케이브 — IMAGINATION CAVE (261216 레퍼런스 4장 기반 평면: S자 북 아일랜드 · 물결 컬렉션 월 · 열차 창 시트 · 오렌지 아치 아케이드 · 곡선 숍). 건축 · 계단 밑은 F-3 그대로
// 천장 · 설비는 기본 마감(평천장 + 붙박이 선형등). 조명은 가구 · 벽 · 프레임에.
import {Geo,V} from './geo.mjs';import {kit} from './kit.mjs';import {label,MATS} from './mats.mjs';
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
  Object.assign(MATS,{cob:{c:'#2149a6',r:.4},cobF:{c:'#2149a6',r:.9,tex:'fab'},crG:{c:'#f1ebe0',r:.22},crF2:{c:'#efe7da',r:.9,tex:'fab'},silv:{c:'#c9cdd1',r:.15,m:.95},redG:{c:'#d13a2a',r:.14},oraG:{c:'#e0782f',r:.14},hScr:{c:'#b9d3d6',glow:1.0},creamTop:{c:'#efe8dc',r:.75,tex:'fab'},glowL:{c:'#ffe7c2',glow:1.25}});
  const D=.18;
  // ───────── 바닥 · 천장(기본 마감)
  fl('chips',8.56,24.4,.1,8.8);fl('floorIn',.1,8.56,.1,5.0);fl('skyF',.1,8.56,5.0,8.8,.008);
  ce('ceilFab',8.56,24.4,.1,8.8,CEIL,10);
  const typeB=(x,z,L=22)=>{bx('trim',x-.31,x+.31,CEIL-.01,CEIL,z-.31,z+.31,{skip:'y+'});g.quad('panel',[x-.29,CEIL-.012,z-.29],[.58,0,0],[0,0,.58],{unlit:true});g.light([x-.29,CEIL-.014,z-.29],[.58,0,0],[0,0,.58],L,[0,-1,0],{ceil:1})};
  const sa=(x,z)=>{g.cyl('trim',[x,CEIL-.02,z],[x,CEIL,z],.19,.19,{seg:28,caps:false});for(const r of[.19,.13,.07])g.disc(r===.13?'ink':'trim',[x,CEIL-.02-(.19-r)*.05,z],r,[0,-1,0],{seg:28,ri:r-.035})};
  const LX=[9.16,11.57,13.98,16.37,18.76,21.17,23.58],LZ=[2.75,4.95,7.15];
  for(const z of LZ)for(const x of LX){if(x<16)continue;typeB(x,z,18)}
  const dl=(x,z,L=150)=>{g.disc('trim',[x,CEIL-.004,z],.075,[0,-1,0],{seg:24});g.disc('panel',[x,CEIL-.006,z],.055,[0,-1,0],{seg:24,unlit:true});g.light([x-.08,CEIL-.008,z-.08],[.16,0,0],[0,0,.16],L,[0,-1,0],{ceil:1,warm:1})};
  for(const x of[10.0,11.6,13.2,14.8])for(const z of[3.9,5.7,7.3])dl(x,z);
  bx('trim',9.3,15.95,CEIL-.01,CEIL,1.72,1.86,{skip:'y+'});g.quad('panel',[9.32,CEIL-.012,1.74],[6.61,0,0],[0,0,.1],{unlit:true});g.light([9.35,CEIL-.014,1.74],[6.55,0,0],[0,0,.1],30,[0,-1,0],{ceil:1,warm:1});
  for(const z of[2.75,7.15])for(const x of[10.38,12.79,15.2,19.98,22.39])sa(x,z);
  for(const s of[[7.96,9.16,-.07,1.13],[16.06,16.86,.13,.93],[24.06,24.66,.23,.83],[8.41,8.71,8.28,8.58],[16.31,16.61,8.28,8.58],[24.21,24.51,8.28,8.58],[8.48,8.63,2.85,3.0],[8.48,8.63,4.8,4.96],[4.54,4.68,2.85,3.0],[4.54,4.68,6.41,6.55]])solid(...s);
  solid(.1,4.73,.1,5.0);solid(4.7,6.55,.85,2.25);solid(2.9,4.4,2.7,4.9);solid(-.2,.15,0,9);solid(0,24.5,-.2,.75);solid(0,24.5,8.78,9.2);solid(24.36,24.8,0,9);
  for(const[a,b,c,d]of[[8.38,8.74,8.25,8.61],[16.28,16.64,8.25,8.61],[7.93,9.19,-.1,1.16]])bx('cr',a,b,0,1.1,c,d,{skip:'y-',dens:10});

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
  const mush=(x,y,z,s=1,m='silv')=>{g.cyl(m,[x,y,z],[x,y+.32*s,z],.025*s,.025*s,{seg:10});g.cyl(m,[x,y,z],[x,y+.02,z],.09*s,.09*s,{seg:18});g.ell('glowL',[x,y+.34*s,z],[.16*s,.11*s,.16*s],{seg:22,nv:10});g.light([x-.1*s,y+.3*s,z-.1*s],[.2*s,0,0],[0,0,.2*s],10,[0,-1,0],{warm:1})};

  // ════════ 1216 3컨셉 공통 도구
  const scr=(x,y,z,w,h,dir)=>{if(dir>0)g.quad('screen',[x-w/2,y,z],[w,0,0],[0,h,0],{unlit:true});else g.quad('screen',[x+w/2,y,z],[-w,0,0],[0,h,0],{unlit:true})};
  const cab=(x,z,dir=1,m='ink')=>{g.box(m,[x,.8,z],[.6,1.6,.55],{r:.03});scr(x,.95,z+dir*.281,.46,.4,dir);g.box('oraG',[x,.55,z+dir*.2],[.6,.06,.2],{})};
  const wallOps=(m,x0,x1,z0,z1,H,ops)=>{const S=ops.slice().sort((a,b)=>a[0]-b[0]);let c=x0;for(const[a,b,y0,y1]of S){if(a>c)bx(m,c,a,0,H,z0,z1,{});if(y0>0)bx(m,a,b,0,y0,z0,z1,{});if(y1<H)bx(m,a,b,y1,H,z0,z1,{});c=b}if(c<x1)bx(m,c,x1,0,H,z0,z1,{})};
  const roundHole=(m,lin,x,y,zf,zb,r,dir)=>{const sq=r*1.12;g.disc(m,[x,y,zf+dir*.002],sq*1.45,[0,0,dir],{ri:r,seg:40});g.cyl(lin,[x,y,zf],[x,y,zb],r,r,{seg:40,caps:false});g.disc(lin,[x,y,zb],r,[0,0,dir],{seg:40});g.light([x-r*.5,y+r*.6,(zf+zb)/2],[r,0,0],[0,0,.2],5,[0,-1,0],{warm:1})};
  const pouf=(m,x,z,r=.32,h=.42)=>{g.cyl(m,[x,0,z],[x,h,z],r,r*.96,{seg:28})};
  const tub=(m,x,z,ry=0)=>{g.cyl(m,[x,0,z],[x,.42,z],.4,.38,{seg:30});const c=Math.cos(ry),s=Math.sin(ry);g.box(m,[x-s*.3,.62,z-c*.3],[.8,.42,.16],{ry,r:.07})};
  // ════════ THE SECRET BASE — 매스: 창 3개 + 원형 슈즈오프 라운지가 하나의 독서 랜드스케이프
  Object.assign(MATS,{sbO:{c:'#cfae86',r:.6},sbC:{c:'#efe7da',r:.8},sbS:{c:'#d98a5f',r:.95,tex:'fab'},sbF:{c:'#e9dcc6',r:.9},sbB:{c:'#b49a7d',r:.8}});
  const SZ=8.66,BZ=7.45; // 남측 벽 안면 · 창가 띠 앞선
  // 슈즈오프 바닥(무단차 인레이)
  const CX=13.4,CZ=5.15,RO=2.75;
  fl('sbF',9.0,16.05,BZ-.35,SZ,.009);
  g.disc('sbF',[CX,.009,CZ],RO+.35,[0,1,0],{seg:64});
  const arc=(m,ri,ro,y0,y1,a0,a1,n=40)=>{const d=(a1-a0)/n;for(let k=0;k<n;k++){const t=a0+d*(k+.5),r=(ri+ro)/2;g.box(m,[CX+r*Math.cos(t),(y0+y1)/2,CZ+r*Math.sin(t)],[ro*d*1.03,y1-y0,ro-ri],{ry:-(t+PI/2)})}};
  
  // 창가 띠: 베이스 벤치 + 창마다 깊은 프레임(FRAME) + 창 사이 포켓 서가(POCKET)
  bx('sbO',9.0,16.05,0,.42,BZ,SZ,{r:.02});bx('sbS',9.05,16.0,.42,.5,BZ+.05,SZ-.02,{r:.03});
  for(const[a,b]of[[9.21,11.13],[12.11,12.93],[14.21,15.93]]){const x0=a-.22,x1=b+.22,H=2.35;
    bx('sbC',x0,a,.5,H,BZ,SZ,{r:.02});bx('sbC',b,x1,.5,H,BZ,SZ,{r:.02});bx('sbC',x0,x1,H-.22,H,BZ,SZ,{r:.02});
    bx('sbS',a,b,.5,.62,BZ+.1,SZ-.05,{r:.05});}
  for(const[a,b]of[[11.35,11.89],[13.15,13.99]]){bx('sbO',a,b,.42,2.35,BZ,SZ,{});for(const y of[.9,1.4,1.9])bx('sbC',a+.03,b-.03,y,y+.03,BZ-.01,SZ-.05,{});for(const y of[.45,.93,1.43])g.books([a+.05,y,BZ+.22],[1,0,0],[0,0,-1],b-a-.1,.3,K.R,{fam:1,depth:.15});}
  // 원형 라운지(CURVE): 바깥 면 서가 링 + 안쪽 2단 좌석, 남쪽이 창가 띠로 열림
  const C=(r)=>t=>[CX+r*Math.cos(t),CZ+r*Math.sin(t)];const t0=PI*.5+.5,t1=PI*2.5-.5;
  {const n=120,d=(t1-t0)/n,hf=t=>{const u=(1+Math.sin(t))/2;return .45+1.7*Math.pow(u,2.2)};for(let k=0;k<n;k++){const t=t0+d*(k+.5),h=hf(t),cs=Math.cos(t),sn=Math.sin(t),ry=-(t+PI/2);
    const B=(m,ri,ro,y0,y1)=>g.box(m,[CX+(ri+ro)/2*cs,(y0+y1)/2,CZ+(ri+ro)/2*sn],[ro*d*1.01,y1-y0,ro-ri],{ry});
    B('sbO',RO-.5,RO,0,.1);B('sbO',RO-.5,RO,h-.06,h);B('sbO',RO-.5,RO-.34,.1,h-.06);
    if(h>.75){B('sbB',RO-.34,RO-.06,.12,Math.min(h-.08,1.05));if(h>1.3){B('sbO',RO-.5,RO,1.05,1.11);B('sbS',RO-.34,RO-.1,1.11,h-.08)}if(k%6==0)B('sbO',RO-.34,RO,.1,h-.06)}else B('sbS',RO-.34,RO-.02,.1,h-.06)}}
  // 서측 곡선 벤치: 라운지에서 디스커버리 월(책장 문 A)로
  {const P=CR([[CX-RO+.1,5.4],[10.0,5.9],[9.3,6.6],[8.95,7.4]],10,false);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ry=-Math.atan2(b[1]-a[1],b[0]-a[0]);g.box('sbO',[(a[0]+b[0])/2,.21,(a[1]+b[1])/2],[L*1.02,.42,.6],{ry});g.box('sbS',[(a[0]+b[0])/2,.46,(a[1]+b[1])/2],[L*1.02,.08,.56],{ry})}}
  // 디스커버리 월(서측 벽, 책장 문 A 북쪽 z 3.6–5.1): 크기 · 깊이 다른 모듈
  for(const[z0,z1,y0,y1,dp,m]of[[3.6,4.3,0,.9,.6,'sbO'],[3.6,4.3,.9,2.4,.35,'sbC'],[4.3,5.1,0,1.6,.45,'sbB'],[4.3,5.1,1.6,2.4,.6,'sbS']])bx(m,8.56,8.56+dp,y0,y1,z0,z1,{r:.02});
  arc('sbS',RO-1.0,RO-.42,0,.42,t0,t1,48);arc('sbO',RO-1.5,RO-1.0,0,.22,t0,t1,40);
  g.cyl('sbO',[CX,0,CZ+.2],[CX,.36,CZ+.2],.55,.55,{seg:40});
  // 링 끝이 창가 띠로 흘러내리는 팔(가족 열람 단 · 전면 진열)
  // 아치 프레임 하나(라운지 입구, FRAME+CURVE)
  for(const s of[-1,1])bx('sbC',CX+s*1.0-.08,CX+s*1.0+.08,0,2.2,6.95,7.1,{});
  for(let i=0;i<24;i++){const a=PI*i/24,b=PI*(i+1)/24;g.box('sbC',[CX+Math.cos((a+b)/2),2.2+Math.sin((a+b)/2)*.5,7.025],[.15,.16,.15],{})}
  // ───────── ⑨ 책장 문 A · 계단 밑 기존 공간(냉장고 문 B 머스터드)
  // ───────── 볼록 거울(계단 발치 기둥)
  g.ell('steel',[8.56,2.25,2.8],[.16,.16,.04],{seg:20,nv:10});
  // ───────── 책장 문 A(레퍼런스 6 의 레드 책 하우스): 앞표지 진열 + 노랑 원형 창 하나
  shelf([8.79,0,7.325],PI/2,1.95,.38,2.5,6,'birch',{face:.45,solid:false,kickM:'birch'});solid(8.6,8.98,6.35,8.3);
  bx('cr',8.6,8.98,2.5,4.02,5.15,8.3,{skip:'y-'});bx('birch',8.6,8.98,0,4.02,8.3,8.42,{});bx('birch',8.56,8.98,0,4.02,5.0,5.2,{});
  {const W=1.12,D=.3,th=.95,H=[8.98,6.35],U=[Math.sin(th),0,-Math.cos(th)],N=[Math.cos(th),0,Math.sin(th)];const c=V.sub(V.add([H[0],0,H[1]],V.mul(U,W/2)),V.mul(N,D/2));
    shelf(c,PI/2-th,W,D,2.45,6,'birch',{face:.45,solid:false,kickM:'birch'});bx('cob',8.6,8.98,0,2.5,5.2,5.225,{});bx('cob',8.6,8.98,2.475,2.5,5.2,6.35,{});
    const e=V.add([H[0],0,H[1]],V.mul(U,W));g.cyl('brass',[e[0]-.03*N[0],1.0,e[2]-.03*N[2]],[e[0]-.03*N[0],1.25,e[2]-.03*N[2]],.015,.015,{seg:10});solid(Math.min(H[0],e[0])-.05,Math.max(H[0],e[0])+.05,e[2]-.05,e[2]+.12)}
  
  bx('neon',8.62,8.66,.02,2.46,6.33,6.36,{});g.light([8.66,.1,6.3],[0,2.3,0],[0,0,.05],6,[1,0,0],{warm:1});
  // ───────── 계단 밑: 히든 방(레퍼런스 9 울트라마린 + 색 핀) · 냉장고 문 · 이야기 굴 · 작은 문
  for(const[a,b]of[[.7,1.2],[1.9,6.3],[7.15,8.56]])bx('cobalt',a,b,0,2.6,4.98,5.1,{dens:8});bx('cobalt',1.2,1.9,1.1,2.6,4.98,5.1,{});bx('cobalt',6.3,7.15,1.95,2.6,4.98,5.1,{});
  bx('cobalt',4.5,8.56,2.6,4.02,4.98,5.1,{});solid(.6,8.6,4.96,5.12);
  bx('tileS',4.7,8.5,0,2.4,4.955,4.98,{skip:'z+',dens:10});bx('terr',.72,4.5,0,1.3,4.955,4.98,{skip:'z+'});
  ce('violet',.1,8.6,5.1,8.75,2.6);g.light([.75,.06,5.2],[7.8,0,0],[0,.04,0],6,[0,0,1],{warm:1});g.light([.75,.06,8.6],[7.8,0,0],[0,.04,0],6,[0,0,-1],{warm:1});bx('yel',.7,8.5,.0,.05,5.12,5.16,{});bx('yel',.7,8.5,.0,.05,8.6,8.64,{});
  for(const[a,b]of[[2.7,6.41],[7.91,8.4]])bx('cobalt',a,b,0,2.6,8.66,8.72,{dens:8});bx('cobalt',6.41,7.91,0,.25,8.66,8.72,{});bx('cobalt',6.41,7.91,2.25,2.6,8.66,8.72,{});
  bx('cobalt',8.5,8.6,0,2.6,6.38,8.3,{dens:8});
  for(let i=0;i<7;i++){const x=2.95+i*.5;if(x>6.3&&x<7.95)continue;bx(['yel','terr','skyV','sageG'][i%4],x,x+.14,0,2.6,8.36,8.66,{})}
  for(const[a,b,c,d]of[[4.5,4.72,6.37,6.59],[2.54,2.77,8.32,8.55],[4.5,4.72,8.32,8.55]])bx('cr',a,b,0,2.6,c,d,{skip:'y-y+'});
  disc(3.2,5.45,.35,.3,1.75,.2,'yel',34);disc(5.2,8.05,.3,-.3,1.75,.2,'ora',34);g.light([5.8,2.55,6.0],[1.6,0,0],[0,0,1.6],10,[0,-1,0],{warm:1});
  bx('lband',.62,.64,2.18,2.2,5.35,8.25,{});g.light([.66,2.15,5.35],[0,0,2.9],[0,-.05,0],10,[1,0,0],{warm:1});
  g.box('verm',[6.725,.95,4.72],[.85,1.9,.5],{r:.08,dens:10});pipe('steel',[[6.4,.75,4.46],[6.37,.8,4.44],[6.37,1.3,4.44],[6.4,1.35,4.46]],.014,.03);bx('steel',6.35,7.1,1.38,1.41,4.465,4.47,{});
  solid(6.3,7.15,4.45,5.0);bx('neon',6.32,7.13,.004,.012,4.44,4.47,{});g.light([6.35,.01,4.44],[.75,0,0],[0,0,-.1],8,[0,1,0],{warm:1});
  g.box('yel',[1.55,.55,5.02],[.7,1.1,.05],{r:.02});g.cyl('steel',[1.55,.72,4.99],[1.55,.72,5.0],.12,.12,{seg:20});g.disc('peep',[1.55,.72,4.988],.1,[0,0,-1],{seg:20});
  bx('birch',.8,1.75,0,.45,5.3,8.35,{r:.03,skip:'y-'});bx('birch',1.75,2.65,0,.25,5.5,8.15,{r:.03,skip:'y-'});
  for(const[z,m]of[[5.9,'skyV'],[6.6,'yelF'],[7.3,'pinkSF'],[7.95,'oraF']])bx(m,1.85,2.45,.25,.38,z-.22,z+.22,{r:.05,skip:'y-'});
  shelf([.45,0,6.8],PI/2,3.0,.3,2.2,5,'cr',{face:.5,solid:false});solid(.1,.62,5.2,8.4);solid(.8,2.65,5.3,8.35);
  bx('birch',5.55,7.75,0,.45,6.3,8.2,{r:.05,skip:'y-'});bx('oraF',5.75,7.55,.45,.55,6.5,8.0,{r:.05,skip:'y-'});solid(5.55,7.75,6.3,8.2);
  for(const[x,z,m]of[[6.1,6.85,'yelF'],[7.1,7.7,'skyV'],[4.4,7.6,'pinkSF'],[3.6,6.2,'sageGF']])g.ell(m,[x,x<5?.13:.66,z],[.26,.13,.26],{seg:18,nv:8});
  bx('terrF',.7,4.55,0,.06,.6,4.9,{r:.02,skip:'y-'});
  for(const[x,z,m]of[[1.4,1.9,'yelF'],[2.3,2.6,'skyV'],[1.3,3.3,'pinkSF'],[2.2,4.15,'oraF'],[1.25,4.4,'sageGF'],[3.6,1.6,'yelF']])g.cyl(m,[x,.06,z],[x,.2,z],.27,.25,{seg:24});
  g.light([1.2,1.25,1.2],[2.6,0,0],[0,0,3.2],5,[0,-1,0],{warm:1});g.cyl('yel',[4.72,.8,2.5],[4.66,.8,2.5],.2,.2,{seg:28});g.disc('peep',[4.735,.8,2.5],.16,[1,0,0],{seg:28});
  return g}
