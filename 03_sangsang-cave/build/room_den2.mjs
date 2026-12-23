// B1 상상케이브 — THE IMAGINATION DEN v2 (원형 라운지 삭제 → 슈즈오프 단 + 조형 가구 군집). (통합안 1차: 대표 투시도용 — 중앙 콘투어 마운드 + 지층 콘텐츠 월). 나머지 구역은 아직 비움. 건축 · 계단 밑은 F-3 그대로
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
        if(r<.68)g.books([a+.04,y0,zf],[1,0,0],[0,0,1],b-a-.08,h-.05,K.R,{fam:(ci+L)%3,depth:Math.min(.2,md-.04)});
        else if(r<.84){g.cover([xm-.15,y0,zf-.08],.2,.28,0,.25,ci%32);const m=['redG','silv','oraG','cob','crG'][ci%5];if(ci%2)g.ell(m,[xm+.2,y0+.17,zW+md*.55],[.08,.17,.08],{seg:18,nv:10});else{g.box(m,[xm+.2,y0+.09,zW+md*.55],[.16,.18,.16],{ry:.5});g.box(m,[xm+.22,y0+.26,zW+md*.55],[.12,.16,.12],{ry:1.1})}}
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

  // ───────── ② 슈즈오프 단 「코발트 필드」: 원형 대신 비대칭 L자 단(크림 테두리 + 코발트 울 카펫). 그래픽 · LED 없음
  const T=.13;
  bx('crG',10.0,15.8,0,T-.01,3.4,7.6,{});bx('crG',10.0,12.7,0,T-.01,2.55,3.41,{});
  bx('cobF',10.06,15.74,T-.01,T,3.46,7.54,{dens:10});bx('cobF',10.06,12.64,T-.01,T,2.61,3.47,{dens:10});
  // 로컬 좌표 → 월드(yaw 회전)
  const W3=(cx,cz,yaw)=>(lx,ly,lz)=>[cx+lx*Math.cos(yaw)+lz*Math.sin(yaw),ly,cz-lx*Math.sin(yaw)+lz*Math.cos(yaw)];

  // ③ 테라스 라운지: 어긋나게 쌓은 두꺼운 슬래브 — 눕기(바닥) · 앉기 · 기대기 높이가 한 덩어리 안에 섞임
  {const f=W3(12.75,6.85,0);
    g.box('crF2',f(0,T+.11,0),[3.7,.22,1.25],{r:.05});
    g.box('cobF',f(-.45,T+.33,.12),[2.5,.22,1.0],{r:.06,ry:.05});
    g.box('crF2',f(-.7,T+.66,.5),[1.9,.44,.32],{r:.07,ry:-.04});
    g.box('crF2',f(1.15,T+.5,.42),[.9,.14,.45],{r:.05,ry:.12});
    g.cyl('cobF',f(.55,T+.53,-.05),f(1.55,T+.53,-.05),.11,.11,{seg:24});
    g.box('silv',f(1.62,T+.11,0),[.46,.22,1.25],{r:.01});
    for(const[x,m]of[[-1.2,'cobF'],[.2,'redG']])g.box(m,f(x,T+.5,.1),[.42,.1,.42],{r:.04,ry:.4});
    K.openBook(12.2,T+.45,6.6,.3,.6);K.stack(14.3,T+.23,6.5,3,.2);
    solid(10.9,14.6,6.2,7.5)}

  // ④ 튜브 라운지 체어 ×2: 굵은 코발트 래커 파이프 썰매 프레임 + 두툼한 크림 쿠션(벽을 향해 기울어 앉기)
  const tubeChair=(cx,cz,yaw)=>{const f=W3(cx,cz,yaw),y0=T+.03;
    for(const lx of[-.38,.38]){pipe('cob',[f(lx,y0,-.5),f(lx,y0,.42),f(lx,y0+.9,.55)],.035,.12,{seg:12});pipe('cob',[f(lx,y0,-.5),f(lx,y0+.28,-.46),f(lx,y0+.26,.3)],.03,.08,{seg:12})}
    pipe('cob',[f(-.38,y0+.28,-.46),f(.38,y0+.28,-.46)],.03,0,{seg:12});pipe('cob',[f(-.38,y0+.9,.55),f(.38,y0+.9,.55)],.035,0,{seg:12});
    g.box('crF2',f(0,y0+.38,-.05),[.86,.2,.82],{r:.08,ry:yaw});
    g.box('crF2',f(0,y0+.66,.4),[.86,.5,.2],{r:.08,ry:yaw});
    const c=f(0,0,0);solid(c[0]-.55,c[0]+.55,c[2]-.55,c[2]+.55)};
  tubeChair(10.85,4.05,PI-.35);tubeChair(12.15,3.55,PI+.15);

  // ⑤ 데이베드: 통짜 브러시드 실버 받침 + 크림 매트 + 코발트 머리 쐐기 — 책 들고 눕는 자리
  {const yaw=.28,f=W3(15.05,4.95,yaw);
    g.box('silv',f(0,T+.13,0),[.72,.26,2.0],{ry:yaw});
    g.box('crF2',f(0,T+.34,0),[.76,.16,2.0],{r:.06,ry:yaw});
    g.box('cobF',f(0,T+.52,-.78),[.76,.24,.42],{r:.08,ry:yaw});
    g.cover(f(.05,T+.43,.3),.2,.27,yaw,.0,7);
    solid(14.5,15.6,3.9,6.0)}

  // ⑥ 블록 퍼치: 높이가 다른 각진 블록(앉기 · 걸터앉기 · 책 받침)
  for(const[x,z,w,h,m,ry]of[[11.05,2.95,.42,.32,'crG',.2],[11.6,3.05,.36,.46,'cob',-.15],[12.1,2.82,.46,.24,'redG',.35]]){g.box(m,[x,T+h/2,z],[w,h,w],{r:.03,ry});solid(x-w/2,x+w/2,z-w/2,z+w/2)}

  // ⑦ 북 벤치: 단의 북쪽 경계 — 벽 쪽 면은 책, 라운지 쪽은 등을 기대는 낮은 벽
  {const x0=12.9,x1=15.75,z0=3.0,z1=3.38,H=.62;bx('crG',x0,x1,0,.05,z0,z1,{});bx('crG',x0,x1,H-.05,H,z0,z1,{});bx('crG',x0,x1,.05,H-.05,z1-.04,z1,{});
    for(const x of[x0,13.85,14.8,x1-.04])bx('crG',x,x+.04,.05,H-.05,z0,z1,{});
    for(const[a,b]of[[x0+.04,13.85],[13.89,14.8],[14.84,x1-.04]])g.books([b-.02,.05,z0+.02],[-1,0,0],[0,0,-1],b-a-.04,H-.12,K.R,{fam:1,depth:.24});
    bx('cobF',13.9,15.7,H,H+.08,z0+.02,z1-.02,{r:.03});solid(x0,x1,z0,z1)}

  // ⑧ 낮은 레드 테이블: 래커 슬래브 + 크림 블록 다리 + 실버 원기둥 다리(비대칭)
  {g.box('redG',[12.7,T+.33,5.35],[1.45,.05,.62],{ry:.1});g.box('crG',[12.15,T+.15,5.4],[.32,.31,.56],{ry:.1});g.cyl('silv',[13.25,T,5.28],[13.25,T+.31,5.28],.09,.09,{seg:28});
    K.stack(12.4,T+.355,5.3,3,.3);K.openBook(12.95,T+.355,5.4,.3,-.4);solid(11.95,13.45,5.0,5.7)}

  // ⑨ 바닥 쿠션 · 기둥 조명 · 아크 플로어 램프(천장에 아무것도 매달지 않음)
  g.box('cobF',[10.75,T+.08,5.25],[.9,.16,.9],{r:.07,ry:.35});g.box('crF2',[11.0,T+.2,5.4],[.6,.1,.6],{r:.05,ry:-.2});
  {const x=10.45,z=7.15;g.box('crG',[x,T+.02,z],[.4,.04,.4],{});g.box('glowL',[x,T+.9,z],[.3,1.6,.3],{});g.box('crG',[x,T+1.72,z],[.34,.04,.34],{});
    g.light([x-.16,T+.3,z+.16],[0,1.2,0],[.32,0,0],12,[0,0,-1],{warm:1});g.light([x+.16,T+.3,z-.16],[0,1.2,0],[0,0,.32],12,[1,0,0],{warm:1});solid(x-.22,x+.22,z-.22,z+.22)}
  disc(15.55,6.7,-.3,-1.45,2.05,.3,'oraG',28);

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
