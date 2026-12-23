// 12-22 ⑧ 냉장고 히든 입구 대안 2 — 뷰어에서 버튼으로 바꿔 끼운다(본 모델의 원래 냉장고는 CLIP 상자 안을 잘라 숨김)
//  A 'mart'  : 마트 유리문 냉장 쇼케이스(오메가 마트 레퍼런스) — 유리문 4짝, 왼쪽 2짝(양문)이 히든룸 입구. 문 안 선반 · 책 · 가격표 레일 · LED 기둥
//  B 'silver': 실버 업소용 양문형 냉장고 — 무광 헤어라인 스테인리스 2도어(입구) + 옆 스테인리스 유리 쇼케이스 2도어(책)
import {Geo,V} from './geo.mjs';import {kit} from './kit.mjs';import {label,MATS} from './mats.mjs';
export const CLIP=[5.94,8.46,.02,2.51,4.59,4.99];   // x0,x1,y0,y1,z0,z1 — 본 모델에서 숨기는 상자(원래 냉장고 문 · 쇼케이스 · 오렌지 헤더)
export function buildFridge(kind){
  const g=new Geo(34),K=kit(g);
  const bx=(m,x0,x1,y0,y1,z0,z1,o={})=>g.box(m,[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],[x1-x0,y1-y0,z1-z0],o);
  const sign=(id,text,w,h,p,U,o={})=>{const M=label(id,{w,h,plain:1,text,bg:o.bg,fg:o.fg,glow:o.glow??1.05});g.quad(M,p,V.mul(U,w),[0,h,0],{unlit:true,uvn:1})};
  const led=(id,text,w,h,p,U)=>{const M=label(id,{w,h,led:1,text,glow:1.3});g.quad(M,p,V.mul(U,w),[0,h,0],{unlit:true,uvn:1})};
  Object.assign(MATS,{mkW:{c:'#eceeed',r:.28},mkF:{c:'#1c1d20',r:.32,m:.25},mkI:{c:'#f3f5f4',r:.4},ledC:{c:'#f3f7ff',glow:1.7},tagO:{c:'#ff7a2a',r:.5},tagY:{c:'#f2c33c',r:.5}});
  // 공통: 잘라 낸 벽면을 덮는 뒤판(히든룸 쪽에서 보이는 면은 네이비)
  bx('crG',5.94,8.46,0,2.51,4.955,4.99,{mats:{'z+':'hNav'}});
  // 책 선반 한 칸(문 안쪽) — 선반판 · 가격표 레일 · 책
  const bay=(x0,x1,Y,z0,z1,o={})=>{const top=o.top??1.97;bx(o.back??'mkI',x0,x1,Y[0]-.04,top,z1-.02,z1,{});
    Y.forEach((y,i)=>{bx('silv',x0+.01,x1-.01,y-.012,y,z0+.02,z1-.02,{});
      if(o.rail){bx('mkW',x0+.01,x1-.01,y-.05,y,z0+.005,z0+.02,{});for(let k=0;k<3;k++){const tx=x0+.06+k*(x1-x0-.14)/2;bx(k%2?'tagY':'tagO',tx,tx+.05,y-.045,y-.012,z0+.0,z0+.006,{})}}
      g.books([x0+.03,y+.002,z0+.04],[1,0,0],[0,0,-1],x1-x0-.06,(o.h??.3),K.R,{fam:(i+(o.seed||0))%3,depth:Math.min(.2,z1-z0-.08)})});
    g.light([x0+.03,top-.02,z0+.03],[x1-x0-.06,0,0],[0,0,z1-z0-.06],o.L??9,[0,-1,0],{})};
  if(kind==='mart'){
    const X=[5.98,6.59,7.2,7.81,8.42],ZF=4.60,ZG=4.62,ZI=4.64,ZB=4.955;
    bx('mkW',5.94,5.98,0,2.51,ZF,ZB,{r:.01});bx('mkW',8.42,8.46,0,2.51,ZF,ZB,{r:.01});                       // 양옆 몸체(흰 에나멜)
    bx('hSt',5.98,8.42,0,.2,ZF+.02,ZB,{});for(let r=0;r<3;r++)bx('mkF',6.04,8.36,.05+r*.045,.07+r*.045,ZF+.016,ZF+.02,{});   // 아래 기계부 · 통풍 그릴
    bx('mkW',5.98,8.42,2.02,2.51,ZF,ZB,{});                                                                    // 위 헤더 몸체
    sign('frgA','THE BOOK FRIDGE',2.06,.3,[8.23,2.12,ZF-.003],[-1,0,0],{bg:'#e8702c',fg:'#ffffff',glow:1.25});   // 라이트박스 간판(마트 냉장 코너 표지)
    bx('mkF',5.98,8.42,2.0,2.02,ZF,ZB,{});bx('ledC',5.99,8.41,2.0,2.003,ZF+.02,ZF+.06,{});                     // 문 위 프레임 · 아래로 비추는 LED 줄
    bx('mkI',5.98,8.42,.2,.23,ZI,ZB,{});bx('mkI',5.98,8.42,1.97,2.0,ZI,ZB,{});                                  // 안쪽 바닥 · 천장
    for(let i=0;i<4;i++){const a=X[i],b=X[i+1],hand=i%2?a+.06:b-.06;
      bay(a+.02,b-.02,[.27,.62,.97,1.32,1.67],ZI,ZB,{rail:1,seed:i,L:10});
      bx('ledC',a+.004,a+.016,.23,1.97,ZI+.005,ZI+.015,{});bx('ledC',b-.016,b-.004,.23,1.97,ZI+.005,ZI+.015,{});   // 문 기둥 안쪽 세로 LED
      // 문짝: 검정 알루미늄 테 + 유리 + 크롬 세로 손잡이(양문이 가운데서 만남)
      bx('mkF',a,a+.045,.2,2.0,ZF,ZG+.02,{});bx('mkF',b-.045,b,.2,2.0,ZF,ZG+.02,{});bx('mkF',a,b,.2,.27,ZF,ZG+.02,{});bx('mkF',a,b,1.93,2.0,ZF,ZG+.02,{});
      bx('showGlass',a+.045,b-.045,.27,1.93,ZG,ZG+.006,{});
      g.cyl('steelM',[hand,.72,ZF-.045],[hand,1.62,ZF-.045],.013,.013,{seg:12});for(const y of[.76,1.58])g.cyl('steelM',[hand,y,ZF-.045],[hand,y,ZF],.009,.009,{seg:8})}
    // 입구 양문(왼쪽 2짝) 표시: 유리 아래 작은 오렌지 'PULL' 스티커 2 — 손님 동선 힌트(오렌지 바닥 띠와 같은 색)
    sign('frgAp1','PULL',.12,.045,[6.535,1.08,ZF-.002],[-1,0,0],{bg:'#e8702c',fg:'#ffffff',glow:1.1});sign('frgAp2','PULL',.12,.045,[6.765,1.08,ZF-.002],[-1,0,0],{bg:'#e8702c',fg:'#ffffff',glow:1.1});
  }
  if(kind==='silver'){
    const ZF=4.60,ZB=4.955;
    // ── 입구: 업소용 양문형(스테인리스 2도어) x5.96~7.22
    {const x0=5.96,x1=7.22,xm=(x0+x1)/2;
      bx('hSt',x0,x0+.03,.1,2.42,ZF+.02,ZB,{});bx('hSt',x1-.03,x1,.1,2.42,ZF+.02,ZB,{});bx('hSt',x0,x1,.1,.14,ZF+.02,ZB,{});
      bx('mkF',x0+.04,x1-.04,0,.1,ZF+.06,ZB,{});for(const x of[x0+.07,x1-.07])g.cyl('steelM',[x,0,ZF+.08],[x,.1,ZF+.08],.022,.018,{seg:14});   // 다리 · 그늘진 걸레받이
      bx('mkF',x0+.03,x1-.03,.14,2.09,ZF+.016,ZF+.022,{});                                                                    // 문 둘레 고무 패킹(검은 틈)
      for(const[a,b,h]of[[x0+.035,xm-.004,xm-.07],[xm+.004,x1-.035,xm+.07]]){
        bx('hSt',a,b,.15,2.085,ZF-.018,ZF+.016,{r:.012});                                                                    // 문짝
        bx('steelM',a+.02,b-.02,1.96,1.97,ZF-.0185,ZF-.017,{});                                                              // 위 몰딩 줄
        g.cyl('steelM',[h,.8,ZF-.06],[h,1.62,ZF-.06],.014,.014,{seg:12});for(const y of[.84,1.58])g.cyl('steelM',[h,y,ZF-.06],[h,y,ZF-.018],.01,.01,{seg:8});   // 세로 바 손잡이
        for(const y of[.17,2.05])bx('mkF',(h<xm?a+.01:b-.05),(h<xm?a+.05:b-.01),y,y+.02,ZF-.022,ZF-.018,{})}                     // 힌지 캡
      bx('hSt',x0+.03,x1-.03,2.09,2.42,ZF,ZB,{});                                                                             // 위 기계부
      for(let r=0;r<5;r++)bx('mkF',x0+.09,x0+.72,2.15+r*.048,2.172+r*.048,ZF-.004,ZF,{});                                     // 통풍 루버
      bx('mkF',x1-.36,x1-.08,2.18,2.33,ZF-.004,ZF,{});led('frgB1',' 3°C',.2,.075,[x1-.12,2.22,ZF-.005],[-1,0,0]);           // 온도 표시창
      for(const[k,m]of[[0,'pixO'],[1,'ledC']])g.disc(m,[x1-.29+k*.07,2.2,ZF-.005],.012,[0,0,-1],{seg:12});
      sign('frgB0','냉장 · 3°C',.26,.06,[x0+.92,1.83,ZF-.02],[-1,0,0],{bg:'#e8702c',fg:'#ffffff',glow:1.05})}            // 오렌지 작은 표찰(입구 힌트)
    // ── 옆: 스테인리스 유리 쇼케이스 2도어(책) x7.24~8.44
    {const x0=7.24,x1=8.44,xm=(x0+x1)/2,ZI=4.66;
      bx('hSt',x0,x0+.03,.1,2.42,ZF+.02,ZB,{});bx('hSt',x1-.03,x1,.1,2.42,ZF+.02,ZB,{});bx('hSt',x0,x1,.1,.2,ZF+.02,ZB,{});
      bx('mkF',x0+.04,x1-.04,0,.1,ZF+.06,ZB,{});for(const x of[x0+.07,x1-.07])g.cyl('steelM',[x,0,ZF+.08],[x,.1,ZF+.08],.022,.018,{seg:14});
      bx('hSt',x0+.03,x1-.03,2.05,2.42,ZF,ZB,{});sign('frgB2','THE BOOK FRIDGE',.98,.17,[x1-.11,2.17,ZF-.003],[-1,0,0],{bg:'#ffffff',fg:'#e0692a',glow:1.2});   // 위 라이트 헤더
      bx('mkI',x0+.03,x1-.03,.2,.23,ZI,ZB,{});bx('mkI',x0+.03,x1-.03,2.02,2.05,ZI,ZB,{});
      for(const[a,b,h]of[[x0+.03,xm-.003,xm-.05],[xm+.003,x1-.03,xm+.05]]){
        bay(a+.03,b-.03,[.27,.7,1.13,1.56],ZI,ZB,{seed:2,L:10,h:.34,top:2.02});
        bx('hSt',a,a+.05,.2,2.05,ZF,ZF+.04,{});bx('hSt',b-.05,b,.2,2.05,ZF,ZF+.04,{});bx('hSt',a,b,.2,.28,ZF,ZF+.04,{});bx('hSt',a,b,1.97,2.05,ZF,ZF+.04,{});
        bx('showGlass',a+.05,b-.05,.28,1.97,ZF+.018,ZF+.024,{});
        g.cyl('steelM',[h,.85,ZF-.04],[h,1.5,ZF-.04],.012,.012,{seg:12});for(const y of[.89,1.46])g.cyl('steelM',[h,y,ZF-.04],[h,y,ZF],.009,.009,{seg:8})}
      bx('ledC',xm-.006,xm+.006,.23,2.02,ZI-.01,ZI,{})}
  }
  return g}
