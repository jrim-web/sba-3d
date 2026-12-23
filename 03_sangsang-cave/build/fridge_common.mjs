// 12-22 ⑧ 냉장고 히든 입구 대안 — 공통 도구. 각 안은 fridge_mart.mjs(A) · fridge_silver.mjs(B)에서 짓는다
import {Geo,V} from './geo.mjs';import {kit} from './kit.mjs';import {label,MATS} from './mats.mjs';
export {MATS};
// clip = 이 안이 본 모델에서 잘라 숨기는 상자 [x0,x1,y0,y1,z0,z1] — 뒤판 · 바닥 덮개가 그 범위를 채운다
export function tools(clip){
  const g=new Geo(34),K=kit(g);
  const bx=(m,x0,x1,y0,y1,z0,z1,o={})=>g.box(m,[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],[x1-x0,y1-y0,z1-z0],o);
  const sign=(id,text,w,h,p,U,o={})=>{const M=label(id,{w,h,plain:1,text,bg:o.bg,fg:o.fg,glow:o.glow??1.05});g.quad(M,p,V.mul(U,w),[0,h,0],{unlit:true,uvn:1})};
  const led=(id,text,w,h,p,U)=>{const M=label(id,{w,h,led:1,text,glow:1.3});g.quad(M,p,V.mul(U,w),[0,h,0],{unlit:true,uvn:1})};
  Object.assign(MATS,{mkW:{c:'#eceeed',r:.28},mkF:{c:'#1c1d20',r:.32,m:.25},mkI:{c:'#f3f5f4',r:.4},ledC:{c:'#f3f7ff',glow:1.7},tagO:{c:'#ff7a2a',r:.5},tagY:{c:'#f2c33c',r:.5}});
  // 공통: 잘라 낸 벽면을 덮는 뒤판(히든룸 쪽에서 보이는 면은 네이비)
  // 뒤판 = 냉장고 뒤 벽(z4.955~5.115) — 입구 문 자리만 비우고, 비운 자리 옆 · 위 면(문틀)과 히든룸 쪽 면은 네이비
  const NV={mats:{'z+':'hNav','x+':'hNav','x-':'hNav','y-':'hNav','y+':'hNav'}};
  const back=(d0,d1,dh)=>{const[X0,X1,,Y1]=clip;bx('crG',X0,d0,0,Y1,4.955,5.115,NV);bx('crG',d1,X1,0,Y1,4.955,5.115,NV);bx('crG',d0,d1,dh,Y1,4.955,5.115,NV)};
  // 문 뒷면(히든룸에서 보는 양문): 두 짝 · 가운데 틈 · 밀어 여는 손잡이
  const doorBack=(d0,d1,dh,m)=>{const dm=(d0+d1)/2;for(const[a,b]of[[d0,dm-.004],[dm+.004,d1]]){bx(m,a,b,.01,dh-.01,4.955,4.975,{r:.008});
      bx('steelM',a+.06,b-.06,1.0,1.05,4.975,4.99,{r:.01})}           // 가로 푸시바
    bx('mkF',dm-.004,dm+.004,.01,dh-.01,4.955,4.97,{})};
  // 바닥: 홀 쪽(옛 쇼케이스 그림자 덮기) · 문 밑 · 히든룸 쪽 띠
  const floors=(hx0,hx1,hz0,nx0,nx1)=>{g.quad('chips',[hx0,.0095,4.955],[hx1-hx0,0,0],[0,0,hz0-4.955],{dens:20,uv0:[hx0,-4.955]});g.quad('hFl',[nx0,.011,5.14],[nx1-nx0,0,0],[0,0,4.955-5.14],{dens:20,uv0:[nx0,-5.14]})};
  // 책 선반 한 칸(문 안쪽) — 선반판 · 가격표 레일 · 책
  const bay=(x0,x1,Y,z0,z1,o={})=>{const top=o.top??1.97;bx(o.back??'mkI',x0,x1,Y[0]-.04,top,z1-.02,z1,{});
    Y.forEach((y,i)=>{bx('silv',x0+.01,x1-.01,y-.012,y,z0+.02,z1-.02,{});
      if(o.rail){bx('mkW',x0+.01,x1-.01,y-.05,y,z0+.005,z0+.02,{});for(let k=0;k<3;k++){const tx=x0+.06+k*(x1-x0-.14)/2;bx(k%2?'tagY':'tagO',tx,tx+.05,y-.045,y-.012,z0+.0,z0+.006,{})}}
      if(o.fill)o.fill(y,i,x0,x1,z0,z1);else g.books([x0+.03,y+.002,z0+.04],[1,0,0],[0,0,-1],x1-x0-.06,(o.h??.3),K.R,{fam:(i+(o.seed||0))%3,depth:Math.min(.2,z1-z0-.08)})});
    g.light([x0+.03,top-.02,z0+.03],[x1-x0-.06,0,0],[0,0,z1-z0-.06],o.L??9,[0,-1,0],{})};
  return {g,K,V,MATS,bx,sign,led,NV,back,doorBack,floors,bay}}
