// A 마트 유리문 냉장 쇼케이스(오메가 마트 레퍼런스) — 유리문 4짝(양문 2쌍)
import {tools} from './fridge_common.mjs';import {rng} from './kit.mjs';
export const CLIP=[5.94,8.46,-.01,2.51,4.59,5.13];   // x0,x1,y0,y1,z0,z1 — 본 모델에서 잘라 숨기는 상자(뷰어 · 굽기 모두 이 값을 씀)
export function build(){
  const T=tools(CLIP),{g,K,V,MATS,bx,sign,led,NV,back,doorBack,floors,bay}=T;
  // 12-22: 책을 절반쯤으로 줄이고 공간의 동글동글 피규어(몸 · 머리 · 더듬이 공)와 눕힌 책 더미를 섞어 들쭉날쭉(데꾸보꾸) 진열
  const fig=(x,y,z,m,s=1)=>{g.ell(m,[x,y+.07*s,z],[.06*s,.07*s,.055*s],{seg:16,nv:8});g.ell(m==='crG'?'cob':'crG',[x,y+.165*s,z],[.048*s,.048*s,.048*s],{seg:14,nv:7});g.cyl('ink',[x,y+.205*s,z],[x,y+.245*s,z],.005*s,.005*s,{seg:6});g.ell('oraG',[x,y+.25*s,z],[.012*s,.012*s,.012*s],{seg:8,nv:5})};
  const LAY=[['BF','SB','F2','BJ'],['BJ','FS','BJ','SB'],['SB','BF','BJ','FS'],['F2','BJ','SB','BF'],['BJ','SB','BF','F2']];   // [선반 아래→위][문 왼쪽→오른쪽(동→서 아님, x 증가)]
  const FC=['oraG','cob','redG','cob','oraG'];
  const fillFor=door=>(y,j,x0,x1,z0,z1)=>{const r=rng(911+door*37+j*13),W=x1-x0,zc=z0+.15,col=FC[(door+j)%FC.length];
    const bk=(a,b,o={})=>{if(b-a>.05)g.books([a,y+.002,z0+.04],[1,0,0],[0,0,-1],b-a,.3,r,{fam:Math.floor(r()*3),depth:.2,hmin:o.hmin??.16,hvar:o.hvar??.11,gap:o.gap??.2})};
    const fg=(u,s=1)=>fig(u,y+.002,zc,col,s*(.92+r()*.16));
    const st=(u,n)=>K.stack(u,y+.002,zc,n,(r()-.5)*.5);
    switch(LAY[j][door]){
      case 'BF':bk(x0+.03,x0+W*.5);fg(x0+W*.76,1.05);break;                 // 책 반 + 피규어
      case 'SB':st(x0+.14,2+Math.floor(r()*3));bk(x0+W*.5,x1-.03,{gap:.1});break;  // 눕힌 더미 + 책 조금
      case 'F2':fg(x0+W*.3,1.1);fg(x0+W*.7,.8);break;                       // 피규어 둘(큰 · 작은)
      case 'FS':fg(x0+W*.3,1.0);st(x0+W*.72,3+Math.floor(r()*3));break;      // 피규어 + 더미
      default:bk(x0+.03,x1-.03,{gap:.45,hmin:.14,hvar:.15})}};              // BJ 성긴 책(높낮이 들쭉날쭉 · 빈틈)
  floors(5.94,8.56,4.3,5.94,8.46);
    const X=[5.98,6.59,7.2,7.81,8.42],ZF=4.60,ZG=4.62,ZI=4.64,ZB=4.955;
    // 히든룸 쪽 입구 2곳 — 홀 쪽 양문 2쌍과 같은 자리 · 높이(2.0). 가운데 x7.18~7.22 는 네이비 벽기둥, 동쪽 끝은 히든룸 동벽 안면 x8.40 에서 끝남
    const DH=2.0,H1=[5.98,7.18],H2=[7.22,8.40],[X0,X1,,Y1]=CLIP;
    bx('crG',X0,H1[0],0,Y1,4.955,5.115,NV);bx('crG',H1[1],H2[0],0,Y1,4.955,5.115,NV);bx('crG',H2[1],X1,0,Y1,4.955,5.115,NV);bx('crG',H1[0],H2[1],DH,Y1,4.955,5.115,NV);
    doorBack(H1[0],H1[1],DH,'mkF');doorBack(H2[0],H2[1],DH,'mkF');
    bx('hNav',8.40,8.42,0,Y1,5.115,CLIP[5],{});bx('crE',8.42,X1,0,Y1,5.115,CLIP[5],{});   // 잘린 동벽 끝(z5.115~5.13) 메움
    bx('mkW',5.94,5.98,0,2.51,ZF,ZB,{r:.01});bx('mkW',8.42,8.46,0,2.51,ZF,ZB,{r:.01});                       // 양옆 몸체(흰 에나멜)
    bx('hSt',5.98,8.42,0,.2,ZF+.02,ZB,{});   // 아래 실버 몸체
    // 12-22: 실버 하부도 문짝처럼 읽히게 — 문 4짝 경계마다 세로 메지(검정 10mm 홈) + 문짝 하단 가로 메지, 통풍 그릴은 문짝별로 나눔
    for(let i=0;i<4;i++){const a=[5.98,6.59,7.2,7.81,8.42][i],b=[5.98,6.59,7.2,7.81,8.42][i+1];for(let r=0;r<3;r++)bx('mkF',a+.06,b-.06,.05+r*.045,.07+r*.045,ZF+.016,ZF+.02,{})}
    for(const x of[6.59,7.2,7.81])bx('mkF',x-.005,x+.005,.012,.2,ZF+.012,ZF+.021,{});
    bx('mkF',5.98,8.42,.192,.2,ZF+.012,ZF+.021,{});bx('mkF',5.98,8.42,0,.012,ZF+.012,ZF+.021,{});   // 문짝 하단 가로 메지 · 바닥 걸레받이 그림자 줄
    bx('mkW',5.98,8.42,2.02,2.51,ZF,ZB,{});                                                                    // 위 헤더 몸체
    sign('frgA','THE BOOK FRIDGE',2.06,.3,[8.23,2.12,ZF-.003],[-1,0,0],{bg:'#e8702c',fg:'#ffffff',glow:1.25});   // 라이트박스 간판(마트 냉장 코너 표지)
    bx('mkF',5.98,8.42,2.0,2.02,ZF,ZB,{});bx('ledC',5.99,8.41,2.0,2.003,ZF+.02,ZF+.06,{});                     // 문 위 프레임 · 아래로 비추는 LED 줄
    bx('mkI',5.98,8.42,.2,.23,ZI,ZB,{});bx('mkI',5.98,8.42,1.97,2.0,ZI,ZB,{});                                  // 안쪽 바닥 · 천장
    for(let i=0;i<4;i++){const a=X[i],b=X[i+1],hand=i%2?a+.06:b-.06;
      bay(a+.02,b-.02,[.27,.62,.97,1.32,1.67],ZI,ZB,{rail:1,seed:i,L:10,fill:fillFor(i)});
      // 12-22: 네 짝 모두 열리는 입구 → 문 선반 책은 가짜 책(책등 인쇄 경량 더미, 문짝당 수 kg)으로 두고, 문을 여닫을 때 책이 쏟아지지 않게 선반마다 크롬 낙하 방지 바
      for(const y of[.27,.62,.97,1.32,1.67]){g.cyl('steelM',[a+.04,y+.1,ZI+.025],[b-.04,y+.1,ZI+.025],.006,.006,{seg:8});for(const x of[a+.04,b-.04])g.cyl('steelM',[x,y,ZI+.025],[x,y+.1,ZI+.025],.005,.005,{seg:6})}
      bx('ledC',a+.004,a+.016,.23,1.97,ZI+.005,ZI+.015,{});bx('ledC',b-.016,b-.004,.23,1.97,ZI+.005,ZI+.015,{});   // 문 기둥 안쪽 세로 LED
      // 문짝: 검정 알루미늄 테 + 유리 + 크롬 세로 손잡이(양문이 가운데서 만남)
      bx('mkF',a,a+.045,.2,2.0,ZF,ZG+.02,{});bx('mkF',b-.045,b,.2,2.0,ZF,ZG+.02,{});bx('mkF',a,b,.2,.27,ZF,ZG+.02,{});bx('mkF',a,b,1.93,2.0,ZF,ZG+.02,{});
      bx('showGlass',a+.045,b-.045,.27,1.93,ZG,ZG+.006,{});
      g.cyl('steelM',[hand,.72,ZF-.045],[hand,1.62,ZF-.045],.013,.013,{seg:12});for(const y of[.76,1.58])g.cyl('steelM',[hand,y,ZF-.045],[hand,y,ZF],.009,.009,{seg:8})}
    // 입구 양문(왼쪽 2짝) 표시: 유리 아래 작은 오렌지 'PULL' 스티커 2 — 손님 동선 힌트(오렌지 바닥 띠와 같은 색)
    sign('frgAp1','PULL',.12,.045,[6.535,1.08,ZF-.002],[-1,0,0],{bg:'#e8702c',fg:'#ffffff',glow:1.1});sign('frgAp2','PULL',.12,.045,[6.765,1.08,ZF-.002],[-1,0,0],{bg:'#e8702c',fg:'#ffffff',glow:1.1});
  return g}
