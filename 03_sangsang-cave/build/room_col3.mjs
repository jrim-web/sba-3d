// B1 상상케이브 — THE COLLECTOR'S HIDEOUT v2 축과 방(261216)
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

  // ════════ THE COLLECTOR'S HIDEOUT v2 — 축과 방(261216): 갤러리 스트리트 → 컬렉션 타워 광장, 양면 진열 벽으로 나뉜 방들
  Object.assign(MATS,{pixO:{c:'#ff7a2a',glow:1.6},pixB:{c:'#5a86ff',glow:1.4},pixW:{c:'#fff1da',glow:1.5}});
  const FM=['oraG','cob','redG','crG'];
  // 가상 캐릭터 피규어: 둥근 몸 + 머리 + 안테나 하나(실존 IP 아님)
  const fig=(x,y,z,m,s=1)=>{g.ell(m,[x,y+.07*s,z],[.06*s,.07*s,.055*s],{seg:16,nv:8});g.ell(m==='crG'?'cob':'crG',[x,y+.165*s,z],[.048*s,.048*s,.048*s],{seg:14,nv:7});g.cyl('ink',[x,y+.205*s,z],[x,y+.245*s,z],.005*s,.005*s,{seg:6});g.ell('oraG',[x,y+.25*s,z],[.012*s,.012*s,.012*s],{seg:8,nv:5})};
  // 양면 진열 벽(z 방향으로 뻗음): 크림 하부장 + 코발트 등판 + 스테인리스 칸, 칸마다 책 · 아크릴 상자 · 빛 니치 · 앞표지
  const DWall=(xc,z0,z1,seed=0,T=.34)=>{const RW=[[.38,.82],[.84,1.28],[1.3,1.74],[1.76,2.16]];
    bx('crG',xc-T/2,xc+T/2,.05,.36,z0,z1,{});bx('silv',xc-T/2+.02,xc+T/2-.02,0,.05,z0,z1,{});bx('cob',xc-.012,xc+.012,.36,2.16,z0,z1,{});bx('silv',xc-T/2,xc+T/2,2.16,2.2,z0,z1,{});
    for(const r of RW)bx('silv',xc-T/2,xc+T/2,r[0]-.02,r[0],z0,z1,{});
    const n=Math.max(1,Math.round((z1-z0)/.56)),w=(z1-z0)/n;
    for(let i=0;i<=n;i++){const z=z0+i*w;bx('silv',xc-T/2,xc+T/2,.36,2.16,Math.max(z0,z-.012),Math.min(z1,z+.012),{})}
    for(const s of[1,-1]){for(let i=0;i<n;i++)for(let r=0;r<RW.length;r++){const t=(i*3+r*5+(s>0?2:0)+seed)%6,cz=z0+(i+.5)*w,y0=RW[r][0],h=RW[r][1]-y0,xf=xc+s*(T/2-.015);
        if(t<2)g.books([xf,y0+.005,s>0?cz+w/2-.03:cz-w/2+.03],[0,0,-s],[s,0,0],w-.06,h-.05,K.R,{fam:(i+r+seed)%3,depth:.13});
        else if(t===2){g.box('film3',[xc+s*.09,y0+.16,cz],[.12,.32,w-.16],{});fig(xc+s*.09,y0+.01,cz,FM[(i+r)%4],1.1)}
        else if(t===3){bx('glowL',s>0?xc+.012:xc-.016,s>0?xc+.016:xc-.012,y0+.03,y0+h-.04,cz-w/2+.06,cz+w/2-.06,{});fig(xc+s*.08,y0,cz-.08,FM[(i+r+1)%4],1.4);fig(xc+s*.08,y0,cz+.1,FM[(i+r+2)%4],1.0)}
        else if(t===4){K.stack(xc+s*.08,y0,cz-.1,4,.3);g.box(FM[(i+r)%3],[xc+s*.1,y0+.15,cz+.12],[.025,.3,.22],{rz:s*.12})}
        else{g.box('crG',[xc+s*.08,y0+.09,cz],[.14,.18,.14],{r:.02});g.ell(FM[(i*2+r)%4],[xc+s*.08,y0+.26,cz],[.07,.07,.07],{seg:18,nv:9})}}
      g.light([xc+s*(T/2-.02),2.13,z0+.05],[0,0,z1-z0-.1],[s*.03,0,0],9*(z1-z0),[0,-1,0],{warm:1})}
    solid(xc-T/2,xc+T/2,z0,z1)};

  // ───────── ① 갤러리 스트리트: 테라조 띠 + 가운데 스테인리스 줄눈, 천장 매입 선형 1줄
  fl('trzC',17.97,19.83,4.4,8.74,.007);bx('steel',18.885,18.915,0,.009,4.2,8.74,{});
  g.quad('panel',[18.86,CEIL-.004,4.2],[.08,0,0],[0,0,4.2],{unlit:true});g.light([18.86,CEIL-.006,4.3],[.08,0,0],[0,0,4.0],70,[0,-1,0],{ceil:1,warm:1});
  DWall(17.8,4.9,7.55,0);DWall(20.0,5.75,8.0,3);

  // ───────── ② 컬렉션 타워 광장: 테라조 원 + 원통 진열 타워(스테인리스 받침 · 스토리 폰 3 · 아크릴 원통 · 코발트 심)
  {const X=18.9,Z=2.95;g.disc('steel',[X,.009,Z],1.37,[0,1,0],{seg:72,ri:1.31});g.disc('trzC',[X,.007,Z],1.31,[0,1,0],{seg:72});
    g.cyl('silv',[X,0,Z],[X,.85,Z],.8,.8,{seg:64});g.cyl('crG',[X,.85,Z],[X,.88,Z],.82,.82,{seg:64});
    for(const a of[2.4,3.3,4.2]){const c=Math.cos(a),s=Math.sin(a),ry=Math.atan2(-c,-s);g.box('oraG',[X+.79*c,.53,Z+.79*s],[.34,.46,.05],{ry});
      g.box('redG',[X+.835*c,.56,Z+.835*s],[.08,.26,.07],{ry,r:.025});g.light([X+.95*c-.1,.84,Z+.95*s-.1],[.2,0,0],[0,0,.2],6,[0,-1,0],{warm:1})}
    g.cyl('cob',[X,.88,Z],[X,2.48,Z],.2,.2,{seg:32});for(const y of[1.385,1.905])g.cyl('silv',[X,y,Z],[X,y+.02,Z],.74,.74,{seg:64});
    g.cyl('silv',[X,2.48,Z],[X,2.58,Z],.82,.82,{seg:64});
    for(let k=0;k<6;k++){const a=k/6*PI*2+.3;g.cyl('silv',[X+.765*Math.cos(a),.88,Z+.765*Math.sin(a)],[X+.765*Math.cos(a),2.48,Z+.765*Math.sin(a)],.012,.012,{seg:8})}
    g.cyl('showGlass',[X,.88,Z],[X,2.48,Z],.775,.775,{seg:64,caps:false});
    [.88,1.405,1.925].forEach((y,l)=>{for(let j=0;j<9;j++){const a=j/9*PI*2+l*.35,px=X+.5*Math.cos(a),pz=Z+.5*Math.sin(a),t=(j+l)%3;
        if(t===0)fig(px,y,pz,FM[(j+l)%4],1.6);else if(t===1)K.stack(px,y,pz,3+j%3,a);else{g.box('film3',[px,y+.13,pz],[.17,.26,.17],{ry:a});fig(px,y,pz,FM[(j+2)%4],1.0)}}
      g.light([X-.35,y+.46,Z-.35],[.7,0,0],[0,0,.7],16,[0,-1,0],{warm:1})});
    solid(X-.82,X+.82,Z-.82,Z+.82)}

  // ───────── ⑤ 게임 컬렉션 룸: 광장 쪽은 닫힌 픽셀 라이트박스 벽(타워 배경) · 남쪽 진열장 게이트 · 오락기 4 · 웹툰 알코브 3
  bx('cob',20.0,20.2,0,2.4,.86,4.6,{});bx('silv',19.96,20.0,.36,2.38,1.0,4.56,{});bx('ink',19.955,19.96,.42,2.32,1.04,4.52,{});
  {const P=['..W.........W..','......BBB......','....BBBBBBB....','OO.BBBBWBBBB.OO','..OOOOOOOOOOO..','...BBBBBBBBB...','....BBBBBBB.W..','W.....BBB......'];
    P.forEach((row,r)=>{const y1=2.3-r*.235;[...row].forEach((ch,c)=>{const z=1.06+c*.23;bx(ch==='O'?'pixO':ch==='B'?'pixB':ch==='W'?'pixW':'inkU',19.935,19.955,y1-.21,y1,z,z+.21,{})})});
    g.light([19.9,.45,1.1],[0,1.85,0],[0,0,3.4],60,[-1,0,0],{})}
  bx('cob',20.0,22.3,0,2.4,4.4,4.6,{});bx('cob',23.5,24.36,0,2.4,4.4,4.6,{});bx('oraG',22.3,23.5,2.2,2.4,4.38,4.62,{});
  for(const a of[21.4,21.85,23.6,24.0])g.box('film3',[a,1.25,4.63],[.34,.34,.06],{});
  for(const x of[20.6,21.3,22.0,22.7]){bx('ink',x-.3,x+.3,0,1.65,.95,1.5,{});bx('pixB',x-.2,x+.2,1.05,1.4,1.5,1.505,{});bx('oraG',x-.3,x+.3,.78,.84,1.5,1.62,{});g.cyl('crF2',[x,0,1.95],[x,.45,1.95],.16,.16,{seg:24});solid(x-.3,x+.3,.95,1.62)}
  for(const z of[1.9,2.8,3.7]){bx('cob',23.75,24.3,0,1.7,z-.4,z+.4,{});bx('skyB',23.73,23.75,.9,1.45,z-.3,z+.3,{});g.cyl('oraF',[23.35,0,z],[23.35,.45,z],.16,.16,{seg:24})}

  // ───────── ⑥ 글래스 쇼룸 · 안내(동남): 유리 북벽(문 하나) · 스트리트 쪽 카운터 · 아크릴 플린스 2 · 동쪽 진열장
  for(const[a,b]of[[20.18,21.0],[22.0,24.32]]){g.box('showGlass',[(a+b)/2,1.2,5.7],[b-a,2.4,.02],{});bx('silv',a,b,2.38,2.44,5.68,5.72,{});bx('silv',a,b,0,.06,5.68,5.72,{})}
  for(const x of[20.18,21.0,22.0,23.1,24.3])bx('silv',x-.02,x+.02,0,2.44,5.68,5.72,{});
  bx('silv',20.2,20.75,0,1.0,6.1,7.9,{});bx('crG',20.18,20.77,1.0,1.04,6.08,7.92,{});bx('oraG',20.75,20.77,.3,.36,6.1,7.9,{});solid(20.2,20.75,6.1,7.9);
  for(const[x,z]of[[22.0,6.7],[22.4,7.8]]){bx('crG',x-.35,x+.35,0,.5,z-.35,z+.35,{});g.box('film3',[x,.75,z],[.6,.5,.6],{});fig(x-.1,.5,z,'oraG',1.8);K.stack(x+.15,.5,z,4,.4);solid(x-.35,x+.35,z-.35,z+.35)}
  bx('oak',23.65,24.3,0,2.2,5.8,8.5,{});for(const z of[6.2,7.0,7.8])for(const y of[.5,1.1,1.7]){bx('oraG',23.62,23.65,y,y+.45,z-.32,z+.32,{});fig(23.55,y,z,FM[(z*3+y*2|0)%4],1.3)}solid(23.65,24.3,5.8,8.5);

  // ───────── ③ 윈도 테라스 덴(슈즈오프): 코발트 카펫 · 창1 창턱까지 오르는 스테인리스 계단 테라스 · 테라스 아래 굴 2 · 창2 낮은 좌석 · 바닥 쿠션
  fl('cobC',9.2,13.3,1.45,8.6,.012);
  bx('silv',9.2,11.95,0,.4,6.0,8.66,{});bx('silv',9.2,11.95,.4,.8,6.65,8.66,{});bx('silv',9.2,11.95,.8,1.12,7.3,8.66,{});
  bx('cobC',9.3,11.85,.4,.45,6.05,6.6,{});bx('cobC',9.3,11.85,.8,.85,6.7,7.25,{});bx('cobC',9.3,11.85,1.12,1.18,7.35,8.6,{});
  for(const[a,b]of[[9.6,10.4],[10.6,11.3]]){bx('ink',a,b,.04,.34,5.995,6.0,{});bx('oraG',a-.04,b+.04,.34,.38,5.99,6.0,{});bx('oraG',a-.04,a,.04,.34,5.99,6.0,{});bx('oraG',b,b+.04,.04,.34,5.99,6.0,{})}
  solid(9.2,11.95,6.0,8.66);bx('silv',11.95,13.3,0,.4,7.9,8.66,{});bx('cobC',12.0,13.25,.4,.46,7.95,8.6,{});solid(11.95,13.3,7.9,8.66);
  for(const[x,z,m]of[[10.0,4.6,'cobC'],[10.9,4.0,'oraF'],[11.8,4.9,'crF2'],[12.6,3.9,'cobC'],[10.4,3.3,'crF2'],[12.0,2.8,'oraF']])g.ell(m,[x,.13,z],[.3,.13,.3],{seg:24,nv:9});
  for(const[x,z]of[[11.2,5.2],[12.4,5.6]]){g.box('film3',[x,.18,z],[.6,.36,.44],{r:.02});K.stack(x,.36,z,3,.2)}
  DWall(13.45,2.3,6.0,5);
  bx('silv',13.0,13.27,0,1.0,6.1,6.6,{});for(let k=0;k<3;k++)bx('cob',12.98,13.0,.1+k*.3,.35+k*.3,6.15,6.55,{});

  // ───────── ④ 아카이브 라운지: 북쪽 아카이브 서랍 벽 · 보호자 긴 테이블 · 창3 창가 데스크 · 리스닝 부스 2
  {const z0=.86,z1=1.38,YS=[0,.46,.92,1.38,1.84,2.4],X0=9.05,X1=16.0,n=14,w=(X1-X0)/n;bx('silv',X0,X1,0,2.4,.8,z0,{});
    for(const y of YS)bx('silv',X0,X1,Math.max(0,y-.02),y,z0,z1,{});for(let i=0;i<=n;i++)bx('silv',X0+i*w-.012,X0+i*w+.012,0,2.4,z0,z1,{});
    for(let i=0;i<n;i++)for(let r=0;r<5;r++){const x0=X0+i*w,y0=YS[r],y1=YS[r+1]-.02,t=(i*7+r*3)%6;
      if(t<2){bx(t?'crG':['cob','oraG','crG'][(i+r)%3],x0+.03,x0+w-.03,y0+.03,y1-.02,z1-.03,z1,{});g.box('steel',[x0+w/2,(y0+y1)/2,z1+.01],[.14,.02,.02],{})}
      else if(t<4)g.books([x0+.03,y0+.005,z1-.02],[1,0,0],[0,0,1],w-.06,y1-y0-.04,K.R,{fam:(i+r)%3,depth:.3});
      else if(t===4){bx('glowL',x0+.03,x0+w-.03,y0+.03,y1-.03,z0+.01,z0+.02,{});fig(x0+w/2,y0,(z0+z1)/2,FM[(i+r)%4],1.5)}
      else{K.stack(x0+w/2,y0,(z0+z1)/2,5,.2)}}
    g.light([X0+.1,2.36,z1+.05],[X1-X0-.2,0,0],[0,0,.04],60,[0,-1,0],{warm:1});solid(X0,X1,.8,z1)}
  bx('silv',14.3,16.9,.72,.76,3.55,4.35,{});bx('silv',14.6,16.6,0,.72,3.88,4.02,{});solid(14.3,16.9,3.55,4.35);
  for(const x of[14.7,15.35,16.0,16.6]){g.cyl('cobC',[x,0,3.2],[x,.45,3.2],.17,.17,{seg:24});g.cyl('crF2',[x,0,4.7],[x,.45,4.7],.17,.17,{seg:24})}
  bx('silv',14.2,15.95,.72,.76,8.15,8.62,{});for(const x of[14.55,15.05,15.55])g.cyl('oraF',[x,0,7.8],[x,.62,7.8],.15,.15,{seg:24});solid(14.2,15.95,8.15,8.62);
  for(const zc of[5.9,7.1]){bx('silv',17.45,17.55,0,1.8,zc-.5,zc+.5,{});bx('silv',16.35,17.55,0,1.8,zc-.5,zc-.45,{});bx('silv',16.35,17.55,0,1.8,zc+.45,zc+.5,{});bx('silv',16.35,17.55,1.75,1.8,zc-.5,zc+.5,{});
    bx('oraF',16.95,17.45,0,.42,zc-.45,zc+.45,{});bx('oraF',17.3,17.45,.42,1.2,zc-.45,zc+.45,{});bx('oraG',16.35,17.45,1.74,1.75,zc-.45,zc+.45,{});g.light([16.6,1.72,zc-.3],[.7,0,0],[0,0,.6],10,[0,-1,0],{warm:1});solid(16.35,17.55,zc-.5,zc+.5)}
  // 기둥 앞 픽셀 캐릭터 패널
  bx('oraG',16.1,16.82,.9,1.7,.93,.96,{});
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
