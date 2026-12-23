// B1 상상케이브 — THE SECRET BASE v7 (data/sb6.py 좌표 그대로). 건축 · 계단 밑 · 책장 문 A 는 F-3 그대로
// 천장은 평천장 + 붙박이 등 — 매달지 않음. 공통 조형 언어: 크림 몸체 · 바깥 테만 코발트 · 오렌지는 안쪽만 · 바닥 그레이지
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
  fl('flG',8.56,24.4,.1,8.8);fl('floorIn',.1,8.56,.1,5.0);fl('skyF',.1,8.56,5.0,8.8,.008);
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

  // ═══════════════ THE SECRET BASE v7
  Object.assign(MATS,{cob:{c:'#2547b8',r:.35},cobF:{c:'#2547b8',r:.88,tex:'fab'},oraG:{c:'#e8502a',r:.3},oraF:{c:'#e4532d',r:.88,tex:'fab'},
    gre:{c:'#e6dac5',r:.6,tex:'mortar'},footG:{c:'#d9d4cb',r:.7,tex:'mortar'},trnP:{c:'#eef0ee',r:.3},flG:{c:'#dcd8d1',r:.45,tex:'mortar'},shadowG:{c:'#8f877b',r:.6},rugC:{c:'#efe6d4',r:.95,tex:'fab'}});

  const P3=(p,y)=>[p[0],y,p[1]];
  const quad4=(m,a,b,c,d)=>g.poly(m,[a,b,c,d],[[0,1,2],[0,2,3]],{two:true,dens:16});
  const quad1=(m,a,b,c,d)=>g.poly(m,[a,b,c,d],[[0,1,2],[0,2,3]],{dens:16});
  const prism=(mTop,mSide,pts,y0,y1)=>{const n=pts.length,cx=pts.reduce((s,p)=>s+p[0],0)/n,cz=pts.reduce((s,p)=>s+p[1],0)/n;
    for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];g.poly(mTop,[[cx,y1,cz],P3(b,y1),P3(a,y1)],[[0,1,2]],{dens:12});quad1(mSide,P3(b,y0),P3(a,y0),P3(a,y1),P3(b,y1))}};
  const arcP=(cx,cz,r,a0,a1,n=10)=>[...Array(n+1)].map((_,i)=>{const a=(a0+(a1-a0)*i/n)*PI/180;return[cx+r*Math.cos(a),cz+r*Math.sin(a)]});
  // 둥근 사각(모서리별 R: nw, ne, se, sw)
  const rr=(x0,z0,x1,z1,[nw,ne,se,sw])=>[...(nw?arcP(x0+nw,z0+nw,nw,180,270,6):[[x0,z0]]),...(ne?arcP(x1-ne,z0+ne,ne,270,360,6):[[x1,z0]]),...(se?arcP(x1-se,z1-se,se,0,90,6):[[x1,z1]]),...(sw?arcP(x0+sw,z1-sw,sw,90,180,6):[[x0,z1]])];
  const edgeX=(x0,x1,y,z,t=.03)=>bx('cob',x0,x1,y-t,y,z-.005,z+.012,{});           // 코발트 엣지(앞선)
  const edgeV=(x,y0,y1,z0,z1,t=.03)=>bx('cob',x-t/2,x+t/2,y0,y1,z0,z1,{});

  // ───────── 바닥: 슈즈오프 = 그레이지 리놀륨 + 경계만 코발트 0.3 띠
  {const LS=[[9.0,8.66],[16.95,8.66],...arcP(16.1,4.6,.85,0,-90,10),[9.0,3.75]],IN=[[9.3,8.66],[16.65,8.66],...arcP(16.1,4.6,.55,0,-90,10),[9.3,4.05]];
    const fan=(m,P,y)=>{const cx=P.reduce((s,p)=>s+p[0],0)/P.length,cz=P.reduce((s,p)=>s+p[1],0)/P.length;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];g.poly(m,[[cx,y,cz],P3(a,y),P3(b,y)],[[0,1,2]],{two:true,dens:12})}};
    fan('cob',LS,.008);fan('gre',IN,.011)}
  // 러그 · 엎드려 읽기
  prism('cob','cob',rr(10.95,4.6,12.25,6.0,[.25,.25,.25,.25]),.011,.026);prism('rugC','rugC',rr(10.99,4.64,12.21,5.96,[.22,.22,.22,.22]),.011,.03);
  // 스토리 스테이션 바닥 톤
  fl('crF2',20.05,24.32,.86,5.0,.009,10);

  // ───────── ① 창가 열람 월: 플린스 h0.42 하나 + 타워 H2.1(크림 케이스 · 바깥 테만 코발트)
  const seatRun=(x0,x1,z0,z1,y=.42,books=true)=>{bx('crG',x0,x1,0,.04,z0,z1,{});bx('crG',x0,x1,y-.06,y-.02,z0,z1,{});bx('crG',x0,x1,0,y-.02,z1-.04,z1,{});
    bx('cobF',x0+.01,x1-.01,y-.02,y+.06,z0+.01,z1-.02,{r:.03});const n=Math.max(1,Math.round((x1-x0)/.6)),w=(x1-x0)/n;
    for(let i=0;i<=n;i++)bx('crG',x0+i*w-(i===n?.03:0),x0+i*w+(i===0?.03:0)+(i>0&&i<n?.015:0)-(i>0&&i<n?.015:0)+(i===n?0:0),.04,y-.06,z0,z1-.04,{});
    if(books)for(let i=0;i<n;i++){const a=x0+i*w+.03,b=x0+(i+1)*w-.02;g.books([b,.04,z0+.03],[-1,0,0],[0,0,-1],b-a,y-.12,K.R,{fam:i%3,depth:.22,hmin:.2,hvar:.08})}};
  // 창 01 가족 플랫폼(L) + 어른석
  seatRun(9.15,11.13,7.85,8.62);seatRun(10.65,11.13,7.25,7.85);solid(9.15,11.13,7.85,8.66);solid(10.65,11.13,7.25,7.85);
  g.box('cobF',[9.6,.6,8.5],[.5,.3,.14],{r:.06});g.box('crF2',[10.2,.58,8.48],[.42,.26,.14],{r:.06});K.stack(9.4,.48,8.1,3,.3);K.openBook(10.0,.48,8.1,.2,.4);
  seatRun(12.11,12.93,8.06,8.66);seatRun(14.21,15.93,8.06,8.66);solid(12.11,12.93,8.06,8.66);solid(14.21,15.93,8.06,8.66);
  for(const[x,m]of[[14.6,'cobF'],[15.5,'cobF']])g.box(m,[x,.62,8.55],[.44,.32,.14],{r:.06});K.stack(15.05,.48,8.3,2,.5);
  bx('crG',16.61,16.95,0,.42,8.16,8.66,{});g.cyl('crG',[16.95,0,8.41],[16.95,.42,8.41],.25,.25,{seg:24});
  const tower=(x0,x1,kind)=>{const W=x1-x0,c=[(x0+x1)/2,0,8.46];const mid=Math.round(W/.6)>2?1:-1;
    shelf(c,PI,W,.4,2.1,5,'crG',{bay:.6,face:.12,kick:.1,kickM:'shadowG',skip:(i,j)=>(kind==='niche'&&(j===1||j===2)&&i===0)||(kind==='face'&&i===mid&&j>=1&&j<=3)});
    edgeV(x0+.015,0,2.1,8.25,8.29);edgeV(x1-.015,0,2.1,8.25,8.29);edgeX(x0,x1,2.1,8.25);
    if(kind==='niche'){const a=x0+.03,b=x0+.6;bx('oraF',a,b,.5,1.27,8.3,8.32,{});bx('oraF',a,a+.02,.5,1.27,8.28,8.64,{});bx('oraF',b-.02,b,.5,1.27,8.28,8.64,{});bx('cobF',a+.02,b-.02,.5,.6,8.28,8.62,{r:.03});g.box('oraF',[(a+b)/2,.72,8.55],[.4,.26,.12],{r:.05});g.light([a+.05,1.24,8.3],[b-a-.1,0,0],[0,0,.25],5,[0,-1,0],{warm:1})}
    if(kind==='face'){const bw=W/3,a=x0+bw+.02,b=x0+2*bw-.02;bx('trim',a,b,.5,1.68,8.33,8.34,{});for(const y of[.52,.92,1.3])g.cover([(a+b)/2,y,8.31],.2,.3,PI,.08,(y*10|0)+4)}
    solid(x0,x1,8.25,8.66)};
  tower(11.13,12.11,'niche');tower(12.93,14.21,'face');tower(15.93,16.31,'');

  // ───────── ② 중앙 복합 가구: 받침 h0.2(코발트 상판 · 크림 측면, NW/SE R0.6) + 구멍 뚫린 스파인 + 좌식 + 데이베드
  {const pl=rr(13.15,5.45,15.45,7.15,[.6,0,.6,0]);prism('crG','crG',pl,0,.17);prism('cob','cob',rr(13.15,5.45,15.45,7.15,[.6,0,.6,0]).map(([x,z])=>[x+(14.3-x)*.0,z]),.17,.2);
    solid(13.15,15.45,5.45,7.15);const Y=.2,x0=14.05,x1=14.6,xm=14.325,z0=5.45,zh0=5.9,zh1=6.5,z1=6.6;
    // 스파인 몸체: 아래판 · 윗판 · 가운데 등판 · 끝판 · 칸막이
    bx('crG',x0,x1,Y,Y+.03,z0,z1,{});bx('crG',x0,x1,.87,.9,z0+.05,z1,{});g.cyl('crG',[xm,.87,z0+.2],[xm,.9,z0+.2],.275,.275,{seg:24});
    for(const z of[z0+.03])bx('crG',x0,x1,Y,.9,z0+.2,z0+.23,{});
    bx('crG',x0,x1,Y,.9,z1-.03,z1,{});bx('crG',xm-.012,xm+.012,Y,.9,z0+.2,zh0,{});bx('crG',xm-.012,xm+.012,Y,.9,zh1,z1,{});
    // 북쪽 끝 R: 반원 끝 판 + 표지(통로에서 꺼냄)
    g.cyl('crG',[xm,Y,z0+.2],[xm,.87,z0+.2],.275,.275,{seg:24});for(const y of[.3,.6])g.cover([xm,y,z0-.08],.2,.25,PI,.12,(y*10|0)+9);
    // 관통 창: 오렌지 펠트 안쪽
    bx('crG',x0,x1,Y,.35,zh0,zh1,{});bx('crG',x0,x1,.8,.87,zh0,zh1,{});bx('oraF',x0,x1,.35,.37,zh0,zh1,{});bx('oraF',x0,x1,.78,.8,zh0,zh1,{});
    bx('oraF',x0,x1,.37,.78,zh0,zh0+.02,{});bx('oraF',x0,x1,.37,.78,zh1-.02,zh1,{});for(const[xa,xb]of[[x0-.006,x0+.004],[x1-.004,x1+.006]]){bx('cob',xa,xb,.34,.37,zh0-.01,zh1+.01,{});bx('cob',xa,xb,.78,.81,zh0-.01,zh1+.01,{});bx('cob',xa,xb,.34,.81,zh0-.01,zh0+.02,{});bx('cob',xa,xb,.34,.81,zh1-.02,zh1+.01,{})}
    // 책: 서면 2단 · 동면 1단(데이베드 위)
    bx('crG',x0,xm,.53,.55,z0+.23,zh0,{});bx('crG',x0,xm,.53,.55,zh1,z1-.03,{});
    for(const[a,b]of[[z0+.24,zh0],[zh1,z1-.03]]){g.books([x0+.02,Y+.03,a],[0,0,1],[-1,0,0],b-a,.28,K.R,{fam:1,depth:.2});g.books([x0+.02,.55,a],[0,0,1],[-1,0,0],b-a,.3,K.R,{fam:2,depth:.2})}
    bx('crG',xm,x1,Y,.4,z0+.23,zh0,{});bx('crG',xm,x1,Y,.4,zh1,z1-.03,{});for(const[a,b]of[[z0+.24,zh0],[zh1,z1-.03]])g.books([x1-.02,.4,b],[0,0,-1],[1,0,0],b-a,.45,K.R,{fam:0,depth:.2});
    // 윗면 표지
    K.stack(xm,.9,5.9,3,.4);K.openBook(xm,.9,6.3,PI/2,.4);
    // 남쪽 끝 포켓석(남향): 크림 좌판 + 코발트 쿠션 + 낮은 오렌지 측판
    bx('crG',x0,x1,Y,.38,z1,7.15,{});bx('cobF',x0+.02,x1-.02,.38,.46,z1+.02,7.13,{r:.03});for(const x of[x0,x1-.03])bx('oraF',x,x+.03,.38,.75,z1,6.95,{});bx('crG',x0,x1,.46,.75,z1,z1+.08,{});
    // 서쪽 좌식(받침 위): 방석 둘 · 낮은 트레이 · 누울 수 있음
    for(const[x,z]of[[13.6,6.05],[13.6,6.85]])g.cyl('cobF',[x,Y,z],[x,Y+.08,z],.24,.24,{seg:28});g.box('crF2',[13.45,Y+.08,5.75],[.5,.14,.3],{r:.06});
    bx('crG',13.3,13.9,Y,Y+.02,6.3,6.6,{});K.openBook(13.65,Y+.02,6.45,.2,.4);
    // 동쪽 데이베드 h0.35 + 볼스터
    bx('cobF',14.65,15.4,Y,.35,5.5,7.1,{r:.06});g.box('crF2',[14.95,.39,5.75],[.4,.08,.3],{r:.04});K.stack(14.9,.35,6.7,2,.6)}

  // ───────── FRAME 엣지: A · C 낮은 양면 서가 H0.6(바깥 표지 · 안쪽 북빈) + 어린이 단 h0.3 / B 남향 보호자 벤치 · 신발 발판 · 아이 단
  const lowShelf=(x0,x1,z0,z1,trn)=>{const H=.6;bx('crG',x0,x1,0,.05,z0,z1,{});bx('crG',x0,x1,H-.03,H,z0,z1,{});edgeX(x0,x1,H,z0);edgeX(x0,x1,H,z1);
    bx('crG',x0,x1,.3,.32,z0,z1,{});bx('crG',x0,x1,.05,H-.03,(z0+z1)/2-.01,(z0+z1)/2+.01,{});const n=Math.max(1,Math.round((x1-x0)/.6)),w=(x1-x0)/n;
    for(let i=0;i<=n;i++){const x=x0+i*w;bx('crG',Math.max(x0,x-.015),Math.min(x1,x+.015),.05,H-.03,z0,z1,{})}
    for(let i=0;i<n;i++){const a=x0+i*w+.02,b=x0+(i+1)*w-.02,xm=(a+b)/2;if(trn&&xm>trn[0]&&xm<trn[1]){bx('trnP',a,b,.05,H-.03,z0+.15,z0+.17,{});continue}
      for(const y of[.05,.32])g.books([a,y,z1-.02],[1,0,0],[0,0,1],b-a,.24,K.R,{fam:(i+(y>.1?1:0))%3,depth:.18,hmin:.16,hvar:.06});
      for(const y of[.05,.32])g.cover([xm,y,z0+.06],.2,.22,PI,.2,(i*3+(y>.1?1:0))%32)}};
  {const F={zo:3.5,zm:3.95,zi:4.3};lowShelf(10.5,14.2,F.zo,F.zm,[12.6,13.2]);bx('crG',10.5,14.2,0,.3,F.zm,F.zi,{});bx('cobF',10.52,14.18,.26,.3,F.zm+.02,F.zi-.02,{});
    lowShelf(15.9,16.1,F.zo,F.zm);solid(10.5,14.2,3.5,4.3);
    // NE 곡면(중심 16.1, 4.6 · R0.65~1.1)
    const fo=t=>[16.1+1.1*Math.cos(t),4.6+1.1*Math.sin(t)],fi=t=>[16.1+.65*Math.cos(t),4.6+.65*Math.sin(t)];
    const ring=(m,f1,f2,y0,y1,t0,t1,n=24)=>{for(let k=0;k<n;k++){const a=t0+(t1-t0)*k/n,b=t0+(t1-t0)*(k+1)/n;quad4(m,P3(f2(a),y1),P3(f2(b),y1),P3(f1(b),y1),P3(f1(a),y1));quad1(m,P3(f1(b),y0),P3(f1(a),y0),P3(f1(a),y1),P3(f1(b),y1));quad1(m,P3(f2(a),y0),P3(f2(b),y0),P3(f2(b),y1),P3(f2(a),y1))}
      for(const t of[t0,t1])quad4(m,P3(f1(t),y0),P3(f2(t),y0),P3(f2(t),y1),P3(f1(t),y1))};
    ring('crG',fo,fi,0,.57,-PI/2,0);ring('cob',fo,fi,.57,.6,-PI/2,0);for(let k=0;k<5;k++){const t=-PI/2+(k+.5)/5*PI/2;const p=fo(t);g.cover([p[0]-Math.cos(t)*.03,.6,p[1]-Math.sin(t)*.03],.2,.24,PI/2-t,.3,k+11)}
    for(let k=0;k<6;k++){const t=-PI/2+(k+.5)/6*PI/2,p=fi(t);g.box('book',[p[0]-Math.cos(t)*.02,.3,p[1]-Math.sin(t)*.02],[.2,.24,.03],{ry:-t})}
    solid(15.2,17.2,3.5,4.6);solid(16.1,17.2,4.3,4.65);
    // B 보호자 벤치: 등판 북쪽 · 좌판 남향 · 신발 발판 · 아이 단
    bx('crG',14.2,15.9,0,.75,3.25,3.35,{});edgeX(14.2,15.9,.75,3.25);bx('crG',14.2,15.9,0,.36,3.35,3.75,{});bx('cobF',14.22,15.88,.36,.44,3.36,3.73,{r:.03});
    for(const x of[14.2,15.87])bx('crG',x,x+.03,0,.55,3.35,3.75,{});
    fl('footG',14.2,15.9,3.75,4.2,.012,10);bx('crG',14.2,15.9,0,.3,4.2,4.55,{});bx('trim',14.22,15.88,.27,.3,4.22,4.53,{});solid(14.2,15.9,3.25,3.75);solid(14.2,15.9,4.2,4.55);
    K.stack(14.6,.44,3.55,2,.2);g.box('crF2',[15.4,.55,3.45],[.4,.25,.12],{r:.05})}
  // 서측 게이트 착화 벤치 SH0.35 + 신발칸 18
  {bx('crG',10.5,10.9,0,.35,3.95,5.3,{});bx('cobF',10.52,10.88,.35,.41,3.97,5.28,{r:.03});for(let k=0;k<6;k++){const z=4.0+k*.215;for(const y of[.04,.19])g.box(['oraG','cob','crG'][(k+(y>.1?1:0))%3],[10.42,y+.05,z+.1],[.14,.09,.2],{r:.02})}
    for(let k=0;k<=6;k++)bx('crG',10.5,10.9,0,.35,3.95+k*.225,3.97+k*.225,{});solid(10.5,10.9,3.95,5.3)}
  // 동쪽 신발칸 30 + 착화 벤치(갈아신는 자리는 비움)
  {bx('crG',16.95,17.35,0,.04,4.65,6.1,{});bx('crG',16.95,17.35,.86,.9,4.65,6.1,{});edgeX(16.95,17.35,.9,4.65);for(const y of[.3,.58])bx('crG',16.95,17.35,y,y+.025,4.65,6.1,{});
    for(let k=0;k<=6;k++)bx('crG',16.95,17.35,.04,.86,4.65+k*.242-.01,4.65+k*.242+.01,{});
    for(let k=0;k<6;k++)for(const y of[.04,.32,.6])if((k+y*10|0)%3)g.box(['cob','oraG','crG','shadowG'][(k+(y*10|0))%4],[17.25,y+.06,4.77+k*.242],[.14,.1,.18],{r:.02});
    bx('crG',17.35,17.75,0,.42,4.75,6.0,{});bx('cobF',17.37,17.73,.42,.48,4.77,5.98,{r:.03});solid(16.95,17.75,4.65,6.1)}
  // 동쪽 게이트 = FRAME 포털(오렌지 기둥 둘 + 반투명 · 개구 1.6) · 아이 프레임 H0.9
  {for(const[z0,z1,zi]of[[6.1,6.25,6.25],[7.95,8.1,7.95]]){bx('crG',16.8,17.1,0,2.1,z0,z1,{});bx('oraG',16.8,17.1,0,1.95,zi-.004,zi+.004,{});for(const x of[16.8,17.07])bx('cob',x,x+.03,0,2.1,z0,z1,{});solid(16.8,17.1,z0,z1)}
    bx('crG',16.8,17.1,1.95,2.1,6.1,8.1,{});bx('oraG',16.8,17.1,1.946,1.95,6.25,7.95,{});for(const x of[16.8,17.07])bx('cob',x,x+.03,2.07,2.1,6.1,8.1,{});
    bx('crG',17.1,17.5,0,.9,8.1,8.14,{});bx('crG',17.1,17.5,0,.9,8.31,8.35,{});bx('crG',17.1,17.5,.86,.9,8.1,8.35,{});bx('oraG',17.1,17.5,.855,.86,8.14,8.31,{});for(const z of[8.14,8.305])bx('oraG',17.1,17.5,0,.86,z,z+.005,{});edgeX(17.1,17.5,.9,8.1);
    // 유모차 2 자리: 바닥 표시만
    for(const[a,b]of[[2.2,3.0],[3.1,3.9]]){bx('trim',19.3,19.95,.012,.016,a,a+.03,{});bx('trim',19.3,19.95,.012,.016,b-.03,b,{});bx('trim',19.3,19.33,.012,.016,a,b,{});bx('trim',19.92,19.95,.012,.016,a,b,{})}}

  // ───────── ③ DISCOVERY WALL(북벽 z0.86): G 일반 장서(조용한 케이스) / C 큐레이션(형태 · 오렌지)
  const ZN=.86;
  // Cg 표지 그래픽 벽(깊이 0.2) — 계단 도착부 앞
  {const x0=9.05,x1=11.2;bx('crG',x0,x1,0,2.1,ZN,ZN+.03,{});bx('shadowG',x0,x1,0,.1,ZN+.03,ZN+.18,{});edgeV(x0+.015,0,2.1,ZN,ZN+.2);edgeV(x1-.015,0,2.1,ZN,ZN+.2);edgeX(x0,x1,2.1,ZN+.2);
    for(let r=0;r<6;r++){const y=.12+r*.33;bx('crG',x0+.03,x1-.03,y,y+.025,ZN+.03,ZN+.2,{});bx('cob',x0+.03,x1-.03,y+.025,y+.04,ZN+.185,ZN+.2,{});
      for(let j=0;j<8;j++){const xc=x0+.16+j*.265;if((j+r)%4===0)bx('cob',xc-.11,xc+.11,y+.03,y+.27,ZN+.03,ZN+.04,{});else g.cover([xc,y+.03,ZN+.1],.19,.25,0,.14,(r*8+j)%32)}}solid(x0,x1,ZN,ZN+.2)}
  // Ch 숨은 아치 해치(깊이 0.45 · H1.6)
  {const x0=11.2,x1=11.95,D=.45,xm=(x0+x1)/2,R=.3;bx('crG',x0,x1,1.3,1.6,ZN,ZN+D,{});edgeX(x0,x1,1.6,ZN+D);for(const x of[x0,x1-.08])bx('crG',x,x+.08,0,1.3,ZN,ZN+D,{});
    bx('crG',x0+.08,x1-.08,.9,1.3,ZN,ZN+D,{});bx('oraF',x0+.08,x1-.08,0,.9,ZN,ZN+.02,{});
    for(let k=0;k<16;k++){const a=k/16*PI,b=(k+1)/16*PI,P=(r,t,y)=>[xm+r*Math.cos(t),.6+r*Math.sin(t)+(y||0),ZN+D+.004];quad4('crG',P(R,a),P(R,b),[xm+R*Math.cos(b),.9,ZN+D+.003],[xm+R*Math.cos(a),.9,ZN+D+.003]);g.poly('oraG',[[...P(R-.05,a).slice(0,2),ZN+D+.008],[...P(R-.05,b).slice(0,2),ZN+D+.008],[...P(R,b).slice(0,2),ZN+D+.008],[...P(R,a).slice(0,2),ZN+D+.008]],[[0,1,2],[0,2,3]],{two:true,dens:12})}
    for(const x of[x0+.08,x1-.08-.02])bx('oraG',x,x+.02,0,.6,ZN+D-.02,ZN+D+.006,{});for(const y of[1.33])g.cover([xm,y,ZN+.3],.2,.24,0,.12,7);g.light([xm-.15,.85,ZN+.1],[.3,0,0],[0,0,.3],4,[0,-1,0],{warm:1});solid(x0,x1,ZN,ZN+D)}
  // G 일반 장서(깊이 0.35 · H2.1): 크림 케이스 · 바깥 테만 코발트 · 0.9 코발트 레지 · 가운데 표지 창 · 그림자 걸레받이
  const Gcase=(x0,x1,ax='z')=>{if(ax==='z'){const W=x1-x0,n=Math.round(W/.6),mid=n>>1;shelf([(x0+x1)/2,0,ZN+.175],0,W,.35,2.1,5,'crG',{bay:W/n,face:.06,kick:.1,kickM:'shadowG',skip:(i,j)=>i===mid&&(j===2||j===3)});
      edgeV(x0+.015,0,2.1,ZN+.33,ZN+.36);edgeV(x1-.015,0,2.1,ZN+.33,ZN+.36);edgeX(x0,x1,2.1,ZN+.35);bx('cob',x0+.02,x1-.02,.9,.93,ZN+.2,ZN+.42,{});
      const bw=W/n,a=x0+mid*bw+.03,b=a+bw-.06;bx('trim',a,b,.93,1.68,ZN+.03,ZN+.04,{});for(const y of[.94,1.32])g.cover([(a+b)/2,y,ZN+.22],.2,.3,0,.1,(x0*10|0)%32+(y>1?1:0));solid(x0,x1,ZN,ZN+.42)}
    else{const W=x1-x0;shelf([8.8,0,(x0+x1)/2],PI/2,W,.4,2.1,5,'crG',{bay:W/3,face:.08,kick:.1,kickM:'shadowG'});edgeX(8.99,9.0,2.1,x0);solid(8.6,9.0,x0,x1)}};
  Gcase(11.95,13.75);Gcase(14.35,16.0);Gcase(3.55,5.1,'x');
  // Cn 앉는 니치(깊이 0.6 · H1.6)
  {const x0=13.75,x1=14.35,D=.6;bx('crG',x0,x1,0,.4,ZN,ZN+D,{});bx('crG',x0,x1,.95,1.6,ZN,ZN+D,{});edgeX(x0,x1,1.6,ZN+D);for(const x of[x0,x1-.03])bx('crG',x,x+.03,.4,.95,ZN,ZN+D,{});
    bx('oraF',x0+.03,x1-.03,.4,.95,ZN,ZN+.02,{});bx('oraF',x0+.03,x1-.03,.93,.95,ZN,ZN+D,{});bx('cobF',x0+.03,x1-.03,.4,.48,ZN+.02,ZN+D-.02,{r:.03});g.light([x0+.06,.92,ZN+.05],[.48,0,0],[0,0,.4],4,[0,-1,0],{warm:1});
    for(const y of[1.0,1.3])g.cover([(x0+x1)/2,y,ZN+.4],.2,.26,0,.1,(y*10|0)+15);solid(x0,x1,ZN,ZN+D)}
  // Ct 반투명 D형 진열(H1.6) · Cc D형 표지 진열(H0.9)
  const Dshape=(x0,x1,D)=>{const r=Math.min(D,(x1-x0)/2);return[[x0,ZN],[x1,ZN],...arcP(x1-r,ZN+D-r,r,0,90,8),...arcP(x0+r,ZN+D-r,r,90,180,8)]};
  {const P=Dshape(16.9,17.6,.45);for(const y of[0,.53,1.06,1.57]){prism('crG','crG',P,y,y+.03);}prism('cob','cob',P,1.6,1.6+.001);bx('trnP',16.9,17.6,0,1.6,ZN,ZN+.02,{});
    for(const x of[16.93,17.57])g.cyl('trnP',[x,0,ZN+.3],[x,1.6,ZN+.3],.012,.012,{seg:8});for(const y of[.03,.56,1.09])for(const x of[17.08,17.4])g.cover([x,y,ZN+.25],.18,.24,0,.1,(x*10+y*10|0)%32);solid(16.9,17.6,ZN,ZN+.45)}
  {const P=Dshape(17.6,18.75,.45);prism('crG','crG',P,0,.87);prism('cob','cob',P,.87,.9);for(const x of[17.85,18.15,18.45])g.cover([x,.9,ZN+.25],.2,.26,0,.25,(x*10|0)%32);
    solid(17.6,18.75,ZN,ZN+.45)}

  // ───────── ④ STORY STATION: 필 프레임 패밀리(크림 몸체 · 코발트 테 R0.15 · 오렌지 안쪽 · 0.6 모듈)
  const booth=(x0,x1,z0,z1,H,seatH)=>{const t=.05;for(const x of[x0,x1-t])bx('crG',x,x+t,0,H,z0,z1,{});bx('crG',x0,x1,H-t,H,z0,z1,{r:.02});
    bx('oraF',x0+t,x1-t,0,H-t,z0,z0+.02,{});bx('oraF',x0+t,x0+t+.015,0,H-t,z0,z1,{});bx('oraF',x1-t-.015,x1-t,0,H-t,z0,z1,{});bx('oraF',x0+t,x1-t,H-t-.015,H-t,z0,z1,{});
    for(const x of[x0,x1-.03])bx('cob',x,x+.03,0,H,z1-.01,z1+.005,{});bx('cob',x0,x1,H-.03,H,z1-.01,z1+.005,{});
    const cx=(x0+x1)/2,hy=seatH;g.box('cob',[cx,hy,z0+.06],[.2,.3,.08],{r:.03});g.box('cob',[cx-.14,hy+.02,z0+.12],[.06,.24,.06],{r:.025});pipe('ink',[[cx-.14,hy-.12,z0+.13],[cx-.1,hy-.3,z0+.16],[cx,hy-.2,z0+.11]],.006,.03);
    g.light([x0+.1,H-.08,z0+.05],[x1-x0-.2,0,0],[0,0,z1-z0-.15],7,[0,-1,0],{warm:1});solid(x0,x1,z0,z1)};
  booth(20.1,21.3,.86,1.66,1.9,.95);bx('crG',20.15,20.18,.3,.75,.9,1.3,{});   // 부스 A: 휠체어 정면 · 접이 의자(벽 쪽)
  booth(21.45,22.05,.86,1.46,1.2,.75);
  // 웹툰 스크린(중심 1.4)
  {bx('crG',22.25,22.85,1.05,1.75,ZN,ZN+.06,{r:.02});bx('cob',22.25,22.85,1.05,1.08,ZN+.055,ZN+.07,{});g.quad('hScr',[22.3,1.12,ZN+.065],[.5,0,0],[0,.58,0],{unlit:true});g.light([22.3,1.12,ZN+.07],[.5,0,0],[0,.58,0],3,[0,0,1])}
  // 미디어 테이블: 직선 + 반원 끝(T0.65 / 반원 T0.75 휠체어 무릎)
  {bx('crG',20.2,21.8,.62,.65,3.15,4.05,{});edgeX(20.2,21.8,.65,4.05);edgeX(20.2,21.8,.65,3.15);prism('crG','cob',[[21.8,3.15],...arcP(21.8,3.6,.45,-90,90,12).slice(1,-1),[21.8,4.05]],.62,.65);
    for(const x of[20.3,21.65])bx('crG',x,x+.05,0,.62,3.25,3.95,{});g.cyl('silv',[21.95,0,3.6],[21.95,.7,3.6],.04,.04,{seg:14});
    for(const x of[20.55,21.15]){g.box('ink',[x,.66,3.5],[.28,.012,.2],{rx:-.3});g.box('hScr',[x,.665,3.49],[.25,.004,.17],{rx:-.3});g.cyl('crG',[x,0,4.3],[x,.42,4.3],.17,.17,{seg:24});g.cyl('cobF',[x,.42,4.3],[x,.47,4.3],.17,.17,{seg:24})}
    solid(20.2,22.25,3.15,4.05)}
  // 게임 프레임 3(동벽, 0.6 × 0.6 @0.7 / 1.0 / 1.3)
  for(const[z,h]of[[2.6,.7],[3.4,1.0],[4.2,1.3]]){bx('crG',24.06,24.36,h,h+.6,z-.3,z+.3,{r:.03});bx('cob',24.05,24.07,h,h+.6,z-.3,z+.3,{});g.quad('hScr',[24.045,h+.08,z+.24],[0,0,-.48],[0,.44,0],{unlit:true});g.light([24.04,h+.08,z+.24],[0,0,-.48],[0,.44,0],3,[-1,0,0]);
    g.box('crG',[24.0,h-.02,z],[.2,.04,.5],{});for(const[a,m]of[[-.12,'oraG'],[0,'cob'],[.12,'oraG']])g.cyl(m,[23.98,h,z+a],[23.98,h+.025,z+a],.025,.025,{seg:12});solid(23.9,24.36,z-.3,z+.3)}
  // 숍 · 안내 카운터(오렌지 L) + IP · 굿즈 동벽
  {bx('crG',20.3,21.95,0,.95,6.35,6.85,{r:.03});bx('crG',20.3,20.75,0,.95,6.85,7.9,{r:.03});
    bx('cob',20.28,21.97,.95,.99,6.33,6.87,{});bx('cob',20.28,20.77,.95,.99,6.85,7.92,{});for(const[z,m]of[[6.6,'cob'],[7.3,'oraG']])g.box(m,[20.55,1.07,z],[.2,.16,.16],{r:.01});K.stack(21.5,.99,6.6,3,.2);solid(20.3,21.95,6.35,6.85);solid(20.3,20.75,6.85,7.9);
    shelf([24.12,0,7.075],-PI/2,2.95,.4,2.1,5,'crG',{face:.6,bay:.6,kick:.1,kickM:'shadowG'});edgeV(23.92,0,2.1,5.58,5.62);edgeV(23.92,0,2.1,8.53,8.57);solid(23.8,24.36,5.6,8.55);
    for(let k=0;k<10;k++){const z=5.85+(k%5)*.55,y=[.5,.9,1.3,1.7][k%4],m=['cob','oraG','crG','trnP'][k%4];g.box(m,[24.0,y+.1,z],[.16,.18,.14],{r:.02})}}
  // ───────── ⑨ 책장 문 A · 계단 밑 기존 공간(냉장고 문 B 머스터드)
  // ───────── 볼록 거울(계단 발치 기둥)
  g.ell('steel',[8.56,2.25,2.8],[.16,.16,.04],{seg:20,nv:10});
  // ───────── 책장 문 A(레퍼런스 6 의 레드 책 하우스): 앞표지 진열 + 노랑 원형 창 하나
  shelf([8.79,0,7.325],PI/2,1.95,.38,2.5,6,'crG',{face:.45,solid:false,kickM:'shadowG'});solid(8.6,8.98,6.35,8.3);
  bx('cr',8.6,8.98,2.5,4.02,5.15,8.3,{skip:'y-'});bx('crG',8.6,8.98,0,4.02,8.3,8.42,{});bx('crG',8.56,8.98,0,4.02,5.0,5.2,{});
  {const W=1.12,D=.3,th=.95,H=[8.98,6.35],U=[Math.sin(th),0,-Math.cos(th)],N=[Math.cos(th),0,Math.sin(th)];const c=V.sub(V.add([H[0],0,H[1]],V.mul(U,W/2)),V.mul(N,D/2));
    shelf(c,PI/2-th,W,D,2.45,6,'crG',{face:.45,solid:false,kickM:'shadowG'});bx('cob',8.6,8.98,0,2.5,5.2,5.225,{});bx('cob',8.6,8.98,2.475,2.5,5.2,6.35,{});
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
