// B1 상상케이브 — SOFT RETRO-FUTURISM (v7 평면 · B 레퍼런스 룩 기본 + A 촉감 요소). 공간기획 · 디자이너 합의 12-16
// 아이보리 · 자작 · 오렌지레드 · 헤어라인 실버 · 코발트(면만, 테두리 없음). 천장 평면 도장 — 매입등만, 매달지 않음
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
  for(const z of LZ)for(const x of LX){if(x<16)continue;g.disc('trim',[x,CEIL-.002,z],.32,[0,-1,0],{seg:36});g.disc('panel',[x,CEIL-.004,z],.29,[0,-1,0],{seg:36,unlit:true});g.light([x-.2,CEIL-.006,z-.2],[.4,0,0],[0,0,.4],18,[0,-1,0],{ceil:1})}
  const dl=(x,z,L=150)=>{g.disc('trim',[x,CEIL-.004,z],.075,[0,-1,0],{seg:24});g.disc('panel',[x,CEIL-.006,z],.055,[0,-1,0],{seg:24,unlit:true});g.light([x-.08,CEIL-.008,z-.08],[.16,0,0],[0,0,.16],L,[0,-1,0],{ceil:1,warm:1})};
  for(const x of[10.0,11.6,13.2,14.8])for(const z of[3.9,5.7,7.3])dl(x,z);
  bx('trim',9.3,15.95,CEIL-.01,CEIL,1.72,1.86,{skip:'y+'});g.quad('panel',[9.32,CEIL-.012,1.74],[6.61,0,0],[0,0,.1],{unlit:true});g.light([9.35,CEIL-.014,1.74],[6.55,0,0],[0,0,.1],30,[0,-1,0],{ceil:1,warm:1});
  for(const z of[2.75,7.15])for(const x of[10.38,12.79,15.2,19.98,22.39])sa(x,z);
  for(const s of[[7.96,9.16,-.07,1.13],[16.06,16.86,.13,.93],[24.06,24.66,.23,.83],[8.41,8.71,8.28,8.58],[16.31,16.61,8.28,8.58],[24.21,24.51,8.28,8.58],[8.48,8.63,2.85,3.0],[8.48,8.63,4.8,4.96],[4.54,4.68,2.85,3.0],[4.54,4.68,6.41,6.55]])solid(...s);
  solid(.1,4.73,.1,5.0);solid(4.7,6.55,.85,2.25);solid(2.9,4.4,2.7,4.9);solid(-.2,.15,0,9);solid(0,24.5,-.2,.75);solid(0,24.5,8.78,9.2);solid(24.36,24.8,0,9);
  for(const[a,b,c,d]of[[8.38,8.74,8.25,8.61],[16.28,16.64,8.25,8.61],[7.93,9.19,-.1,1.16]])bx('cr',a,b,0,1.1,c,d,{skip:'y-',dens:10});

  // ═══════════════ SOFT RETRO-FUTURISM
  Object.assign(MATS,{crG:{c:'#f4efe6',r:.3},flG:{c:'#d6cfc4',r:.45,tex:'mortar'},cobF:{c:'#2346a8',r:.9,tex:'fab'},cobL:{c:'#2346a8',r:.45},oraF:{c:'#e2531f',r:.9,tex:'fab'},oraL:{c:'#e2531f',r:.4},
    silv:{c:'#b9b8b5',r:.38,m:.55},oraPC:{c:'#f2843f',r:.25,glow:.55},pcW:{c:'#fbf3e6',glow:.75},greyF:{c:'#cfd0d2',r:.9,tex:'fab'},carpet:{c:'#2b4fb0',r:.95,tex:'fab'},glowL:{c:'#ffe7c2',glow:1.25}});
  const P3=(p,y)=>[p[0],y,p[1]];
  const quad4=(m,a,b,c,d)=>g.poly(m,[a,b,c,d],[[0,1,2],[0,2,3]],{two:true,dens:16});
  const quad1=(m,a,b,c,d)=>g.poly(m,[a,b,c,d],[[0,1,2],[0,2,3]],{dens:16});
  const qN=(m,a,b,c,d,w)=>{const n=V.cross(V.sub(b,a),V.sub(c,a));V.dot(n,w)>=0?quad1(m,a,b,c,d):quad1(m,d,c,b,a)};
  const triN=(m,a,b,c,w)=>{const n=V.cross(V.sub(b,a),V.sub(c,a));g.poly(m,V.dot(n,w)>=0?[a,b,c]:[a,c,b],[[0,1,2]],{dens:12})};
  const arcP=(cx,cz,r,a0,a1,n=10)=>[...Array(n+1)].map((_,i)=>{const a=(a0+(a1-a0)*i/n)*PI/180;return[cx+r*Math.cos(a),cz+r*Math.sin(a)]});
  // 수평 압출(위에서 본 다각형 pts, 볼록): 윗면 + 옆면(바깥 법선)
  const prism=(mTop,mSide,pts,y0,y1,bot)=>{const n=pts.length,cx=pts.reduce((s,p)=>s+p[0],0)/n,cz=pts.reduce((s,p)=>s+p[1],0)/n;
    for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];triN(mTop,[cx,y1,cz],P3(a,y1),P3(b,y1),[0,1,0]);const mx=(a[0]+b[0])/2-cx,mz=(a[1]+b[1])/2-cz;qN(mSide,P3(a,y0),P3(b,y0),P3(b,y1),P3(a,y1),[mx,0,mz])}};
  const oval=(cx,cz,rx,rz,n=40)=>[...Array(n)].map((_,i)=>{const t=i/n*PI*2;return[cx+rx*Math.cos(t),cz+rz*Math.sin(t)]});
  const rr=(x0,z0,x1,z1,r)=>[...arcP(x0+r,z0+r,r,180,270,6),...arcP(x1-r,z0+r,r,270,360,6),...arcP(x1-r,z1-r,r,0,90,6),...arcP(x0+r,z1-r,r,90,180,6)];
  // 아치 리빌(xy 평면 개구, z 방향 깊이): 윗모서리 R · 안쪽 라이닝 · 앞면 테
  const arch=(x0,x1,yb,yt,r,zW,zR,mLin,mFace,w=.1,back)=>{const fz=Math.sign(zR-zW),cx=(x0+x1)/2,z0=Math.min(zW,zR),z1=Math.max(zW,zR);
    const A1=arcP(x0+r,yt-r,r,180,90,8),A2=arcP(x1-r,yt-r,r,90,0,8),e=.004,P=[[x0+e,yb],...arcP(x0+r,yt-r,r-e,180,90,8),...arcP(x1-r,yt-r,r-e,90,0,8),[x1-e,yb]];
    for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];const wv=Math.abs(a[0]-b[0])<1e-6?[cx-m[0],0,0]:[(m[0]<cx?x0+r:x1-r)-m[0],(yt-r)-m[1],0];
      qN(mLin,[a[0],a[1],zW],[b[0],b[1],zW],[b[0],b[1],zR],[a[0],a[1],zR],wv)}
    const N=[0,0,fz];if(w>0){bx(mFace,x0-w,x0,0,yt+w,z0,z1,{});bx(mFace,x1,x1+w,0,yt+w,z0,z1,{});bx(mFace,x0,x1,yt,yt+w,z0,z1,{})}
    for(const[C,arc]of[[[x0,yt],A1],[[x1,yt],A2]])for(let i=0;i<arc.length-1;i++)triN(mFace,[C[0],C[1],zR],[arc[i][0],arc[i][1],zR],[arc[i+1][0],arc[i+1][1],zR],N);
    if(back)qN(back,[x0,yb,zW+fz*.005],[x1,yb,zW+fz*.005],[x1,yt,zW+fz*.005],[x0,yt,zW+fz*.005],N)};

  // ═══ 콘텐츠 월 키트(라운드 케이스 + 니치) — 벽 프레임 F: u = 벽 따라, d = 방 쪽 깊이
  const FR=(ry,o)=>{const cs=Math.cos(ry),sn=Math.sin(ry);return{ry,U:[cs,0,-sn],N:[sn,0,cs],P:(u,y,d)=>[o[0]+u*cs+d*sn,y,o[2]-u*sn+d*cs]}};
  const rrE=(u0,y0,u1,y1,rt,rb=0,n=7)=>{const c=(cu,cy,r,a0,a1)=>r<=0?[[cu,cy]]:arcP(cu,cy,r,a0,a1,n);
    return[...(rb>0?c(u0+rb,y0+rb,rb,180,270):[[u0,y0]]),...(rb>0?c(u1-rb,y0+rb,rb,270,360):[[u1,y0]]),...(rt>0?c(u1-rt,y1-rt,rt,0,90):[[u1,y1]]),...(rt>0?c(u0+rt,y1-rt,rt,90,180):[[u0,y1]])]};
  const circE=(cu,cy,r,n=28)=>[...Array(n)].map((_,i)=>{const a=i/n*PI*2;return[cu+r*Math.cos(a),cy+r*Math.sin(a)]});
  const cen=Q=>[Q.reduce((s,p)=>s+p[0],0)/Q.length,Q.reduce((s,p)=>s+p[1],0)/Q.length];
  const hit=(Q,c,a)=>{const v=[Math.cos(a),Math.sin(a)];let best=1e9,bp=null;for(let i=0;i<Q.length;i++){const p=Q[i],q=Q[(i+1)%Q.length],e=[q[0]-p[0],q[1]-p[1]],den=v[0]*e[1]-v[1]*e[0];if(Math.abs(den)<1e-12)continue;
    const w=[p[0]-c[0],p[1]-c[1]],t=(w[0]*e[1]-w[1]*e[0])/den,s=(w[0]*v[1]-w[1]*v[0])/den;if(t>1e-9&&s>=-1e-9&&s<=1+1e-9&&t<best){best=t;bp=[c[0]+v[0]*t,c[1]+v[1]*t]}}return bp};
  // 판(앞면 = d1, 바깥 윤곽 outer, 구멍 inner) + 옆면 + 구멍 라이닝(d1→dB) + 구멍 뒤판
  const plate=(F,outer,inner,d0,d1,o={})=>{const mF=o.face??'crG',mS=o.side??mF,N=F.N,P=(p,d)=>F.P(p[0],p[1],d),W2=(nu,ny)=>V.add(V.mul(F.U,nu),[0,ny,0]);
    const co=cen(outer);for(let i=0;i<outer.length;i++){const a=outer[i],b=outer[(i+1)%outer.length],m=[(a[0]+b[0])/2-co[0],(a[1]+b[1])/2-co[1]];if(o.noBottom&&Math.abs(a[1]-b[1])<1e-6&&a[1]<=co[1]&&Math.abs(a[1]-Math.min(...outer.map(p=>p[1])))<1e-6)continue;qN(mS,P(a,d0),P(b,d0),P(b,d1),P(a,d1),W2(m[0],m[1]))}
    if(!inner){for(let i=0;i<outer.length;i++)triN(mF,P(co,d1),P(outer[i],d1),P(outer[(i+1)%outer.length],d1),N);return}
    const ci=cen(inner),ang=[...inner,...outer].map(p=>Math.atan2(p[1]-ci[1],p[0]-ci[0])).sort((a,b)=>a-b);
    for(let i=0;i<ang.length;i++){const a=ang[i],b=i+1<ang.length?ang[i+1]:ang[0]+PI*2;if(b-a<1e-7)continue;const p1=hit(inner,ci,a),p2=hit(inner,ci,b),q1=hit(outer,ci,a),q2=hit(outer,ci,b);if(!p1||!p2||!q1||!q2)continue;qN(mF,P(p1,d1),P(p2,d1),P(q2,d1),P(q1,d1),N)}
    const dB=o.dB??d0+.01,mL=o.lin??'birch';for(let i=0;i<inner.length;i++){const a=inner[i],b=inner[(i+1)%inner.length],m=[ci[0]-(a[0]+b[0])/2,ci[1]-(a[1]+b[1])/2];if(o.open&&Math.abs(a[1]-b[1])<1e-6&&a[1]<ci[1])continue;qN(mL,P(a,dB),P(b,dB),P(b,d1),P(a,d1),W2(m[0],m[1]))}
    if(o.back!==null)for(let i=0;i<inner.length;i++)triN(o.back??'birch',P(ci,dB),P(inner[i],dB),P(inner[(i+1)%inner.length],dB),N)};
  // 한 칸: 바깥 [u0,u1]×[y0,y1] · 구멍 종류 k
  const fb=(F,m,u0,u1,y0,y1,d0,d1,o={})=>g.box(m,F.P((u0+u1)/2,(y0+y1)/2,(d0+d1)/2),[u1-u0,y1-y0,d1-d0],{ry:F.ry,...o});
  const cell=(F,u0,u1,y0,y1,D,k,o={})=>{const m=o.m??.07,rt=o.rt??0,outer=rrE(u0,y0,u1,y1,rt,0),a=u0+m,b=u1-m,c=y0+m,e=y1-m,dB=o.dB??.03,N=F.N;
    if(!k){plate(F,outer,null,0,D);return}
    if(k==='shelf'||k==='face'){const ir=o.r??.12;plate(F,outer,rrE(a,c,b,e,Math.min(ir,rt>0?Math.max(ir,rt-m):ir),ir),0,D,{lin:'birch',back:'birch',dB});
      const nb=Math.max(1,Math.round((e-c)/.36)),h=(e-c)/nb;for(let i=0;i<nb;i++){const y=c+i*h,top=y+h-(i===nb-1?Math.max(ir,rt-m):0);if(i>0)fb(F,'birch',a,b,y-.012,y+.012,dB,D-.01);
        if(top-y<.2)continue;if(k==='face'||y>1.45||(o.mix&&i%2===1)){const n=Math.max(1,Math.floor((b-a)/.26));for(let j=0;j<n;j++)g.cover(F.P(a+(b-a)*(j+.5)/n,y+.012,D-.09),.2,Math.min(.27,top-y-.04),F.ry,.15,((u0*10|0)+i*5+j)%32);fb(F,'birch',a+.01,b-.01,y+.012,y+.05,D-.05,D-.03)}
        else g.books(F.P(a+.02,y+.012,D-.012),F.U,N,b-a-.04,Math.min(.3,top-y-.02),K.R,{fam:(i+(u0*3|0))%3,depth:.2,hmin:Math.min(.2,top-y-.08),hvar:.06});
        fb(F,'glowL',a+.03,b-.03,y+h-.025,y+h-.015,D-.06,D-.04)}
      g.light(F.P(a+.04,e-.05,D+.02),V.mul(F.U,b-a-.08),[0,-(e-c)*.5,0],4,N,{warm:1});return}
    if(k==='cap'){const mc=o.c==='o'?['oraL','oraF']:['cobL','cobF'];const r=(e-c)/2;plate(F,outer,rrE(a,c,b,e,r,r),0,D,{lin:mc[0],back:mc[1],dB:.08});
      const mid=(a+b)/2;if(o.lamp){g.cyl('oraL',F.P(mid,c+.005,D*.55),F.P(mid,c+.17,D*.55),.03,.03,{seg:12});g.ell('pcW',F.P(mid,c+.2,D*.55),[.13,.08,.13],{seg:24,nv:8,unlit:true})}
      else{g.ell(o.c==='o'?'crG':'oraL',F.P(mid-.18,c+.12,D*.55),[.08,.12,.08],{seg:16,nv:8});g.ell('crG',F.P(mid-.18,c+.27,D*.55),[.07,.07,.07],{seg:16,nv:8})}
      for(const s of[.05,.28])if(mid+s+.1<b-r*.3)g.cover(F.P(mid+s,c+.005,D*.5),.18,Math.min(.24,e-c-.06),F.ry,.12,((u0*7|0)+(s*10|0))%32);
      g.light(F.P(a+r*.5,e-.03,D*.5),V.mul(F.U,b-a-r),[0,0,0].map((_,i)=>N[i]*.2),5,[0,-1,0],{warm:1});return}
    if(k==='pc'){const ir=o.r??.08;plate(F,outer,rrE(a,c,b,e,ir,ir),0,D,{lin:'crG',back:o.pcm??'oraPC',dB:.06});const n=Math.round((b-a)/.05);for(let i=0;i<=n;i++)fb(F,'pcW',a+i*(b-a)/n-.008,a+i*(b-a)/n+.008,c,e,.06,.1,{});
      g.light(F.P(a,c+.1,.2),V.mul(F.U,b-a),[0,e-c-.2,0],6,N,{warm:1});return}
    if(k==='port'){const R=Math.min(b-a,e-c)/2,cu=(a+b)/2,cy=(c+e)/2;plate(F,outer,circE(cu,cy,R),0,D,{lin:'oraL',back:'oraF',dB:.08});g.ell('pcW',F.P(cu,cy-R+.13,D*.5),[.12,.12,.12],{seg:20,nv:10,unlit:true});g.light(F.P(cu-.1,cy,D*.6),V.mul(F.U,.2),[0,0,0].map((_,i)=>N[i]*.2),5,[0,-1,0],{warm:1});return}
    if(k==='door'){plate(F,outer,rrE(a,y0,b,e,(b-a)/2,0),0,D,{lin:o.lin??'cobL',back:null,open:1,noBottom:1});return}};
  // 모듈 열: [[u0,u1,[[y0,y1,k,opt],...]],...] — 맨 위 칸 rt 로 둥근 어깨
  const run=(F,D,cols,base=.06,top=3.0)=>{let ym=0;const ct=cols.map(c=>Math.max(...c[2].map(x=>x[1])));ym=Math.max(...ct);cols.forEach(([u0,u1,cs],i)=>{fb(F,'silv',u0+.01,u1-.01,0,base,0,D-.03,{});for(const[y0,y1,k,o]of cs)cell(F,u0,u1,Math.max(y0,base),y1,D,k,o||{});if(ct[i]<ym-.01)plate(F,rrE(u0,ct[i],u1,ym,0,0),null,0,D)});
    if(ym<top-.01)plate(F,rrE(Math.min(...cols.map(c=>c[0])),ym,Math.max(...cols.map(c=>c[1])),top,0,0),null,0,D)};
  const FN=FR(0,[0,0,.86]),FS=FR(PI,[0,0,8.8]),FW=FR(PI/2,[8.6,0,0]),FE=FR(-PI/2,[24.36,0,0]);
  // ───────── 바닥: 웜그레이 리놀륨 + 슈즈오프 = 코발트 아메바 카펫(경계 = 바닥 재료가 바뀜)
  {const n=72,cx=12.85,cz=6.15;const B=[...Array(n)].map((_,i)=>{const t=i/n*PI*2,k=1+.09*Math.sin(3*t+.6)+.05*Math.sin(5*t+1.3);return[cx+3.55*k*Math.cos(t),cz+1.85*k*Math.sin(t)]}).map(([x,z])=>[Math.max(9.35,Math.min(16.45,x)),Math.max(4.45,Math.min(7.95,z))]);
    for(let i=0;i<n;i++){const a=B[i],b=B[(i+1)%n];triN('carpet',[cx,.012,cz],P3(a,.012),P3(b,.012),[0,1,0])}}

  // ───────── ① 창가: 깊은 아치 리빌(01 코발트 · 02 오렌지 · 03 코발트) + 앉는 띠 h0.42 + 사이 자작 책장 타워
  const seat=(x0,x1,z0,z1,mC)=>{bx('crG',x0,x1,0,.06,z0,z1,{});bx('silv',x0+.02,x1-.02,0,.06,z0-.003,z0,{});bx('crG',x0,x1,.34,.38,z0,z1,{});bx('crG',x0,x1,.06,.34,z1-.04,z1,{});
    const n=Math.max(1,Math.round((x1-x0)/.5)),w=(x1-x0)/n;for(let i=0;i<=n;i++)bx('birch',x0+i*w-.012,x0+i*w+.012,.06,.34,z0,z1-.04,{});
    for(let i=0;i<n;i++){const a=x0+i*w+.015,b=x0+(i+1)*w-.015;g.books([b,.06,z0+.03],[-1,0,0],[0,0,-1],b-a,.27,K.R,{fam:i%3,depth:.22,hmin:.18,hvar:.07})}
    bx(mC,x0+.01,x1-.01,.38,.46,z0+.01,z1-.02,{r:.04})};
  const W=[[9.21,11.13,2.55,.45,'cobL','cobF'],[12.11,12.93,1.95,.32,'oraL','oraF'],[14.21,15.93,2.55,.45,'cobL','cobF']];
  for(const[x0,x1,yt,r,mL,mC]of W){arch(x0,x1,0,yt,r,8.8,8.06,mL,'crG',.09);seat(x0,x1,8.06,8.79,mC);solid(x0-.09,x1+.09,8.06,8.8);
    g.light([x0+.1,yt-.06,8.15],[x1-x0-.2,0,0],[0,0,.5],9,[0,-1,0],{warm:1});for(const[x,m]of[[x0+.35,mC==='oraF'?'cobF':'oraF'],[x1-.35,'crF2']])if(x1-x0>1)g.cyl(m,[x,.58,8.25],[x,.58,8.65],.11,.11,{seg:18})}
  // 창 01 가족 플랫폼 앞 L(어른석) — 같은 띠
  // 책장 타워(자작 · 캡슐 니치 하나씩) + 기둥 감싼 빛 캡슐
  const tower=(x0,x1,kind)=>{const W_=x1-x0;seat(x0-.09,x1+.09,8.06,8.79,'cobF');shelf([(x0+x1)/2,.46,8.46],PI,W_,.4,1.64,4,'birch',{bay:.5,face:.25,kick:.08,kickM:'silv',skip:(i,j)=>kind&&j===1&&i===0});
    if(kind){const a=x0+.04,b=Math.min(x1-.04,x0+.5);arch(a,b,.86,1.3,.2,8.66,8.27,kind==='o'?'oraL':'cobL','birch',.0);g.disc('glowL',[(a+b)/2,1.08,8.6],.07,[0,0,-1],{unlit:true,seg:20});g.light([(a+b)/2-.06,1.02,8.58],[.12,0,0],[0,.12,0],3,[0,0,-1],{warm:1})}
    solid(x0,x1,8.25,8.66)};
  // 창 사이 타워 = 라운드 크림 케이스(자작 책칸 · 포트홀 · 캡슐) — 좌석 띠 위
  seat(11.13,12.11,8.06,8.79,'cobF');seat(12.93,14.21,8.06,8.79,'cobF');
  {const T=(u0,u1,cs)=>{run(FS,.74,[[u0,u1,cs.map(c=>[c[0],c[1],c[2],{dB:.39,...(c[3]||{})}])]],.46,2.64)};
    T(-12.02,-11.22,[[.46,2.05,'shelf',{rt:.35,mix:1}]]);
    T(-14.12,-13.02,[[.46,2.05,'shelf',{rt:.35}]]);
    fb(FS,'crG',-16.2,-9.12,2.64,3.0,0,.74);fb(FS,'crG',-13.02,-12.02,2.04,2.64,0,.74);solid(11.22,12.02,8.06,8.8);solid(13.02,14.12,8.06,8.8)}
  g.cyl('pcW',[16.46,0,8.43],[16.46,2.6,8.43],.24,.24,{seg:28,unlit:true});g.light([16.25,.3,8.2],[0,2.0,0],[.4,0,0],10,[0,0,-1],{warm:1});solid(16.2,16.72,8.18,8.66);
  // 벽의 둥근 포트홀 등


  // ───────── ② 중앙: 반원 아지트(크림 볼트 · 안 오렌지 펠트) + 크림 단 섬(책칸 · 구 무드등) — 레퍼런스 룩 12-16 r2
  const vault=(c,A,L,R,t,y0,mOut,mIn,mEnd,back,n=18)=>{const B=[-A[2],0,A[0]],P=(u,w,y)=>[c[0]+A[0]*u+B[0]*w,y,c[2]+A[2]*u+B[2]*w],Ri=R-t;
    for(let k=0;k<n;k++){const a=k/n*PI,b=(k+1)/n*PI,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),nm=V.add(V.mul(B,Math.cos((a+b)/2)),[0,Math.sin((a+b)/2),0]);
      qN(mOut,P(-L/2,R*ca,y0+R*sa),P(L/2,R*ca,y0+R*sa),P(L/2,R*cb,y0+R*sb),P(-L/2,R*cb,y0+R*sb),nm);
      qN(mIn,P(-L/2,Ri*ca,y0+Ri*sa),P(L/2,Ri*ca,y0+Ri*sa),P(L/2,Ri*cb,y0+Ri*sb),P(-L/2,Ri*cb,y0+Ri*sb),V.mul(nm,-1));
      for(const s of[1,-1])qN(mEnd,P(s*L/2,R*ca,y0+R*sa),P(s*L/2,R*cb,y0+R*sb),P(s*L/2,Ri*cb,y0+Ri*sb),P(s*L/2,Ri*ca,y0+Ri*sa),V.mul(A,s));
      if(back)triN(back,P(-L/2+.03,0,y0),P(-L/2+.03,Ri*ca,y0+Ri*sa),P(-L/2+.03,Ri*cb,y0+Ri*sb),V.mul(A,1))}
    return P};
  {const cx=14.25,cz=6.1;prism('silv','silv',oval(cx,cz,1.33,.76,56),0,.05);const T=oval(cx,cz,1.35,.78,40);prism('crF2','crG',T,.05,.32);solid(12.9,15.6,5.32,6.88);
    // 단 옆면 책칸(자작 안쪽)
    for(let i=0;i<40;i++){if(i%4===3||(i>4&&i<11))continue;const a=T[i],b=T[(i+1)%40],mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,nx=mx-cx,nz=mz-cz,l=Math.hypot(nx,nz),U=V.norm([b[0]-a[0],0,b[1]-a[1]]),L=Math.hypot(b[0]-a[0],b[1]-a[1]);
      qN('birch',[a[0]+nx/l*.004,.08,a[1]+nz/l*.004],[b[0]+nx/l*.004,.08,b[1]+nz/l*.004],[b[0]+nx/l*.004,.29,b[1]+nz/l*.004],[a[0]+nx/l*.004,.29,a[1]+nz/l*.004],[nx,0,nz]);
      g.books([b[0]+nx/l*.045,.09,b[1]+nz/l*.045],V.mul(U,-1),[nx/l,0,nz/l],L-.03,.19,K.R,{fam:i%3,depth:.08,hmin:.14,hvar:.05})}
    // 반원 아지트: 축 = 동북동(입구가 홀 쪽) · 안 오렌지 펠트 · 뒤 크림 막음 + 원형 창
    const A=V.norm([.8,0,-.6]),vc=[13.9,0,6.25],P=vault(vc,A,.9,.66,.09,.32,'crF2','oraF','crG','crG');
    {const q=P(-.45+.035,0,.62),N=A;g.disc('oraL',[q[0]+N[0]*.002,.62,q[2]+N[2]*.002],.13,N,{seg:24});g.disc('pcW',[q[0]+N[0]*.004,.62,q[2]+N[2]*.004],.1,N,{seg:24,unlit:true})}
    g.box('oraF',[vc[0],.37,vc[2]],[.84,.1,1.05],{r:.04,ry:Math.atan2(-A[2],A[0])});
    {const m=P(.75,0,0);prism('oraF','oraF',oval(m[0],m[2],.42,.3,28),.32,.4)}
    g.light(P(-.3,-.25,.84),V.mul(A,.6),[-A[2]*.5,0,A[0]*.5],6,[0,-1,0],{warm:1});
    // 2단: 동쪽 크림 블록(책칸 · 구 무드등)
    {const p=rr(14.75,5.45,15.45,5.95,.18);prism('crF2','crG',p,.32,.58);g.books([15.35,.36,5.405],[-1,0,0],[0,0,-1],.5,.18,K.R,{fam:1,depth:.08,hmin:.13,hvar:.04});
      g.ell('pcW',[15.25,.71,5.75],[.13,.13,.13],{seg:24,nv:12,unlit:true});g.light([15.15,.86,5.65],[.2,0,0],[0,0,.2],7,[0,-1,0],{warm:1})}
    g.ell('pcW',[13.2,.45,6.6],[.13,.13,.13],{seg:24,nv:12,unlit:true});g.light([13.1,.6,6.5],[.2,0,0],[0,0,.2],6,[0,-1,0],{warm:1});
    for(const[x,z,ry]of[[14.6,6.72,.4],[14.95,6.45,-.3]])g.cover([x,.32,z],.22,.28,ry,.3,(x*10|0)%32);K.stack(13.0,.32,5.85,2,.3);K.openBook(15.0,.32,6.55,.5,.4)}
  // 고정형 스툴(바닥 앵커): 코발트 펠트 원통 둘 · 크림 둥근 하나
  for(const[x,z,m]of[[12.45,5.35,'cobF'],[12.25,6.85,'cobF'],[16.05,5.35,'crF2']]){g.cyl('silv',[x,0,z],[x,.04,z],.25,.25,{seg:32});g.cyl(m,[x,.04,z],[x,.38,z],.25,.25,{seg:32});g.ell(m,[x,.38,z],[.25,.04,.25],{seg:32,nv:6});solid(x-.25,x+.25,z-.25,z+.25)}

  // ───────── FRAME 엣지: 헤어라인 실버 곡면 양면 서가 H0.6(안 = 자작 책칸 · 바깥 = 표지 턱) + 끝 오렌지 PC 백라이트 + 보호자 코발트 벤치
  const lowS=(x0,x1,z0,z1)=>{const H=.6;prism('silv','silv',rr(x0,z0,x1,z1,.06),0,H);bx('birch',x0+.03,x1-.03,.05,.55,z1-.002,z1+.001,{});
    const n=Math.max(1,Math.round((x1-x0)/.5)),w=(x1-x0)/n;for(let i=0;i<n;i++){const a=x0+i*w+.03,b=x0+(i+1)*w-.03;for(const y of[.06,.31])g.books([a,y,z1+.002],[1,0,0],[0,0,1],b-a,.22,K.R,{fam:(i+(y>.1?1:0))%3,depth:.15,hmin:.15,hvar:.06});g.cover([(a+b)/2,H,z0+.1],.2,.24,PI,.25,i%32)}};
  lowS(10.5,12.55,3.5,3.95);lowS(13.25,14.2,3.5,3.95);solid(10.5,14.2,3.5,3.95);
  for(const x of[12.6,13.2]){bx('oraF',x-.03,x+.03,0,.75,3.5,3.95,{r:.03});}bx('oraF',12.58,13.22,0,.55,3.68,3.78,{r:.04});g.light([12.65,.1,3.76],[.5,0,0],[0,.45,0],5,[0,0,1],{warm:1});
  bx('birch',10.5,14.2,.04,.26,3.95,4.3,{r:.05});bx('silv',10.5,14.2,0,.04,3.95,4.3,{});bx('oraF',10.52,14.18,.26,.31,3.97,4.28,{r:.03});solid(10.5,14.2,3.95,4.3);
  // NE 곡면 — 실버
  {const fo=t=>[16.1+1.1*Math.cos(t),4.6+1.1*Math.sin(t)],fi=t=>[16.1+.65*Math.cos(t),4.6+.65*Math.sin(t)],n=24,t0=-PI/2,t1=0;
    for(let k=0;k<n;k++){const a=t0+(t1-t0)*k/n,b=t0+(t1-t0)*(k+1)/n;quad4('silv',P3(fi(a),.6),P3(fi(b),.6),P3(fo(b),.6),P3(fo(a),.6));qN('silv',P3(fo(a),0),P3(fo(b),0),P3(fo(b),.06),P3(fo(a),.06),[Math.cos(a),0,Math.sin(a)]);qN('oraPC',P3(fo(a),.06),P3(fo(b),.06),P3(fo(b),.56),P3(fo(a),.56),[Math.cos(a),0,Math.sin(a)]);qN('silv',P3(fo(a),.56),P3(fo(b),.56),P3(fo(b),.6),P3(fo(a),.6),[Math.cos(a),0,Math.sin(a)]);
      const p=fi((a+b)/2);g.books([fi(a)[0],.06,fi(a)[1]],V.norm([fi(b)[0]-fi(a)[0],0,fi(b)[1]-fi(a)[1]]),[-Math.cos(a),0,-Math.sin(a)],Math.hypot(fi(b)[0]-fi(a)[0],fi(b)[1]-fi(a)[1])-.005,.45,K.R,{fam:k%3,depth:.15});
      qN('birch',P3(fi(a),0),P3(fi(b),0),P3(fi(b),.05),P3(fi(a),.05),[-Math.cos(a),0,-Math.sin(a)])}
    for(let k=0;k<4;k++){const t=-PI/2+(k+.5)/4*PI/2,p=fo(t);g.cover([p[0]-Math.cos(t)*.08,.6,p[1]-Math.sin(t)*.08],.2,.24,PI/2-t,.3,k+11)}
    for(const t of[-PI/2+.3,-PI/4,-.3]){const p=[16.1+1.13*Math.cos(t),4.6+1.13*Math.sin(t)];g.light([p[0]-.25*Math.sin(t)*-1,.1,p[1]-.25*Math.cos(t)],[.5*-Math.sin(t),0,.5*Math.cos(t)],[0,.4,0],4,[Math.cos(t),0,Math.sin(t)],{warm:1})}
    {const t=-PI/4,x=16.1+.875*Math.cos(t),z=4.6+.875*Math.sin(t);g.cyl('oraL',[x,.6,z],[x,.84,z],.045,.045,{seg:16});g.ell('pcW',[x,.86,z],[.19,.11,.19],{seg:28,nv:8,unlit:true});g.light([x-.1,.82,z-.1],[.2,0,0],[0,0,.2],6,[0,-1,0],{warm:1})}
    bx('crG',15.9,16.1,0,.6,3.5,3.95,{});solid(15.2,17.2,3.5,4.6);solid(16.1,17.2,4.3,4.65)}
  // 보호자 벤치(남향): 크림 등판 + 코발트 펠트 좌판 + 실버 걸레받이
  {prism('silv','silv',rr(14.2,3.2,15.9,3.35,.05),0,.6);bx('crG',14.2,15.9,.06,.38,3.35,3.75,{});bx('silv',14.2,15.9,0,.06,3.35,3.75,{});bx('cobF',14.22,15.88,.38,.47,3.36,3.74,{r:.04});
    fl('greyF',14.2,15.9,3.75,4.2,.013,10);bx('birch',14.2,15.9,.04,.26,4.2,4.55,{r:.05});bx('silv',14.2,15.9,0,.04,4.2,4.55,{});bx('oraF',14.22,15.88,.26,.31,4.22,4.53,{r:.03});solid(14.2,15.9,3.25,3.75);solid(14.2,15.9,4.2,4.55)}
  // 신발: 서측 착화 벤치 · 동측 신발칸(크림 + 실버 걸레받이 + 코발트 쿠션)
  {bx('crG',10.5,10.9,.06,.35,3.95,5.3,{});bx('silv',10.5,10.9,0,.06,3.95,5.3,{});bx('cobF',10.52,10.88,.35,.42,3.97,5.28,{r:.03});for(let k=0;k<6;k++)g.box(['oraL','cobL','crG'][k%3],[10.44,.15,4.07+k*.21],[.12,.08,.18],{r:.02});solid(10.5,10.9,3.95,5.3)}
  {bx('crG',16.95,17.35,.06,.9,4.65,6.1,{r:.02});bx('silv',16.95,17.35,0,.06,4.65,6.1,{});for(const y of[.32,.6])bx('birch',16.95,17.33,y,y+.02,4.67,6.08,{});for(let k=1;k<6;k++)bx('birch',16.95,17.33,.06,.9,4.65+k*.242-.01,4.65+k*.242+.01,{});
    bx('crG',17.35,17.75,.06,.42,4.75,6.0,{});bx('silv',17.35,17.75,0,.06,4.75,6.0,{});bx('cobF',17.37,17.73,.42,.49,4.77,5.98,{r:.04});solid(16.95,17.75,4.65,6.1)}
  // ───────── ③ DISCOVERY WALL(북벽): G = 자작 격자 서가 · C = 오렌지 아치 · 캡슐 니치 · 표지 진열
  const ZN=.86;
  const Gb=(x0,x1,D=.35)=>{shelf([(x0+x1)/2,0,ZN+D/2],0,x1-x0,D,2.1,5,'birch',{bay:.45,face:.35,kick:.08,kickM:'silv'});solid(x0,x1,ZN,ZN+D)};
  // 크림 케이스 + 자작 선반 아치 서가(선반 밑 LED) · 오렌지 풀 아치 서가 — 레퍼런스 룩 r2
  const aShelf=(x0,x1,H,r,mL,D=.38,w=.07)=>{const a=x0+w,b=x1-w;arch(a,b,0,H,r,ZN,ZN+D,mL,'crG',w,'birch');bx('silv',x0,x1,0,.07,ZN+D,ZN+D+.005,{});bx('crG',x0,x1,H+w,H+w+.01,ZN,ZN+D,{});
    const top=H-r-.05;for(let y=.07,k=0;y<top;y+=.4,k++){bx('birch',a,b,y,y+.025,ZN+.01,ZN+D-.01,{});if(y+.4>top)break;
      if(k%2===1&&b-a>.7){g.books([a+.02,y+.025,ZN+D-.04],[1,0,0],[0,0,1],(b-a)/2-.05,.3,K.R,{fam:k%3,depth:.22});g.cover([(a+b)/2+(b-a)/4,y+.025,ZN+D-.08],.22,.28,0,.15,(k*7+(x0*10|0))%32)}
      else g.books([a+.02,y+.025,ZN+D-.04],[1,0,0],[0,0,1],b-a-.04,.3,K.R,{fam:(k+1)%3,depth:.22});
      bx('glowL',a+.03,b-.03,y+.39,y+.4,ZN+D-.05,ZN+D-.03,{})}
    g.light([a+.05,H*.5,ZN+D+.02],[b-a-.1,0,0],[0,H*.4,0],6,[0,0,1],{warm:1});solid(x0,x1,ZN,ZN+D)};
  aShelf(11.95,12.85,2.15,.3,'birch');aShelf(12.85,13.75,2.15,.3,'birch');aShelf(14.35,16.0,2.3,.755,'oraL');run(FW,.38,[[-5.1,-4.3,[[0,2.05,'shelf',{rt:.35}]]],[-4.3,-3.55,[[0,2.05,'shelf',{rt:.35,mix:1}]]]]);solid(8.6,9.0,3.55,5.1);
  // Cg 표지 그래픽 벽(얕음) — 자작 판 + 표지 레일
  run(FN,.38,[[9.05,10.1,[[0,2.05,'face',{rt:.35}]]],[10.1,11.2,[[0,2.05,'shelf',{rt:.35,mix:1}]]]],.06,2.4);
  fb(FN,'crG',9.05,16.02,2.4,3.0,0,.6);fb(FN,'crG',16.9,18.75,2.4,3.0,0,.6);fb(FN,'crG',11.2,11.95,1.6,2.4,0,.45);fb(FN,'crG',11.95,13.75,2.23,2.4,0,.38);fb(FN,'crG',13.75,14.35,1.6,2.4,0,.6);fb(FN,'crG',14.35,16.0,2.38,2.4,0,.38);solid(9.05,11.2,ZN,ZN+.32);
  // Ch 숨은 아치 해치 — 크림 몸체 · 오렌지 아치 안
  {bx('crG',11.2,11.95,0,1.6,ZN,ZN+.02,{});arch(11.33,11.82,0,.95,.245,ZN+.02,ZN+.45,'birch','crG',.13,'birch');bx('crG',11.2,11.95,1.08,1.6,ZN,ZN+.45,{r:.02});for(const y of[1.6])g.cover([11.57,y,ZN+.25],.2,.24,0,.12,7);solid(11.2,11.95,ZN,ZN+.45)}
  // Cn 앉는 아치 니치
  {bx('crG',13.75,14.35,0,.42,ZN,ZN+.6,{});arch(13.8,14.3,.42,1.25,.25,ZN,ZN+.6,'birch','crG',.05,'birch');bx('crG',13.75,14.35,1.3,1.6,ZN,ZN+.6,{r:.02});bx('oraF',13.8,14.3,.42,.5,ZN+.02,ZN+.58,{r:.03});g.light([13.85,1.15,ZN+.1],[.4,0,0],[0,0,.4],4,[0,-1,0],{warm:1});solid(13.75,14.35,ZN,ZN+.6)}
  // 기둥(16.06–16.86) = 반투명 PC 빛기둥으로 감쌈
  {prism('pcW','pcW',rr(16.02,.12,16.9,.97,.3),0,3.0);g.light([16.0,.3,.98],[0,2.4,0],[.9,0,0],14,[0,0,1],{warm:1})}
  // Ct · Cc 캡슐 진열: 크림 몸체 + 가로 캡슐 니치(안 오렌지 · 하나는 반투명 백라이트)
  run(FN,.42,[[16.9,17.55,[[0,2.05,'shelf',{rt:.35,mix:1}]]],[17.55,18.15,[[0,2.05,'shelf',{rt:.35}]]],[18.15,18.75,[[0,2.05,'shelf',{rt:.35}]]]],.06,2.4);solid(16.9,18.75,ZN,ZN+.42);

  // ───────── ④ STORY STATION: 공중전화 캡슐 부스(실버 쉘 · 오렌지 펠트 안) · 둥근 CRT 웹툰 · 미니 아케이드 셋
  const booth=(x0,x1,H,ph)=>{const r=(x1-x0)/2;arch(x0,x1,0,H,r,ZN,ZN+.8,'oraF','crG',.06,'oraF');const cx=(x0+x1)/2;
    g.box('silv',[cx,ph,ZN+.06],[.22,.32,.08],{r:.04});g.disc('crG',[cx,ph+.02,ZN+.101],.07,[0,0,1],{seg:20});g.box('ink',[cx-.15,ph+.03,ZN+.12],[.07,.24,.07],{r:.03});pipe('ink',[[cx-.15,ph-.1,ZN+.12],[cx-.1,ph-.28,ZN+.17],[cx,ph-.17,ZN+.1]],.006,.03);
    g.light([cx-.2,H-r*.6,ZN+.1],[.4,0,0],[0,0,.5],7,[0,-1,0],{warm:1});solid(x0-.06,x1+.06,ZN,ZN+.8)};
  booth(20.15,21.25,1.95,.95);booth(21.5,22.05,1.25,.72);
  // STORY STATION 파사드: 코발트 라운드 헤더 + 기둥 + 사인
  plate(FN,rrE(20.0,2.02,22.95,2.6,.28,0),null,0,.86,{face:'cobL'});fb(FN,'cobL',20.0,20.09,0,2.02,0,.86);fb(FN,'cobL',22.9,22.95,0,2.02,0,.86);fb(FN,'cobL',21.31,21.44,0,2.02,0,.86);fb(FN,'cobL',21.44,22.11,1.31,2.02,0,.86);fb(FN,'cobL',22.11,22.9,1.5,2.02,0,.6);
  fl('oraL',17.9,23.1,4.84,4.96,.01,8);for(const x of[20.7,22.6]){g.disc('oraL',[x,.011,4.9],.2,[0,1,0],{seg:28});g.disc('crG',[x,.012,4.9],.1,[0,1,0],{seg:24})}
  sign('stS','STORY STATION',1.2,.24,[20.95,2.18,ZN+.865],[1,0,0],{bg:'#fbf6ee',fg:'#2346a8'});
  for(const z of[2.6,3.4,4.2]){g.cyl('silv',[23.4,0,z],[23.4,.04,z],.19,.19,{seg:24});g.cyl('oraF',[23.4,.04,z],[23.4,.4,z],.19,.19,{seg:24});solid(23.21,23.59,z-.19,z+.19)}bx('silv',20.2,20.24,.3,.75,ZN+.05,ZN+.5,{});
  {bx('silv',22.2,22.9,0,.06,ZN,ZN+.5,{});bx('birch',22.2,22.9,.06,.85,ZN,ZN+.5,{r:.02});bx('crG',22.22,22.88,.85,1.5,ZN+.02,ZN+.5,{r:.12});g.ell('hScr',[22.55,1.17,ZN+.5],[.27,.24,.05],{seg:24,nv:10,unlit:true});g.light([22.35,1.0,ZN+.55],[.4,0,0],[0,.35,0],3,[0,0,1]);g.cyl('oraL',[22.8,.9,ZN+.5],[22.8,.9,ZN+.54],.03,.03,{seg:12});solid(22.2,22.9,ZN,ZN+.5)}
  run(FE,.4,[[.95,1.6,[[0,2.05,'shelf',{rt:.35}]]],[1.6,2.25,[[0,2.05,'face',{rt:.35}]]]]);
  plate(FE,rrE(2.25,1.98,4.6,3.0,0,0),null,0,.62);fb(FE,'crG',2.25,2.33,0,1.98,0,.62);fb(FE,'crG',4.52,4.6,0,1.98,0,.62);solid(23.96,24.36,.95,2.25);
  {const n=48,cx=21.1,cz=3.65;const B=[...Array(n)].map((_,i)=>{const t=i/n*PI*2,k=1+.08*Math.sin(3*t+1);return[cx+1.35*k*Math.cos(t),cz+.95*k*Math.sin(t)]});for(let i=0;i<n;i++){const a=B[i],b=B[(i+1)%n];triN('carpet',[cx,.012,cz],P3(a,.012),P3(b,.012),[0,1,0])}}
  // 미디어 테이블: 자작 상판(직선 + 반원 끝) · 실버 다리 · 코발트 펠트 스툴
  {prism('birch','silv',[...arcP(20.65,3.6,.45,90,270,10),...arcP(21.8,3.6,.45,-90,90,12)],.62,.66);for(const x of[20.7,21.7])g.cyl('silv',[x,0,3.6],[x,.62,3.6],.05,.05,{seg:16});
    for(const x of[20.55,21.15]){g.box('ink',[x,.67,3.5],[.28,.012,.2],{rx:-.3});g.box('hScr',[x,.675,3.49],[.25,.004,.17],{rx:-.3});g.cyl('silv',[x,0,4.3],[x,.06,4.3],.18,.18,{seg:24});g.cyl('cobF',[x,.06,4.3],[x,.45,4.3],.17,.17,{seg:24})}solid(20.2,22.25,3.15,4.05)}
  // 미니 아케이드 캐비닛 셋(동벽) — 조작부 높이 0.7 / 0.85 / 1.0
  [[2.6,.7],[3.4,.85],[4.2,1.0]].forEach(([z,h],i)=>{const x1=24.36,x0=23.82;bx('birch',x0,x1,0,h,z-.3,z+.3,{r:.03});bx('silv',x0,x1,0,.06,z-.3,z+.3,{});g.box('crG',[x0+.12,h+.04,z],[.3,.08,.6],{rz:.25});
    bx('crG',x0+.2,x1,h,h+.75,z-.3,z+.3,{r:.03});g.quad('hScr',[x0+.195,h+.15,z+.24],[0,0,-.48],[0,.42,0],{unlit:true});g.light([x0+.19,h+.15,z+.24],[0,0,-.48],[0,.42,0],3,[-1,0,0]);
    bx('oraPC',x0+.2,x1,h+.75,h+.95,z-.3,z+.3,{r:.03});g.cyl('ink',[x0+.1,h+.08,z-.12],[x0+.1,h+.16,z-.12],.012,.012,{seg:8});g.ell('oraL',[x0+.1,h+.18,z-.12],[.03,.03,.03],{seg:12,nv:6});
    for(const[a,m]of[[.05,'oraL'],[.14,'cobL']])g.cyl(m,[x0+.1,h+.08,z+a],[x0+.1,h+.1,z+a],.022,.022,{seg:12});solid(x0-.05,x1,z-.3,z+.3)});
  // 숍 · 안내: 실버 곡면 카운터(R0.3) + 오렌지 물결 PC 앞판(빛) + 버섯 램프(무선) · IP 자작 서가
  {prism('silv','oraPC',rr(20.3,6.35,21.95,6.85,.25),0,.95);prism('silv','oraPC',rr(20.3,6.6,20.75,7.9,.22),0,.95);g.light([20.4,.2,6.33],[1.4,0,0],[0,.6,0],6,[0,0,-1],{warm:1});
    g.cyl('oraL',[21.6,.95,6.6],[21.6,1.18,6.6],.05,.05,{seg:16});g.ell('oraL',[21.6,1.2,6.6],[.17,.1,.17],{seg:24,nv:8});g.light([21.5,1.16,6.5],[.2,0,0],[0,0,.2],6,[0,-1,0],{warm:1});K.stack(21.0,.95,6.6,3,.2);
    solid(20.3,21.95,6.35,6.85);solid(20.3,20.75,6.85,7.9);run(FE,.4,[[5.6,6.3,[[0,2.05,'shelf',{rt:.35,mix:1}]]],[6.3,7.1,[[0,2.05,'shelf',{rt:.35}]]],[7.1,7.7,[[0,2.05,'pc',{rt:.3}]]],[7.7,8.55,[[0,2.05,'shelf',{rt:.35,mix:1}]]]]);solid(23.8,24.36,5.6,8.55)}
  // 천장 매입 원형 라이트 디스크(평면 매립 · 돌출 없음)
  for(const[x,z]of[[12.6,6.1],[14.9,6.6]]){g.disc('trim',[x,CEIL-.002,z],.62,[0,-1,0],{seg:48});g.disc('panel',[x,CEIL-.004,z],.58,[0,-1,0],{seg:48,unlit:true});g.light([x-.4,CEIL-.006,z-.4],[.8,0,0],[0,0,.8],40,[0,-1,0],{ceil:1,warm:1})}
  // ───────── ⑨ 책장 문 A · 계단 밑 기존 공간(냉장고 문 B 머스터드)
  // ───────── 볼록 거울(계단 발치 기둥)
  g.ell('steel',[8.56,2.25,2.8],[.16,.16,.04],{seg:20,nv:10});
  // ───────── 책장 문 A(레퍼런스 6 의 레드 책 하우스): 앞표지 진열 + 노랑 원형 창 하나
  // 히든룸 A 입구: 크림 케이스 아치 출입구 + 아치 책장 문(열림) · 옆 = 콘텐츠 월(골판 PC 빛 · 캡슐 · 포트홀)
  run(FW,.38,[[-6.35,-5.1,[[0,2.62,'door',{lin:'cobL'}]]],[-8.3,-7.62,[[0,2.05,'shelf',{rt:.3,mix:1}]]],[-7.62,-6.98,[[0,2.05,'pc',{rt:.3}]]],[-6.98,-6.35,[[0,2.05,'shelf',{rt:.3}]]]]);
  solid(8.6,8.98,6.35,8.3);bx('crG',8.6,8.98,0,4.02,8.3,8.42,{});
  {const th=.95,FL=FR(PI/2-th,[8.98,0,6.28]);run(FL,.28,[[0,1.08,[[0,2.5,'shelf',{rt:.52,m:.05,mix:1}]]]]);const e=FL.P(1.08,0,.3);solid(Math.min(8.98,e[0])-.05,Math.max(8.98,e[0])+.05,e[2]-.05,6.4)}
  g.light([8.62,2.3,5.25],[0,0,.95],[.3,0,0],5,[0,-1,0],{warm:1});
  for(let k=0;k<7;k++)g.cyl('cobF',[8.66,0,5.22+k*.09],[8.66,2.42,5.22+k*.09],.05,.05,{seg:10});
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
