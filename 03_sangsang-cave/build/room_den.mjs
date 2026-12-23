// B1 상상케이브 — THE IMAGINATION DEN (통합안 1차: 대표 투시도용 — 중앙 콘투어 마운드 + 지층 콘텐츠 월). 나머지 구역은 아직 비움. 건축 · 계단 밑은 F-3 그대로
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
  for(const z of LZ)for(const x of LX)typeB(x,z,18);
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
      if(L>0){let run=[];const flush=()=>{if(run.length>2){pipe('silv',run.map(([x,d])=>[x,y+TH/2,zW+d+.005]),.012,0,{seg:6});pipe('glowL',run.map(([x,d])=>[x,y-.012,zW+d-.05]),.008,0,{seg:5,unlit:true})}run=[]};
        let px=null;for(const f of front){if(px!==null&&f[0]-px>SL*1.5)flush();run.push(f);px=f[0]}flush()}}
    // 불규칙 칸막이 + 내용(책 70% · IP 오브제 · 빈 빛 칸)
    const WS=[.95,.62,1.25,.78,1.08,.55,.9,.7,1.15];let ci=0;
    for(let L=0;L<YS.length-1;L++){const y0=YS[L]+TH,y1=YS[L+1];let x=X0+(L*.37)%.6;const cuts=[X0];while(x<X1){x+=WS[(L*3+cuts.length)%WS.length];if(x<X1-.3)cuts.push(x)}cuts.push(X1);
      for(let i=0;i<cuts.length-1;i++){const a=cuts[i],b=cuts[i+1],xm=(a+b)/2;if(PK.some(p=>a<p.x1&&b>p.x0&&y0<p.y1&&y1>p.y0)){continue}
        let md=9;for(let q=a;q<=b;q+=SL)md=Math.min(md,dep(q,L),L+1<YS.length-1?dep(q,L+1):9);md=Math.max(.24,Math.min(md,dep(xm,L)));
        if(i>0)bx('crG',a-.025,a+.025,y0,y1,zW,zW+Math.min(dep(a,L),L+1<YS.length-1?dep(a,L+1):dep(a,L)),{});
        const h=y1-y0,r=(ci++*37%100)/100,zf=zW+md-.02;
        if(r<.68)g.books([a+.04,y0,zf],[1,0,0],[0,0,1],b-a-.08,h-.05,K.R,{fam:(ci+L)%3,depth:Math.min(.2,md-.04)});
        else if(r<.84){g.cover([xm-.15,y0,zf-.08],.2,.28,0,.25,ci%32);const m=['redG','silv','oraG','cob','crG'][ci%5];g.ell(m,[xm+.2,y0+.13,zW+md*.55],[.09,.13,.09],{seg:18,nv:10});g.ell(m,[xm+.2,y0+.31,zW+md*.55],[.1,.09,.09],{seg:18,nv:10})}
        else g.light([a+.05,y1-.03,zW+.08],[b-a-.1,0,0],[0,0,.08],4,[0,-1,0],{warm:1})}}
    // 동굴 포켓: 둥근 사각 실버 테두리 + 터널 면 + 안쪽 색
    for(const p of PK){const zF=zW+.72,inM=p.t==='read'?'crF2':p.t==='phone'?'redG':p.t==='door'?'oraG':'cob';bx(inM,p.x0,p.x1,p.y0,p.y1,zW,zW+.01,{});
      bx('crG',p.x0-.05,p.x0,p.y0,p.y1,zW,zF,{});bx('crG',p.x1,p.x1+.05,p.y0,p.y1,zW,zF,{});bx(p.t==='read'?'crG':inM,p.x0,p.x1,p.y0,p.y0+.04,zW,zF,{});bx('crG',p.x0-.05,p.x1+.05,p.y1-.04,p.y1+.02,zW,zF,{});
      const r=.12,e=.03;pipe('silv',[[p.x0-e+r,p.y0+.02,zF],[p.x0-e,p.y0+.02,zF],[p.x0-e,p.y1+e,zF],[p.x1+e,p.y1+e,zF],[p.x1+e,p.y0+.02,zF],[p.x0-e+r+.01,p.y0+.02,zF]],.022,r,{seg:10});
      g.light([p.x0+.08,p.y1-.06,zW+.15],[p.x1-p.x0-.16,0,0],[0,0,.2],8,[0,-1,0],{warm:1});
      if(p.t==='read'){bx('cobF',p.x0+.03,p.x1-.03,p.y0+.04,p.y0+.2,zW+.02,zF+.05,{r:.05});bx('cobF',p.x0+.05,p.x1-.05,p.y0+.2,p.y0+.55,zW+.02,zW+.18,{r:.06});for(let k=0;k<4;k++)g.cover([p.x0+.2+k*.28,p.y1-.36,zW+.05],.2,.27,0,.1,k*5+3)}
      if(p.t==='phone'){const cx=(p.x0+p.x1)/2;pipe('silv',[[cx-.18,1.25,zW+.12],[cx-.12,1.02,zW+.14],[cx+.12,1.02,zW+.14],[cx+.18,1.25,zW+.12]],.04,.15,{seg:14});for(const s of[-1,1])g.ell('silv',[cx+s*.19,1.29,zW+.13],[.07,.055,.08],{seg:16,nv:8});pipe('ink',[[cx+.2,1.22,zW+.1],[cx+.24,.85,zW+.16],[cx+.05,.66,zW+.2]],.009,.08,{seg:6})}
      if(p.t==='door'){const W=p.x1-p.x0-.04,th=.45,hx=p.x0+.02;g.box('oraG',[hx+Math.cos(th)*W/2,(p.y0+p.y1)/2,zW+.04+Math.sin(th)*W/2],[W,p.y1-p.y0-.06,.04],{ry:-th});bx('glowL',p.x0+.01,p.x0+.03,p.y0+.04,p.y1-.06,zW+.01,zW+.03,{});g.light([p.x0+.15,.05,zW+.05],[0,1.9,0],[.4,0,0],10,[0,0,1],{warm:1})}
      if(p.t==='ip'){g.ell('redG',[13.88,1.56+.28,zW+.35],[.2,.26,.18],{seg:24,nv:12});g.ell('redG',[13.88,1.56+.62,zW+.35],[.22,.18,.19],{seg:24,nv:12});for(const s of[-1,1])g.ell('redG',[13.88+s*.15,1.56+.8,zW+.35],[.06,.06,.05],{seg:12,nv:6})}}}

  // ───────── ② 중앙 라운지 「콘투어 마운드」: 등고선 단 + 코발트 좌석 링 + 크림 등받이 능선(입구 쪽 열림) + 좌식 매트 + 레드 콘텐츠 테이블
  {const cx=12.95,cz=5.6,base=blob(cx,cz,2.95,2.05,.05,3,.4);
    disk('crG',base,cx,cz,.03,D);ring('silv',scale(base,cx,cz,.03),base,0,.05,0,PI*2,120,{noIn:true});ring('glowL',scale(base,cx,cz,.02),scale(base,cx,cz,-.04),.005,.02,0,PI*2,120,{noOut:true,noIn:true});
    const o=blob(cx,cz,2.35,1.6,.06,3,.9),i=scale(o,cx,cz,-.72),rb=scale(o,cx,cz,-.26),t0=.98,t1=.41-.56+PI*2;
    ring('cobF',o,i,D,D+.4,t0,t1);ring('crF2',o,rb,D+.4,D+.8,t0,t1);ring('silv',scale(o,cx,cz,.01),scale(o,cx,cz,-.28),D+.8,D+.82,t0,t1,120,{noIn:true});
    disk('creamTop',scale(o,cx,cz,-.74),cx,cz,D,D+.07);
    const tb=blob(cx+.1,cz+.05,.62,.46,.08,2,0);disk('cob',scale(tb,cx+.1,cz+.05,-.04),cx+.1,cz+.05,D+.07,D+.34);disk('redG',tb,cx+.1,cz+.05,D+.34,D+.38);K.openBook(cx,D+.38,cz,.3,.9);K.stack(cx+.35,D+.38,cz-.1,3,.4);
    for(const[x,z,m]of[[cx-1.0,cz-.35,'cobF'],[cx+.95,cz-.55,'crF2'],[cx-.6,cz+.75,'crF2']])g.ell(m,[x,D+.15,z],[.3,.09,.3],{seg:28,nv:10});
    solid(cx-2.95,cx+2.95,cz-2.05,cz+2.05);
    // 바닥 코발트 등고선(마운드를 따라 번지는 선)
    for(const dr of[.42,.84,1.26]){const f=scale(base,cx,cz,dr),pts=[];for(let k=0;k<=160;k++)pts.push(P3(f(k/160*PI*2),.006));pipe('cob',pts,.018,0,{seg:6})}
    for(const t of[.6,2.2,3.6,5.0])g.light(P3(scale(base,cx,cz,.05)(t),.03),[.3,0,0],[0,0,.3],5,[0,1,0],{warm:1})}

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
