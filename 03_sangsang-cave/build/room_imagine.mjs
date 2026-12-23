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

  // ───────── ① 콘텐츠 월 「지층 벽」(9.2~16.0): 층마다 다른 물결로 출렁이는 크림 띠 + 불규칙 칸 + 층을 뚫는 동굴 포켓
  {const X0=9.2,X1=16.0,zW=.8,YS=[0,.5,1.02,1.52,2.04,2.6],TH=.06,SL=.05;
    const dep=(x,L)=>.46+.2*Math.sin(x*1.15+L*1.7)+.06*Math.sin(x*3.1+L);
    const PK=[{x0:9.75,x1:11.05,y0:0,y1:1.02,t:'read'},{x0:12.35,x1:13.05,y0:.5,y1:1.52,t:'phone'},{x0:14.85,x1:15.8,y0:0,y1:2.04,t:'door'},{x0:13.4,x1:14.35,y0:1.52,y1:2.6,t:'ip'}];
    const inPK=(x,y)=>PK.find(p=>x>p.x0-.001&&x<p.x1+.001&&y>p.y0+.01&&y<p.y1-.01);
    bx('cob',X0,X1,0,2.75,.76,zW,{dens:8});bx('crG',X0,X1,2.6,2.75,zW,zW+.35,{});solid(X0,X1,.7,1.5);
    // 띠(슬래브) + 실버 앞선 + 아래 숨은 빛 띠
    for(let L=0;L<YS.length;L++){const y=YS[L];if(L===YS.length-1)break;const front=[];
      for(let x=X0;x<X1-1e-6;x+=SL){const xm=x+SL/2;if(inPK(xm,y))continue;const d=dep(xm,L);bx('crG',x,x+SL+.001,y,y+TH,zW,zW+d,{});front.push([xm,d])}
      }
    // 불규칙 칸막이 + 내용(책 70% · IP 오브제 · 빈 빛 칸)
    const WS=[.95,.62,1.25,.78,1.08,.55,.9,.7,1.15];let ci=0;
    for(let L=0;L<YS.length-1;L++){const y0=YS[L]+TH,y1=YS[L+1];let x=X0+(L*.37)%.6;const cuts=[X0];while(x<X1){x+=WS[(L*3+cuts.length)%WS.length];if(x<X1-.3)cuts.push(x)}cuts.push(X1);
      for(let i=0;i<cuts.length-1;i++){const a=cuts[i],b=cuts[i+1],xm=(a+b)/2;if(PK.some(p=>a<p.x1&&b>p.x0&&y0<p.y1&&y1>p.y0)){continue}
        let md=9;for(let q=a;q<=b;q+=SL)md=Math.min(md,dep(q,L),L+1<YS.length-1?dep(q,L+1):9);md=Math.max(.24,Math.min(md,dep(xm,L)));
        if(i>0)bx('crG',a-.025,a+.025,y0,y1,zW,zW+Math.min(dep(a,L),L+1<YS.length-1?dep(a,L+1):dep(a,L)),{});
        const h=y1-y0,r=(ci++*37%100)/100,zf=zW+md-.02;
        if(r<.8)g.books([a+.04,y0,zf],[1,0,0],[0,0,1],b-a-.08,h-.05,K.R,{fam:(ci+L)%3,depth:Math.min(.2,md-.04)});
        else if(r<.9){g.cover([xm-.15,y0,zf-.08],.2,.28,0,.25,ci%32);const m=['redG','silv','oraG','cob','crG'][ci%5];if(ci%2)g.ell(m,[xm+.2,y0+.17,zW+md*.55],[.08,.17,.08],{seg:18,nv:10});else{g.box(m,[xm+.2,y0+.09,zW+md*.55],[.16,.18,.16],{ry:.5});g.box(m,[xm+.22,y0+.26,zW+md*.55],[.12,.16,.12],{ry:1.1})}}
        else g.light([a+.05,y1-.03,zW+.08],[b-a-.1,0,0],[0,0,.08],4,[0,-1,0],{warm:1})}}
    // 동굴 포켓: 둥근 사각 실버 테두리 + 터널 면 + 안쪽 색
    for(const p of PK){const zF=zW+.72,inM=p.t==='read'?'crF2':p.t==='phone'?'redG':p.t==='door'?'oraG':'cob';bx(inM,p.x0,p.x1,p.y0,p.y1,zW,zW+.01,{});
      bx('crG',p.x0-.05,p.x0,p.y0,p.y1,zW,zF,{});bx('crG',p.x1,p.x1+.05,p.y0,p.y1,zW,zF,{});bx(p.t==='read'?'crG':inM,p.x0,p.x1,p.y0,p.y0+.04,zW,zF,{});bx('crG',p.x0-.05,p.x1+.05,p.y1-.04,p.y1+.02,zW,zF,{});
      bx('crG',p.x0-.05,p.x1+.05,p.y0-.02,p.y0,zW,zF,{});
      g.light([p.x0+.08,p.y1-.06,zW+.15],[p.x1-p.x0-.16,0,0],[0,0,.2],8,[0,-1,0],{warm:1});
      if(p.t==='read'){bx('cobF',p.x0+.03,p.x1-.03,p.y0+.04,p.y0+.2,zW+.02,zF+.05,{r:.05});bx('cobF',p.x0+.05,p.x1-.05,p.y0+.2,p.y0+.55,zW+.02,zW+.18,{r:.06});for(let k=0;k<4;k++)g.cover([p.x0+.2+k*.28,p.y1-.36,zW+.05],.2,.27,0,.1,k*5+3)}
      if(p.t==='phone'){const cx=(p.x0+p.x1)/2;pipe('silv',[[cx-.18,1.25,zW+.12],[cx-.12,1.02,zW+.14],[cx+.12,1.02,zW+.14],[cx+.18,1.25,zW+.12]],.04,.15,{seg:14});for(const s of[-1,1])g.ell('silv',[cx+s*.19,1.29,zW+.13],[.07,.055,.08],{seg:16,nv:8});pipe('ink',[[cx+.2,1.22,zW+.1],[cx+.24,.85,zW+.16],[cx+.05,.66,zW+.2]],.009,.08,{seg:6})}
      if(p.t==='door'){const W=p.x1-p.x0-.04,th=.45,hx=p.x0+.02;g.box('oraG',[hx+Math.cos(th)*W/2,(p.y0+p.y1)/2,zW+.04+Math.sin(th)*W/2],[W,p.y1-p.y0-.06,.04],{ry:-th});bx('glowL',p.x0+.01,p.x0+.03,p.y0+.04,p.y1-.06,zW+.01,zW+.03,{});g.light([p.x0+.15,.05,zW+.05],[0,1.9,0],[.4,0,0],10,[0,0,1],{warm:1})}
      if(p.t==='ip'){for(let k=0;k<4;k++)g.box(k%2?'redG':'oraG',[13.88+(k%2?.06:-.04),1.62+k*.2,zW+.36],[.42-k*.06,.2,.3-k*.03],{ry:k*.45});g.ell('silv',[13.95,1.62+4*.2+.08,zW+.36],[.11,.11,.11],{seg:20,nv:10})}}}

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

  // ───────── ② 슈즈오프 카펫(코발트 큰 유기형 + 오렌지 안쪽)
  const CARP=CR([[10.0,3.6],[12.3,3.0],[14.9,3.25],[15.9,4.4],[15.2,6.1],[13.0,7.05],[10.6,7.15],[9.8,5.6]],10);
  prism('cobC','cobC',CARP,0,.014);prism('oraF','oraF',CR([[12.0,4.9],[13.6,4.75],[14.4,5.6],[13.4,6.35],[12.0,6.2]],10),.014,.02);
  // ───────── ② 서펜타인 북 아일랜드: 크림 테라조 S자 띠 — 낮은 곳은 바깥 면 서가 + 위 걸터앉는 턱, 높은 곳 두 군데(터널 · 둥근 창)
  {const C=CR([[10.55,6.6],[11.2,5.6],[12.1,4.6],[13.4,4.25],[14.6,4.6],[15.2,5.4],[14.9,6.25]],9,false),W=.6,TN=[13.4,4.25],WN=[11.62,5.12],PC=[13.0,5.6];
    const cl=v=>Math.max(0,Math.min(1,v));
    along(C,(k,m,U,N,l,ry)=>{const d1=Math.hypot(m[0]-TN[0],m[1]-TN[1]),d2=Math.hypot(m[0]-WN[0],m[1]-WN[1]),h=.46+.74*cl((1.15-d1)/.5)+.74*cl((.85-d2)/.35);
      if((m[0]-PC[0])*N[0]+(m[1]-PC[1])*N[1]<0){N=[-N[0],-N[1]]}const L2=l+.025,box=(mt,off,y0,y1,w)=>{const c=at(m,N,off);g.box(mt,[c[0],(y0+y1)/2,c[1]],[L2,y1-y0,w],{ry})};
      if(d1<.42){box('trzC',0,.86,h,W);box('oraG',0,.84,.86,W-.02);box('oraG',W/2-.01,0,.86,.02);box('oraG',-W/2+.01,0,.86,.02);box('oraF',0,0,.03,W-.04)}
      else if(h<.6){box('trzC',0,h-.07,h,W+.03);box('trzC',-.16,0,h-.07,W-.32);box('trzC',.15,0,.04,.28);
        const U2=[N[1],-N[0]],f=at(m,N,W/2-.03),p=[f[0]-U2[0]*(l/2-.01),.04,f[1]-U2[1]*(l/2-.01)];g.books(p,[U2[0],0,U2[1]],[N[0],0,N[1]],l-.02,h-.13,K.R,{fam:k%3,depth:.22})}
      else box('trzC',0,0,h,W);
      const c=m;solid(c[0]-.3,c[0]+.3,c[1]-.3,c[1]+.3)});
    // 둥근 창: 높은 띠 양면에 오렌지 원 테 + 안쪽 빛
    for(const s of[1,-1]){g.disc('oraG',[WN[0]+s*.31*.62,.78,WN[1]+s*.31*.78],.24,[s*.62,0,s*.78],{seg:32,ri:.17});g.disc('glowL',[WN[0]+s*.3*.62,.78,WN[1]+s*.3*.78],.17,[s*.62,0,s*.78],{seg:32,unlit:true})}
    g.light([TN[0]-.25,.8,TN[1]-.1],[.5,0,0],[0,0,.3],10,[0,-1,0],{warm:1})}
  // 안쪽 리딩 피트: 바닥 방석
  for(const[x,z,m]of[[12.7,5.3,'cobC'],[13.35,5.55,'crF2'],[12.85,5.95,'cobC'],[13.6,6.0,'oraF']])g.ell(m,[x,.09,z],[.26,.08,.26],{seg:22,nv:8});
  K.openBook(13.1,.17,5.6,.3,.4);
  // 바깥 라운지: 크림 부클레 곡선 소파 · 오렌지 덩어리 라운지 체어 · 포프 · 실버 타원 테이블 · 버섯 스탠드
  along(CR([[10.25,4.05],[10.9,3.55],[11.75,3.45]],8,false),(k,m,U,N,l,ry)=>{if((m[0]-12.9)*N[0]+(m[1]-5.4)*N[1]>0)N=[-N[0],-N[1]];const c=at(m,N,-.0),b=at(m,N,-.24);
    g.box('crF2',[c[0],.21,c[1]],[l+.03,.42,.62],{ry,r:.03});g.box('crF2',[b[0],.62,b[1]],[l+.03,.4,.16],{ry,r:.04});solid(m[0]-.3,m[0]+.3,m[1]-.3,m[1]+.3)});
  g.ell('oraF',[11.55,.24,6.9],[.6,.24,.42],{seg:28,nv:12});g.ell('oraF',[11.7,.56,7.12],[.52,.3,.2],{seg:28,nv:12});solid(10.95,12.15,6.5,7.3);
  stad('silv',12.0,4.2,.85,.46,0,.36);g.ell('silv',[12.0,.36,4.2],[.42,.012,.23],{seg:32,nv:6});K.stack(12.0,.37,4.2,3,.3);solid(11.55,12.45,3.95,4.45);
  for(const[x,z,m]of[[10.5,4.9,'cobC'],[14.9,3.6,'oraF'],[15.5,4.4,'crF2'],[10.2,5.8,'crF2'],[14.4,6.75,'cobC']]){g.cyl(m,[x,0,z],[x,.38,z],.23,.23,{seg:28});g.ell(m,[x,.38,z],[.23,.04,.23],{seg:28,nv:6});solid(x-.23,x+.23,z-.23,z+.23)}
  mush(12.45,.36,4.55,.8);for(const[x,z]of[[15.3,5.9],[10.6,6.4]]){g.cyl('silv',[x,0,z],[x,.02,z],.16,.16,{seg:20});g.cyl('silv',[x,0,z],[x,1.3,z],.02,.02,{seg:10});g.ell('glowL',[x,1.34,z],[.24,.15,.24],{seg:24,nv:10});g.light([x-.15,1.25,z-.15],[.3,0,0],[0,0,.3],12,[0,-1,0],{warm:1});solid(x-.18,x+.18,z-.18,z+.18)}

  // ───────── ① 스토리 폰 니치 2(기둥 동쪽 벽, 점검문 앞 비움): 크림 벽 + 오렌지 둥근 니치 + 레드 수화기
  {const z0=.86,z1=1.3;bx('crG',16.9,18.65,0,2.4,z0,z0+.04,{});for(const[a,b]of[[16.9,16.95],[17.65,17.8],[18.5,18.65]])bx('crG',a,b,0,2.4,z0,z1,{});
    for(const x of[17.3,18.15]){bx('crG',x-.35,x+.35,1.65,2.4,z0,z1,{});bx('crG',x-.35,x+.35,0,.5,z0,z1,{});bx('oraG',x-.35,x+.35,.5,1.65,z0+.04,z0+.05,{});bx('oraG',x-.35,x+.35,.5,.52,z0,z1,{});
      g.box('redG',[x,1.15,z0+.1],[.2,.28,.09],{r:.03});g.box('redG',[x-.14,1.17,z0+.16],[.06,.25,.06],{r:.025});pipe('ink',[[x-.14,1.04,z0+.17],[x-.1,.9,z0+.19],[x,.99,z0+.15]],.006,.03);
      g.light([x-.25,1.6,z0+.1],[.5,0,0],[0,0,.3],9,[0,-1,0],{warm:1})}
    bx('cob',16.9,18.65,2.4,2.44,z0,z1+.02,{});solid(16.9,18.65,z0,z1)}

  // ───────── ③ 열차 창 시트(남쪽 창 3): 크림 벽 + 둥근 모서리 깊은 실버 창틀 + 코발트 긴 좌석 + 창 사이 벽등 + 유리 밖 흐르는 빛
  {const zF=8.62,WIN=[[9.21,11.13,1.12,2.38],[12.11,12.93,.62,1.78],[14.21,15.93,.62,2.38]],X0=9.05,X1=16.45,YT=2.75;
    const xs=[...new Set([X0,X1,...WIN.flatMap(w=>[w[0],w[1]])])].sort((a,b)=>a-b);
    for(let i=0;i<xs.length-1;i++){const a=xs[i],b=xs[i+1],w=WIN.find(w=>w[0]<=a+1e-3&&w[1]>=b-1e-3);
      if(!w)bx('crG',a,b,0,YT,zF,zF+.04,{dens:8});else{bx('crG',a,b,0,w[2],zF,zF+.04,{dens:8});bx('crG',a,b,w[3],YT,zF,zF+.04,{dens:8})}}
    for(const[a,b,y0,y1]of WIN){const d=.26,t=.07,z0=zF-d;bx('silv',a-t,a,y0,y1,z0,zF,{});bx('silv',b,b+t,y0,y1,z0,zF,{});bx('silv',a-t,b+t,y1,y1+t,z0,zF,{});bx('silv',a-t,b+t,y0-t,y0,z0,zF,{});
      for(const[cx,cy,sx,sy]of[[a,y1,1,-1],[b,y1,-1,-1],[a,y0,1,1],[b,y0,-1,1]])g.box('silv',[cx+sx*.06,cy+sy*.06,z0+d/2],[.2,.06,d],{rz:sx*sy*PI/4});
      bx('ink',a-.2,b+.2,y0-.2,y1+.2,8.95,8.97,{});for(let k=0;k<4;k++){const yy=y0+(y1-y0)*(.2+k*.2);bx('glowL',a-.2,b+.2,yy,yy+.012+.01*(k%2),8.93,8.945,{})}}
    bx('crG',X0+.05,X1-.05,0,.4,8.12,zF,{});for(let x=X0+.1;x<X1-.5;x+=.92)bx('cobC',x,x+.9,.4,.5,8.1,zF-.02,{r:.04});
    for(const[a,b,y0]of WIN)bx('cobC',a+.02,b-.02,.5,Math.min(y0-.08,1.0),zF-.16,zF-.02,{r:.05});
    for(const[x,m]of[[10.0,'oraF'],[14.9,'oraF'],[12.5,'crF2']])g.box(m,[x,.7,8.45],[.42,.36,.14],{r:.06});
    for(const x of[11.62,13.57]){g.ell('glowL',[x,1.75,zF-.05],[.1,.1,.05],{seg:18,nv:8});g.cyl('silv',[x,1.75,zF],[x,1.75,zF-.03],.12,.12,{seg:18});g.light([x-.1,1.6,zF-.1],[.2,0,0],[0,.3,0],8,[0,0,-1],{warm:1})}
    solid(X0,X1,8.08,8.8)}

  // ───────── ④ 계단 발치 스텝 시트(세 단) + 방석
  {for(const[k,x1]of[[0,10.45],[1,10.1],[2,9.75]])bx(['trzC','crG','crG'][k],9.0,x1,0,.22*(k+1),1.65,3.3-k*.0,{});
    for(const[x,y,z,m]of[[9.45,.66,2.0,'cobC'],[9.9,.44,2.4,'oraF'],[9.35,.66,2.85,'cobC'],[10.25,.22,2.0,'crF2']])g.ell(m,[x,y+.05,z],[.2,.06,.2],{seg:20,nv:8});solid(9.0,10.45,1.65,3.3)}

  // ───────── ⑤ 아케이드(북동): 코발트 벽 + 오렌지 아치 입구 하나, 레트로 오락기 4 + 웹툰 스테이션 3
  {const x0=19.5,x1=19.7,zc=2.8,r=.6,yc=1.8,Yt=2.6;bx('cob',x0,x1,0,Yt,.9,zc-r,{});bx('cob',x0,x1,0,Yt,zc+r,4.45,{});bx('oraG',x0,x1,0,yc,zc-r-.01,zc-r,{});bx('oraG',x0,x1,0,yc,zc+r,zc+r+.01,{});
    const n=24;for(let i=0;i<n;i++){const t1=PI*i/n,t2=PI*(i+1)/n,A=[zc+r*Math.cos(t1),yc+r*Math.sin(t1)],B=[zc+r*Math.cos(t2),yc+r*Math.sin(t2)],At=[A[0],Yt],Bt=[B[0],Yt];
      for(const x of[x0,x1])quad4('cob',[x,A[1],A[0]],[x,B[1],B[0]],[x,Bt[1],Bt[0]],[x,At[1],At[0]]);quad4('oraG',[x0,A[1],A[0]],[x0,B[1],B[0]],[x1,B[1],B[0]],[x1,A[1],A[0]]);
      const r2=r+.12,A2=[zc+r2*Math.cos(t1),yc+r2*Math.sin(t1)],B2=[zc+r2*Math.cos(t2),yc+r2*Math.sin(t2)];quad4('oraG',[x0-.005,A[1],A[0]],[x0-.005,B[1],B[0]],[x0-.005,B2[1],B2[0]],[x0-.005,A2[1],A2[0]])}
    for(const s of[-1,1])bx('oraG',x0-.006,x0-.004,0,yc,s<0?zc-r-.12:zc+r,s<0?zc-r:zc+r+.12,{});
    g.light([x0-.05,2.3,zc-.5],[0,0,1.0],[0,-.1,0],8,[-1,0,0],{warm:1});solid(x0,x1,.9,zc-r);solid(x0,x1,zc+r,4.45)}
  bx('cobC',19.7,24.3,0,.012,.92,4.45,{dens:8});bx('cob',19.7,23.15,0,2.6,.86,.9,{});
  const cab=(x,z,ry)=>{const cs=Math.cos(ry),sn=Math.sin(ry),T2=(a,y,f)=>[x+cs*a+sn*f,y,z-sn*a+cs*f],w=.72,Wv=(df,dy)=>[sn*df,dy,cs*df];
    const PF=[[-.30,0],[.28,0],[.28,.80],[.40,.86],[.40,.92],[.12,1.02],[.04,1.50],[.17,1.56],[.17,1.78],[-.30,1.78],[-.30,1.02]];
    const tris=[[10,0,1],[10,1,2],[10,2,3],[10,3,4],[10,4,5],[9,10,5],[9,5,6],[9,6,7],[9,7,8]];
    for(const a of[-w/2,w/2])g.poly('oraG',PF.map(([f,y])=>T2(a,y,f)),tris,{two:true,dens:8});
    const sk=[[1,'ink'],[2,'ink'],[3,'ink'],[4,'ink'],[5,'ink'],[6,'ink'],[7,'glowL'],[8,'ink'],[9,'ink']];g.two=true;
    for(const[k,m]of sk){const[f0,y0]=PF[k],[f1,y1]=PF[k===9?0:k+1];g.quad(m,T2(-w/2+.002,y0,f0),[cs*(w-.004),0,-sn*(w-.004)],Wv(f1-f0,y1-y0),{dens:8})}g.two=false;
    const nn=[sn*.986,.164,cs*.986],p=T2(-.25,1.068,.112),pp=[p[0]+nn[0]*.006,p[1]+nn[1]*.006,p[2]+nn[2]*.006];
    g.quad('hScr',pp,[cs*.5,0,-sn*.5],Wv(-.064,.384),{unlit:true});g.light(pp,[cs*.5,0,-sn*.5],Wv(-.064,.384),3,nn);
    for(const[a,m]of[[-.16,'silv'],[.04,'redG'],[.12,'oraG'],[.2,'cob']]){const q=T2(a,.924,.37);g.cyl(m,q,[q[0],q[1]+.02,q[2]],.022,.022,{seg:14})}
    const c=T2(0,0,.05);solid(c[0]-.4,c[0]+.4,c[2]-.4,c[2]+.4)};
  for(const x of[20.3,21.1,21.9,22.7]){cab(x,1.27,0);g.cyl('silv',[x,0,2.05],[x,.62,2.05],.025,.025,{seg:10});g.cyl('silv',[x,0,2.05],[x,.02,2.05],.17,.17,{seg:20});g.cyl('crF2',[x,.62,2.05],[x,.7,2.05],.17,.17,{seg:22})}
  {bx('cob',24.0,24.32,0,2.4,1.3,3.95,{});for(const z of[1.7,2.6,3.5]){g.quad('hScr',[23.995,.95,z-.25],[0,0,.5],[0,.8,0],{unlit:true});g.light([23.99,.95,z-.25],[0,0,.5],[0,.8,0],3,[-1,0,0]);bx('silv',23.85,24.0,.9,.93,z-.3,z+.3,{});
      g.cyl('silv',[23.45,0,z],[23.45,.62,z],.025,.025,{seg:10});g.cyl('cobC',[23.45,.62,z],[23.45,.7,z],.17,.17,{seg:22})}solid(23.85,24.36,1.3,3.95)}

  // ───────── ⑥ 상상 숍 · 안내: 곡선 카운터(리브 실버 하부 + 크림 상판 + 유리 진열 띠) + 동쪽 진열장
  along(CR([[20.6,7.7],[20.9,6.6],[21.7,5.75],[22.9,5.55]],8,false),(k,m,U,N,l,ry)=>{g.box('silv',[m[0],.42,m[1]],[l+.02,.84,.6],{ry});g.box('crG',[m[0],.88,m[1]],[l+.03,.08,.66],{ry});
    const b=at(m,N,-.18);g.box('glowL',[b[0],1.02,b[1]],[l+.02,.2,.2],{ry});solid(m[0]-.32,m[0]+.32,m[1]-.32,m[1]+.32)});
  for(let k=0;k<6;k++){const m=['cob','redG','crG','oraG','silv','cob'][k];g.box(m,[21.0+k*.28,.98,6.9-k*.22],[.16,.12,.14],{r:.01})}mush(22.5,.92,5.62,.9);
  shelf([23.95,0,6.85],-PI/2,3.3,.36,1.7,4,'crG',{face:.9,bay:.82});for(let k=0;k<12;k++){const z=5.4+(k%6)*.55,y=[.42,.84,1.26,1.68][k%4],m=['cob','redG','crG','oraG','silv'][k%5];g.box(m,[23.9,y+.1,z],[.18,.2,.14],{r:.01})}

  // ───────── ⑦ 보호자 라운지: 실버 원형 테이블 2 + 크림 · 코발트 라운드 체어
  for(const[x,z]of[[17.2,3.0],[18.2,4.2]]){g.cyl('silv',[x,0,z],[x,.7,z],.05,.05,{seg:12});g.cyl('silv',[x,0,z],[x,.02,z],.25,.25,{seg:24});g.cyl('crG',[x,.7,z],[x,.74,z],.38,.38,{seg:32});
    for(let a=0;a<4;a++){const cx=x+.62*Math.cos(a*PI/2+.4),cz=z+.62*Math.sin(a*PI/2+.4),m=a%2?'cobC':'crF2';g.cyl(m,[cx,0,cz],[cx,.44,cz],.2,.2,{seg:24});g.ell(m,[cx,.44,cz],[.2,.05,.2],{seg:24,nv:6})}
    K.stack(x,.74,z,2,.3);solid(x-.85,x+.85,z-.85,z+.85)}

  // ───────── ⑩ 천장 매입 곡선 라인 조명(평천장 안, 매달지 않음)
  {const C=CR([[10.2,3.3],[12.6,2.75],[15.4,3.1],[16.0,4.6],[14.6,6.4],[11.8,7.3],[10.0,6.6],[9.75,4.8]],10);
    for(let k=0;k<C.length;k++){const a=C[k],b=C[(k+1)%C.length],U=[b[0]-a[0],0,b[1]-a[1]],l=Math.hypot(U[0],U[2]),V=[-U[2]/l*.06,0,U[0]/l*.06];
      g.quad('panel',[a[0],CEIL-.004,a[1]],U,V,{unlit:true});if(k%4===0)g.light([a[0],CEIL-.006,a[1]],U,V,40,[0,-1,0],{ceil:1,warm:1})}}

  // ───────── 입구 신발 벤치(크림 + 실버) · 화분
  bx('crG',17.3,17.75,0,.42,6.0,8.0,{r:.04});for(let k=1;k<7;k++)bx('silv',17.28,17.3,.2,.23,6.0+k*.285-.08,6.0+k*.285+.08,{});solid(17.3,17.75,6.0,8.0);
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
