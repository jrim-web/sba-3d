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
  Object.assign(MATS,{cob:{c:'#2149a6',r:.4},cobF:{c:'#2149a6',r:.9,tex:'fab'},crG:{c:'#f1ebe0',r:.22},crF2:{c:'#efe7da',r:.9,tex:'fab'},silv:{c:'#b9bcbf',r:.4,m:.8,tex:'brush'},redG:{c:'#d13a2a',r:.14},oraG:{c:'#e0782f',r:.45},hScr:{c:'#b9d3d6',glow:1.0},creamTop:{c:'#efe8dc',r:.75,tex:'fab'},glowL:{c:'#ffe7c2',glow:1.25}});
  const D=.18;
  // ───────── 바닥 · 천장(기본 마감)
  fl('chips',8.56,24.4,.1,8.8);fl('floorIn',.1,8.56,.1,5.0);fl('skyF',.1,8.56,5.0,8.8,.008);
  ce('ceilFab',8.56,24.4,.1,8.8,CEIL,10);
  const typeB=(x,z,L=22)=>{bx('trim',x-.31,x+.31,CEIL-.01,CEIL,z-.31,z+.31,{skip:'y+'});g.quad('panel',[x-.29,CEIL-.012,z-.29],[.58,0,0],[0,0,.58],{unlit:true});g.light([x-.29,CEIL-.014,z-.29],[.58,0,0],[0,0,.58],L,[0,-1,0],{ceil:1})};
  const sa=(x,z)=>{g.cyl('trim',[x,CEIL-.02,z],[x,CEIL,z],.19,.19,{seg:28,caps:false});for(const r of[.19,.13,.07])g.disc(r===.13?'ink':'trim',[x,CEIL-.02-(.19-r)*.05,z],r,[0,-1,0],{seg:28,ri:r-.035})};
  const LX=[9.16,11.57,13.98,16.37,18.76,21.17,23.58],LZ=[2.75,4.95,7.15];
  for(const z of LZ){if(z>7)continue;g.quad("panel",[16.2,CEIL-.004,z-.02],[7.9,0,0],[0,0,.04],{unlit:true});g.light([16.2,CEIL-.006,z-.02],[7.9,0,0],[0,0,.04],120,[0,-1,0],{ceil:1,warm:1})}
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

  // ───────── 천장: 아일랜드 위 매입 선형 2줄(매달지 않음)
  for(const z of[4.0,5.6]){g.quad('panel',[11.6,CEIL-.004,z-.03],[3.8,0,0],[0,0,.06],{unlit:true});g.light([11.6,CEIL-.006,z-.03],[3.8,0,0],[0,0,.06],45,[0,-1,0],{ceil:1,warm:1})}

  // ───────── ① 창가 부스 3: 창 양옆 스테인리스 핀 + 오렌지 안감, 창 위 스테인리스 캐노피, 코발트 벤치
  for(const[a,b,sill]of[[9.21,11.13,1.12],[12.11,12.93,.62],[14.21,15.93,.62]]){const z0=7.85,z1=8.66,L0=a-.16,R0=b+.16;
    bx('silv',L0,L0+.12,0,2.55,z0,z1,{r:.02});bx('silv',R0-.12,R0,0,2.55,z0,z1,{r:.02});bx('oraG',L0+.12,L0+.13,.05,2.45,z0+.02,z1,{});bx('oraG',R0-.13,R0-.12,.05,2.45,z0+.02,z1,{});
    bx('silv',L0,R0,2.45,2.55,z0,z1,{});bx('oraG',L0+.12,R0-.12,2.44,2.45,z0+.02,z1,{});
    bx('silv',a,b,0,.38,8.2,8.62,{});bx('cobC',a+.02,b-.02,.38,.46,8.2,8.6,{r:.03});bx('crF2',a+.02,b-.02,.46,sill>1?1.05:.58,8.5,8.62,{r:.04});
    for(const[xf,sg]of[[L0,-1],[R0,1]]){if(xf<9.3||xf>16)continue;bx('silv',sg<0?xf-.3:xf,sg<0?xf:xf+.3,0,1.3,8.36,8.66,{});for(const y of[.06,.68])g.books([sg<0?xf-.01:xf+.29,y,8.37],[-1,0,0],[0,0,-1],.28,.55,K.R,{fam:1,depth:.25})}
    g.disc('silv',[L0+.131,1.7,8.25],.1,[1,0,0],{seg:28});g.disc('lampIn',[L0+.135,1.7,8.25],.085,[1,0,0],{seg:28,unlit:true});g.disc('silv',[R0-.131,1.7,8.25],.1,[-1,0,0],{seg:28});g.disc('lampIn',[R0-.135,1.7,8.25],.085,[-1,0,0],{seg:28,unlit:true});g.light([L0+.2,2.3,z0+.1],[R0-L0-.4,0,0],[0,0,.6],14,[0,-1,0],{warm:1});solid(L0,R0,z0,z1)}
  for(const x of[10.17,15.07]){g.box('film3',[x,.22,8.05],[.42,.44,.32],{});K.stack(x,.44,8.05,2,.3)}

  // ───────── ② 스텝 아일랜드(슈즈오프 = 단 위): 0.25 계단 단 · 0.42 매트 단 · 0.72 쿠션 단, 둘레 책 니치
  {const P=[];for(let k=0;k<48;k++){const t=k/48*PI*2;P.push([13.25+3.55*Math.cos(t),4.85+1.85*Math.sin(t)])}prism('cobC','cobC',P,0,.012)}
  isl(10.7,14.0,4.5,5.9,.42,'cobC',{n:[[11.85,13.0]],w:[[4.55,5.9]],s:[[10.75,11.6]]});
  isl(13.0,15.6,3.4,5.1,.72,'cobC',{n:[[13.0,15.6]],w:[[3.4,4.5]],e:[[3.4,3.9]]});
  isl(11.6,15.6,5.9,6.2,.25,'cobC',{});
  g.cyl('cobC',[13.35,.92,3.95],[15.25,.92,3.95],.14,.14,{seg:24});
  {const x0=13.1,x1=15.5,z0=3.42,z1=3.72,y0=.77,y1=1.45;bx('silv',x0,x1,y1-.03,y1,z0,z1,{});bx('silv',x0,x1,1.1,1.12,z0,z1,{});bx('cob',x0,x1,y0,y1,3.56,3.58,{});
    for(const x of[x0,13.9,14.7,x1-.02])bx('silv',x,x+.02,y0,y1,z0,z1,{});
    for(const[a,b]of[[x0+.02,13.9],[13.92,14.7],[14.72,x1-.02]])for(const y of[y0,1.12]){g.books([b-.01,y+.005,z0+.01],[-1,0,0],[0,0,-1],b-a-.03,.29,K.R,{fam:(a*7|0)%3,depth:.13});g.books([a+.02,y+.005,z1-.01],[1,0,0],[0,0,1],b-a-.03,.29,K.R,{fam:(b*5|0)%3,depth:.13})}}
  for(const[x,z,y]of[[13.6,4.6,.77],[11.7,5.55,.47]]){g.box('film3',[x,y+.23,z],[.45,.45,.45],{});fig(x,y,z,'cob',1.5);K.stack(x+.1,y,z-.1,2,.4)}
  for(const[x,z,m]of[[11.4,5.0,'crF2'],[12.9,5.45,'oraF'],[14.6,4.3,'crF2']])g.ell(m,[x,(x<13?.47:.77)+.07,z],[.26,.08,.26],{seg:22,nv:8});
  g.box('film3',[12.4,.47+.2,5.0],[.4,.4,.4],{});fig(12.4,.47,5.0,'oraG',1.35);K.openBook(12.0,.5,5.4,.4,.45);
  mush(11.15,.47,5.55,1.3);mush(15.25,.77,4.7,1.3);
  // 리스닝 스텝(오렌지 아크릴 단 + 턴테이블 · 헤드폰)
  g.box('film3',[14.9,.2,5.5],[1.2,.4,.7],{});g.cyl('ink',[14.65,.4,5.5],[14.65,.46,5.5],.17,.17,{seg:28});g.disc('redG',[14.65,.462,5.5],.06,[0,1,0],{seg:16});
  g.ell('ink',[15.15,.46,5.42],[.06,.06,.03],{seg:12,nv:6});g.ell('ink',[15.15,.46,5.62],[.06,.06,.03],{seg:12,nv:6});solid(14.3,15.5,5.15,5.85);
  // 신발장 벤치(아일랜드 동쪽, 앉아서 벗기)
  bx('silv',15.6,16.1,0,.42,3.9,5.6,{});bx('crF2',15.62,16.08,.42,.48,3.92,5.58,{r:.02});for(let k=0;k<6;k++)bx('ink',16.08,16.1,.07,.33,3.95+k*.275,4.17+k*.275,{});solid(15.6,16.1,3.9,5.6);

  // ───────── ③ 스토리 타워(아일랜드 서쪽 끝, 계단 정면): 유리 원통 컬렉션 + 받침 스토리 폰 2 + 오렌지 아크릴 핀
  {const X=11.3,Z=4.05;g.cyl('silv',[X,0,Z],[X,.85,Z],.7,.7,{seg:64});g.cyl('glowL',[X,.85,Z],[X,.865,Z],.705,.705,{seg:64});g.cyl('silv',[X,.865,Z],[X,.88,Z],.7,.7,{seg:64});
    for(const a of[2.6,3.7]){const c=Math.cos(a),s=Math.sin(a),ry=Math.atan2(-c,-s);g.box('oraG',[X+.69*c,.53,Z+.69*s],[.3,.44,.05],{ry});g.box('redG',[X+.735*c,.56,Z+.735*s],[.08,.26,.07],{ry,r:.025})}
    g.cyl('steelM',[X,.88,Z],[X,2.74,Z],.12,.12,{seg:32});for(const y of[1.38,1.9,2.4])g.cyl('silv',[X,y,Z],[X,y+.02,Z],.58,.58,{seg:64});g.cyl('silv',[X,2.74,Z],[X,2.84,Z],.64,.64,{seg:64});
    for(let k=0;k<6;k++){const a=k/6*PI*2+.3;g.cyl('silv',[X+.6*Math.cos(a),.88,Z+.6*Math.sin(a)],[X+.6*Math.cos(a),2.74,Z+.6*Math.sin(a)],.011,.011,{seg:8})}
    g.cyl('showGlass',[X,.88,Z],[X,2.74,Z],.605,.605,{seg:64,caps:false});
    [.88,1.4,1.92,2.42].forEach((y,l)=>{for(let j=0;j<7;j++){const a=j/7*PI*2+l*.4,px=X+.38*Math.cos(a),pz=Z+.38*Math.sin(a),t=(j+l)%3;
        if(t===0)fig(px,y,pz,FM[(j+l)%4],1.5);else if(t===1)K.stack(px,y,pz,3+j%3,a);else{g.box('film3',[px,y+.12,pz],[.15,.24,.15],{ry:a});fig(px,y,pz,FM[(j+2)%4],.9)}}
      g.light([X-.3,y+.46,Z-.3],[.6,0,0],[0,0,.6],14,[0,-1,0],{warm:1})});
    g.box('oraAc',[12.1,1.4,3.5],[.6,2.8,.015],{});solid(X-.7,X+.7,Z-.7,Z+.7)}

  // ───────── ④ 북 & 컬렉션 월(서쪽 끝 ~ 점검문 1 앞): 책 위주 + 아크릴 진열 칸 · 기둥 픽셀 패널
  for(const[X0,X1]of[[9.05,16.0],[16.9,18.6]]){const z0=.86,z1=1.35,YS=[0,.42,.86,1.3,1.74,2.18,2.9],n=Math.round((X1-X0)/.62),w=(X1-X0)/n;
    bx('silv',X0,X1,0,2.9,.8,z0,{});bx('crG',X0,X1,0,2.9,z0,z0+.01,{});for(const y of YS)bx('silv',X0,X1,Math.max(0,y-.025),y,z0,z1,{});
    for(let i=0;i<=n;i++)bx('silv',X0+i*w-.012,X0+i*w+.012,0,2.9,z0,z1,{});
    for(let i=0;i<n;i++){const x0=X0+i*w;g.box('film3',[x0+w/2,2.53,z1-.01],[w-.04,.66,.015],{});fig(x0+w/2,2.18,z0+.25,FM[i%4],2.2);K.stack(x0+w/2+.15,2.18,z0+.25,3,.2)}
    for(let i=0;i<n;i++)for(let r=0;r<5;r++){const x0=X0+i*w,y0=YS[r],y1=YS[r+1]-.025,t=(i*7+r*3)%7;
      if(t<4)g.books([x0+.03,y0+.005,z1-.02],[1,0,0],[0,0,1],w-.06,y1-y0-.05,K.R,{fam:(i+r)%3,depth:.3});
      else if(t===4){g.box('film3',[x0+w/2,(y0+y1)/2,z1-.15],[w-.12,y1-y0-.08,.24],{});fig(x0+w/2,y0+.02,z1-.15,FM[(i+r)%4],1.4)}
      else if(t===5){bx('glowL',x0+.04,x0+w-.04,y0+.04,y1-.04,z0+.01,z0+.02,{});fig(x0+w/2-.08,y0,z0+.25,FM[(i+r+1)%4],1.5);K.stack(x0+w/2+.1,y0,z0+.25,3,.2)}
      else{g.books([x0+.03,y0+.005,z1-.02],[1,0,0],[0,0,1],(w-.06)/2,y1-y0-.05,K.R,{fam:r%3,depth:.3});g.box(FM[i%3],[x0+w*.72,y0+.16,z1-.08],[.22,.3,.02],{rx:-.12})}}
    g.light([X0+.1,2.86,z1+.06],[X1-X0-.2,0,0],[0,0,.04],12*(X1-X0),[0,-1,0],{warm:1});solid(X0,X1,.8,z1)}
  {const P=['..OOOO..','.OOOOOO.','OOWWOWWO','OOWBOWBO','OOOOOOOO','OO.OO.OO','.OOOOOO.','..O..O..'];
    P.forEach((row,r)=>[...row].forEach((ch,c)=>{const x=16.12+c*.085,y=2.05-r*.11;bx(ch==='O'?'pixO':ch==='B'?'pixB':ch==='W'?'pixW':'inkU',x,x+.08,y-.1,y,.93,.95,{})}));
    bx('silv',16.08,16.84,1.08,2.1,.93,.94,{})}

  // ───────── ⑥ 아케이드: 코발트 벽 + 둥근 모서리 스테인리스 포털 1.6 m, 오락기 3 · 웹툰 알코브 2, 점검문 2 앞 비움
  bx('cob',19.9,20.1,0,CEIL,.86,1.9,{});bx('cob',19.9,20.1,0,CEIL,3.5,4.1,{});bx('cob',19.9,20.1,2.35,CEIL,1.9,3.5,{});
  {const a=1.9,b=3.5,y1=2.35,t=.08;bx('silv',19.86,20.14,0,y1,a,a+t,{});bx('silv',19.86,20.14,0,y1,b-t,b,{});bx('silv',19.86,20.14,y1-t,y1,a,b,{});
    for(const[zc,s]of[[a+t,1],[b-t,-1]])g.box('silv',[20.0,y1-t-.07,zc+s*.07],[.28,.06,.2],{rx:s*PI/4})}
  bx('oraG',19.9,20.1,0,2.27,1.98,2.0,{});bx('oraG',19.9,20.1,0,2.27,3.4,3.42,{});bx('oraG',19.9,20.1,2.25,2.27,1.98,3.42,{});
  fl('oraG',20.1,21.0,1.9,3.5,.008);bx('oraG',20.1,20.12,0,CEIL,.9,1.9,{});bx('oraG',20.1,24.3,0,CEIL,3.88,3.9,{});g.light([20.3,2.2,2.0],[0,0,1.4],[.4,0,0],30,[0,-1,0],{warm:1});
  sign('arc','ARCADE',1.0,.2,[19.895,2.5,2.2],[0,0,1],{bg:'#2149a6',fg:'#ffffff',glow:1.2});
  bx('cob',20.1,24.36,0,CEIL,3.9,4.1,{});
  for(const x of[20.7,21.4,22.1]){bx('ink',x-.3,x+.3,0,1.65,.95,1.5,{});bx('pixB',x-.2,x+.2,1.05,1.4,1.5,1.505,{});bx('oraG',x-.3,x+.3,.78,.84,1.5,1.62,{});g.cyl('crF2',[x,0,1.95],[x,.45,1.95],.16,.16,{seg:24});solid(x-.3,x+.3,.95,1.62)}
  for(const z of[2.7,3.5]){bx('cob',23.75,24.3,0,1.7,z-.38,z+.38,{});bx('skyB',23.73,23.75,.9,1.45,z-.28,z+.28,{});g.cyl('oraF',[23.35,0,z],[23.35,.45,z],.16,.16,{seg:24})}
  g.light([20.4,2.9,1.2],[3.2,0,0],[0,0,2.4],80,[0,-1,0],{ceil:1});

  // ───────── ⑦ 숍 · 안내: 같은 코발트 정면 — 서쪽 벽 · 남쪽 벽(진열창 2 + 정면 사인) · 카운터 개구 1.7 m
  bx('cob',19.9,20.1,0,CEIL,4.1,6.2,{});for(const[x0,x1]of[[21.8,21.95],[24.25,24.36]])bx('cob',x0,x1,0,CEIL,6.0,6.2,{});bx('cob',21.95,24.25,0,.45,6.0,6.2,{});bx('cob',21.95,24.25,2.2,CEIL,6.0,6.2,{});
  {const X0=21.95,X1=24.25,Y0=.45,Y1=2.2,nc=5,nr=5,cw=(X1-X0)/nc,ch=(Y1-Y0)/nr;bx('oraLt',X0,X1,Y0,Y1,5.83,5.84,{});
    for(let i=0;i<=nc;i++)bx('silv',X0+i*cw-.012,X0+i*cw+.012,Y0,Y1,5.84,6.22,{});for(let r=0;r<=nr;r++)bx('silv',X0,X1,Y0+r*ch-.012,Y0+r*ch+.012,5.84,6.22,{});
    for(let i=0;i<nc;i++)for(let r=0;r<nr;r++){const cx=X0+(i+.5)*cw,y=Y0+r*ch+.012,t=(i*3+r*2)%5;
      if(t===0||t===3)g.books([cx-cw/2+.03,y,6.18],[1,0,0],[0,0,1],cw-.06,ch-.06,K.R,{fam:(i+r)%3,depth:.2});
      else if(t===1)fig(cx,y,6.0,FM[(i+r)%4],1.6);else if(t===2){g.box('film3',[cx,y+.14,6.0],[cw-.14,.28,.22],{});fig(cx,y,6.0,FM[(i+r+1)%4],1.1)}else K.stack(cx,y,6.0,4,.3)}
    g.light([X0+.05,Y1-.05,5.9],[X1-X0-.1,0,0],[0,0,.25],20,[0,-1,0],{warm:1})}
  sign('sg1','SANGSANG CAVE',1.9,.26,[21.95,2.42,6.205],[1,0,0],{bg:'#2149a6',fg:'#ffffff',glow:1.25});
  sign('sg2',"THE COLLECTOR'S HIDEOUT",1.9,.11,[21.95,2.25,6.205],[1,0,0],{bg:'#2149a6',fg:'#ffd9b8',glow:1.1});
  for(let k=0;k<5;k++){const x=20.3+k*.75;bx('silv',x,x+.65,.3,2.2,4.1,4.4,{});for(const y of[.9,1.5])bx('glowL',x+.03,x+.62,y,y+.02,4.12,4.38,{});for(const y of[.32,.92,1.52])fig(x+.32,y,4.25,FM[(k+y*3|0)%4],1.4)}
  bx('silv',24.05,24.32,0,2.2,4.3,5.9,{});g.light([20.4,2.9,4.4],[3.6,0,0],[0,0,1.4],50,[0,-1,0],{ceil:1,warm:1});

  // ───────── ⑤ 북 & IP 진열(남동): 동쪽 벽 책 서가 + 낮은 그림책 진열대 2
  {const z0=6.4,z1=8.5,x0=23.75,x1=24.32,YS=[0,.45,.9,1.35,1.8,2.2],n=4,w=(z1-z0)/n;bx('silv',x0,x1,0,2.2,z0,z1,{skip:'x-'});
    for(const y of YS)bx('silv',x0,x1,Math.max(0,y-.025),y,z0,z1,{});for(let i=0;i<=n;i++)bx('silv',x0,x1,0,2.2,z0+i*w-.012,z0+i*w+.012,{});
    for(let i=0;i<n;i++)for(let r=0;r<5;r++){const a=z0+i*w,y0=YS[r],y1=YS[r+1]-.025;if((i+r)%4===3){g.box('film3',[x0+.2,(y0+y1)/2,a+w/2],[.24,y1-y0-.08,w-.12],{});fig(x0+.2,y0+.02,a+w/2,FM[(i+r)%4],1.5)}
      else g.books([x0+.02,y0+.005,a+.03],[0,0,1],[-1,0,0],w-.06,y1-y0-.05,K.R,{fam:(i+r)%3,depth:.3})}solid(x0,x1,z0,z1)}
  for(const[x,z]of[[21.6,7.4],[22.8,7.9]]){bx('crG',x-.5,x+.5,0,.45,z-.3,z+.3,{r:.03});bx('silv',x-.5,x+.5,0,.05,z-.3,z+.3,{});for(let k=0;k<4;k++)g.box(FM[k%3],[x-.36+k*.24,.62,z],[.2,.28,.02],{rx:-.2});solid(x-.5,x+.5,z-.3,z+.3)}

  // ───────── ⑧ 보호자 벤치: 코발트 숍 벽 서쪽 면 붙박이(크림 부클레 + 등받이) + 코발트 유리 테이블 2
  bx('silv',19.3,19.9,0,.4,4.2,6.1,{});bx('crF2',19.32,19.88,.4,.48,4.22,6.08,{r:.03});bx('crF2',19.72,19.9,.48,1.05,4.22,6.08,{r:.04});solid(19.3,19.9,4.2,6.1);
  for(const z of[4.55,5.75]){g.cyl('silv',[18.95,0,z],[18.95,.5,z],.03,.03,{seg:10});g.cyl('silv',[18.95,0,z],[18.95,.02,z],.14,.14,{seg:20});g.cyl('cobGl',[18.95,.5,z],[18.95,.52,z],.2,.2,{seg:32});solid(18.75,19.15,z-.2,z+.2)}

  // ───────── 중간 켜: 원형 스테인리스 북 테이블(표지 노출 + 아크릴 커버) + 스툴, 입구 축 북 타워
  {const X=17.8,Z=3.0;g.cyl('silv',[X,0,Z],[X,.72,Z],.08,.08,{seg:16});g.cyl('silv',[X,0,Z],[X,.03,Z],.35,.35,{seg:32});g.cyl('silv',[X,.7,Z],[X,.75,Z],.5,.5,{seg:48});
    for(let k=0;k<6;k++){const a=k/6*PI*2;g.box(FM[k%3],[X+.3*Math.cos(a),.765,Z+.3*Math.sin(a)],[.17,.012,.23],{ry:-a})}g.cyl('showGlass',[X,.75,Z],[X,.8,Z],.48,.48,{seg:48});
    for(const dx of[-.45,.45]){g.cyl('silv',[X+dx,0,Z-.75],[X+dx,.36,Z-.75],.03,.03,{seg:10});g.cyl('silv',[X+dx,0,Z-.75],[X+dx,.02,Z-.75],.15,.15,{seg:20});g.cyl('cobC',[X+dx,.36,Z-.75],[X+dx,.44,Z-.75],.19,.19,{seg:28})}solid(X-.5,X+.5,Z-.5,Z+.5)}
  {const X=17.3,Z=8.1;bx('silv',X-.25,X+.25,0,.05,Z-.25,Z+.25,{});for(let k=0;k<4;k++){const y=.05+k*.34;bx('silv',X-.25,X+.25,y+.32,y+.34,Z-.25,Z+.25,{});
      for(const[N,U,p]of[[[1,0,0],[0,0,-1],[X+.24,y+.005,Z+.23]],[[-1,0,0],[0,0,1],[X-.24,y+.005,Z-.23]],[[0,0,1],[1,0,0],[X-.23,y+.005,Z+.24]],[[0,0,-1],[-1,0,0],[X+.23,y+.005,Z-.24]]])g.books(p,U,N,.44,.28,K.R,{fam:k%3,depth:.12})}
    bx('cob',X-.13,X+.13,.05,1.4,Z-.13,Z+.13,{});fig(X,1.41,Z,'oraG',2);solid(X-.25,X+.25,Z-.25,Z+.25)}
  bx('cob',24.3,24.36,0,CEIL,6.2,8.7,{});bx('silv',19.88,20.12,0,CEIL,6.2,6.23,{});bx('silv',21.77,21.8,2.3,CEIL,6.0,6.2,{});
  // ───────── 식재
  for(const[x,z]of[[20.6,8.3],[16.6,2.05],[19.6,7.0]]){g.cyl('cr',[x,0,z],[x,.45,z],.22,.18,{seg:28});grass(x,.45,z,.34,30);solid(x-.22,x+.22,z-.22,z+.22)}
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
