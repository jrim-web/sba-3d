// 1F 오픈스튜디오 — 실내는 도면 치수(A-263 평면 · A-705 천장 · A-645 창호)로 짓는다. 단위 m.
// x: 북→남(도면 오른쪽) · z: 필로티→도로(도면 아래) · 원점: 필로티쪽 북측 유리 바깥 모서리. X4열=0.55, X4C=8.45
import fs from 'node:fs';import {Geo,V} from './geo.mjs';import {Font} from 'three/addons/loaders/FontLoader.js';import {ShapeUtils,Vector2} from 'three';
export const CEIL=3.5,GH=4.0;
const FR='frame',PI=Math.PI;
export function buildRoom(mode){
  const g=new Geo(22);
  const foldOpen=mode==='live';
  // ---- 바닥 · 천장 · 벽 ----
  g.quad('floorIn',[.1,.004,6.37],[15.85,0,0],[0,0,-6.27],{dens:24});
  g.quad('paint',[.2,CEIL,.2],[15.75,0,0],[0,0,6.07],{dens:16});
  g.quad('paint',[.2,CEIL,.21],[0,.5,0],[15.75,0,0],{dens:6});       // 유리 뒤 천장 마구리(필로티쪽)
  g.quad('paint',[.21,CEIL,.2],[0,0,6.07],[0,.5,0],{dens:6});
  g.quad('paint',[15.75,CEIL,6.26],[0,.5,0],[-15.55,0,0],{dens:6});
  g.quad('roofTop',[.2,CEIL+.5,.2],[0,0,6.07],[15.75,0,0],{dens:2});
  g.box('paint',[16.0,CEIL/2,5.3],[.26,CEIL,2.24],{skip:'y+y-',dens:16,solid:true});  // 남측 벽(코어)
  g.box('base',[15.86,.05,5.25],[.02,.1,2.05],{skip:'x+y-'});
  for(const[cx,cz,w,d]of[[.55,.55,.42,.34],[8.45,.55,.42,.34],[.55,4.5,.54,.44]]){g.box('paint',[cx,CEIL/2,cz],[w,CEIL,d],{skip:'y+y-',r:.012,solid:true});g.box('base',[cx,.05,cz],[w+.012,.1,d+.012],{skip:'y-'})}
  // ---- 커튼월 65×200 ----
  const mull=(x,z,y0,y1,ax)=>g.box(FR,[x,(y0+y1)/2,z],ax==='x'?[.065,y1-y0,.2]:[.2,y1-y0,.065],{skip:'y+y-',dens:9});
  const glassX=(x0,x1,y0,y1,z,o={})=>g.quad('glass',[x0,y0,z],[x1-x0,0,0],[0,y1-y0,0],{unlit:true,...o});
  const glassZ=(z0,z1,y0,y1,x)=>g.quad('glass',[x,y0,z0],[0,0,z1-z0],[0,y1-y0,0],{unlit:true});
  const railX=(x0,x1,y,z=.1,d=.2,h=.06)=>g.box(FR,[(x0+x1)/2,y,z],[x1-x0,h,d],{dens:9});
  // 필로티쪽(z=0)
  const XF=[.0325,.79,8.255,8.975,11.175,12.95,15.025,17.1];
  for(const x of XF)mull(x,.1,0,GH,'x');
  railX(0,17.1,GH-.03);railX(0,.79,.03);railX(8.255,8.975,.03);railX(11.175,17.1,.03);
  for(const[a,b]of[[.065,.757],[8.288,8.942],[11.2,12.92],[12.98,14.99],[15.06,17.07]])glassX(a,b,.06,GH-.06,.06);
  // 양개문 2200 — 문 위는 고정 유리
  railX(8.975,11.175,2.24,.1,.2,.065);glassX(9.0,11.15,2.27,GH-.06,.06);
  const dop=mode!=="closed";
  for(const s of[0,1]){const hx=s?11.135:9.015,w=1.05;
    const leaf=(u0,u1,y0,y1,m)=>{ // 문짝 로컬: u=경첩에서 거리
      const t=.05,len=u1-u0,cu=(u0+u1)/2;
      if(dop)m==='glass'?glassZ(-u1,-u0,y0,y1,hx):g.box(m,[hx,(y0+y1)/2,.02-cu],[t,y1-y0,len],{dens:8});
      else{const d=s?-1:1;m==='glass'?glassX(Math.min(hx+d*u0,hx+d*u1),Math.max(hx+d*u0,hx+d*u1),y0,y1,.08):g.box(m,[hx+d*cu,(y0+y1)/2,.08],[len,y1-y0,t],{dens:8})}};
    leaf(0,.115,.01,2.2,FR);leaf(w-.115,w,.01,2.2,FR);leaf(.115,w-.115,.01,.25,FR);leaf(.115,w-.115,2.07,2.2,FR);leaf(.115,w-.115,.25,2.07,'glass');
    const d=s?-1:1;for(const k of[-.07,.07]){const p=dop?[hx+k,0,.02-(w-.06)]:[hx+d*(w-.06),0,.08+k];g.cyl('steel',[p[0],.36,p[2]],[p[0],1.98,p[2]],.014,.014,{seg:8})}
    g.box('steel',[hx,.006,.08],[.11,.004,.34],{dens:10});g.box('steel',[hx,2.215,.08],[.07,.03,.12],{dens:8});
    if(dop)g.solids.push([hx-.04,hx+.04,-1.03,.02]);}
  if(!dop)g.solids.push([8.975,11.175,0,.2]);
  // 폴딩도어 4짝(3008.5) + 6짝(4456.5), 위 고정 유리 10칸
  const J=3.7985,yT=2.47;railX(.79,8.255,yT,.1,.2,.08);g.box(FR,[(.79+8.255)/2,yT+.065,.13],[7.46,.06,.12],{dens:7});g.box(FR,[(.79+8.255)/2,GH-.075,.13],[7.46,.04,.12],{dens:7});
  g.box('frameDark',[J,GH/2,.1],[.11,GH,.2],{skip:'y+y-',dens:9,solid:true});
  const bays=[[.79,J,4],[J,8.255,6]];
  for(const[a,b,n]of bays){const a1=a+(a>1?.055:.033),b1=b-(b<5?.055:.033),w=(b1-a1)/n;
    for(let i=0;i<n;i++){const x0=a1+i*w;if(i)g.box(FR,[x0,(yT+GH)/2,.13],[.128,GH-yT,.14],{skip:'y+y-',dens:9});glassX(x0+.06,x0+w-.06,yT+.09,GH-.09,.1)}
    const LH=yT-.05,fw=.052,t=.057;
    const put=(cx,cz,th,i)=>{const L=(m,u,y,s,h)=>{const R=[Math.cos(th),-Math.sin(th)];const c=[cx+R[0]*u,y,cz+R[1]*u];
        if(m==='glass')g.quad('glass',[c[0]-R[0]*s/2,y-h/2,c[2]-R[1]*s/2],[R[0]*s,0,R[1]*s],[0,h,0],{unlit:true});else g.box(m,c,[s,h,t],{ry:th,dens:9})};
      L('frameDark',-w/2+fw/2,LH/2+.01,fw,LH);L('frameDark',w/2-fw/2,LH/2+.01,fw,LH);L('frameDark',0,.05,w-2*fw,.08);L('frameDark',0,LH-.03,w-2*fw,.075);L('glass',0,LH/2,w-2*fw,LH-.16);
      const R=[Math.cos(th),-Math.sin(th)],Nn=[Math.sin(th),Math.cos(th)],P=(u,yy,f)=>[cx+R[0]*u+Nn[0]*f,yy,cz+R[1]*u+Nn[1]*f];
      for(const yy of[.32,1.2,2.08])g.cyl('steel',P(w/2,yy-.05,0),P(w/2,yy+.05,0),.011,.011,{seg:10,dens:6});
      if(i%2===1)for(const f of[-1,1]){g.box('steel',P(w/2-.11,1.1,f*(t/2+.03)),[.022,.5,.022],{ry:th,r:.006,dens:8});for(const yy of[.9,1.3])g.cyl('steel',P(w/2-.11,yy,f*t/2),P(w/2-.11,yy,f*(t/2+.03)),.007,.007,{seg:8,caps:false})}};
    if(!foldOpen)for(let i=0;i<n;i++)put(a1+(i+.5)*w,.17,0,i);
    else{const dir=a<1?1:-1,x0=a<1?a1+.06:b1-.06;for(let i=0;i<n;i++)put(x0+dir*i*.078,.12+w/2,PI/2+(i%2?.045:-.045),i);
      g.solids.push([Math.min(x0,x0+dir*n*.078)-.03,Math.max(x0,x0+dir*n*.078)+.03,.1,.15+w])}
  }
  g.box('steel',[(.79+8.255)/2,.006,.17],[7.46,.012,.03],{dens:6});  // 바닥 레일
  // 북측(x=0)
  for(const z of[1.65,3.35,5.05,6.4375])mull(.1,z,0,GH,'z');
  for(const y of[.03,GH-.03])g.box(FR,[.1,y,3.235],[.2,.06,6.47],{dens:8});
  {const Z=[.2,1.617,1.683,3.317,3.383,5.017,5.083,6.4];for(let i=0;i<8;i+=2)glassZ(Z[i],Z[i+1],.06,GH-.06,.06)}
  // 도로측(z=6.47)
  const XR=[.0325,1.975,3.95,5.925,7.9,10.425,12.95,14.375,15.77];
  railX(0,15.8,.03,6.37);
  const RH=[4,4,3.5,3.5,3,3,4,4];      // A-645 ⑨ · A-318: x 0~3.95=4.0, ~7.9=3.5, ~12.95=3.0, ~15.8=4.0
  for(let i=0;i<XR.length;i++)mull(XR[i],6.37,0,Math.max(RH[i-1]||0,RH[i]||0),'x');
  for(let i=0;i<XR.length-1;i++){railX(XR[i]-.03,XR[i+1]+.03,RH[i]-.03,6.37);glassX(XR[i]+.033,XR[i+1]-.033,.06,RH[i]-.06,6.41)}
  g.box('paint',[10.425,3.28,6.36],[5.05,.56,.2],{dens:12});
  // 남측 홀 칸막이(x≈15.95) + 문 1100
  const pz=[.225,1.4,2.65,3.75,4.14],PX=15.945;for(const z of pz)g.box(FR,[PX,CEIL/2,z],[.15,CEIL,.05],{skip:'y+y-',dens:9});
  for(const y of[CEIL-.03,2.2])g.box(FR,[PX,y,2.1825],[.15,.06,3.96],{dens:9});g.box(FR,[PX,.03,1.4375],[.15,.06,2.475],{dens:9});g.box(FR,[PX,.03,3.945],[.15,.06,.44],{dens:9});
  for(let i=0;i<4;i++){const z0=pz[i]+.025,z1=pz[i+1]-.025;glassZ(z0,z1,2.23,3.44,PX);if(i!==2){glassZ(z0,z1,.06,2.17,PX);g.quad('band',[PX-.004,1.0,z1],[0,0,z0-z1],[0,.3,0],{unlit:true})}}
  {const st=(u0,u1,y0,y1,m)=>{const w=u1-u0,c=(u0+u1)/2;if(mode==='closed')m==='glass'?glassZ(3.7-u1,3.7-u0,y0,y1,PX):g.box(m,[PX,(y0+y1)/2,3.7-c],[.045,y1-y0,w],{dens:8});else m==='glass'?glassX(16.03+u0,16.03+u1,y0,y1,3.7):g.box(m,[16.03+c,(y0+y1)/2,3.7],[w,y1-y0,.045],{dens:8})};
    st(0,.08,.01,2.16,FR);st(.92,1,.01,2.16,FR);st(.08,.92,.01,.2,FR);st(.08,.92,2.06,2.16,FR);st(.08,.92,.2,2.06,'glass');if(mode==='closed')g.solids.push([15.87,16.02,2.67,3.73])}
  // 홀 천장(유리 너머) · 소화전(A-263 ㉦, 크기는 추정)
  g.quad('paint',[15.98,CEIL,.2],[.7,0,0],[0,0,4.0],{dens:6});
  g.box('trim',[15.866,.95,5.2],[.02,1.3,.72],{dens:12});g.box('steel',[15.853,.95,5.2],[.01,1.24,.66],{dens:12});g.box('dark',[15.846,1.0,4.93],[.006,.12,.03]);
  // 점형블록 · 점자표지판
  g.box('tactile',[8.52,.011,-.45],[.6,.012,.3],{skip:'y-',dens:20});g.box('steel',[8.7,1.45,-.004],[.2,.14,.006],{dens:12});
  // 앞마당 바닥은 모드마다 그림자가 달라 실내와 같이 굽는다
  g.quad('paveB',[-.01,.006,-.005],[17.2,0,0],[0,0,-2.875],{dens:11});g.quad('paveA',[-.01,.006,-2.88],[17.2,0,0],[0,0,-3.71],{dens:9});
  // 걷기 막기: 유리벽
  g.solids.push([0,.79,0,.2],[8.255,8.975,0,.2],[11.175,17.13,0,.2],[0,.2,0,6.47],[0,15.8,6.25,6.47],[15.88,16.02,.2,2.68],[15.88,16.02,3.72,4.2]);
  if(!foldOpen)g.solids.push([.79,8.255,0,.2]);
  // ---- 천장(A-705): LED 1200×300 3줄×6 · 카세트 에어컨 3 · 원형 디퓨저 · 스피커 · 점검구 ----
  const y=CEIL;
  for(const z of[.82,3.22,5.62])for(let i=0;i<6;i++){const x=1.593+i*2.6006,w=1.2,d=.3;
    g.box('trim',[x,y-.004,z],[w+.03,.012,d+.03],{skip:'y+',dens:9});
    g.quad('panel',[x-w/2,y-.0115,z-d/2],[w,0,0],[0,0,d],{unlit:true});g.light([x-w/2,y-.013,z-d/2],[w,0,0],[0,0,d],21)}
  for(const x of[3.165,8.76,14.364]){const z=2.44,s=.95;
    g.box('trim',[x,y-.012,z],[s,.028,s],{skip:'y+',r:.008,dens:16});
    g.box('dark',[x,y-.027,z],[s*.9,.004,s*.9],{skip:'y+',dens:12});g.box('trim',[x,y-.03,z],[s*.74,.012,s*.74],{skip:'y+',r:.005,dens:14});
    for(let i=0;i<13;i++)g.box('louver',[x,y-.038,z-.25+i*.5/12],[.5,.006,.014],{skip:'y+',dens:5});
    for(const[dx,dz,w,d]of[[0,.4,.66,.03],[0,-.4,.66,.03],[.4,0,.03,.66],[-.4,0,.03,.66]])g.box('trim',[x+dx,y-.033,z+dz],[w,.006,d],{dens:8});}
  const ring=(x,z,r,m='trim')=>{for(let k=0;k<3;k++){const q=r*(1-k*.3);g.cyl(m,[x,y-.006-k*.005,z],[x,y,z],q,q,{seg:28,caps:false,dens:8});g.disc(m,[x,y-.006-k*.005,z],q,[0,-1,0],{ri:q*.82,seg:28});g.disc('dark',[x,y-.004-k*.005,z],q*.83,[0,-1,0],{ri:q*.7,seg:28})}g.disc(m,[x,y-.02,z],r*.28,[0,-1,0],{seg:20})};
  for(const x of[1.764,5.957,10.16,14.364])for(const z of[1.441,5.05])ring(x,z,.165);
  for(const x of[2.893,8.094,13.296])ring(x,3.216,.25);
  for(const x of[5.957,11.563]){g.cyl('trim',[x,y-.01,2.65],[x,y,2.65],.14,.15,{caps:false,seg:28});g.disc('speaker',[x,y-.01,2.65],.138,[0,-1,0],{seg:28})}
  g.box('trim',[4.345,y-.002,2.893],[.31,.008,.31],{skip:'y+'});g.box('paint',[4.345,y-.004,2.893],[.285,.01,.285],{skip:'y+'});
  for(const[a,b]of[[245,187],[682,187],[1073,187],[1465,187],[503,422],[1009,422],[1287,422],[328,569],[655,569],[1073,569],[1485,569],[503,712],[895,712],[1287,712],[111,480],[1550,391],[111,701]]){const x=(a-39)*.01008,z=(b-128)*.01008;g.cyl('steel',[x,y-.03,z],[x,y,z],.016,.03,{seg:10,min:2,dens:2})}
  // ---- 커튼 레일: 4면이 끊기지 않게 한 바퀴 ----
  const X0=.95,X1=15.5,Z0=1.08,Z1=5.98,R=.45,Lf=X1-X0-2*R,Ls=Z1-Z0-2*R,Lc=PI/2*R,TOT=2*(Lf+Ls)+4*Lc;
  const loop=s=>{s=((s%TOT)+TOT)%TOT;const seg=[[Lf,q=>({p:[X0+R+q,Z0],t:[1,0]})],[Lc,q=>arc(X1-R,Z0+R,-PI/2,q)],[Ls,q=>({p:[X1,Z0+R+q],t:[0,1]})],[Lc,q=>arc(X1-R,Z1-R,0,q)],[Lf,q=>({p:[X1-R-q,Z1],t:[-1,0]})],[Lc,q=>arc(X0+R,Z1-R,PI/2,q)],[Ls,q=>({p:[X0,Z1-R-q],t:[0,-1]})],[Lc,q=>arc(X0+R,Z0+R,PI,q)]];
    for(const[l,f]of seg){if(s<=l+1e-9)return f(s);s-=l}return seg[0][1](0)};
  const arc=(cx,cz,a0,q)=>{const a=a0+q/R;return{p:[cx+Math.cos(a)*R,cz+Math.sin(a)*R],t:[-Math.sin(a),Math.cos(a)]}};
  // 레일 단면: 폭 34 · 높이 30 알루미늄, 바닥 가운데 러너 홈(12), 아래 모서리 립
  const RW=.017,RH2=.03,RB=y-RH2,sweep=(m,f,dens=6)=>{for(let k=0;k<60;k++){const s0=TOT*k/60,n=8,us=[...Array(n+1)].map((_,i)=>i/n);g.patch(m,us,[0,1],(u,v)=>{const q=loop(s0+u*TOT/60),N=[-q.t[1],q.t[0]];const r=f(v);return{p:[q.p[0]+N[0]*r.o,r.y,q.p[1]+N[1]*r.o],n:r.n(N)}},TOT/60,.04,{dens})}};
  for(const d of[1,-1])sweep('alu',v=>({o:RW*d,y:RB+.004+v*(RH2-.004),n:N=>[N[0]*d,0,N[1]*d]}));
  for(const d of[1,-1])sweep('alu',v=>({o:d*(RW-.004+v*.004),y:RB+(1-v)*.004,n:N=>[N[0]*d*.7,-.7,N[1]*d*.7]}));
  for(const d of[1,-1])sweep('alu',v=>({o:d*(.006+v*(RW-.0105)),y:RB,n:N=>[0,-1,0]}));
  sweep('dark',v=>({o:-.006+v*.012,y:RB+.0015,n:N=>[0,-1,0]}),4);
  {const n=Math.round(TOT/1.0);for(let i=0;i<n;i++){const q=loop(TOT*i/n),a=Math.atan2(q.t[0],q.t[1]);g.box('alu',[q.p[0],y-.004,q.p[1]],[.05,.008,.03],{ry:a,dens:8})}}
  // 커튼: 주름을 실제 형상으로
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const curtain=(s0,s1,wl,amp)=>{const L=s1-s0,waves=Math.max(2,Math.round(L/wl)),per=14,segs=Math.max(1,Math.ceil(waves/26));const ph=[...Array(waves+2)].map(()=>.75+rnd()*.5),sh=[...Array(waves+2)].map(()=>(rnd()-.5)*.25);
    const real=Math.hypot(1,amp*2*PI/(L/waves)*.7);
    const at=(w,v)=>{const i=Math.min(waves-1,Math.floor(w)),f=w-i,s=s0+w/waves*L,q=loop(s),N=[-q.t[1],q.t[0]];const k=ph[i]+(ph[i+1]-ph[i])*f,hgt=.62+.38*(1-v);const a=Math.sin((w+sh[i]*(1-f)*(1-v)+sh[i+1]*f*(1-v))*2*PI)*amp*k*hgt+Math.sin(w*PI*.31+v*1.3)*.012*(1-v);const o=a;return[q.p[0]+N[0]*o,.035+v*3.425,q.p[1]+N[1]*o]};
    for(let b=0;b<segs;b++){const w0=waves*b/segs,w1=waves*(b+1)/segs,n=Math.round((w1-w0)*per),us=[...Array(n+1)].map((_,i)=>i/n),vs=[0,.12,.3,.5,.7,.88,1];
      for(const[mt,vv]of[['curtain',[0,.12,.3,.5,.7,.88,.978]],['curtainHead',[.978,1]]])for(const sd of[1,-1])g.patch(mt,us,vv,(u,v)=>{const w=w0+(w1-w0)*u,e=.02;const A=at(Math.max(0,w-e),v),B=at(Math.min(waves,w+e),v);const q=loop(s0+w/waves*L);let nx=-(B[2]-A[2]),nz=B[0]-A[0];const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;if(nx*-q.t[1]+nz*q.t[0]<0){nx=-nx;nz=-nz}const p=at(w,v);return{p:[p[0]+nx*.003*sd,p[1],p[2]+nz*.003*sd],n:[nx*sd,0,nz*sd]}},(w1-w0)/waves*L*real,3.425,{dens:sd>0?46:24,densV:6})}
    for(let i=0;i<=waves*2;i++){const w=i/2,p=at(w,1),q=loop(s0+w/waves*L),a=Math.atan2(q.t[0],q.t[1]);g.box('alu',[q.p[0],RB-.006,q.p[1]],[.022,.01,.012],{ry:a,dens:6});g.cyl('steel',[q.p[0],RB-.011,q.p[1]],[p[0],p[1]-.03,p[2]],.0016,.0016,{seg:5,caps:false,dens:2})}
    const m=16;for(let i=0;i<m;i++){const a=loop(s0+L*i/m),b=loop(s0+L*(i+1)/m);g.solids.push([Math.min(a.p[0],b.p[0])-.08,Math.max(a.p[0],b.p[0])+.08,Math.min(a.p[1],b.p[1])-.08,Math.max(a.p[1],b.p[1])+.08].map(x=>+x.toFixed(2)))}};
  const sF=x=>x-X0-R,sS=z=>Lf+Lc+z-Z0-R,sN0=2*Lf+3*Lc+Ls;   // 앞면 x / 남면 z → 레일 위 거리
  if(mode==='closed')curtain(0,TOT,.165,.052);
  else{
    const a=mode==='lounge'?sS(4.28):sS(1.5);
    curtain(a,sN0+Ls+.1,.165,.052);                              // 뒤 · 옆면은 펼침
    curtain(sN0+Ls+Lc*.55,TOT+.35,.062,.1);                      // 북쪽 모서리 묶음
    curtain(sF(8.22),sF(8.78),.062,.1);                          // 기둥 앞 묶음
    curtain(sF(14.55),sF(15.05)+.3,.062,.1);
    if(mode==='lounge')curtain(sS(1.75),sS(2.2),.062,.095);
  }
  // ---- 간판 OPEN STUDIO: 양문형 유리문(8.975~11.175) 위 상단 유리 폭에 맞춰 안쪽 천장에서 봉 2개로 매닮, 필로티를 향함 ----
  const sx=10.075,sz=.42,sh=.2;sign(g,'OPEN',sx,2.93,sz,sh,.1);sign(g,'STUDIO',sx,2.51,sz,sh,.1);
  for(const dx of[-.52,.52]){g.cyl('bronze',[sx+dx,2.5,sz+.125],[sx+dx,CEIL,sz+.125],.011,.011,{seg:10});g.cyl('bronze',[sx+dx,CEIL-.015,sz+.125],[sx+dx,CEIL,sz+.125],.036,.036,{seg:18})}
  // ---- 가구 ----
  // 화이트 큐브 스툴: 손잡이·방석 없는 450 정육면체 하나가 기본 단위. 벤치는 같은 큐브를 나란히 붙인 것
  const CB=.45,cube=(x,z,ry=0,top='none',y0=.004)=>{const h=CB,soft=top==='none',hb=soft?h-.045:h;   // 화이트 큐브 + 위에 얇은 방석(45). 위에 물건을 올린 큐브는 방석 없이 테이블로
    g.box('white',[x,y0+hb/2,z],[h,hb,h],{ry,r:.006,dens:32,skip:'y-',solid:y0<.1});
    if(soft){g.box('pouf',[x,y0+hb+.0225,z],[h-.006,.045,h-.006],{ry,r:.016,dens:34});
      const c=Math.cos(ry),sn=Math.sin(ry),P=(u,w,y)=>[x+c*u+sn*w,y,z-sn*u+c*w],e=(h-.006)/2-.006,yy=y0+hb+.04;for(const[a1,b1]of[[[-e,-e],[e,-e]],[[e,-e],[e,e]],[[e,e],[-e,e]],[[-e,e],[-e,-e]]])g.cyl('poufSeam',P(...a1,yy),P(...b1,yy),.004,.004,{seg:8,caps:false,dens:20})}
    if(top==='book'){g.box('book1',[x-.03,y0+h+.012,z+.02],[.21,.024,.28],{ry:ry+.25});g.box('book2',[x-.02,y0+h+.033,z+.03],[.17,.016,.24],{ry:ry-.12})}
    if(top==='mug')for(const[dx,dz]of[[-.1,.04],[.1,-.05]]){g.cyl('mug',[x+dx,y0+h,z+dz],[x+dx,y0+h+.085,z+dz],.034,.04,{seg:18,dens:30});g.disc('coffee',[x+dx,y0+h+.08,z+dz],.035,[0,1,0])}};
  const bench=(x,z,ry=0,L=1.5)=>{const n=Math.max(3,Math.round(L/CB)),q=CB+.006;for(let i=0;i<n;i++){const u=(i-(n-1)/2)*q;cube(x+Math.cos(ry)*u,z-Math.sin(ry)*u,ry)}};
  const softbox=(x,z,tx,tz,h=2.05)=>{const a=Math.atan2(tx-x,tz-z),F=[Math.sin(a),0,Math.cos(a)],S=[F[2],0,-F[0]];
    for(let i=0;i<3;i++){const b=a+PI+.5+i*2*PI/3,f=[x+Math.sin(b)*.5,.03,z+Math.cos(b)*.5];g.cyl('metalBlk',[x,.62,z],f,.011,.011,{seg:8});g.cyl('metalBlk',[x,.24,z],V.add([x,.24,z],V.mul(V.sub(f,[x,.62,z]),.62).map((q,k)=>k===1?-.06:q)),.007,.007,{seg:6});g.cyl('metalBlk',[f[0],.004,f[2]],[f[0],.05,f[2]],.022,.022,{seg:10})}
    g.cyl('metalBlk',[x,.16,z],[x,1.2,z],.017,.017,{seg:10});g.cyl('metalBlk',[x,1.2,z],[x,h,z],.013,.013,{seg:10});g.cyl('metalBlk',[x,1.17,z],[x,1.25,z],.027,.027,{seg:10});g.solids.push([x-.22,x+.22,z-.22,z+.22]);
    const top=[x,h,z],B=V.add(V.add(top,V.mul(F,-.55)),[0,-.2,0]),E=V.add(V.add(top,V.mul(F,.62)),[0,.22,0]);g.cyl('metalBlk',B,E,.011,.011,{seg:8});g.box('metalBlk',top,[.06,.08,.06],{ry:a});g.box('metalBlk',V.add(B,[0,-.1,0]),[.12,.16,.1],{ry:a,r:.015});
    const D=V.norm(V.add(V.mul(F,.75),[0,-.66,0])),U=V.norm(V.cross(D,S)),O=E,rr=.45,dp=.34;const at=(i,r,q)=>{const t=(i+.5)/8*2*PI;return V.add(V.add(V.add(O,V.mul(D,q)),V.mul(S,Math.cos(t)*r)),V.mul(U,Math.sin(t)*r))};
    g.cyl('metalBlk',V.add(O,V.mul(D,-.2)),V.add(O,V.mul(D,.05)),.055,.075,{seg:14});
    for(let i=0;i<8;i++){const p=[at(i,.08,.02),at(i+1,.08,.02),at(i+1,rr,dp),at(i,rr,dp)];
      for(const k of[1,-1]){const n0=V.norm(V.cross(V.sub(p[1],p[0]),V.sub(p[3],p[0]))),o=V.sub(V.mul(V.add(p[0],p[2]),.5),V.add(O,V.mul(D,.15))),sg=(V.dot(n0,o)>0?1:-1)*k;g.patch(k>0?'softBlk':'softIn',[0,1],[0,1],(u,v)=>({p:V.add(V.add(V.mul(V.add(V.mul(p[0],1-u),V.mul(p[1],u)),1-v),V.mul(V.add(V.mul(p[3],1-u),V.mul(p[2],u)),v)),V.mul(n0,sg*.002)),n:V.mul(n0,sg)}),.35,.4,{dens:14})}
      g.cyl('softBlk',at(i,rr,dp),at(i+1,rr,dp),.008,.008,{seg:6})}
    const pt=[...Array(8)].map((_,i)=>at(i,rr-.015,dp-.025));g.poly('softFace',[V.add(O,V.mul(D,dp-.02)),...pt],[...Array(8)].map((_,i)=>[0,1+(i+1)%8,1+i]),{unlit:true});
    const c=V.add(O,V.mul(D,dp+.01));g.light(V.add(c,V.add(V.mul(S,-.4),V.mul(U,-.4))),V.mul(S,.8),V.mul(U,.8),mode==='live'?13:6,D)};
  const camera=(x,z,tx,tz,h=1.5)=>{for(let i=0;i<3;i++){const a=PI/2+i*2*PI/3;g.cyl('metalBlk',[x,h-.28,z],[x+Math.cos(a)*.42,.01,z+Math.sin(a)*.42],.017,.012,{seg:8})}g.cyl('metalBlk',[x,h-.32,z],[x,h-.1,z],.03,.03,{seg:12});
    const ca=Math.atan2(tx-x,tz-z),s=Math.sin(ca),c=Math.cos(ca);g.box('metalBlk',[x,h,z],[.13,.15,.28],{r:.012,ry:ca});g.cyl('metalBlk',[x+s*.14,h,z+c*.14],[x+s*.3,h,z+c*.3],.05,.058,{seg:18});g.box('metalBlk',[x-c*.1-s*.06,h+.1,z+s*.1-c*.06],[.012,.09,.14],{ry:ca});g.solids.push([x-.3,x+.3,z-.3,z+.3])};
  const mic=(x,z,y0)=>{g.cyl('metalBlk',[x,y0,z],[x,y0+.012,z],.055,.05,{seg:18});g.cyl('metalBlk',[x,y0+.01,z],[x,y0+.2,z+.03],.006,.006,{seg:6});g.cyl('metalBlk',[x,y0+.19,z+.015],[x,y0+.27,z+.1],.028,.03,{seg:14})};
  const stack=(x,z)=>{const q=CB+.03;cube(x,z);cube(x-q,z);cube(x,z-q);cube(x,z,.05,'none',.456);cube(x-q,z,-.04,'none',.456)};
  if(mode==='live'){
    // 보이는 라디오 · 공개촬영: 배경지 없이 커튼을 뒤에 두고, 조명은 양쪽 1개씩
    const tx=4.6,tz=4.25,tw=2.1,td=.62,th=.73;
    g.box('white',[tx,th-.02,tz],[tw,.04,td],{r:.006,dens:26,solid:true});g.box('white',[tx,(th-.04)/2+.002,tz-td/2+.04],[tw-.08,th-.04,.03],{dens:22});for(const s of[-1,1])g.box('white',[tx+s*(tw/2-.05),(th-.04)/2+.002,tz],[.03,th-.04,td-.06],{dens:20});
    for(const dx of[-.7,0,.7]){mic(tx+dx+.02,tz-.02,th);cube(tx+dx,4.86,0)}
    g.box('metalBlk',[tx+.36,th+.008,tz+.06],[.32,.014,.22],{ry:.1});g.box('metalBlk',[tx+.37,th+.11,tz-.07],[.32,.2,.01],{ry:.1,rx:-.25});g.cyl('mug',[tx-.34,th,tz],[tx-.34,th+.085,tz],.034,.04,{seg:18});g.box('cushion',[tx-.95,th+.003,tz+.05],[.16,.006,.22],{ry:.15});
    softbox(2.35,4.2,4.2,4.6);softbox(6.85,4.2,5,4.6);camera(6.05,2.75,4.7,4.8);
    bench(2.95,1.62,0);bench(6.95,1.55,0,1.2);
    bench(2.5,-1.35,.04);bench(4.6,-1.5,0);bench(6.7,-1.35,-.04);
    cube(1.9,-2.55,.1);cube(2.65,-2.7,.0);cube(3.5,-2.62,-.08);cube(5.5,-2.68,.05);cube(6.25,-2.6,.1);cube(7.1,-2.5,-.1);cube(7.85,-2.35,-.15);
    stack(14.95,5.45);
  }else if(mode==='closed'){
    // 커튼 4면을 닫고 안에서 촬영
    rug(g,8.0,4.3,1.55);cube(7.35,4.6,.35);cube(8.65,4.6,-.35);cube(8.0,4.75,0,'mug');
    softbox(5.35,4.45,7.5,4.55);softbox(10.65,4.45,8.5,4.55);camera(8.0,2.35,8.0,4.6);camera(10.0,2.75,7.5,4.5,1.42);
    bench(12.3,5.3,0);cube(5.3,2.3,.5);cube(12.0,2.35,-.5);bench(2.1,3.5,PI/2);cube(2.9,2.5,.2,'book');stack(14.9,5.4);
  }else{
    // 평소: 라운지(촬영 장비 없음)
    // 참고 사진(포럼형): 낱개 스툴을 한 방향(북쪽 끝)을 보도록 느슨한 엇갈림 줄로 흩어 두고, 긴 벤치를 따로 둔다
    let sd=3;const jr=()=>((sd=(sd*16807)%2147483647)/2147483647-.5);
    for(const[z,xs]of[[1.95,[3.3,4.55,7.2]],[2.95,[2.8,4.0,5.25,6.55,7.85]],[3.95,[3.4,4.7,6.0,7.3,8.6]],[4.95,[4.2,5.5]]])for(const x of xs)cube(x+jr()*.22,z+jr()*.22,jr()*.5);
    bench(12.0,2.65,0,2.25);bench(13.95,4.55,PI/2,1.8);bench(8.9,5.35,0,1.35);cube(13.05,5.45,.12,'mug');
  }
  // people(g,mode);  사람 실루엣은 빼기로 함(12-15)
  return g;
}
function rug(g,x,z,r){g.cyl('rug',[x,.004,z],[x,.016,z],r,r-.008,{seg:72,dens:10,caps:false});g.disc('rug',[x,.016,z],r-.008,[0,1,0],{seg:72,dens:24});g.disc('rugLine',[x,.0175,z],r*.9,[0,1,0],{ri:r*.885,seg:72,dens:10})}
const font=new Font(JSON.parse(fs.readFileSync(new URL('../data/font.json',import.meta.url))));
function sign(g,text,cx,cy,cz,h,d){
  const size=h/.72,tr=.02;let x=0;const all=[];const data=font.data;
  for(const ch of text){const sh=font.generateShapes(ch,size);all.push([x,sh]);x+=(data.glyphs[ch].ha/data.resolution)*size+tr}
  const W=x-tr,map=(px,py,z)=>[cx+W/2-px,cy+py,cz+z];      // 필로티에서 읽히도록 -z 를 본다
  for(const[ox,shs]of all)for(const s of shs){
    let pts=s.getPoints(8),holes=s.holes.map(q=>q.getPoints(8));if(ShapeUtils.isClockWise(pts))pts.reverse();holes=holes.map(q=>ShapeUtils.isClockWise(q)?q:q.reverse());
    const clean=a=>a.filter((p,i)=>{const q=a[(i+1)%a.length];return Math.hypot(p.x-q.x,p.y-q.y)>1e-5});pts=clean(pts);holes=holes.map(clean);
    const f=ShapeUtils.triangulateShape(pts,holes),P=[...pts,...holes.flat()].map(p=>new Vector2(p.x+ox,p.y));
    g.poly('signFace',P.map(p=>map(p.x,p.y,0)),f.map(t=>[t[0],t[1],t[2]]),{unlit:true});g.poly('bronze',P.map(p=>map(p.x,p.y,d)),f.map(t=>[t[2],t[1],t[0]]),{dens:8});
    for(const c of[pts,...holes])for(let i=0;i<c.length;i++){const a=c[i],b=c[(i+1)%c.length],A=map(a.x+ox,a.y,0),B=map(b.x+ox,b.y,0);const n=V.norm([-(b.y-a.y),-(b.x-a.x),0]);g.patch('bronze',[0,1],[0,1],(u,v)=>({p:V.add(V.add(A,V.mul(V.sub(B,A),u)),[0,0,d*v]),n}),Math.hypot(b.x-a.x,b.y-a.y),d,{dens:10})}}
  g.box('bronze',[cx,cy+h*.62,cz+d+.012],[W*.9,.022,.024],{});g.box('bronze',[cx,cy+h*.16,cz+d+.012],[W*.9,.022,.024],{});
  g.light(map(W,0,-.01),[W,0,0],[0,h,0],2.6,[0,0,-1]);
}
// ---- 사람: 얼굴 없는 실루엣(크기 가늠용) ----
function people(g,mode){
  const M='ink',o={unlit:true};
  const limb=(a,b,r1,r2)=>{g.cyl(M,a,b,r1,r2,{...o,seg:12,caps:false});g.ell(M,a,r1,{...o,seg:12});g.ell(M,b,r2,{...o,seg:12})};
  // 8등신 건축 투시도용 실루엣: 몸통은 단면을 이어 만든 하나의 덩어리, 가는 팔다리, 납작한 신발, 손 · 작은 머리
  const fig=(x,z,face,pose,v=0,h=1.7,y0=.004)=>{const k=h/1.7,c=Math.cos(face),s=Math.sin(face),T=(r,y,f)=>[x+(c*r+s*f)*k,y0+y*k,z+(-s*r+c*f)*k]; // f=앞, r=오른쪽
    const W=(r,y,f)=>V.norm([c*r+s*f,y,-s*r+c*f]),U=n=>[...Array(n+1)].map((_,i)=>i/n);
    const L=(a,b,r1,r2)=>limb(T(...a),T(...b),r1*k,r2*k);
    const E=(q,R)=>g.patch(M,U(18),U(10),(u,w)=>{const A=u*PI*2,B=(w-.5)*PI*.999,e=[Math.cos(A)*Math.cos(B),Math.sin(B),Math.sin(A)*Math.cos(B)];return{p:T(q[0]+e[0]*R[0],q[1]+e[1]*R[1],q[2]+e[2]*R[2]),n:W(e[0]/R[0],e[1]/R[1],e[2]/R[2])}},1,1,o);
    const loft=R=>{const n=R.length;g.patch(M,U(24),U(n-1),(u,w)=>{const[y,rx,rf,fo]=R[Math.round(w*(n-1))],A=u*PI*2;return{p:T(Math.cos(A)*rx,y,fo+Math.sin(A)*rf),n:W(Math.cos(A)/rx,0,Math.sin(A)/rf)}},1,1,o)};
    const fem=v%3===2;
    const torso=(hp,lean,coat)=>{const fo=y=>lean*(y-hp)/.5,sw=fem?.165:.19,ww=fem?.12:.14,hw=fem?.17:.16;
      loft([[-.11,.05,.04],[-.08,hw-.02,.095],[0,hw,.105],[.12,(hw+ww)/2,.095],[.24,ww,.088],[.36,sw-.025,.097],[.44,sw,.095],[.485,sw-.025,.085],[.515,sw-.075,.07],[.54,.075,.055],[.555,.04,.04]].map(([y,a,b])=>[hp+y,a,b,fo(hp+y)]));
      if(coat)loft([[hp+.2,ww+.02,.1,fo(hp+.2)],[hp-.05,hw+.02,.115,0],[hp-.36,hw+.06,.13,0],[hp-.4,hw+.05,.12,0],[hp-.41,.04,.04,0]]);
      const f=fo(hp+.6);L([0,hp+.53,fo(hp+.53)],[0,hp+.62,f],.043,.04);
      E([0,hp+.705,f+.012],[.07,.104,.088]);
      if(v%3===0)E([0,hp+.73,f-.01],[.075,.088,.09]);
      else if(v%3===1){E([0,hp+.73,f-.008],[.074,.09,.09]);E([0,hp+.76,f-.09],[.038,.038,.034])}
      else{E([0,hp+.72,f-.012],[.077,.095,.092]);E([0,hp+.62,f-.05],[.075,.14,.045])}
      return hp+.465};
    const shoe=(r,f,yy=0,a=0)=>{const sa=Math.sin(a),ca=Math.cos(a);g.box(M,T(r+sa*.055,yy+.022,f+ca*.055),[.08*k,.042*k,.235*k],{ry:face+a,r:.016*k,unlit:true});E([r+sa*.02,yy+.055,f+ca*.02],[.038,.035,.085])};
    const arm=(q,S,f0,el,wr)=>{const sh=[q*.172,S,f0];L(sh,el,.043,.035);L(el,wr,.032,.025);const d=V.norm(V.sub(wr,el));E(V.add(wr,V.mul(d,.038)),[.02,.036,.026])};
    if(pose==='stand'||pose==='phone'||pose==='walk'){const st=pose==='walk'?.2:.02,hp=.88,S=torso(hp,.02,v%2===1&&pose!=='walk');
      for(const q of[-1,1]){const fw=q*st;L([q*.085,hp-.02,0],[q*.092,.48,fw*.6+(pose==='walk'&&q<0?.02:0)],.074,.05);L([q*.092,.48,fw*.6],[q*.092,.085,fw],.05,.033);shoe(q*.092,fw)}
      if(pose==='phone'){for(const q of[-1,1])arm(q,S,.01,[q*.2,S-.28,-.02],[q*.07,S-.2,.25]);g.box(M,T(0,S-.12,.33),[.075,.15,.01],{ry:face,rx:-.5,unlit:true})}
      else for(const q of[-1,1]){const sw=pose==='walk'?-q*.12:0;arm(q,S,0,[q*.205,S-.285,sw*.5-.01],[q*.21,S-.55,sw+.03])}
    }else{const hp=.545,lean=pose==='read'?.14:pose==='back'?-.1:.05,S=torso(hp,lean,false),f0=lean*.93;
      const cross=pose==='cross';for(const q of[-1,1]){const kx=q*.095;
        if(cross&&q>0){L([kx,hp,0],[-.01,.6,.42],.074,.05);L([-.01,.6,.42],[-.12,.27,.55],.05,.033);shoe(-.13,.6,.2,-.35)}
        else{L([kx,hp,0],[kx*1.08,.5,.42],.074,.05);L([kx*1.08,.5,.42],[kx*1.08,.085,.44],.05,.033);shoe(kx*1.08,.44)}}
      if(pose==='read'){for(const q of[-1,1])arm(q,S,f0,[q*.2,S-.27,f0+.05],[q*.08,S-.27,f0+.3]);g.box(M,T(0,S-.24,f0+.36),[.24,.16,.012],{ry:face,rx:-.7,unlit:true})}
      else if(pose==='talk'){arm(-1,S,f0,[-.21,S-.25,f0+.06],[-.13,S-.12,f0+.3]);arm(1,S,f0,[.21,S-.27,f0+.03],[.12,S-.36,f0+.26])}
      else for(const q of[-1,1])arm(q,S,f0,[q*.21,S-.27,f0+.03],[q*.1,S-.37,f0+.26])}
  };
  const P=Math.PI;   // face 0 = +z(도로쪽)을 봄, PI = 필로티쪽
  if(mode==='live'){
    fig(3.9,4.86,P-.15,'talk',1);fig(4.6,4.86,P,'sit',0,1.74);fig(5.3,4.86,P+.2,'talk',2,1.66);
    fig(6.42,2.2,-.68,'phone',0,1.74);
    for(const[x,v,p]of[[2.5,1,'sit'],[3.1,0,'sit'],[6.7,2,'sit'],[7.25,0,'cross']])fig(x,1.6,0,p,v);
    for(const[x,z,v,p,h]of[[2.15,-1.35,0,'sit',1.72],[2.8,-1.35,1,'sit',1.62],[4.15,-1.5,2,'sit',1.62],[6.4,-1.35,1,'cross',1.66],[2.65,-2.7,0,'sit',1.75],[3.5,-2.62,2,'sit',1.6],[6.25,-2.6,0,'sit',1.74],[7.1,-2.5,1,'sit',1.62]])fig(x,z,0,p,v,h);
    fig(9.15,-2.45,.95,'stand',1,1.67);fig(10.15,-2.75,.75,'phone',0,1.77);fig(13.0,-4.9,P/2+.1,'walk',2,1.68);fig(.9,-3.0,-.5,'stand',2,1.65);
  }else if(mode==='closed'){
    fig(7.35,4.6,P-.35,'talk',1);fig(8.65,4.6,P+.4,'cross',0,1.76);fig(7.75,1.72,.05,'phone',0,1.75);fig(10.4,2.2,-.55,'phone',2,1.66);fig(12.1,5.3,P+.5,'read',1);fig(5.3,2.3,.9,'read',0,1.7);
    fig(5.0,-3.6,P/2,'walk',0,1.76);fig(6.0,-4.0,P/2,'walk',2,1.64);
  }else{
    fig(7.45,5.2,P-.4,'talk',1);fig(8.15,5.2,P+.35,'cross',0,1.75);fig(5.85,3.95,P/2,'read',2);fig(9.2,2.05,-.35,'sit',0,1.7);fig(10.15,3.5,-P/2,'read',2);
    fig(1.75,3.45,P/2,'cross',1);fig(3.1,3.75,-P/2-.2,'read',0);fig(14.2,3.45,-P/2,'sit',2);fig(12.95,4.0,P/2-.3,'talk',0,1.74);fig(3.7,5.3,P,'read',1);
    fig(11.9,4.55,-.9,'walk',1,1.68);fig(6.0,-3.2,P/2,'walk',0,1.76);fig(6.9,-3.6,P/2,'walk',2,1.64);fig(13.6,-5.2,-P/2,'phone',1,1.66);
  }
}
