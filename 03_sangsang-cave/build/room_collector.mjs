// B1 상상케이브 — THE COLLECTOR'S DEN (컨버세이션 핏 + 컬렉션 캐비닛 월). 건축 · 천장 · 계단 밑 히든 아지트는 F-3 그대로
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
  // ───────── 컬렉터스 덴 재질: 웜 크림 · 내추럴 우드 · 브러시드 메탈 · 딥 빈티지 블루 · 버밀리언
  Object.assign(MATS,{dvb:{c:'#2f4868',r:.5},dvbF:{c:'#2f4868',r:.88,tex:'fab'},brush:{c:'#b9bdc1',r:.28,m:.85},hScr:{c:'#b9d3d6',glow:1.0},creamTop:{c:'#efe6d6',r:.7,tex:'fab'},wood:{c:'#c9a273',r:.45},mus2:{c:'#d6a032',r:.3}});
  const D=.25;
  // ───────── 컬렉션 캐비닛: 브러시드 메탈 프레임 + 니치(딥 블루 속 · 조명) — 축 일반화
  // wall: {P:(u,y,d)=>[x,y,z], ry: 앞면 방향(cover/box 회전), B:(m,u0,u1,y0,y1,d0,d1,o)}
  const wallN=(x0,zW)=>({P:(u,y,d)=>[x0+u,y,zW+d],ry:0,U:[1,0,0],N:[0,0,1],B:(m,u0,u1,y0,y1,d0,d1,o={})=>bx(m,x0+u0,x0+u1,y0,y1,zW+d0,zW+d1,o),S:(u0,u1,d0,d1)=>solid(x0+u0,x0+u1,zW+d0,zW+d1)});
  const wallE=(z0,xW)=>({P:(u,y,d)=>[xW-d,y,z0+u],ry:-PI/2,U:[0,0,1],N:[-1,0,0],B:(m,u0,u1,y0,y1,d0,d1,o={})=>bx(m,xW-d1,xW-d0,y0,y1,z0+u0,z0+u1,o),S:(u0,u1,d0,d1)=>solid(xW-d1,xW-d0,z0+u0,z0+u1)});
  const FIGM=['verm','cr','mustG','dvb','brush','oliveG','vpink','cobalt','tang','skyV'];let fi=0;
  const fig=(W,u,y,d,s)=>{const m=FIGM[fi++%FIGM.length],p=W.P(u,y,d);g.ell(m,[p[0],y+s*.3,p[2]],[s*.2,s*.3,s*.17],{seg:18,nv:10});g.ell(m,[p[0],y+s*.74,p[2]],[s*.23,s*.21,s*.2],{seg:18,nv:10});
    for(const k of[-1,1]){const e=V.add([p[0],y+s*.93,p[2]],V.mul(W.U,k*s*.15));g.ell(m,e,[s*.075,s*.075,s*.06],{seg:12,nv:6})}};
  const cell=(W,u0,u1,y0,y1,dep,t,ci)=>{const um=(u0+u1)/2,w=u1-u0,h=y1-y0;
    const back=t==='phone'?'verm':t==='read'?'wood':'dvb';W.B(back,u0,u1,y0,y1,0,.02,{dens:8});if(t!=='drawer')W.B(t==='phone'?'verm':'wood',u0,u1,y0,y0+.02,.02,dep,{});
    const lit=()=>{const p=W.P(u0+.05,y1-.03,dep*.45);W.B('lband',u0+.04,u1-.04,y1-.025,y1-.015,.05,dep-.05,{});g.light(p,V.mul(W.U,w-.1),[0,0,0].map((_,i)=>W.N[i]*.06),Math.min(9,3+w*4),[0,-1,0],{warm:1})};
    const fl=y0+.02;
    if(t==='drawer'){for(let k=0;k<Math.max(1,Math.round(h/.3));k++){const a=y0+k*h/Math.max(1,Math.round(h/.3)),b=a+h/Math.max(1,Math.round(h/.3));W.B('wood',u0+.01,u1-.01,a+.01,b-.01,dep-.03,dep,{r:.006});W.B('brush',um-.09,um+.09,(a+b)/2-.008,(a+b)/2+.008,dep,dep+.02,{})}return}
    if(t==='fig'){const n=w>.9?3:w>.6?2:1;for(let k=0;k<n;k++)fig(W,u0+w*(k+.5)/n,fl,dep*.5,Math.min(h*.72,.34+((ci+k)%3)*.08));lit();return}
    if(t==='bigfig'){fig(W,um,fl,dep*.5,Math.min(h*.85,.7));lit();return}
    if(t==='book'){const n=Math.max(1,Math.floor(w/.26));for(let k=0;k<n;k++)g.cover(W.P(u0+w*(k+.5)/n,fl,dep*.55),.19,.26,W.ry,.18,(ci*5+k*7)%32);lit();return}
    if(t==='spines'){g.books(W.P(u0+.01,fl,dep-.02),W.U,W.N,w-.02,h-.06,K.R,{fam:ci%3,depth:Math.min(.17,dep-.06)});lit();return}
    if(t==='stack'){const p=W.P(um-w*.2,fl,dep*.5);K.stack(p[0],fl,p[2],4,.2);fig(W,um+w*.22,fl,dep*.5,.3);lit();return}
    if(t==='game'){const p=W.P(um,fl,dep*.5);g.box('cr',[p[0],fl+.09,p[2]],[.34,.16,.26],{ry:W.ry,r:.02});g.box('dvb',V.add([p[0],fl+.2,p[2]],[0,0,0]),[.32,.22,.04],{ry:W.ry,r:.01});
      const s=V.add(W.P(um-.13,fl+.11,dep*.5+.021),[0,0,0]);g.quad('hScr',s,V.mul(W.U,.26),[0,.17,0],{unlit:true});lit();return}
    if(t==='art'){const p=W.P(um,y0+h*.5,.03);g.box('cr',[p[0],p[1],p[2]],W.ry?[.04,h*.6,h*.6]:[h*.6,h*.6,.04],{});const q=W.P(um-h*.24,y0+h*.26,.055);g.quad(['vermG','mustG','skyV','oliveG'][ci%4],q,V.mul(W.U,h*.48),[0,h*.48,0],{});lit();return}
    if(t==='phone'){const p=W.P(um,y0+.62,.06);g.box('brush',p,[.2,.28,.08].map((v,i)=>i===1?v:W.ry?(i===0?.08:.2):v),{r:.03});const s=W.P(u0+.08,y0,.04);W.B('crF',u0+.06,u1-.06,y0,y0+.34,.05,dep,{r:.03});lit();return}
    if(t==='read'){W.B('crF',u0+.02,u1-.02,y0+.02,y0+.14,.02,dep+.08,{r:.04});W.B('dvbF',u0+.04,u1-.04,y0+.14,y0+.5,.02,.16,{r:.05});lit();return}
    if(t==='empty'){lit();return}};
  const cabinet=(W,cols,dep,H)=>{let u=0,ci=0;for(const col of cols){W.B('brush',u,u+.03,0,H,0,dep+.01,{});let y=0;for(const[h,t]of col.c){cell(W,u+.03,u+col.w,y,y+h,dep,t,ci++);y+=h;W.B('brush',u+.03,u+col.w,y-.025,y,0,dep+.01,{})}if(y<H)W.B('dvb',u+.03,u+col.w,y,H,0,.02,{});u+=col.w}W.B('brush',u-.03,u,0,H,0,dep+.01,{});W.B('brush',0,u,H,H+.04,0,dep+.03,{});W.S(0,u,0,dep+.05)};

  // ───────── 바닥 · 천장(기본 마감)
  fl('chips',8.56,24.4,.1,8.8);fl('floorIn',.1,8.56,.1,5.0);fl('skyF',.1,8.56,5.0,8.8,.008);
  ce('ceilFab',8.56,24.4,.1,8.8,CEIL,10);
  const typeB=(x,z,L=22)=>{bx('trim',x-.31,x+.31,CEIL-.01,CEIL,z-.31,z+.31,{skip:'y+'});g.quad('panel',[x-.29,CEIL-.012,z-.29],[.58,0,0],[0,0,.58],{unlit:true});g.light([x-.29,CEIL-.014,z-.29],[.58,0,0],[0,0,.58],L,[0,-1,0],{ceil:1})};
  const sa=(x,z)=>{g.cyl('trim',[x,CEIL-.02,z],[x,CEIL,z],.19,.19,{seg:28,caps:false});for(const r of[.19,.13,.07])g.disc(r===.13?'ink':'trim',[x,CEIL-.02-(.19-r)*.05,z],r,[0,-1,0],{seg:28,ri:r-.035})};
  const LX=[9.16,11.57,13.98,16.37,18.76,21.17,23.58],LZ=[2.75,4.95,7.15];
  for(const z of LZ)for(const x of LX)typeB(x,z,18);
  for(const z of[2.75,7.15])for(const x of[10.38,12.79,15.2,19.98,22.39])sa(x,z);
  for(const s of[[7.96,9.16,-.07,1.13],[16.06,16.86,.13,.93],[24.06,24.66,.23,.83],[8.41,8.71,8.28,8.58],[16.31,16.61,8.28,8.58],[24.21,24.51,8.28,8.58],[8.48,8.63,2.85,3.0],[8.48,8.63,4.8,4.96],[4.54,4.68,2.85,3.0],[4.54,4.68,6.41,6.55]])solid(...s);
  solid(.1,4.73,.1,5.0);solid(4.7,6.55,.85,2.25);solid(2.9,4.4,2.7,4.9);solid(-.2,.15,0,9);solid(0,24.5,-.2,.75);solid(0,24.5,8.78,9.2);solid(24.36,24.8,0,9);
  for(const[a,b,c,d]of[[8.38,8.74,8.25,8.61],[16.28,16.64,8.25,8.61],[7.93,9.19,-.1,1.16]])bx('cr',a,b,0,1.1,c,d,{skip:'y-',dens:10});

  // ───────── ① 북쪽 컬렉션 캐비닛 월(9.2~16.0 · 기둥 사이): 피규어 · 아트북 · 빈티지 게임 · 숨은 서랍 · 독서 니치 · 스토리 전화 2
  bx('cr',9.19,16.06,0,2.95,.76,1.0,{});
  cabinet(wallN(9.2,1.0),[
    {w:.95,c:[[.45,'drawer'],[.5,'spines'],[.5,'book'],[.5,'spines'],[.5,'fig']]},
    {w:.75,c:[[.45,'drawer'],[.5,'spines'],[.55,'bigfig'],[.5,'spines'],[.45,'book']]},
    {w:1.2,c:[[.75,'read'],[.5,'spines'],[.55,'book'],[.65,'spines']]},
    {w:.8,c:[[.45,'drawer'],[.9,'phone'],[.5,'spines'],[.6,'fig']]},
    {w:1.0,c:[[.45,'drawer'],[.5,'book'],[.5,'spines'],[.5,'game'],[.5,'spines']]},
    {w:.8,c:[[.45,'drawer'],[.9,'phone'],[.55,'spines'],[.55,'book']]},
    {w:1.3,c:[[.75,'read'],[.55,'spines'],[.5,'book'],[.65,'spines']]},
    {w:.8,c:[[.45,'drawer'],[.5,'spines'],[.55,'fig'],[.5,'spines'],[.45,'book']]}],.5,2.45);
  // 기둥(16.06~16.86) 동쪽: 북쪽 벽 나머지(16.86~17.6) 낮은 캐비닛
  cabinet(wallN(16.9,1.0),[{w:.7,c:[[.45,'drawer'],[.5,'game'],[.5,'fig']]}],.45,1.45);
  // ───────── ② 동쪽 컬렉션 캐비닛 월(z 1.3~8.2): 빈티지 게임 니치 · 피규어 · 독서 니치
  cabinet(wallE(1.3,24.32),[
    {w:1.0,c:[[.45,'drawer'],[.55,'game'],[.55,'spines'],[.5,'book']]},
    {w:.9,c:[[.45,'drawer'],[.55,'spines'],[.5,'book'],[.55,'spines']]},
    {w:1.3,c:[[.8,'read'],[.5,'spines'],[.75,'bigfig']]},
    {w:.85,c:[[.45,'drawer'],[.6,'book'],[.5,'spines'],[.5,'fig']]},
    {w:1.1,c:[[.45,'drawer'],[.55,'spines'],[.55,'book'],[.5,'spines']]},
    {w:.9,c:[[.45,'drawer'],[.5,'spines'],[.5,'book'],[.6,'spines']]},
    {w:.85,c:[[.45,'drawer'],[.5,'book'],[.55,'spines'],[.55,'fig']]}],.48,2.05);

  // ───────── ③ 시그니처 라운지: 컨버세이션 핏(낮은 단 + ㄷ자 모듈 소파, 입구 쪽으로 열림)
  bx('wood',9.9,16.1,0,D,3.35,7.95,{r:.1,dens:12});g.quad('creamTop',[10.0,D+.002,7.85],[6.0,0,0],[0,0,-4.4],{dens:12});solid(9.9,9.91,3.35,7.95);
  {const mod=(x0,x1,z0,z1,side,m='dvbF')=>{bx(m,x0+.015,x1-.015,D,D+.36,z0+.015,z1-.015,{r:.09,dens:10});const t=.24;
      if(side==='n')bx(m,x0+.02,x1-.02,D+.36,D+.7,z0+.02,z0+t,{r:.1});if(side==='s')bx(m,x0+.02,x1-.02,D+.36,D+.7,z1-t,z1-.02,{r:.1});
      if(side==='w')bx(m,x0+.02,x0+t,D+.36,D+.7,z0+.02,z1-.02,{r:.1});if(side==='e')bx(m,x1-t,x1-.02,D+.36,D+.7,z0+.02,z1-.02,{r:.1});solid(x0,x1,z0,z1)};
    const bol=(a,b,y,ax)=>{if(ax==='x')g.cyl('crF',[a[0],y,a[1]],[b[0],y,b[1]],.1,.1,{seg:24});else g.cyl('crF',[a[0],y,a[1]],[b[0],y,b[1]],.1,.1,{seg:24})};
    for(let k=0;k<6;k++){const x=10.4+k*.88;mod(x,x+.88,3.75,4.65,'n');if(k%2===0)g.cyl('crF',[x+.2,D+.47,3.98],[x+.68,D+.47,3.98],.1,.1,{seg:24})}
    for(const z of[4.65,5.55])mod(10.4,11.3,z,z+.9,'w');mod(14.68,15.68,4.65,5.55,'e');
    for(let k=0;k<3;k++){const x=10.4+k*.88;mod(x,x+.88,6.45,7.35,'s',k===1?'crF':'dvbF');g.cyl('crF',[x+.2,D+.47,7.12],[x+.68,D+.47,7.12],.1,.1,{seg:24})}
    mod(10.4,11.3,5.55,6.45,'w','crF');
    shelf([13.04,D,3.56],PI,5.28,.3,.62,2,'wood',{face:.35,kickM:'wood',bay:.88,solid:false});
    shelf([10.2,D,5.55],-PI/2,2.7,.28,.62,2,'wood',{face:.35,kickM:'wood',bay:.9,solid:false});
    shelf([12.08,D,7.55],0,2.64,.28,.62,2,'wood',{face:.35,kickM:'wood',bay:.88,solid:false});
    // 가운데 누울 수 있는 크림 매트 + 버밀리언 원형 낮은 테이블(브러시드 받침)
    bx('creamTop',11.35,14.6,D,D+.14,4.7,6.4,{r:.06});
    {const x=13.4,z=5.55;g.cyl('brush',[x,D+.14,z],[x,D+.3,z],.16,.2,{seg:32});g.cyl('verm',[x,D+.3,z],[x,D+.34,z],.5,.5,{seg:56});K.openBook(x+.1,D+.34,z,.5,.8);fig({P:(u,y,d)=>[x-.25+u,y,z+d],U:[1,0,0]},0,D+.34,0,.22);solid(x-.5,x+.5,z-.5,z+.5)}
    for(const[x,z,m]of[[12.0,5.2,'dvbF'],[12.4,6.0,'crF']])g.box(m,[x,D+.2,z],[.5,.12,.5],{r:.05})}
  // 조형 플로어 램프(브러시드 메탈 + 유백 구)
  for(const[x,z]of[[10.1,3.55],[15.9,7.7],[15.9,3.55]]){g.cyl('brush',[x,D,z],[x,D+.02,z],.17,.16,{seg:24});pipe('brush',[[x,D,z],[x,D+1.35,z],[x+.25,D+1.5,z]],.012,.15,{seg:8});K.globe(x+.25,D+1.42,z,.12,14)}

  // ───────── ④ 창가: 낮은 우드 벤치 + 딥 블루 쿠션
  bx('wood',9.05,16.0,0,.42,8.12,8.66,{r:.02});for(const[x0,x1]of[[9.4,11.0],[11.9,13.2],[14.1,15.6]]){bx('dvbF',x0,x1,.42,.52,8.18,8.62,{r:.04});bx('crF',x0+.04,x1-.04,.52,.82,8.5,8.64,{r:.05})}solid(9.05,16.0,8.1,8.7);

  // ───────── ⑤ 입구 쪽 컬렉터 비트린 테이블 + 버밀리언 조형 의자
  {const x0=19.4,x1=22.4,zc=4.85;for(const[t,y,dz]of[[0,.0,.45],[1,.3,.3],[2,.6,.15]]){bx('wood',x0,x1,y,y+.3,zc-dz,zc+dz,{r:.01});}bx('brush',x0-.01,x1+.01,0,.06,zc-.46,zc+.46,{});
    for(const s2 of[1,-1])for(const[y,dz]of[[.3,.45],[.6,.3]])for(let k=0;k<9;k++)g.cover([x0+.17+k*.33,y,zc+s2*(dz-.07)],.2,.27,s2>0?0:PI,.3,(k*7+Math.round(y*10)+(s2>0?0:3))%32);
    for(let k=0;k<4;k++)fig({P:(u,y,d)=>[x0+.45+k*.7,y,zc],U:[1,0,0]},0,.9,0,.2+(k%2)*.06);solid(x0,x1,zc-.46,zc+.46)}
  for(const[x,z,ry]of[[20.0,6.6,.4],[21.8,6.6,-.4]]){g.box('vermF',[x,.24,z],[.72,.26,.7],{ry,r:.12});g.box('vermF',[x-Math.sin(ry)*.28,.52,z-Math.cos(ry)*.28],[.72,.42,.2],{ry,r:.1});g.cyl('brush',[x,0,z],[x,.1,z],.28,.3,{seg:28});solid(x-.4,x+.4,z-.4,z+.4)}
  {g.cyl('brush',[20.9,0,6.9],[20.9,.5,6.9],.02,.02,{seg:8});g.cyl('wood',[20.9,.5,6.9],[20.9,.53,6.9],.24,.24,{seg:32});K.stack(20.85,.53,6.9,2,.2)}

  // ───────── ⑥ 입구 신발 벤치
  bx('wood',17.3,17.75,0,.42,6.0,8.0,{r:.02});for(let k=1;k<7;k++)bx('brush',17.28,17.3,.2,.23,6.0+k*.285-.08,6.0+k*.285+.08,{});bx('dvbF',17.32,17.73,.42,.48,6.03,7.97,{r:.03});solid(17.3,17.75,6.0,8.0);
  // 화분(계단 발치)
  {g.cyl('cr',[9.35,0,2.05],[9.35,.42,2.05],.2,.16,{seg:28});grass(9.35,.42,2.05,.32,30);solid(9.13,9.57,1.83,2.27)}
  // ───────── ⑨ 책장 문 A · 계단 밑 기존 공간(냉장고 문 B 머스터드)
  // ───────── 볼록 거울(계단 발치 기둥)
  g.ell('steel',[8.56,2.25,2.8],[.16,.16,.04],{seg:20,nv:10});
  // ───────── 책장 문 A(레퍼런스 6 의 레드 책 하우스): 앞표지 진열 + 노랑 원형 창 하나
  shelf([8.79,0,7.325],PI/2,1.95,.38,2.5,6,'birch',{face:.45,solid:false,kickM:'birch'});solid(8.6,8.98,6.35,8.3);
  bx('cr',8.6,8.98,2.5,4.02,5.15,8.3,{skip:'y-'});bx('birch',8.6,8.98,0,4.02,8.3,8.42,{});bx('birch',8.56,8.98,0,4.02,5.0,5.2,{});
  {const W=1.12,D=.3,th=.95,H=[8.98,6.35],U=[Math.sin(th),0,-Math.cos(th)],N=[Math.cos(th),0,Math.sin(th)];const c=V.sub(V.add([H[0],0,H[1]],V.mul(U,W/2)),V.mul(N,D/2));
    shelf(c,PI/2-th,W,D,2.45,6,'birch',{face:.45,solid:false,kickM:'birch'});bx('dvb',8.6,8.98,0,2.5,5.2,5.225,{});bx('dvb',8.6,8.98,2.475,2.5,5.2,6.35,{});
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
