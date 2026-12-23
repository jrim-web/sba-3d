// B1 상상케이브 — ALT B · NIGHT LINE (덴 v2 CMF 유지 · 객차 창 · 롱시트 · 스테인리스 프레임 · 선형 조명 · 사물함의 현대적 재해석). 건축 · 계단 밑은 F-3 그대로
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
  // (천장 조명은 ALT B 본문에서)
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

  // ════════ ALT B — NIGHT LINE: 지하철을 재현하지 않는다. 객차 창 · 롱시트 · 스테인리스 프레임 · 선형 조명 · 사물함을 현대적으로 다시 쓴 「한 줄의 선」
  const T=.18;
  const prism=(mTop,mSide,pts,y0,y1)=>{const cx=pts.reduce((s,p)=>s+p[0],0)/pts.length,cz=pts.reduce((s,p)=>s+p[1],0)/pts.length;
    const P=[...pts].sort((a,b)=>Math.atan2(a[1]-cz,a[0]-cx)-Math.atan2(b[1]-cz,b[0]-cx)),n=P.length;
    for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];g.poly(mTop,[[cx,y1,cz],P3(b,y1),P3(a,y1)],[[0,1,2]],{two:true,dens:12});quad4(mSide,P3(a,y0),P3(b,y0),P3(b,y1),P3(a,y1))}};
  const H32=(i,j)=>{let h=(i*73856093)^(j*19349663);h=(h^(h>>>13))*1274126177;return((h^(h>>>16))>>>0)/4294967296};

  // ───────── 천장: 「선」 하나 — 입구 앞을 지나 계단에서 오락실까지 이어지는 매입 선형등 + 벽을 쓸어내리는 슬롯(평천장, 매다는 것 없음)
  const slot=(x0,x1,z,w,L)=>{bx('trim',x0,x1,CEIL-.012,CEIL,z-w/2-.02,z+w/2+.02,{skip:'y+'});g.quad('panel',[x0+.01,CEIL-.014,z-w/2],[x1-x0-.02,0,0],[0,0,w],{unlit:true});g.light([x0+.02,CEIL-.016,z-w/2],[x1-x0-.04,0,0],[0,0,w],L,[0,-1,0],{ceil:1,warm:1})};
  slot(9.4,23.9,5.22,.16,34);slot(9.3,16.2,7.85,.08,30);slot(19.6,23.9,2.15,.1,30);slot(20.6,23.0,6.7,.08,26);
  const dl=(x,z,L=150)=>{g.disc('trim',[x,CEIL-.004,z],.075,[0,-1,0],{seg:24});g.disc('panel',[x,CEIL-.006,z],.055,[0,-1,0],{seg:24,unlit:true});g.light([x-.08,CEIL-.008,z-.08],[.16,0,0],[0,0,.16],L,[0,-1,0],{ceil:1,warm:1})};
  for(const x of[10.4,12.2,14.0,15.8])for(const z of[3.4,6.6])dl(x,z);for(const x of[17.6,19.4,21.2,23.0])for(const z of[3.6,7.4])dl(x,z);
  bx('silv',9.6,23.6,0,.008,5.19,5.25,{});

  // ───────── ① 수집 사물함 월(9.2~16.0): 크기가 다른 컬러 스틸 사물함 — 열린 칸은 책, 닫힌 문 뒤는 IP · 숨은 콘텐츠, 큰 칸은 독서 · 전화 · 비밀 문
  {const zB=.8,DP=.46,zF=zB+DP,X=[9.2,9.65,10.1,11.05,11.5,12.0,12.45,12.95,13.4,13.95,14.4,14.85,15.75,16.0],Y=[0,.38,.78,1.18,1.58,1.98,2.38,2.62];
    bx('cob',9.2,16.0,0,2.75,.76,zB,{dens:8});bx('crG',9.2,16.0,2.62,2.75,zB,zF+.02,{});solid(9.2,16.0,.7,1.32);
    const SP=[{x0:10.1,x1:11.05,y0:0,y1:1.18,t:'read'},{x0:11.5,x1:12.0,y0:.78,y1:1.58,t:'phone'},{x0:12.45,x1:13.4,y0:1.58,y1:2.38,t:'ip'},{x0:14.85,x1:15.75,y0:0,y1:1.98,t:'door'}];
    const inSP=(a,b,y0,y1)=>SP.find(p=>a<p.x1-1e-3&&b>p.x0+1e-3&&y0<p.y1-1e-3&&y1>p.y0+1e-3);
    for(const x of X)bx('silv',x-.012,x+.012,0,2.62,zB,zF,{});
    for(let i=0;i<X.length-1;i++)for(let j=0;j<Y.length-1;j++){const a=X[i],b=X[i+1],y0=Y[j],y1=Y[j+1],w=b-a,h=y1-y0;if(inSP(a,b,y0,y1))continue;
      bx('silv',a,b,y0,y0+.015,zB,zF,{});const r=H32(i+3,j+7),xm=(a+b)/2,ym=(y0+y1)/2;
      if(j===Y.length-2){bx('crG',a+.01,b-.01,y0+.02,y1-.01,zF-.02,zF,{});continue}
      if(r<.5)g.books([a+.03,y0+.015,zF-.03],[1,0,0],[0,0,1],w-.06,h-.05,K.R,{fam:(i+j)%3,depth:Math.min(.24,DP-.08)});
      else if(r<.64){g.books([a+.03,y0+.015,zF-.03],[1,0,0],[0,0,1],w-.06,h-.05,K.R,{fam:(i+j+1)%3,depth:.22});const th=.95;g.box(j%2?'cob':'crG',[a+Math.cos(th)*(w-.02)/2,ym,zF+.01+Math.sin(th)*(w-.02)/2],[w-.02,h-.02,.02],{ry:-th})}
      else if(r<.88){const m=r<.73?'cob':r<.8?'crG':r<.85?'silv':'oraG';g.box(m,[xm,ym,zF+.01],[w-.02,h-.02,.02],{});for(const k of[0,1,2])bx('ink',a+.07,b-.07,y1-.07-k*.03,y1-.06-k*.03,zF+.021,zF+.023,{});bx('silv',b-.07,b-.05,ym-.05,ym+.05,zF+.02,zF+.04,{})}
      else{const m=['redG','oraG','silv','cob'][(i+j)%4];g.box(m,[xm,y0+.1,zB+.25],[.18,.18,.18],{ry:.4});g.ell(m===  'silv'?'redG':'silv',[xm,y0+.26,zB+.25],[.08,.08,.08],{seg:16,nv:8})}}
    for(const p of SP){const inM=p.t==='read'?'crF2':p.t==='phone'?'redG':p.t==='door'?'oraG':'oraG';bx('silv',p.x0,p.x1,p.y0,p.y0+.015,zB,zF,{});bx('silv',p.x0,p.x1,p.y1-.015,p.y1,zB,zF,{});bx(inM,p.x0+.012,p.x1-.012,p.y0+.015,p.y1-.015,zB,zB+.01,{});
      g.light([p.x0+.05,p.y1-.04,zB+.1],[p.x1-p.x0-.1,0,0],[0,0,.25],7,[0,-1,0],{warm:1});
      if(p.t==='read'){bx('cobF',p.x0+.02,p.x1-.02,.015,.2,zB+.01,zF+.1,{r:.04});bx('crF2',p.x0+.04,p.x1-.04,.2,.62,zB+.01,zB+.17,{r:.05});for(let k=0;k<3;k++)g.cover([p.x0+.15+k*.27,.75,zB+.04],.2,.27,0,.1,k*5+3)}
      if(p.t==='phone'){const cx=(p.x0+p.x1)/2;g.box('silv',[cx,1.18,zB+.06],[.22,.3,.08],{r:.02});g.box('redG',[cx-.14,1.2,zB+.12],[.06,.26,.06],{r:.025});pipe('ink',[[cx-.14,1.07,zB+.13],[cx-.1,.93,zB+.15],[cx,1.02,zB+.11]],.006,.03)}
      if(p.t==='ip'){for(let k=0;k<3;k++)g.box(k%2?'redG':'silv',[12.92,1.6+.12+k*.2,zB+.25],[.36-k*.07,.2,.26-k*.04],{ry:k*.5});const th=1.1,w=p.x1-p.x0-.02;g.box('cob',[p.x0+Math.cos(th)*w/2,(p.y0+p.y1)/2,zF+.01+Math.sin(th)*w/2],[w,p.y1-p.y0-.02,.02],{ry:-th})}
      if(p.t==='door'){const W=p.x1-p.x0-.02,th=.45;g.box('oraG',[p.x0+.01+Math.cos(th)*W/2,(p.y0+p.y1)/2,zF+.01+Math.sin(th)*W/2],[W,p.y1-p.y0-.02,.03],{ry:-th});for(const k of[0,1,2])g.box('ink',[p.x0+.01+Math.cos(th)*W/2+Math.sin(th)*.02,1.82-k*.03,zF+.01+Math.sin(th)*W/2+Math.cos(th)*.02],[W-.14,.01,.004],{ry:-th});g.light([p.x0+.1,.05,zB+.05],[0,1.8,0],[.5,0,0],10,[0,0,1],{warm:1})}}}

  // ───────── ② 슈즈오프 「엇갈린 플랫폼」: 높이가 다른 두 띠(0.18 · 0.36)가 비껴 놓이고, 그 위 마주 보는 롱시트 두 줄 사이가 통로 라운지
  prism('crG','crG',[[9.9,3.85],[14.4,3.85],[14.95,5.0],[10.45,5.0]],0,T);prism('crF2','crG',[[9.97,3.9],[14.36,3.9],[14.86,4.96],[10.5,4.96]],T-.01,T);
  prism('crG','crG',[[11.0,5.0],[15.55,5.0],[16.0,6.55],[11.45,6.55]],0,.36);prism('crF2','crG',[[11.07,5.04],[15.5,5.04],[15.92,6.5],[11.52,6.5]],.35,.36);
  // 롱시트 L1(북, 남향) — 스테인리스 받침 · 코발트 좌석 · 좌석 사이 칸막이 = 팔걸이 겸 책꽂이
  {const x0=10.25,x1=14.3,z0=3.92,z1=4.58,y=T;bx('silv',x0,x1,y,y+.24,z0+.06,z1,{});bx('silv',x0,x1,y,y+1.05,z0,z0+.05,{});
    for(let x=x0;x<x1-.1;x+=1.0)bx('cobF',x+.02,Math.min(x+.98,x1-.02),y+.24,y+.36,z0+.06,z1,{r:.04});bx('cobF',x0+.02,x1-.02,y+.38,y+.86,z0+.05,z0+.2,{r:.06});
    for(const x of[x0,11.25,12.25,13.25,x1-.03]){bx('silv',x,x+.03,y+.24,y+.72,z0+.05,z1-.05,{});}
    solid(x0,x1,z0,z1)}
  // 롱시트 L2(남, 북향) — 크림 좌석 · 코발트 등
  {const x0=11.65,x1=15.7,z0=5.95,z1=6.5,y=.36;bx('silv',x0,x1,y,y+.22,z0,z1-.06,{});bx('silv',x0,x1,y,y+.98,z1-.05,z1,{});
    for(let x=x0;x<x1-.1;x+=1.0)bx('crF2',x+.02,Math.min(x+.98,x1-.02),y+.22,y+.34,z0,z1-.06,{r:.04});bx('cobF',x0+.02,x1-.02,y+.36,y+.82,z1-.2,z1-.05,{r:.06});
    for(const x of[x0,12.65,13.65,14.65,x1-.03])bx('silv',x,x+.03,y+.22,y+.7,z0+.05,z1-.05,{});solid(x0,x1,z0,z1)}
  // 통로 테이블(레드 래커 긴 상판) · 동쪽 끝 눕는 매트
  {bx('redG',11.9,14.1,.64,.68,5.12,5.48,{});for(const x of[12.0,14.0])bx('silv',x-.02,x+.02,.36,.64,5.15,5.45,{});K.stack(12.5,.68,5.3,3,.3);K.openBook(13.3,.68,5.3,.3,.2);solid(11.9,14.1,5.12,5.48)}
  {bx('crF2',14.45,15.85,.36,.5,5.08,5.9,{r:.05});for(const[x,m]of[[14.75,'cobF'],[15.5,'crF2']])g.box(m,[x,.58,5.25],[.42,.16,.3],{r:.05});g.box('redG',[15.2,.56,5.7],[.36,.12,.3],{r:.05,ry:.3})}
  // 스테인리스 포털 두 개 + 위 「선반 레일」(짐칸 → 표지 진열), 천장에 닿지 않음
  {const PX=[10.1,15.95],Z=[3.78,6.62],Y=2.3;for(const x of PX){for(const z of Z)g.cyl('silv',[x,0,z],[x,Y,z],.03,.03,{seg:14});pipe('silv',[[x,Y,Z[0]],[x,Y,Z[1]]],.03,0,{seg:12})}
    for(const z of[4.25,6.15]){bx('silv',PX[0],PX[1],2.0,2.02,z-.17,z+.17,{});for(const x of PX)bx('silv',x-.015,x+.015,2.02,Y,z-.01,z+.01,{});for(let k=0;k<9;k++)K.stack(10.6+k*.6,2.02,z,3+(k%3),.2*(k%2?1:-1))}}

  // ───────── ③ 창 3 = 객차 벽: 리브 알루미늄 클래딩 + 깊은 창 리빌(크기 그대로) + 코발트 롱시트(창가 열람석) + 창밖 흐르는 빛 + 글자 없는 노선 띠
  {const zF=8.62,WIN=[[9.21,11.13,1.12,2.38],[12.11,12.93,.62,1.78],[14.21,15.93,.62,2.38]],X0=9.05,X1=16.45,YT=2.75;
    const xs=[...new Set([X0,X1,...WIN.flatMap(w=>[w[0],w[1]])])].sort((a,b)=>a-b);
    for(let i=0;i<xs.length-1;i++){const a=xs[i],b=xs[i+1],w=WIN.find(w=>w[0]<=a+1e-3&&w[1]>=b-1e-3);
      if(!w)bx('silv',a,b,0,YT,zF,zF+.04,{dens:8});else{bx('silv',a,b,0,w[2],zF,zF+.04,{dens:8});bx('silv',a,b,w[3],YT,zF,zF+.04,{dens:8})}}
    for(let x=X0+.06;x<X1;x+=.12)if(!WIN.some(w=>x>w[0]-.02&&x<w[1]+.02))bx('silv',x,x+.02,.5,YT,zF-.012,zF,{});
    for(const[a,b,y0,y1]of WIN){const d=.3,t=.07,z0=zF-d;bx('crG',a-t,a,y0,y1,z0,zF,{});bx('crG',b,b+t,y0,y1,z0,zF,{});bx('crG',a-t,b+t,y1,y1+t,z0,zF,{});bx('crG',a-t,b+t,y0-t,y0,z0,zF,{});
      for(const[cx,cy,sx,sy]of[[a,y1,1,-1],[b,y1,-1,-1],[a,y0,1,1],[b,y0,-1,1]])g.box('crG',[cx+sx*.05,cy+sy*.05,z0+d/2],[.16,.05,d],{rz:sx*sy*PI/4});
      bx('ink',a-.2,b+.2,y0-.2,y1+.2,8.95,8.97,{});for(let k=0;k<4;k++){const yy=y0+(y1-y0)*(.2+k*.2);bx('glowL',a-.2,b+.2,yy,yy+.012+.01*(k%2),8.93,8.945,{})}}
    bx('silv',X0+.05,X1-.05,0,.4,8.12,zF,{});for(let x=X0+.1;x<X1-.5;x+=.56)bx('cobF',x,x+.54,.4,.5,8.1,zF-.02,{r:.04});
    for(const[a,b,y0]of WIN)bx('cobF',a+.02,b-.02,.5,Math.min(y0-.08,1.0),zF-.16,zF-.02,{r:.05});
    for(const[a,b]of[[11.2,12.04],[13.0,14.14]]){bx('crG',a,b,.5,2.3,zF-.3,zF,{});for(const y of[.55,1.15,1.75]){bx('crG',a,b,y,y+.03,zF-.3,zF,{});g.books([b-.04,y+.03,zF-.29],[-1,0,0],[0,0,-1],b-a-.08,.5,K.R,{fam:1,depth:.24})}}
    solid(X0,X1,8.08,8.8);
    bx('crG',9.3,16.2,2.47,2.63,zF-.02,zF,{});bx('redG',9.4,16.1,2.545,2.56,zF-.03,zF-.02,{});
    for(let k=0;k<9;k++){const x=9.5+k*.82;g.disc('redG',[x,2.55,zF-.032],.045,[0,0,-1],{seg:16});g.disc(k%3?'crG':'cob',[x,2.55,zF-.034],.03,[0,0,-1],{seg:16})}}

  // ───────── ④ 스토리 폰 기둥 3(입구 오른쪽 북쪽 벽 앞): 스테인리스 기둥 · 코발트 면 · 레드 수화기 · 접이 의자
  for(const x of[17.3,18.05,18.8]){g.box('silv',[x,1.0,1.2],[.5,2.0,.24],{r:.01});bx('cob',x-.22,x+.22,.9,1.9,1.32,1.33,{});
    g.box('redG',[x,1.35,1.37],[.2,.26,.07],{r:.03});g.box('redG',[x+.14,1.37,1.42],[.06,.25,.06],{r:.025});pipe('ink',[[x+.14,1.24,1.43],[x+.1,1.08,1.45],[x,1.2,1.4]],.006,.03);
    bx('silv',x-.2,x+.2,.44,.47,1.32,1.7,{});bx('cobF',x-.18,x+.18,.47,.53,1.34,1.68,{r:.03});bx('crG',x-.2,x+.2,1.62,1.64,1.32,1.48,{});K.stack(x,1.64,1.4,3,.2);solid(x-.25,x+.25,1.05,1.72)}

  // ───────── ⑤ 게임 · 웹툰 라인(북동): 낮은 스테인리스 게이트 셋을 지나 — 슬림 캐비닛 줄 + 동쪽 웹툰 카운터
  bx('cob',19.5,24.32,0,.009,.92,4.5,{dens:8});
  for(const z of[1.5,2.55,3.6]){g.box('silv',[19.45,.5,z],[.06,1.0,.55],{r:.01});bx('cob',19.42,19.48,.9,.95,z-.27,z+.27,{})}
  for(const x of[20.1,20.85,21.6,22.35,23.1]){bx('silv',x-.34,x+.34,0,1.9,.95,1.58,{});bx('cob',x-.34,x+.34,0,.1,1.58,1.6,{});g.quad('hScr',[x-.27,1.08,1.581],[.54,0,0],[0,.6,0],{unlit:true});g.light([x-.27,1.08,1.585],[.54,0,0],[0,.6,0],3,[0,0,1]);
    g.box('cob',[x,.95,1.72],[.68,.05,.28],{rx:-.15});for(const[a,m]of[[-.18,'silv'],[.02,'oraG'],[.11,'oraG'],[.2,'redG']])g.cyl(m,[x+a,.97,1.7],[x+a,1.0,1.7],.022,.022,{seg:14});
    g.cyl('silv',[x,0,2.3],[x,.6,2.3],.025,.025,{seg:10});g.cyl('silv',[x,0,2.3],[x,.02,2.3],.17,.17,{seg:20});g.box('cobF',[x,.64,2.3],[.34,.07,.34],{r:.03})}
  solid(19.75,23.45,.9,1.9);
  {bx('crG',23.65,24.32,0,.95,1.5,4.4,{});bx('silv',23.6,24.32,.95,.98,1.45,4.45,{});for(const z of[1.9,2.6,3.3,4.0]){g.box('ink',[23.95,1.15,z],[.04,.3,.42],{rz:-.35});g.quad('hScr',[23.925,1.02,z-.19],[0,0,.38],[.09,.25,0],{unlit:true})}
    for(const z of[1.9,2.6,3.3,4.0]){g.cyl('silv',[23.25,0,z],[23.25,.68,z],.025,.025,{seg:10});g.cyl('silv',[23.25,0,z],[23.25,.02,z],.16,.16,{seg:20});g.box('cobF',[23.25,.72,z],[.32,.07,.32],{r:.03})}solid(23.6,24.36,1.45,4.45)}

  // ───────── ⑥ 상상 숍 · 안내 「키오스크」(입구 오른쪽): 코발트 상자 + 서비스 창 + 스테인리스 카운터, 바깥 면은 굿즈 사물함
  {const x0=20.8,x1=22.9,z0=5.6,z1=7.8,H=2.3;bx('cob',x0,x1,0,H,z0,z0+.06,{});bx('cob',x0,x1,0,H,z1-.06,z1,{});bx('cob',x0,x0+.06,0,.95,z0+.06,z1-.06,{});bx('cob',x0,x0+.06,2.0,H,z0+.06,z1-.06,{});
    bx('cob',x0,x0+.06,.95,2.0,z0+.06,z0+.22,{});bx('cob',x0,x0+.06,.95,2.0,z1-.22,z1-.06,{});bx('crG',x0-.05,x1+.05,H,H+.06,z0-.05,z1+.05,{});
    bx('silv',x0-.35,x0+.5,.95,.99,z0+.22,z1-.22,{});bx('crG',x0+.06,x1,0,H,z0+.06,z0+.08,{});bx('crG',x0+.06,x1,0,H,z1-.08,z1-.06,{});
    for(const z of[z0+.25,z1-.45])for(const y of[.6,1.1,1.6])bx('crG',x0+.5,x1-.05,y,y+.03,z,z+.2,{});
    for(let k=0;k<10;k++){const m=['cob','redG','crG','oraG','silv'][k%5];g.box(m,[x0+.7+(k%5)*.35,[.6,1.1][k/5|0]+.12,k<5?z0+.35:z1-.35],[.16,.18,.14],{r:.01})}
    for(let i=0;i<4;i++)for(let j=0;j<2;j++){const a=x0+.15+i*.48,y=.95+j*.5;bx('silv',a,a+.46,y,y+.48,z0-.3,z0,{});if((i+j)%2)g.box(['redG','crG','oraG','silv'][(i+j*2)%4],[a+.23,y+.14,z0-.15],[.18,.22,.14],{r:.01});else g.box(['cob','crG'][j],[a+.23,y+.24,z0-.01],[.44,.46,.02],{})}
    g.light([x0+.2,H-.05,z0+.3],[1.7,0,0],[0,0,1.6],10,[0,-1,0],{warm:1});solid(x0-.35,x1,z0-.3,z1);
    shelf([23.95,0,6.85],-PI/2,3.3,.36,1.7,4,'crG',{face:.9,bay:.82});for(let k=0;k<12;k++){const z=5.4+(k%6)*.55,y=[.42,.84,1.26,1.68][k%4],m=['cob','redG','crG','oraG','silv'][k%5];g.box(m,[23.9,y+.1,z],[.18,.2,.14],{r:.01})}}

  // ───────── ⑦ 보호자 「대합 벤치」: 선 옆, 플랫폼 라운지를 보는 긴 등받이 벤치 + 사이드 테이블
  {bx('silv',17.25,17.7,0,.42,2.7,4.9,{});bx('cobF',17.25,17.68,.42,.52,2.72,4.88,{r:.04});bx('crF2',17.6,17.78,.5,1.3,2.7,4.9,{r:.05});bx('silv',17.76,17.8,0,1.32,2.7,4.9,{});
    for(const z of[2.55,5.05]){g.cyl('silv',[17.5,0,z],[17.5,.55,z],.16,.16,{seg:24});g.cyl('redG',[17.5,.55,z],[17.5,.58,z],.17,.17,{seg:24})}K.stack(17.5,.58,5.05,3,.3);solid(17.25,17.8,2.4,5.2)}

  // ───────── 입구 신발 사물함 벤치(코발트 문 칸)
  {bx('silv',17.3,17.75,0,.42,6.0,8.0,{});for(let k=0;k<6;k++)bx('cob',17.28,17.3,.04,.38,6.03+k*.325,6.33+k*.325,{});for(let k=0;k<6;k++)bx('ink',17.275,17.28,.3,.31,6.08+k*.325,6.28+k*.325,{});bx('crF2',17.32,17.73,.42,.5,6.03,7.97,{r:.03});solid(17.3,17.75,6.0,8.0)}

  {g.cyl('cr',[9.35,0,2.05],[9.35,.42,2.05],.2,.16,{seg:28});grass(9.35,.42,2.05,.32,30);solid(9.13,9.57,1.83,2.27)}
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
